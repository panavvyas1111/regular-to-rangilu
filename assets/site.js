/* Automation using Claude: Regular to Rangilu. Designed and made by CA Panav Vyas. (c) 2026. */
(()=>{'use strict';
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],R=D.documentElement;R.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const el=(t,p={},...k)=>{const e=D.createElement(t);for(const a in p)a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k);return e};
let tt;const say=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)};
const copy=async(txt,src)=>{try{await navigator.clipboard.writeText(txt);say('Copied. Paste it in Claude.')}catch{const a=el('textarea',{value:txt});a.style.cssText='position:fixed;top:0;opacity:0';D.body.append(a);a.select();let ok=false;try{ok=D.execCommand('copy')}catch{}a.remove();if(ok)say('Copied. Paste it in Claude.');else{if(src){const s=getSelection(),r=D.createRange();r.selectNodeContents(src);s.removeAllRanges();s.addRange(r)}say('Press Ctrl+C to copy the selected text')}}};
/* menu */
const mb=$('.menu'),nav=$('#nav');const setNav=on=>{nav.classList.toggle('open',on);mb.setAttribute('aria-expanded',String(on));$('.ml',mb).textContent=on?'Close':'Menu';D.body.style.overflow=on?'hidden':''};
mb.onclick=()=>setNav(!nav.classList.contains('open'));D.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);mb.focus()}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&!e.relatedTarget.closest('.top'))setNav(false)});
/* a copied button says so in its own place */
const done=b=>{if(b._t)return;const w=b.offsetWidth,o=b.textContent;b.style.minWidth=w+'px';b.classList.add('ok');b.textContent='Copied';b._t=setTimeout(()=>{b.textContent=o;b.classList.remove('ok');b.style.minWidth='';b._t=0},1500)};
/* prompts */
const open=(s,on)=>{s.classList.toggle('open',on);const b=$('.more',s);if(b){b.textContent=on?'Show less':'Show full prompt';b.setAttribute('aria-expanded',String(on))}};
const fh=()=>$$('.sheet.long').forEach(s=>s.style.setProperty('--fh',$('footer',s).offsetHeight+'px'));addEventListener('resize',fh);
D.addEventListener('click',e=>{const c=e.target.closest('.copy');if(c){const s=c.closest('.sheet'),t=c.dataset.target;const p=t?$('#'+t):s&&$('pre',s);if(p){if(s&&s.classList.contains('long')&&!navigator.clipboard)open(s,true);copy(p.textContent,p);done(c)}}
 const m=e.target.closest('.more');if(m){const s=m.closest('.sheet'),on=!s.classList.contains('open');open(s,on);if(!on)s.scrollIntoView({block:'start'})}});
const jump=()=>{const t=location.hash&&D.getElementById(decodeURIComponent(location.hash.slice(1)));if(t&&t.matches('.long'))open(t,true)};addEventListener('hashchange',jump);
/* moving between pages without a reload */
const SC=window.SCENES,PG=window.PAGES,W0=$('#wash'),wc=$('canvas',W0);let redo=null,busy=false,cur=location.pathname.split('/').pop()||'index.html';
const run=(ms,f)=>new Promise(done=>{const t0=performance.now();let e=false;const fin=()=>{if(!e){e=true;done()}},st=n=>{if(e)return;const u=Math.min(1,Math.max(0,(n-t0)/ms));f(u);u<1?requestAnimationFrame(st):fin()};requestAnimationFrame(st);setTimeout(fin,ms+500)});
const VER=($('script[src*="site.js"]').getAttribute('src').split('?')[1])||'',cache=new Map;
const load=f=>{if(!cache.has(f))cache.set(f,fetch(f,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(t=>{const d=new DOMParser().parseFromString(t,'text/html');if(!d.querySelector('#main')||!t.includes('site.js?'+VER))throw Error('version');return d}).catch(e=>{cache.delete(f);throw e}));return cache.get(f)};
const fileOf=u=>u.pathname.split('/').pop()||'index.html';
const inside=a=>{if(!a||a.target||a.hasAttribute('download'))return null;const u=new URL(a.href,location.href);return u.origin===location.origin&&u.pathname.replace(/[^/]*$/,'')===location.pathname.replace(/[^/]*$/,'')&&fileOf(u)in PG?u:null};
const web=/^http/.test(location.protocol);
let key=(history.state&&history.state.k)||String(Date.now());const POS=(()=>{try{return JSON.parse(sessionStorage.getItem('r2r-pos')||'{}')}catch{return{}}})();
if(web){history.scrollRestoration='manual';history.replaceState({k:key},'')}
let pt;addEventListener('scroll',()=>{if(busy)return;clearTimeout(pt);pt=setTimeout(()=>{if(busy)return;POS[key]=scrollY;try{sessionStorage.setItem('r2r-pos',JSON.stringify(POS))}catch{}},120)},{passive:true});
const land=(hash,y)=>{const t=hash&&D.getElementById(decodeURIComponent(hash.slice(1)));const jp=y=>scrollTo({top:y,behavior:'instant'});if(y!=null)jp(y);else if(t){if(t.matches('.long'))open(t,true);t.scrollIntoView({behavior:'instant'})}else jp(0);return t};
const swap=(d,f)=>{$('#main').replaceWith(D.adoptNode(d.querySelector('#main').cloneNode(true)));D.title=d.title;D.body.className=d.body.className;const m=$('meta[name=description]'),n=d.querySelector('meta[name=description]');if(m&&n)m.content=n.content;const c=$('link[rel=canonical]'),q=d.querySelector('link[rel=canonical]');if(c&&q)c.href=q.href;$('.foot').classList.toggle('tall',f==='index.html');$$('.top a,.sheetnav a').forEach(a=>{a.getAttribute('href')===f&&!a.matches('.logo')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});cur=f;redo=null;QK._gl._back()};
const go=async(url,{x=innerWidth/2,y=innerHeight/2,back=false}={})=>{const f=fileOf(url);if(busy)return;busy=true;clearTimeout(pt);const plain=calm.matches||!SC,col=PG[f][1];try{const got=load(f);got.catch(()=>{});
 if(!plain){SC.hold(true);W0.className='on';await run(back?340:500,u=>SC.flood(wc,u,x,y,col))}
 const d=await got;if(!back){POS[key]=scrollY;key=String(Date.now());history.pushState({k:key},'',url.href)}
 swap(d,f);const t=land(url.hash,back?POS[key]??(url.hash?null:0):null);mount();SC&&SC.mount();const h=$('#main h1');
 if(!plain){const r=h&&h.getBoundingClientRect();let g=null;if(h&&h.closest('.band')&&r.top>=0&&r.bottom<innerHeight){g=h.cloneNode(true);const cs=getComputedStyle(h),dx=innerWidth/2-(r.left+Math.min(r.width,innerWidth)/2),dy=innerHeight/2-(r.top+r.height/2);g.className='glide';g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;font-size:${cs.fontSize}`;W0.append(g);h.style.visibility='hidden';const s=innerWidth>860?1.18:1;g.animate([{opacity:0,transform:`translate(${dx}px,${dy+18}px) scale(${s})`},{opacity:1,transform:`translate(${dx}px,${dy}px) scale(${s})`}],{duration:220,easing:'ease-out',fill:'both'});await new Promise(q=>setTimeout(q,220));g.animate([{transform:`translate(${dx}px,${dy}px) scale(${s})`},{transform:'none'}],{duration:760,easing:'cubic-bezier(.6,0,.1,1)',fill:'both'})}
  else await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));await run(760,u=>SC.drain(wc,u,col));SC.hold(false);if(h)h.style.visibility='';if(g)g.remove();W0.className=''}
 busy=false;if(t){t.tabIndex<0&&!t.hasAttribute('tabindex')&&t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}else $('#main').focus({preventScroll:true})
 }catch(e){busy=false;W0.className='';SC&&SC.hold(false);if(back)location.reload();else location.href=url.href}};
D.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||!web||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const u=inside(a);if(!u)return;if(fileOf(u)===cur){if(!u.hash){e.preventDefault();scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})}return}e.preventDefault();const r=a.getBoundingClientRect();go(u,e.clientX||e.clientY?{x:e.clientX,y:e.clientY}:{x:r.left+r.width/2,y:r.top+r.height/2})});
addEventListener('popstate',()=>{const u=new URL(location.href),f=fileOf(u);const k=(history.state&&history.state.k)||null;if(k)key=k;else{key=String(Date.now());history.replaceState({k:key},'')}if(f===cur){if(k)land(u.hash,POS[key]);return}if(busy||!(f in PG)){location.reload();return}go(u,{back:true})});
const warm=e=>{const a=e.target.closest&&e.target.closest('a[href]'),u=a&&web&&inside(a);if(u&&fileOf(u)!==cur)load(fileOf(u)).catch(()=>{})};D.addEventListener('pointerover',warm,{passive:true});D.addEventListener('focusin',warm);D.addEventListener('touchstart',warm,{passive:true});
if(web&&!(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||''))))addEventListener('load',()=>setTimeout(async()=>{SC&&!calm.matches&&SC.warm();for(const f of Object.keys(PG))if(f!==cur)try{await load(f)}catch{}},1800));
matchMedia('(max-width:860px)').addEventListener('change',()=>redo&&redo());
/* the first button burns the page open */
D.addEventListener('click',e=>{const b=e.target.closest('#fire'),B=window.BONFIRE;if(!b||!B||calm.matches||e.button||e.metaKey||e.ctrlKey||e.shiftKey||busy)return;if(B.on){e.preventDefault();return}const T=$('#topics'),r=b.getBoundingClientRect(),kb=!(e.clientX||e.clientY),x=kb?r.left+r.width/2:e.clientX,y=kb?r.top+r.height/2:e.clientY;
 const still=()=>{const bx=el('div',{className:'snap'});['.hero','.topics'].forEach(q=>{const o=$(q),R0=o.getBoundingClientRect();if(R0.bottom<0||R0.top>innerHeight)return;const c=o.cloneNode(true),A=$$('canvas',o),Z=$$('canvas',c);A.forEach((v,i)=>{const n=el('canvas');n.width=v.width||1;n.height=v.height||1;try{if(v._job&&v.id==='hero')v._job.draw(0,0);v.width&&n.getContext('2d').drawImage(v,0,0)}catch{}n.className=Z[i].className;n.style.cssText=v.id==='hero'?'position:absolute;inset:0;width:100%;height:100%':'';Z[i].replaceWith(n)});c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));c.removeAttribute('id');$$('.pre',c).forEach(n=>n.classList.remove('pre'));c.style.cssText+=`;position:absolute;left:0;top:${R0.top}px;width:${R0.width}px;height:${R0.height}px;min-height:0;margin:0`;bx.append(c)});return bx};
 const open=()=>{if(web){POS[key]=scrollY;key=String(Date.now());history.pushState({k:key},'','#topics')}scrollTo({top:T.getBoundingClientRect().top+scrollY,behavior:'instant'});$$('.pre',T).forEach(n=>n.classList.remove('pre'));T.setAttribute('tabindex','-1');T.focus({preventScroll:true})};
 if(B.run({btn:b,x,y,sheet:still,open,q:SC?Math.max(.7,SC.q):1}))e.preventDefault()});
/* buttons and cards lean towards the pointer and catch its light; a press prints a ring of dots */
const LEAN='.btn,.copy,.menu,.chips button,.chips a,.more,.acts a,.lk,#cr,.mail button,.file,.next,.road,.get.big a,.quick,.made img',fine=matchMedia('(hover:hover) and (pointer:fine)');
const live=new Map;let lr=0;const spring=()=>{lr=0;for(const[e,s]of live){let mv=0;for(let i=0;i<4;i++){const g=s.t[i]-s.x[i];s.v[i]=(s.v[i]+g*.16)*.74;s.x[i]+=s.v[i];mv+=Math.abs(g)+Math.abs(s.v[i])}const S=e.style;if(mv<.02&&!s.in){live.delete(e);for(const k of['--rx','--ry','--tx','--ty'])S.removeProperty(k);continue}S.setProperty('--rx',s.x[0].toFixed(2)+'deg');S.setProperty('--ry',s.x[1].toFixed(2)+'deg');S.setProperty('--tx',s.x[2].toFixed(2)+'px');S.setProperty('--ty',s.x[3].toFixed(2)+'px');if(mv<.02)s.rest=1}if([...live.values()].some(s=>!s.rest))lr=requestAnimationFrame(spring)};const wake=()=>{if(!lr)lr=requestAnimationFrame(spring)};
D.addEventListener('pointermove',e=>{if(!fine.matches||e.pointerType==='touch'||calm.matches)return;const n=e.target.closest&&e.target.closest(LEAN);for(const[q,s]of live)if(q!==n&&s.in){s.in=0;s.rest=0;s.t=[0,0,0,0];wake()}if(!n)return;let s=live.get(n);if(!s||!s.in){const r=n.getBoundingClientRect();s=s||{x:[0,0,0,0],v:[0,0,0,0],t:[0,0,0,0]};s.in=1;s.l=r.left+scrollX-s.x[2];s.o=r.top+scrollY-s.x[3];s.w=r.width;s.h=r.height;live.set(n,s)}
 const u=Math.min(1,Math.max(0,(e.pageX-s.l)/s.w)),v=Math.min(1,Math.max(0,(e.pageY-s.o)/s.h)),big=s.w>330,flat=n.matches('.quick,.menu'),a=flat?0:big?4.5:15,m=big?0:7;s.t=[(.5-v)*a*(big?1:1.3),(u-.5)*a,(u-.5)*m,(v-.5)*m*.7];s.rest=0;n.style.setProperty('--mx',(u*100).toFixed(1)+'%');n.style.setProperty('--my',(v*100).toFixed(1)+'%');wake()},{passive:true});
D.documentElement.addEventListener('pointerleave',()=>{for(const s of live.values()){s.in=0;s.rest=0;s.t=[0,0,0,0]}wake()});
D.addEventListener('pointerdown',e=>{const n=e.target.closest&&e.target.closest(LEAN+',.opts label');if(!n||n.matches('.quick,img,#fire')||calm.matches)return;const h=n.matches('label')?$('span',n):n,r=h.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,z=Math.max(Math.hypot(x,y),Math.hypot(r.width-x,y),Math.hypot(x,r.height-y),Math.hypot(r.width-x,r.height-y))*2.4;const d=el('i',{className:'rip'});d.style.cssText=`left:${x-z/2}px;top:${y-z/2}px;width:${z}px;height:${z}px`;h.append(d);setTimeout(()=>d.remove(),750)},{passive:true});
/* one pane of glass glides from row to row */
const glide=(box,sel,home)=>{if(!box||box._gl)return;const host=box.matches('ul,ol')?box.parentElement:box;const g=el('i',{className:'gld'});g.setAttribute('aria-hidden','true');host.classList.add('gh');host.prepend(g);box._gl=g;let on=null;const put=(a,rest)=>{if(!a){g.style.opacity=0;on=null;return}let X=0,Y=0;for(let n=a;n&&n!==host;n=n.offsetParent){X+=n.offsetLeft;Y+=n.offsetTop}const m=host===box?0:16,px=rest===undefined&&!on;if(px)g.style.transition='opacity .2s';g.style.width=a.offsetWidth+m*2+'px';g.style.height=a.offsetHeight+'px';g.style.transform=`translate(${X-m}px,${Y}px)`;if(px){g.offsetWidth;g.style.transition=''}g.style.opacity=1;on=a};const back=()=>put(home&&home(),1);box.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const a=e.target.closest(sel);if(a&&a!==on)put(a)});box.addEventListener('pointerleave',back);box.addEventListener('focusin',e=>{const a=e.target.closest(sel);if(a&&a.matches(':focus-visible'))put(a)});box.addEventListener('focusout',back);g._back=back;back()};
const QK=$('.quick');glide(QK,'a',()=>$('.quick a[aria-current]'));(D.fonts&&D.fonts.ready||Promise.resolve()).then(()=>QK._gl._back());addEventListener('resize',()=>QK._gl._back());
/* the credit travels with copied text */
D.addEventListener('copy',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;const s=String(getSelection());if(s.length<200||!e.clipboardData)return;e.preventDefault();e.clipboardData.setData('text/plain',s+'\n\nBy CA Panav Vyas. Automation using Claude: Regular to Rangilu\n'+location.href.split('#')[0])});
console.log('%cCA Panav Vyas','font:32px Georgia;color:#6A1B9A','\nAutomation using Claude: Regular to Rangilu. Designed and made by CA Panav Vyas. All rights reserved.');
/* sections rise gently the first time they are seen */
const RV='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');RV.unobserve(e.target)}}),{rootMargin:'0px 0px -7%'}):null;
const reveal=()=>{if(!RV||calm.matches)return;$$('.body>section>*,.walk>li,.res,.uc>header,.ex,.cases>div,.lg,.shelf li,.road,.rule4 dl>div,.topics header,.list .sheet').forEach(e=>{const r=e.getBoundingClientRect();if(r.top>innerHeight*1.02){e.classList.add('pre');RV.observe(e)}})};
let tocO=null;const mount=()=>{
/* topics */
const pans=$$('.pan');if(pans.length){const act=p=>{pans.forEach(q=>{const on=q===p;q.classList.toggle('on',on);const j=$('.motif',q)._job;if(j){j.live=innerWidth<=860||on;j.on=j.live&&j.seen}});SC&&SC.kick()};pans.forEach(p=>{p.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')act(p)});p.addEventListener('focus',()=>act(p))});act(pans[0]);redo=()=>act($('.pan.on')||pans[0])}
fh();jump();
$$('.shelf,.cases ul,.exlinks,.get:not(.big),.lg ul,.tl').forEach(u=>glide(u,'a'));
if($('#fire')&&!calm.matches){const w=()=>('requestIdleCallback'in window?requestIdleCallback:setTimeout)(()=>window.BONFIRE.warm());if(window.BONFIRE)w();else{const s=el('script',{src:'assets/bonfire.js?'+VER});s.onload=w;D.head.append(s)}}
/* contents */
const toc=$$('.toc a');if(toc.length&&'IntersectionObserver'in window){tocO&&tocO.disconnect();const o=tocO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)toc.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-10% 0px -75%'});toc.forEach(a=>{const h=D.getElementById(a.hash.slice(1));h&&o.observe(h)})}
/* token estimate */
const tk=$('#tokt');if(tk){const f=()=>{const n=Math.ceil(tk.value.length/4);$('#toko').replaceChildren('About ',el('b',{textContent:n.toLocaleString('en-IN')}),n===1?' token':' tokens')};tk.oninput=f;f()}
/* skill name */
const rn=$('#rn');if(rn){const f=()=>{const s=rn.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'your-subject';$('#rn1').textContent='name: '+s;$('#rn2').textContent=s};rn.oninput=f;f();$('#rnc').onclick=()=>copy($('#rn1').textContent)}
/* section finder */
const fq=$('#fq');if(fq){const S=JSON.parse($('#secs').textContent),n=s=>s.toLowerCase().replace(/\s|-/g,'');const f=()=>{const q=fq.value.trim().replace(/^(section|sec\.?|u\/s)\s*/i,''),k=n(q),o=$('#fr');if(!k){o.textContent='Type a section number or a word such as cash.';return}
 const num=/\d/.test(k),lead=v=>new RegExp('(^|[^0-9a-z])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![0-9a-z])','i').test(v.replace(/[\s-]/g,''));
 let h=num?[...S.filter(r=>n(r[0])===k),...S.filter(r=>n(r[0])!==k&&n(r[0]).startsWith(k+'(')),...S.filter(r=>n(r[0])!==k&&!n(r[0]).startsWith(k+'(')&&lead(r[1]))]:S.filter(r=>(r[2]||'').toLowerCase().includes(q.toLowerCase()));
 if(!h.length){o.textContent='Nothing found. Try the main section, such as 40A in place of 40A(5).';return}
 const more=h.length-40;const tb=el('tbody');h.slice(0,40).forEach(r=>tb.append(el('tr',{},el('td',{textContent:r[0]}),el('td',{textContent:r[1]}),el('td',{textContent:r[2]||''}))));
 o.replaceChildren(el('div',{className:'tw',tabIndex:0},el('table',{},el('thead',{},el('tr',{},...['1961 Act','2025 Act','Subject'].map(x=>el('th',{textContent:x})))),tb)));if(more>0)o.append(el('p',{className:'small',textContent:more+' more. Type a longer word to narrow the list.'}))};fq.oninput=f;f()}
/* extension brief */
const bf=$('#bf');if(bf){const I=JSON.parse($('#ideas').textContent),out=$('#bo'),F=bf.elements;const perm={'Any page I open':'Use only the activeTab and scripting permissions, so that it works only when I click it.','Its own popup only':'It must not read any web page. Ask for the storage permission only if it has to remember something.','Downloads only':'Use only the downloads permission. It must not read any web page.','New tab page':'It replaces the new tab page only. It must not read any other page.'};
 const dot=s=>s.trim().replace(/([^.!?])$/,'$1.');
 const f=()=>{const w=F.w.value,page=w==='Any page I open',n=F.n.value.trim()||'My Extension',by=F.by.value.trim();out.textContent=`You are a senior Chrome extension developer building for a Chartered Accountant's office in India. Build a complete, working extension and give it to me as one zip file.

NAME
${n}

WHAT IT DOES
${dot(F.d.value)||'Ask me what it should do before you build anything.'}

WHERE IT WORKS
${w}.

WHAT IT MUST LEAVE ALONE
${dot(F.x.value)||'Anything I have not asked for.'}

POPUP
1. The name of the extension${by?`, with "Created by ${by}" below it`:''}.
2. At the bottom of the popup, in small readable text: "Inspired by CA Panav Vyas". Show it on every screen of the popup.
3. One clear main button, and a short message that says what happened.
4. A way to undo or switch it off.

CREDIT
End the description in manifest.json with "Inspired by CA Panav Vyas." and write the same line in the README. Keep this credit in every later version.

TECHNICAL RULES
1. Manifest V3, plain JavaScript, no outside libraries, no network calls.
2. ${perm[w]}
3. Store nothing unless the task needs it. If you store something, keep it on this computer and add a button to delete it.
4. ${page?'Keep the links, tables, forms and figures on the page exactly as they were.':'Save files with clear names and check for an empty entry.'}
5. Include an icon, a version number and a short README in plain English.

BEFORE YOU GIVE ME THE ZIP
1. ${page?'I have attached a test page. Run the extension\'s logic on it with code and show me what it found.':'Test it with code on made-up data: a normal case, an empty case and a wrong entry.'}
2. Fix anything that fails and run the test again.
3. List every permission with one line on why it is needed.
4. Confirm that "Inspired by CA Panav Vyas" appears in the popup, the manifest and the README.
5. Give me the steps to load it in Chrome, in five lines or fewer.`};
 bf.oninput=f;bf.onsubmit=e=>e.preventDefault();bf.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const x=I[b.dataset.i];F.n.value=x[0];F.d.value=x[1];F.w.value=x[2];$$('[data-i]',bf).forEach(z=>z.setAttribute('aria-pressed',String(z===b)));f()};$('[data-i]',bf).click()}
/* prompt search */
const pq=$('#pq');if(pq){let t='';const L=$$('.list .sheet');const f=()=>{const q=pq.value.trim().toLowerCase();let c=0;L.forEach(s=>{const on=(!t||s.dataset.topic===t)&&(!q||s.textContent.toLowerCase().includes(q));s.hidden=!on;c+=on});$('#pc').textContent=c?`${c} prompt${c>1?'s':''}`:'No prompt matches. Try a shorter word or choose All.';fh()};pq.oninput=f;$$('[data-t]').forEach(b=>b.onclick=()=>{t=b.dataset.t;$$('[data-t]').forEach(z=>z.setAttribute('aria-pressed',String(z===b)));f()});f()}
/* exercises light the word */
const clo=$('#cloth');if(clo){const B=$$('[data-ex]'),K='r2r-exercises';let S;try{S=new Set(JSON.parse(localStorage.getItem(K)||'[]'))}catch{S=new Set}let lv=0;const paint=SC&&SC.word(clo,{w:.92,h:.8,y:.5,level:()=>lv});
 const draw=()=>{const n=B.filter(b=>S.has(b.dataset.ex)).length;B.forEach(b=>b.checked=S.has(b.dataset.ex));lv=n/B.length;$('#cn').textContent=n===B.length?`All ${n} done. Regular to Rangilu.`:`${n} of ${B.length} done`;clo.setAttribute('aria-label',`The word Rangilu, ${n} of ${B.length} parts lit`);paint&&paint()};
 const save=()=>{try{localStorage.setItem(K,JSON.stringify([...S]))}catch{}draw()};B.forEach(b=>b.onchange=()=>{b.checked?S.add(b.dataset.ex):S.delete(b.dataset.ex);save()});$('#cr').onclick=()=>{S.clear();save();say('Cleared')};draw()}
/* mail kit */
const box=$('#mb');if(box){const A=JSON.parse($('#mails').textContent),fa=$('#fa'),ta=$('#ta');let a=A[0];const txt=()=>a.prompt.replace('{FROM}',fa.value.trim()||'YOUR OTHER EMAIL ADDRESS');const url=m=>'https://mail.google.com/mail/?'+(fa.value.trim()?'authuser='+encodeURIComponent(fa.value.trim())+'&':'')+'view=cm&fs=1&to='+encodeURIComponent(ta.value.trim())+'&su='+encodeURIComponent(m[0])+'&body='+encodeURIComponent(m[1]);
 const draw=()=>{const P=el('pre',{id:'mp',textContent:txt()});box.replaceChildren(el('p',{textContent:a.line}),...a.mails.map((m,i)=>el('article',{className:'mail'},el('h3',{textContent:`${i+1}. ${m[0]}`}),el('p',{textContent:m[1]}),el('div',{},el('a',{className:'btn',href:url(m),target:'_blank',rel:'noopener',textContent:'Open in Gmail'}),el('button',{type:'button',textContent:'Copy subject',onclick:()=>copy(m[0])}),el('button',{type:'button',textContent:'Copy mail',onclick:()=>copy(m[1])})))),el('article',{className:'sheet'},el('header',{},el('div',{},el('h3',{textContent:'Prompt for Claude'})),el('button',{type:'button',className:'copy',textContent:'Copy prompt'})),P),el('details',{},el('summary',{textContent:'Answer key'}),el('ol',{},...a.key.map(k=>el('li',{textContent:k})))))};
 const upd=()=>{$('#mp').textContent=txt();$$('.mail .btn').forEach((b,i)=>b.href=url(a.mails[i]))};fa.oninput=ta.oninput=upd;$$('[data-m]').forEach(b=>b.onclick=()=>{a=A[b.dataset.m];$$('[data-m]').forEach(z=>z.setAttribute('aria-pressed',String(z===b)));draw()});draw()}

/* roadmap */
if($('#rm')){const st=()=>window.ROADMAP&&window.ROADMAP({say,copy});if(window.ROADMAP)st();else{const s=el('script',{src:'assets/roadmap.js?'+VER});s.onload=st;D.head.append(s)}}
reveal()};
mount();if(web){const n=performance.getEntriesByType('navigation')[0];if(n&&n.type!=='navigate'&&POS[key]!=null)land('',POS[key])}
})();
