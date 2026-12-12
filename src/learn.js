/* ---------- interactive learning: starter question, examples by type, questions that are checked and explained ---------- */
/* names of the question types each maker produces, in the order of its first random choice */
const VAR={
place:['Value of a digit','Expanded form','Rounding'],add:['Three-digit sums','Four-digit sums','Word problems'],sub:['Subtraction with borrowing','Borrowing across zeros','Word problems'],
ops:['Two digits times one digit','Two digits times two digits','Multiplying by 10, 100 or 1,000','Word problems'],div:['Exact division','Division with a remainder','Sharing word problems'],
bodmas:['Multiply before you add','Brackets first','Divide first, then left to right','Powers first','Division and multiplication, left to right','Two sets of brackets','Mixed operations'],
hcf:['Finding the LCM','Finding the HCF'],frac:['Adding with the same bottom number','Adding with different bottom numbers','A fraction of a number','Comparing fractions'],
fracmul:['Multiplying fractions','Dividing fractions','A fraction of a fraction'],dec:['Adding decimals','Multiplying by 10 or 100','Fraction to decimal','Comparing decimals'],
pct:['A percent of a number','One number as a percent of another','Price rises and discounts'],geo:['Perimeter of a rectangle','Area of a rectangle','Missing angle of a triangle','Types of angle','Area of a triangle'],
units:['Metric units','US customary units','Between the two systems'],ints:['Adding integers','Subtracting integers','Multiplying integers'],ratl:['Adding rational numbers','Comparing negative fractions','Multiplying rational numbers','Writing as a decimal'],
ratio:['Simplifying a ratio','Unit rate','Solving a proportion','Recipe problems'],interest:['Simple interest','Total amount paid back','Compound interest'],profit:['Profit percent','Finding the selling price','Loss percent','Discount'],
expr:['Finding the value','Combining like terms','Value with brackets','Expanding brackets'],lin1:['Two steps, with adding','Two steps, with subtracting','x on both sides','Equations with a fraction'],
expo:['Working out a power','Laws of exponents','Square roots and cube roots','Simplifying a root','Negative exponents'],poly:['Expanding two brackets','Squaring with an identity','Difference of two squares','Factorising','Degree of a polynomial'],
lin2:['Subtracting the equations','Adding the equations'],pyth:['Finding the hypotenuse','Finding a shorter side','Is it a right triangle?','Word problems'],coord:['Distance between two points','Midpoint','Slope'],
proof:['Angle sum of a triangle','Congruence rules','Exterior angle','Isosceles triangles','Angle in a semicircle','Angle at the centre'],circ:['From the circle to the centre','From the centre to the circle','Cyclic quadrilateral','Angle in a semicircle'],
solid:['Volume of a cube','Surface area of a box','Volume of a cylinder','Surface area of a sphere','Volume of a cone','Volume of a box'],stats:['Mean','Median','Mode','Range','Simple probability'],
quad:['Solving by factorising','Discriminant','Nature of the roots','Sum and product of roots'],ap:['Finding a term','Sum of terms','Common difference','Which term is it?'],
trig:['Exact values','Ratios from the sides','Heights and distances','Using identities'],trigid:['Exact values','Complementary angles','Evaluating expressions','Identities','Cosec, sec and cot','Product of tangents'],
sim:['Missing side','Area of similar triangles','Shadow problems','A line parallel to one side'],tang:['Length of a tangent','Distance from the centre','Angle between two tangents','Equal tangents'],
prob:['Two dice','Playing cards','An event not happening','Two coins','Numbers from 1 to 20']};
function variant(id,k){FORCE=VAR[id]&&VAR[id].length>1?k:null;const q=G[id]();FORCE=null;return q}
/* the question Professor Pi opens each clip with: [question, choices, index of the right one, what to say after] */
const START={
place:['Is the 5 in 50 worth the same as the 5 in 500?',['Yes','No'],1,'In 50 it means five tens. In 500 it means five hundreds. The seat decides the value.'],
add:['478 stickers and 356 more. Will the total be more than 800?',['Yes','No'],0,'It is 834.'],
sub:['Can we work out 532 − 187, even though 2 is smaller than 7?',['Yes, by borrowing','No, it is impossible'],0,'We borrow a ten from next door.'],
ops:['Make a guess: what is 23 × 14?',['92','232','322'],2,'Splitting the numbers makes it easy.'],
div:['156 sweets shared fairly among 4 friends. About how many each?',['About 15','About 40','About 400'],1,'Each friend gets exactly 39.'],
bodmas:['What is 8 + 2 × 5?',['50','18'],1,'Multiplication is done before addition.'],
hcf:['12 chocolates and 18 toffees. What is the largest number of identical party bags?',['3','6','12'],1,'6 is the biggest number that divides both 12 and 18.'],
frac:['Which is bigger?',['1/2','2/6','They are equal'],0,'2/6 is the same as 1/3, and a half is bigger than a third.'],
fracmul:['Half a pizza is left and you eat three quarters of it. How much of the whole pizza is that?',['3/8','3/4','5/4'],0,'A part of a part: 3/4 × 1/2 = 3/8.'],
dec:['Which is bigger?',['0.45','0.5'],1,'0.5 is the same as 0.50, and 50 hundredths beats 45 hundredths.'],
pct:['A sign says 50% off. What does it mean?',['Half price','50 rupees off','Double the price'],0,'50 out of every 100 comes off, which is half.'],
geo:['A fence goes all the way around a garden. Is its length the perimeter or the area?',['Perimeter','Area'],0,'Perimeter is the distance around. Area is the space inside.'],
units:['Which is longer?',['30 centimetres','10 inches'],0,'10 inches is only 25.4 cm.'],
ints:['Which is colder?',['−3 °C','−8 °C'],1,'−8 is further below zero.'],
ratl:['Are there any numbers between 0 and 1?',['Yes, endlessly many','No'],0,'Every fraction such as 1/2, 3/4 or 7/10 lives there.'],
ratio:['Paint: 2 cups of red for every 3 cups of blue. With 6 cups of blue, how much red keeps the same colour?',['4 cups','5 cups','6 cups'],0,'The blue doubled, so the red must double too.'],
interest:['Over many years, which grows your money faster?',['Simple interest','Compound interest','They are the same'],1,'With compound interest, the interest earns interest too.'],
profit:['A toy is bought for 200 and sold for 250. Is that a profit or a loss?',['A profit of 50','A loss of 50'],0,'It sold for more than it cost.'],
expr:['If one chocolate bar costs x, what do 3 bars cost?',['3x','x + 3','x³'],0,'Three lots of x is written 3x.'],
lin1:['Three boxes and 4 weights balance 19 weights. What is hiding in each box?',['4','5','6'],1,'3 × 5 + 4 = 19.'],
expo:['Fold a sheet of paper in half 5 times. How many layers do you get?',['10','25','32'],2,'Each fold doubles the layers: 2, 4, 8, 16, 32.'],
poly:['Is (a + b)² the same as a² + b²?',['Yes','No'],1,'Two rectangles of ab are missing.'],
lin2:['Two numbers add up to 5, and one is exactly 1 more than the other. What are they?',['1 and 4','2 and 3','0 and 5'],1,'2 + 3 = 5, and 3 is one more than 2.'],
pyth:['A right triangle has short sides 3 and 4. Guess the longest side.',['5','7','12'],0,'9 + 16 = 25, and the square root of 25 is 5.'],
coord:['Start at (0, 0). Walk 3 right and 4 up. How far are you from the start in a straight line?',['5','7','12'],0,'The two walks make a right triangle with sides 3, 4 and 5.'],
proof:['Do the three angles of every triangle add up to the same number?',['Yes, always 180°','No, it depends on the triangle'],0,'And we can prove it for every triangle at once.'],
circ:['The angle at the centre is 100°. Guess the angle at a point on the circle.',['50°','100°','200°'],0,'It is always exactly half.'],
solid:['A cone and a cylinder have the same base and height. How many cones of water fill the cylinder?',['2','3','4'],1,'A cone holds exactly one third as much.'],
stats:['The scores are 6, 7, 7, 8 and 10. Which score is the most common?',['7','8','10'],0,'7 appears twice. That is called the mode.'],
quad:['A U-shaped curve can cross a straight line at most how many times?',['Once','Twice','Three times'],1,'That is why a quadratic has at most two solutions.'],
ap:['What is 1 + 2 + 3 + … + 100?',['1,000','5,050','10,000'],1,'50 pairs that each add up to 101.'],
trig:['You stand 20 m from a tower and look up at its top at 45°. How tall is the tower?',['10 m','20 m','45 m'],1,'At 45° the height equals the distance.'],
trigid:['sin² θ + cos² θ = 1 is true for…',['every angle','only 45°','only right angles'],0,'It is the Pythagorean theorem in disguise.'],
sim:['Double every side of a triangle. What happens to its area?',['It doubles','It becomes 4 times as big','It becomes 8 times as big'],1,'Area grows by the square of the scale factor.'],
tang:['A wheel stands on a flat road. At how many points does it touch the road?',['One','Two','Many'],0,'A tangent touches a circle at exactly one point.'],
prob:['Roll two dice and add them. Which total comes up most often?',['2','7','12'],1,'Six different pairs add up to 7.']};
function starter(host,id){const s=START[id];if(!s){host.hidden=true;return}
  host.innerHTML=`<div class="bubble">${PI_SVG}<p><b>Professor Pi asks:</b> ${s[0]}</p></div><div class="q-ch">${s[1].map((c,i)=>`<button class="btn ghost" data-s="${i}">${c}</button>`).join('')}</div><div class="q-fb" aria-live="polite"></div>`;
  host.onclick=e=>{const k=e.target.dataset.s;if(k==null)return;const ok=+k==s[2],fb=$('.q-fb',host);fb.className='q-fb '+(ok?'ok':'no');
    fb.innerHTML=`<b>${ok?'Yes! Good thinking.':'Good try. The answer is '+s[1][s[2]]+'.'}</b> ${s[3]} Now press <b>Play and listen</b> below to see why.`;
    $$('[data-s]',host).forEach((b,i)=>{b.disabled=true;if(i==s[2])b.classList.add('right')})}}
const exLi=(q,label)=>`<li>${label?`<em class="vt">${label}</em>`:''}<span>${q.q}</span> <b class="exa">${ansText(q.a)}</b><small>${q.why||''}</small></li>`;
function examplesByType(host,id){const vs=VAR[id]||['Examples'];
  const grp=k=>{const seen=new Set(),rows=[];for(let n=0;rows.length<3&&n<50;n++){const q=variant(id,k);if(seen.has(q.q))continue;seen.add(q.q);rows.push(exLi(q))}return rows.join('')};
  host.innerHTML=vs.map((v,k)=>`<section class="exg"><h3>${v}</h3><ol class="exl" data-g="${k}">${grp(k)}</ol><button class="btn ghost" data-eg="${k}">Three new examples of this type</button></section>`).join('');
  host.onclick=e=>{const k=e.target.dataset.eg;if(k!=null)$(`[data-g="${k}"]`,host).innerHTML=grp(+k)}}
function tutor(host,id){const vs=VAR[id]||['Practice'],N=Math.min(5,Math.max(3,vs.length)),tid='t'+(++uid),vk=i=>i%vs.length;let qi,res,cur,helped,off=0;
  const dots=()=>Array.from({length:N},(_,j)=>`<i class="${j<res.length?(res[j]?'ok':'cur'):''}"></i>`).join('');
  const intro=()=>{host.innerHTML=`<h2>Three examples from Professor Pi</h2><p>Read how each one is worked out. Then it is your turn.</p><ol class="exl">${[0,1,2].map(i=>exLi(variant(id,vk(i+off)),vs[vk(i+off)])).join('')}</ol><div class="w-btn"><button class="btn big" data-t="go">I am ready. Ask me ${N} questions</button><button class="btn ghost" data-t="more">Show three different examples</button></div>`};
  const ask=()=>{cur=variant(id,vk(qi));
    host.innerHTML=`<h2>Your turn</h2><div class="q-top"><span>Question ${qi+1} of ${N}</span><span class="q-dots" aria-hidden="true">${dots()}</span></div><p class="vt">${vs[vk(qi)]}</p><p class="q-q">${cur.q}</p>`+
      (cur.ch?`<div class="q-ch">${cur.ch.map((c,j)=>`<button class="btn ghost" data-c="${j}">${c}</button>`).join('')}</div>`:`<form class="q-form"><label for="${tid}a">Your answer</label><input id="${tid}a" type="text" autocomplete="off"><button class="btn">Check my answer</button></form>`)+
      `<div class="w-btn"><button class="btn ghost" data-t="explain">I am not sure. Explain it to me</button></div><div class="q-fb" aria-live="polite"></div>`};
  const lock=()=>$$('.q-ch button,.q-form button,.q-form input,[data-t=explain]',host).forEach(b=>b.disabled=true);
  const right=()=>{lock();res.push(!helped);const fb=$('.q-fb',host);fb.className='q-fb ok';
    fb.innerHTML=`<span class="qpi hop">${PI_SVG}</span><b>${pick(['Yes, that is right!','Correct! Well done.','Brilliant, you got it!'])}</b> ${cur.why||''} <button class="btn" data-t="next">${qi+1>=N?'See how I did':'Next question'}</button>`;$('.q-dots',host).innerHTML=dots();$('[data-t=next]',host).focus({preventScroll:true})};
  const teach=wrong=>{lock();helped=true;const fb=$('.q-fb',host);fb.className='q-fb no';
    fb.innerHTML=`<span class="qpi">${PI_SVG}</span><b>${wrong?'Not yet. Let me explain.':'No problem. Here is how to think about it.'}</b> ${cur.why||''} The answer is <b>${ansText(cur.a)}</b>. <button class="btn" data-t="again">Now try a similar one</button> <button class="btn ghost" data-t="skip">Go to the next question</button>`;$('[data-t=again]',host).focus({preventScroll:true})};
  const end=()=>{const n=res.filter(x=>x).length;host.innerHTML=`<h2>Well done</h2><p class="q-big" aria-hidden="true">${'★'.repeat(n)}${'☆'.repeat(N-n)}</p><p><b>You answered ${n} of ${N} on your first try.</b> ${n==N?'You are ready for the Practice tab.':'Read the Understand and Examples tabs, then come back or go on to Practice.'}</p><div class="w-btn"><button class="btn" data-t="go">Ask me ${N} more</button><button class="btn ghost" data-t="intro">Show me examples again</button></div>`;
    host.style.position='relative';if(n>=N-1)confetti(host)};
  host.onsubmit=e=>{e.preventDefault();const r=check($('.q-form input',host).value,cur.a),fb=$('.q-fb',host);
    if(r=='empty'){fb.className='q-fb';fb.textContent='Type an answer first, or ask me to explain.';return}
    if(r=='simplify'){fb.className='q-fb';fb.textContent='Right value. Now write it in simplest form.';return}r?right():teach(true)};
  host.onclick=e=>{const t=e.target,k=t.dataset.t;
    if(t.dataset.c!=null&&!t.disabled){cur.ch[t.dataset.c]==cur.a?right():teach(true)}
    else if(k=='go'){qi=0;res=[];helped=false;ask()}else if(k=='more'){off+=3;intro()}else if(k=='intro'){intro()}
    else if(k=='explain')teach(false);else if(k=='again')ask();else if(k=='next'||k=='skip'){if(k=='skip'){res.push(false)}qi++;helped=false;qi>=N?end():ask()}};
  intro()}
STEPS[0]='Learn with Professor Pi';
function lesson(id){const t=TOP[id],i=TOPICS.indexOf(t),pv=TOPICS[i-1],nx=TOPICS[i+1],pc=`style="--pc:var(${PH[t.ph].c})"`,tv=V.filter(v=>v.use.includes(id));let cur=0,fl;
  app.innerHTML=`<a class="back" href="#home">Back to the learning path</a>
  <header class="lhead" ${pc}><span class="sym">${t.sym}</span><div><p class="meta">Phase ${t.ph}: ${PH[t.ph].n}, ${t.g}</p><h1>${t.t}</h1><p class="idea">${t.idea}</p><p class="nlv" id="llv"></p></div></header>
  <nav class="stepper" aria-label="Lesson steps" ${pc}>${STEPS.map((s,k)=>`<button data-step="${k}"><b>${k+1}</b><span>${s}</span></button>`).join('')}</nav>
  <div ${pc}>
  <section class="step stack" data-p="0"><div id="strand"></div><div class="card" id="starter"></div>
   <div class="theatre"><div class="card"><h2>Watch and listen</h2><div id="film"></div></div><div class="card"><h2>Now play with it</h2><div id="wid"></div></div></div>
   <div class="card" id="tutor"></div></section>
  <section class="step stack" data-p="1" hidden><div class="card"><h2>Think about it like this</h2>${t.story.map(p=>`<p>${p}</p>`).join('')}</div>
   <div class="card"><h2>Worked example</h2><p class="exq">${t.ex[0]}</p><ol class="steps">${t.ex.slice(1).map(s=>`<li>${s}</li>`).join('')}</ol></div>
   <div class="two"><aside class="callout"><h3>Watch out</h3><p>${t.trap}</p></aside>${t.bridge?`<aside class="callout br"><h3>US and India</h3><p>${t.bridge}</p></aside>`:''}
   ${tv.length?`<aside class="callout vd"><h3>Speed tricks for this topic</h3><p>${tv.map(v=>`<a href="#trick-${v.id}">${v.t}</a>`).join('<br>')}</p></aside>`:''}</div></section>
  <section class="step" data-p="2" hidden><div class="card"><h2>Solved examples, three of every type</h2><div id="exs"></div></div></section>
  <section class="step" data-p="3" hidden><div class="card"><h2>Practice: five questions</h2><div id="quiz"></div></div></section></div>
  <div class="navrow"><button class="btn ghost" id="sprev">Back</button><button class="btn big" id="snext"></button></div>
  <p class="morel">${pv?`<a href="#learn-${pv.id}">Previous lesson: ${pv.t}</a>`:''}${nx?`<a href="#learn-${nx.id}">Next lesson: ${nx.t}</a>`:''}</p>`;
  strandCard($('#strand'),id);starter($('#starter'),id);const w=W[t.w[0]]($('#wid'),t.w[1]);fl=film($('#film'),narr(t.film,...HOOK[id]),w);tutor($('#tutor'),id);
  const showLv=()=>{const l=lvl(id);$('#llv').innerHTML=`${lvIcon(l)}Your level: ${LV[l]}`;$('#llv').className='nlv l'+l};
  const go=(k,scroll)=>{if(cur==0&&k!=0)fl.stop();cur=k;$$('.step',app).forEach(s=>s.hidden=+s.dataset.p!=k);
    $$('.stepper button',app).forEach((b,j)=>{b.className=j==k?'on':j<k?'done':'';if(j==k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#sprev').hidden=k==0;$('#snext').textContent=k<3?'Next: '+STEPS[k+1]:nx?'Next lesson: '+nx.t:'Back to the learning path';
    if(scroll)$('.stepper',app).scrollIntoView({block:'start'})};
  $('.stepper',app).onclick=e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step,false)};
  $('#sprev').onclick=()=>go(cur-1,true);$('#snext').onclick=()=>{if(cur<3)go(cur+1,true);else location.hash=nx?'learn-'+nx.id:'home'};
  examplesByType($('#exs'),id);P.seen[id]=1;P.last=id;saveP();showLv();
  quiz($('#quiz'),G[id],{key:id,calc:t.ph>1,done:()=>{total();showLv()}});go(0,false)}
