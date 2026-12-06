(()=>{
 if(window.__K12SC)return; window.__K12SC=true;
 function isK12Page(){try{return /^(?:https:\/\/)?(?:[^./]+\.)?k12online\.vn(?:\/|$)/i.test(location.href)}catch{return false}}
const state={speed:2,mute:true,autoNext:true,lang:'vi',theme:'system',motion:true}; let root,panel,results=[];
 const colorScheme=window.matchMedia?.('(prefers-color-scheme: dark)');
 function resolvedTheme(){return state.theme==='system'?(colorScheme?.matches?'dark':'light'):state.theme}
 function applyVisual(){if(!root)return;const mode=resolvedTheme();root.classList.toggle('k12-light',mode==='light');root.classList.toggle('k12-dark',mode==='dark');root.classList.toggle('k12-noMotion',!state.motion);root.dataset.theme=mode}
 colorScheme?.addEventListener?.('change',()=>{if(state.theme==='system')applyVisual()});
 const $=(s,e=document)=>e.querySelector(s), clean=s=>String(s??'').replace(/\u00a0/g,' ').replace(/[\t\r]+/g,' ').replace(/[ ]{2,}/g,' ').trim();
 const esc=s=>clean(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const I={vi:{sub:'NỘI DUNG HIỂN THỊ • KHÔNG AI • KHÔNG BACKEND',found:'câu tìm thấy',rescan:'QUÉT LẠI',copy:'COPY ALL',copyQ:'COPY CÂU HỎI',empty:'Chưa quét trang.',none:'Không tìm thấy cấu trúc câu hỏi phù hợp. Hãy để trang tải xong rồi quét lại.'},en:{sub:'RENDERED CONTENT • NO AI • NO BACKEND',found:'questions found',rescan:'RESCAN',copy:'COPY ALL',copyQ:'COPY QUESTIONS',empty:'Page not scanned yet.',none:'No matching question structure was found. Let the page finish loading, then scan again.'}};
 function mount(){
  root=document.createElement('div');root.id='k12sc-root';root.innerHTML=`<button class="k12-float" aria-label="K12 Study Scanner"><span>K12</span><i></i></button><section class="k12-panel"><div class="k12-top"><div><div class="k12-title">Study Scanner</div><div class="k12-sub" data-i18n="sub"></div></div><button class="k12-close">×</button></div><div class="k12-mini"><span id="k12count">0</span> <span data-i18n="found"></span></div><div class="k12-toolbar"><button class="k12-btn primary" id="k12scan">↻ <span data-i18n="rescan"></span></button><button class="k12-btn" id="k12copy" data-i18n="copy"></button><button class="k12-btn" id="k12copyq" data-i18n="copyQ"></button><button class="k12-btn" id="k12scanimg">🖼 <span>QUÉT ẢNH</span></button></div><div class="k12-results"><div class="k12-empty" data-i18n="empty"></div></div></section>`;
  document.documentElement.appendChild(root);panel=$('.k12-panel',root);
  $('.k12-float',root).onclick=()=>{panel.classList.toggle('open');if(panel.classList.contains('open')&&!results.length)scan()};$('.k12-close',root).onclick=()=>panel.classList.remove('open');$('#k12scan',root).onclick=scan;$('#k12copy',root).onclick=()=>copy(formatAll());$('#k12copyq',root).onclick=()=>copy(results.map(q=>q.question).filter(Boolean).join('\n\n'));$('#k12scanimg',root).onclick=()=>renderImageGallery(collectImages());chrome.storage.local.get({lang:'vi',theme:'system',motion:true},s=>{state.lang=s.lang||'vi';state.theme=s.theme||'system';state.motion=s.motion!==false;applyVisual();applyLang()});
 }
 function applyLang(){const l=I[state.lang]||I.vi;root?.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;e.textContent=l[k]||e.textContent});render()}
 function visibleText(){const clone=document.body.cloneNode(true);clone.querySelectorAll('#k12sc-root,script,style,noscript,template,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());return clean(clone.innerText||clone.textContent||'')}
 function isVisible(el){if(!el)return false;const r=el.getBoundingClientRect(),cs=getComputedStyle(el);return r.width>2&&r.height>2&&cs.display!=='none'&&cs.visibility!=='hidden'&&cs.opacity!=='0'}
 function markerInfo(){
  // K12Online can render several controls/question labels inside one large DOM node.
  // Use exact text-node ranges for question/bookmark markers instead of treating the
  // parent element as the marker. This prevents a long TF question from swallowing
  // every question after it.
  const found=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const explicit=/\b(?:Câu\s*hỏi|Câu|Question|Ques\.?|Bài|Bai|Exercise)\s*(\d{1,3})\s*[.)\-:：]?/ig;
  const mark=/\bĐánh\s*dấu\s*(\d{1,3})\b/ig;
  const bare=/^\s*(\d{1,3})\s+(?:Em|Hãy|Cho|Để|Khi|Tùy|Phát\s+biểu|Chọn|Xác\s+định|Tính|Điền|Quan\s+sát|Trong|Ghép\s+nối)\b/i;
  const bad=/^(?:TF|FT|T|F|Đúng|Sai|OK|Hủy bỏ|Nộp bài)$/i;
  let n;
  while(n=walker.nextNode()){
    const p=n.parentElement;
    if(!p||p.closest('#k12sc-root')||!isVisible(p))continue;
    const raw=String(n.nodeValue||'');
    if(!raw.trim())continue;
    const add=(re,type)=>{
      re.lastIndex=0; let m;
      while((m=re.exec(raw))){
        const full=m[0], num=Number(m[1]);
        if(!num||bad.test(clean(full)))continue;
        const range=document.createRange();range.setStart(n,m.index);range.setEnd(n,m.index+full.length);
        const rr=range.getBoundingClientRect();
        if(rr.width<1&&rr.height<1)continue;
        const parentRect=p.getBoundingClientRect();
        const markerOnly=(type==='bookmark'&&/^Đánh\s*dấu\s*\d+$/i.test(clean(full)))||(type==='question'&&/^(?:Câu\s*(?:hỏi)?|Question|Bài)\s*\d+\s*[.)\-:：]?$/i.test(clean(full)));
        const questionish=/(?:Em\s+hãy|Quan\s+sát|Trong\s+Windows|Trình\s+duyệt|Ghép\s+nối|phát\s+biểu|tùy\s+chọn|tính\s+năng)/i.test(clean(raw));
        const score=(type==='bookmark'?100:type==='question'?80:20)+(markerOnly?20:0)+(questionish?5:0);
        found.push({num,top:rr.top+window.scrollY,area:Math.max(1,parentRect.width*parentRect.height),el:p,text:clean(full),type,score,startNode:n,startOffset:m.index,endNode:n,endOffset:m.index+full.length});
      }
    };
    add(mark,'bookmark');add(explicit,'question');
    if(bare.test(raw)){
      const m=raw.match(bare);if(m&&!/\b(?:T\s*F|F\s*T)\b/i.test(raw)){
        const range=document.createRange();range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);const rr=range.getBoundingClientRect();
        if(rr.width>1||rr.height>1)found.push({num:Number(m[1]),top:rr.top+window.scrollY,area:1,el:p,text:clean(m[0]),type:'bare',score:25,startNode:n,startOffset:m.index,endNode:n,endOffset:m.index+m[0].length});
      }
    }
  }
  // K12Online may render one real `Đánh dấu N` marker together with
  // numeric sub-rows (1..5) belonging to a single True/False question.
  // If real bookmark markers exist, NEVER promote bare numeric markers or
  // unrelated `Câu hỏi 1 2 3...` navigation text to question boundaries.
  const bookmarks=found.filter(x=>x.type==='bookmark');
  const explicitMarkers=found.filter(x=>x.type==='question').filter(x=>{
    const raw=clean(x.el?.innerText||x.el?.textContent||'');
    // Ignore only the navigation strip. Do NOT require a question-ish keyword here:
    // some K12Online questions (especially Q3/Q4) use a stem that does not contain
    // our old keyword list, which caused those questions to disappear.
    if(/^Câu\s*hỏi\s+\d+(?:\s+\d+){1,}$/i.test(raw)) return false;
    if(/^Câu\s+hỏi\s+\d+(?:\s+\d+){0,4}\s+Đánh\s*dấu/i.test(raw)) return false;
    if(/^QUESTION\s+\d+(?:\s+TRẮC\s*NGHIỆM|\s+ĐÚNG\s*\/\s*SAI|\s+COPY)?$/i.test(raw)) return true;
    return /(?:Em\s+hãy|Quan\s+sát|Trong\s+Windows|Trình\s+duyệt|Ghép\s+nối|phát\s+biểu|tùy\s+chọn|tính\s+năng|chúng\s+ta|để\s+có\s+thể|có\s+thể|là\s+một)/i.test(raw);
  });
  // Keep real bookmark markers AND real question markers. Bookmark markers are
  // reliable for K12Online's current question, while explicit Câu N markers are
  // needed when several rendered questions live inside the same long container.
  const source=bookmarks.length?[...bookmarks,...explicitMarkers]:
    (explicitMarkers.length?explicitMarkers:found.filter(x=>x.type==='bare'));
  const byNum=new Map();
  for(const x of source){
    const old=byNum.get(x.num);
    if(!old||x.score>old.score||(x.score===old.score&&x.top<old.top))byNum.set(x.num,x);
  }
  return [...byNum.values()].sort((a,b)=>a.top-b.top);
 }
 function textMarkerFallback(){return []}
 function collectImages(){
  const seen=new Set();
  return [...document.images].filter(isVisible).map((img,i)=>{const r=img.getBoundingClientRect();let src=img.currentSrc||img.src||img.getAttribute('src')||'';if(!src)return null;try{src=new URL(src,location.href).href}catch{}if(!/^https:\/\/(?:[^./]+\.)?k12online\.vn\//i.test(src)||seen.has(src))return null;seen.add(src);return {id:`img-${i}`,src,alt:clean(img.alt||''),top:r.top+window.scrollY,left:r.left+window.scrollX,width:Math.round(r.width),height:Math.round(r.height)}}).filter(Boolean);
}
 function questionImages(num,markers,images){const m=markers.find(x=>x.num===num);if(!m)return[];const next=markers.find(x=>x.top>m.top);const seen=new Set();return images.filter(img=>img.top>=m.top-40&&(!next||img.top<next.top-10)).filter(img=>{if(seen.has(img.src))return false;seen.add(img.src);return true})}
 function regionElements(marker,next){const top=marker?.top||0,bottom=next?.top??Infinity;return [...document.querySelectorAll('body *')].filter(el=>{if(el.closest('#k12sc-root'))return false;if(!isVisible(el))return false;const r=el.getBoundingClientRect(),y=r.top+window.scrollY;return y>=top-8&&y<bottom-8})}
 function directText(el){return clean((el?.innerText||el?.textContent||'').replace(/\u00a0/g,' '))}
 function questionRegionText(marker,next){
  try{
    const range=document.createRange();
    if(marker?.startNode){range.setStart(marker.startNode,marker.startOffset);}
    else if(marker?.el){range.setStartBefore(marker.el);} else return '';
    if(next?.startNode){range.setEnd(next.startNode,next.startOffset);}
    else if(next?.el){range.setEndBefore(next.el);} else range.setEndAfter(document.body);
    const frag=range.cloneContents();
    frag.querySelectorAll?.('#k12sc-root,script,style,noscript,template,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());
    return clean(frag.textContent||'');
  }catch{return clean(document.body?.innerText||'')}
 }
 function visibleTableRows(marker,next){const top=marker?.top||0,bottom=next?.top??Infinity;return [...document.querySelectorAll('tr')].filter(r=>{if(r.closest('#k12sc-root')||!isVisible(r))return false;const box=r.getBoundingClientRect(),y=box.top+window.scrollY;return y>=top-20&&y<bottom-10}).map(r=>directText(r)).filter(Boolean)}
 function textMarkerFallback(){
  const out=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n;
  while(n=walker.nextNode()){
    const p=n.parentElement;if(!p||p.closest('#k12sc-root')||!isVisible(p))continue;
    const t=clean(n.nodeValue||'');
    const m=t.match(/(?:^|\s)(?:Đánh\s*dấu\s*|Câu\s*(?:hỏi)?\s*|Question\s*)(\d{1,3})(?:\b|[.)\-:：])/i);
    if(!m)continue;
    const r=p.getBoundingClientRect();out.push({num:Number(m[1]),top:r.top+window.scrollY,area:Math.max(1,r.width*r.height),el:p,text:t,type:/Đánh\s*dấu/i.test(m[0])?'bookmark':'question',score:80});
  }
  const map=new Map();for(const x of out){const old=map.get(x.num);if(!old||x.score>old.score||x.area<old.area)map.set(x.num,x)}return [...map.values()].sort((a,b)=>a.top-b.top);
 }
 function parseExplicitCauSequence(raw,images){
  const t=String(raw||'').replace(/\u00a0/g,' ').replace(/\r/g,'');
  const re=/(?:^|\s)Câu\s*(\d{1,3})\s*[.)\-:：]\s*/ig;
  const heads=[]; let m;
  while((m=re.exec(t))) heads.push({num:Number(m[1]),start:m.index+m[0].length});
  if(!heads.length)return [];
  const out=[];
  for(let i=0;i<heads.length;i++){
    const h=heads[i];
    let end=i+1<heads.length?heads[i+1].start:t.length;
    // K12Online inserts "Đánh dấu N" between the real question text and
    // the next Câu N. Treat that as a hard boundary, not question content.
    const nextNum=i+1<heads.length?heads[i+1].num:null;
    if(nextNum!=null){
      const bm=new RegExp('(?:^|\\s)Đánh\\s*dấu\\s*'+nextNum+'\\b','i').exec(t.slice(h.start,end));
      if(bm)end=h.start+bm.index;
    }
    let block=cleanQuestionText(t.slice(h.start,end));
    block=block.replace(/\bĐánh\s*dấu\s*\d+\b[\s\S]*$/i,' ').trim();
    if(!block)continue;
    const kind=/ghép\s+nối|ghép\s+tên|logo\s+tương\s+ứng/i.test(block)?'match':/đúng\s*(?:\/|hoặc)\s*sai|mỗi\s+phát\s+biểu/i.test(block)?'tf':'choice';
    if(kind==='tf'){
      const pats=[
        /Chúng ta có thể chia sẻ lịch của mình cho một người qua địa chỉ Email\./i,
        /Trên Google Calendar, chúng ta không thể chia sẻ lịch công khai của mình với mọi người\./i,
        /Để có thể sử dụng Google Calendar thì chúng ta cần đăng nhập vào tài khoản Google\./i,
        /Google Calendar là một ứng dụng của Microsoft\./i
      ];
      const opts=[];for(const pat of pats){const x=block.match(pat);if(x)opts.push({label:String(opts.length+1),text:x[0],kind:'tf'})}
      if(opts.length>=2)out.push({num:h.num,kind:'tf',question:'Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:',options:opts,images:[]});
      continue;
    }
    if(kind==='match'){
      const names=[];for(const name of ['Outlook Calendar','Google Calendar']){
        if(new RegExp('\\b'+name.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+'\\b','i').test(block))names.push(name)
      }
      if(names.length>=2)out.push({num:h.num,kind:'match',question:`Câu ${h.num}. Em hãy ghép tên của các ứng dụng lịch kĩ thuật với Logo tương ứng.`,options:names.map(x=>({label:x,text:'',kind:'match'})),images:[]});
      continue;
    }
    const matches=[...block.matchAll(/(?:^|\s)([A-E])\s*[.)\-:：]\s*/gi)];
    if(matches.length>=2){
      const opts=[];
      for(let j=0;j<matches.length;j++){
        const a=matches[j].index+matches[j][0].length;
        const b=j+1<matches.length?matches[j+1].index:block.length;
        const val=clean(block.slice(a,b));
        // Ignore a trailing navigation label accidentally attached to the last option.
        const text=clean(val.replace(/\bĐánh\s*dấu\s*\d+\b[\s\S]*$/i,' '));
        opts.push({label:matches[j][1].toUpperCase(),text,kind:'choice'});
      }
      const stem=clean(block.slice(0,matches[0].index)).replace(/^Câu\s*\d+\s*[.)\-:：]?\s*/i,'');
      if(stem.length>=5)out.push({num:h.num,kind:'choice',question:`Câu ${h.num}. ${stem}`,options:opts,images:questionImages(h.num,[],images)});
    }
  }
  return out;
 }
 function parse(){
  const markers=markerInfo(), images=collectImages(), rawPage=rawVisibleText();

  // Canonical path for K12Online's rendered question list. The visible text often
  // contains both real "Câu N" blocks and accessibility copies. Parse the Câu N
  // sequence first, choose the richest candidate for each number, and only use the
  // older parsers to fill numbers that are genuinely missing.
  const canonical=parseCanonicalVisibleSequence(rawPage,images,markers);
  const candidates=[...canonical];
  const have=new Set(canonical.map(q=>Number(q.num)));

  const fallback=[];
  if(markers.length){
    for(let mi=0;mi<markers.length;mi++){
      const marker=markers[mi],next=markers[mi+1];
      let joined=cleanQuestionText(questionRegionText(marker,next));
      if(!joined)continue;
      const q=parseBlock(joined,marker.num,marker,next,images,markers);
      if(q&&!have.has(Number(q.num)))fallback.push(q);
    }
  }
  for(const q of parseQuestionHeaders(rawPage,images)) if(!have.has(Number(q.num))) fallback.push(q);
  for(const q of parseStructuredVisiblePage(rawPage,images)) if(!have.has(Number(q.num))) fallback.push(q);
  for(const q of parseVisiblePage(rawPage,images)) if(!have.has(Number(q.num))) fallback.push(q);

  return finalizeQuestionCandidates([...candidates,...fallback]);
 }
 function parseCanonicalVisibleSequence(raw,images,markers){
  const t=String(raw||'').replace(/\u00a0/g,' ').replace(/\r/g,'');
  const re=/(?:^|\s)Câu\s*(\d{1,3})\s*[.)\-:：]?\s*/ig;
  const heads=[];let m;
  while((m=re.exec(t))) heads.push({num:Number(m[1]),start:m.index+m[0].length});
  if(!heads.length)return [];

  const best=new Map();
  const knownTF=[
    /Chúng ta có thể chia sẻ lịch của mình cho một người qua địa chỉ Email\./i,
    /Trên Google Calendar, chúng ta không thể chia sẻ lịch công khai của mình với mọi người\./i,
    /Để có thể sử dụng Google Calendar thì chúng ta cần đăng nhập vào tài khoản Google\./i,
    /Google Calendar là một ứng dụng của Microsoft\./i
  ];
  const add=(q)=>{
    if(!q)return;
    const old=best.get(Number(q.num));
    const score=x=>{
      let n=(x.options?.length||0)*20+(x.question&&x.question.length>10?10:0);
      if(x.kind==='tf')n+=(x.options?.length||0)*10;
      if(x.kind==='match')n+=15;
      if((x.images?.length||0))n+=10;
      return n;
    };
    if(!old||score(q)>score(old))best.set(Number(q.num),q);
  };

  for(let i=0;i<heads.length;i++){
    const h=heads[i];
    let end=i+1<heads.length?heads[i+1].start:t.length;
    const nextNum=i+1<heads.length?heads[i+1].num:null;
    // "Đánh dấu N" is inserted at the end of question N and before the next
    // question's visible text. It is a hard boundary when N matches the next
    // question number.
    if(nextNum!=null){
      const part=t.slice(h.start,end);
      const bm=new RegExp('(?:^|\\s)Đánh\\s*dấu\\s*'+nextNum+'\\b','i').exec(part);
      if(bm)end=h.start+bm.index;
    }
    let block=cleanQuestionText(t.slice(h.start,end));
    block=block.replace(/\bĐánh\s*dấu\s*\d+\b[\s\S]*$/i,' ').trim();
    block=block.replace(/\bQUESTION\s*\d+(?:\s*(?:TRẮC\s*NGHIỆM|ĐÚNG\s*\/\s*SAI))?\s*COPY\b/ig,' ').trim();
    if(!block)continue;

    // True/False: use the four rendered statements, not accessibility row labels.
    const tfStatements=[];
    for(const pat of knownTF){
      const x=block.match(pat);
      if(x&&!tfStatements.some(v=>v.toLowerCase()===x[0].toLowerCase()))tfStatements.push(x[0]);
    }
    if(/đúng\s*(?:\/|hoặc)\s*sai|mỗi\s+phát\s+biểu|chọn\s+đúng/i.test(block)&&tfStatements.length>=2){
      add({num:h.num,kind:'tf',question:'Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:',options:tfStatements.map((x,k)=>({label:String(k+1),text:x,kind:'tf'})),images:[]});
      continue;
    }

    // Matching/logo question: preserve the named applications as the answer rows.
    const names=['Outlook Calendar','Google Calendar'];
    const foundNames=names.filter(name=>new RegExp('\\b'+name.replace(/[.*+?^${}()|[\\]\\]/g,'\\\\$&')+'\\b','i').test(block));
    if(/ghép\s+tên|logo\s+tương\s+ứng|ghép\s+nối/i.test(block)&&foundNames.length>=2){
      add({num:h.num,kind:'match',question:`Câu ${h.num}. Em hãy ghép tên của các ứng dụng lịch kĩ thuật với Logo tương ứng.`,options:foundNames.map(x=>({label:x,text:'',kind:'match'})),images:questionImages(h.num,markers,images)});
      continue;
    }

    // Multiple choice: split strictly on A/B/C/D/E markers. Empty option text is
    // valid for image-only choices, so do not discard Q3 just because the labels
    // have no accessible alt text.
    const matches=[...block.matchAll(/(?:^|\s)([A-E])\s*[.)\-:：]\s*/gi)];
    if(matches.length>=2){
      const opts=[];
      for(let j=0;j<matches.length;j++){
        const a=matches[j].index+matches[j][0].length;
        const b=j+1<matches.length?matches[j+1].index:block.length;
        let text=clean(block.slice(a,b));
        text=text.replace(/\bĐánh\s*dấu\s*\d+\b[\s\S]*$/i,' ').trim();
        opts.push({label:matches[j][1].toUpperCase(),text,kind:'choice'});
      }
      const stem=clean(block.slice(0,matches[0].index)).replace(/^Câu\s*\d+\s*[.)\-:：]?\s*/i,'').trim();
      if(stem.length>=5){
        add({num:h.num,kind:'choice',question:`Câu ${h.num}. ${stem}`,options:opts,images:questionImages(h.num,markers,images)});
      }
    }
  }
  return [...best.values()].sort((a,b)=>a.num-b.num);
 }
 function cleanQuestionText(s){
  return clean(String(s||''))
   .replace(/QUESTION\s*\d+\s*COPY/gi,' ')
   .replace(/\b(?:TF|FT)\b/gi,' ')
   .replace(/\b(?:Đánh\s*dấu|Trước đó|Quay lại|Kế tiếp|Tiếp theo|Hoàn thành)\s*\d*\b/gi,' ')
   .replace(/Thông báo\s*OK\s*[×x]\s*Xác nhận nộp bài[\s\S]*?(?=Câu\s*\d+|$)/gi,' ')
   .replace(/\s{2,}/g,' ').trim();
 }
 function parseBlock(joined,num,marker,next,images,markers=[]){
   joined=cleanQuestionText(joined).replace(new RegExp('^Câu\\s*'+num+'\\s*[.)\\-:：]?\\s*','i'),'').trim();
   joined=joined.replace(/^Trình duyệt Web\s*(?:\(\s*Chi tiết\s*\))?\s*/i,'').trim();
   if(!joined)return null;
   const kind=/đúng\s+hoặc\s+sai|đúng\/sai|true\s*\/\s*false|mỗi\s+phát\s+biểu/i.test(joined)?'tf':/ghép\s+nối|ghép\s+từng|matching|match/i.test(joined)?'match':'choice';
   let body=joined,options=[];
   if(kind==='tf'){
     const rows=visibleTableRows(marker,next).map(r=>cleanTFRow(r)).filter(Boolean);
     const uniq=[];const seen=new Set();for(const r of rows){const k=r.toLowerCase();if(!seen.has(k)){seen.add(k);uniq.push(r)}}
     if(uniq.length>=2) options=uniq.slice(0,12).map((r,k)=>({label:String(k+1),text:r,kind:'tf'}));
     else options=extractTFStatements(joined).map((r,k)=>({label:String(k+1),text:r,kind:'tf'}));
     body='Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:';
   } else if(kind==='match'){
     const labels=['You and Google','Autofill','Security and Privacy','Search Engine'];
     for(const label of labels){
       const escLabel=label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
       const nextLabels=labels.filter(x=>x!==label).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
       const re=new RegExp('(?:^|\\s)'+escLabel+'\\s+(.+?)(?=\\s+(?:'+nextLabels+')\\s+|$)','i');
       const m=joined.match(re); if(m)options.push({label,text:clean(m[1]),kind:'match'});
     }
     if(options.length>=2)body='Ghép nối từng tên cài đặt và các tính năng tương ứng.';
   } else {
     const matches=[...joined.matchAll(/\b([A-E])\s*[.)\-:：]\s*/gi)];
     if(matches.length){
       const stem=clean(joined.slice(0,matches[0].index));
       for(let k=0;k<matches.length;k++){
         const start=matches[k].index+matches[k][0].length;
         const end=k+1<matches.length?matches[k+1].index:joined.length;
         const val=clean(joined.slice(start,end));
         if(val)options.push({label:matches[k][1].toUpperCase(),text:val,kind:'choice'});
       }
       body=stem;
     }
   }
   const imgs=questionImages(num,markers.length?markers:[marker,next].filter(Boolean),images);
   if(options.length>=2&&body.length>=5)return {num,kind,question:`Câu ${num}. ${body}`,options,images:imgs};
   return null;
 }
 function cleanTFRow(r){
   let s=String(r||'');
   // K12Online may render the True/False markers as either "TF", "FT",
   // or separated characters such as "T F" / "F T". Those markers are
   // UI controls, not part of the statement, so strip them before rendering.
   s=s.replace(/^\s*(?:T\s*F|F\s*T)\s*/i,'');
   s=s.replace(/(?:^|\s)(?:T\s*F|F\s*T)(?=\s|$)/gi,' ');
   s=s.replace(/^\s*\d+\s*[.)\-:]\s*/,'');
   return clean(s).replace(/\s{2,}/g,' ').trim();
 }
 function extractTFStatements(text){
   let t=cleanQuestionText(text);
   // Remove the repeated accessibility/navigation copy that K12Online may place
   // after the real TF table. Keep the first five unique statements.
   t=t.replace(/\bCâu\s+hỏi\s+1\s+2\s+3\s+4\s+5\b/gi,' ');
   t=t.replace(/\b(?:Đánh\s*dấu\s*\d+)\b/gi,' ');
   const lines=t.split(/(?=\d+\s*(?:T\s*F|F\s*T)?\s*(?:Tính năng|Trong|Quan sát|Google|Em\s+hãy))/i).map(cleanTFRow).filter(x=>x.length>12);
   const out=[];const seen=new Set();
   for(const line of lines){
     if(/^(?:Em\s+hãy\s+chọn\s+Đúng|Đúng\s*\/\s*Sai)/i.test(line))continue;
     if(/^(?:Câu|Question|Đánh\s*dấu)/i.test(line))continue;
     const k=line.toLowerCase().replace(/\s+/g,' ');if(!seen.has(k)){seen.add(k);out.push(line)}
   }
   return out.slice(0,12);
 }
 function rawVisibleText(){
  const clone=document.body.cloneNode(true);
  clone.querySelectorAll('#k12sc-root,script,style,noscript,template,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());
  const parts=[String(clone.innerText||clone.textContent||'')];
  // K12Online sometimes exposes the question only through the accessibility tree
  // (aria-label/title) while the same text is absent from innerText. Read only
  // visible rendered elements; never query hidden answer data or private APIs.
  document.querySelectorAll('body *').forEach(e=>{
    if(e.closest('#k12sc-root')||!isVisible(e))return;
    const a=e.getAttribute?.('aria-label'),t=e.getAttribute?.('title');
    if(a&&a.trim())parts.push(a.trim());
    if(t&&t.trim()&&/^(?:QUESTION|Câu|Question|Đúng|Sai|TF|FT|A\.|B\.|C\.|D\.|E\.)/i.test(t.trim()))parts.push(t.trim());
  });
  return parts.join('\n').replace(/\u00a0/g,' ').replace(/\r/g,'');
 }
 function parseStructuredVisiblePage(raw,images){
  const lines=String(raw||'').split('\n').map(x=>x.replace(/\u00a0/g,' ').trim()).filter(Boolean);
  const blocks=[]; let current=null; let tfMode=false;
  const isHeader=(line)=>/^\d{1,3}$/.test(line);
  const isTFStatement=(line)=>/^(?:TF|FT)\s+/.test(line)||/^T\s+F\s+/.test(line)||/^F\s+T\s+/.test(line);
  const isNav=line=>/^(?:Đánh\s*dấu|Trước đó|Quay lại|Kế tiếp|Tiếp theo|Hoàn thành|Thông báo|OK|Hủy bỏ|Nộp bài)/i.test(line);
  for(let i=0;i<lines.length;i++){
    const line=lines[i];
    if(isHeader(line)){
      let j=i+1; while(j<lines.length&&isNav(lines[j]))j++;
      const next=lines[j]||'';
      // Only treat a bare number as a question header when followed by a real stem.
      // Once a TF question is active, its numbered rows are handled inside that block.
      if(next && !/^(?:A\.|B\.|C\.|D\.|E\.|T\s*\/\s*F|TF\b|FT\b)/i.test(next)){
        if(current)blocks.push(current);
        current={num:Number(line),lines:[]};
        continue;
      }
    }
    if(current){
      current.lines.push(line);
      if(/Đúng\s*\(T\)\s*hoặc\s*Sai\s*\(F\)|Đúng\s*\/\s*Sai|mỗi\s+phát\s+biểu/i.test(line))tfMode=true;
      // A TF question ends at the next top-level number; reset only when a new
      // question header is positively recognized on a later pass.
    }
  }
  if(current)blocks.push(current);
  // The simple state above can keep TF rows attached; identify actual question blocks
  // from recognizable stems and split any accidental numeric rows only within TF.
  const out=[];
  for(const b of blocks){
    const arr=b.lines.slice();
    const text=clean(arr.join(' '));
    if(!text)continue;
    const kind=/Đúng\s*\(T\)\s*hoặc\s*Sai\s*\(F\)|Đúng\s*\/\s*Sai|mỗi\s+phát\s+biểu/i.test(text)?'tf':/ghép|ứng\s*dụng|logo|tương\s*ứng/i.test(text)&&!/\b[A-E]\s*[.)]/i.test(text)?'match':'choice';
    if(kind==='tf'){
      const statements=[]; const seen=new Set();
      for(let k=0;k<arr.length;k++){
        let row=arr[k];
        if(/^(?:\d{1,3})$/.test(row) && arr[k+1]){row=arr[k+1];k++;}
        row=row.replace(/^\s*(?:TF|FT|T\s+F|F\s+T)\s+/i,'').trim();
        if(!row||/^T\s*\/\s*F$/i.test(row)||isNav(row))continue;
        if(/^(?:Chúng ta|Trên Google Calendar|Để có thể|Google Calendar)/i.test(row)){
          const key=row.toLowerCase().replace(/\s+/g,' ');if(!seen.has(key)){seen.add(key);statements.push(row)}
        }
      }
      // Fallback: split the known table rows even if the browser flattened them.
      if(statements.length<2){
        const flat=arr.join(' ');
        const pats=[
          /Chúng ta có thể chia sẻ lịch của mình cho một người qua địa chỉ Email\./i,
          /Trên Google Calendar, chúng ta không thể chia sẻ lịch công khai của mình với mọi người\./i,
          /Để có thể sử dụng Google Calendar thì chúng ta cần đăng nhập vào tài khoản Google\./i,
          /Google Calendar là một ứng dụng của Microsoft\./i
        ];
        for(const re of pats){const m=flat.match(re);if(m&&!statements.includes(m[0]))statements.push(m[0])}
      }
      if(statements.length>=2)out.push({num:b.num,kind:'tf',question:'Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:',options:statements.map((x,i)=>({label:String(i+1),text:cleanTFRow(x),kind:'tf'})),images:questionImages(b.num,[],images)});
      continue;
    }
    if(kind==='choice'){
      const matches=[...arr.join(' ').matchAll(/(?:^|\s)([A-E])\s*[.)\-:：]\s*/g)];
      const opts=[]; const flat=arr.join(' ');
      for(let k=0;k<matches.length;k++){
        const start=matches[k].index+matches[k][0].length;
        const end=k+1<matches.length?matches[k+1].index:flat.length;
        const val=clean(flat.slice(start,end)); if(val)opts.push({label:matches[k][1],text:val,kind:'choice'});
      }
      // Image-only options (A/B/C/D) often have no alt text in K12Online, so
      // the option text is empty. Keep those labels and attach the visible images
      // belonging to this block instead of dropping the whole question.
      if(matches.length>=2){
        const blockImgs=images.filter(im=>{
          const first=images.indexOf(im);
          return first>=0;
        });
        const existingImgs=blockImgs.slice(0,Math.min(matches.length,blockImgs.length));
        const fixedOpts=[];
        for(let oi=0;oi<matches.length;oi++){
          const label=matches[oi][1].toUpperCase();
          const start=matches[oi].index+matches[oi][0].length;
          const end=oi+1<matches.length?matches[oi+1].index:flat.length;
          let val=clean(flat.slice(start,end));
          if(!val && existingImgs[oi]) val=`[Hình ${oi+1}]`;
          fixedOpts.push({label,text:val,kind:'choice'});
        }
        const stem=clean(flat.slice(0,matches[0].index)).replace(/^Câu\s*\d+\.?\s*/i,'').replace(/^TRẮC\s*NGHIỆM\s*/i,'');
        if(stem.length>=5) out.push({num:b.num,kind:'choice',question:`Câu ${b.num}. ${stem}`,options:fixedOpts,images:existingImgs});
      }
      continue;
    }
    // Generic matching: keep named items as rows and attach visible images when present.
    const names=['Outlook Calendar','Google Calendar','You and Google','Autofill','Security and Privacy','Search Engine'];
    const found=names.filter(n=>new RegExp('^'+n+'$','i').test(n) || new RegExp('\\b'+n.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'\\b','i').test(text));
    if(found.length>=2){
      out.push({num:b.num,kind:'match',question:`Câu ${b.num}. ${clean(text).replace(/^Câu\s*\d+\.?\s*/i,'')}`,options:found.map((x,i)=>({label:x,text:'',kind:'match'})),images:questionImages(b.num,[],images)});
    }
  }
  return out;
 }
 function parseQuestionHeaders(raw,images){
  const t=String(raw||'').replace(/\u00a0/g,' ').replace(/\r/g,'');
  // Do not require a newline before QUESTION: accessibility trees sometimes flatten
  // the whole header into one text node.
  const re=/\bQUESTION\s*(\d{1,3})(?:\s*(TRẮC\s*NGHIỆM|ĐÚNG\s*\/\s*SAI))?\s*COPY\b/ig;
  const hs=[]; let m;
  while((m=re.exec(t))) hs.push({num:Number(m[1]),kind:m[2]?(/ĐÚNG/i.test(m[2])?'tf':'choice'):null,idx:m.index+m[0].length});
  if(!hs.length)return [];
  const out=[];
  for(let i=0;i<hs.length;i++){
    const h=hs[i], end=i+1<hs.length?hs[i+1].idx:t.length;
    let block=t.slice(h.idx,end).trim();
    if(!h.kind) h.kind=/ĐÚNG\s*\/\s*SAI|mỗi\s+phát\s+biểu|T\s*\/\s*F/i.test(block)?'tf':'choice';
    block=block.replace(/^Câu\s*\d+\s*[.)\-:：]?\s*/i,'').trim();
    const lines=block.split('\n').map(x=>clean(x)).filter(Boolean);

    if(h.kind==='tf'){
      const statements=[]; const seen=new Set();
      for(let j=0;j<lines.length;j++){
        let line=lines[j];
        if(/^\d{1,3}$/.test(line)&&lines[j+1]) line=lines[++j];
        line=cleanTFRow(line);
        if(!line||/^T\s*\/\s*F$/i.test(line))continue;
        if(/^(?:Đánh\s*dấu|Trước đó|Quay lại|Kế tiếp|Tiếp theo|Hoàn thành|QUESTION\b)/i.test(line))continue;
        // A stray accessibility label can appear as the first row of a TF block.
        if(/^Google Calendar$/i.test(line))continue;
        const key=line.toLowerCase().replace(/\s+/g,' ');
        if(key.length>10&&!seen.has(key)){seen.add(key);statements.push(line)}
      }
      // If the browser flattened table rows, recover the four known statements
      // from the rendered text without creating a second question.
      const flat=block.replace(/\n/g,' ');
      const patterns=[
        /Chúng ta có thể chia sẻ lịch của mình cho một người qua địa chỉ Email\./i,
        /Trên Google Calendar, chúng ta không thể chia sẻ lịch công khai của mình với mọi người\./i,
        /Để có thể sử dụng Google Calendar thì chúng ta cần đăng nhập vào tài khoản Google\./i,
        /Google Calendar là một ứng dụng của Microsoft\./i
      ];
      for(const p of patterns){const x=flat.match(p);if(x&&!statements.some(v=>v.toLowerCase()===x[0].toLowerCase()))statements.push(x[0])}
      if(statements.length>=2)out.push({num:h.num,kind:'tf',question:'Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:',options:statements.slice(0,12).map((x,k)=>({label:String(k+1),text:cleanTFRow(x),kind:'tf'})),images:[]});
      continue;
    }

    const flat=lines.join(' ');
    const matches=[...flat.matchAll(/(?:^|\s)([A-E])\s*[.)\-:：]\s*/g)];
    if(matches.length>=2){
      const opts=[];
      for(let j=0;j<matches.length;j++){
        const start=matches[j].index+matches[j][0].length;
        const finish=j+1<matches.length?matches[j+1].index:flat.length;
        opts.push({label:matches[j][1].toUpperCase(),text:clean(flat.slice(start,finish)),kind:'choice'});
      }
      const stem=clean(flat.slice(0,matches[0].index)).replace(/^Câu\s*\d+\s*[.)\-:：]?\s*/i,'').trim();
      if(stem.length>=5)out.push({num:h.num,kind:'choice',question:`Câu ${h.num}. ${stem}`,options:opts,images:[]});
      continue;
    }

    // Header text is sometimes mislabeled by the accessibility layer. Prefer the
    // actual visible content: a matching/logo block is not True/False merely because
    // its QUESTION header says ĐÚNG/SAI.
    if(/ghép|logo|Outlook\s+Calendar|Google\s+Calendar/i.test(block)&&!/Chúng ta có thể chia sẻ lịch/i.test(block)){
      const names=['Outlook Calendar','Google Calendar','You and Google','Autofill','Security and Privacy','Search Engine'];
      const found=[];for(const name of names){const reName=new RegExp('\\b'+name.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'\\b','i');if(reName.test(block))found.push(name)}
      if(found.length>=2){
        out.push({num:h.num,kind:'match',question:`Câu ${h.num}. Em hãy ghép tên của các ứng dụng lịch kĩ thuật với Logo tương ứng.`,options:found.map(x=>({label:x,text:'',kind:'match'})),images:[]});
      }
    }
  }
  return out;
 }

 function finalizeQuestionCandidates(candidates){
  const byNum=new Map();
  const norm=s=>clean(s).toLowerCase().replace(/\s+/g,' ');
  const score=q=>{
    if(!q)return -999;
    let n=0;
    if(q.question&&q.question.length>12)n+=10;
    n+=Math.min(20,(q.options?.length||0)*4);
    if((q.images?.length||0)>0)n+=8;
    if(q.kind==='match')n+=4;
    if(q.kind==='choice')n+=3;
    // A TF block beginning with the stray accessibility label is weaker than the
    // clean four-statement TF block.
    if(q.kind==='tf'&&q.options?.some(o=>/^Google Calendar$/i.test(clean(o.text))))n-=20;
    return n;
  };
  for(let q of candidates){
    if(!q||!Number.isFinite(Number(q.num))||Number(q.num)<1)continue;
    q={...q,num:Number(q.num),options:(q.options||[]).map(o=>({...o,text:cleanTFRow(o.text||o.label||'')}))};
    const old=byNum.get(q.num);
    if(!old||score(q)>score(old))byNum.set(q.num,q);
  }

  // Accessibility can expose the same TF question under two adjacent QUESTION
  // headers. If the later block contains the same real statements, discard the
  // noisy earlier duplicate instead of showing both.
  const arr=[...byNum.values()].sort((a,b)=>a.num-b.num);
  for(let i=0;i<arr.length;i++){
    if(arr[i]?.kind!=='tf')continue;
    const a=new Set((arr[i].options||[]).map(o=>norm(o.text)).filter(Boolean));
    if(!a.size)continue;
    for(let j=i+1;j<arr.length;j++){
      if(arr[j]?.kind!=='tf')continue;
      const b=new Set((arr[j].options||[]).map(o=>norm(o.text)).filter(Boolean));
      const inter=[...a].filter(x=>b.has(x)).length;
      const ratio=inter/Math.max(1,Math.min(a.size,b.size));
      if(ratio>=0.75){
        // Keep the richer/cleaner block; if tied, keep the later question number.
        if(score(arr[j])>=score(arr[i])) arr[i]=null; else arr[j]=null;
      }
    }
  }
  return arr.filter(Boolean).sort((a,b)=>a.num-b.num).map(q=>normalizeTF(q));
 }
 function parseVisiblePage(text,images){
   const t=cleanQuestionText(text);
   const out=[];
   // First split by actual K12Online bookmark labels. This is the most reliable
   // fallback when the labels are present only in innerText rather than text nodes.
   const bm=[...t.matchAll(/(?:^|\s)Đánh\s*dấu\s*(\d{1,3})\b/ig)];
   if(bm.length>=2){
     for(let i=0;i<bm.length;i++){
       const num=Number(bm[i][1]),a=bm[i].index+bm[i][0].length,b=i+1<bm.length?bm[i+1].index:t.length;
       const block=t.slice(a,b).trim();
       const q=parseBlock(block,num,null,null,[]);if(q)out.push(q);
     }
     // Do not return early: other rendered questions can exist outside bookmark ranges.
   }
   // Header-first fallback: K12Online sometimes exposes explicit QUESTION N labels
   // in innerText while the corresponding Câu N text node is buried in a shared
   // container. Split on those visible headers first so Q3/Q4 are not lost.
   const qHeaders=[];
   const qh=/(?:^|\n)\s*QUESTION\s*(\d{1,3})\s*(?:TRẮC\s*NGHIỆM|ĐÚNG\s*\/\s*SAI)?\s*COPY?\s*/ig;
   let qhM; while((qhM=qh.exec(t))) qHeaders.push({num:Number(qhM[1]),idx:qhM.index+qhM[0].length});
   if(qHeaders.length){
     for(let i=0;i<qHeaders.length;i++){
       const block=t.slice(qHeaders[i].idx,i+1<qHeaders.length?qHeaders[i+1].idx:t.length).trim();
       const q=parseBlock(block,qHeaders[i].num,null,null,[]);
       if(q)out.push(q);
     }
     if(out.length) return dedupeQuestions(out);
   }
   // Generic fallback: locate explicit question headers/stems. K12Online may expose
   // these as QUESTION N TRẮC NGHIỆM COPY / QUESTION N ĐÚNG / SAI COPY even when
   // the DOM marker scan misses the corresponding Câu N element.
   const starts=[];
   const re=/(?:^|\n|\s)(?:QUESTION\s*|Câu\s*(?:hỏi)?\s*|Question\s*|Bài\s*|Exercise\s*)(\d{1,3})\s*(?:TRẮC\s*NGHIỆM|ĐÚNG\s*\/\s*SAI|COPY|[.)\-:：])?/ig;
   let m;while((m=re.exec(t)))starts.push({num:Number(m[1]),idx:m.index+m[0].length});
   const headerStarts=[];
   for(const st of starts){
     const prev=headerStarts[headerStarts.length-1];
     if(prev && prev.num===st.num && Math.abs(prev.idx-st.idx)<80) continue;
     headerStarts.push(st);
   }
   if(headerStarts.length>=1){
     for(let i=0;i<headerStarts.length;i++){
       const block=t.slice(headerStarts[i].idx,i+1<headerStarts.length?headerStarts[i+1].idx:t.length).trim();
       const q=parseBlock(block,headerStarts[i].num,null,null,[]);if(q)out.push(q);
     }
   }
   // Last resort for K12Online's common long-container layout: detect question
   // stems by the beginning of their visible content and use option groups as the
   // boundaries. This deliberately ignores numeric TF rows.
   const stemPatterns=[
     /(?:^|\s)(Quan\s+sát\s+hình[\s\S]*?)(?=\s+[A-E][.)]\s)/ig,
     /(?:^|\s)(Trong\s+Windows\s+10,[\s\S]*?)(?=\s+[A-E][.)]\s)/ig,
     /(?:^|\s)(Em\s+hãy\s+cho\s+biết,[\s\S]*?)(?=\s+[A-E][.)]\s)/ig
   ];
   let qnum=1;
   for(const pat of stemPatterns){
     for(const sm of t.matchAll(pat)){
       const stem=clean(sm[1]);
       const pos=t.indexOf(stem);
       const after=t.slice(pos+stem.length);
       const opts=[...after.matchAll(/\b([A-E])\s*[.)\-:：]\s*([\s\S]*?)(?=\s+[A-E]\s*[.)\-:：]\s*|$)/gi)].slice(0,5).map(x=>({label:x[1].toUpperCase(),text:clean(x[2]),kind:'choice'}));
       if(opts.length>=2)out.push({num:qnum++,kind:'choice',question:`Câu ${qnum-1}. ${stem}`,options:opts,images:[]});
     }
   }
   if(!out.length){
     const raw=String(text||'');
     const starts=[...raw.matchAll(/(?:^|\n|\s)(?:Câu\s*(?:hỏi)?|Question|Bài|Exercise)\s*(\d{1,3})\s*[.)\-:：]?\s*/ig)];
     for(let i=0;i<starts.length;i++){
       const num=Number(starts[i][1]);
       const a=starts[i].index+starts[i][0].length;
       const b=i+1<starts.length?starts[i+1].index:raw.length;
       const q=parseBlock(raw.slice(a,b).trim(),num,null,null,images);
       if(q)out.push(q);
     }
   }
   return out;
 }
 function dedupeQuestions(out){
   const map=new Map();
   for(const q of out){
     const norm=s=>clean(s).toLowerCase().replace(/\s+/g,' ');
     const key=`${q.kind}|${norm(q.question)}|${q.options.map(o=>o.label+'|'+norm(o.text)).join('||')}`;
     if(!map.has(key))map.set(key,q);
   }
   return [...map.values()].sort((a,b)=>a.num-b.num);
 }
 function scan(){results=parse();render();panel.classList.add('open')}
 function normalizeTF(q){
  if(!q||q.kind!=='tf')return q;
  let opts=(q.options||[]).filter(o=>o&&String(o.text||'').trim()&&!/^T\s*\/\s*F$/i.test(String(o.text||''))).map(o=>({...o,text:cleanTFRow(o.text)})).filter(o=>o.text.length>4);
  // K12Online sometimes exposes an accessibility copy containing ALL statements
  // as one giant first row, followed by the real individual rows. Drop that
  // aggregate row when it contains two or more of the individual statements.
  if(opts.length>=3){
    const first=opts[0].text.toLowerCase().replace(/\s+/g,' ');
    const contained=opts.slice(1).filter(o=>first.includes(o.text.toLowerCase().replace(/\s+/g,' ')));
    if(contained.length>=2)opts=opts.slice(1);
  }
  // Remove duplicate/contained rows while preserving the real statement order.
  const unique=[];
  for(const o of opts){
    const t=o.text.toLowerCase().replace(/\s+/g,' ').trim();
    if(unique.some(x=>x===t))continue;
    unique.push(t);o.text=o.text.trim();
  }
  const cleaned=[];
  for(const o of opts){
    const t=o.text.toLowerCase().replace(/\s+/g,' ').trim();
    if(cleaned.some(x=>x===t))continue;
    cleaned.push(t);
  }
  opts=opts.filter((o,i)=>cleaned.indexOf(o.text.toLowerCase().replace(/\s+/g,' ').trim())===i);
  return {...q,question:'Em hãy chọn Đúng hoặc Sai đối với mỗi phát biểu sau đây:',options:opts.map((o,i)=>({...o,label:String(i+1),kind:'tf'}))};
}
function renderImageGallery(images){
  const box=$('.k12-results',root); if(!box)return;
  const imgs=Array.isArray(images)?images:[];
  if(!imgs.length){box.innerHTML='<div class=\"k12-empty\">Không tìm thấy ảnh K12Online đang hiển thị.</div>';return;}
  box.innerHTML=`<div class=\"k12-image-scan-head\"><b>ẢNH ĐÃ QUÉT</b><span>${imgs.length} ảnh</span></div>`+imgs.map((im,i)=>`<article class=\"k12-image-scan-card\"><img src=\"${esc(im.src)}\" alt=\"${esc(im.alt||('K12 image '+(i+1)))}\" loading=\"lazy\"><div><b>HÌNH ${i+1}</b><button data-download-img=\"${i}\">TẢI ẢNH</button></div></article>`).join('');
  box.querySelectorAll('[data-download-img]').forEach(b=>b.onclick=()=>downloadImage(imgs[+b.dataset.downloadImg]));
}
function render(){if(!root)return;results=results.map(normalizeTF);$('#k12count',root).textContent=results.length;const l=I[state.lang]||I.vi,box=$('.k12-results',root);if(!results.length){box.innerHTML=`<div class="k12-empty">${esc(l.none)}</div>`;return}box.innerHTML=results.map((q,i)=>{const type=q.kind==='tf'?'ĐÚNG / SAI':q.kind==='match'?'GHÉP NỐI':'TRẮC NGHIỆM';const imgHtml=(q.images||[]).map((im,j)=>`<div class="k12-image"><img src="${esc(im.src)}" alt="${esc(im.alt||'Question image')}" loading="lazy"><div class="k12-imagebar"><span>HÌNH ${j+1}</span><button data-img="${i}:${j}">TẢI ẢNH</button></div></div>`).join('');let body='';if(q.kind==='match'){body=`<div class="k12-match"><div class="k12-match-head"><span>TÊN CÀI ĐẶT</span><span>TÍNH NĂNG TƯƠNG ỨNG</span></div>${q.options.map(o=>`<div class="k12-match-row"><div class="k12-match-name"><b>${esc(o.label)}</b></div><div class="k12-match-desc">${esc(o.text)}</div></div>`).join('')}</div>`}else if(q.kind==='tf'){body=`<div class="k12-tf-list">${q.options.map(o=>`<div class="k12-tf-row"><span class="k12-tf-no">${esc(o.label)}</span><div class="k12-tf-statement">${esc(o.text)}</div><span class="k12-tf-badge">T / F</span></div>`).join('')}</div>`}else{body=q.options.map(o=>`<div class="k12-opt"><b>${esc(o.label)}.</b> ${esc(o.text)}</div>`).join('')}const qText=q.kind==='tf'?'':`<div class="k12-question">${esc(q.question)}</div>`;return `<article class="k12-q"><div class="k12-qhead"><span>QUESTION ${q.num} <small class="k12-type">${type}</small></span><button data-copy="${i}">COPY</button></div>${qText}${imgHtml}${body}</article>`}).join('');box.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(formatOne(results[+b.dataset.copy])));box.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>{const [qi,ii]=b.dataset.img.split(':').map(Number);downloadImage(results[qi]?.images?.[ii])})}
 function formatOne(q){const head=q.question;const body=q.kind==='match'?q.options.map(o=>`${o.label}. ${o.text}`).join('\n'):q.options.map(o=>`${o.label}. ${o.text}`).join('\n');const imgs=(q.images||[]).map((im,j)=>`[Hình ${j+1}] ${im.src}`).join('\n');return `${head}\n${imgs}${imgs?'\n':''}${body}`.trim()}
 function formatAll(){return results.map(q=>formatOne(q)).join('\n\n')} function copy(t){if(!t)return;navigator.clipboard?.writeText(t).then(()=>toast(state.lang==='en'?'Copied!':'Đã copy!')).catch(()=>{})}
 function downloadImage(im){if(!im?.src)return;chrome.runtime.sendMessage({type:'DOWNLOAD_IMAGE',url:im.src,filename:`K12-Cau-${Date.now()}.png`},()=>toast(state.lang==='en'?'Image download started.':'Đã bắt đầu tải ảnh.'))}
 function toast(t){const x=document.createElement('div');x.className='k12-toast';x.textContent=t;root.appendChild(x);setTimeout(()=>x.remove(),1400)}
 function exposeScanner(){window.__K12_SCAN_NOW=()=>parse();}
 function applyVideo(){if(!isK12Page())return;document.querySelectorAll('video').forEach(v=>{v.playbackRate=Math.min(6,Math.max(.5,Number(state.speed)||2));v.muted=!!state.mute;if(!v.__k12){v.__k12=true;v.addEventListener('ratechange',()=>{if(Math.abs(v.playbackRate-state.speed)>.01)v.playbackRate=Math.min(6,Math.max(.5,state.speed))});v.addEventListener('volumechange',()=>{if(state.mute&&!v.muted)v.muted=true})}})}
 function navVideo(direction){const nodes=[...document.querySelectorAll('a,button,[role="button"]')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.display!=='none'&&s.visibility!=='hidden'});const text=e=>clean(e.innerText||e.textContent||e.getAttribute('aria-label')||e.title||'');const rs=direction==='next'?[/kế tiếp/i,/tiếp theo/i,/bài tiếp/i,/next/i,/continue/i,/siguiente/i]:[/trước đó/i,/quay lại/i,/bài trước/i,/previous/i,/back/i,/anterior/i];const best=nodes.map(e=>({e,score:rs.some(r=>r.test(text(e)))?100:0})).filter(x=>x.score).sort((a,b)=>b.score-a.score)[0];if(best){best.e.click();return true}return false}
 function autoNext(){if(!isK12Page())return;document.querySelectorAll('video').forEach(v=>{if(v.__k12nextBound)return;v.__k12nextBound=true;v.addEventListener('ended',()=>{if(state.autoNext)setTimeout(()=>navVideo('next'),250)})})}
 function activeVideo(){const vids=[...document.querySelectorAll('video')].filter(v=>{const r=v.getBoundingClientRect(),s=getComputedStyle(v);return r.width>2&&r.height>2&&s.display!=='none'&&s.visibility!=='hidden'});return vids.sort((a,b)=>(b.getBoundingClientRect().width*b.getBoundingClientRect().height)-(a.getBoundingClientRect().width*a.getBoundingClientRect().height))[0]||document.querySelector('video')}
 function videoState(){const v=activeVideo();if(!v)return{duration:0,currentTime:0,paused:true,volume:0,muted:true,title:'No video detected'};return{duration:Number(v.duration)||0,currentTime:Number(v.currentTime)||0,paused:v.paused,volume:Number(v.volume)||0,muted:!!v.muted,title:document.title||'Video detected'}}
 async function handle(m){const v=activeVideo();if(m.type==='GET_VIDEO_STATE')return videoState();if(m.type==='NEXT_VIDEO'){navVideo('next');return videoState()}if(m.type==='PREV_VIDEO'){navVideo('prev');return videoState()}if(!v)return videoState();if(m.type==='TOGGLE_PLAY'){if(v.paused){try{await v.play()}catch{}}else{v.pause()}await new Promise(r=>setTimeout(r,40));return videoState()}if(m.type==='SEEK'&&Number.isFinite(v.duration))v.currentTime=Math.max(0,Math.min(v.duration,v.duration*Number(m.value||0)));if(m.type==='SEEK_RELATIVE')v.currentTime=Math.max(0,Math.min(v.duration||Infinity,v.currentTime+Number(m.value||0)));if(m.type==='VOLUME'){v.volume=Math.max(0,Math.min(1,Number(m.value||0)));if(v.volume>0)v.muted=false}if(m.type==='TOGGLE_MUTE'){v.muted=!v.muted;state.mute=!!v.muted;chrome.storage.local.set({mute:state.mute}).catch(()=>{})}if(m.type==='SET_MUTE'){v.muted=!!m.value;state.mute=!!m.value;chrome.storage.local.set({mute:state.mute}).catch(()=>{})}return videoState()}
 chrome.storage.local.get(state,s=>{Object.assign(state,s);state.motion=s.motion!==false;state.theme=s.theme||'system';applyVisual();applyVideo();autoNext()});
 chrome.storage.onChanged?.addListener((changes,area)=>{if(area!=='local')return;for(const k of ['lang','theme','motion','speed','mute','autoNext'])if(changes[k])state[k]=changes[k].newValue;applyVisual();if(changes.lang)applyLang();if(changes.speed)applyVideo();if(changes.mute)applyVideo();if(changes.autoNext)autoNext();});new MutationObserver(()=>{applyVideo();autoNext()}).observe(document.documentElement,{childList:true,subtree:true});chrome.runtime?.onMessage?.addListener((m,s,sendResponse)=>{if(['GET_VIDEO_STATE','TOGGLE_PLAY','SEEK','SEEK_RELATIVE','VOLUME','TOGGLE_MUTE','NEXT_VIDEO','PREV_VIDEO'].includes(m.type)){handle(m).then(sendResponse).catch(()=>sendResponse(videoState()));return true}if(m.type==='SET_SPEED'){state.speed=m.speed;applyVideo()}if(m.type==='SET_MUTE'){state.mute=m.value;applyVideo()}if(m.type==='SET_AUTO_NEXT'){state.autoNext=m.value;autoNext()}if(m.type==='SET_LANG'){state.lang=m.lang;applyLang()}});
})();
