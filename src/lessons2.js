/* ---------- extra pictures ---------- */
W.col=(h,o={})=>widget(h,[{k:'a',l:'First number',a:100,b:999,v:o.sub?532:478},{k:'b',l:'Second number',a:100,b:999,v:o.sub?187:356}],v=>{
  if(o.sub&&v.b>v.a)v.b=v.a;const X=i=>232-i*44,nm=['Ones','Tens','Hundreds','Thousands'],A=digs(v.a).reverse(),B=digs(v.b).reverse(),big='font-size="34"';
  let s=Tx(56,134,o.sub?'−':'+',big)+Ln(40,150,256,150,C.i,3),say=[];
  B.forEach((d,i)=>s+=Tx(X(i),134,d,big));
  if(!o.sub){const R=digs(v.a+v.b).reverse();let c=0;A.forEach((d,i)=>{const t=d+B[i]+c;say.push(`${nm[i]}: ${d} + ${B[i]}${c?' + '+c:''} = ${t}${t>9?`, write ${t%10} and carry 1`:''}.`);c=t>9?1:0;if(c)s+=Tx(X(i+1),46,'1',`fill="${C.a}" font-size="20"`)});
    A.forEach((d,i)=>s+=Tx(X(i),88,d,big));R.forEach((d,i)=>s+=Tx(X(i),196,d,big+` fill="${C.b}"`));
    return[Sv(290,212,s,'Column addition'),`<b>${v.a} + ${v.b} = ${cm(v.a+v.b)}</b><br>${say.join(' ')}`]}
  const t=[...A],R=[];for(let i=0;i<3;i++){let note='';if(t[i]<B[i]){t[i]+=10;t[i+1]-=1;note=` is too small, so borrow from the ${nm[i+1].toLowerCase()} to make ${t[i]}`}R[i]=t[i]-B[i];say.push(`${nm[i]}: ${t[i]!=A[i]&&!note?'now '+t[i]+' after lending. ':''}${note?(t[i]-10)+note+'. ':''}${t[i]} − ${B[i]} = ${R[i]}.`)}
  A.forEach((d,i)=>{s+=Tx(X(i),88,d,big);if(t[i]!=d)s+=Ln(X(i)-13,90,X(i)+13,64,C.a,3)+Tx(X(i),50,t[i],`fill="${C.a}" font-size="20"`)});
  R.forEach((d,i)=>s+=Tx(X(i),196,d,big+` fill="${C.b}"`));
  return[Sv(290,212,s,'Column subtraction'),`<b>${v.a} − ${v.b} = ${v.a-v.b}</b><br>${say.join(' ')}`]});
W.ldiv=h=>widget(h,[{k:'n',l:'Number to share',a:10,b:999,v:156},{k:'d',l:'Divide by',a:2,b:9,v:4}],v=>{
  let cur=0;const li=digs(v.n).map((x,i)=>{const was=cur;cur=cur*10+x;const q=Math.floor(cur/v.d),r=cur-q*v.d,t=`<li>${i?`Bring down the ${x} next to the ${was} to make <b>${cur}</b>.`:`Start with the first digit: <b>${cur}</b>.`} ${v.d} goes into ${cur} <b>${q}</b> time${q==1?'':'s'} (${q} × ${v.d} = ${q*v.d}), leaving ${r}.</li>`;cur=r;return t}),Q=Math.floor(v.n/v.d),R=v.n%v.d;
  return[`<p class="exq">${v.n} ÷ ${v.d} = ${Q}${R?' remainder '+R:''}</p><ol class="steps">${li.join('')}</ol>`,`The bold answers, read in order, give the quotient <b>${Q}</b>. Check by multiplying back: ${v.d} × ${Q}${R?' + '+R:''} = ${v.n}.`]});
const BEX=['8 + 2 × 5','( 8 + 2 ) × 5','20 − 12 ÷ 4 + 3','6 + 3 ^ 2 × 2','( 15 − 3 ) ÷ ( 2 + 4 )','24 ÷ 4 × 3','10 − 4 + 2','2 × ( 3 + 4 ) ^ 2 − 10','50 − ( 6 + 4 ) × 3 + 8 ÷ 2'];
function bStep(t){if(t.length<2)return null;let L=t.lastIndexOf('('),R=L<0?-1:t.indexOf(')',L),s=L<0?0:L+1,e=L<0?t.length:R,i=-1,rule;
  const find=ops=>{for(let k=s;k<e;k++)if(ops.includes(t[k]))return k;return-1};
  if((i=find(['^']))>=0)rule='Orders: work out the power';else if((i=find(['×','÷']))>=0)rule='Division and multiplication, working left to right';else{i=find(['+','−']);rule='Addition and subtraction, working left to right'}
  const a=+t[i-1],b=+t[i+1],val=t[i]=='^'?a**b:t[i]=='×'?a*b:t[i]=='÷'?a/b:t[i]=='+'?a+b:a-b;let n=[...t.slice(0,i-1),String(val),...t.slice(i+2)];
  if(L>=0){rule='Brackets first. Inside them: '+rule.charAt(0).toLowerCase()+rule.slice(1);if(n[L+2]==')')n=[...n.slice(0,L),n[L+1],...n.slice(L+3)]}
  return{n,lo:i-1,hi:i+1,rule}}
const bShow=(t,st)=>{let o='';for(let k=0;k<t.length;k++){if(st&&k==st.lo)o+='<mark>';if(t[k]=='^'){o+=`<sup>${t[++k]}</sup>`}else o+=(t[k]=='('?'(':t[k]==')'?')':mn(t[k]))+(t[k]=='('||t[k+1]==')'||t[k+1]=='^'?'':' ');if(st&&k==st.hi)o+='</mark> '}return o};
W.bodmas=h=>{let ex=0,hist;
  const draw=()=>{const cur=hist[hist.length-1],st=bStep(cur);
    h.innerHTML=`<div class="w-stage bl">${hist.map((t,i)=>`<div>${i?'= ':''}${bShow(t,i==hist.length-1?st:bStep(t))}</div>`).join('')}</div><p class="w-read" aria-live="polite">${st?`Next: <b>${st.rule}</b>. The highlighted part is done next.`:`Finished. The answer is <b>${mn(cur[0])}</b>.`}</p><div class="w-btn"><button class="btn" data-b="s" ${st?'':'disabled'}>Do the next step</button><button class="btn ghost" data-b="r">Start again</button><button class="btn ghost" data-b="n">Another expression</button></div>`};
  const reset=()=>{hist=[BEX[ex].split(' ')];draw()},step=()=>{const st=bStep(hist[hist.length-1]);if(st){hist.push(st.n);draw()}};
  h.addEventListener('click',e=>{const k=e.target.dataset.b;if(k=='s')step();else if(k=='r')reset();else if(k=='n'){ex=(ex+1)%BEX.length;reset()}});
  reset();return{set(t){if(t.ex!=null)ex=t.ex;hist=[BEX[ex].split(' ')];for(let k=0;k<(t.step||0);k++){const st=bStep(hist[hist.length-1]);if(st)hist.push(st.n)}draw()}}};
W.fracmul=h=>widget(h,[{k:'a',l:'First fraction, top',a:1,b:6,v:1},{k:'b',l:'First fraction, bottom',a:2,b:6,v:2},{k:'c',l:'Second fraction, top',a:1,b:6,v:3},{k:'d',l:'Second fraction, bottom',a:2,b:6,v:4}],v=>{
  v.a=Math.min(v.a,v.b);v.c=Math.min(v.c,v.d);const S=180,x0=50,y0=24,cw=S/v.b,rh=S/v.d;let s='';
  for(let i=0;i<v.b;i++)for(let j=0;j<v.d;j++){const inA=i<v.a,inC=j<v.c;s+=Rc(x0+i*cw,y0+j*rh,cw,rh,inA&&inC?C.d:inA?'#BFD4FF':inC?'#FFC2CF':'#fff',INK)}
  s+=Tx(x0+v.a*cw/2,y0-8,`${v.a}/${v.b} across`,`fill="${C.c}"`)+Tx(x0+S+8,y0+v.c*rh/2+4,`${v.c}/${v.d} down`,`fill="${C.a}" text-anchor="start"`);
  return[Sv(330,216,s,'A square showing a fraction of a fraction'),`<b>${v.a}/${v.b} × ${v.c}/${v.d} = ${v.a*v.c}/${v.b*v.d}</b>${fr(v.a*v.c,v.b*v.d)!=v.a*v.c+'/'+v.b*v.d?' = '+fr(v.a*v.c,v.b*v.d):''}. The purple overlap is ${v.a*v.c} of the ${v.b*v.d} small pieces. Tops multiply, bottoms multiply.<br>To divide, flip the second fraction and multiply: ${v.a}/${v.b} ÷ ${v.c}/${v.d} = ${v.a}/${v.b} × ${v.d}/${v.c} = <b>${fr(v.a*v.d,v.b*v.c)}</b>.`]});
W.pyth=h=>widget(h,[{k:'a',l:'Short side a',a:1,b:12,v:3},{k:'b',l:'Short side b',a:1,b:12,v:4}],v=>{
  const u=9,x0=115,y0=224,A=v.a*u,B=v.b*u,c2=v.a*v.a+v.b*v.b;
  const s=Rc(x0,y0,A,A,'#BFD4FF',INK)+Rc(x0-B,y0-B,B,B,'#FFC2CF',INK)+`<path d="M${x0} ${y0-B}L${x0+A} ${y0}L${x0+A+B} ${y0-A}L${x0+B} ${y0-B-A}Z" fill="#FFE9A8" ${INK}/><path d="M${x0} ${y0}H${x0+A}L${x0} ${y0-B}Z" fill="#fff" stroke="${C.i}" stroke-width="3" stroke-linejoin="round"/>`+
    Tx(x0+A/2,y0+A/2+5,`a² = ${v.a*v.a}`,A<40?'font-size="9"':'')+Tx(x0-B/2,y0-B/2+5,`b² = ${v.b*v.b}`,B<40?'font-size="9"':'')+Tx(x0+(A+B)/2,y0-(A+B)/2+5,`c² = ${c2}`);
  return[Sv(345,340,s,'Right triangle with a square on each side'),`${v.a}² + ${v.b}² = ${v.a*v.a} + ${v.b*v.b} = <b>${c2}</b>, so the longest side is c = √${c2} = <b>${fmt(Math.sqrt(c2))}</b>. The blue and pink squares together cover exactly the same area as the yellow square.`]});
W.circ=h=>widget(h,[{k:'t',l:'Angle at the centre',a:40,b:180,s:10,v:100},{k:'p',l:'Slide point P around the circle',a:0,b:100,v:50}],v=>{
  const cx=150,cy=140,r=100,rad=d=>d*Math.PI/180,pt=d=>[cx+r*Math.cos(rad(d)),cy-r*Math.sin(rad(d))],a0=270-v.t/2,b0=270+v.t/2,pd=b0+12+(360-v.t-24)*v.p/100,[ax,ay]=pt(a0),[bx,by]=pt(b0),[px,py]=pt(pd);
  const s=Ci(cx,cy,r,'#fff',`stroke="${C.i}" stroke-width="3"`)+Ln(cx,cy,ax,ay,C.c,3.5)+Ln(cx,cy,bx,by,C.c,3.5)+Ln(px,py,ax,ay,C.a,3.5)+Ln(px,py,bx,by,C.a,3.5)+Ci(cx,cy,4,C.i)+Ci(ax,ay,5,C.s,INK)+Ci(bx,by,5,C.s,INK)+Ci(px,py,6,C.s,INK)+
    Tx(cx,cy-12,v.t+'°',`fill="${C.c}" font-size="15"`)+Tx(px+(px-cx)*.16,py+(py-cy)*.16+5,'P '+v.t/2+'°',`fill="${C.a}" font-size="15"`)+Tx(ax-12,ay+16,'A')+Tx(bx+12,by+16,'B')+Tx(cx+12,cy+16,'O');
  return[Sv(300,280,s,'Circle with an angle at the centre and an angle on the circle'),`Angle at the centre, ∠AOB = <b>${v.t}°</b>. Angle on the circle, ∠APB = <b>${v.t/2}°</b>, exactly half, wherever P is.${v.t==180?' AB is now a diameter, so the angle in the semicircle is 90°.':''}`]});

W.trigid=h=>widget(h,[{k:'t',l:'Angle θ in degrees',a:0,b:90,s:15,v:30}],v=>{
  const a=v.t*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a),R=150,x0=36,y0=196,px=x0+R*cs,py=y0-R*sn,EX={0:['0','1','0'],30:['1/2','√3/2','1/√3'],45:['1/√2','1/√2','1'],60:['√3/2','1/2','√3'],90:['1','0','not defined']}[v.t];
  let s=`<path d="M${x0+R} ${y0}A${R} ${R} 0 0 0 ${x0} ${y0-R}" fill="none" stroke="${C.l}" stroke-width="3"/>`+Ln(x0,y0,x0+R+12,y0)+Ln(x0,y0,x0,y0-R-12)+Ln(x0,y0,px,py,C.c,4)+Ln(x0,y0,px,y0,C.b,5)+Ln(px,y0,px,py,C.a,5)+Ci(px,py,6,C.s,INK)+Tx(x0+R*cs/2,y0+16,'cos θ = '+cs.toFixed(3),`fill="${C.b}"`)+Tx(px+9,y0-R*sn/2+4,'sin θ = '+sn.toFixed(3),`fill="${C.a}" text-anchor="start"`)+Tx(x0+R*cs/2-14,y0-R*sn/2-12,'1',`fill="${C.c}"`);
  s+=Rc(250,40,150*sn*sn,26,C.a,'rx="4"')+Rc(250+150*sn*sn,40,150*cs*cs,26,C.b,'rx="4"')+Tx(325,30,'sin² θ + cos² θ = 1')+Tx(325,84,`${(sn*sn).toFixed(3)} + ${(cs*cs).toFixed(3)} = 1`);
  return[Sv(420,222,s,'Quarter circle of radius 1 showing sine and cosine'),(EX?`Exact values at ${v.t}°: sin = <b>${EX[0]}</b>, cos = <b>${EX[1]}</b>, tan = <b>${EX[2]}</b>.`:`sin ${v.t}° = ${sn.toFixed(3)}, cos ${v.t}° = ${cs.toFixed(3)}, tan ${v.t}° = ${Math.tan(a).toFixed(3)}.`)+`<br>The pink and green bar always fills exactly 1. Also sin ${v.t}° = cos ${90-v.t}°, because the two acute angles of a right triangle add to 90°.`]});

/* ---------- extra question makers ---------- */
Object.assign(G,{
trigid(){const t=rnd(0,5),a=pick([10,20,25,35,40,50,65,70,80]);
  if(t==0){const[q,r]=pick([['sin 30°','1/2'],['cos 60°','1/2'],['sin 45°','1/√2'],['cos 45°','1/√2'],['tan 45°','1'],['sin 60°','√3/2'],['cos 30°','√3/2'],['tan 60°','√3'],['tan 30°','1/√3'],['sin 90°','1'],['cos 90°','0'],['cos 0°','1'],['sin 0°','0']]);return mc(`What is the exact value of ${q}?`,r,sh(['1/2','1/√2','√3/2','1','√3','1/√3','0'].filter(x=>x!=r)).slice(0,3),'Learn the table for 0°, 30°, 45°, 60° and 90°. The sine row is √0/2, √1/2, √2/2, √3/2, √4/2.')}
  if(t==1)return nq(`sin ${a}° = cos x°. Find x (between 0 and 90).`,90-a,'sin θ = cos (90° − θ).');
  if(t==2){const[q,r,w]=pick([['sin² 30° + cos² 30°',1,'sin² θ + cos² θ = 1 for every angle.'],['2 × sin 30° × cos 60°',.5,'2 × 1/2 × 1/2.'],['tan² 45° + 1',2,'1 + 1.'],['sin² 60° + sin² 30°',1,'3/4 + 1/4.'],['4 × cos² 60°',1,'4 × 1/4.'],['tan 30° × tan 60°',1,'1/√3 × √3.']]);return nq(`Work out ${q}.`,r,w)}
  if(t==2||t==3){const[q,r,o]=pick([['1 − sin² θ','cos² θ',['sin² θ','tan² θ','1']],['sec² θ − tan² θ','1',['0','sec θ','tan θ']],['sin θ ÷ cos θ','tan θ',['cot θ','sec θ','1']],['1 ÷ cos θ','sec θ',['cosec θ','cot θ','tan θ']],['1 ÷ sin θ','cosec θ (csc θ)',['sec θ','cot θ','tan θ']],['1 + cot² θ','cosec² θ',['sec² θ','tan² θ','1']],['cos θ ÷ sin θ','cot θ',['tan θ','sec θ','cosec θ']]]);return mc(`${q} is always equal to which of these?`,r,o,'All of these come from sin² θ + cos² θ = 1 and the definitions of tan, sec, cosec and cot.')}
  if(t==4){const[o,ad,hy]=pick(TRI.slice(0,4)),k=rnd(0,2);return nq(`In a right triangle, opposite = ${o}, adjacent = ${ad}, hypotenuse = ${hy}. Find ${['cosec','sec','cot'][k]} θ as a fraction.`,k==0?fr(hy,o):k==1?fr(hy,ad):fr(ad,o),['cosec θ = 1 ÷ sin θ = hypotenuse ÷ opposite.','sec θ = 1 ÷ cos θ = hypotenuse ÷ adjacent.','cot θ = 1 ÷ tan θ = adjacent ÷ opposite.'][k])}
  return nq(`tan ${a}° × tan ${90-a}° = ?`,1,`tan (90° − θ) = cot θ = 1 ÷ tan θ, so the product is 1.`)},
add(){const t=rnd(0,2);if(t==0){const a=rnd(120,899),b=rnd(120,899);return nq(`${a} + ${b}`,a+b,'Add the ones, then the tens, then the hundreds. Carry whenever a column passes 9.')}
  if(t==1){const a=rnd(1200,6999),b=rnd(1200,2999);return nq(`${cm(a)} + ${cm(b)}`,a+b,'Line up the seats: ones under ones, tens under tens.')}
  const a=rnd(150,480),b=rnd(120,390);return nq(`A school has ${a} girls and ${b} boys. How many students are there altogether?`,a+b,`"Altogether" means add: ${a} + ${b}.`)},
sub(){const t=rnd(0,2);if(t==0){const b=rnd(120,700),a=b+rnd(50,299);return nq(`${a} − ${b}`,a-b,`Check by adding back: ${a-b} + ${b} = ${a}.`)}
  if(t==1){const a=pick([400,500,600,800,1000,2000]),b=rnd(101,a-50);return nq(`${cm(a)} − ${b}`,a-b,'Borrow across the zeros: each zero becomes a 9, and the last one becomes 10.')}
  const a=rnd(300,900),b=rnd(110,a-60);return nq(`A shop had ${a} pencils and sold ${b}. How many are left?`,a-b,`"Left" means subtract: ${a} − ${b}.`)},
ops(){const t=rnd(0,3);
  if(t==0){const a=rnd(12,99),b=rnd(3,9),x=Math.floor(a/10)*10;return nq(`${a} × ${b}`,a*b,`Split it: ${x} × ${b} = ${x*b} and ${a-x} × ${b} = ${(a-x)*b}. Add them.`)}
  if(t==1){const a=rnd(11,39),b=rnd(11,29);return nq(`${a} × ${b}`,a*b,`Four pieces: ${Math.floor(a/10)*10*Math.floor(b/10)*10} + ${a%10*Math.floor(b/10)*10} + ${Math.floor(a/10)*10*(b%10)} + ${a%10*(b%10)}.`)}
  if(t==2){const a=rnd(12,99),m=pick([10,100,1000]);return nq(`${a} × ${cm(m)}`,a*m,`Every digit moves ${String(m).length-1} seat${m>10?'s':''} to the left.`)}
  const a=rnd(12,36),b=rnd(4,9);return nq(`A box holds ${a} crayons. How many crayons are in ${b} boxes?`,a*b,`${b} equal groups of ${a}: multiply.`)},
div(){const t=rnd(0,2),b=rnd(3,9);if(t==0){const q=rnd(12,99);return nq(`${b*q} ÷ ${b}`,q,`Check by multiplying: ${q} × ${b} = ${b*q}.`)}
  if(t==1){const q=rnd(11,60),r=rnd(1,b-1),k=rnd(0,1);return nq(`${b*q+r} ÷ ${b}: what is the ${k?'quotient':'remainder'}?`,k?q:r,`${b*q+r} = ${b} × ${q} + ${r}.`)}
  const q=rnd(6,25);return nq(`${b*q} sweets are shared equally among ${b} children. How many does each child get?`,q,`Equal sharing is division: ${b*q} ÷ ${b}.`)},
bodmas(){const t=rnd(0,6),a=rnd(2,9),b=rnd(2,6),c=rnd(2,5),d=rnd(2,4);
  if(t==0)return nq(`${a} + ${b} × ${c}`,a+b*c,`Multiply first: ${b} × ${c} = ${b*c}. Then add ${a}.`);
  if(t==1)return nq(`(${a} + ${b}) × ${c}`,(a+b)*c,`Brackets first: ${a+b}. Then multiply by ${c}.`);
  if(t==2)return nq(`${20+a} − ${b*c} ÷ ${c} + ${d}`,20+a-b+d,`Divide first: ${b*c} ÷ ${c} = ${b}. Then work left to right: ${20+a} − ${b} + ${d}.`);
  if(t==3)return nq(`${a} + ${c}² × ${d}`,a+c*c*d,`Power first: ${c*c}. Then multiply: ${c*c*d}. Then add ${a}.`);
  if(t==4)return nq(`${b*c*d} ÷ ${c} × ${d}`,b*d*d,`Division and multiplication are equal partners, so go left to right: ${b*d} × ${d}.`);
  if(t==5)return nq(`(${a+b} − ${b}) × (${c} + ${d})`,a*(c+d),`Both brackets first: ${a} × ${c+d}.`);
  return nq(`${a*b} − ${a} × ${b-1} + ${c}`,a*b-a*(b-1)+c,`Multiply first: ${a*(b-1)}. Then left to right: ${a*b} − ${a*(b-1)} + ${c}.`)},
fracmul(){const t=rnd(0,2),[a,b]=pick(COP),[c,d]=pick(COP);
  if(t==0)return nq(`${a}/${b} × ${c}/${d} = ? Simplest form.`,fr(a*c,b*d),`Tops: ${a} × ${c} = ${a*c}. Bottoms: ${b} × ${d} = ${b*d}.`);
  if(t==1)return nq(`${a}/${b} ÷ ${c}/${d} = ? Simplest form. An answer bigger than 1 can stay as a fraction.`,fr(a*d,b*c),`Flip the second fraction and multiply: ${a}/${b} × ${d}/${c}.`);
  const n=b*d*rnd(1,3);return nq(`What is ${a}/${b} of ${c}/${d} of ${n}?`,n*a*c/(b*d),`"Of" means multiply: ${a}/${b} × ${c}/${d} = ${fr(a*c,b*d)}, then take that fraction of ${n}.`)},
pyth(){const t=rnd(0,3),[a,b,c]=pick(TRI.concat([[7,24,25],[12,16,20]]));
  if(t==0)return nq(`A right triangle has short sides ${a} cm and ${b} cm. How long is the hypotenuse in cm?`,c,`√(${a}² + ${b}²) = √${c*c}.`);
  if(t==1)return nq(`A right triangle has hypotenuse ${c} cm and one short side ${a} cm. How long is the other short side in cm?`,b,`√(${c}² − ${a}²) = √${b*b}.`);
  if(t==2){const ok=rnd(0,1),z=ok?c:c+1;return yn(`Is a triangle with sides ${a}, ${b} and ${z} a right triangle?`,ok,`${a}² + ${b}² = ${a*a+b*b} and ${z}² = ${z*z}.`)}
  return nq(`A ladder ${c} ft long leans against a wall. Its foot is ${a} ft from the wall. How high up the wall does it reach, in feet?`,b,`The ladder is the hypotenuse: √(${c}² − ${a}²).`)},
circ(){const t=rnd(0,3),a=rnd(20,80);
  if(t==0)return nq(`An arc makes an angle of ${a}° at a point on the circle. What angle does it make at the centre?`,2*a,'The angle at the centre is twice the angle on the circle.');
  if(t==1)return nq(`An arc makes an angle of ${2*a}° at the centre. What angle does it make at a point on the rest of the circle?`,a,'The angle on the circle is half the angle at the centre.');
  if(t==2)return nq(`ABCD is a quadrilateral with all four corners on a circle. ∠A = ${a+40}°. Find ∠C.`,140-a,'Opposite angles of a cyclic quadrilateral add up to 180°.');
  return nq(`AB is a diameter and C is on the circle. ∠ABC = ${a}°. Find ∠BAC.`,90-a,'The angle in a semicircle is 90°, so the other two angles add up to 90°.')}
});

/* ---------- extra lessons ---------- */
Object.assign(TOP.ops,{t:'Multiplication',sym:'×',g:'Grades 3 to 5',idea:`Multiplying is adding equal groups quickly. For big numbers, break them into tens and ones, multiply the pieces, and add the pieces back together.`});
TOP.ops.story[2]=`This is exactly what the written method does. When you "carry" in long multiplication you are just collecting these pieces seat by seat. Knowing the times tables up to 10 × 10 by heart makes every piece instant.`;
TOP.proof.t='Geometry proofs: triangles and congruence';
const NEW=[
{id:'add',ph:1,g:'Grades 1 to 3',sym:'+',t:'Addition with carrying',w:['col'],
 idea:`Adding means putting amounts together. For big numbers, add one seat at a time, and whenever a seat collects ten, trade it for one in the next seat.`,
 story:[`Addition is joining. If you have 5 marbles and a friend gives you 3, you count them all together: 8. For small numbers you can count on your fingers or picture a number line and hop forward.`,
  `For big numbers we use place value. Write the numbers one under the other, ones under ones and tens under tens. Then add each seat, starting from the ones on the right.`,
  `What if a seat adds up to more than 9? Say the ones make 14. That is 1 ten and 4 ones. The 4 stays in the ones seat, and the ten is carried over to the tens seat as a small 1. Carrying is not a trick. It is trading ten ones for one ten, just like in the place value lesson.`],
 ex:[`Work out 478 + 356.`,`Ones: 8 + 6 = 14. Write 4, carry 1 ten.`,`Tens: 7 + 5 + 1 carried = 13. Write 3, carry 1 hundred.`,`Hundreds: 4 + 3 + 1 carried = 8.`,`Answer: 834. Check by estimating: about 480 + 360 = 840. Close, so it makes sense.`],
 trap:`Forgetting to add the carried 1, or writing the whole 14 in one seat. Only one digit fits in each seat.`,
 bridge:`US teachers often say "regrouping" where Indian teachers say "carrying". Both words describe the same trade of ten ones for one ten.`,
 film:[[`478 + 356`,`Line the numbers up so that ones sit under ones, tens under tens and hundreds under hundreds.`,{a:478,b:356}],[`Ones: 8 + 6 = 14`,`Fourteen ones is one ten and four ones. Write the 4 and carry the ten. See the little pink 1?`],[`Tens: 7 + 5 + 1 = 13`,`Do not forget the carried 1! Thirteen tens: write 3 and carry one hundred.`],[`Hundreds: 4 + 3 + 1 = 8`,`Eight hundreds, and nothing more to carry.`],[`= <b>834</b>`,`Read the answer from the green digits: eight hundred and thirty-four.`],[`~123 + 456 = 579`,`When no seat passes nine, there is nothing to carry at all.`,{a:123,b:456}]]},
{id:'sub',ph:1,g:'Grades 1 to 3',sym:'−',t:'Subtraction with borrowing',w:['col',{sub:1}],
 idea:`Subtracting means taking away, or finding the difference. For big numbers, subtract one seat at a time, and when a seat does not have enough, borrow one from the seat to its left.`,
 story:[`Subtraction answers two kinds of question. "I had 8 sweets and ate 3, how many are left?" is taking away. "I am 9 and my sister is 6, how much older am I?" is finding the difference. Both are 8 − 3 and 9 − 6.`,
  `For big numbers, line up the seats and start from the ones, just like addition. Take the bottom digit from the top digit in each seat.`,
  `Sometimes the top digit is too small, like 2 − 7. Then you borrow: take 1 ten from the tens seat and break it into 10 ones. Now you have 12 ones, and 12 − 7 = 5. The tens seat has one fewer. US teachers call this regrouping. You can always check a subtraction by adding the answer to the number you took away.`],
 ex:[`Work out 532 − 187.`,`Ones: 2 is smaller than 7. Borrow a ten: 12 − 7 = 5. The tens seat drops from 3 to 2.`,`Tens: 2 is smaller than 8. Borrow a hundred: 12 − 8 = 4. The hundreds seat drops from 5 to 4.`,`Hundreds: 4 − 1 = 3.`,`Answer: 345. Check: 345 + 187 = 532.`],
 trap:`Subtracting the smaller digit from the bigger one in every seat, whichever is on top. In 532 − 187 the ones are 2 − 7, not 7 − 2.`,
 bridge:`"Borrowing" in India is "regrouping" in the US. The written method is the same in both countries.`,
 film:[[`532 − 187`,`Line up the seats. We start with the ones, on the right.`,{a:532,b:187}],[`Ones: 2 − 7 ?`,`Two take away seven. We do not have enough ones! What can we do?`],[`Borrow a ten: 12 − 7 = 5`,`Take one ten from next door and break it into ten ones. Now we have twelve, and twelve take away seven is five.`],[`Tens: 12 − 8 = 4`,`The tens seat lent one, so it has 2 left. Not enough to take away 8, so borrow again, from the hundreds.`],[`Hundreds: 4 − 1 = 3`,`The hundreds seat lent one too, so it has 4 left. Four take away one is three.`],[`= <b>345</b>`,`Three hundred and forty-five. Check by adding: 345 plus 187 gives 532.`],[`~400 − 156 = 244`,`Borrowing across zeros works the same way. The borrow travels until it finds something to take from.`,{a:400,b:156}]]},
{id:'div',ph:1,g:'Grades 3 to 5',sym:'÷',t:'Division',w:['ldiv'],
 idea:`Dividing is sharing equally, or asking how many groups fit. Long division shares the biggest seat first and passes whatever is left over to the next seat.`,
 story:[`Twelve biscuits shared among 3 friends: each gets 4. That is 12 ÷ 3 = 4. You can also read it as "how many 3s fit into 12?" Division undoes multiplication, so if you know 3 × 4 = 12, you already know 12 ÷ 3.`,
  `Sometimes the sharing does not come out even. 14 biscuits among 3 friends gives 4 each with 2 left over. The left-over part is called the remainder.`,
  `Long division handles big numbers by sharing the largest seat first. To do 156 ÷ 4: one hundred cannot be shared among 4, so swap it for tens, making 15 tens. Share them: 3 tens each, with 3 tens left. Swap those for ones and add the 6: 36 ones. Share them: 9 each. Answer: 39.`],
 ex:[`Work out 157 ÷ 4.`,`1 hundred is too few to share among 4. Swap it for tens: 15 tens.`,`15 ÷ 4 = 3, because 3 × 4 = 12. Left over: 3 tens.`,`Bring down the 7: 37 ones. 37 ÷ 4 = 9, because 9 × 4 = 36. Left over: 1.`,`Answer: 39 remainder 1. Check: 4 × 39 + 1 = 157.`],
 trap:`A remainder that is as big as the divisor, or bigger. If you are dividing by 4, the remainder can only be 0, 1, 2 or 3. Otherwise another group still fits.`,
 bridge:`The long division layout looks slightly different in Indian and US notebooks, but the steps are the same: divide, multiply, subtract, bring down.`,
 film:[[`156 ÷ 4`,`One hundred and fifty-six sweets, four children. We share the biggest seat first.`,{n:156,d:4}],[`1 ÷ 4 = 0`,`One hundred cannot be shared among four children. So we swap it for ten tens.`],[`15 ÷ 4 = 3, left over 3`,`Fifteen tens. Each child gets 3 tens. That uses 12, so 3 tens are left.`],[`36 ÷ 4 = 9`,`Swap the 3 tens for ones and add the 6 ones: thirty-six. Each child gets 9.`],[`= <b>39</b>`,`Three tens and nine ones each. Thirty-nine!`],[`~157 ÷ 4 = 39 remainder 1`,`With one more sweet, the sharing does not come out even. One sweet is left over. That is the remainder.`,{n:157,d:4}]]},
{id:'bodmas',ph:1,g:'Grades 4 to 6',sym:'( )',t:'Order of operations: BODMAS and PEMDAS',w:['bodmas'],
 idea:`When a sum has several operations, everyone must do them in the same agreed order: brackets, then powers, then division and multiplication, then addition and subtraction.`,
 story:[`What is 8 + 2 × 5? If you add first you get 50. If you multiply first you get 18. One sum cannot have two answers, so mathematicians agreed on an order, the way drivers agree on which side of the road to use.`,
  `The order is remembered as BODMAS. B is for Brackets: do what is inside them first. O is for Orders, which means powers and roots. D and M are Division and Multiplication. A and S are Addition and Subtraction. So in 8 + 2 × 5 the multiplication goes first: 8 + 10 = 18.`,
  `Two details matter. Division and multiplication are equal partners: do them in the order they appear, from left to right. The same goes for addition and subtraction. So 24 ÷ 4 × 3 is 6 × 3 = 18, and 10 − 4 + 2 is 6 + 2 = 8.`],
 ex:[`Work out 50 − (6 + 4) × 3 + 8 ÷ 2.`,`Brackets: 6 + 4 = 10. Now we have 50 − 10 × 3 + 8 ÷ 2.`,`Division and multiplication, left to right: 10 × 3 = 30, then 8 ÷ 2 = 4. Now 50 − 30 + 4.`,`Addition and subtraction, left to right: 50 − 30 = 20, then 20 + 4 = 24.`,`Answer: 24.`],
 trap:`Thinking multiplication always comes before division because M comes before D in PEMDAS, or that addition always comes before subtraction. They are equal partners: go left to right.`,
 bridge:`India and the UK say BODMAS: Brackets, Orders, Division, Multiplication, Addition, Subtraction. The US says PEMDAS: Parentheses, Exponents, Multiplication, Division, Addition, Subtraction. Brackets are parentheses and orders are exponents. The rule is identical.`,
 film:[[`8 + 2 × 5 = ?`,`Two friends work this out. One says 50, the other says 18. They cannot both be right! So who is?`,{ex:0}],[`Multiply before you add`,`Maths has an agreed order so that everybody gets the same answer. Multiplication comes before addition.`,{ex:0,step:1}],[`8 + 10 = <b>18</b>`,`So the answer is eighteen.`,{ex:0,step:2}],[`~(8 + 2) × 5`,`What if we really want the adding done first? Then we put it in brackets. Brackets say: do me first!`,{ex:1}],[`10 × 5 = <b>50</b>`,`Now the answer is fifty. Same numbers, different order, different answer.`,{ex:1,step:2}],[`~B · O · DM · AS`,`Remember it like this. Brackets. Orders, which are powers. Division and Multiplication. Addition and Subtraction.`],[`24 ÷ 4 × 3 = 6 × 3 = <b>18</b>`,`Division and multiplication are equal partners, so we go from left to right. Divide first here, because it comes first.`,{ex:5,step:2}],[`6 + 3² × 2 = 6 + 9 × 2 = 6 + 18 = <b>24</b>`,`One with a power. Power first, then multiply, then add.`,{ex:3,step:3}]]},
{id:'fracmul',ph:1,g:'Grade 5',sym:'½×',t:'Multiplying and dividing fractions',w:['fracmul'],
 idea:`Multiplying fractions means taking a part of a part. Tops multiply and bottoms multiply. Dividing by a fraction is the same as multiplying by that fraction turned upside down.`,
 story:[`Half a pizza is left. You eat three quarters of what is left. How much of the whole pizza did you eat? You took a part of a part, and "of" means multiply: 3/4 × 1/2.`,
  `The picture shows it. Cut the square into 2 columns and shade 1. Cut it into 4 rows and shade 3. The square now has 2 × 4 = 8 small pieces, and the doubly-shaded overlap has 1 × 3 = 3 of them. So the answer is 3/8. Tops multiply, bottoms multiply. Notice that multiplying by a fraction smaller than 1 makes things smaller.`,
  `Division asks "how many fit?" How many quarters fit into a half? Two. So 1/2 ÷ 1/4 = 2. The quick way is to flip the second fraction and multiply: 1/2 × 4/1 = 4/2 = 2. The flipped fraction is called the reciprocal.`],
 ex:[`Work out 2/3 ÷ 4/5.`,`Keep the first fraction: 2/3.`,`Flip the second fraction: 4/5 becomes 5/4.`,`Multiply: 2/3 × 5/4 = 10/12.`,`Simplify: 10/12 = 5/6.`],
 trap:`Flipping the wrong fraction, or flipping when you multiply. Only flip the second fraction, and only when dividing.`,
 film:[[`1/2 × 3/4`,`What is three quarters of a half? Let us draw it.`,{a:1,b:2,c:3,d:4}],[`Shade 1/2 across`,`Cut the square into two columns and shade one. That blue part is one half.`],[`Shade 3/4 down`,`Now cut it into four rows and shade three. That pink part is three quarters.`],[`Overlap: 3 of 8 pieces`,`Look where the two shadings overlap, in purple. Three small pieces out of eight.`],[`1/2 × 3/4 = <b>3/8</b>`,`One times three on top, two times four on the bottom.`],[`~2/3 × 2/5 = <b>4/15</b>`,`Try another. Two thirds across, two fifths down. Four pieces out of fifteen.`,{a:2,b:3,c:2,d:5}],[`To divide: flip and multiply`,`And dividing by a fraction? Turn the second fraction upside down and multiply.`]]},
{id:'pyth',ph:3,g:'Grade 8',sym:'a²+b²',t:'The Pythagorean theorem',w:['pyth'],
 idea:`In every right-angled triangle, the square on the longest side has exactly the same area as the squares on the two shorter sides put together.`,
 story:[`Take a right-angled triangle and build a square on each of its three sides. Something remarkable happens: the two smaller squares together have exactly the same area as the big one. Always. For every right triangle.`,
  `We write it as a² + b² = c², where c is the longest side, called the hypotenuse. It is the side opposite the right angle. With sides 3 and 4, the squares are 9 and 16, which add to 25, so the hypotenuse is 5.`,
  `This lets you find a missing side without measuring. It also works backwards: if three sides satisfy a² + b² = c², the triangle must have a right angle. Builders use a 3-4-5 rope triangle to mark perfect corners. The idea was known in ancient India, in the Baudhayana Sulba Sutra, centuries before Pythagoras.`],
 ex:[`A ladder 13 ft long leans against a wall with its foot 5 ft from the wall. How high does it reach?`,`The wall and the ground make a right angle, so the ladder is the hypotenuse: c = 13.`,`a² + b² = c² becomes 5² + b² = 13².`,`25 + b² = 169, so b² = 144.`,`b = 12 ft.`],
 trap:`Adding when you should subtract. If you are looking for the hypotenuse, add the squares. If you already know the hypotenuse and want a shorter side, subtract.`,
 bridge:`CBSE teaches this in Class 7 and proves it in Class 10 using similar triangles. US Common Core places it in Grade 8. Indian textbooks also call it the Baudhayana theorem.`,
 film:[[`A right triangle: sides 3 and 4`,`Here is a right-angled triangle. We have built a square on each side.`,{a:3,b:4}],[`a² = 9 and b² = 16`,`The blue square has area nine. The pink square has area sixteen.`],[`9 + 16 = 25`,`Add them together. Twenty-five.`],[`c² = 25, so c = <b>5</b>`,`And the yellow square on the longest side has area exactly twenty-five. So that side is five.`],[`a² + b² = c²`,`This works for every right-angled triangle that will ever exist.`],[`~5² + 12² = 25 + 144 = 169 = 13²`,`Another famous one: five, twelve, thirteen.`,{a:5,b:12}],[`6² + 8² = 100 = 10²`,`And six, eight, ten. Change the sides and watch the squares.`,{a:6,b:8}]]},
{id:'circ',ph:3,g:'Grade 9',sym:'○',t:'Angles in circles',w:['circ'],
 idea:`An arc of a circle makes an angle at the centre and an angle at any point on the rest of the circle. The angle at the centre is always exactly double.`,
 story:[`Mark two points A and B on a circle. Join them to the centre O and you get the angle at the centre. Now join them to any other point P on the circle and you get an angle on the circle.`,
  `Slide P around and something surprising happens: the angle at P does not change. And it is always exactly half of the angle at the centre. Why? Draw the line from P through O. It splits the picture into two isosceles triangles, since OA, OB and OP are all radii. The exterior angle rule then gives the doubling.`,
  `Three results follow at once. Angles standing on the same arc are equal. If AB is a diameter, the centre angle is 180°, so the angle at P is 90°: the angle in a semicircle is a right angle. And in a quadrilateral with all four corners on a circle, opposite angles add up to 180°.`],
 ex:[`O is the centre. ∠AOB = 110°. P is on the major arc. Find ∠APB, and then the angle at a point Q on the minor arc.`,`Angle on the circle is half the angle at the centre: ∠APB = 110 ÷ 2 = 55°.`,`APBQ is a cyclic quadrilateral, so opposite angles add up to 180°.`,`∠AQB = 180 − 55 = 125°.`],
 trap:`Halving when you should double. The bigger angle is always the one at the centre.`,
 bridge:`These theorems are a full chapter in CBSE Class 9, with proofs. US Geometry courses call the angle on the circle an "inscribed angle" and the one at the centre a "central angle".`,
 film:[[`∠AOB = 100°`,`Two points A and B on a circle, joined to the centre O. The blue angle at the centre is 100 degrees.`,{t:100,p:50}],[`∠APB = 50°`,`Now join A and B to a point P on the circle. The pink angle is 50 degrees. Exactly half!`],[`Slide P`,`Is that a coincidence? Let us move P and see.`,{p:15}],[`Still 50°`,`Wherever P goes, the angle stays the same. Still fifty.`,{p:90}],[`Angle at centre = 2 × angle on circle`,`That is the theorem. The centre angle is always double.`,{p:50}],[`~Diameter: 180° at the centre`,`Now stretch A and B until AB is a diameter. The centre angle is a straight line, 180 degrees.`,{t:180}],[`Angle in a semicircle = <b>90°</b>`,`So the angle at P is half of that: a right angle. Every time.`]]}
,
{id:'trigid',ph:4,g:'Grade 10',sym:'sin²',t:'Trigonometric values and identities',w:['trigid'],
 idea:`A few angles have exact trig values worth knowing by heart, and one identity, sin² θ + cos² θ = 1, ties all six trig ratios together.`,
 story:[`Draw a right triangle whose hypotenuse is exactly 1. Then the side opposite θ is sin θ and the side next to it is cos θ, with no dividing needed. Pythagoras says opposite² + adjacent² = hypotenuse², which here reads sin² θ + cos² θ = 1. That one line is the most important identity in trigonometry, and it is true for every angle.`,
  `Five angles have neat exact values. Half a square gives 45°: both short sides are equal, so sin 45° = cos 45° = 1/√2 and tan 45° = 1. Half an equilateral triangle gives 30° and 60°: sin 30° = 1/2 and sin 60° = √3/2. A memory trick for the sine row at 0°, 30°, 45°, 60°, 90° is √0/2, √1/2, √2/2, √3/2, √4/2. Cosine is the same row backwards.`,
  `There are three more ratios, each the flip of one you know: cosec θ = 1/sin θ, sec θ = 1/cos θ and cot θ = 1/tan θ. Divide the main identity by cos² θ and you get 1 + tan² θ = sec² θ. Divide it by sin² θ and you get 1 + cot² θ = cosec² θ. And because the two acute angles of a right triangle add to 90°, sin θ = cos (90° − θ).`],
 ex:[`Prove that (1 − sin² θ) × sec² θ = 1.`,`Use the main identity: 1 − sin² θ = cos² θ.`,`So the left side is cos² θ × sec² θ.`,`sec θ = 1/cos θ, so sec² θ = 1/cos² θ.`,`cos² θ × 1/cos² θ = 1, which is the right side. Proved.`],
 trap:`Writing sin² θ + cos² θ = 1 as sin θ + cos θ = 1. The squares matter: at 30°, sin + cos is about 1.37, not 1. Also, sin² θ means (sin θ)², not sin of θ².`,
 bridge:`CBSE Class 10 expects the exact-value table, the three identities and complementary angles. US courses write csc where CBSE writes cosec, and cover the same identities in Algebra II or Pre-Calculus.`,
 film:[[`Hypotenuse = 1`,`Here is a right triangle inside a quarter circle. Its longest side is exactly one.`,{t:30}],[`Height = sin θ, base = cos θ`,`Because the hypotenuse is one, the pink side is the sine and the green side is the cosine.`],[`sin² θ + cos² θ = 1`,`Pythagoras tells us pink squared plus green squared equals one squared. Look at the bar: it is always full.`],[`θ = 45°: sin = cos = 1/√2`,`At 45 degrees the two sides are equal. Half and half in the bar.`,{t:45}],[`θ = 60°: sin = √3/2, cos = 1/2`,`At 60 degrees the sine is big and the cosine is small.`,{t:60}],[`sin 60° = cos 30°`,`Notice that the sine of 60 equals the cosine of 30. Sine and cosine swap when the angles add up to 90.`,{t:30}],[`1 + tan² θ = sec² θ`,`Divide the main identity by cosine squared and a second identity appears for free.`]]}
];
(()=>{const order='place add sub ops div bodmas hcf frac fracmul dec pct geo units ints ratl ratio interest profit expr lin1 expo poly lin2 pyth coord proof circ solid stats quad ap trig trigid sim tang prob'.split(' '),all={};
  TOPICS.concat(NEW).forEach(t=>all[t.id]=t);TOPICS.length=0;order.forEach(id=>TOPICS.push(all[id]));TOPICS.forEach(t=>TOP[t.id]=t)})();
Object.assign(HOOK,{
add:[`Hello, number explorers! If I have 478 stickers and you give me 356 more, how many do I have? Too many to count on fingers! Let us learn the smart way.`,`Your turn! Pick two numbers and guess where the carrying will happen before you look.`],
sub:[`Here is a puzzle. Can you take 7 away from 2? Hmm, that seems impossible! But there is a clever way, and it is called borrowing.`,`Now try 600 take away 275 with the sliders. Watch how the borrowing travels!`],
div:[`Imagine you have 156 sweets to share fairly among 4 friends. How many does each friend get? Let us share them out the smart way!`,`Now you choose the numbers. Can you find one that leaves a remainder of exactly 3?`],
bodmas:[`I have a question that starts arguments in classrooms all over the world. Ready?`,`Press Another expression and work out the answer in your head before you press Next step!`],
fracmul:[`Half a pizza is left in the box, and you eat three quarters of it. How much of the whole pizza did you eat? Let us find out with a picture!`,`So here is a question for you: when you multiply by a half, does the answer get bigger or smaller? Try it!`],
pyth:[`Here is one of the most famous ideas in all of mathematics, more than two thousand years old. And you can see it with your own eyes. Ready?`,`Now make your own triangle. Can you find sides where the longest side comes out as a whole number?`],
trigid:[`Did you know there is one little equation that every single angle in the universe obeys? Today you get to meet it!`,`Slide the angle from 0 to 90. Does the bar ever stop being exactly full? Have a look!`],
circ:[`Circles are hiding a secret, and most people never notice it. Shall we find it together?`,`Move the centre angle to 120 degrees. What will the angle at P be? Guess first, then check!`]});
[['ltradd',['add']],['roundsub',['sub']],['sub',['sub']],['div9',['div']],['divis',['div','hcf','frac']],['fracx',['frac','ratl']],['pctswap',['pct']]].forEach(([k,u])=>{if(VT[k])VT[k].use=u});
