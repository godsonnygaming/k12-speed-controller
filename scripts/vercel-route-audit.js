const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const PORT = 8900;
const ADMIN_PORT = 8901;
const AUTH_PORT = 8902;
const ADMIN_KEY = 'VERCEL-ROUTE-AUDIT';
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'k12-adapter-'));
process.env.K12_DATA_DIR = data;
process.env.ADMIN_KEY = ADMIN_KEY;
const child = spawn(process.execPath, [path.join(root, 'server/server.js')], {
  env: { ...process.env, PORT: String(PORT), K12_DATA_DIR: data, ADMIN_KEY, DATABASE_URL: '' },
  stdio: 'ignore'
});
const adminAdapter = require(path.join(root, 'api', 'admin', '[...path].js'));
const authAdapter = require(path.join(root, 'api', 'auth', '[...path].js'));
const adminServer = http.createServer((req,res)=>adminAdapter(req,res));
const authServer = http.createServer((req,res)=>authAdapter(req,res));
adminServer.listen(ADMIN_PORT);
authServer.listen(AUTH_PORT);
function request(method, pathname, port=PORT, extra={}, payload=null) {
  return new Promise((resolve, reject) => {
    const req = http.request({host:'127.0.0.1', port, path:pathname, method, headers:{'X-Admin-Key':ADMIN_KEY, ...extra}}, res => {
      let s=''; res.on('data', c=>s+=c); res.on('end',()=>resolve({status:res.statusCode, body:s}));
    });
    req.on('error', reject); if(payload!==null){const raw=typeof payload==='string'?payload:JSON.stringify(payload); req.write(raw);} req.end();
  });
}

async function main(){
  try {
    for(let i=0;i<30;i++){ try { const r=await request('GET','/api/health'); if(r.status===200) break; } catch{} await new Promise(r=>setTimeout(r,100)); }
    const mainRoutes=['/api/health','/api/licenses','/api/payment-requests'];
    for(const route of mainRoutes){const r=await request('GET',route);if(r.status!==200)throw new Error(`${route} returned ${r.status}: ${r.body}`);}
    const adminRoutes=['/api/admin/roles','/api/admin/users','/api/admin/usage','/api/admin/notifications?scope=admin','/api/admin/coupons'];
    for(const route of adminRoutes){const r=await request('GET',route,ADMIN_PORT);if(r.status!==200)throw new Error(`${route} via admin adapter returned ${r.status}: ${r.body}`);}
    const authRoutes=[['/api/auth/profile?token=missing',401]];
    for(const [route,expected] of authRoutes){const r=await request('GET',route,AUTH_PORT);if(r.status!==expected)throw new Error(`${route} via auth adapter returned ${r.status}: ${r.body}`);}
    const username='audit_'+Date.now();
    const reg=await request('POST','/api/auth/register',AUTH_PORT,{'Content-Type':'application/json'},{username,password:'AuditPass!9'});
    if(reg.status!==201)throw new Error(`/api/auth/register returned ${reg.status}: ${reg.body}`);
    const regBody=JSON.parse(reg.body);
    const login=await request('POST','/api/auth/login',AUTH_PORT,{'Content-Type':'application/json'},{username,password:'AuditPass!9'});
    if(login.status!==200)throw new Error(`/api/auth/login returned ${login.status}: ${login.body}`);
    const token=JSON.parse(login.body).token;
    const profile=await request('GET','/api/auth/profile?token='+encodeURIComponent(token),AUTH_PORT);
    if(profile.status!==200)throw new Error(`/api/auth/profile returned ${profile.status}: ${profile.body}`);
    console.log('Vercel route audit: PASS');
  } finally {
    child.kill();
    adminServer.close();
    authServer.close();
    fs.rmSync(data, {recursive:true, force:true});
  }
}
main().catch(e=>{console.error('Vercel route audit: FAIL - '+e.message);process.exitCode=1;});
