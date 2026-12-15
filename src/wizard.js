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
.wzstick{display:flex;align-items:center;gap:16px;margin-bottom:14px}.wzstick p{margin:0}
.stk{width:104px;height:104px;border-radius:50%;border:3px dashed var(--ink);background:#FFF6D6;display:grid;place-items:center;flex:none;transform:rotate(-6deg)}.stk svg{width:88px;height:78px}
.wzwhat{margin-top:14px;padding-top:14px;border-top:2px dashed var(--grid)}
body.inlesson footer{display:none}
body.inlesson main{padding-bottom:8px;min-height:0}
@media (max-width:760px){body.inlesson .top nav{display:none}.wztabs button{justify-content:center;padding:7px 4px}.wztabs button span{display:none}.wztabs .on span{display:inline}.wztabs{grid-template-columns:auto auto auto auto auto}.wztabs .on{grid-column:span 1}.wzhead h1{font-size:1.2rem}.wznav .btn.big{min-width:0;flex:1}}
`;document.head.appendChild(st)}
let CUR_LESSON=null;
function lesson(id){CUR_LESSON=id;const t=TOP[id],i=TOPICS.indexOf(t),pv=TOPICS[i-1],nx=TOPICS[i+1],pc=`style="--pc:var(${PH[t.ph].c})"`,tv=V.filter(v=>v.use.includes(id)),sd=STRAND_OF[id];let s=0,c=0,fl;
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
  <section class="step" data-p="4" hidden><div class="card scr" id="tutor"></div><div class="card scr"><div class="ptabs" role="tablist" aria-label="Kinds of practice"><button role="tab" id="pt0" data-pt="0" aria-selected="true" aria-controls="pp0" class="on">Concept practice<small id="pts0"></small></button>${typeof MIX!='undefined'&&MIX[id]?`<button role="tab" id="pt1" data-pt="1" aria-selected="false" aria-controls="pp1" tabindex="-1">Mixed concept practice<small id="pts1"></small></button>`:''}</div><div role="tabpanel" id="pp0" aria-labelledby="pt0"><h2>Five questions for your stars</h2><p class="meta">Straight practice of this lesson: ${t.t.split(':')[0]}.</p><div id="quiz"></div></div>${typeof MIX!='undefined'&&MIX[id]?`<div role="tabpanel" id="pp1" aria-labelledby="pt1" hidden><h2>Word problems that mix ${t.t.split(':')[0]} with earlier lessons</h2><p>These are written the way SAT and ACT questions are: a short real-life situation, two or three ideas to combine, and usually four answer choices. A few have no choices, and you type your own answer, as on the SAT.</p><ol class="mx-how"><li>The small line above each problem names the ideas it combines. Ask: <b>how do they connect?</b></li><li>Solve it in steps. The answer to one step feeds the next.</li><li>Check that your answer makes sense in the story.</li></ol><div id="mixq"></div></div>`:''}</div><div class="card scr wzend"><div class="wzstick" id="wzstick"></div><h2>You finished this lesson. Where to next?</h2><div class="wzgo">${nx?`<a class="btn big" href="#learn-${nx.id}">Next lesson: ${nx.t}</a>`:''}<a class="btn" href="#home">Choose any lesson</a>${pv?`<a class="btn ghost" href="#learn-${pv.id}">Previous lesson: ${pv.t}</a>`:''}<button class="btn ghost" id="wzagain">Do this lesson again</button></div></section>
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
    const n=scr(ns).length;const was=s;s=ns;c=Math.max(0,Math.min(nc,n-1));
    $$('.step',app).forEach(x=>x.hidden=+x.dataset.p!=s);scr(s).forEach((x,j)=>x.hidden=j!=c);
    $$('.wztabs button',app).forEach((b,j)=>{b.className=j==s?'on':j<s?'done':'';if(j==s)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#wzdots').innerHTML=n>1?Array.from({length:n},(_,j)=>`<i class="${j==c?'on':j<c?'done':''}"></i>`).join('')+`<span>Part ${c+1} of ${n}</span>`:'';
    $('#sprev').style.visibility=s==0&&c==0?'hidden':'visible';
    $('#snext').textContent=s==4&&c==n-2?'Finish lesson':c<n-1?'Next':'Next: '+WSTEPS[s+1];$('#snext').style.visibility=s==4&&c==n-1?'hidden':'visible';
    if(s==4&&c==n-1){if(!P.seen['sk-'+id]){P.seen['sk-'+id]=1;saveP();if(typeof fxPlay=='function')fxPlay('cheer')}const k=Object.keys(P.seen).filter(x=>x.startsWith('sk-')).length;$('#wzstick').innerHTML=`<div class="stk">${profSvg('proud')}</div><p><b>New sticker for your collection.</b> You have ${k} of ${TOPICS.length} Professor Pi stickers.</p>`}
    if(s==1&&was!=1&&fl.home)setTimeout(()=>fl.home(),30);
    if(scroll)window.scrollTo(0,0)};
  $('.wztabs',app).onclick=e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step,0,false)};
  $('#sprev').onclick=()=>{if(c>0)go(s,c-1,true);else if(s>0)go(s-1,99,true)};
  $('#snext').onclick=()=>{if(c<scr(s).length-1)go(s,c+1,true);else if(s<4)go(s+1,0,true)};$('#wzagain').onclick=()=>go(0,0,true);
  P.seen[id]=1;P.last=id;if(sd)P.seen['st-'+sd.id]=1;saveP();showLv();
  const ptStars=()=>{[id,'mx-'+id].forEach((k,j)=>{const e=$('#pts'+j);if(e)e.textContent=P.stars[k]!=null?'★ '+P.stars[k]+' of 5':''})};ptStars();
  const ptGo=k=>{[0,1].forEach(j=>{const b=$('#pt'+j),p=$('#pp'+j);if(!b)return;b.classList.toggle('on',j==k);b.setAttribute('aria-selected',j==k);b.tabIndex=j==k?0:-1;p.hidden=j!=k})};
  $('.ptabs',app).onclick=e=>{const b=e.target.closest('[data-pt]');if(b)ptGo(+b.dataset.pt)};
  $('.ptabs',app).onkeydown=e=>{if((e.key=='ArrowRight'||e.key=='ArrowLeft')&&$('#pt1')){const k=$('#pt0').classList.contains('on')?1:0;ptGo(k);$('#pt'+k).focus()}};
  quiz($('#quiz'),G[id],{key:id,calc:t.ph>1,done:()=>{total();showLv();ptStars()}});if($('#mixq'))quiz($('#mixq'),mixGen(id),{key:'mx-'+id,calc:t.ph>1,done:()=>{total();ptStars()}});go(0,0,false)}
{const _r3=route;route=function(){const on=entered&&/^#learn-/.test(location.hash);if(!on)CUR_LESSON=null;document.body.classList.toggle('inlesson',on);return _r3()}}
/* ---------- Professor Pi teaches: he writes in chalk, walks to what he is talking about and points, asks, and cheers ---------- */
if(typeof document!='undefined'){const st=document.createElement('style');st.textContent=`
.board div{position:relative}
.board .now{background:none}
.board .now>span{background:rgba(255,226,122,.13);border-radius:8px;box-shadow:inset 0 -3px 0 rgba(255,226,122,.55);padding:0 6px;margin-left:-6px;display:inline-block}
.board .chalk{clip-path:inset(0 100% 0 0)}
@keyframes chalkw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.prof{position:absolute;left:0;top:0;width:112px;height:99px;pointer-events:none;z-index:6;transition:left .8s cubic-bezier(.5,1.4,.5,1),top .8s cubic-bezier(.5,1.4,.5,1)}
.prof.still{transition:none}
.prof svg{display:block;width:112px;height:99px;transition:transform .3s}
.prof.flip svg{transform:scaleX(-1)}
.prof .p-arm{transform-origin:100px 66px;animation:pfw 1.1s ease-in-out infinite;transform:rotate(var(--a,0deg))}
.prof .p-body{animation:pfb 1.1s ease-in-out infinite}
.p-lid{animation:pfk 4s infinite}
.p-o,.p-th{display:none}
.m-wow .p-sm,.m-think .p-sm{display:none}.m-wow .p-o{display:block}.m-think .p-th{display:block}
.m-wow .p-brow,.m-think .p-brow{transform:translateY(-3px)}
.prof.cheer{animation:pfj .5s ease-in-out 3}
.prof.nope{animation:pfs .35s ease-in-out 2}
@keyframes pfw{0%,100%{transform:rotate(var(--a,0deg))}50%{transform:rotate(calc(var(--a,0deg) - 6deg))}}
@keyframes pfb{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes pfk{0%,92%,100%{opacity:0}95%{opacity:1}}
@keyframes pfj{0%,100%{margin-top:0}50%{margin-top:-20px}}
@keyframes pfs{0%,100%{margin-left:0}25%{margin-left:-6px}75%{margin-left:6px}}
.pstar{position:absolute;width:16px;height:16px;pointer-events:none;z-index:7;animation:pfx .9s ease-out forwards}
@keyframes pfx{0%{transform:translate(0,0) scale(.2);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.2) rotate(140deg);opacity:0}}
.ptpop{animation:ptpop .55s ease-in-out 2;transform-box:fill-box;transform-origin:center}
@keyframes ptpop{0%,100%{transform:scale(1)}50%{transform:scale(1.13)}}
.w-stage.ptask{outline:3px dashed #E23A60;outline-offset:3px;border-radius:12px;cursor:pointer}
.f-look{margin:8px 0 0;font-weight:700;font-size:.95rem;color:var(--mute);min-height:1.2em}
.bubble p span{border-radius:5px;transition:background .25s}.bubble p span.cur{background:rgba(255,200,58,.5);box-shadow:0 0 0 2px rgba(255,200,58,.5)}
.pttap{position:absolute;left:50%;top:6px;transform:translateX(-50%);background:#E23A60;color:#fff;font-weight:800;font-size:.9rem;padding:4px 12px;border-radius:999px;border:2px solid var(--ink);pointer-events:none;z-index:5;white-space:nowrap;animation:pfb .8s ease-in-out infinite}
.f-gate{margin:10px 0 0;padding:12px 14px;border:2.5px solid var(--ink);border-radius:14px;background:#FFF6D6;font-weight:700}
.f-gate p{margin:0 0 8px;max-width:none}.f-gate .q-ch{margin:0}
.f-stars{font-weight:800;color:#B26B00;margin-left:6px}
.f-fin .f-fa{margin:10px 0 0;padding:10px 12px;background:#fff;border:2px solid var(--ink);border-radius:10px;font-weight:600}
.f-fin .f-fa.ok{border-color:var(--ok);box-shadow:inset 5px 0 0 var(--ok)}
.f-fin .f-ft{margin:8px 0 0;font-weight:600;font-size:.92rem;color:var(--mute)}
.f-fin button.no{text-decoration:line-through;opacity:.55}
.f-fin button.ok,.f-fin button.ok:disabled{background:var(--ok);color:#fff;opacity:1}
@media (prefers-reduced-motion:reduce){.prof,.prof svg{transition:none}.prof .p-arm,.prof .p-body,.p-lid,.prof.cheer,.prof.nope,.pstar,.ptpop}
@media (prefers-reduced-motion:reduce){.board .chalk{clip-path:none}}
`;document.head.appendChild(st)}
function profSvg(mood){return `<svg class="${mood?'m-'+mood:''}" viewBox="0 0 175 155" aria-hidden="true"><ellipse cx="62" cy="150" rx="44" ry="4" fill="#1A2456" opacity=".14"/><g class="p-body">
<path d="M22 80q-14 6-12 22" fill="none" stroke="#1A2456" stroke-width="11" stroke-linecap="round"/><path d="M22 80q-14 6-12 22" fill="none" stroke="#FFC83A" stroke-width="6.5" stroke-linecap="round"/><circle cx="10" cy="104" r="8" fill="#fff" stroke="#1A2456" stroke-width="2.5"/>
<path d="M30 72h17v60q0 6-8.5 6t-8.5-6z" fill="#FFC83A" stroke="#1A2456" stroke-width="3" stroke-linejoin="round"/><path d="M76 72h17v46q0 9 9 10v10q-26 2-26-22z" fill="#FFC83A" stroke="#1A2456" stroke-width="3" stroke-linejoin="round"/>
<path d="M24 136h22q6 0 6 6v3H20v-3q0-6 4-6z" fill="#7A4A21" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><path d="M82 136h20q7 0 7 6v3H78v-3q0-6 4-6z" fill="#7A4A21" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M14 34q-10-2-9 8q-7 6 1 12q-3 9 8 9z" fill="#F3F1EA" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><path d="M110 34q10-2 9 8q7 6-1 12q3 9-8 9z" fill="#F3F1EA" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="8" y="26" width="108" height="50" rx="24" fill="#FFC83A" stroke="#1A2456" stroke-width="3"/>
<path d="M34 28q2-12 12-8q4-9 13-3q8-7 14 2q10-5 13 6q7 0 6 6q-30-7-62-1q-1-2 4-2z" fill="#F3F1EA" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/>
<ellipse cx="24" cy="60" rx="7" ry="4.5" fill="#F5A0B4" opacity=".8"/><ellipse cx="100" cy="60" rx="7" ry="4.5" fill="#F5A0B4" opacity=".8"/>
<ellipse cx="46" cy="50" rx="9" ry="10" fill="#fff" stroke="#1A2456" stroke-width="2"/><ellipse cx="78" cy="50" rx="9" ry="10" fill="#fff" stroke="#1A2456" stroke-width="2"/>
<circle cx="49" cy="51" r="5" fill="#1A2456"/><circle cx="81" cy="51" r="5" fill="#1A2456"/><circle cx="51" cy="49" r="1.8" fill="#fff"/><circle cx="83" cy="49" r="1.8" fill="#fff"/>
<g class="p-lid"><ellipse cx="46" cy="50" rx="9" ry="10" fill="#FFC83A" stroke="#1A2456" stroke-width="2"/><ellipse cx="78" cy="50" rx="9" ry="10" fill="#FFC83A" stroke="#1A2456" stroke-width="2"/><path d="M39 52q7 4 14 0M71 52q7 4 14 0" fill="none" stroke="#1A2456" stroke-width="2" stroke-linecap="round"/></g>
<circle cx="46" cy="50" r="13" fill="none" stroke="#1A2456" stroke-width="2.5"/><circle cx="78" cy="50" r="13" fill="none" stroke="#1A2456" stroke-width="2.5"/><path d="M59 49q3-3 6 0M33 48l-9-3M91 48l9-3" fill="none" stroke="#1A2456" stroke-width="2.5" stroke-linecap="round"/>
<g class="p-brow" style="transition:transform .2s"><path d="M35 36q10-7 20-1" fill="none" stroke="#F3F1EA" stroke-width="6" stroke-linecap="round"/><path d="M69 35q10-6 20 1" fill="none" stroke="#F3F1EA" stroke-width="6" stroke-linecap="round"/><path d="M35 36q10-7 20-1M69 35q10-6 20 1" fill="none" stroke="#1A2456" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>
<g class="p-sm"><path d="M51 64q11 10 22 0z" fill="#7A1F33" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><path d="M56 68q6 4 12 0q-6-3-12 0z" fill="#F0708C"/></g>
<ellipse class="p-o" cx="62" cy="67" rx="5" ry="6" fill="#7A1F33" stroke="#1A2456" stroke-width="2.5"/><path class="p-th" d="M54 68q8-4 15 1" fill="none" stroke="#1A2456" stroke-width="3" stroke-linecap="round"/>
<path d="M62 80l-15-8v16zM62 80l15-8v16z" fill="#E23A60" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><circle cx="62" cy="80" r="4.5" fill="#B4233F" stroke="#1A2456" stroke-width="2"/></g>
<g class="p-arm"><path d="M100 66q20-2 40-2" fill="none" stroke="#1A2456" stroke-width="12" stroke-linecap="round"/><path d="M100 66q20-2 40-2" fill="none" stroke="#FFC83A" stroke-width="7.5" stroke-linecap="round"/><rect x="136" y="57" width="7" height="15" rx="2.5" fill="#fff" stroke="#1A2456" stroke-width="2"/>
<path d="M143 56q10-2 13 3h13q4 0 4 3.5t-4 3.5h-9q3 1 3 4t-4 3q2 1 1 3.5t-5 2.5h-7q-6 0-6-6z" fill="#fff" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><path d="M148 54q1-6 5-6t3 6" fill="#fff" stroke="#1A2456" stroke-width="2.5" stroke-linejoin="round"/><path d="M156 66h4M155 73h4" fill="none" stroke="#1A2456" stroke-width="1.5" stroke-linecap="round"/></g></svg>`}
/* little sounds, made in the browser (no files) */
let FXC=null;if(VO.fx==null)VO.fx=true;
function fxPlay(k){if(!VO.fx||typeof AudioContext=='undefined'&&typeof webkitAudioContext=='undefined')return;try{FXC=FXC||new (window.AudioContext||window.webkitAudioContext)();if(FXC.state=='suspended')FXC.resume();const c=FXC,t=c.currentTime,g=c.createGain();g.connect(c.destination);
  const tone=(f,at,d,v,type)=>{const o=c.createOscillator(),e=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t+at);e.gain.setValueAtTime(0,t+at);e.gain.linearRampToValueAtTime(v,t+at+.015);e.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(e);e.connect(g);o.start(t+at);o.stop(t+at+d+.02)};
  if(k=='pop'){tone(880,0,.12,.12);tone(1320,.06,.14,.1)}
  else if(k=='cheer'){[523,659,784,1047].forEach((f,j)=>tone(f,j*.09,.22,.13,'triangle'))}
  else if(k=='nope'){tone(300,0,.16,.1,'triangle');tone(240,.14,.2,.1,'triangle')}
  else if(k=='ask'){tone(660,0,.12,.1);tone(880,.12,.18,.1)}
  else if(k=='chalk'){const n=c.sampleRate*.7,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let j=0;j<n;j++){const p=j/n;d[j]=(Math.random()*2-1)*(Math.sin(p*50)>.1?1:.15)*(1-p)}const s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain();f.type='bandpass';f.frequency.value=3200;f.Q.value=.8;e.gain.value=.05;s.buffer=b;s.connect(f);f.connect(e);e.connect(g);s.start(t)}}catch(_){}}
function ptLeaves(stage){const sv=$('svg',stage);return $$('*',sv||stage).filter(e=>!e.children.length&&!/^(defs|style|title|desc|stop)$/i.test(e.tagName)&&!e.closest('defs,clipPath'))}
const PT_HUE={yellow:[36,62],orange:[14,36],green:[120,178],blue:[200,238],purple:[250,292],pink:[325,360],red:[325,375],grey:[-1,-1],gray:[-1,-1]};
function ptHsl(c){const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c||'');if(!m||m[4]==='0')return null;const r=m[1]/255,g=m[2]/255,b=m[3]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d)return[0,0,l];
  const sat=d/(1-Math.abs(2*l-1)||1);let h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;return[h,sat,l]}
function ptIs(c,word){const q=ptHsl(c);if(!q)return false;const[h,sat,l]=q;if(word=='grey'||word=='gray')return sat<.12&&l>.45&&l<.9;if(sat<.28||l<.3||l>.93)return false;const[a,b]=PT_HUE[word];return(h>=a&&h<=b)||(h+360>=a&&h+360<=b)}
function ptByColour(stage,text){const m=/\b(yellow|orange|green|blue|purple|pink|red|grey|gray)\b/i.exec(text||'');if(!m)return[];const w=m[1].toLowerCase(),ls=ptLeaves(stage).filter(e=>!/^text$|^tspan$/i.test(e.tagName));
  let hit=ls.filter(e=>ptIs(getComputedStyle(e).fill,w));if(!hit.length)hit=ls.filter(e=>ptIs(getComputedStyle(e).stroke,w));return hit}
function ptBox(els){let l=1e9,t=1e9,r=-1e9,b=-1e9;els.forEach(e=>{const q=e.getBoundingClientRect();if(!q.width&&!q.height)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});return r<l?null:{left:l,top:t,right:r,bottom:b,width:r-l,height:b-t}}
/* "What do you think?" questions asked inside a clip, just before the step that answers them: [step or 'K' (the clever-part step), question, [right answer, wrong answer]] */
const PRED={count:['K','8 red counters sit in a ten-frame. How many spaces are still empty?',['2','5']],place:['K','2,000 + 400 + 30 + 5 makes which number?',['2,435','2,345']],compare:[1,'On a number line, smaller numbers sit on which side?',['The left','The right']],
add:['K','8 hundreds, 3 tens and 4 ones. Which number is that?',['834','438']],sub:['K','The hundreds seat had 5 and lent 1. How many are left?',['4','6']],tables:['K','4 rows of 3 make 12. What do 3 rows of 4 make?',['12 too','7']],
ops:['K','The small corner piece is 3 by 4. How many little squares is it?',['12','7']],div:['K','3 tens and 9 ones each. Which number is that?',['39','93']],bodmas:['K','(8 + 2) × 5, brackets first. What do we get?',['50','18']],
time:[2,'The long hand has moved 15 minutes. What part of the whole circle is that?',['A quarter','A half']],money:[1,'To pay 137 with the fewest notes, which note comes first?',['The 100 note','The 10 note']],primes:['K','Is 9 a prime number?',['No, it is 3 × 3','Yes']],
hcf:['K','Which is the biggest number that divides both 12 and 18?',['6','3']],frac:['K','Is 2 out of 4 the same amount as 1 half?',['Yes','No']],mixed:[2,'7 slices, and every 3 slices fill a circle. How many full circles?',['2','3']],
fracmul:['K','2 columns and 4 rows. How many pieces is that?',['8','6']],dec:['K','Half of the 100 squares are shaded. How many squares is that?',['50','5']],decops:[3,'4 columns cross 3 rows. How many small squares overlap?',['12','7']],
pct:['K','25 for every hundred, and there are two hundreds. How many altogether?',['50','25']],geo:['K','How many degrees are in one full turn?',['360','100']],shapes:[3,'A square has 4 fold lines and a triangle has 3. How many for a hexagon?',['6','4']],
units:['K','Which is longer?',['1 mile','1 kilometre']],graphs:[3,'One bar shows 9 votes and another shows 2. What is the difference?',['7','11']]};
function film(host,scenes,wapi){
  let i=0,playing=false,tm,tok=0,ptk=0,ready=false,gateRes=null,stars=0,taps=0,lastTap=-9,pendingTap=-1,target=null;const seenP={},seenT={},lid=CUR_LESSON;
  const fid='f'+(++uid),sndTxt=()=>soundOn?'Voice: on':'Voice: off',fxTxt=()=>VO.fx?'Sounds: on':'Sounds: off';
  let pr=lid&&PRED[lid]?PRED[lid]:null;if(pr){const at=pr[0]=='K'?scenes.findIndex(s=>/^Here comes the clever part/.test(s[1])):pr[0];pr=at>0&&at<scenes.length?{at,q:pr[1],a:pr[2]}:null}
  host.innerHTML=`<div class="board" aria-live="polite"></div><div class="bubble">${PI_SVG}<p></p></div><p class="f-look" aria-live="polite"></p><div class="f-gate" hidden aria-live="polite"></div><div class="f-gate f-fin" hidden aria-live="polite"></div><div class="f-bar"><i></i></div><div class="f-ctl"><button class="btn" data-f="play">Play and listen</button><button class="btn ghost" data-f="prev">Back</button><button class="btn ghost" data-f="next">Next step</button><button class="btn ghost" data-f="snd" aria-pressed="${soundOn}">${sndTxt()}</button><button class="btn ghost" data-f="fx" aria-pressed="${VO.fx}">${fxTxt()}</button><span class="f-n"></span><span class="f-stars" hidden></span></div>${VO.l!='en'&&AUDL[VO.l]?`<p class="f-lang">${scenes.every(s=>AUDL[VO.l].c[fnv(s[1])])?`The teacher speaks ${LNAME[VO.l]} in this clip. The words on screen stay in English.`:`This clip is not recorded in ${LNAME[VO.l]} yet, so the teacher speaks English here.`}</p>`:''}<div class="f-set"><label for="${fid}r">Teacher's speed<select id="${fid}r" data-set="r">${[[.7,'Very slow'],[.8,'Slow'],[.9,'Gentle'],[1,'Normal'],[1.15,'Fast']].map(x=>`<option value="${x[0]}" ${x[0]==VO.r?'selected':''}>${x[1]}</option>`).join('')}</select></label></div>`;
  const bd=$('.board',host),say=$('.bubble p',host),bar=$('.f-bar i',host),pb=$('[data-f=play]',host),fn=$('.f-n',host),look=$('.f-look',host),gate=$('.f-gate',host),fine=$('.f-fin',host),sc=$('.f-stars',host),last=scenes.length-1;
  const fin=lid&&typeof FINALE!='undefined'&&FINALE[lid]?FINALE[lid]:null;let finDone=false,finStar=false;
  const box=()=>host.closest('.theatre')||host.closest('section')||app,stageOf=()=>$$('.w-stage',box()).find(x=>!host.contains(x));
  let prof=null;const PW=112,PH=99,HY=42;
  const profEl=()=>{const b=box();if(prof&&prof.isConnected&&prof.parentElement==b)return prof;if(prof)prof.remove();b.style.position='relative';prof=document.createElement('div');prof.className='prof still flip';prof.innerHTML=profSvg();b.appendChild(prof);return prof};
  const mood=m=>{const s=$('svg',profEl());s.setAttribute('class',m?'m-'+m:'')};
  const jump=c=>{const p=profEl();p.classList.remove('cheer','nope');void p.offsetWidth;p.classList.add(c)};
  const place=(x,y,flip,still)=>{const p=profEl(),B=box().getBoundingClientRect();x=Math.max(0,Math.min(B.width-PW,x));y=Math.max(0,Math.min(B.height-PH,y));p.classList.toggle('still',!!still);p.classList.toggle('flip',flip);p.style.left=Math.round(x)+'px';p.style.top=Math.round(y)+'px'};
  const sparkle=(cx,cy)=>{const b=box(),B=b.getBoundingClientRect();for(let j=0;j<7;j++){const s=document.createElement('div');s.className='pstar';const a=j/7*6.283;s.style.left=(cx-B.left-8)+'px';s.style.top=(cy-B.top-8)+'px';s.style.setProperty('--dx',Math.round(Math.cos(a)*34)+'px');s.style.setProperty('--dy',Math.round(Math.sin(a)*34)+'px');s.innerHTML=`<svg viewBox="0 0 16 16" width="16" height="16"><path d="M8 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="${j%2?'#FFC83A':'#E23A60'}"/></svg>`;b.appendChild(s);setTimeout(()=>s.remove(),950)}};
  const rest=still=>{aim(0);const B=box().getBoundingClientRect(),r=bd.getBoundingClientRect();place(r.right-B.left-PW-4,r.bottom-B.top-PH-2,true,still)};
  const toLine=(still)=>{const sp=$('.now>span',bd);if(!sp){rest(still);return}const B=box().getBoundingClientRect(),r=sp.getBoundingClientRect(),br=bd.getBoundingClientRect();let x=r.right-B.left+2;x=Math.min(x,br.right-B.left-PW-2);aim(0);place(x,r.top+r.height/2-B.top-HY,true,still);
    if(!still){const my=ptk;setTimeout(()=>{if(my==ptk&&host.isConnected){const q=profEl().getBoundingClientRect();sparkle(q.left+2,q.top+HY)}},820)}};
  const SCL=112/175,aim=a=>profEl().style.setProperty('--a',a+'deg');
  const tipOff=(flip,ang)=>{const a=ang*Math.PI/180,x=100+73*Math.cos(a)+4*Math.sin(a),y=66+73*Math.sin(a)-4*Math.cos(a);return[(flip?175-x:x)*SCL,y*SCL]};
  const ov=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
  const toRect=(r,skip)=>{const B=box().getBoundingClientRect(),st=stageOf(),S=st?st.getBoundingClientRect():B,cy=r.top+r.height/2,dx=Math.min(r.width*.25,12);
    const obs=st?ptLeaves(st).filter(e=>!(skip||[]).includes(e)).map(e=>e.getBoundingClientRect()).filter(q=>q.width*q.height>9&&q.width*q.height<S.width*S.height*.5):[];
    let best=null;[false,true].forEach(flip=>[0,-42,38].forEach(ang=>{const px=flip?(ang?r.right-dx:r.right):(ang?r.left+dx:r.left),py=ang<0?r.bottom:ang>0?r.top:cy,o=tipOff(flip,ang),P={left:px-o[0],top:py-o[1]};P.right=P.left+PW;P.bottom=P.top+PH;
      const out=PW*PH-ov(P,B);let sc=out*20+ov(P,r)*3+(ang?300:0)+(flip?1:0);obs.forEach(q=>sc+=ov(P,q));if(!best||sc<best.sc)best={sc,flip,ang,P,px,py}}));
    aim(best.ang);place(best.P.left-B.left,best.P.top-B.top,best.flip);
    const my=ptk;setTimeout(()=>{if(my==ptk&&host.isConnected){sparkle(best.px,best.py);fxPlay('pop')}},820)};
  let writing=false;
  const write=(dur,my)=>{const sp=$('.now>span',bd);if(!sp||matchMedia('(prefers-reduced-motion:reduce)').matches){if(sp)sp.classList.remove('chalk');toLine();return}
    writing=true;const B0=box().getBoundingClientRect(),r0=sp.getBoundingClientRect();place(r0.left-B0.left+2,r0.top+r0.height/2-B0.top-HY,true);
    setTimeout(()=>{if(my!=ptk||!host.isConnected){writing=false;return}const t0=performance.now();let lastS=-1e9;
      const f=now=>{if(my!=ptk||!host.isConnected||!sp.isConnected){writing=false;return}if(!writing){sp.style.clipPath='';sp.classList.remove('chalk');return}const p=Math.min(1,(now-t0)/dur),B=box().getBoundingClientRect(),r=sp.getBoundingClientRect(),br=bd.getBoundingClientRect();
        sp.style.clipPath=`inset(0 ${((1-p)*100).toFixed(2)}% 0 0)`;let x=r.left+r.width*p-B.left+2;x=Math.min(x,br.right-B.left-PW-2);aim(Math.sin(now/85)*6);place(x,r.top+r.height/2-B.top-HY+Math.sin(now/60)*2.5,true,true);
        if(now-lastS>640&&p<.96){lastS=now;fxPlay('chalk')}
        if(p<1)requestAnimationFrame(f);else{writing=false;sp.style.clipPath='';sp.classList.remove('chalk');aim(0);const q=profEl().getBoundingClientRect();sparkle(q.left+2,q.top+HY)}};
      requestAnimationFrame(f)},420)};
  const tell=t=>{look.textContent=t||''};
  const showStars=()=>{sc.hidden=!stars;sc.textContent='★ '+stars;if(lid&&stars>(P.seen['ts-'+lid]||0)){P.seen['ts-'+lid]=stars;saveP()}};
  const show=k=>{i=Math.max(0,Math.min(last,k));const my=++ptk;let from=0;for(let j=0;j<=i;j++)if(scenes[j][0][0]=='~')from=j;
    const ls=scenes.slice(from,i+1).map(s=>s[0].replace('~','')).filter(x=>x),fresh=!!scenes[i][0].replace('~','');
    bd.innerHTML=ls.map((x,j)=>`<div class="${j==ls.length-1?'now':''}"><span class="${j==ls.length-1&&fresh&&ready?'chalk':''}">${x}</span></div>`).join('');
    const sents=scenes[i][1].split(/(?<=[.!?])\s+/).filter(x=>x);say.innerHTML=sents.map(x=>`<span>${x.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ');bar.style.width=(i+1)/scenes.length*100+'%';fn.textContent=`Step ${i+1} of ${scenes.length}`;target=null;pendingTap=-1;
    $('[data-f=next]',host).disabled=i>=last;$('[data-f=prev]',host).disabled=i<=0;tell(i>=last&&ready?(fin?(finDone?FIN_AFTER:''):'That is the end of this clip. Play with the picture, then press the green Next button below.'):'');if(i<last)finHide();
    const stage=stageOf(),hasSet=scenes[i][2]&&wapi,before=hasSet&&stage&&ready?ptLeaves(stage).map(e=>e.outerHTML):null;
    if(hasSet)wapi.set(scenes[i][2]);
    if(!ready){rest(true);return}
    mood(/\?\s*$/.test(scenes[i][1])?'think':/surpris|amazing|magic|secret|clever part/i.test(scenes[i][1])?'wow':'');
    setTimeout(()=>{if(my!=ptk||!host.isConnected)return;const st=stageOf(),S=st&&st.getBoundingClientRect(),small=b=>b&&b.width*b.height<=S.width*S.height*.8;
      let chg=null;if(st&&before){const after=ptLeaves(st),bag={};before.forEach(x=>bag[x]=(bag[x]||0)+1);let els=after.filter(e=>{const x=e.outerHTML;if(bag[x]>0){bag[x]--;return false}return true});if(els.length>8&&els.length>after.length*.7)els=[];
        const bx=els.length?ptBox(els):null;chg=small(bx)?{els,rel:{l:bx.left-S.left,t:bx.top-S.top,r:bx.right-S.left,b:bx.bottom-S.top}}:{els:[],whole:true}}
      const h=fnv(scenes[i][1]),cl=soundOn&&typeof clipLang=='function'&&clipLang(h),rec=cl&&AUDL[cl]&&AUDL[cl].c[h],D=rec?rec[2]*1000/(VO.r||1):1200+scenes[i][1].length*42,total=sents.reduce((a,x)=>a+x.length,0)||1;
      let t=0,cur=null;const plan=[];sents.forEach((sx,j)=>{const at=D*t/total;t+=sx.length+1;let tg=null;
        if(st){const c=ptByColour(st,sx);if(c.length&&small(ptBox(c)))tg={els:c,sx}}
        if(!tg)tg=fresh&&chg?(j<Math.max(1,Math.floor(sents.length/2))?'line':chg):chg||'line';plan.push({at,j,tg})});
      if(fresh&&chg&&sents.length==1)plan.push({at:D*.5,j:0,tg:chg});
      let wEnd=0;if(fresh){const firstPic=plan.find(p=>p.tg!='line'),want=(firstPic&&firstPic.at>1500?firstPic.at:D*(firstPic?.45:.7))-520,wd=Math.max(1100,Math.min(6000,want));wEnd=wd+560;write(wd,my)}
      const goT=tg=>{if(tg=='line'){if(!writing)toLine();return}writing=false;{const sp=$('.now>span',bd);if(sp){sp.style.clipPath='';sp.classList.remove('chalk')}}const s2=stageOf();if(!s2)return;const R=s2.getBoundingClientRect();
        if(tg.whole){toRect({left:R.left,right:R.right,top:R.top,bottom:R.bottom,width:R.width,height:R.height},[]);return}
        let live=tg.els.filter(e=>e.isConnected);if(!live.length&&tg.sx)live=ptByColour(s2,tg.sx);live.forEach(e=>{e.classList.remove('ptpop');void e.getBoundingClientRect();e.classList.add('ptpop')});let nb=live.length?ptBox(live):null;if(!nb&&tg.rel)nb={left:R.left+tg.rel.l,top:R.top+tg.rel.t,right:R.left+tg.rel.r,bottom:R.top+tg.rel.b,width:tg.rel.r-tg.rel.l,height:tg.rel.b-tg.rel.t};if(!nb)return;toRect(nb,live);
        target={l:nb.left-R.left,t:nb.top-R.top,r:nb.right-R.left,b:nb.bottom-R.top};if(lid&&taps<2&&i-lastTap>=2&&i>=1&&i<last&&!seenT[i])pendingTap=i};
      plan.forEach(p=>setTimeout(()=>{if(my!=ptk||!host.isConnected)return;$$('span',say).forEach((x,j)=>x.classList.toggle('cur',j==p.j));const key=p.tg=='line'?'line':p.tg.whole?'whole':p.tg.els;if(key===cur||(Array.isArray(key)&&Array.isArray(cur)&&key.length==cur.length&&key.every((e,q)=>e==cur[q])))return;cur=key;goT(p.tg)},p.tg!='line'?Math.max(p.at,wEnd):p.at));
      setTimeout(()=>{if(my==ptk&&host.isConnected)$$('span',say).forEach(x=>x.classList.remove('cur'))},D+300)},100)};
  /* the closing question: asked when the last step has been spoken, checked, and always answered */
  const FIN_AFTER='That is the end of this clip. Play with the picture, then press the green Next button below.';
  const finHide=()=>{fine.hidden=true;fine.innerHTML=''};
  const finOpen=quiet=>{if(!fin||i<last||!fine.hidden||!host.isConnected)return;finDone=false;const n=fin[1].length,ord=fin[1].map((_,j)=>j);for(let j=n-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[ord[j],ord[k]]=[ord[k],ord[j]]}
    fine.innerHTML=`<p><b>Your turn!</b> ${fin[0]}</p><div class="q-ch">${ord.map(j=>`<button class="btn ghost" data-e="${j}">${fin[1][j]}</button>`).join('')}<button class="btn ghost" data-e="show">Show me the answer</button></div><p class="f-ft">You can try it on the picture first. Then choose your answer and I will check it.</p><p class="f-fa" hidden></p>`;
    fine.hidden=false;tell('');if(!quiet)fxPlay('ask');mood('think');rest();if(fine.scrollIntoView)fine.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
  const finShow=(head,ok)=>{finDone=true;$$('button',fine).forEach(b=>{b.disabled=true;if(b.dataset.e=='0'){b.classList.remove('ghost');b.classList.add('ok')}});$('.f-ft',fine).hidden=true;
    const fa=$('.f-fa',fine);fa.hidden=false;fa.classList.toggle('ok',!!ok);fa.innerHTML=`<b>${head}</b> ${fin[2]}${fin[3]&&wapi?' <b>Look at the picture: it shows this now.</b>':''}`;if(fin[3]&&wapi)wapi.set(fin[3]);mood('');tell(FIN_AFTER);if(fa.scrollIntoView)fa.scrollIntoView({block:'nearest'})};
  fine.addEventListener('click',e=>{const k=e.target.dataset.e;if(k==null||e.target.disabled||finDone)return;
    if(k=='show'){finShow('The answer: '+fin[1][0]+'.',false);return}
    if(k=='0'){if(!finStar){finStar=true;stars++;showStars()}fxPlay('cheer');jump('cheer');finShow('Yes, that is right!',true);return}
    fxPlay('nope');jump('nope');e.target.disabled=true;e.target.classList.add('no');const left=$$('button[data-e]',fine).filter(b=>!b.disabled&&b.dataset.e!='show').length;
    if(left<=1){finShow('Not this time. The answer: '+fin[1][0]+'.',false);return}
    const ft=$('.f-ft',fine);ft.innerHTML='<b>Not quite.</b> Look at the picture again and try once more.'});
  const label=()=>{pb.textContent=playing?'Pause':i>=last?'Play again':'Play and listen'};
  const closeGate=v=>{gate.hidden=true;gate.innerHTML='';const st=stageOf();if(st){st.classList.remove('ptask');st.onclickcapture=null}if(gateRes){const g=gateRes;gateRes=null;g(v)}};
  const stop=()=>{playing=false;tok++;clearTimeout(tm);hush();closeGate('cancel');label()};
  const openGate=html=>new Promise(res=>{gateRes=res;gate.innerHTML=html;gate.hidden=false;fxPlay('ask');mood('think')});
  const tapGame=async()=>{const k=i,tg=target,st=stageOf();seenT[k]=1;pendingTap=-1;if(!tg||!st)return;taps++;lastTap=k;rest();tell('');st.classList.add('ptask');st.style.position='relative';const hint=document.createElement('div');hint.className='pttap';hint.textContent='Tap the picture here';st.appendChild(hint);let tries=0,over=false;
    const h=e=>{if(over)return;e.stopPropagation();e.preventDefault();const R=st.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top,hit=x>=tg.l-18&&x<=tg.r+18&&y>=tg.t-18&&y<=tg.b+18;
      if(hit){over=true;stars++;showStars();fxPlay('cheer');mood('');jump('cheer');sparkle(e.clientX,e.clientY);$('p',gate).innerHTML='<b>Yes! Well spotted.</b> You earned a star.';setTimeout(()=>closeGate('ok'),1300)}
      else if(++tries>=2){over=true;fxPlay('nope');toRect({left:R.left+tg.l,right:R.left+tg.r,top:R.top+tg.t,bottom:R.top+tg.b,width:tg.r-tg.l,height:tg.b-tg.t});$('p',gate).innerHTML='<b>It was here.</b> Look where I am pointing.';setTimeout(()=>closeGate('ok'),1900)}
      else{fxPlay('nope');jump('nope');$('p',gate).innerHTML='<b>Not quite.</b> Try once more: tap the part I just showed you.'}};
    st.addEventListener('click',h,true);const r=await openGate('<p><b>Your turn!</b> I was just pointing at one part of the picture on the right. Can you tap that part?</p><div class="q-ch"><button class="btn ghost" data-g="skip">Skip</button></div>');st.removeEventListener('click',h,true);st.classList.remove('ptask');hint.remove();return r};
  const predict=async()=>{seenP[pr.at]=1;rest();tell('');const flip=Math.random()<.5,opts=flip?[pr.a[1],pr.a[0]]:pr.a.slice(),right=flip?1:0;
    const p=openGate(`<p><b>What do you think?</b> ${pr.q}</p><div class="q-ch">${opts.map((o,j)=>`<button class="btn ghost" data-g="a${j}">${o}</button>`).join('')}<button class="btn ghost" data-g="skip">Just show me</button></div>`);
    gate.dataset.right=right;return p};
  gate.addEventListener('click',e=>{const g=e.target.dataset.g;if(!g)return;if(g=='skip'){closeGate('ok');return}
    const ok=+g.slice(1)==+gate.dataset.right;$$('button',gate).forEach(b=>b.disabled=true);if(ok){stars++;showStars();fxPlay('cheer');mood('');jump('cheer');$('p',gate).innerHTML='<b>Yes! Good thinking.</b> You earned a star. Now watch why.'}else{fxPlay('nope');$('p',gate).innerHTML='<b>Good try.</b> Let us watch and find out.'}
    setTimeout(()=>closeGate('ok'),1300)});
  const leave=async()=>{if(pendingTap===i&&!seenT[i]){if(await tapGame()=='cancel')return'cancel'}if(pr&&pr.at===i+1&&!seenP[pr.at]){if(await predict()=='cancel')return'cancel'}return'ok'};
  const finish=()=>{stop();mood('');jump('cheer');fxPlay('cheer');finOpen(true)};
  const run=()=>{const t=++tok,go=async()=>{if(t!=tok||!playing||!host.isConnected)return;if(i>=last){finish();return}if(await leave()=='cancel'||t!=tok||!playing)return;show(i+1);run()},timed=()=>{tm=setTimeout(go,2400+scenes[i][1].length*48)};
    if(soundOn)speak(scenes[i][1]).then(()=>{tm=setTimeout(go,450)},()=>{if(t==tok&&playing)timed()});else timed()};
  host.addEventListener('click',async e=>{const f=e.target.dataset.f;if(!f)return;
    if(f=='play'){if(playing)stop();else{closeGate('cancel');playing=true;if(i>=last)show(0);label();run()}}
    else if(f=='snd'){soundOn=!soundOn;stop();$$('[data-f=snd]').forEach(b=>{b.textContent=sndTxt();b.setAttribute('aria-pressed',soundOn)})}
    else if(f=='fx'){VO.fx=!VO.fx;try{localStorage.setItem('mathyatra-voice',JSON.stringify(VO))}catch(_){}$$('[data-f=fx]').forEach(b=>{b.textContent=fxTxt();b.setAttribute('aria-pressed',VO.fx)});fxPlay('pop')}
    else if(f=='prev'){stop();show(i-1);label();if(soundOn)speak(scenes[i][1]).catch(()=>{})}
    else{stop();if(i>=last)return;const t=tok;if(await leave()=='cancel'||t!=tok)return;show(i+1);label();if(i>=last)finOpen();if(soundOn)speak(scenes[i][1]).catch(()=>{})}});
  host.addEventListener('change',e=>{const k=e.target.dataset.set;if(!k)return;VO[k]=k=='r'?+e.target.value:e.target.value;try{localStorage.setItem('mathyatra-voice',JSON.stringify(VO))}catch(_){}stop();$$(`[data-set=${k}]`).forEach(s=>{s.value=VO[k]})});
  show(0);ready=true;setTimeout(()=>{if(host.isConnected)rest(true)},60);return{show,stop,home:()=>{if(i==0)rest(true);else toLine(true)}}}
