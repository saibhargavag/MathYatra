/* To use your own Supabase project for sign-in and saved progress when you host this file yourself,
   paste the project URL and the anon (public) key here. Leave both empty to run without accounts. */
const CONFIG={supabaseUrl:'',supabaseAnonKey:'',lang:'en'};
/* recorded narration, filled in by build.py. For each voice language: f = MP3 names in audio/<lang>/, c = hash of the English line -> [file index, start second, length in seconds] */
const AUDL={/*AUDL*/};
const LNAME={en:'English',hi:'हिन्दी (Hindi)',te:'తెలుగు (Telugu)',ta:'தமிழ் (Tamil)',kn:'ಕನ್ನಡ (Kannada)'};
const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const C={a:'#E23A60',b:'#0B8F6A',c:'#2468E8',d:'#7B43DB',s:'#FFC83A',i:'#1A2456',l:'#DCE5FA',m:'#4F5A88'};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let FORCE=null;
const rnd=(a,b)=>{if(FORCE!=null){const k=FORCE;FORCE=null;return Math.max(a,Math.min(b,k))}return a+Math.floor(Math.random()*(b-a+1))},pick=a=>a[rnd(0,a.length-1)];
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?''+n:n+'/'+d};
const fmt=x=>(Math.round(x*100)/100).toLocaleString('en-US',{maximumFractionDigits:2});
const cm=n=>n.toLocaleString('en-US');
const pad=(n,k=2)=>String(n).padStart(k,'0');
const mn=k=>String(k).replace('-','−');
const sgn=(k,s)=>k==0?'':(k>0?' + ':' − ')+(Math.abs(k)==1&&s?'':Math.abs(k))+s;
const cf=k=>k==1?'':k==-1?'−':mn(k);
const qd=(a,b,c)=>cf(a)+'x²'+sgn(b,'x')+sgn(c,'');
const eqn=(m,c)=>'y = '+(m==0?mn(c):cf(m)+'x'+sgn(c,''));
const reduce=typeof matchMedia=='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
let uid=0;
const Sv=(w,h,inner,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const Tx=(x,y,t,o='')=>{let st='';o=o.replace(/(font-size|fill)="([^"]+)"/g,(m,k,v)=>{st+=k+':'+v+(k=='font-size'?'px;':';');return''});return`<text x="${x}" y="${y}" ${o}${st?` style="${st}"`:''}>${t}</text>`};
const Rc=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${f}" ${o}/>`;
const Ln=(x1,y1,x2,y2,c=C.i,sw=2,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" ${o}/>`;
const Ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const INK=`stroke="${C.i}" stroke-width="2"`;
const PI_SVG=`<svg class="pi" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 16q0-8 8-8h28v8h-8v20q0 4 4 4v6q-11 0-11-10V16h-8v26h-7V16H6z" fill="#FFC83A" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><circle cx="18" cy="11" r="1.7" fill="#1A2456"/><circle cx="29" cy="11" r="1.7" fill="#1A2456"/><path d="M21 13.4q2.5 2 5 0" fill="none" stroke="#1A2456" stroke-width="1.3" stroke-linecap="round"/></svg>`;

/* ---------- slider widget frame ---------- */
function widget(host,defs,draw){
  const id='w'+(++uid),v={};defs.forEach(d=>v[d.k]=d.v);
  host.innerHTML=`<div class="w-stage"></div><p class="w-read" aria-live="polite"></p><div class="w-ctl">`+defs.map(d=>d.o?
    `<label for="${id+d.k}"><span>${d.l}</span><select id="${id+d.k}" data-k="${d.k}">${d.o.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`:
    `<label for="${id+d.k}"><span>${d.l}: <b data-o="${d.k}"></b></span><input type="range" id="${id+d.k}" data-k="${d.k}" min="${d.a}" max="${d.b}" step="${d.s||1}" value="${d.v}"></label>`).join('')+`</div>`;
  const st=$('.w-stage',host),rd=$('.w-read',host);
  const upd=()=>{const r=draw(v,st);if(r){if(r[0]!=null)st.innerHTML=r[0];rd.innerHTML=r[1]}
    defs.forEach(d=>{$('#'+id+d.k,host).value=v[d.k];const b=$(`[data-o="${d.k}"]`,host);if(b)b.textContent=mn(v[d.k])})};
  host.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;v[k]=e.target.tagName=='SELECT'?e.target.value:+e.target.value;upd()});
  upd();let raf;
  return{set(t){cancelAnimationFrame(raf);const from={...v},t0=performance.now(),num=defs.filter(d=>!d.o&&t[d.k]!=null);
    defs.forEach(d=>{if(d.o&&t[d.k]!=null)v[d.k]=t[d.k]});
    const go=now=>{const p=reduce?1:Math.min(1,(now-t0)/700);num.forEach(d=>{const s=d.s||1;v[d.k]=+(Math.round((from[d.k]+(t[d.k]-from[d.k])*p)/s)*s).toFixed(4)});upd();if(p<1&&host.isConnected)raf=requestAnimationFrame(go)};go(t0)}};
}
function grid(R=8,Z=300){const u=Z/(2*R),X=x=>Z/2+x*u,Y=y=>Z/2-y*u;let g=`<clipPath id="gclip"><rect width="${Z}" height="${Z}"/></clipPath>`+Rc(0,0,Z,Z,'#fff');
  for(let i=-R;i<=R;i++)g+=Ln(X(i),0,X(i),Z,C.l,1)+Ln(0,Y(i),Z,Y(i),C.l,1);
  g+=Ln(X(0),0,X(0),Z,C.i,2)+Ln(0,Y(0),Z,Y(0),C.i,2);
  for(let i=-R+2;i<R;i+=2)if(i)g+=Tx(X(i),Y(0)+13,mn(i),'font-size="10"')+Tx(X(0)-11,Y(i)+4,mn(i),'font-size="10"');
  return{X,Y,g}}
function init3(st,host){
  st.innerHTML='<canvas class="c3" aria-label="3D shape. Drag to turn it."></canvas><span class="hint3">Drag the shape to turn it around</span>';
  const cv=$('canvas',st),rn=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1.6,.1,100);
  cam.position.set(0,3,19);cam.lookAt(0,0,0);
  sc.add(new THREE.AmbientLight(0xffffff,.8));const dl=new THREE.DirectionalLight(0xffffff,.6);dl.position.set(6,10,8);sc.add(dl);
  const grp=new THREE.Group();sc.add(grp);grp.rotation.set(.3,.6,0);grp.scale.setScalar(1.1);
  let drag=null,spin=!reduce;
  cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];spin=false;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!drag)return;grp.rotation.y+=(e.clientX-drag[0])*.012;grp.rotation.x+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY]});
  cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
  const size=()=>{const w=st.clientWidth||420,hh=Math.round(Math.min(300,w*.66));rn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rn.setSize(w,hh,false);cv.style.height=hh+'px';cam.aspect=w/hh;cam.updateProjectionMatrix()};
  size();addEventListener('resize',size);
  const loop=()=>{if(!host.isConnected){removeEventListener('resize',size);rn.dispose();return}if(spin)grp.rotation.y+=.006;rn.render(sc,cam);requestAnimationFrame(loop)};loop();
  const mat=new THREE.MeshLambertMaterial({color:0x2468E8,transparent:true,opacity:.84}),lm=new THREE.LineBasicMaterial({color:0x1A2456});
  return{show(geo){while(grp.children.length){const m=grp.children[0];grp.remove(m);m.geometry.dispose()}grp.add(new THREE.Mesh(geo,mat),new THREE.LineSegments(new THREE.EdgesGeometry(geo,20),lm))}}}

/* ---------- interactive pictures ---------- */
const W={
place:h=>widget(h,[{k:'n',l:'Number',a:1,b:9999,v:2435}],v=>{
  const d=pad(v.n,4).split('').map(Number),nm=['Thousands','Hundreds','Tens','Ones'],col=[C.d,C.c,C.b,C.a];let s='';
  d.forEach((k,i)=>{const x=i*100;s+=Rc(x+4,4,92,192,'#fff',`stroke="${C.l}" stroke-width="2" rx="10"`)+Tx(x+50,24,nm[i],`fill="${col[i]}"`)+Tx(x+50,188,k,'font-size="30"');
    for(let j=0;j<k;j++){const cx=x+14+(j%3)*26,cy=38+Math.floor(j/3)*38;
      s+=i==0?Rc(cx,cy+6,20,20,col[i])+`<path d="M${cx} ${cy+6}l6-6h20v20l-6 6M${cx+20} ${cy+6}l6-6" fill="none" stroke="${C.i}" stroke-width="1.5"/>`:i==1?Rc(cx,cy,22,22,col[i],'rx="2"'):i==2?Rc(cx+8,cy-2,7,30,col[i],'rx="2"'):Rc(cx+6,cy+6,10,10,col[i],'rx="2"')}});
  const parts=d.map((k,i)=>k*10**(3-i)).filter(x=>x);
  return[Sv(400,200,s,'Place value blocks'),`<b>${cm(v.n)}</b> = ${parts.map(cm).join(' + ')}`]}),
area:h=>widget(h,[{k:'a',l:'First number',a:11,b:39,v:23},{k:'b',l:'Second number',a:11,b:29,v:14}],v=>{
  const u=5,a1=Math.floor(v.a/10)*10,a2=v.a%10,b1=Math.floor(v.b/10)*10,b2=v.b%10,x0=60,y0=30;
  const cell=(x,y,w,hh,f,p)=>w&&hh?Rc(x,y,w,hh,f,INK)+(w>=22&&hh>=18?Tx(x+w/2,y+hh/2+5,p,'fill="#fff"'):''):'';
  let s=cell(x0,y0,a1*u,b1*u,C.c,a1*b1)+cell(x0+a1*u,y0,a2*u,b1*u,C.b,a2*b1)+cell(x0,y0+b1*u,a1*u,b2*u,C.d,a1*b2)+cell(x0+a1*u,y0+b1*u,a2*u,b2*u,C.a,a2*b2);
  s+=Tx(x0+a1*u/2,y0-8,a1)+(a2?Tx(x0+a1*u+a2*u/2,y0-8,a2):'')+Tx(x0-20,y0+b1*u/2+5,b1)+(b2?Tx(x0-20,y0+b1*u+b2*u/2+5,b2):'');
  return[Sv(300,200,s,'Area model for multiplication'),`${v.a} × ${v.b} = ${a1*b1} + ${a2*b1} + ${a1*b2} + ${a2*b2} = <b>${v.a*v.b}</b>`]}),
factors:h=>widget(h,[{k:'a',l:'First number',a:2,b:60,v:12},{k:'b',l:'Second number',a:2,b:60,v:18}],v=>{
  const f=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i==0)r.push(i);return r},g=gcd(v.a,v.b),l=v.a*v.b/g,fa=f(v.a),fb=f(v.b);
  const row=(n,fs,o)=>`<div class="frow"><b>Factors of ${n}</b>${fs.map(x=>`<i class="${o.includes(x)?(x==g?'big':'com'):''}">${x}</i>`).join('')}</div>`;
  const mrow=n=>{const k=Math.min(l/n,7),m=Array.from({length:k},(_,i)=>n*(i+1));return`<div class="frow"><b>Multiples of ${n}</b>${m.map(x=>`<i class="${x==l?'big':''}">${x}</i>`).join('')}${l/n>7?`<i>…</i><i class="big">${l}</i>`:''}</div>`};
  return[row(v.a,fa,fb)+row(v.b,fb,fa)+mrow(v.a)+mrow(v.b),`Biggest shared factor: HCF = <b>${g}</b>. First shared multiple: LCM = <b>${l}</b>. Check: ${v.a} × ${v.b} = ${g} × ${l} = ${v.a*v.b}.`]}),
frac:h=>widget(h,[{k:'n',l:'Top number (numerator)',a:0,b:12,v:3},{k:'d',l:'Bottom number (denominator)',a:1,b:12,v:4}],v=>{
  const d=v.d,n=v.n=Math.min(v.n,d);let s='';const p=a=>`${100+80*Math.cos(a)} ${105+80*Math.sin(a)}`;
  for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2,f=i<n?C.s:'#fff';
    s+=d==1?Ci(100,105,80,f,INK):`<path d="M100 105L${p(a0)}A80 80 0 0 1 ${p(a1)}Z" fill="${f}" ${INK}/>`;
    s+=Rc(210+i*(170/d),70,170/d,60,i<n?C.a:'#fff',INK)}
  s+=Tx(295,160,n+' of '+d+' equal parts');
  return[Sv(400,210,s,'Fraction shown as a circle and a bar'),`<b>${n}/${d}</b>${fr(n,d)!=n+'/'+d?' = '+fr(n,d):''} = ${fmt(n/d)} = ${fmt(n/d*100)}%`]}),
hund:(h,o={})=>widget(h,[{k:'k',l:'Shaded squares',a:0,b:100,v:35}].concat(o.of?[{k:'n',l:'Of this amount',a:10,b:500,s:10,v:200}]:[]),v=>{
  let s='';for(let i=0;i<100;i++)s+=Rc(20+(i%10)*18,10+Math.floor(i/10)*18,16,16,i<v.k?C.c:'#fff',`stroke="${C.l}" rx="3"`);
  return[Sv(220,200,s,'Hundred grid'),`${v.k} out of 100 = <b>${fr(v.k,100)}</b> = <b>${(v.k/100).toFixed(2)}</b> = <b>${v.k}%</b>`+(o.of?`<br>${v.k}% of ${v.n} = ${v.k}/100 × ${v.n} = <b>${fmt(v.k*v.n/100)}</b>`:'')]}),
geo:h=>widget(h,[{k:'w',l:'Length',a:1,b:12,v:6},{k:'h',l:'Width',a:1,b:8,v:4},{k:'t',l:'Angle in degrees',a:5,b:355,s:5,v:60}],v=>{
  let s='';const u=16;for(let i=0;i<v.w;i++)for(let j=0;j<v.h;j++)s+=Rc(14+i*u,34+j*u,u,u,'#FFE9A8',`stroke="${C.s}"`);
  s+=Rc(14,34,v.w*u,v.h*u,'none',`stroke="${C.a}" stroke-width="3"`)+Tx(14+v.w*u/2,26,v.w)+Tx(22+v.w*u,39+v.h*u/2,v.h,'text-anchor="start"');
  const cx=320,cy=105,r=72,a=v.t*Math.PI/180;
  s+=Ln(cx,cy,cx+r,cy,C.i,3)+Ln(cx,cy,cx+r*Math.cos(a),cy-r*Math.sin(a),C.c,3)+`<path d="M${cx+26} ${cy}A26 26 0 ${v.t>180?1:0} 0 ${cx+26*Math.cos(a)} ${cy-26*Math.sin(a)}" fill="none" stroke="${C.d}" stroke-width="3"/>`+Tx(cx,205,v.t+'°','font-size="16"');
  const ty=v.t<90?'acute':v.t==90?'a right angle':v.t<180?'obtuse':v.t==180?'a straight angle':'reflex';
  return[Sv(420,212,s,'Rectangle on a grid and an angle'),`Perimeter = 2 × (${v.w} + ${v.h}) = <b>${2*(v.w+v.h)} units</b>. Area = ${v.w} × ${v.h} = <b>${v.w*v.h} square units</b>. The angle is ${v.t}°: <b>${ty}</b>.`]}),
units:h=>widget(h,[{k:'t',l:'Convert',o:[['len','centimetres and inches'],['mass','kilograms and pounds'],['vol','litres and US gallons'],['dist','kilometres and miles'],['temp','°C and °F']],v:'len'},{k:'x',l:'Metric amount',a:0,b:100,v:30}],v=>{
  const M={len:['cm','in',x=>x/2.54,'1 inch is about 2.5 cm, so divide the centimetres by 2.5.'],mass:['kg','lb',x=>x*2.2046,'1 kg is a little more than 2 pounds, so double it and add a tenth.'],vol:['L','gal',x=>x/3.785,'1 US gallon is a little less than 4 litres, so divide the litres by 4.'],dist:['km','mi',x=>x*.6214,'8 km is about 5 miles, so multiply by 5 and divide by 8.'],temp:['°C','°F',x=>x*9/5+32,'Double it and add 30 for a quick estimate. The exact rule is × 9/5, then + 32.']}[v.t];
  let s=Ln(30,70,370,70,C.c,6)+Ln(30,130,370,130,C.a,6);
  for(let i=0;i<=10;i++){const x=30+i*34;s+=Ln(x,58,x,82)+Tx(x,50,i*10)+Ln(x,118,x,142)+Tx(x,160,Math.round(M[2](i*10)))}
  const px=30+v.x*3.4;s+=Ln(px,34,px,172,C.i,2.5,'stroke-dasharray="5 4"')+Ci(px,70,7,C.s,INK)+Ci(px,130,7,C.s,INK)+Tx(380,75,M[0],'text-anchor="start"')+Tx(380,135,M[1],'text-anchor="start"');
  return[Sv(420,180,s,'Two rulers side by side'),`<b>${v.x} ${M[0]} = ${fmt(M[2](v.x))} ${M[1]}</b>. Head shortcut: ${M[3]}`]}),
intline:h=>widget(h,[{k:'a',l:'Start at',a:-10,b:10,v:4},{k:'b',l:'Then add',a:-10,b:10,v:-7}],v=>{
  const X=n=>210+n*9.5,y=110;let s=Ln(15,y,405,y);
  for(let i=-20;i<=20;i++){s+=Ln(X(i),y-(i%5?4:9),X(i),y+(i%5?4:9),C.i,i?1.5:3);if(i%5==0)s+=Tx(X(i),y+27,mn(i))}
  const arr=(x1,x2,yy,c)=>x1==x2?'':`<path d="M${X(x1)} ${yy}H${X(x2)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${X(x2)+(x2>x1?5:-5)} ${yy}l${x2>x1?-11:11} -7v14z" fill="${c}"/>`;
  s+=arr(0,v.a,y-28,C.c)+arr(v.a,v.a+v.b,y-54,v.b<0?C.a:C.b)+Ci(X(v.a+v.b),y,7,C.s,INK);
  return[Sv(420,160,s,'Number line with jumps'),`${mn(v.a)} + (${mn(v.b)}) = <b>${mn(v.a+v.b)}</b>. ${v.b<0?'Adding a negative number means walking left.':'Adding a positive number means walking right.'} Subtracting is the same as adding the opposite.`]}),
ratl:h=>widget(h,[{k:'p',l:'Top number',a:-12,b:12,v:-3},{k:'q',l:'Bottom number',a:1,b:12,v:4}],v=>{
  const val=v.p/v.q,fl=Math.floor(val),lo=fl-1,X=x=>30+(x-lo)*120;let s=Ln(15,90,405,90);
  for(let i=0;i<=3*v.q;i++){const big=i%v.q==0;s+=Ln(X(lo+i/v.q),90-(big?12:6),X(lo+i/v.q),90+(big?12:6),C.i,big?3:1.5);if(big)s+=Tx(X(lo+i/v.q),122,mn(lo+i/v.q),'font-size="15"')}
  s+=Ci(X(val),90,8,C.a,INK)+Tx(X(val),66,mn(v.p)+'/'+v.q,`fill="${C.a}" font-size="15"`);
  return[Sv(420,140,s,'Number line showing a rational number'),`<b>${mn(v.p)}/${v.q}</b>${fr(v.p,v.q)!=v.p+'/'+v.q?' = '+mn(fr(v.p,v.q)):''} = ${mn(fmt(val))}. `+(Number.isInteger(val)?`It is the integer ${mn(val)}. Every integer is a rational number too, because ${mn(val)} = ${mn(val)}/1.`:`It lives between ${mn(fl)} and ${mn(fl+1)}. Each unit is cut into ${v.q} equal steps.`)]}),
ratio:h=>widget(h,[{k:'a',l:'Red in one batch',a:1,b:6,v:2},{k:'b',l:'Blue in one batch',a:1,b:6,v:3},{k:'k',l:'Number of batches',a:1,b:5,v:1}],v=>{
  let s='';for(let r=0;r<v.k;r++){for(let i=0;i<v.a;i++)s+=Ci(26+i*28,24+r*36,11,C.a,INK);for(let i=0;i<v.b;i++)s+=Ci(26+(v.a+i)*28+16,24+r*36,11,C.c,INK)}
  const g=gcd(v.a,v.b);
  return[Sv(380,190,s,'Rows of red and blue counters'),`Red : blue = ${v.a} : ${v.b} = <b>${v.a*v.k} : ${v.b*v.k}</b>${g>1?`. Simplest form ${v.a/g} : ${v.b/g}`:''}. Red is ${fr(v.a,v.a+v.b)} of everything. Unit rate: ${fmt(v.a/v.b)} red for every 1 blue.`]}),
interest:h=>widget(h,[{k:'p',l:'Money you start with',a:1000,b:10000,s:500,v:1000},{k:'r',l:'Interest rate % per year',a:1,b:20,v:10},{k:'t',l:'Years',a:1,b:10,v:5}],v=>{
  const si=y=>v.p*(1+v.r*y/100),ci=y=>v.p*(1+v.r/100)**y,mx=ci(v.t),gw=350/(v.t+1);let s='';
  for(let y=0;y<=v.t;y++){const x=30+y*gw,h1=si(y)/mx*150,h2=ci(y)/mx*150;s+=Rc(x,180-h1,gw*.38,h1,C.c)+Rc(x+gw*.42,180-h2,gw*.38,h2,C.d)+Tx(x+gw*.4,196,y)}
  s+=Ln(20,180,400,180)+Rc(30,6,12,12,C.c)+Tx(48,17,'Simple','text-anchor="start"')+Rc(110,6,12,12,C.d)+Tx(128,17,'Compound','text-anchor="start"')+Tx(380,17,'years →','font-size="11"');
  return[Sv(420,202,s,'Bars comparing simple and compound interest'),`Simple: interest = P × R × T ÷ 100 = <b>${fmt(v.p*v.r*v.t/100)}</b>, so you end with ${fmt(si(v.t))}.<br>Compound: P × (1 + R/100)<sup>T</sup> = <b>${fmt(ci(v.t))}</b>. That is ${fmt(ci(v.t)-si(v.t))} extra, because the interest earns interest too.`]}),
profit:h=>widget(h,[{k:'c',l:'Cost price (what the shop paid)',a:50,b:500,s:10,v:200},{k:'s',l:'Selling price (what you pay)',a:50,b:500,s:10,v:250}],v=>{
  const d=v.s-v.c,col=d>=0?C.b:C.a;let s=Rc(90,30,v.c*.6,40,C.c,'rx="6"')+Rc(90,100,v.s*.6,40,col,'rx="6"')+Tx(84,56,'Cost','text-anchor="end"')+Tx(84,126,'Selling','text-anchor="end"')+Tx(98,56,v.c,'fill="#fff" text-anchor="start"')+Tx(98,126,v.s,'fill="#fff" text-anchor="start"');
  if(d)s+=Ln(90+v.c*.6,24,90+v.c*.6,150,C.i,2,'stroke-dasharray="5 4"');
  return[Sv(420,160,s,'Cost price and selling price bars'),d==0?'Selling price equals cost price: no profit and no loss.':`${d>0?'Profit':'Loss'} = ${Math.abs(d)}. ${d>0?'Profit':'Loss'} % = ${Math.abs(d)} ÷ ${v.c} × 100 = <b>${fmt(Math.abs(d)/v.c*100)}%</b>. The percentage is always measured against the cost price.`]}),
tiles:h=>widget(h,[{k:'a',l:'How many x bars',a:1,b:5,v:3},{k:'b',l:'How many ones',a:0,b:9,v:4},{k:'x',l:'Value of x',a:1,b:10,v:5}],v=>{
  let s='';for(let i=0;i<v.a;i++)s+=Rc(20,14+i*28,v.x*22,22,C.c,INK+' rx="4"')+Tx(20+v.x*11,30+i*28,'x','fill="#fff"');
  for(let i=0;i<v.b;i++)s+=Rc(20+i*24,14+v.a*28,20,20,C.s,INK+' rx="4"');
  return[Sv(260,190,s,'Algebra tiles'),`<b>${cf(v.a)}x${sgn(v.b,'')}</b> when x = ${v.x}: ${v.a} × ${v.x}${sgn(v.b,'')} = <b>${v.a*v.x+v.b}</b>. Change x and the bars stretch, but the recipe stays the same.`]}),
balance:h=>{let a,b,x,c,st;
  const draw=()=>{const lx=st==2?1:a,lb=st==0?b:0,rc=st==0?c:st==1?c-b:x;let s=Rc(10,36,170,112,'#fff',INK+' rx="12"')+Rc(220,36,170,112,'#fff',INK+' rx="12"')+Tx(200,104,'=','font-size="34"')+Ln(10,160,390,160,C.i,5)+`<path d="M200 160l-22 30h44z" fill="${C.s}" ${INK}/>`;
    for(let i=0;i<lx;i++)s+=Rc(20+i*38,48,32,32,C.d,INK+' rx="6"')+Tx(36+i*38,70,'x','fill="#fff" font-size="16"');
    for(let j=0;j<lb;j++)s+=Ci(28+j*16,108,6,C.s,INK);
    for(let j=0;j<rc;j++)s+=Ci(232+(j%10)*15,52+Math.floor(j/10)*17,6,C.s,INK);
    const eq=st==0?`${a}x + ${b} = ${c}`:st==1?`${a}x = ${c-b}`:`x = ${x}`;
    const msg=st==0?`Each purple box hides the same number. The scale is level, so both sides weigh the same.`:st==1?`We took ${b} from both sides, so the scale is still level. Now ${a} boxes weigh ${c-b}.`:`Share ${c-b} equally among ${a} boxes: each box holds ${x}. Check: ${a} × ${x} + ${b} = ${c}.`;
    h.innerHTML=`<div class="w-stage">${Sv(400,196,s,'Balance scale showing an equation')}</div><p class="w-read" aria-live="polite"><b>${eq}</b>. ${msg}</p><div class="w-btn"><button class="btn" data-b="1" ${st?'disabled':''}>Take ${b} from both sides</button><button class="btn" data-b="2" ${st==1?'':'disabled'}>Share both sides into ${a} groups</button><button class="btn ghost" data-b="n">New equation</button></div>`};
  const nw=()=>{a=rnd(2,4);x=rnd(2,6);b=rnd(1,6);c=a*x+b;st=0;draw()};
  h.addEventListener('click',e=>{const k=e.target.dataset.b;if(k=='1'&&st==0){st=1;draw()}else if(k=='2'&&st==1){st=2;draw()}else if(k=='n')nw()});
  nw();return{set(t){if(t.eq){[a,b,x]=t.eq;c=a*x+b;st=0}if(t.st!=null)st=t.st;draw()}}},
expo:h=>widget(h,[{k:'b',l:'Base',a:2,b:5,v:2},{k:'e',l:'Exponent (power)',a:0,b:6,v:5},{k:'n',l:'Area of the square',a:1,b:100,v:49}],v=>{
  let s='';const mx=v.b**v.e;for(let i=0;i<=v.e;i++){const hh=Math.max(2,v.b**i/mx*140);s+=Rc(14+i*36,170-hh,26,hh,C.d,'rx="3"')+Tx(27+i*36,164-hh,v.b**i,'font-size="10"')+Tx(27+i*36,188,v.b+'^'+i,'font-size="11"')}
  const sd=Math.sqrt(v.n),px=sd*13;s+=Rc(280,170-px,px,px,'#FFE9A8',`stroke="${C.a}" stroke-width="3"`)+Tx(280+px/2,188,'side '+fmt(sd),'font-size="11"')+(px>44?Tx(280+px/2,174-px/2,'area '+v.n,'font-size="11"'):'');
  return[Sv(420,196,s,'Bars showing powers and a square showing a square root'),`${v.b}<sup>${v.e}</sup> = ${v.e?Array(v.e).fill(v.b).join(' × '):'1 (anything to the power 0 is 1)'} = <b>${cm(mx)}</b>. Each bar is ${v.b} times the one before.<br>√${v.n} = <b>${fmt(sd)}</b>${Number.isInteger(sd)?' exactly, so '+v.n+' is a perfect square':''}: the side of a square whose area is ${v.n}.`]}),
ident:h=>widget(h,[{k:'a',l:'a',a:1,b:9,v:5},{k:'b',l:'b',a:1,b:9,v:3}],v=>{
  const u=11,A=v.a*u,B=v.b*u,x=44,y=26,lab=(cx,cy,t,ok)=>ok?Tx(cx,cy+5,t,'font-size="12"'):'';
  const s=Rc(x,y,A,A,'#BFD4FF',INK)+Rc(x+A,y,B,A,'#FFE9A8',INK)+Rc(x,y+A,A,B,'#FFE9A8',INK)+Rc(x+A,y+A,B,B,'#FFC2CF',INK)+lab(x+A/2,y+A/2,'a²',A>24)+lab(x+A+B/2,y+A/2,'ab',B>24&&A>16)+lab(x+A/2,y+A+B/2,'ab',A>24&&B>16)+lab(x+A+B/2,y+A+B/2,'b²',B>24)+Tx(x+A/2,y-8,'a = '+v.a)+Tx(x+A+B/2,y-8,'b = '+v.b)+Tx(x-8,y+A/2+4,'a','text-anchor="end"')+Tx(x-8,y+A+B/2+4,'b','text-anchor="end"');
  return[Sv(280,240,s,'A square cut into four pieces'),`(${v.a} + ${v.b})² = ${v.a}² + 2 × ${v.a} × ${v.b} + ${v.b}² = ${v.a*v.a} + ${2*v.a*v.b} + ${v.b*v.b} = <b>${(v.a+v.b)**2}</b>. Count the pieces: one a², one b², and two ab rectangles.`]}),
lines:h=>widget(h,[{k:'m1',l:'Blue line slope',a:-3,b:3,s:.5,v:1},{k:'c1',l:'Blue line start (y-intercept)',a:-6,b:6,v:1},{k:'m2',l:'Red line slope',a:-3,b:3,s:.5,v:-1},{k:'c2',l:'Red line start (y-intercept)',a:-6,b:6,v:5}],v=>{
  const G=grid(),ln=(m,c,col)=>`<path clip-path="url(#gclip)" d="M${G.X(-8)} ${G.Y(-8*m+c)}L${G.X(8)} ${G.Y(8*m+c)}" stroke="${col}" stroke-width="3.5"/>`;
  let s=G.g+ln(v.m1,v.c1,C.c)+ln(v.m2,v.c2,C.a),msg;
  if(v.m1==v.m2)msg=v.c1==v.c2?'Both equations draw the <b>same line</b>, so there are infinitely many solutions.':'Same slope, different start: the lines are <b>parallel</b> and never meet. No solution.';
  else{const x=(v.c2-v.c1)/(v.m1-v.m2),y=v.m1*x+v.c1;s+=Ci(G.X(x),G.Y(y),7,C.s,INK+' clip-path="url(#gclip)"');msg=`The lines cross at <b>(${mn(fmt(x))}, ${mn(fmt(y))})</b>. That one point makes both equations true at once.`}
  return[Sv(300,300,s,'Two lines on a graph'),`<span style="color:${C.c}">${eqn(v.m1,v.c1)}</span> and <span style="color:${C.a}">${eqn(v.m2,v.c2)}</span>. ${msg}`]}),
coords:h=>widget(h,[{k:'x1',l:'Point A, x',a:-7,b:7,v:-2},{k:'y1',l:'Point A, y',a:-7,b:7,v:-1},{k:'x2',l:'Point B, x',a:-7,b:7,v:2},{k:'y2',l:'Point B, y',a:-7,b:7,v:2}],v=>{
  const G=grid(),dx=v.x2-v.x1,dy=v.y2-v.y1,X=G.X,Y=G.Y;
  const s=G.g+Ln(X(v.x1),Y(v.y1),X(v.x2),Y(v.y1),C.b,3,'stroke-dasharray="6 5"')+Ln(X(v.x2),Y(v.y1),X(v.x2),Y(v.y2),C.d,3,'stroke-dasharray="6 5"')+Ln(X(v.x1),Y(v.y1),X(v.x2),Y(v.y2),C.a,3.5)+Ci(X(v.x1),Y(v.y1),6,C.s,INK)+Ci(X(v.x2),Y(v.y2),6,C.s,INK)+Tx(X(v.x1)-12,Y(v.y1)-9,'A')+Tx(X(v.x2)+12,Y(v.y2)-9,'B');
  return[Sv(300,300,s,'Two points on a coordinate grid'),`A(${mn(v.x1)}, ${mn(v.y1)}) and B(${mn(v.x2)}, ${mn(v.y2)}). Across: ${Math.abs(dx)}, up: ${Math.abs(dy)}.<br>Distance = √(${Math.abs(dx)}² + ${Math.abs(dy)}²) = <b>${fmt(Math.hypot(dx,dy))}</b>. Midpoint = (${mn(fmt((v.x1+v.x2)/2))}, ${mn(fmt((v.y1+v.y2)/2))}). Slope = ${dx?mn(fr(dy,dx)):'undefined (a vertical line)'}.`]}),
quad:h=>widget(h,[{k:'a',l:'a (how steep)',a:-3,b:3,s:.5,v:1},{k:'b',l:'b',a:-6,b:6,v:-2},{k:'c',l:'c (where it crosses the y-axis)',a:-8,b:8,v:-3}],v=>{
  const G=grid(),f=x=>v.a*x*x+v.b*x+v.c;let d='';for(let x=-8;x<=8.01;x+=.2)d+=(d?'L':'M')+G.X(x).toFixed(1)+' '+G.Y(Math.max(-40,Math.min(40,f(x)))).toFixed(1);
  let s=G.g+`<path clip-path="url(#gclip)" d="${d}" fill="none" stroke="${C.d}" stroke-width="3.5"/>`,msg;
  if(v.a==0)msg='With a = 0 the x² term disappears, so this is a straight line, not a quadratic.';
  else{const D=v.b*v.b-4*v.a*v.c,vx=-v.b/(2*v.a);s+=Ci(G.X(vx),G.Y(f(vx)),5,C.b,INK+' clip-path="url(#gclip)"');
    if(D>=0){const r1=(-v.b-Math.sqrt(D))/(2*v.a),r2=(-v.b+Math.sqrt(D))/(2*v.a);s+=Ci(G.X(r1),G.Y(0),6,C.s,INK)+Ci(G.X(r2),G.Y(0),6,C.s,INK);
      msg=`Discriminant b² − 4ac = <b>${mn(fmt(D))}</b>. `+(D==0?`It is zero, so the curve just touches the x-axis: one repeated root, x = ${mn(fmt(r1))}.`:`It is positive, so the curve crosses the x-axis twice: x = <b>${mn(fmt(Math.min(r1,r2)))}</b> and x = <b>${mn(fmt(Math.max(r1,r2)))}</b>.`)}
    else msg=`Discriminant b² − 4ac = <b>${mn(fmt(D))}</b>. It is negative, so the curve never reaches the x-axis: no real roots.`;
    msg+=` Turning point (vertex): (${mn(fmt(vx))}, ${mn(fmt(f(vx)))}).`}
  return[Sv(300,300,s,'Graph of a quadratic'),`<b>y = ${qd(v.a,v.b,v.c)}</b>. ${msg}`]}),
tri:h=>widget(h,[{k:'x',l:'Slide the top corner',a:40,b:320,s:5,v:200},{k:'h',l:'Height of the triangle',a:40,b:160,s:5,v:120}],v=>{
  const B=Math.round(Math.atan2(v.h,v.x-40)*180/Math.PI),Cc=Math.round(Math.atan2(v.h,320-v.x)*180/Math.PI),A=180-B-Cc,ay=180-v.h,rad=d=>d*Math.PI/180;
  const sec=(a0,a1,col)=>`<path d="M180 290L${180+62*Math.cos(rad(a0))} ${290-62*Math.sin(rad(a0))}A62 62 0 0 0 ${180+62*Math.cos(rad(a1))} ${290-62*Math.sin(rad(a1))}Z" fill="${col}" ${INK}/>`;
  const s=`<path d="M40 180L320 180L${v.x} ${ay}Z" fill="#fff" stroke="${C.i}" stroke-width="3" stroke-linejoin="round"/>`+
    `<path d="M68 180A28 28 0 0 0 ${40+28*Math.cos(rad(B))} ${180-28*Math.sin(rad(B))}" fill="none" stroke="${C.c}" stroke-width="5"/><path d="M292 180A28 28 0 0 1 ${320-28*Math.cos(rad(Cc))} ${180-28*Math.sin(rad(Cc))}" fill="none" stroke="${C.a}" stroke-width="5"/>`+Ci(v.x,ay,7,C.s,INK)+
    Tx(v.x,ay-12,'A '+A+'°')+Tx(24,198,'B '+B+'°','text-anchor="start"')+Tx(336,198,'C '+Cc+'°','text-anchor="end"')+
    Ln(100,290,260,290,C.i,3)+sec(0,B,C.c)+sec(B,B+A,C.s)+sec(B+A,180,C.a);
  return[Sv(360,300,s,'Triangle with its three angles laid along a straight line'),`∠A ${A}° + ∠B ${B}° + ∠C ${Cc}° = <b>180°</b>, every single time. Below the triangle the three angles sit side by side and make a straight line. This one is ${Math.max(A,B,Cc)>90?'an obtuse':Math.max(A,B,Cc)==90?'a right':'an acute'} triangle.`]}),
solid:h=>{let three,miss;return widget(h,[{k:'s',l:'Shape',o:[['cyl','Cylinder'],['cube','Cube'],['box','Cuboid (box)'],['cone','Cone'],['sph','Sphere'],['pyr','Square pyramid']],v:'cyl'},{k:'a',l:'Radius or side',a:1,b:6,v:3},{k:'b',l:'Height',a:1,b:10,v:6},{k:'c',l:'Depth (box only)',a:1,b:6,v:2}],(v,st)=>{
  const a=v.a,b=v.b,c=v.c,P=Math.PI,l=Math.sqrt(a*a+b*b),lp=Math.sqrt(b*b+a*a/4);
  const D={cube:['Cube',`side ${a}`,`side³ = ${a}³`,a**3,`6 × side² = 6 × ${a*a}`,6*a*a],box:['Cuboid',`${a} long, ${b} high, ${c} deep`,`length × height × depth = ${a} × ${b} × ${c}`,a*b*c,`2 × (${a*b} + ${b*c} + ${c*a})`,2*(a*b+b*c+c*a)],
    cyl:['Cylinder',`radius ${a}, height ${b}`,`π r² h = π × ${a*a} × ${b}`,P*a*a*b,`2 π r (r + h) = 2π × ${a} × ${a+b}`,2*P*a*(a+b)],cone:['Cone',`radius ${a}, height ${b}, slant ${fmt(l)}`,`⅓ π r² h = ⅓ × π × ${a*a} × ${b}`,P*a*a*b/3,`π r (r + slant) = π × ${a} × ${fmt(a+l)}`,P*a*(a+l)],
    sph:['Sphere',`radius ${a}`,`4⁄3 π r³ = 4⁄3 × π × ${a**3}`,4/3*P*a**3,`4 π r² = 4π × ${a*a}`,4*P*a*a],pyr:['Square pyramid',`base side ${a}, height ${b}`,`⅓ × base area × height = ⅓ × ${a*a} × ${b}`,a*a*b/3,`base + 4 triangles = ${a*a} + 2 × ${a} × ${fmt(lp)}`,a*a+2*a*lp]}[v.s];
  if(typeof THREE!='undefined'){try{if(!three)three=init3(st,h);const T3=THREE;three.show(v.s=='cube'?new T3.BoxGeometry(a,a,a):v.s=='box'?new T3.BoxGeometry(a,b,c):v.s=='cyl'?new T3.CylinderGeometry(a,a,b,48):v.s=='cone'?new T3.ConeGeometry(a,b,48):v.s=='sph'?new T3.SphereGeometry(a,36,24):new T3.ConeGeometry(a/Math.SQRT2,b,4))}catch(e){miss=1}}else miss=1;
  if(miss&&!three)st.innerHTML='<p class="err">The 3D viewer could not start in this browser. The measurements below still update.</p>';
  return[null,`<b>${D[0]}</b>: ${D[1]}.<br>Volume (space inside) = ${D[2]} = <b>${fmt(D[3])} cubic units</b>.<br>Surface area (wrapping paper needed) = ${D[4]} = <b>${fmt(D[5])} square units</b>.`]})},
stats:h=>{let d;const X=x=>20+x*18;
  const draw=()=>{const s0=[...d].sort((p,q)=>p-q),n=s0.length,mean=s0.reduce((p,q)=>p+q,0)/n,med=n%2?s0[(n-1)/2]:(s0[n/2-1]+s0[n/2])/2,cnt={};s0.forEach(x=>cnt[x]=(cnt[x]||0)+1);
    const mx=Math.max(...Object.values(cnt)),mode=mx==1?'none (no value repeats)':Object.keys(cnt).filter(k=>cnt[k]==mx).join(' and ');let s=Ln(15,150,395,150),seen={};
    for(let i=0;i<=20;i++){s+=Ln(X(i),146,X(i),154,C.i,1.5);if(i%2==0)s+=Tx(X(i),170,i,'font-size="11"')}
    s0.forEach(x=>{seen[x]=(seen[x]||0)+1;s+=Ci(X(x),150-seen[x]*17+4,7,C.c,INK)});
    s+=`<path d="M${X(mean)} 176l-8 14h16z" fill="${C.a}"/>`+Tx(X(mean),204,'mean',`fill="${C.a}" font-size="11"`)+Ln(X(med),20,X(med),146,C.b,2.5,'stroke-dasharray="5 4"')+Tx(X(med),14,'median',`fill="${C.b}" font-size="11"`);
    h.innerHTML=`<div class="w-stage">${Sv(410,210,s,'Dot plot of the data')}</div><p class="w-read" aria-live="polite">Data: ${s0.join(', ')}.<br>Mean (fair share) = <b>${fmt(mean)}</b>. Median (middle value) = <b>${fmt(med)}</b>. Mode (most common) = <b>${mode}</b>. Range = ${s0[n-1]} − ${s0[0]} = <b>${s0[n-1]-s0[0]}</b>.</p><div class="w-btn"><button class="btn" data-b="n">New data</button><button class="btn ghost" data-b="o">Add an outlier of 20</button></div>`};
  const nw=()=>{d=Array.from({length:9},()=>rnd(2,10));draw()};
  h.addEventListener('click',e=>{const k=e.target.dataset.b;if(k=='n')nw();else if(k=='o'){d.push(20);draw()}});
  nw();return{set(t){if(t.d)d=[...t.d];if(t.out)d.push(20);draw()}}},
prob:(h,o={})=>{const M={coin:[['Heads','Tails'],[.5,.5],'Theory says each side comes up 1/2 of the time.',()=>rnd(0,1)],die:[[1,2,3,4,5,6],Array(6).fill(1/6),'Theory says each face comes up 1/6 of the time, about 16.7%.',()=>rnd(0,5)],two:[[2,3,4,5,6,7,8,9,10,11,12],[1,2,3,4,5,6,5,4,3,2,1].map(x=>x/36),'Theory says 7 is the most likely total, because 6 of the 36 possible pairs add up to 7.',()=>rnd(1,6)+rnd(1,6)-2]}[o.m||'die'];
  let cnt,N;const lab=o.m=='coin'?'Flip':'Roll';
  const draw=()=>{const k=M[0].length,bw=370/k,mx=Math.max(1,...cnt,...M[1].map(p=>p*N));let s=Ln(20,170,400,170);
    M[0].forEach((nm,i)=>{const x=25+i*bw,hh=cnt[i]/mx*130,ey=170-M[1][i]*N/mx*130;s+=Rc(x+3,170-hh,bw-6,hh,C.c,'rx="4"')+Tx(x+bw/2,188,nm)+Tx(x+bw/2,164-hh,N?Math.round(cnt[i]/N*100)+'%':'','font-size="11"')+(N?Ln(x,ey,x+bw,ey,C.a,3,'stroke-dasharray="5 4"'):'')});
    h.innerHTML=`<div class="w-stage">${Sv(420,196,s,'Bar chart of results so far')}</div><p class="w-read" aria-live="polite"><b>${cm(N)} ${N==1?'try':'tries'} so far.</b> ${M[2]} The red dashed lines show what theory expects. The more tries you make, the closer the bars get to them.</p><div class="w-btn"><button class="btn" data-b="1">${lab} once</button><button class="btn" data-b="10">${lab} 10 times</button><button class="btn" data-b="100">${lab} 100 times</button><button class="btn ghost" data-b="0">Start again</button></div>`};
  const roll=n=>{for(let i=0;i<n;i++)cnt[M[3]()]++;N+=n;draw()},reset=()=>{cnt=M[0].map(()=>0);N=0;draw()};
  h.addEventListener('click',e=>{const k=e.target.dataset.b;if(k=='0')reset();else if(k)roll(+k)});
  reset();return{set(t){if(t.reset)reset();if(t.roll)roll(t.roll)}}},
ap:h=>widget(h,[{k:'a',l:'First term',a:1,b:10,v:2},{k:'d',l:'Common difference',a:-3,b:5,v:3},{k:'n',l:'Number of terms',a:2,b:12,v:6}],v=>{
  const t=Array.from({length:v.n},(_,i)=>v.a+i*v.d),lo=Math.min(0,...t),hi=Math.max(1,...t),Y=y=>24+(hi-y)/(hi-lo)*140,bw=360/v.n;let s=Ln(20,Y(0),400,Y(0));
  t.forEach((x,i)=>{s+=Rc(26+i*bw,Math.min(Y(x),Y(0)),bw-8,Math.abs(Y(x)-Y(0)),x<0?C.a:C.d,'rx="4"')+Tx(22+i*bw+bw/2,x<0?Y(x)+14:Y(x)-5,mn(x),'font-size="12"')});
  const last=t[v.n-1],sum=v.n*(v.a+last)/2;
  return[Sv(420,190,s,'Bars for each term of the sequence'),`${t.map(mn).join(', ')}<br>Term number ${v.n} = a + (n − 1) × d = ${v.a} + ${v.n-1} × ${v.d<0?'('+mn(v.d)+')':v.d} = <b>${mn(last)}</b>. Sum of all ${v.n} terms = n ÷ 2 × (first + last) = ${v.n} ÷ 2 × ${mn(v.a+last)} = <b>${mn(sum)}</b>.`]}),
trig:h=>widget(h,[{k:'t',l:'Angle θ in degrees',a:5,b:85,s:5,v:30},{k:'d',l:'Metres from the tower',a:5,b:50,s:5,v:20}],v=>{
  const a=v.t*Math.PI/180,H=180,ad=H*Math.cos(a),op=H*Math.sin(a),x0=40,y0=205;
  const s=`<path d="M${x0} ${y0}H${x0+ad}V${y0-op}Z" fill="#fff" stroke="${C.i}" stroke-width="3" stroke-linejoin="round"/>`+Ln(x0,y0,x0+ad,y0,C.b,5)+Ln(x0+ad,y0,x0+ad,y0-op,C.a,5)+Ln(x0,y0,x0+ad,y0-op,C.c,5)+
    `<path d="M${x0+34} ${y0}A34 34 0 0 0 ${x0+34*Math.cos(a)} ${y0-34*Math.sin(a)}" fill="none" stroke="${C.d}" stroke-width="3"/>`+Tx(x0+48,y0-8,'θ')+Rc(x0+ad-11,y0-11,11,11,'none',INK)+
    Tx(x0+ad/2,y0+16,'adjacent',`fill="${C.b}"`)+Tx(x0+ad+8,y0-op/2,'opposite',`fill="${C.a}" text-anchor="start"`)+Tx(x0+ad/2-18,y0-op/2-12,'hypotenuse',`fill="${C.c}"`);
  return[Sv(330,228,s,'Right triangle'),`sin ${v.t}° = opposite ÷ hypotenuse = <b>${Math.sin(a).toFixed(3)}</b>. cos ${v.t}° = adjacent ÷ hypotenuse = <b>${Math.cos(a).toFixed(3)}</b>. tan ${v.t}° = opposite ÷ adjacent = <b>${Math.tan(a).toFixed(3)}</b>.<br>Stand ${v.d} m from a tower and look up at ${v.t}°: height = ${v.d} × tan ${v.t}° = <b>${fmt(v.d*Math.tan(a))} m</b>.`]}),
sim:h=>widget(h,[{k:'a',l:'Small triangle base',a:2,b:6,v:3},{k:'b',l:'Small triangle height',a:2,b:6,v:4},{k:'k',l:'Scale factor',a:.5,b:3,s:.25,v:2}],v=>{
  const u=11,c=Math.hypot(v.a,v.b),tri=(x,A,B,col)=>`<path d="M${x} 222h${A*u}L${x} ${222-B*u}Z" fill="${col}" ${INK} stroke-linejoin="round"/>`+Tx(x+A*u/2,236,fmt(A))+Tx(x-5,222-B*u/2,fmt(B),'text-anchor="end"');
  const s=tri(22,v.a,v.b,'#BFD4FF')+tri(120,v.a*v.k,v.b*v.k,'#FFE9A8');
  return[Sv(340,242,s,'Two similar triangles'),`Every side is multiplied by <b>${v.k}</b>: ${v.a}, ${v.b}, ${fmt(c)} become ${fmt(v.a*v.k)}, ${fmt(v.b*v.k)}, ${fmt(c*v.k)}. The angles do not change at all.<br>Perimeter is × ${v.k}. Area is × ${v.k}² = × <b>${fmt(v.k*v.k)}</b> (from ${fmt(v.a*v.b/2)} to ${fmt(v.a*v.b/2*v.k*v.k)}).`]}),
tan:h=>widget(h,[{k:'r',l:'Radius',a:2,b:5,v:3},{k:'d',l:'Distance from centre to P',a:3,b:12,v:5}],v=>{
  if(v.d<=v.r)v.d=v.r+1;const u=16,ox=100,oy=130,R=v.r*u,al=Math.acos(v.r/v.d),tx=ox+R*Math.cos(al),t1=oy-R*Math.sin(al),t2=oy+R*Math.sin(al),px=ox+v.d*u,len=Math.sqrt(v.d*v.d-v.r*v.r);
  const s=Ci(ox,oy,R,'#fff',`stroke="${C.i}" stroke-width="3"`)+Ln(ox,oy,px,oy,C.m,2,'stroke-dasharray="5 4"')+Ln(ox,oy,tx,t1,C.c,3)+Ln(ox,oy,tx,t2,C.c,3)+Ln(px,oy,tx,t1,C.a,4)+Ln(px,oy,tx,t2,C.a,4)+Ci(ox,oy,4,C.i)+Ci(px,oy,5,C.s,INK)+Ci(tx,t1,5,C.s,INK)+Ci(tx,t2,5,C.s,INK)+Tx(ox-10,oy+5,'O')+Tx(px+12,oy+5,'P')+Tx(tx+4,t1-10,'A')+Tx(tx+4,t2+20,'B')+Tx(tx+20,t1+4,'90°','font-size="10"');
  return[Sv(320,260,s,'Circle with two tangents from an outside point'),`Tangent length PA = √(OP² − radius²) = √(${v.d*v.d} − ${v.r*v.r}) = <b>${fmt(len)}</b>. PB is exactly the same length. Each tangent meets its radius at 90°, which is why the Pythagorean theorem works here.`]})
};

/* ---------- chalkboard clip player with spoken narration ---------- */
let TTS=null,soundOn=true,spk=0,VO={v:'',r:.9,l:'en'};
try{Object.assign(VO,JSON.parse(localStorage.getItem('mathyatra-voice'))||{})}catch(e){}
function refreshVoiceUI(){}
let player=null,ptimer=0;
function hush(){spk++;clearInterval(ptimer);try{player&&player.pause()}catch(e){}try{TTS&&TTS.stop()}catch(e){}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}
const clipLang=h=>AUDL[VO.l]&&AUDL[VO.l].c[h]?VO.l:AUDL.en&&AUDL.en.c[h]?'en':'';
function playClip(h){const L=clipLang(h),[fi,st,du]=AUDL[L].c[h],src='audio/'+L+'/'+AUDL[L].f[fi]+'.mp3';
  return new Promise((res,rej)=>{try{clearInterval(ptimer);if(player)player.pause();if(!player||player._src!=src){player=new Audio(src);player._src=src;player.preload='auto'}
    const a=player,begin=()=>{try{a.currentTime=st;a.playbackRate=Math.max(.6,Math.min(1.5,VO.r/.9));const q=a.play();if(q&&q.catch)q.catch(e=>{clearInterval(ptimer);rej(e)})}catch(e){rej(e);return}
      ptimer=setInterval(()=>{if(a.currentTime>=st+du+.15||a.ended){clearInterval(ptimer);a.pause();res()}},40)};
    a.onerror=()=>{clearInterval(ptimer);player=null;rej(0)};if(a.readyState>=1)begin();else a.addEventListener('loadedmetadata',begin,{once:true})}catch(e){rej(e)}})}
function speak(text){const my=++spk,h=fnv(text);let p;
  if(clipLang(h))p=playClip(h);else p=Promise.reject(0);
  return Promise.race([p,new Promise(r=>setTimeout(r,6000+text.length*120))]).then(()=>{if(my!=spk)throw 0})}
const CONN=['Now watch closely.','Here comes the clever part.','Can you guess what happens next?','Keep your eyes on the picture.'];
function narr(sc,hook,outro){return sc.map((s,i)=>{let t=s[1];if(i==0&&hook)t=hook+' '+t;else if(i==sc.length-1&&outro)t=t+' '+outro;else if(i>1&&i%2==0)t=CONN[(i/2-1)%CONN.length]+' '+t;return[s[0],t,s[2]]})}
function film(host,scenes,wapi){
  let i=0,playing=false,tm,tok=0;const fid='f'+(++uid),sndTxt=()=>soundOn?'Voice: on':'Voice: off';
  host.innerHTML=`<div class="board" aria-live="polite"></div><div class="bubble">${PI_SVG}<p></p></div><div class="f-bar"><i></i></div><div class="f-ctl"><button class="btn" data-f="play">Play and listen</button><button class="btn ghost" data-f="prev">Back</button><button class="btn ghost" data-f="next">Next step</button><button class="btn ghost" data-f="snd" aria-pressed="${soundOn}">${sndTxt()}</button><span class="f-n"></span></div>${VO.l!='en'&&AUDL[VO.l]?`<p class="f-lang">${scenes.every(s=>AUDL[VO.l].c[fnv(s[1])])?`The teacher speaks ${LNAME[VO.l]} in this clip. The words on screen stay in English.`:`This clip is not recorded in ${LNAME[VO.l]} yet, so the teacher speaks English here.`}</p>`:''}<div class="f-set"><label for="${fid}r">Teacher's speed<select id="${fid}r" data-set="r">${[[.7,'Very slow'],[.8,'Slow'],[.9,'Gentle'],[1,'Normal'],[1.15,'Fast']].map(x=>`<option value="${x[0]}" ${x[0]==VO.r?'selected':''}>${x[1]}</option>`).join('')}</select></label></div>`;
  const bd=$('.board',host),say=$('.bubble p',host),bar=$('.f-bar i',host),pb=$('[data-f=play]',host),fn=$('.f-n',host),last=scenes.length-1;
  const show=k=>{i=Math.max(0,Math.min(last,k));let from=0;for(let j=0;j<=i;j++)if(scenes[j][0][0]=='~')from=j;
    const ls=scenes.slice(from,i+1).map(s=>s[0].replace('~','')).filter(x=>x);
    bd.innerHTML=ls.map((x,j)=>`<div class="${j==ls.length-1?'now':''}">${x}</div>`).join('');
    say.textContent=scenes[i][1];bar.style.width=(i+1)/scenes.length*100+'%';fn.textContent=`Step ${i+1} of ${scenes.length}`;
    if(scenes[i][2]&&wapi)wapi.set(scenes[i][2])};
  const label=()=>{pb.textContent=playing?'Pause':i>=last?'Play again':'Play and listen'};
  const stop=()=>{playing=false;tok++;clearTimeout(tm);hush();label()};
  const run=()=>{const t=++tok,go=()=>{if(t!=tok||!playing||!host.isConnected)return;if(i>=last){stop();return}show(i+1);run()},timed=()=>{tm=setTimeout(go,2400+scenes[i][1].length*48)};
    if(soundOn)speak(scenes[i][1]).then(()=>{tm=setTimeout(go,450)},()=>{if(t==tok&&playing)timed()});else timed()};
  host.addEventListener('click',e=>{const f=e.target.dataset.f;if(!f)return;
    if(f=='play'){if(playing)stop();else{playing=true;if(i>=last)show(0);label();run()}}
    else if(f=='snd'){soundOn=!soundOn;stop();$$('[data-f=snd]').forEach(b=>{b.textContent=sndTxt();b.setAttribute('aria-pressed',soundOn)})}
    else{stop();show(i+(f=='next'?1:-1));label();if(soundOn)speak(scenes[i][1]).catch(()=>{})}});
  host.addEventListener('change',e=>{const k=e.target.dataset.set;if(!k)return;VO[k]=k=='r'?+e.target.value:e.target.value;try{localStorage.setItem('mathyatra-voice',JSON.stringify(VO))}catch(_){}stop();$$(`[data-set=${k}]`).forEach(s=>{s.value=VO[k]})});
  show(0);return{show,stop}}

/* ---------- answers and quiz ---------- */
function num(s){s=String(s).replace(/[\s,$₹%°]/g,'').replace(/−/g,'-').replace(/[a-z²³]+$/i,'');if(/^-?\d+\/\d+$/.test(s)){const[p,q]=s.split('/');return +q?p/q:NaN}return s===''||isNaN(s)?NaN:+s}
function check(inp,a){const s=inp.trim();if(!s)return'empty';
  if(typeof a=='number'){const x=num(s);return!isNaN(x)&&Math.abs(x-a)<=Math.max(.011,Math.abs(a)*.005)}
  const norm=t=>String(t).toLowerCase().replace(/[\s()]/g,'').replace(/−/g,'-');
  if(norm(s)==norm(a))return true;
  if(/^-?\d+(\/\d+)?$/.test(norm(a))){const x=num(s);if(!isNaN(x)&&Math.abs(x-num(a))<1e-9)return/\//.test(s)?'simplify':true}
  return false}
const LS='mathyatra-state';
let P={stars:{},seen:{},last:'',nick:'',grade:0};
try{const s=JSON.parse(localStorage.getItem(LS));if(s&&s.stars)Object.assign(P,s);else{const o=JSON.parse(localStorage.getItem('mathyatra-stars'));if(o)P.stars=o}}catch(e){}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(P))}catch(e){}}
function saveP(){saveLocal();if(typeof push=='function')push()}
const store={get(){return P.stars},best(id,n){if(!(P.stars[id]>=n)){P.stars[id]=n;saveP()}}};
function quiz(host,gen,o={}){
  const id='q'+(++uid),n=o.n||5;let k,score,cur,done,t0,res;
  const dots=()=>Array.from({length:n},(_,j)=>`<i class="${j<res.length?(res[j]?'ok':'no'):j==res.length?'cur':''}"></i>`).join('');
  const stars=()=>'★'.repeat(score)+'☆'.repeat(n-score);
  const next=()=>{if(k>=n)return end();cur=gen();done=false;k++;
    host.innerHTML=`<div class="q-top"><span>Question ${k} of ${n}</span><span class="q-dots" aria-hidden="true">${dots()}</span><span class="q-stars" aria-label="${score} stars">${stars()}</span></div><p class="q-q">${cur.q}</p>`+
      (cur.ch?`<div class="q-ch">${cur.ch.map((c,j)=>`<button class="btn ghost" data-c="${j}">${c}</button>`).join('')}</div>`:
      `<form class="q-form"><label for="${id}a">Your answer</label><input id="${id}a" type="text" autocomplete="off"><button class="btn">Check answer</button></form>`)+
      `<div class="q-fb" aria-live="polite"></div>`+(o.calc?`<details class="calc"><summary>Open the calculator</summary><label for="${id}c">Type a sum, like 12*(3+4)</label> <input id="${id}c" type="text" data-calc autocomplete="off"><output></output></details>`:`<p class="q-note">${o.note||'No calculator in this phase. Pencil, paper and brain only.'}</p>`);
    if(k>1&&!cur.ch)$('#'+id+'a',host).focus({preventScroll:true})};
  const judge=ok=>{done=true;if(ok)score++;res.push(ok);const fb=$('.q-fb',host);fb.className='q-fb '+(ok?'ok':'no');$('.q-dots',host).innerHTML=dots();
    fb.innerHTML=`<span class="qpi${ok?' hop':''}">${PI_SVG}</span><b>${ok?pick(['Yes, that is right!','Correct! Well done.','Spot on!','Brilliant, you got it!']):'Not yet. The answer is '+mn(typeof cur.a=='number'?(+cur.a.toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4}):cur.a)+'.'}</b> ${cur.why||''} <button class="btn" data-n="1">${k>=n?'See my stars':'Next question'}</button>`;
    $$('.q-ch button,.q-form button,.q-form input',host).forEach(b=>b.disabled=true);$('.q-stars',host).textContent=stars();$('[data-n]',host).focus({preventScroll:true})};
  const end=()=>{if(o.key)store.best(o.key,Math.round(score*5/n));if(typeof markToday=='function')markToday();const isL=o.key&&typeof TOP!='undefined'&&TOP[o.key];const sec=Math.round((Date.now()-t0)/1000);
    host.innerHTML=`<p class="q-big" aria-label="${score} of ${n} stars">${stars()}</p><p><b>${score} of ${n} correct${o.timed?' in '+sec+' seconds':''}.</b>${o.neg?' With JEE marking (+4 for right, −1 for wrong) that is <b>'+mn(4*score-(n-score))+' marks out of '+4*n+'</b>.':''} ${score==n?'Perfect round. You have this one.':score>=.6*n?'Good work. One more round will make it stick.':'This one needs another look. Watch the clip again, then try a fresh round.'}${isL?' This skill is now at <b>'+LV[lvl(o.key)]+'</b>.':''}</p><button class="btn" data-again="1">Try 5 new questions</button>`;
    host.style.position='relative';if(score>=.8*n&&typeof confetti=='function')confetti(host);o.done&&o.done()};
  const start=()=>{k=0;score=0;res=[];t0=Date.now();next()};
  host.onsubmit=e=>{e.preventDefault();if(done)return;const r=check($('.q-form input',host).value,cur.a),fb=$('.q-fb',host);
    if(r=='empty'){fb.textContent='Type an answer first.';return}
    if(r=='simplify'){fb.textContent='Right value. Now write it in simplest form.';return}judge(r)};
  host.onclick=e=>{const t=e.target;if(t.dataset.c!=null&&!done)judge(cur.ch[t.dataset.c]==cur.a);else if(t.dataset.n)next();else if(t.dataset.again)start()};
  host.oninput=e=>{if(!('calc'in e.target.dataset))return;const out=$('.calc output',host),x=e.target.value;
    if(!/^[\d+\-*/().\s^]+$/.test(x)){out.textContent=x?'Use numbers and + − * / ( ) ^ only':'';return}
    try{const r=Function('"use strict";return('+x.replace(/\^/g,'**')+')')();out.textContent=typeof r=='number'&&isFinite(r)?'= '+fmt(r):''}catch(_){out.textContent=''}};
  start()}
