/* ---------- redesign: skill levels, streak, journey path home, step-by-step lessons ---------- */
const LV=['Not started','Attempted','Familiar','Proficient','Mastered'];
function lvl(id){const s=P.stars[id];return s==null?(P.seen[id]?1:0):s<=2?1:s-1}
const lvIcon=l=>`<svg class="lvi" viewBox="0 0 24 18" aria-hidden="true">${[0,1,2].map(i=>`<rect x="${2+i*7.5}" y="${11-i*4.5}" width="5.5" height="${5+i*4.5}" rx="1.6" fill="${i<Math.min(l,3)?(l==4?'#E6A700':'currentColor'):'#CBD5EE'}"/>`).join('')}</svg>`;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
function markToday(){P.days=P.days||[];const t=today();if(!P.days.includes(t)){P.days.push(t);P.days=P.days.slice(-90);saveP()}}
function streak(){const s=new Set(P.days||[]),d=new Date();let n=0;const key=()=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  if(!s.has(key()))d.setDate(d.getDate()-1);while(s.has(key())){n++;d.setDate(d.getDate()-1)}return n}
function confetti(el){if(reduce||!el)return;const b=document.createElement('div');b.className='confetti';
  b.innerHTML=Array.from({length:30},(_,i)=>`<i style="--x:${rnd(-190,190)}px;--y:${rnd(-170,-50)}px;--r:${rnd(-400,400)}deg;background:${pick([C.a,C.b,C.c,C.d,C.s])};animation-delay:${i*10}ms"></i>`).join('');
  el.appendChild(b);setTimeout(()=>b.remove(),2000)}
const SHORT={add:'Addition',sub:'Subtraction',bodmas:'Order of operations (BODMAS)',hcf:'Factors, HCF and LCM',fracmul:'Multiply and divide fractions',geo:'Perimeter, area, angles',units:'Metric and US units',ratio:'Ratios and proportions',interest:'Simple and compound interest',profit:'Profit and loss',lin1:'Linear equations',lin2:'Two-variable equations',proof:'Geometry proofs',solid:'3D shapes',stats:'Statistics',trigid:'Trig values and identities',poly:'Polynomials and identities',expo:'Exponents and roots',pyth:'Pythagorean theorem',ap:'Arithmetic progressions',expr:'Algebraic expressions'};
function trail(p,w,cols,nextId){const ts=TOPICS.filter(t=>t.ph==p),n=ts.length+2,cw=w/cols,rh=184,H=Math.ceil(n/cols)*rh,
  pos=Array.from({length:n},(_,i)=>{const r=Math.floor(i/cols);const c=i%cols;return[(c+.5)*cw,r*rh+50]});
  let d='';pos.forEach(([x,y],i)=>{d+=(i%cols?'L':'M')+x+' '+y});
  const at=i=>`style="left:${(pos[i][0]/w*100).toFixed(2)}%;top:${pos[i][1]}px;max-width:${Math.floor(cw-6)}px"`,best=P.stars['mix'+p]||0;
  return`<div class="trail" style="height:${H}px"><svg viewBox="0 0 ${w} ${H}" width="100%" height="${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--pc)" stroke-opacity=".4" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 19"/></svg>${
    `<a class="node chal" href="#intro-${p}" ${at(0)}><span class="disc" style="--f:${P.seen['intro'+p]?100:0}"><span style="background:#fff;font-size:1.3rem">?</span></span><span class="nlab">Start here</span><span class="nlv">What will I learn?</span></a>`+ts.map((t,i)=>{const l=lvl(t.id);return`<a class="node l${l}${t.id==nextId?' next':''}" href="#learn-${t.id}" ${at(i+1)}><span class="disc" style="--f:${l*25}"><span>${t.sym}</span></span><span class="nlab">${SHORT[t.id]||t.t}</span><span class="nlv">${lvIcon(l)}${LV[l]}</span></a>`}).join('')}<a class="node chal" href="#drill-mix${p}" ${at(n-1)}><span class="disc" style="--f:${best*20}"><span>★</span></span><span class="nlab">Phase ${p} challenge</span><span class="nlv">${best?best+' of 5 stars':'Mixed review'}</span></a></div>`}
let homeCols=0;
function home(){
  const w=Math.max(260,Math.min(1080,document.documentElement.clientWidth-40)-52),cols=homeCols=Math.max(2,Math.min(6,Math.floor(w/152))),n=nextUp(),l=TOP[P.last],go=l&&!mastered(l.id)?l:n,
    prof=TOPICS.filter(t=>mastered(t.id)).length,st=streak(),stars=Object.values(P.stars).reduce((a,b)=>a+b,0);
  app.innerHTML=`<section class="hero2"><div class="pibig">${PI_SVG}</div><div class="h2txt">
   <p class="bub">${st>1?st+' days in a row. Wonderful! Shall we keep going?':'Hello! I am Professor Pi. Press the big button and we will learn together.'}</p>
   <h1>${P.nick?esc(P.nick)+', ready':'Ready'} for today's maths?</h1>
   ${go?`<a class="play" href="#learn-${go.id}"><span class="tri" aria-hidden="true"></span><span><small>${P.seen[go.id]?'Continue':'Start'}</small>${go.t}</span></a>`:`<a class="play" href="#vedic"><span class="tri" aria-hidden="true"></span><span><small>Every skill is at Proficient</small>Try the speed tricks</span></a>`}
   <ul class="stats"><li><b>${st}</b>day streak</li><li><b>${prof} of ${TOPICS.length}</b>skills at Proficient</li><li><b>${stars}</b>stars earned</li></ul></div></section>
  <p class="legend"><b>Skill levels</b>${LV.map((x,i)=>`<span class="nlv l${i}">${lvIcon(i)}${x}</span>`).join('')}<span>Score 4 of 5 in practice to reach Proficient, and 5 of 5 for Mastered.</span></p>
  <div id="roadmap">${PHS().map(p=>{const ts=TOPICS.filter(t=>t.ph==p),k=ts.filter(t=>mastered(t.id)).length;return`<section class="unit card" style="--pc:var(${PH[p].c})"><header class="unit-h"><span class="pnum">${p}</span><div><small>Phase ${p}, ${PH[p].g}</small><h2>${PH[p].n}</h2></div><div class="uprog"><b>${k} of ${ts.length}</b> skills to Proficient<div class="pbar"><i style="width:${k/ts.length*100}%"></i></div></div></header>
   <p class="note"><b>US and India together.</b> ${PH[p].bridge}</p>${trail(p,w,cols,go&&go.id)}</section>`}).join('')}</div>
  <h2 style="margin-top:44px">How every lesson works</h2><ol class="how"><li><b>Watch and play</b>Professor Pi explains the idea out loud while the picture moves. Then you move it yourself.</li><li><b>Understand it</b>Read the idea as a short story and follow one worked example.</li><li><b>See examples</b>Ten solved examples, with new ones whenever you ask.</li><li><b>Practice</b>Five fresh questions. Your score sets your skill level.</li></ol>
  <div class="duo"><div class="card"><h2>Speed tricks</h2><p>${V.length} short methods from Vedic maths, the Trachtenberg system, mental-math classics and exam shortcuts. Each one shows why it works.</p><a class="btn" href="#vedic">Open the speed tricks</a></div>
  <div class="card"><h2>Practice room</h2><p>Pick any skill and get five fresh questions with instant feedback. Phase challenges mix a whole phase together.</p><a class="btn" href="#practice">Open the practice room</a></div></div>`}
addEventListener('resize',()=>{clearTimeout(home.t);home.t=setTimeout(()=>{const h=location.hash.slice(1);if(entered&&(!h||h=='home'||h=='roadmap')){const w=Math.max(260,Math.min(1080,document.documentElement.clientWidth-40)-52);if(Math.max(2,Math.min(6,Math.floor(w/152)))!=homeCols)home()}},200)});
const STEPS=['Watch and play','Understand it','See examples','Practice'];
function lesson(id){const t=TOP[id],i=TOPICS.indexOf(t),pv=TOPICS[i-1],nx=TOPICS[i+1],pc=`style="--pc:var(${PH[t.ph].c})"`,tv=V.filter(v=>v.use.includes(id));let cur=0,fl;
  app.innerHTML=`<a class="back" href="#home">Back to the learning path</a>
  <header class="lhead" ${pc}><span class="sym">${t.sym}</span><div><p class="meta">Phase ${t.ph}: ${PH[t.ph].n}, ${t.g}</p><h1>${t.t}</h1><p class="idea">${t.idea}</p><p class="nlv" id="llv"></p></div></header>
  <nav class="stepper" aria-label="Lesson steps" ${pc}>${STEPS.map((s,k)=>`<button data-step="${k}"><b>${k+1}</b><span>${s}</span></button>`).join('')}</nav>
  <div ${pc}>
  <section class="step" data-p="0"><div class="theatre"><div class="card"><h2>Watch and listen</h2><div id="film"></div></div><div class="card"><h2>Now play with it</h2><div id="wid"></div></div></div></section>
  <section class="step stack" data-p="1" hidden><div class="card"><h2>Think about it like this</h2>${t.story.map(p=>`<p>${p}</p>`).join('')}</div>
   <div class="card"><h2>Worked example</h2><p class="exq">${t.ex[0]}</p><ol class="steps">${t.ex.slice(1).map(s=>`<li>${s}</li>`).join('')}</ol></div>
   <div class="two"><aside class="callout"><h3>Watch out</h3><p>${t.trap}</p></aside>${t.bridge?`<aside class="callout br"><h3>US and India</h3><p>${t.bridge}</p></aside>`:''}
   ${tv.length?`<aside class="callout vd"><h3>Speed tricks for this topic</h3><p>${tv.map(v=>`<a href="#trick-${v.id}">${v.t}</a>`).join('<br>')}</p></aside>`:''}</div></section>
  <section class="step" data-p="2" hidden><div class="card"><h2>Ten solved examples</h2><div id="exs"></div></div></section>
  <section class="step" data-p="3" hidden><div class="card"><h2>Practice: five questions</h2><div id="quiz"></div></div></section></div>
  <div class="navrow"><button class="btn ghost" id="sprev">Back</button><button class="btn big" id="snext"></button></div>
  <p class="morel">${pv?`<a href="#learn-${pv.id}">Previous lesson: ${pv.t}</a>`:''}${nx?`<a href="#learn-${nx.id}">Next lesson: ${nx.t}</a>`:''}</p>`;
  const w=W[t.w[0]]($('#wid'),t.w[1]);fl=film($('#film'),narr(t.film,...HOOK[id]),w);
  const showLv=()=>{const l=lvl(id);$('#llv').innerHTML=`${lvIcon(l)}Your level: ${LV[l]}`;$('#llv').className='nlv l'+l};
  const go=(k,scroll)=>{if(cur==0&&k!=0){fl.stop()}cur=k;$$('.step',app).forEach(s=>s.hidden=+s.dataset.p!=k);
    $$('.stepper button',app).forEach((b,j)=>{b.className=j==k?'on':j<k?'done':'';if(j==k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#sprev').hidden=k==0;$('#snext').textContent=k<3?'Next: '+STEPS[k+1]:nx?'Next lesson: '+nx.t:'Back to the learning path';
    if(scroll)$('.stepper',app).scrollIntoView({block:'start'})};
  $('.stepper',app).onclick=e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step,false)};
  $('#sprev').onclick=()=>go(cur-1,true);$('#snext').onclick=()=>{if(cur<3)go(cur+1,true);else location.hash=nx?'learn-'+nx.id:'home'};
  examples($('#exs'),G[id]);P.seen[id]=1;P.last=id;saveP();showLv();
  quiz($('#quiz'),G[id],{key:id,calc:t.ph>1,done:()=>{total();showLv()}});go(0,false)}
