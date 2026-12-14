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
/* ---------- pointer: show the child exactly what the teacher is talking about ---------- */
if(typeof document!='undefined'){const st=document.createElement('style');st.textContent=`
.board div{position:relative;padding-left:30px}
.board .now::before{content:'';position:absolute;left:2px;top:.36em;border-left:16px solid #FFE27A;border-top:10px solid transparent;border-bottom:10px solid transparent;animation:ptnudge .7s ease-in-out 4}
.board .now{background:rgba(255,226,122,.13);border-radius:8px;box-shadow:inset 0 -3px 0 rgba(255,226,122,.55)}
@keyframes ptnudge{0%,100%{transform:translateX(0)}50%{transform:translateX(7px)}}
.ptring{position:absolute;border:4px solid #E23A60;border-radius:14px;box-shadow:0 0 0 4px rgba(255,200,58,.75);pointer-events:none;z-index:3;animation:ptpulse .8s ease-in-out 4}
@keyframes ptpulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.07);opacity:.55}}
.pthand{position:absolute;width:50px;height:34px;pointer-events:none;z-index:4;animation:ptnudge .7s ease-in-out 5}
.pthand.flip svg{transform:scaleX(-1)}
.pthand.down{animation-name:ptbob}.pthand.down svg{transform:rotate(90deg)}
@keyframes ptbob{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}
.f-look{margin:8px 0 0;font-weight:800;font-size:.95rem;color:#B4233F;display:flex;align-items:center;gap:8px;min-height:1.4em}
.f-look i{width:12px;height:12px;border-radius:50%;background:#E23A60;box-shadow:0 0 0 3px rgba(255,200,58,.8);animation:ptpulse .8s ease-in-out 4;flex:none}
`;document.head.appendChild(st)}
const PT_HAND='<svg viewBox="0 0 50 34" width="50" height="34"><path d="M3 12h24V3l20 14-20 14v-9H3z" fill="#FFC83A" stroke="#1A2456" stroke-width="3" stroke-linejoin="round"/></svg>';
function ptClear(card){$$('.ptring,.pthand',card).forEach(x=>x.remove())}
function ptLeaves(stage){const sv=$('svg',stage);return $$('*',sv||stage).filter(e=>!e.children.length&&!/^(defs|style|title|desc|stop)$/i.test(e.tagName)&&!e.closest('defs,clipPath'))}
function ptPoint(card,stage,els){ptClear(card);const S=stage.getBoundingClientRect(),C=card.getBoundingClientRect();if(!S.width)return;let l=1e9,t=1e9,r=-1e9,b=-1e9;
  els.forEach(e=>{const q=e.getBoundingClientRect();if(!q.width&&!q.height)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});
  if(r<l){l=S.left;t=S.top;r=S.right;b=S.bottom}
  const pad=8;l=Math.max(S.left,l-pad);t=Math.max(S.top,t-pad);r=Math.min(S.right,r+pad);b=Math.min(S.bottom,b+pad);
  const ring=document.createElement('div');ring.className='ptring';ring.style.cssText=`left:${l-C.left}px;top:${t-C.top}px;width:${r-l}px;height:${b-t}px`;card.appendChild(ring);
  const h=document.createElement('div');h.innerHTML=PT_HAND;const cy=(t+b)/2-C.top-17;
  if(l-C.left>=58){h.className='pthand';h.style.cssText=`left:${l-C.left-56}px;top:${cy}px`}
  else if(C.right-r>=58){h.className='pthand flip';h.style.cssText=`left:${r-C.left+6}px;top:${cy}px`}
  else if(t-C.top>=46){h.className='pthand down';h.style.cssText=`left:${(l+r)/2-C.left-25}px;top:${t-C.top-44}px`}
  else return;card.appendChild(h)}
const PT_HUE={yellow:[36,62],orange:[14,36],green:[120,178],blue:[200,238],purple:[250,292],pink:[325,360],red:[325,375],grey:[-1,-1],gray:[-1,-1]};
function ptHsl(c){const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c||'');if(!m||m[4]==='0')return null;const r=m[1]/255,g=m[2]/255,b=m[3]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d)return[0,0,l];
  const sat=d/(1-Math.abs(2*l-1)||1);let h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;return[h,sat,l]}
function ptIs(c,word){const q=ptHsl(c);if(!q)return false;const[h,sat,l]=q;if(word=='grey'||word=='gray')return sat<.12&&l>.45&&l<.9;if(sat<.28||l<.3||l>.93)return false;const[a,b]=PT_HUE[word];return(h>=a&&h<=b)||(h+360>=a&&h+360<=b)}
function ptColour(card,stage,text){const m=/\b(yellow|orange|green|blue|purple|pink|red|grey|gray)\b/i.exec(text||'');if(!m)return false;const w=m[1].toLowerCase(),ls=ptLeaves(stage).filter(e=>!/^text$|^tspan$/i.test(e.tagName));
  let hit=ls.filter(e=>ptIs(getComputedStyle(e).fill,w));if(!hit.length)hit=ls.filter(e=>ptIs(getComputedStyle(e).stroke,w));if(!hit.length)return false;
  const S=stage.getBoundingClientRect();let l=1e9,t=1e9,r=-1e9,b=-1e9;hit.forEach(e=>{const q=e.getBoundingClientRect();l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});
  if((r-l)*(b-t)>S.width*S.height*.8)return false;ptPoint(card,stage,hit);return true}
{const _film=film;film=function(host,scenes,wapi){let ready=false,look,tk=0,setCalled=false;
  const box=()=>host.closest('.theatre')||host.closest('section')||app,stageOf=()=>$$('.w-stage',box()).find(x=>!host.contains(x)),cardOf=st=>st.closest('.card')||st.parentElement;
  const tell=t=>{if(look)look.innerHTML=t?'<i></i>'+t:''},words=()=>{const p=$('.bubble p',host);return p?p.textContent:''};
  const wp=wapi&&Object.assign({},wapi,{set(t){const stage=stageOf();if(!stage||!ready){wapi.set(t);return}
    const card=cardOf(stage);card.style.position='relative';ptClear(card);setCalled=true;
    const rdOf=()=>$('.w-read',card),rt=rdOf()?rdOf().textContent:'',before=ptLeaves(stage).map(e=>e.outerHTML),my=++tk;wapi.set(t);
    setTimeout(()=>{if(my!=tk||!host.isConnected)return;const st2=stageOf();if(!st2)return;const after=ptLeaves(st2),bag={};before.forEach(x=>bag[x]=(bag[x]||0)+1);
      let ch=after.filter(e=>{const x=e.outerHTML;if(bag[x]>0){bag[x]--;return false}return true});
      if(ch.length>8&&ch.length>after.length*.7)ch=[];   /* nearly everything was redrawn */
      if(ch.length){ptPoint(card,st2,ch);const R=$('.ptring',card),big=R&&R.offsetWidth*R.offsetHeight>st2.offsetWidth*st2.offsetHeight*.8;
        if(big&&ptColour(card,st2,words()))tell('Look at the picture: the red ring shows what I am talking about.');else tell('Look at the picture: the part in the red ring just changed.')}
      else if(ptColour(card,st2,words()))tell('Look at the picture: the red ring shows what I am talking about.');
      else{ptPoint(card,st2,[]);tell('Look at the picture: it just changed.')}
      const rd=rdOf();if(rd&&rd.textContent!=rt){rd.style.animation='none';void rd.offsetWidth;rd.style.animation='ptpulse .8s ease-in-out 3'}},90)}});
  const api=_film(host,scenes,wp);look=document.createElement('p');look.className='f-look';look.setAttribute('aria-live','polite');const bub=$('.bubble',host);if(bub)bub.after(look);
  const sayP=$('.bubble p',host);if(sayP&&typeof MutationObserver!='undefined')new MutationObserver(()=>{if(!ready)return;if(setCalled){setCalled=false;return}
    const st=stageOf();if(!st)return;const card=cardOf(st);card.style.position='relative';ptClear(card);tell('');const my=++tk;
    setTimeout(()=>{if(my!=tk||!host.isConnected)return;const s2=stageOf();if(s2&&ptColour(card,s2,words()))tell('Look at the picture: the red ring shows what I am talking about.')},90)}).observe(sayP,{childList:true,characterData:true,subtree:true});
  ready=true;return api}}
