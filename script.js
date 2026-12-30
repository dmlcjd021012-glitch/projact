const frames=new Map([...document.querySelectorAll('iframe')].map(f=>[Number(f.dataset.state),f]));
const tabs=[1,5,6,7]; let screen=1,activeTab=1,transitionLock=0,timer; const notice=document.querySelector('#notice');
const draftKey='moodmap.taste.draft.v1'; let tasteDraft=null;
try{tasteDraft=JSON.parse(localStorage.getItem(draftKey)||'null')}catch(e){}
function saveTasteDraft(draft){tasteDraft=JSON.parse(JSON.stringify(draft));try{localStorage.setItem(draftKey,JSON.stringify(tasteDraft))}catch(e){}}
function getTasteDraft(){return tasteDraft;}
function sync(){document.querySelectorAll("#mood-nav button").forEach(b=>{const active=Number(b.dataset.target)===(screen===8?5:[11,12].includes(screen)?1:screen);b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});document.body.dataset.screen=screen;document.body.dataset.activeTab=activeTab;document.body.dataset.transitionLock=transitionLock;}
function unlock(){transitionLock=0;sync();}
function fail(){notice.hidden=false;notice.textContent='화면을 열 수 없어요. 다시 시도해 주세요.';unlock();}
function navigate(target,index){if(transitionLock||target===screen)return; const previous=frames.get(screen),next=frames.get(target); if(!next||!next.dataset.ready||!next.contentDocument.querySelector('.phone')){fail();return;} transitionLock=1;sync();notice.hidden=true;try{const d=next.contentDocument;const content=target===1?d.querySelector('.content'):d.querySelector('main');if(!content)throw Error('missing content');content.classList.remove('mood-enter');previous.hidden=true;next.hidden=false;screen=target;activeTab=index+1;sync();void content.offsetWidth;content.classList.add('mood-enter');clearTimeout(timer);timer=setTimeout(unlock,matchMedia('(prefers-reduced-motion: reduce)').matches?0:180);}catch(e){next.hidden=true;previous.hidden=false;screen=Number(previous.dataset.state);activeTab=tabs.indexOf(screen)+1;fail();}}
function bind(f){if(f.contentDocument?.querySelector('.phone'))f.dataset.ready='1';if(Number(f.dataset.state)===1){const b=f.contentDocument?.querySelector('.start-cta');if(b)b.onclick=(e)=>{e.preventDefault();openTaste();};}}
for(const f of frames.values()){f.addEventListener('load',()=>bind(f));if(f.contentDocument?.readyState==='complete')bind(f);}
document.querySelectorAll('#mood-nav button').forEach((b,i)=>b.addEventListener('click',()=>navigate(tabs[i],i)));
sync();
function openTaste(){if(![1,7].includes(screen)||transitionLock)return;const next=frames.get(2);if(!next?.dataset.ready){fail();return;}notice.hidden=true;next.contentWindow.restoreTasteDraft?.();tasteOrigin=screen;frames.get(screen).hidden=true;next.hidden=false;screen=2;transitionLock=1;sync();const area=next.contentDocument.querySelector('#questionArea');area.classList.remove('fade');void area.offsetWidth;area.classList.add('fade');clearTimeout(timer);timer=setTimeout(unlock,matchMedia('(prefers-reduced-motion: reduce)').matches?0:180);}
function closeTaste(){if(screen!==2||transitionLock)return;frames.get(2).contentWindow.persistTasteDraft?.();frames.get(2).hidden=true;frames.get(tasteOrigin).hidden=false;screen=tasteOrigin;activeTab=tabs.indexOf(screen)+1;sync();}

function resultTransition(target){const old=frames.get(screen),next=frames.get(target);if(!next?.dataset.ready){fail();return false;}old.hidden=true;next.hidden=false;screen=target;activeTab=1;transitionLock=1;sync();const area=next.contentDocument.querySelector('.content,#questionArea,main');if(area){area.classList.remove('mood-enter');void area.offsetWidth;area.classList.add('mood-enter');}clearTimeout(timer);timer=setTimeout(unlock,matchMedia('(prefers-reduced-motion: reduce)').matches?0:180);return true;}function openResult(answers){if(screen!==2||transitionLock)return;const f=frames.get(3);if(!f?.dataset.ready||!f.contentWindow.showResult?.(answers)){fail();return;}resultTransition(3);}function closeResult(){if(screen===3&&!transitionLock)resultTransition(1);}function editResult(){if(screen===3&&!transitionLock)resultTransition(2);}
let tasteOrigin=1, detailOrigin=5, reviewOrigin=9;
function go(t){if(transitionLock||screen===t)return;resultTransition(t);}
function openRecommend(){go(4);}
function unavailable(){notice.textContent='이 항목은 아직 예시 상세 데이터가 없어요.';notice.hidden=false;setTimeout(()=>notice.hidden=true,2200);}
let selectedMapEvent=mapEvents[0];
function detail(from,event){detailOrigin=from;const e=event||(from===8?selectedMapEvent:mapEvents[0]),d=frames.get(9).contentDocument;d.querySelector('.hero').src='./assets/'+e.img;d.querySelector('.hero').alt=e.title+' 예시 이미지';d.querySelector('.intro h1').textContent=e.title;d.querySelector('.intro .tags').replaceChildren(...e.tags.map(t=>{const x=d.createElement('span');x.textContent=t;return x}));d.querySelector('.intro .location').textContent='⌖ 예시 위치 · '+mapDistance(e);const values=d.querySelectorAll('.info-row dd');values.forEach((v,i)=>v.textContent=i===0?e.date:e===mapEvents[0]?['','11:00–19:00','무료','사전 예약 권장','잔여석에 따라 가능'][i]:'미확인');d.querySelector('.back').textContent=from===8?'〈 지도':from===6?'〈 저장':'〈 홈';d.querySelector('.review p').textContent='프로토타입용 예시 방문 후기 10개를 확인하세요.';d.querySelector('.review button').onclick=()=>review(9);window.setDetailSaved?.(d,e.title);go(9);}
function review(from){reviewOrigin=from;const d=frames.get(10).contentDocument;d.querySelector('.event').textContent=frames.get(9).contentDocument.querySelector('.intro h1').textContent;const m=d.querySelector('main');const cards=[...m.querySelectorAll('.sample-review')];for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}cards.forEach(c=>m.append(c));m.scrollTop=0;go(10);}
function connect(f){const d=f.contentDocument;if(!d?.querySelector('.phone'))return;const n=Number(f.dataset.state);const on=(sel,fn)=>d.querySelectorAll(sel).forEach(e=>{e.onclick=fn;if(e.tagName!=='BUTTON'){e.style.cursor='pointer';e.tabIndex=0;e.setAttribute('role','button');e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();fn();}}}});
if(n===1){on('.bell',()=>go(12));on('.hot-detail',()=>detail(1));const all=d.querySelector('.hot-all');if(all)all.onclick=e=>{e.preventDefault();go(11);};on('.start-cta',openTaste);}
if(n===12)on('.back',()=>go(1));
if(n===11){const back=d.querySelector('.back');if(back)back.onclick=e=>{e.preventDefault();go(1);};}
if(n===4){on('.tabs button:nth-child(2),.map',()=>go(5));on('.tabs button:nth-child(3)',()=>go(6));on('.actions button',unavailable);}
if(n===5){initMap(d,'./assets/',e=>{selectedMapEvent=e;fillPreview(frames.get(8).contentDocument,e,'./assets/');go(8)});}
if(n===8){on('.close',()=>go(5));on('.cta',()=>detail(8));}
if(n===9){on('.back',()=>go(detailOrigin));on('.review button',()=>review(9));on('.actions button',unavailable);}
if(n===10){on('.back,.cta',()=>go(reviewOrigin));}
if(n===7)on('.edit',openTaste);
}
for(const f of frames.values()){f.addEventListener('load',()=>connect(f));if(f.contentDocument?.readyState==='complete')connect(f);}
