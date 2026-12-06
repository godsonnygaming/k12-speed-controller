const K12_RE=/^https:\/\/(?:[^./]+\.)?k12online\.vn(?:\/|$)/i;
function allowed(url){
  try { return K12_RE.test(new URL(url).href); } catch { return false; }
}
async function syncTab(tabId, url){
  const ok=allowed(url);
  try{
    await chrome.action.enable(tabId);
    await chrome.action.setTitle({
      tabId,
      title: ok ? 'K12 Speed Controller — K12Online' : 'K12 Speed Controller — Chỉ dùng trên K12Online'
    });
  }catch{}
}
chrome.runtime.onInstalled.addListener(async()=> {
  const tabs=await chrome.tabs.query({});
  for(const tab of tabs) if(tab.id!=null) await syncTab(tab.id,tab.url||'');
});
chrome.runtime.onStartup.addListener(async()=> {
  const tabs=await chrome.tabs.query({});
  for(const tab of tabs) if(tab.id!=null) await syncTab(tab.id,tab.url||'');
});
chrome.tabs.onCreated.addListener(tab=>{ if(tab.id!=null) syncTab(tab.id,tab.url||''); });
chrome.tabs.onUpdated.addListener((tabId,changeInfo,tab)=>{
  if(changeInfo.url!==undefined || changeInfo.status==='complete') syncTab(tabId,tab.url||changeInfo.url||'');
});
async function rememberTargetTab(tabId){
  try{
    const tab=await chrome.tabs.get(tabId);
    const saved=await chrome.storage.session.get('k12ControlWindowId');
    if(saved?.k12ControlWindowId && tab.windowId===saved.k12ControlWindowId)return;
    await chrome.storage.session.set({k12TargetTabId:tabId});
  }catch{}
}
chrome.tabs.onActivated.addListener(async({tabId})=>{
  try{ const tab=await chrome.tabs.get(tabId); await syncTab(tabId,tab.url||''); await rememberTargetTab(tabId); }catch{}
});
chrome.tabs.onUpdated.addListener((tabId,changeInfo,tab)=>{
  if(changeInfo.status==='complete' || changeInfo.url!==undefined) rememberTargetTab(tabId);
});

async function getTargetTabId(){
  try{
    const saved=await chrome.storage.session.get('k12TargetTabId');
    if(saved?.k12TargetTabId!=null){
      const tab=await chrome.tabs.get(saved.k12TargetTabId).catch(()=>null);
      if(tab?.id!=null)return tab.id;
    }
  }catch{}
  try{
    const tabs=await chrome.tabs.query({active:true,lastFocusedWindow:true});
    return tabs[0]?.id ?? null;
  }catch{return null}
}

async function runVideoCommand(tabId,msg){
  // Prefer the content-script world for video controls. This keeps the command
  // on the same rendered page and also lets the page-side auto-next listener
  // remain active across lesson navigation.
  try{
    const r=await chrome.tabs.sendMessage(tabId,msg);
    if(r && (r.found || msg.type==='SET_SPEED' || msg.type==='SET_MUTE' || msg.type==='SET_AUTO_NEXT')) return r;
  }catch{}

  // Fallback for tabs where the content script has not attached yet.
  const result=await chrome.scripting.executeScript({
    target:{tabId,allFrames:true},
    args:[msg],
    func:async(m)=>{
      const visible=v=>{const r=v.getBoundingClientRect();const s=getComputedStyle(v);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'};
      const videos=[...document.querySelectorAll('video')].filter(visible);
      const v=videos.sort((a,b)=>(b.getBoundingClientRect().width*b.getBoundingClientRect().height)-(a.getBoundingClientRect().width*a.getBoundingClientRect().height))[0]||document.querySelector('video');
      const state=()=>v?{found:true,duration:Number(v.duration)||0,currentTime:Number(v.currentTime)||0,paused:!!v.paused,volume:Number(v.volume)||0,muted:!!v.muted,title:document.title||'Video'}:{found:false,duration:0,currentTime:0,paused:true,volume:0,muted:true,title:document.title||''};
      if(m.type==='GET_VIDEO_STATE')return state();
      if(m.type==='SET_SPEED'&&v){v.playbackRate=Math.min(6,Math.max(.5,Number(m.speed)||2));return state()}
      if(m.type==='SET_MUTE'&&v){v.muted=!!m.value;return state()}
      if(m.type==='SET_AUTO_NEXT')return state();
      if(m.type==='TOGGLE_PLAY'&&v){if(v.paused){try{await v.play()}catch{}}else{v.pause()}await new Promise(r=>setTimeout(r,40));return state()}
      if(m.type==='SEEK'&&v&&Number.isFinite(v.duration)){v.currentTime=Math.max(0,Math.min(v.duration,v.duration*Number(m.value||0)));return state()}
      if(m.type==='SEEK_RELATIVE'&&v){v.currentTime=Math.max(0,Math.min(Number.isFinite(v.duration)?v.duration:Infinity,v.currentTime+Number(m.value||0)));return state()}
      if(m.type==='VOLUME'&&v){v.volume=Math.max(0,Math.min(1,Number(m.value||0)));if(v.volume>0)v.muted=false;return state()}
      if(m.type==='TOGGLE_MUTE'&&v){v.muted=!v.muted;return state()}
      if(m.type==='NEXT_VIDEO'||m.type==='PREV_VIDEO'){
        const next=m.type==='NEXT_VIDEO';
        const re=next?[/kế tiếp/i,/tiếp theo/i,/bài tiếp/i,/next/i,/continue/i]:[/trước đó/i,/quay lại/i,/bài trước/i,/previous/i,/back/i];
        const nodes=[...document.querySelectorAll('a,button,[role=button]')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.display!=='none'&&s.visibility!=='hidden'});
        const text=e=>String(e.innerText||e.textContent||e.getAttribute('aria-label')||e.title||'');
        const best=nodes.find(e=>re.some(x=>x.test(text(e))));
        if(best){best.click();return {...state(),navigated:true}}
        return {...state(),navigated:false};
      }
      // PiP/fullscreen are intentionally not faked here: Chrome requires a
      // transient user activation for these APIs. The page-side command is
      // attempted first above, where the browser has the best chance to allow it.
      return state();
    }
  });
  const hits=(result||[]).map(x=>x.result).filter(Boolean);
  return hits.find(x=>x.found)||hits[0]||{found:false,duration:0,currentTime:0,paused:true,volume:0,muted:true,title:'No video detected'};
}
chrome.runtime.onMessage.addListener((m,sender,sendResponse)=>{
  if(m?.type==='CAPTURE_TARGET_TAB'){(async()=>{try{const id=await getTargetTabId();if(id==null)throw new Error('Không tìm thấy tab đích');const tab=await chrome.tabs.get(id);if(tab?.windowId==null)throw new Error('Không tìm thấy cửa sổ của tab');const url=String(tab.url||'');if(/^(chrome|edge|about|devtools|view-source):\/\//i.test(url)||url.startsWith('chrome-extension://')||url.startsWith('chrome-search://'))throw new Error('Chrome không cho phép chụp trang hệ thống/DevTools');if(!/^https?:\/\//i.test(url))throw new Error('Chỉ có thể chụp trang web http/https.');let dataUrl;try{dataUrl=await chrome.tabs.captureVisibleTab(tab.windowId,{format:'jpeg',quality:78});}catch(e){const msg=String(e?.message||e);if(/activeTab|all_urls|M_ID|permission/i.test(msg))throw new Error('Quyền chụp màn hình chưa được Chrome áp dụng. Hãy vào chrome://extensions → Reload extension rồi thử lại.');throw e;}sendResponse({ok:true,dataUrl,tab:{id:tab.id,url,title:tab.title||'',windowId:tab.windowId}});}catch(e){sendResponse({ok:false,error:String(e?.message||e)});}})();return true;}
  if(m?.type==='GET_TARGET_TAB'){getTargetTabId().then(async id=>{let tab=null;try{tab=id!=null?await chrome.tabs.get(id):null}catch{};sendResponse({tabId:id,tab:tab?{id:tab.id,url:tab.url,title:tab.title,windowId:tab.windowId}:null});}).catch(()=>sendResponse({tabId:null,tab:null}));return true;}
  if(m?.type==='TARGET_MESSAGE'){(async()=>{try{const id=await getTargetTabId();if(id==null)throw new Error('No target tab');const r=await chrome.tabs.sendMessage(id,m.message);sendResponse(r||null);}catch{sendResponse(null)}})();return true;}
  if(m?.type==='VIDEO_COMMAND'){(async()=>{try{const id=await getTargetTabId();if(id==null)throw new Error('No target tab');const tab=await chrome.tabs.get(id);if(!allowed(tab.url||''))throw new Error('K12Online only');const r=await runVideoCommand(id,m.command||{});sendResponse(r);}catch(e){sendResponse({found:false,error:String(e?.message||e),duration:0,currentTime:0,paused:true,volume:0,muted:true,title:'No video detected'})}})();return true;}
  if(m?.type!=='DOWNLOAD_IMAGE') return;
  (async()=>{
    try{
      const u=new URL(String(m.url||''));
      if(!/^https:\/\/(?:[^./]+\.)?k12online\.vn\//i.test(u.href)) throw new Error('Blocked image host');
      const safe=String(m.filename||'K12-question-image.png').replace(/[^a-zA-Z0-9._-]+/g,'_').slice(0,120)||'K12-question-image.png';
      const id=await chrome.downloads.download({url:u.href,filename:safe,saveAs:true,conflictAction:'uniquify'});
      sendResponse({ok:true,id});
    }catch(e){sendResponse({ok:false,error:String(e?.message||e)});}
  })();
  return true;
});

// Persistent Control Center: unlike Chrome's action popup, this window stays open
// while the user clicks or works on the learning page.
async function openControlCenter(){
  const url=chrome.runtime.getURL('popup/popup.html');
  try{
    const saved=await chrome.storage.session.get('k12ControlWindowId');
    if(saved?.k12ControlWindowId){
      try{
        await chrome.windows.update(saved.k12ControlWindowId,{focused:true,state:'normal'});
        return;
      }catch{}
    }
  }catch{}
  const win=await chrome.windows.create({
    url,
    type:'popup',
    width:460,
    height:820,
    focused:true
  });
  if(win?.id!=null){
    try{await chrome.storage.session.set({k12ControlWindowId:win.id});}catch{}
  }
}
chrome.action.onClicked.addListener(async()=>{try{const tabs=await chrome.tabs.query({active:true,lastFocusedWindow:true});if(tabs[0]?.id!=null)await rememberTargetTab(tabs[0].id)}catch{};openControlCenter().catch(()=>{});});
chrome.windows.onRemoved.addListener(async windowId=>{
  try{
    const saved=await chrome.storage.session.get('k12ControlWindowId');
    if(saved?.k12ControlWindowId===windowId) await chrome.storage.session.remove('k12ControlWindowId');
  }catch{}
});
