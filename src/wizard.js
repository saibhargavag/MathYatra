/* ---------- lesson wizard: one small screen at a time, tabs on top, Back and Next always in reach ---------- */
const WSTEPS=['Start','Watch and play','Understand','Examples','Practice'];
if(typeof document!='undefined'){const st=document.createElement('style');st.textContent=`
.wzhead{display:flex;align-items:center;gap:12px;margin:2px 0 12px;flex-wrap:wrap}
.wzhead .sym{width:46px;height:46px;line-height:42px;font-size:1.15rem;border:2.5px solid var(--ink);border-radius:13px;flex:none;text-align:center;background:var(--pc);color:#fff;font-family:var(--disp)}
.wzhead h1{font-size:1.45rem;margin:0;flex:1;min-width:0}
.wzhead .nlv{margin:0}
.wzhead .back{margin:0;font-size:.92rem}
.wztabs{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:0 0 6px}
.wztabs button{display:flex;align-items:center;gap:7px;font:800 .92rem var(--body);color:var(--ink);background:#fff;border:2.5px solid var(--ink);border-radius:13px;padding:7px 9px;cursor:pointer;text-align:left;min-width:0}
.wztabs button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wztabs b{flex:none;width:26px;height:26px;border-radius:50%;background:var(--grid);display:grid;place-items:center;font-family:var(--disp)}
.wztabs .on{background:var(--pc);color:#fff;box-shadow:0 4px 0 var(--ink)}
.wztabs .on b{background:#fff;color:var(--ink)}
.wztabs .done b{background:var(--ok);color:#fff}
.wzdots{display:flex;align-items:center;gap:7px;min-height:22px;margin:8px 2px 10px;font-size:.88rem;color:var(--mute);font-weight:700}
.wzdots i{width:26px;height:7px;border-radius:4px;background:var(--grid);border:1.5px solid var(--ink)}
.wzdots i.on{background:var(--pc)}
.wzdots i.done{background:var(--ok)}
.wzbody .scr{margin:0}
.wzbody .scr>h2:first-child{margin-top:0}
.wzbody .exg{margin:0}
.wznav{position:sticky;bottom:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;padding:10px 0 12px;background:linear-gradient(to top,var(--paper) 72%,transparent)}
.wznav .btn.big{min-width:190px}
.wznav .sp{flex:1}
.wzgo{display:flex;flex-direction:column;align-items:flex-start;gap:12px;margin-top:14px}
.wzwhat{margin-top:14px;padding-top:14px;border-top:2px dashed var(--grid)}
body.inlesson footer{display:none}
body.inlesson main{padding-bottom:8px;min-height:0}
@media (max-width:760px){body.inlesson .top nav{display:none}.wztabs button{justify-content:center;padding:7px 4px}.wztabs button span{display:none}.wztabs .on span{display:inline}.wztabs{grid-template-columns:auto auto auto auto auto}.wztabs .on{grid-column:span 1}.wzhead h1{font-size:1.2rem}.wznav .btn.big{min-width:0;flex:1}}
`;document.head.appendChild(st)}
function lesson(id){const t=TOP[id],i=TOPICS.indexOf(t),pv=TOPICS[i-1],nx=TOPICS[i+1],pc=`style="--pc:var(${PH[t.ph].c})"`,tv=V.filter(v=>v.use.includes(id)),sd=STRAND_OF[id];let s=0,c=0,fl;
  const newStrand=sd&&!P.seen['st-'+sd.id],k=sd?sd.ls.indexOf(id):0;
  const strandHtml=!sd?'':newStrand?`<div class="wzwhat"><h3>New topic: what is ${sd.n.toLowerCase()}?</h3><p>${sd.what}</p><p>${sd.has}</p><div class="w-btn"><button class="btn ghost" id="stsay">Listen</button></div></div>`:`<p class="meta" style="margin:14px 0 0">Part of <b>${sd.n}</b>, lesson ${k+1} of ${sd.ls.length}.</p>`;
  const extras=`${t.trap?`<aside class="callout"><h3>Watch out</h3><p>${t.trap}</p></aside>`:''}${t.bridge?`<aside class="callout br"><h3>US and India</h3><p>${t.bridge}</p></aside>`:''}${tv.length?`<aside class="callout vd"><h3>Speed tricks for this topic</h3><p>${tv.map(v=>`<a href="#trick-${v.id}">${v.t}</a>`).join('<br>')}</p></aside>`:''}`;
  app.innerHTML=`<div class="wz" ${pc}>
  <div class="wzhead"><span class="sym">${t.sym}</span><h1>${t.t}</h1><p class="nlv" id="llv"></p><a class="back" href="#home">All lessons</a></div>
  <nav class="wztabs" aria-label="Lesson steps">${WSTEPS.map((x,j)=>`<button data-step="${j}"><b>${j+1}</b><span>${x}</span></button>`).join('')}</nav>
  <div class="wzdots" id="wzdots" aria-live="polite"></div>
  <div class="wzbody">
  <section class="step" data-p="0"><div class="card scr"><p class="meta">Phase ${t.ph}: ${PH[t.ph].n}, ${t.g}</p><h2>In this lesson</h2><p class="idea">${t.idea}</p>${strandHtml}</div><div class="card scr" id="starter"></div></section>
  <section class="step" data-p="1" hidden><div class="theatre scr"><div class="card"><h2>Watch and listen</h2><div id="film"></div></div><div class="card"><h2>Now play with it</h2><div id="wid"></div></div></div></section>
  <section class="step" data-p="2" hidden><div class="card scr"><h2>Think about it like this</h2>${t.story.map(p=>`<p>${p}</p>`).join('')}</div>
   <div class="card scr"><h2>Worked example</h2><p class="exq">${t.ex[0]}</p><ol class="steps">${t.ex.slice(1).map(x=>`<li>${x}</li>`).join('')}</ol></div>
   ${extras?`<div class="two scr">${extras}</div>`:''}</section>
  <section class="step" data-p="3" hidden><div id="exs"></div></section>
  <section class="step" data-p="4" hidden><div class="card scr" id="tutor"></div><div class="card scr"><h2>Five questions for your stars</h2><div id="quiz"></div></div><div class="card scr wzend"><h2>You finished this lesson. Where to next?</h2><div class="wzgo">${nx?`<a class="btn big" href="#learn-${nx.id}">Next lesson: ${nx.t}</a>`:''}<a class="btn" href="#home">Choose any lesson</a>${pv?`<a class="btn ghost" href="#learn-${pv.id}">Previous lesson: ${pv.t}</a>`:''}<button class="btn ghost" id="wzagain">Do this lesson again</button></div></section>
  </div>
  <div class="wznav"><button class="btn ghost" id="sprev">Back</button><span class="sp"></span><button class="btn big" id="snext"></button></div></div>`;
  const sh=$('#starter');starter(sh,id);
  if(sh.hidden){sh.classList.remove('scr')}else{const oc=sh.onclick;sh.onclick=e=>{oc(e);const fb=$('.q-fb',sh);if(fb&&fb.innerHTML)fb.innerHTML=fb.innerHTML.replace('Now press <b>Play and listen</b> below to see why.','Press <b>Next</b> to watch why.')}}
  const w=W[t.w[0]]($('#wid'),t.w[1]);fl=film($('#film'),narr(t.film,...HOOK[id]),w);
  const th=$('#tutor');tutor(th,id);{const oc=th.onclick;th.onclick=e=>{oc(e);const p=$$('p',th).find(x=>/Practice tab|go on to Practice/.test(x.textContent));if(p)p.innerHTML=p.innerHTML.replace(/You are ready for the Practice tab\.|Read the Understand and Examples tabs, then come back or go on to Practice\./,'Press <b>Next</b> for five questions that earn your stars.')}}
  examplesByType($('#exs'),id);$$('#exs .exg').forEach(x=>x.classList.add('scr','card'));
  const say=$('#stsay');if(say)say.onclick=()=>{if(say.dataset.on){hush();say.dataset.on='';say.textContent='Listen';return}say.dataset.on='1';say.textContent='Stop';speak(sd.say).catch(()=>{}).then(()=>{say.dataset.on='';say.textContent='Listen'})};
  const showLv=()=>{const l=lvl(id);$('#llv').innerHTML=`${lvIcon(l)}${LV[l]}`;$('#llv').className='nlv l'+l};
  const scr=j=>$$('.scr',$(`.step[data-p="${j}"]`,app));
  const go=(ns,nc,scroll)=>{if(s==1&&ns!=1)fl.stop();if(say&&say.dataset.on){hush();say.dataset.on='';say.textContent='Listen'}
    const n=scr(ns).length;s=ns;c=Math.max(0,Math.min(nc,n-1));
    $$('.step',app).forEach(x=>x.hidden=+x.dataset.p!=s);scr(s).forEach((x,j)=>x.hidden=j!=c);
    $$('.wztabs button',app).forEach((b,j)=>{b.className=j==s?'on':j<s?'done':'';if(j==s)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#wzdots').innerHTML=n>1?Array.from({length:n},(_,j)=>`<i class="${j==c?'on':j<c?'done':''}"></i>`).join('')+`<span>Part ${c+1} of ${n}</span>`:'';
    $('#sprev').style.visibility=s==0&&c==0?'hidden':'visible';
    $('#snext').textContent=s==4&&c==n-2?'Finish lesson':c<n-1?'Next':'Next: '+WSTEPS[s+1];$('#snext').style.visibility=s==4&&c==n-1?'hidden':'visible';
    if(scroll)window.scrollTo(0,0)};
  $('.wztabs',app).onclick=e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step,0,false)};
  $('#sprev').onclick=()=>{if(c>0)go(s,c-1,true);else if(s>0)go(s-1,99,true)};
  $('#snext').onclick=()=>{if(c<scr(s).length-1)go(s,c+1,true);else if(s<4)go(s+1,0,true)};$('#wzagain').onclick=()=>go(0,0,true);
  P.seen[id]=1;P.last=id;if(sd)P.seen['st-'+sd.id]=1;saveP();showLv();
  quiz($('#quiz'),G[id],{key:id,calc:t.ph>1,done:()=>{total();showLv()}});go(0,0,false)}
{const _r3=route;route=function(){document.body.classList.toggle('inlesson',entered&&/^#learn-/.test(location.hash));return _r3()}}
