const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const port = 8899;
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'k12-smoke-'));
const child = spawn(process.execPath, [path.resolve(__dirname, '../server/server.js')], {
  env: { ...process.env, PORT: String(port), K12_DATA_DIR: data, ADMIN_KEY: 'SMOKE-TEST-KEY' },
  stdio: 'ignore'
});
function request(method, pathname, body, headers={}) {
  return new Promise((resolve,reject)=>{
    const req=http.request({host:'127.0.0.1',port,path:pathname,method,headers:{'Content-Type':'application/json',...headers}},res=>{
      let s=''; res.on('data',c=>s+=c); res.on('end',()=>resolve({status:res.statusCode,body:s}));
    });
    req.on('error',reject); if(body) req.write(JSON.stringify(body)); req.end();
  });
}
(async()=>{
  try {
    let r;
    for(let i=0;i<30;i++){try{r=await request('GET','/api/health');if(r.status===200)break}catch{} await new Promise(x=>setTimeout(x,100));}
    if(!r||r.status!==200) throw new Error('health failed');
    r=await request('POST','/api/auth/register',{username:'smoketest',password:'SmokeTest!123',displayName:'Smoke Test'});
    if(r.status!==201) throw new Error('register failed: '+r.status+' '+r.body);
    const token=JSON.parse(r.body).token;
    r=await request('POST','/api/auth/login',{username:'smoketest',password:'SmokeTest!123'});
    if(r.status!==200) throw new Error('login failed: '+r.status);
    r=await request('GET','/api/admin/users',null,{'X-Admin-Key':'SMOKE-TEST-KEY'});
    if(r.status!==200) throw new Error('admin users failed: '+r.status);
    r=await request('GET','/api/admin/roles',null,{'X-Admin-Key':'SMOKE-TEST-KEY'});
    if(r.status!==200) throw new Error('admin roles failed: '+r.status);
    r=await request('GET','/api/admin/usage',null,{'X-Admin-Key':'SMOKE-TEST-KEY'});
    if(r.status!==200) throw new Error('admin usage failed: '+r.status);
    r=await request('POST','/api/auth/logout',{token});
    if(r.status!==200) throw new Error('logout failed: '+r.status);
    console.log('K12 smoke test: PASS');
  } catch(e){ console.error('K12 smoke test: FAIL - '+e.message); process.exitCode=1; }
  finally { child.kill(); fs.rmSync(data,{recursive:true,force:true}); }
})();
