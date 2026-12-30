{
const $=q=>document.querySelector(q),root=document.documentElement,go=root.classList.contains('go');
const hero=$('.hero'),stage=$('.stage'),white=$('.white'),bigs=[...document.querySelectorAll('.big')],head=$('header'),side=$('.side'),pin=$('.pin'),track=$('.track'),hands=$('.hands'),hi=$('.hands img'),own=$('.own'),seat=$('.seat');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),frozen=location.hash.startsWith('#t');
let W,H,run=0;
const home=!!hero;
function measure(){if(!home){H=innerHeight;W=root.clientWidth;return place()}W=root.clientWidth;H=stage.clientHeight;run=Math.max(0,track.scrollWidth-W);if(go)side.style.height=pin.clientHeight+run+'px';else side.style.height='';place()}
function place(){if(!head)return;const y=scrollY,vh=innerHeight;if(!home)return inner(y,vh);
 if(go){
  const p=cl(y/(hero.offsetHeight-H)*1.06),e=H*(1-p),small=W<800,R=W*(small?.2:.09)+W*(small?.14:.06)*p,r=Math.min(R,Math.max(0,e));
  white.style.clipPath=p>=1?'none':`path("M0 ${e-r}A${r} ${r} 0 0 0 ${r} ${e}H${W}V${H}H0Z")`;
  for(const b of bigs)b.style.transform=`translateY(${-p*H*.03}px)`;
  head.classList.toggle('solid',e<head.offsetHeight*.55);
  const x=cl(y-side.offsetTop+head.offsetHeight,0,run);track.style.transform=`translateX(${-x}px)`;
  const a=hands.parentElement,k=cl((y+vh-a.offsetTop)/(vh+a.offsetHeight));
  if(!small){hands.style.transform=`translateY(${(.5-k)*vh*.42}px)`}hi.style.transform=`translateY(${(k-.5)*6}%)`;
  const o=cl((y+vh-own.offsetTop)/(own.offsetHeight*.92));if(!small)seat.style.height=46+54*o+'%';
 }else head.classList.toggle('solid',y>H-90)}
/* inner pages: the header turns white over the sheet, the steps climb, the side index follows */
const cover=$('.open')||$('.reach'),steps=[...document.querySelectorAll('.stairs li')],idx=[...document.querySelectorAll('.idx a')];
function inner(y,vh){const room=$('.room'),sheet=$('.sheet')||$('.where'),hh=head.offsetHeight;head.classList.toggle('solid',document.body.classList.contains('solid-page')||(room?y>20:$('h1').getBoundingClientRect().top<hh+4||sheet.getBoundingClientRect().top<hh));
 if(room){const w=$('.where');room.style.setProperty('--sheet',(W<=800?w.offsetHeight:0)+'px')}
 if(go&&steps.length&&W>800){const t=$('.stairs').getBoundingClientRect().top,k=cl((vh-t)/(vh*.95));steps.forEach((s,i)=>s.style.transform=`translateY(${(1-cl(k*1.9-i*.3))*34*(i+1)/4}%)`)}else steps.forEach(s=>s.style.transform='');
 let on;for(const a of idx){const d=document.getElementById(a.hash.slice(1));if(d&&d.getBoundingClientRect().top<vh*.4)on=a}for(const a of idx)a.classList.toggle('on',a===on)}
let queued=false;addEventListener('scroll',()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;place()})},{passive:true});
/* keyboard: bring a panel into view when a link inside it is reached */
track?.addEventListener('focusin',e=>{if(!go)return;const m=e.target.closest('.m');if(!m)return;pin.scrollLeft=0;scrollTo(0,side.offsetTop-head.offsetHeight+cl(m.offsetLeft-(W-m.offsetWidth)/2,0,run))});
let nt;document.addEventListener('click',e=>{const m=$('.menu'),a=e.target.closest('a');if(m&&(!m.contains(e.target)||a))m.open=false;if(!a)return;const h=a.getAttribute('href');if(h[0]!=='#')return;const d=document.getElementById(h.slice(1));e.preventDefault();if(d){const y=h==='#top'?0:d.getBoundingClientRect().top+scrollY-(d===side?head.offsetHeight-1:h==='#offices'||h==='#built'?0:head.offsetHeight);return scrollTo({top:y,behavior:go?'smooth':'auto'})}});
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(measure,80)});addEventListener('load',measure);document.fonts?.ready.then(measure);
measure();
const jump=()=>{const d=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(d)scrollTo(0,d.getBoundingClientRect().top+scrollY-head.offsetHeight+1)};addEventListener('load',()=>setTimeout(jump,60));
window.__h={place,measure,get run(){return run}};
}

{
const $=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>[...r.querySelectorAll(q)];
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-9VRQ977528');
addEventListener('load',()=>{if(location.hostname!=='vakeelstreet.com')return;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-9VRQ977528';document.head.appendChild(s)});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.href.startsWith('https://wa.me/'))gtag('event','contact_whatsapp');else if(a.protocol==='mailto:')gtag('event','contact_email');else if(a.protocol==='tel:')gtag('event','contact_phone')});
document.addEventListener('keydown',e=>{const m=$('.menu[open]');if(e.key==='Escape'&&m){m.open=false;$('summary',m).focus()}});

/* date calculator: runs on the visitor's device */
const day=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const mon=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth()+n,1),l=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(d.getDate(),l));return x};
const get=(f,k)=>{let v=f[k]&&f[k].value;if(!v)return null;v=v.split('-');return new Date(+v[0],v[1]-1,+v[2])};
const C={cheque(d,d2){const r=[['Last day to send the notice','s. 138, proviso (b)',day(d,30)]];if(d2){r.push(['Last day for the drawer to pay','s. 138, proviso (c)',day(d2,15)]);r.push(['Last day to file the complaint','s. 142(1)(b)',mon(day(d2,16),1)])}return r},
rti(d,d2,d3){const due=day(d,30),r=[['Reply due','s. 7(1)',due]];r.push(['Last day for first appeal','s. 19(1)',day(d2||due,30)]);if(d3)r.push(['Last day for second appeal','s. 19(3)',day(d3,90)]);return r},
stamp:d=>[['Last day to stamp','s. 18(1)',mon(d,3)]],possession:d=>[['Last day for a section 6 suit','s. 6(2)(a)',mon(d,6)]]};
window.__calc=C;
for(const f of all('[data-calc]')){f.addEventListener('submit',e=>e.preventDefault());f.addEventListener('input',()=>{const d=get(f,'d'),res=$('.res',f);if(!d||d.getFullYear()<1950)return;const now=new Date();now.setHours(0,0,0,0);const dl=document.createElement('dl');for(const x of C[f.dataset.calc](d,get(f,'d2'),get(f,'d3'))){const v=document.createElement('div'),t=document.createElement('dt'),s=document.createElement('small'),b=document.createElement('dd');t.textContent=x[0];s.textContent=x[1];t.append(s);b.textContent=x[2].toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});if(x[2]<now){v.className='past';const g=document.createElement('span');g.className='vh';g.textContent=' (this date has passed)';t.append(g)}v.append(t,b);dl.append(v)}res.replaceChildren(dl)})}
const picks=all('.pick input');
if(picks.length){document.documentElement.classList.add('go');const show=k=>{for(const c of all('.calc'))c.hidden=c.dataset.id!==k;for(const p of picks)p.checked=p.value===k};
const from=()=>{const h=location.hash.slice(1);show(picks.some(p=>p.value===h)?h:'cheque');if(h)scrollTo(0,0)};for(const p of picks)p.addEventListener('change',()=>{show(p.value);history.replaceState(null,'','#'+p.value)});from();addEventListener('hashchange',from)}

/* document finder: one question at a time, nothing is sent */
const F=$('#finder');if(F){const steps=all('[data-step]',F),out=$('.out',F);let at=0;
const go=n=>{at=n;steps.forEach((s,i)=>s.hidden=i!==n);if(n===2)fill();const f=$('input,h2',steps[n]);if(n)(f.tabIndex<0?f.tabIndex=-1:0,f.focus({preventScroll:true}));if(scrollY>F.getBoundingClientRect().top+scrollY)F.scrollIntoView()};
const list=(el,a)=>{el.replaceChildren(...a.split('|').map(t=>{const l=document.createElement('li');l.textContent=t;return l}))};
const fill=()=>{const r=$('input[name=m]:checked',F);if(!r)return go(0);list($('.fdocs',F),r.dataset.docs);list($('.pap',F),r.dataset.papers);const place=F.place.value.trim(),live=F.live.value.trim(),what=r.nextElementSibling.textContent;const msg='Matter in India: '+what+'.'+(place?'\nPlace: '+place+'.':'')+(live?'\nI live in: '+live+'.':'')+'\nPapers I have: ';$('[data-go=wa]',F).href='https://wa.me/919412998272?text='+encodeURIComponent(msg);$('[data-go=mail]',F).href='mailto:vakeelstreet@gmail.com?subject='+encodeURIComponent('Matter in India')+'&body='+encodeURIComponent(msg);const m=$('.more-l',F);m.href=r.dataset.href};
for(const r of all('input[name=m]',F))r.addEventListener('click',e=>{if(e.detail)setTimeout(()=>go(1),180)});
F.addEventListener('submit',e=>{e.preventDefault();if($('input[name=m]:checked',F))go(Math.min(2,at+1))});
for(const b of all('.back',F))b.addEventListener('click',()=>go(at-1));go(0)}

/* visiting card */
const V=$('.vc');if(V){const n=$('#said');V.addEventListener('click',()=>V.setAttribute('aria-pressed',V.getAttribute('aria-pressed')!=='true'));
$('#save').addEventListener('click',()=>{const v=['BEGIN:VCARD','VERSION:3.0','N:Kaushik;Xitij;;Adv.;','FN:Xitij Kaushik','TITLE:Advocate\\, High Court of Uttarakhand','ORG:Vakeel Street','TEL;TYPE=CELL,PREF:+919412998272','TEL;TYPE=CELL:+971557353709','EMAIL;TYPE=INTERNET:vakeelstreet@gmail.com','URL:https://vakeelstreet.com','ADR;TYPE=WORK:;;Chamber No. 62\\, New Lawyers Chambers\\, High Court of Uttarakhand Compound;Nainital;Uttarakhand;;India','ADR;TYPE=WORK:;;155 Kishan Nagar Chowk;Dehradun;Uttarakhand;;India','NOTE:Writ\\, criminal\\, service\\, land and title.','END:VCARD'].join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/vcard;charset=utf-8'}));a.download='Xitij-Kaushik.vcf';document.body.append(a);a.click();a.remove();n.textContent='Contact file saved. Open it to add the contact.'});
$('#share').addEventListener('click',()=>{const d={title:'Xitij Kaushik, Advocate',url:'https://vakeelstreet.com/card/'};if(navigator.share)navigator.share(d).catch(()=>{});else navigator.clipboard.writeText(d.url).then(()=>n.textContent='Link copied.')})}
}
