/* ---------- Full-length practice tests for SAT Math, ACT Math and JEE Main Mathematics ----------
   Five fixed papers per exam. A paper is built from the site's own question makers with a seeded random
   number generator, so "SAT Practice Test 2" is the same paper every time and its solutions key (a separate
   page, #key-sat-2) always matches. The papers follow the published pattern of each exam: number of
   questions, timing, question types, sections and marking. They are original questions, not past papers:
   real papers belong to College Board, ACT and NTA, and #papers links to the official copies instead. */
const seeded=(seed,fn)=>{const o=Math.random;let s=seed>>>0;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=o}};
const TESTS={
 sat:{n:'SAT Math',per:5,calc:1,ref:1,
  rules:['Two modules of 22 questions, 35 minutes each. When a module ends you cannot go back to it.','About three questions in four have four answer choices. For the rest you type your own answer.','The test adapts: Module 2 is an easier or a harder set, depending on how you did in Module 1. Here the harder set is given for 14 or more right in Module 1 (the real cut-off is not published).','A calculator and a formula sheet are available throughout. There is no penalty for a wrong answer, so answer everything.'],
  parts:[{name:'Module 1',mins:35,spr:6,band:[0,1],d:{alg:8,adv:7,psda:4,geo:3}},{name:'Module 2',mins:35,spr:5,band:[0,.65],hard:[.35,1],d:{alg:7,adv:8,psda:3,geo:4}}]},
 act:{n:'ACT Math',per:5,calc:1,
  rules:['45 questions in one sitting of 50 minutes: a little over a minute each.','Every question has four answer choices.','A calculator is allowed, but there is no formula sheet.','There is no penalty for a wrong answer, so answer everything. On the real test 4 of the 45 are trial questions that do not count, and you cannot tell which; here all 45 count.'],
  parts:[{name:'Mathematics',mins:50,spr:0,band:[0,1],d:{ies:10,num:5,alg:8,fun:8,geo:8,sta:6}}],
  extra:{ies:['Integrating essential skills','pct ratio speed profit interest geo circlem quadarea charts units decops fracmul dirinv']}},
 jee:{n:'JEE Main: Mathematics',per:5,calc:0,neg:1,
  rules:['25 questions: Section A has 20 multiple-choice questions with four options, and Section B has 5 questions where you type in a number. All are compulsory.','Marking: +4 for a right answer, −1 for a wrong one in both sections, 0 for a blank. So leave a question blank unless you can rule out some options.','In the real paper, Physics, Chemistry and Mathematics share 3 hours. This Mathematics paper is timed at 60 minutes, one third of that.','No calculator.'],
  parts:[{name:'Mathematics',mins:60,band:[.2,1],secs:[['Section A: multiple choice',{alg:7,cg:3,cal:5,tri:2,vec:2,sp:1},0],['Section B: numerical value',{alg:2,cal:2,cg:1},1]]}]}};
const REFSHEET=`Circle: A = πr², C = 2πr. Rectangle: A = lw. Triangle: A = ½bh. Right triangle: a² + b² = c². Special right triangles: sides x, x, x√2 (45°–45°–90°) and x, x√3, 2x (30°–60°–90°). Box: V = lwh. Cylinder: V = πr²h. Sphere: V = ⁴⁄₃πr³. Cone: V = ⅓πr²h. Pyramid: V = ⅓lwh. A circle has 360° or 2π radians. The angles of a triangle add up to 180°.`;
function testPools(k){const T=PREP[k],E=TESTS[k],gid=f=>Object.keys(G).find(i=>G[i]===f),pools={},names={};
  const add=(key,name,ids,fs)=>{const c=[];fs.forEach(f=>{const i=gid(f);c.push({f,df:i&&TOP[i]?TOP[i].ph:3.5})});ids.split(' ').filter(x=>TOP[x]&&MIX[x]).forEach(x=>MIX[x].forEach(f=>c.push({f,df:TOP[x].ph+.5})));pools[key]=c.sort((a,b)=>a.df-b.df);names[key]=name};
  T.dom.forEach(d=>add(d[0],d[1],d[4],d[5]));if(E.extra)Object.keys(E.extra).forEach(x=>add(x,E.extra[x][0],E.extra[x][1],[]));return{pools,names}}
function buildTest(k,n){const E=TESTS[k];if(!E||!(n>=1&&n<=E.per))return null;
  return seeded(({sat:11,act:23,jee:37})[k]*100003+n*7919,()=>{const{pools,names}=testPools(k),used=new Set();
    const draw=(dom,band,wantNum)=>{const P=pools[dom],lo=Math.floor(P.length*band[0]),hi=Math.max(lo+1,Math.ceil(P.length*band[1])),cand=sh(P.slice(lo,hi));
      for(let pass=0;pass<2;pass++)for(const c of cand){if(pass==0&&used.has(c.f))continue;for(let t=0;t<4;t++){let o;try{o=c.f()}catch(e){continue}
        if(!o||/undefined|NaN/.test(o.q+o.a))continue;const num=!o.ch&&numA(o.a);if(wantNum?!num:!(num||(o.ch&&o.ch.length>=4)))continue;
        used.add(c.f);const us=x=>k=='jee'?x:String(x).replace(/₹\s?/g,'$').replace(/\brupees\b/g,'dollars').replace(/\brupee\b/g,'dollar').replace(/\bpaise\b/g,'cents');return{q:us(o.q.replace(/<span class="mx-u">.*?<\/span>/,'')),a:typeof o.a=='string'?us(o.a):o.a,ch:o.ch?o.ch.map(us):null,why:us(o.why||''),dom:names[dom],df:c.df}}}
      return null};
    const toMC=q=>{if(q.ch){if(q.ch.length>4){const w=sh(q.ch.filter(x=>x!=q.a)).slice(0,3);q.ch=sh([q.a,...w])}}else asMC(q);q.type=q.ch?'mc':'spr';return q};
    const fill=(d,band,sprN,forceSpr)=>{let qs=[];Object.keys(d).forEach(dom=>{for(let i=0;i<d[dom];i++){const q=draw(dom,band,forceSpr)||draw(dom,[0,1],forceSpr);if(q)qs.push(q)}});
      qs=sh(qs);let left=forceSpr?qs.length:sprN||0;qs.forEach(q=>{if(left>0&&!q.ch&&numA(q.a)){q.type='spr';left--}else toMC(q)});return qs};
    const mk=(P,band)=>{let qs;if(P.secs){qs=[];P.secs.forEach(([nm,d,spr])=>{sh(fill(d,band,0,spr)).forEach(q=>{q.sec=nm;qs.push(q)})})}else qs=fill(P.d,band,P.spr).sort((a,b)=>a.df-b.df);return{name:P.name,mins:P.mins,qs}};
    const parts=E.parts.map(P=>mk(P,P.band));let hard=null;const P2=E.parts.find(P=>P.hard);if(P2)hard=mk(P2,P2.hard);
    return{k,n,parts,hard}})}
const tShow=(q,a)=>a==null||a===''?'<i>blank</i>':q.type=='mc'?`${'ABCD'[q.ch.indexOf(a)]||''}) ${a}`:mn(String(a));
const tRight=(q,a)=>a==null||a===''?null:q.type=='mc'?a===q.a:!!check(String(a),q.a);
const tKeyA=q=>q.type=='mc'?`${'ABCD'[q.ch.indexOf(q.a)]}) ${q.a}`:showA(q.a);
function testPage(k,n){const E=TESTS[k],T=buildTest(k,n);if(!T){location.hash='#prep';return}
  const col=k=='sat'?3:k=='act'?2:6,best=P.seen['pt-'+k+'-'+n];
  app.innerHTML=`<div class="tst" style="--pc:var(--p${col})"><p class="q-note"><a href="#prep">Test prep</a> › <a href="#prep-${k}">${E.n}</a> › Practice Test ${n}</p><h1>${E.n}: Practice Test ${n}</h1>
   <section class="card" id="tstart"><h2>Before you start</h2><ul>${E.rules.map(r=>`<li>${r}</li>`).join('')}</ul><p>The clock starts when you press Start and cannot be paused, as in the real test. When time runs out, your answers are handed in automatically. Find a quiet ${T.parts.reduce((s,p)=>s+p.mins,0)} minutes first.</p>${best?`<p class="q-note">Your last result on this test: <b>${best}</b>.</p>`:''}
   <p><button class="btn big" id="tgo">Start the test</button> <a class="btn ghost" href="#key-${k}-${n}">Solutions key</a></p><p class="q-note">This is an original practice paper that follows the exam's published pattern. It is not a past paper. <a href="#papers">Where to find the real past papers</a>.</p></section><div id="trun"></div></div>`;
  $('#tgo').onclick=()=>{$('#tstart').remove();runTest(k,n,T)}}
function runTest(k,n,T){const E=TESTS[k],host=$('#trun'),done=[];let pi=0,part,ans,mark,cur,left,iv,t0=Date.now();
  const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const startPart=()=>{part=pi==1&&T.hard&&done[0].score>=14?T.hard:T.parts[pi];if(pi==1&&T.hard)part.level=part===T.hard?'harder':'easier';ans=part.qs.map(()=>null);mark=part.qs.map(()=>false);cur=0;left=part.mins*60;
    host.innerHTML=`<section class="card tq"><div class="tbar"><b id="tname"></b><span class="tclock" id="tclock" role="timer" aria-label="Time left"></span></div><div id="tsec" class="q-note"></div><div id="tbody"></div>
     <div class="tfoot"><button class="btn ghost" id="tprev">Back</button><button class="btn ghost" id="tmark" aria-pressed="false">Mark for review</button><span class="sp"></span><button class="btn" id="tnext">Next</button></div>
     <nav class="tnav" id="tnav" aria-label="Questions"></nav><p class="q-note" id="tleg">Filled: answered. Dot: marked for review.</p>
     <div class="tfoot"><span class="sp"></span><button class="btn big" id="tend">${pi<T.parts.length-1?'Finish '+part.name+' and go on':'Hand in the test'}</button></div>
     ${E.calc?`<details class="calc"><summary>Open the calculator</summary><label for="tcalc">Type a sum, like 12*(3+4)</label> <input id="tcalc" type="text" data-calc autocomplete="off"><output></output></details>`:`<p class="q-note">No calculator in JEE Main. Pencil and paper only.</p>`}
     ${E.ref?`<details class="calc"><summary>Formula sheet</summary><p>${REFSHEET}</p></details>`:''}</section>`;
    $('#tname').textContent=`${part.name}${T.parts.length>1?' of '+T.parts.length:''}`;
    $('#tprev').onclick=()=>show(cur-1);$('#tnext').onclick=()=>show(cur+1);$('#tmark').onclick=()=>{mark[cur]=!mark[cur];nav();$('#tmark').setAttribute('aria-pressed',mark[cur])};
    $('#tnav').onclick=e=>{const b=e.target.closest('[data-q]');if(b)show(+b.dataset.q)};
    $('#tend').onclick=()=>{const blank=ans.filter(a=>a==null||a==='').length,b=$('#tend');if(blank&&!b.dataset.sure){b.dataset.sure=1;b.textContent=`${blank} unanswered. Press again to ${pi<T.parts.length-1?'finish this module':'hand in'}`;return}endPart()};
    $('#tbody').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const v=part.qs[cur].ch[+b.dataset.c];ans[cur]=ans[cur]===v?null:v;show(cur)});
    $('#tbody').addEventListener('input',e=>{if(e.target.id=='tans'){ans[cur]=e.target.value.trim();nav()}});
    clearInterval(iv);iv=setInterval(()=>{if(!host.isConnected){clearInterval(iv);return}left--;clock();if(left<=0)endPart()},1000);clock();show(0)};
  const clock=()=>{const c=$('#tclock');if(!c)return;c.textContent=fmtT(Math.max(0,left));c.classList.toggle('low',left<=300)};
  const nav=()=>{$('#tnav').innerHTML=part.qs.map((q,j)=>`<button data-q="${j}" class="${j==cur?'cur ':''}${ans[j]!=null&&ans[j]!==''?'ans ':''}${mark[j]?'mk':''}" aria-label="Question ${j+1}${ans[j]!=null&&ans[j]!==''?', answered':''}${mark[j]?', marked':''}">${j+1}</button>`).join('')};
  const show=j=>{if(j<0||j>=part.qs.length)return;cur=j;const q=part.qs[j];$('#tsec').textContent=q.sec||'';
    $('#tbody').innerHTML=`<p class="q-top"><span>Question ${j+1} of ${part.qs.length}</span></p><p class="q-q">${q.q}</p>`+(q.type=='mc'?`<div class="q-ch">${q.ch.map((c,i)=>`<button class="btn ${ans[j]===c?'':'ghost'}" data-c="${i}" aria-pressed="${ans[j]===c}">${c}</button>`).join('')}</div>`:`<div class="q-form"><label for="tans">Your answer</label><input id="tans" type="text" autocomplete="off" inputmode="text" value="${ans[j]!=null?String(ans[j]).replace(/"/g,'&quot;'):''}"></div><p class="q-note">Type a number. A fraction like 3/4 or a decimal like 0.75 is fine.</p>`);
    $('#tprev').disabled=j==0;$('#tnext').disabled=j==part.qs.length-1;$('#tmark').setAttribute('aria-pressed',mark[j]);const b=$('#tend');if(b.dataset.sure){delete b.dataset.sure;b.textContent=pi<T.parts.length-1?'Finish '+part.name+' and go on':'Hand in the test'}nav()};
  const endPart=()=>{clearInterval(iv);const res=part.qs.map((q,j)=>tRight(q,ans[j]));done.push({part,ans:ans.slice(),res,score:res.filter(x=>x===true).length,used:part.mins*60-Math.max(0,left)});pi++;
    if(pi<T.parts.length){host.innerHTML=`<section class="card"><h2>${part.name} is finished</h2><p>You cannot go back to it now. ${T.parts[pi].name} has ${T.parts[pi].qs.length} questions in ${T.parts[pi].mins} minutes. Its clock starts when you press the button.</p><p><button class="btn big" id="tgo2">Start ${T.parts[pi].name}</button></p></section>`;$('#tgo2').onclick=startPart;window.scrollTo(0,0)}else report()};
  const report=()=>{const all=done.flatMap(d=>d.part.qs.map((q,j)=>({q,a:d.ans[j],r:d.res[j],part:d.part.name,no:j+1}))),right=all.filter(x=>x.r===true).length,wrong=all.filter(x=>x.r===false).length,blank=all.length-right-wrong,used=done.reduce((s,d)=>s+d.used,0);
    const doms={};all.forEach(x=>{const d=doms[x.q.dom]=doms[x.q.dom]||[0,0];d[1]++;if(x.r===true)d[0]++});
    const head=E.neg?`${4*right-wrong} marks out of ${4*all.length}`:`${right} of ${all.length} correct`;P.seen['pt-'+k+'-'+n]=head;saveP();if(typeof markToday=='function')markToday();
    host.innerHTML=`<section class="card"><h2>Your result</h2><p class="q-big" style="font-size:2rem">${head}</p><p>${E.neg?`${right} right (+${4*right}), ${wrong} wrong (−${wrong}), ${blank} left blank (0). `:`${wrong} wrong and ${blank} left blank. `}Time used: ${fmtT(used)} of ${fmtT(T.parts.reduce((s,p)=>s+p.mins,0)*60)}.${done[1]&&done[1].part.level?` Your Module 2 was the <b>${done[1].part.level}</b> set.`:''}</p>
      <p class="q-note">${k=='jee'?'This is a raw mark for Mathematics only. Ranks and percentiles depend on everyone who sat the real paper, so none is given here.':'This is a raw score. The real test converts raw scores to a scaled score ('+(k=='sat'?'200 to 800':'1 to 36')+') with a table that differs for every paper, so no scaled score is given here.'}</p>
      <h3>By topic</h3><table class="ttab"><tbody>${Object.keys(doms).map(d=>`<tr><th scope="row">${d}</th><td>${doms[d][0]} of ${doms[d][1]}</td></tr>`).join('')}</tbody></table>
      <p><a class="btn big" href="#key-${k}-${n}">Open the solutions key</a> <a class="btn ghost" href="#prep-${k}">Back to ${E.n}</a></p></section>
     <section class="card" style="margin-top:22px"><h2>Your answers</h2><table class="ttab"><thead><tr><th>Question</th><th>Your answer</th><th>Correct answer</th><th>Result</th></tr></thead><tbody>${all.map(x=>`<tr class="${x.r===true?'ok':x.r===false?'no':''}"><th scope="row">${done.length>1?x.part+', ':''}${x.no}</th><td>${tShow(x.q,x.a)}</td><td>${tKeyA(x.q)}</td><td>${x.r===true?'Right':x.r===false?'Wrong':'Blank'}</td></tr>`).join('')}</tbody></table><p class="q-note">The worked solution to every question is on the <a href="#key-${k}-${n}">solutions key page</a>.</p></section>`;
    total();window.scrollTo(0,0)};
  startPart();window.scrollTo(0,0)}
function keyPage(k,n){const E=TESTS[k],T=buildTest(k,n);if(!T){location.hash='#prep';return}
  const col=k=='sat'?3:k=='act'?2:6,secs=T.parts.map((p,i)=>[T.hard&&i==1?p.name+' (easier set)':p.name,p]);if(T.hard)secs.push([T.hard.name+' (harder set)',T.hard]);
  app.innerHTML=`<div class="tst" style="--pc:var(--p${col})"><p class="q-note"><a href="#prep">Test prep</a> › <a href="#prep-${k}">${E.n}</a> › <a href="#test-${k}-${n}">Practice Test ${n}</a> › Solutions key</p><h1>${E.n}: Practice Test ${n}, solutions key</h1><p class="lead">Sit the test first. Then use this page to see how each answer is reached.</p>
   <p><a class="btn" href="#test-${k}-${n}">Take Practice Test ${n}</a></p>
   ${secs.map(([nm,p])=>`<section class="card" style="margin-top:22px"><h2>${nm}: answer key</h2><table class="ttab tkey"><tbody>${Array.from({length:Math.ceil(p.qs.length/5)},(_,r)=>`<tr>${p.qs.slice(r*5,r*5+5).map((q,j)=>`<td><b>${r*5+j+1}.</b> ${q.type=='mc'?'ABCD'[q.ch.indexOf(q.a)]:showA(q.a)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <h3>Worked solutions</h3>${p.qs.map((q,j)=>`<div class="tsol"><p class="q-note">${q.sec?q.sec+'. ':''}${q.dom}</p><p><b>${j+1}.</b> ${q.q}</p>${q.type=='mc'?`<p class="q-note">${q.ch.map((c,i)=>'ABCD'[i]+') '+c).join(' &nbsp; ')}</p>`:''}<p><b>Answer: ${tKeyA(q)}.</b> ${q.why}</p></div>`).join('')}</section>`).join('')}</div>`}
const PAPERS=[['SAT','College Board does not publish the papers set on real test days: the digital SAT draws each student\'s questions from a secure bank. What it does publish, free, are official full-length practice tests written by the same people.',[['Official full-length practice tests in the Bluebook app, with scores and explanations','https://satsuite.collegeboard.org/practice/practice-tests'],['Official full-length paper practice tests (PDF), each with answers and explanations','https://satsuite.collegeboard.org/practice/practice-tests/paper']]],
 ['ACT','ACT publishes official full-length practice tests free, on paper and online, each with a scoring key. They are built from questions used on earlier test dates.',[['Free official ACT practice tests, digital and paper, with scoring keys','https://www.act.org/freetestprep'],['Preparing for the ACT: the free official guide with a full practice test and its key (PDF)','https://www.act.org/content/dam/act/unsecured/documents/Preparing-for-the-ACT.pdf']]],
 ['JEE Main','The National Testing Agency publishes the real question papers and the final answer keys for every session and shift. Look for the year and session you want: the last five years are 2022, 2023, 2024, 2025 and 2026.',[['JEE Main official site: question papers and answer keys for each session','https://jeemain.nta.nic.in/'],['NTA downloads archive: past question papers for its exams','https://nta.ac.in/Downloads']]]];
function papersPage(){app.innerHTML=`<p class="q-note"><a href="#prep">Test prep</a> › Real past papers</p><h1>Real past papers and official practice tests</h1><p class="lead">The real papers belong to the organisations that set the exams, so they are not copied onto this site. These links go to the official, free copies, with their answer keys.</p>
  ${PAPERS.map(p=>`<section class="card" style="margin-top:22px"><h2>${p[0]}</h2><p>${p[1]}</p><ul>${p[2].map(l=>`<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a></li>`).join('')}</ul></section>`).join('')}
  <section class="card" style="margin-top:22px"><h2>Practice papers on this site</h2><p>For timed practice here, each exam has five original full-length papers that follow its pattern, each with a solutions key.</p><div class="chips">${Object.keys(TESTS).map(k=>`<a class="chip" href="#prep-${k}">${TESTS[k].n}</a>`).join('')}</div><p class="q-note">Links were checked in December 2026. Sites change, so search the organisation's own site if a link has moved.</p></section>`}
/* the list of papers shown on each exam's page */
function testList(k){const E=TESTS[k];return`<section class="card" style="margin-top:22px"><h2>Full-length practice tests</h2><p>Five timed papers that follow the ${E.n} pattern: ${E.parts.map(p=>p.secs?p.secs.reduce((s,x)=>s+Object.values(x[1]).reduce((a,b)=>a+b,0),0):Object.values(p.d).reduce((a,b)=>a+b,0)).reduce((a,b)=>a+b,0)} questions in ${E.parts.reduce((s,p)=>s+p.mins,0)} minutes${E.neg?', with +4 and −1 marking':''}. Each has its own solutions key on a separate page.</p>
  <table class="ttab"><tbody>${Array.from({length:E.per},(_,i)=>`<tr><th scope="row">Practice Test ${i+1}</th><td><a class="btn" href="#test-${k}-${i+1}">Take the test</a></td><td><a href="#key-${k}-${i+1}">Solutions key</a></td><td>${P.seen['pt-'+k+'-'+(i+1)]||'Not taken yet'}</td></tr>`).join('')}</tbody></table>
  <p class="q-note">These are original practice papers, not past papers. For the real ones, see <a href="#papers">real past papers and official practice tests</a>.</p></section>`}
{const _r=route;route=function(){const h=location.hash.slice(1),m=/^(test|key)-([a-z]+)-(\d+)$/.exec(h);if(!entered||!(m||h=='papers'))return _r();hush();if(h=='papers')papersPage();else(m[1]=='test'?testPage:keyPage)(m[2],+m[3]);$$('[data-nav]').forEach(x=>x.classList.toggle('on',x.dataset.nav=='prep'));document.body.classList.remove('inlesson');total();window.scrollTo(0,0)}}
if(typeof document!='undefined'){const st=document.createElement('style');st.textContent=`
.tbar{display:flex;justify-content:space-between;align-items:center;gap:12px;position:sticky;top:0;background:#fff;z-index:3;padding:6px 0;border-bottom:2.5px solid var(--ink);margin-bottom:10px}
.tclock{font:800 1.5rem var(--disp);font-variant-numeric:tabular-nums;background:var(--ink);color:#fff;border-radius:10px;padding:2px 14px}
.tclock.low{background:var(--no)}
.tfoot{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:16px 0 6px}.tfoot .sp{flex:1}
#tmark[aria-pressed=true]{background:var(--sun)}
.tnav{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px}
.tnav button{width:38px;height:38px;border:2.5px solid var(--ink);border-radius:9px;background:#fff;color:var(--ink);font:800 .92rem var(--body);cursor:pointer;position:relative}
.tnav button.ans{background:var(--ink);color:#fff}.tnav button.cur{outline:3px solid var(--pc);outline-offset:2px}
.tnav button.mk::after{content:'';position:absolute;top:-5px;right:-5px;width:11px;height:11px;border-radius:50%;background:var(--sun);border:2px solid var(--ink)}
.tq .q-ch button[aria-pressed=true]{background:var(--ink);color:#fff}
.ttab{border-collapse:collapse;width:100%;margin:8px 0}.ttab th,.ttab td{border-bottom:2px solid var(--grid);padding:7px 10px;text-align:left;vertical-align:middle}.ttab thead th{border-bottom:2.5px solid var(--ink)}
.ttab tr.ok td:last-child{color:var(--ok);font-weight:800}.ttab tr.no td:last-child{color:var(--no);font-weight:800}
.tkey td{width:20%}.tsol{border-top:2px solid var(--grid);padding:10px 0 2px}.tsol p{margin:4px 0}
@media (max-width:560px){.ttab{font-size:.9rem}.ttab th,.ttab td{padding:6px 5px}}`;document.head.appendChild(st)}
