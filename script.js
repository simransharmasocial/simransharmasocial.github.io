/* Everything is readable without this file. It adds the orbiting cards, the turning portrait, the ink and the reel viewer. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wide=()=>innerWidth>1000;
let lenis=null;if(!calm&&window.Lenis){lenis=new Lenis({lerp:.14,wheelMultiplier:1.05});const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||!lenis||a.classList.contains('skip'))return;const el=$(a.getAttribute('href'));if(!el)return;e.preventDefault();lenis.scrollTo(el.id==='top'?0:el,{duration:1.4});history.pushState(null,'',a.hash)});

/* ---------- reel viewer ---------- */
const dlg=$('#view'),vm=$('#vm'),order=$$('#flock .card').map(c=>c.dataset.card),all=[...order,...$$('article[id^="d-"]').map(a=>a.id.slice(2)).filter(k=>!order.includes(k))],views=d=>{const v=$('b',d).textContent;return v?v+' views':d.dataset.k};let cur=0;
const show=i=>{cur=(i+all.length)%all.length;const k=all[cur],d=$('#d-'+k),im=new Image;im.src=`img/${k}.webp`;im.alt='';vm.replaceChildren(im);$('#vb').textContent=$('p',d).textContent;$('#vt').textContent=$('h3',d).textContent;$('#vv').textContent=views(d);$('#vd').replaceChildren($('dl',d).cloneNode(true));$('#vi').href='https://www.instagram.com/'+(d.dataset.reel?'reel/'+d.dataset.reel:'p/'+d.dataset.post)+'/';$('#vp').hidden=!d.dataset.reel;dlg.scrollTop=0};
let dragged=false;
document.addEventListener('click',e=>{const c=e.target.closest('[data-card]');if(!c)return;if(dragged){dragged=false;return}show(all.indexOf(c.dataset.card));dlg.showModal();lenis&&lenis.stop()});
$('#vp').addEventListener('click',()=>{const d=$('#d-'+all[cur]),f=document.createElement('iframe');f.src=`https://www.instagram.com/reel/${d.dataset.reel}/embed/`;f.title=$('h3',d).textContent+' on Instagram';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;vm.replaceChildren(f);$('#vp').hidden=true;dlg.scrollTop=0});
$('#prev').addEventListener('click',()=>show(cur-1));$('#next').addEventListener('click',()=>show(cur+1));$('#vc').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{vm.replaceChildren();lenis&&lenis.start()});dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});

/* ---------- enquiry form ---------- */
{const d=$('#enq'),f=$('#ef'),ok=$('#ok'),btn=$('#eb'),st=$('#em'),TO='simran.sharma.social@gmail.com',URL_=(window.SITE&&window.SITE.form||'').trim(),live=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(URL_);
 if(live)$('#cf').textContent='You will get a confirmation email, and I will reply personally.';
 const info={};$$('.sv').forEach(a=>info[a.dataset.enq]=$('p',a).textContent);
 info['Freelance project']='Tell me about the brand, what you need made and when you need it.';info['Full-time role']='Tell me about the company, the role and the location.';info['Not sure yet']='Share what you are trying to achieve, and I will suggest where to start.';
 const label=v=>{$('#ed').textContent=info[v]||'';$('#es').textContent=v==='Not sure yet'?'about it.':v==='Full-time role'?'about the role.':v==='Freelance project'?'about your project.':v+'.'};
 const open=v=>{f.hidden=false;ok.hidden=true;st.textContent='';f.service.value=v;label(v);if(!live)btn.firstChild.textContent='Write the email';d.showModal();lenis&&lenis.stop();if(matchMedia('(hover:hover)').matches)f.name.focus?.()||$('#f-name').focus()};
 document.addEventListener('click',e=>{const a=e.target.closest('[data-enq]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();open(a.dataset.enq)});
 $('#f-service').addEventListener('change',e=>label(e.target.value));
 const rules={name:v=>v.trim().length>1?'':'Please add your name.',email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Please add a valid email address.',phone:v=>!v.trim()||/^[+\d][\d\s()-]{6,}$/.test(v.trim())?'':'Please check this number.',message:v=>v.trim().length>9?'':'Please write at least a short sentence.'};
 const el=n=>f.elements[n],check=n=>{const m=rules[n](el(n).value),i=el(n),s=i.parentElement.querySelector('small');s.textContent=m;if(!s.id)s.id=i.id+'-e';i.setAttribute('aria-invalid',!!m);m?i.setAttribute('aria-describedby',s.id):i.removeAttribute('aria-describedby');return!m};
 Object.keys(rules).forEach(n=>{el(n).addEventListener('blur',()=>el(n).value&&check(n));el(n).addEventListener('input',()=>el(n).getAttribute('aria-invalid')==='true'&&check(n))});
 const draft=()=>{const v=n=>el(n).value.trim();return 'mailto:'+TO+'?subject='+encodeURIComponent(v('service')+' enquiry from '+v('name'))+'&body='+encodeURIComponent(v('message')+'\n\nName: '+v('name')+'\nEmail: '+v('email')+(v('phone')?'\nPhone: '+v('phone'):'')+(v('brand')?'\nBrand: '+v('brand'):''))};
 const done=(t,p)=>{$('#ot').textContent=t;$('#op').textContent=p;f.hidden=true;ok.hidden=false;ok.focus()};
 f.addEventListener('submit',async e=>{e.preventDefault();const bad=Object.keys(rules).filter(n=>!check(n));if(bad.length){el(bad[0]).focus();return}
  if(!live){location.href=draft();st.textContent='Your email app should open with the message ready. Press send there to finish.';return}
  btn.disabled=true;st.textContent='Sending your enquiry';
  try{const r=await fetch(URL_,{method:'POST',body:new URLSearchParams(new FormData(f))}),j=await r.json();if(!j.ok)throw Error(j.error||'');const n=el('name').value.trim().split(/\s+/)[0];f.reset();done('Thank you, '+n+'.',j.reply===false?'Your enquiry has reached me. I will reply to you by email.':'Your enquiry has reached me. A confirmation email is on its way, and I will reply personally.')}
  catch(err){st.textContent='';const a=document.createElement('a');a.href=draft();a.textContent='send it by email instead';st.append(err.message==='slow'?'You have just sent an enquiry. Please wait a few minutes, or ':'This did not send. Please try again, or ',a,'.')}
  btn.disabled=false});
 $('#ec').addEventListener('click',()=>d.close());$('#ox').addEventListener('click',()=>d.close());let dn=null;d.addEventListener('pointerdown',e=>dn=e.target);d.addEventListener('click',e=>{if(e.target===d&&dn===d)d.close()});d.addEventListener('close',()=>lenis&&lenis.start())}

/* ---------- menu: steps aside while reading down, returns on the way up ---------- */
{const bar=$('.bar');let ly=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)<6)return;bar.classList.toggle('off',y>ly&&y>220);ly=y},{passive:true});
 const dark=$$('.dark,.band'),tone=()=>{const y=34;bar.classList.toggle('dk',dark.some(d=>{const r=d.getBoundingClientRect();return r.top<=y&&r.bottom>y}))};let q=0;addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;tone()})}},{passive:true});tone()}
const nav=$$('.bar nav a');
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('.hi,#intro,#stories,#reels,#posts,#onset,#freelance,#explore,#services,#experience,#questions,#contact').forEach(s=>io.observe(s))}

/* ---------- fold text: headings open like creased paper ---------- */
if(!calm){const P=3,E=x=>1-Math.pow(1-x,3);
 $$('main h2:not(#gh),.end h2').forEach(h=>{const em=$('em',h),first=document.createElement('span');[...h.childNodes].forEach(n=>{if(n!==em)first.append(n)});h.prepend(first);const L=[first,em].filter(Boolean);
  L.forEach(l=>{const b=document.createElement('b');b.append(...l.childNodes);l.append(b);l.classList.add('fd')});
  new IntersectionObserver((es,io)=>{if(!es[0].isIntersecting)return;io.disconnect();L.forEach((l,k)=>{const b=l.firstElementChild,H=l.offsetHeight,ph=H/P,pad=H*.22,fs=[];
   for(let i=0;i<P;i++){const f=document.createElement('i');f.setAttribute('aria-hidden','true');f.innerHTML=b.innerHTML;f.style.clipPath=`inset(${i?i*ph:-pad}px -8% ${i===P-1?-pad:H-(i+1)*ph-.6}px -8%)`;f.style.transformOrigin=`50% ${i*ph}px`;l.append(f);fs.push(f)}
   l.classList.add('run');const t0=performance.now()+k*170;const go=t=>{let y=0,done=true;for(let i=0;i<P;i++){const p=Math.max(0,Math.min(1,(t-t0-i*150)/820));if(p<1)done=false;const th=(1-E(p))*88*(i%2?-1:1);fs[i].style.transform=`translateY(${(y-i*ph).toFixed(2)}px) rotateX(${(-th).toFixed(2)}deg)`;fs[i].style.opacity=Math.min(1,p*4);y+=ph*Math.cos(th*Math.PI/180)}
    if(!done)requestAnimationFrame(go);else{fs.forEach(f=>f.remove());l.classList.remove('run')}};go(performance.now())})},{threshold:.35}).observe(h)})}

/* ---------- freelance: the photo opens from a small frame to full screen (no layout work while scrolling) ---------- */
if(!calm){const sec=$('.grow'),pin=$('.pin',sec),fr=$('.frame',pin),im=$('img',fr),h=$('.offer h2',pin),gc=$('.gc',pin);let top=0,H=0,vw=0,vh=0,dx=0,dy=0,last=-1;
 const measure=()=>{h.style.transform='none';const r=sec.getBoundingClientRect();top=r.top+scrollY;H=r.height;vw=pin.clientWidth;vh=innerHeight;const p=pin.getBoundingClientRect(),b=h.getBoundingClientRect();dx=vw/2-(b.left-p.left+b.width/2);dy=vh*.66-(b.top-p.top+b.height/2);last=-1;run()};
 const run=()=>{const y=scrollY-top;if(y<-vh*1.2||y>H+50)return;const p=Math.max(0,Math.min(1,y/((H-vh)*.7)));if(p===last)return;last=p;const e=p*p*(3-2*p),w=Math.min(vw*.62,370),hh=Math.min(vh*.6,500),k=1-e,big=vw>1000,z=big?.74+.26*e:.84+.16*e;
  fr.style.clipPath=`inset(${((vh-hh)/2*k).toFixed(1)}px ${((vw-w)/2*k).toFixed(1)}px round ${(30*k).toFixed(1)}px)`;im.style.transform=`translate3d(${big?(-27.5*z*k).toFixed(2):0}vw,${big?0:(6*k).toFixed(2)}vh,0) scale(${z.toFixed(4)})`;h.style.transform=`translate3d(${(dx*k).toFixed(1)}px,${(dy*k).toFixed(1)}px,0)`;pin.style.setProperty('--fo',e.toFixed(3));const o=Math.max(0,(p-.72)/.28);gc.style.opacity=o.toFixed(3);gc.style.visibility=o>0?'visible':'hidden'};
 addEventListener('scroll',run,{passive:true});new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);measure()}

/* ---------- one colour melts into the next as you scroll ---------- */
{const w=$('#wash'),S=$$('[data-bg]').map(e=>({e,c:e.dataset.bg.match(/\w\w/g).map(h=>parseInt(h,16)),y:0})),m=()=>S.forEach(s=>s.y=s.e.getBoundingClientRect().top+scrollY);let was='';
 const run=()=>{const vh=innerHeight;let c=S[0].c;for(const s of S.slice(1)){const p=(vh*.95-(s.y-scrollY))/(vh*.75);if(p<=0)break;const e=Math.min(1,p);c=c.map((v,i)=>v+(s.c[i]-v)*e)}const k='rgb('+c.map(Math.round).join(',')+')';if(k!==was)w.style.background=was=k};
 new ResizeObserver(()=>{m();run()}).observe(document.body);addEventListener('scroll',run,{passive:true});m();run()}

if(!calm){
/* ---------- giant words drift sideways behind the sections ---------- */
{const f=$$('.bgw').map(e=>({e,s:e.closest('section'),k:e.dataset.dir==='r'?1:-1,top:0,h:0,w:0})),m=()=>{f.forEach(o=>{const r=o.s.getBoundingClientRect();o.top=r.top+scrollY;o.h=r.height;o.w=o.e.offsetWidth});run()},run=()=>{const vh=innerHeight,W=innerWidth;for(const o of f){const p=(scrollY+vh-o.top)/(vh+Math.min(o.h,vh*1.6));if(p<-.05||p>1.6)continue;const a=o.k<0?W*.12:W-o.w-W*.12;o.e.style.transform='translate3d('+(a+o.k*(p*W*.34)).toFixed(1)+'px,0,0)'}};new ResizeObserver(m).observe(document.body);document.fonts&&document.fonts.ready.then(m);addEventListener('scroll',run,{passive:true})}

/* ---------- static posts slide sideways, each one swaying as it passes ---------- */
{const sec=$('.posts'),tr=$('.track',sec),pc=$$('.pc',tr);let top=0,H=0,span=0,x0=[];const m=()=>{const r=sec.getBoundingClientRect();top=r.top+scrollY;H=r.height;span=Math.max(0,tr.scrollWidth-innerWidth);x0=pc.map(p=>p.offsetLeft+p.offsetWidth/2);run()};
 const run=()=>{if(!wide()){tr.style.transform='';pc.forEach(p=>p.style.transform='');return}const vh=innerHeight,y=scrollY-top;if(y<-vh||y>H)return;const p=Math.max(0,Math.min(1,y/(H-vh))),X=-p*span+Math.max(0,-y)*.55;tr.style.transform='translate3d('+X.toFixed(1)+'px,0,0)';pc.forEach((c,i)=>{const d=(x0[i]+X)/innerWidth-.5;c.style.transform='translate3d(0,'+(Math.sin(d*4+i)*16).toFixed(1)+'px,0) rotate('+(d*5).toFixed(2)+'deg)'})};
 new ResizeObserver(m).observe(document.body);addEventListener('scroll',run,{passive:true});m()}

/* ---------- on set: photos drift at their own pace ---------- */
{const f=$$('[data-par]').map(e=>({e,k:+e.dataset.par,y:0}));const m=()=>{f.forEach(o=>{o.e.style.transform='none';const r=o.e.getBoundingClientRect();o.y=r.top+scrollY+r.height/2});run()},run=()=>{const c=scrollY+innerHeight/2;for(const o of f){const d=o.y-c;if(Math.abs(d)<innerHeight*1.6)o.e.style.transform=wide()?'translate3d(0,'+(d*o.k).toFixed(1)+'px,0) rotate('+(d*o.k*.018).toFixed(2)+'deg)':''}};new ResizeObserver(m).observe(document.body);addEventListener('scroll',run,{passive:true})}

/* ---------- lists arrive one by one ---------- */
{const g=$$('.exp article,.faq details,.serv li,.care>*,.ex img,.ot .lead,.phd .lead');g.forEach((e,i)=>{e.classList.add('rise');e.style.setProperty('--d',[...e.parentElement.children].indexOf(e)%3)});const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});g.forEach(e=>io.observe(e))}
}
{const v=$('#ov'),b=$('#op2');let held=calm;const set=()=>b.textContent=v.paused?'Play video':'Pause video';v.addEventListener('play',set);v.addEventListener('pause',set);const load=()=>{if(!v.src)v.src=v.dataset.src};new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!held){load();v.play().catch(()=>{})}}else v.pause()},{threshold:.25}).observe(v);b.addEventListener('click',()=>{load();if(v.paused){held=false;v.play()}else{held=true;v.pause()}});set()}

/* ---------- globe: a draggable sphere of reels that snaps to the nearest one ---------- */
{const c=$('#globe'),x=c.getContext('2d'),wrap=c.parentElement,g=(1+Math.sqrt(5))/2,V=[];
 {const b=[[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]],n=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)};b.forEach(v=>V.push(n(v)));for(let i=0;i<12;i++)for(let k=i+1;k<12;k++)if(Math.abs(Math.hypot(b[i][0]-b[k][0],b[i][1]-b[k][1],b[i][2]-b[k][2])-2)<.01)V.push(n([0,1,2].map(d=>b[i][d]+b[k][d])))}
 /* give neighbours different reels */
 const id=[];V.forEach((v,i)=>{const near=V.slice(0,i).map((w,k)=>[v[0]*w[0]+v[1]*w[1]+v[2]*w[2],k]).sort((a,b)=>b[0]-a[0]).slice(0,6).map(q=>id[q[1]]);let k=(i*4)%all.length;while(near.includes(k))k=(k+1)%all.length;id.push(k)});
 const im=all.map(k=>{const m=new Image;m.src=`img/${k}-c.webp`;m.onload=()=>wake();return m});
 let q=[1,0,0,0],vx=0,vy=0,dn=null,zoom=0,face=-1,on=false,run=false,W=1,H=1,D=1,sc=0,used=false;const hand=$('.hand',wrap);
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]],ax=(u,a)=>{const s=Math.sin(a/2);return[Math.cos(a/2),u[0]*s,u[1]*s,u[2]*s]},nq=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
 const rot=v=>{const[w,a,b,d]=q,t=[2*(b*v[2]-d*v[1]),2*(d*v[0]-a*v[2]),2*(a*v[1]-b*v[0])];return[v[0]+w*t[0]+b*t[2]-d*t[1],v[1]+w*t[1]+d*t[0]-a*t[2],v[2]+w*t[2]+a*t[1]-b*t[0]]};
 const turn=(dx,dy)=>{q=nq(mul(ax([0,1,0],dx),mul(ax([1,0,0],-dy),q)))};
 const label=i=>{const d=$('#d-'+all[i]);$('#gb').textContent=views(d);$('#gt').textContent=$('h3',d).textContent;$('#gp').textContent=$('dl dd:last-of-type',d).previousElementSibling.previousElementSibling.textContent;$('#go').dataset.card=all[i]};
 const fit=()=>{D=Math.min(1.5,devicePixelRatio||1);W=wrap.clientWidth;H=wrap.clientHeight;c.width=W*D;c.height=H*D;wrap.style.setProperty('--half',Math.min(H*.7,W*.62)/2+'px');wake()};
 function frame(){if(!on){run=false;return}run=true;const rolling=performance.now()-sc<170,mv=dn||rolling||Math.abs(vx)+Math.abs(vy)>.0035;
  if(!dn){turn(vx,vy);vx*=.95;vy*=.95}
  let P=V.map((v,i)=>({p:rot(v),i})),best=P.reduce((a,b)=>b.p[2]>a.p[2]?b:a);
  let off=Math.acos(Math.min(1,best.p[2]));if(!mv&&off>.0004){const u=[best.p[1],-best.p[0],0],l=Math.hypot(...u)||1;q=nq(mul(ax([u[0]/l,u[1]/l,0],off*(calm?1:.12)),q));P=V.map((v,i)=>({p:rot(v),i}))}
  const far=mv||off>.12?1:0,side=Math.min(270,W*.23)+W*.05;zoom+=(far-zoom)*(calm?1:.09);wrap.classList.toggle('moving',!!far);if(id[best.i]!==face){face=id[best.i];label(face)}
  const U=Math.min(H*.7,W*.62),big=U*(1-.46*zoom),R=U*(2.02-1.16*zoom);x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  P.sort((a,b)=>a.p[2]-b.p[2]);for(const{p,i}of P){if(p[2]<-.15)continue;const z=(p[2]+1)/2,s=big*(.22+.78*z**2.2)*(zoom>.02?1-.28*zoom:1),X=W/2+p[0]*R,Y=H/2-p[1]*R;if(X<-s||X>W+s||Y<-s||Y>H+s)continue;const m=im[id[i]];if(!m.naturalWidth)continue;const w=s*(1-.35*Math.abs(p[0])),h=s*(1-.35*Math.abs(p[1]));x.save();x.globalAlpha=Math.max(0,Math.min(1,(p[2]+.15)*1.5))*(i===best.i?1:W>1000&&(X-s/2<side||X+s/2>W-side)?zoom:.16+.84*zoom);if(x.globalAlpha<.01){x.restore();continue}x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,s*.13);x.clip();const k=Math.max(w/m.naturalWidth,h/m.naturalHeight),iw=m.naturalWidth*k,ih=m.naturalHeight*k;x.drawImage(m,X-iw/2,Y-ih/2,iw,ih);x.fillStyle=`rgba(74,14,54,${(.72*(1-z**3)).toFixed(3)})`;x.fillRect(X-w/2,Y-h/2,w,h);x.restore()}
  if(mv||off>.0006||Math.abs(far-zoom)>.002)requestAnimationFrame(frame);else run=false}
 const wake=()=>{if(on&&!run){run=true;requestAnimationFrame(frame)}};
 c.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,m:0};vx=vy=0;used=true;hand.classList.remove('show');c.setPointerCapture(e.pointerId);c.classList.add('drag')});
 c.addEventListener('pointermove',e=>{if(!dn)return;const dx=(e.clientX-dn.x)*.0062,dy=(e.clientY-dn.y)*.0062;dn.x=e.clientX;dn.y=e.clientY;dn.m+=Math.abs(dx)+Math.abs(dy);vx=vx*.4+dx*.6;vy=vy*.4+dy*.6;turn(dx,dy);wake()});
 const rel=()=>{if(!dn)return;const tap=dn.m<.02;dn=null;c.classList.remove('drag');if(tap){vx=vy=0;$('#go').click()}wake()};c.addEventListener('pointerup',rel);c.addEventListener('pointercancel',()=>{dn=null;c.classList.remove('drag');wake()});
 c.addEventListener('keydown',e=>{const k={ArrowLeft:[-.032,0],ArrowRight:[.032,0],ArrowUp:[0,-.032],ArrowDown:[0,.032]}[e.key];if(k){e.preventDefault();[vx,vy]=k;wake()}if(e.key==='Enter')$('#go').click()});
 new IntersectionObserver(e=>{on=e[0].isIntersecting;wake()}).observe(wrap);new ResizeObserver(fit).observe(wrap);turn(.4,.25);
 /* scrolling spins it too, so nobody misses that it moves */
 if(!calm){let ly=scrollY,seen=false;addEventListener('scroll',()=>{const d=scrollY-ly;ly=scrollY;if(!on||dn||Math.abs(d)>400)return;const r=wrap.getBoundingClientRect();if(r.top>innerHeight*.75||r.bottom<innerHeight*.25)return;if(!seen&&r.top<innerHeight*.35){seen=true;if(!used){hand.classList.add('show');setTimeout(()=>hand.classList.remove('show'),7200)}}turn(-d*.0024,d*.0007);sc=performance.now();wake()},{passive:true})}}

/* ---------- letter field behind the contact section, stirred by the cursor ---------- */
{const c=$('#glitch'),x=c.getContext('2d'),sec=c.parentElement,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ#@&+*?!',C=['#6b2550','#7a3560','#96507c'],HOT=['#ff9ec4','#ffc2d6','#d8c4ff','#ffb6a3'],S=24;let g=[],cw=0,rows=0,on=false,run=false,mx=-999,my=-999,last=0,D=1;
 const pick=a=>a[Math.random()*a.length|0],cell=()=>({l:pick(A),c:pick(C),h:0});
 const paintC=(i)=>{const X=i%cw*S,Y=(i/cw|0)*S,q=g[i];x.clearRect(X,Y,S,S);x.fillStyle=q.h>0?q.k:q.c;x.globalAlpha=(q.h>0?Math.min(1,q.h):.75)*q.a;x.fillText(q.l,X+S/2,Y+S/2)};
 const fit=()=>{D=1;const w=sec.clientWidth,h=sec.clientHeight;c.width=w*D;c.height=h*D;x.setTransform(D,0,0,D,0,0);x.font='500 15px ui-monospace,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';cw=Math.ceil(w/S);rows=Math.ceil(h/S);g=Array.from({length:cw*rows},(_,i)=>{const q=cell(),u=(i%cw/cw-.5)/.6,v=((i/cw|0)/rows-.34)/.52;q.a=Math.max(.1,Math.min(1,(Math.hypot(u,v)-.36)/.55));return q});g.forEach((_,i)=>paintC(i))};
 const tick=t=>{if(!on||calm){run=false;return}run=true;if(t-last>70){last=t;const n=Math.max(4,g.length*.012|0);for(let k=0;k<n;k++){const i=Math.random()*g.length|0,q=g[i];q.l=pick(A);q.c=pick(C);if(Math.random()<.045){q.h=1;q.k=pick(HOT)}paintC(i)}
   if(mx>-900){const a=mx/S|0,b=my/S|0;for(let r=-4;r<=4;r++)for(let d=-4;d<=4;d++){if(r*r+d*d>17||Math.random()>.2)continue;const X=a+d,Y=b+r;if(X<0||Y<0||X>=cw||Y>=rows)continue;const q=g[Y*cw+X];q.l=pick(A);q.h=1;q.k=Math.random()<.25?pick(HOT):'#fff3f6'}}
   for(let i=0;i<g.length;i++)if(g[i].h>0){g[i].h-=.07;paintC(i)}}
  requestAnimationFrame(tick)};
 new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!run)requestAnimationFrame(tick)}).observe(sec);new ResizeObserver(fit).observe(sec);
 sec.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});sec.addEventListener('pointerleave',()=>mx=-999)}

if(!calm){
/* ---------- portrait: turns a little toward the pointer, loose hair moves, the face stays itself ---------- */
const por=$('#por'),cv=$('canvas',por);let drawP=null,mx=0,my=0,sx=0,sy=0;
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
const portrait=async()=>{const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!gl)throw 0;const im=new Image,mp=new Image;im.src='img/simran-pink.webp';mp.src='img/portrait-map.png';await Promise.all([im.decode(),mp.decode()]);
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D a,m;uniform float t;uniform vec2 q;void main(){vec4 k=texture2D(m,v);float dz=(k.g-.42);vec2 d=vec2(q.x*.021,q.y*.010)*dz;float w=sin(t*1.05-v.y*7.)*.62+sin(t*1.9-v.y*15.+v.x*9.)*.26;d+=vec2(w*.011,sin(t*1.3-v.x*16.)*.0025)*k.r*(.62+.38*sin(t*.37));vec2 u=v-d;vec4 c=texture2D(a,u);if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)c=vec4(0.);gl_FragColor=c*(1.-smoothstep(.62,.83,v.y));}`));
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 [im,mp].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,x);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)});
 const U=n=>gl.getUniformLocation(pr,n);gl.uniform1i(U('a'),0);gl.uniform1i(U('m'),1);const ut=U('t'),uq=U('q');drawP=t=>{gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(ut,t);gl.uniform2f(uq,-sx,-sy);gl.drawArrays(gl.TRIANGLES,0,3)};drawP(0)};

/* ---------- the cards: one flock, moved by the scroll ---------- */
const cards=$$('#flock .card'),N=cards.length,BW=228,icn=$$('#flock .icn');let BH=320,IW=104;const hi=$('.hi'),hiA=$('.hl'),intro=$('#intro'),serv=$('#services'),svc=[];$$('[data-svc]').forEach(e=>svc[+e.dataset.svc]=e);
const hov=new Array(N).fill(0),hovT=new Array(N).fill(0);
const stands=$$('.stand'),docks=$$('[data-dock]'),panels=$$('.panel'),traySec=$('#reels'),endSec=$('#contact'),stories=$('#stories');
const dockOf=docks.map(d=>order.indexOf($('.card',d).dataset.card)),trayOf=order.map(k=>$(`[data-tray="${k}"]`));
let spin=.5,vel=0,down=null;
const ss=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
/* positions are measured once and reused, so scrolling never forces the page to re-measure */
const box=new Map();let Y=scrollY,resting=false;
const remeasure=()=>{const y=scrollY;[...stands,...docks,...panels,...trayOf,traySec,endSec,stories,hi,intro,serv,...svc.filter(Boolean)].forEach(e=>{const r=e.getBoundingClientRect();box.set(e,{left:r.left,top:r.top+y,width:r.width,height:r.height,ow:e.offsetWidth,i:e.dataset.tray?+getComputedStyle(e).getPropertyValue('--i'):0})})};
const R=e=>{if(e===stands[2])return e.getBoundingClientRect();const b=box.get(e);return{left:b.left,top:b.top-Y,width:b.width,height:b.height}};
/* a place on the tilted ring around a portrait box */
const ring=(i,b,big)=>{const a=spin+i/N*Math.PI*2,c=Math.cos(a),z=Math.sin(a),rx=b.width*big,h=b.width*900/640;return{x:b.left+b.width*.5+c*rx,y:b.top+h*.44+z*h*.135+c*h*.025,s:b.width/430*(.6+.2*z),r:-c*30,o:0,k:b.width/430*(.66+.2*z),z:z>=0?520+Math.round(z*200):100+Math.round((z+1)*200)}};
/* icons drift around her in the first screen */
const halo=(i,b,t)=>{const a=spin*.8+i/N*Math.PI*2,c=Math.cos(a),z=Math.sin(a),w=innerWidth,big=wide(),h=b.width*760/640,rx=big?Math.min(w*.185,b.width*.58):w*.41,f=Math.sin(t*.0011+i*1.7);return{x:b.left+b.width/2+c*rx+sx*(10+14*z),y:b.top+h*(big?.5:.5)+z*h*(big?(z<0?.42:.34):.3)+f*9+sy*8,s:.4,r:0,o:f*7+c*6,k:(big?Math.min(.8,b.width/800):.62)*(.86+.16*z),z:z>=0?540+Math.round(z*200):100+Math.round((z+1)*200)}};
const slot=(e,z,w)=>{const b=R(e);return{x:b.left+b.width/2,y:b.top+b.height/2,s:(w||box.get(e).ow)/BW,r:0,o:e.dataset.tray?(box.get(e).i-1)*3:0,k:e.dataset.svc?60/IW:.6,z}};
function frame(t){Y=scrollY;let any=false;
 sx+=(mx-sx)*.06;sy+=(my-sy)*.06;if(!down)spin+=.0021+vel;vel*=.94;
 const vh=innerHeight,W=wide(),S=stands.map(R),en=el=>ss((vh*1.02-R(el).top)/(vh*.86));
 /* portrait */
 let pb=S[0];const eI=W?ss((vh-R(intro).top)/(vh*.9)):ss((vh*.8-R(intro).top)/(vh*.65)),eS=W?en(stories):0,eE=ss((vh*1.1-R(endSec).top)/(vh*.7));
 const mb=(a,b,e)=>({left:mix(a.left,b.left,e),top:mix(a.top,b.top,e),width:mix(a.width,b.width,e)});if(eI>0)pb=mb(S[0],S[1],eI);if(W&&hi.o!==eI){hi.o=eI;hiA.style.opacity=Math.max(0,1-eI*3);hiA.style.visibility=eI>.33?'hidden':''}if(W&&eS>0)pb=mb(S[1],S[2],eS);
 const p2=R(endSec).top<vh*1.05?S[3]:pb;if(W?p2===S[3]:R(endSec).top<vh)pb=S[3];
 const ph=pb.width*900/640,seen=pb.top<vh+40&&pb.top+ph>0;any=seen;if(por.v!==seen){por.v=seen;por.style.visibility=seen?'visible':'hidden'}
 if(seen){const k=pb.width/640;por.style.transform=`translate3d(${pb.left.toFixed(1)}px,${pb.top.toFixed(1)}px,0) scale(${k.toFixed(4)}) perspective(1600px) rotateY(${(sx*4).toFixed(2)}deg)`;drawP&&drawP(t/1000)}
 /* cards */
 const pe=W?panels.map(p=>ss((vh*.92-R(p).top)/(vh*.6))):[],lv=W?panels.map((p,i)=>i<panels.length-1?ss((vh*.72-R(panels[i+1]).top)/(vh*.55)):0):[];
 const tr=W?R(traySec).top:0,eV=W?ss((vh*.98-R(serv).top)/(vh*.8)):0;
 for(let i=0;i<N;i++){const st=i/N*.42,lag=e=>ss((e-st*.55)/(1-.42*.55));
  let e1=lag(eI),q=e1<1?halo(i,S[0],t):null,m=e1;if(e1>0)q=q?blend(q,ring(i,S[1],W?.8:.62),e1):ring(i,S[1],W?.8:.62);
  if(W){
   if(eS>0){const b=ring(i,S[2],.56);const e=lag(eS);q=blend(q,b,e)}
   dockOf.forEach((d,j)=>{if(d===i&&pe[j]>0){const s=slot(docks[j],760);let e=pe[j];if(j<panels.length-1)e*=1-lv[j];q=blend(q,s,e)}});
   const eT=lag(ss((vh*.78-tr)/(vh*.74)));if(eT>0)q=blend(q,slot(trayOf[i],760+box.get(trayOf[i]).i),eT,.16*Math.sin(eT*Math.PI)*vh);
   if(svc[i]&&eV>0){const e=lag(eV);if(q.y<-300)q={...q,y:-300,x:R(svc[i]).left+60};q=blend(q,slot(svc[i],760),e);m=1-Math.min(1,e*3)}
  }
  const eC=lag(eE);if(eC>0){if(q.y<-300)q={...q,y:-300};q=blend(q,ring(i,S[3],W?1:.62),eC);m=Math.min(m,1-Math.min(1,eC*2))}
  hov[i]+=(hovT[i]-hov[i])*.16;const c=cards[i],g=icn[i],vis=q.y>-360&&q.y<vh+360,sc=vis&&m>.5,sg=vis&&!sc&&!!g;
  if(c.v!==sc){c.v=sc;c.style.visibility=sc?'visible':'hidden'}if(g&&g.v!==sg){g.v=sg;g.style.visibility=sg?'visible':'hidden'}
  if(!vis)continue;any=true;
  if(sg){g.style.zIndex=q.z;g.style.transform=`translate3d(${(q.x-IW/2).toFixed(1)}px,${(q.y-IW/2).toFixed(1)}px,0) perspective(700px) rotateY(${(m*178).toFixed(1)}deg) rotateZ(${(q.o*(1-m)).toFixed(1)}deg) scale(${(q.k*(1+m*.5)).toFixed(4)})`;continue}
  const s=q.s*(1+hov[i]*.13)*(m<1?mix(.6,1,(m-.5)*2):1);
  c.style.zIndex=hovT[i]?900:q.z;c.style.transform=`translate3d(${(q.x-BW/2).toFixed(1)}px,${(q.y-BH/2-hov[i]*14).toFixed(1)}px,0) perspective(1100px) rotateY(${(q.r*(1-hov[i])-(1-m)*178).toFixed(1)}deg) rotateZ(${q.o.toFixed(1)}deg) scale(${s.toFixed(4)})`}
 if(any)requestAnimationFrame(frame);else resting=true}
addEventListener('scroll',()=>{if(resting){resting=false;requestAnimationFrame(frame)}},{passive:true});
const blend=(a,b,e,arc=0)=>e<=0?a:e>=1?b:{x:mix(a.x,b.x,e),y:mix(a.y,b.y,e)-Math.sin(e*Math.PI)*46-arc,s:mix(a.s,b.s,e),r:mix(a.r,b.r,e),o:mix(a.o,b.o,e),k:mix(a.k||.6,b.k||.6,e),z:e>.12?b.z:a.z};
cards.forEach((c,i)=>{c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!down)hovT[i]=1});c.addEventListener('pointerleave',()=>hovT[i]=0);c.addEventListener('focus',()=>{if(c.matches(':focus-visible'))hovT[i]=1});c.addEventListener('blur',()=>hovT[i]=0);c.draggable=false});
/* drag the ring */
addEventListener('pointerdown',e=>{dragged=false;const inHero=!e.target.closest('a')&&e.target.closest('#flock .card,.hi,.hero .stand,.end .stand');if(inHero&&!dlg.open&&(e.pointerType==='mouse'?e.button===0:true))down={x:e.clientX,m:0}});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-down.x;down.x=e.clientX;down.m+=Math.abs(d);if(down.m>6){dragged=true;spin-=d*.0052;vel=-d*.0016;hovT.fill(0)}});
const up=()=>{down=null;setTimeout(()=>dragged=false,60)};addEventListener('pointerup',up);addEventListener('pointercancel',up);

portrait().then(async()=>{root.classList.add('fly');BH=cards[0].offsetHeight||BH;IW=icn[0].offsetWidth||IW;remeasure();addEventListener('resize',()=>IW=icn[0].offsetWidth||IW);new ResizeObserver(remeasure).observe(document.body);addEventListener('resize',remeasure);requestAnimationFrame(frame);document.fonts&&document.fonts.ready.then(()=>{BH=cards[0].offsetHeight||BH;remeasure()})}).catch(()=>root.classList.remove('fly'));

}
}
