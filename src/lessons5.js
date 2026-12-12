/* ---------- Squares, cubes and their roots: built up from counting tiles ---------- */
W.root=h=>{let m='sq',s=7,n=50,rows=null,q=0,lay=null;const id='w'+(++uid);
  const TABS=[['sq','Build a square'],['per','Around or inside?'],['cu','Build a cube'],['find','Find a root']];
  h.innerHTML=`<div class="chips">${TABS.map(t=>`<button class="chip" data-m="${t[0]}">${t[1]}</button>`).join('')}</div><div class="w-stage"></div><p class="w-read" aria-live="polite"></p><div class="w-ctl"><label for="${id}"><span></span><input type="range" id="${id}" step="1"></label></div>`;
  const big=(a,b)=>Tx(330,84,a,'font-size="22"')+Tx(330,114,b,'font-size="16"');
  const sqPic=()=>{const u=Math.min(22,Math.floor(154/s)),x=70,y=30,R=rows==null?s:Math.min(rows,s);let g='';
    for(let r=0;r<s;r++)for(let c=0;c<s;c++)g+=Rc(x+c*u,y+r*u,u,u,r<R?(r==0?C.s:'#FFE9A8'):'#fff',r<R?`stroke="${C.i}" stroke-width="1.5"`:`stroke="${C.l}" stroke-width="1"`);
    g+=Tx(x+s*u/2,y-9,q?'side = ?':s+' in each row')+Tx(34,y+R*u/2+5,q?'':R+(R==1?' row':' rows'));
    g+=q?big(s*s+' tiles','side × side = '+s*s):R<s?big(Array(R).fill(s).join(' + '),'= '+R*s+' tiles so far'):big(s+' × '+s,'= '+s*s+' tiles');
    return[Sv(420,200,g,'A square made of small tiles'),q?`This square is filled by <b>${s*s}</b> tiles. How long is one side? We need the number that, multiplied by itself, gives ${s*s}. That number is called the <b>square root</b> of ${s*s}, written √${s*s}.`:
      R<s?`${R==1?'One row holds':R+' rows hold'} ${R*s} tile${R*s==1?'':'s'}. The square needs ${s} rows, because its height is ${s} too.`:
      `${s} rows with ${s} tiles in each row: ${s} × ${s} = <b>${s*s}</b> tiles fill the square. That is its <b>area</b>. We write ${s} × ${s} as ${s}² and say "${s} squared". Going backwards, √${s*s} = <b>${s}</b>.`]};
  const perPic=()=>{const u=Math.min(22,Math.floor(140/s)),x=76,y=36,z=s*u;let g='';
    for(let r=0;r<s;r++)for(let c=0;c<s;c++)g+=Rc(x+c*u,y+r*u,u,u,'#FFF6D6',`stroke="${C.l}" stroke-width="1"`);
    g+=Rc(x,y,z,z,'none',`stroke="${C.a}" stroke-width="4"`)+[[x+z/2,y-10],[x+z/2,y+z+18],[x-16,y+z/2+5],[x+z+16,y+z/2+5]].map(p=>Tx(p[0],p[1],s,`fill="${C.a}" font-size="14"`)).join('');
    g+=Tx(330,66,'Around: '+Array(4).fill(s).join(' + '),`fill="${C.a}"`)+Tx(330,86,'= '+4*s+' (perimeter)',`fill="${C.a}" font-size="15"`)+Tx(330,126,'Inside: '+s+' × '+s)+Tx(330,146,'= '+s*s+' tiles (area)','font-size="15"');
    return[Sv(420,200,g,'A square with its outline marked'),`Adding the four sides, ${s} + ${s} + ${s} + ${s} = <b>${4*s}</b>, measures the red line <b>around</b> the square. That is the perimeter, a length. It does not count the tiles <b>inside</b>. To count those we take ${s} rows of ${s}: ${s} × ${s} = <b>${s*s}</b>. A square root always starts from the inside count and gives back one side.`]};
  const cuPic=()=>{const z=Math.min(s,6),L=lay==null?z:Math.min(lay,z),e=Math.min(26,Math.floor(120/z)),dx=e*.5,dy=-e*.35,fx=52,fy=184,top=fy-L*e,w=z*e;
    let g=Rc(fx,top,w,L*e,'#BFD4FF')+`<path d="M${fx} ${top}h${w}l${z*dx} ${z*dy}h${-w}z" fill="#FFE9A8"/><path d="M${fx+w} ${fy}v${-L*e}l${z*dx} ${z*dy}v${L*e}z" fill="#FFC2CF"/>`;
    for(let i=0;i<=z;i++)g+=Ln(fx+i*e,fy,fx+i*e,top,C.i,1.5)+Ln(fx+i*e,top,fx+i*e+z*dx,top+z*dy,C.i,1.5)+Ln(fx+i*dx,top+i*dy,fx+w+i*dx,top+i*dy,C.i,1.5)+Ln(fx+w+i*dx,fy+i*dy,fx+w+i*dx,top+i*dy,C.i,1.5);
    for(let k=0;k<=L;k++)g+=Ln(fx,fy-k*e,fx+w,fy-k*e,C.i,1.5)+Ln(fx+w,fy-k*e,fx+w+z*dx,fy-k*e+z*dy,C.i,1.5);
    g+=L<z?big(L==1?z+' × '+z:L+' layers of '+z*z,'= '+L*z*z+' blocks so far'):big(z+' × '+z+' × '+z,'= '+z**3+' blocks');
    return[Sv(420,200,g,'A cube made of small blocks'),L<z?`${L==1?'One flat layer is':L+' layers are'} ${L==1?z+' rows of '+z+', so '+z*z:L+' × '+z*z+' = '+L*z*z} blocks. A cube is as tall as it is wide, so it needs ${z} layers.`:
      `One layer has ${z} × ${z} = ${z*z} blocks, and there are ${z} layers: ${z} × ${z} × ${z} = <b>${z**3}</b> blocks. We write ${z}³ and say "${z} cubed". Going backwards, the <b>cube root</b> of ${z**3} is ${z}: ∛${z**3} = <b>${z}</b>.`]};
  const findPic=()=>{const r=Math.sqrt(n),lo=Math.floor(r),ex=lo*lo==n,cx=k=>20.5+(k-1)*27;let g=Tx(210,18,'The perfect squares: a number times itself','font-size="12"');
    for(let k=1;k<=15;k++)g+=Rc(8+(k-1)*27,58,25,32,ex&&k==lo?'#BFEBD9':!ex&&(k==lo||k==lo+1)?'#FFE9A8':'#fff',`stroke="${C.i}" stroke-width="1.5" rx="4"`)+Tx(cx(k),79,k*k,'font-size="11"')+Tx(cx(k),104,k+'×'+k,`font-size="9" fill="${C.m}"`);
    const px=ex?cx(lo):cx(lo)+(n-lo*lo)/((lo+1)**2-lo*lo)*27;g+=`<path d="M${px} 55l-6 -11h12z" fill="${C.a}"/>`+Tx(px,38,n,`fill="${C.a}" font-size="14"`);
    g+=Tx(210,134,ex?`√${n} = ${lo}`:`√${n} is between ${lo} and ${lo+1}`,'font-size="15"');
    let t=Math.round(r*10)/10;if(Number.isInteger(t))t=+(t>r?t-.1:t+.1).toFixed(1);
    const f=pfac(lo),c=Math.cbrt(n),cr=Math.round(c),cl=Math.floor(c+1e-9);
    const sq=ex?`<b>${n}</b> is in the list: ${lo} × ${lo} = ${n}, so √${n} = <b>${lo}</b> exactly.${f.length>1?` Check with prime factors: ${n} = ${f.map(p=>`(${p} × ${p})`).join(' × ')}. Take one number from each pair: ${f.join(' × ')} = ${lo}.`:''}`:
      `<b>${n}</b> is not in the list. It lies between ${lo*lo} (${lo} × ${lo}) and ${(lo+1)**2} (${lo+1} × ${lo+1}), so √${n} is between ${lo} and ${lo+1}. Try ${t}: ${t} × ${t} = ${fmt(t*t)}, ${t*t>n?'a little too big':'a little too small'}. Keep adjusting and you reach √${n} ≈ <b>${r.toFixed(2)}</b>.`;
    return[Sv(420,146,g,'A row of perfect squares with the chosen number marked'),sq+`<br>Cube root: ${cr**3==n?`${cr} × ${cr} × ${cr} = ${n}, so ∛${n} = <b>${cr}</b> exactly.`:`${n} is between ${cl**3} (${cl} × ${cl} × ${cl}) and ${(cl+1)**3}, so ∛${n} is between ${cl} and ${cl+1}.`}`]};
  const st=$('.w-stage',h),rd=$('.w-read',h),sl=$('input',h),lb=$('label span',h);
  const upd=()=>{const find=m=='find',cube=m=='cu',r=find?findPic():cube?cuPic():m=='per'?perPic():sqPic();st.innerHTML=r[0];rd.innerHTML=r[1];
    sl.min=find?2:1;sl.max=find?200:cube?6:12;sl.value=find?n:cube?Math.min(s,6):s;lb.innerHTML=(find?'Number under the root':cube?'Blocks along one edge':'Tiles along one side')+': <b>'+sl.value+'</b>';
    $$('.chip',h).forEach(b=>b.classList.toggle('on',b.dataset.m==m))};
  h.addEventListener('click',e=>{const k=e.target.dataset.m;if(k){m=k;rows=lay=null;q=0;upd()}});
  sl.addEventListener('input',()=>{if(m=='find')n=+sl.value;else s=+sl.value;rows=lay=null;q=0;upd()});
  upd();return{set(t){if(t.m)m=t.m;if(t.s)s=t.s;if(t.n)n=t.n;rows='rows'in t?t.rows:null;lay='lay'in t?t.lay:null;q=t.q||0;upd()}}};

/* the square in the exponents picture now shows its tiles when the side is a whole number */
(()=>{const old=W.expo;W.expo=h=>{const api=old(h),st=$('.w-stage',h);const tile=()=>{const m=/side (\d+)</.exec(st.innerHTML);if(!m||$('.tl',st))return;const k=+m[1],r=$('svg rect[fill="#FFE9A8"]',st);if(!r||k<2)return;
    const x=+r.getAttribute('x'),y=+r.getAttribute('y'),u=+r.getAttribute('width')/k;let g='';for(let i=1;i<k;i++)g+=Ln(x+i*u,y,x+i*u,y+k*u,C.a,.8,'class="tl"')+Ln(x,y+i*u,x+k*u,y+i*u,C.a,.8,'class="tl"');r.insertAdjacentHTML('afterend',g)};
  new MutationObserver(tile).observe(st,{childList:true});tile();return api}})();

G.roots=()=>{const t=rnd(0,5);
  if(t==0){const r=rnd(2,15);return rnd(0,1)?nq(`What is ${r}² (${r} squared)?`,r*r,`${r}² means ${r} × ${r} = ${r*r}.`):nq(`A square has ${r} tiles along each side. How many tiles fill it?`,r*r,`${r} rows of ${r}: ${r} × ${r} = ${r*r}.`)}
  if(t==1){const r=rnd(2,15);return nq(`√${r*r} = ?`,r,`Which number times itself gives ${r*r}? ${r} × ${r} = ${r*r}, so the square root is ${r}.`)}
  if(t==2){const c=rnd(2,6);return rnd(0,1)?nq(`What is ${c}³ (${c} cubed)?`,c**3,`${c}³ means ${c} × ${c} × ${c} = ${c*c} × ${c} = ${c**3}.`):nq(`∛${c**3} = ? (the cube root)`,c,`Which number used three times in a multiplication gives ${c**3}? ${c} × ${c} × ${c} = ${c**3}.`)}
  if(t==3){let N;do N=rnd(5,150);while(Number.isInteger(Math.sqrt(N)));const lo=Math.floor(Math.sqrt(N)),hf=Math.floor(N/2);
    return mc(`√${N} lies between which two whole numbers?`,`${lo} and ${lo+1}`,[`${lo-1} and ${lo}`,`${lo+1} and ${lo+2}`,`${hf} and ${hf+1}`],`${lo} × ${lo} = ${lo*lo} and ${lo+1} × ${lo+1} = ${(lo+1)**2}. ${N} is between those, so its root is between ${lo} and ${lo+1}. (Halving ${N} is a different thing.)`)}
  if(t==4){const k=rnd(0,3),r=rnd(3,15),U=pick(['metres','feet','centimetres']);
    if(k==0)return nq(`A square floor has an area of ${r*r} square ${U}. How long is one side, in ${U}?`,r,`Area = side × side. ${r} × ${r} = ${r*r}, so the side is √${r*r} = ${r}.`);
    if(k==1)return nq(`A square garden has sides of ${r} ${U}. What is its area in square ${U}?`,r*r,`Area = side × side = ${r} × ${r} = ${r*r}.`);
    if(k==2)return nq(`A square has an area of ${r*r} cm². What is its perimeter in cm?`,4*r,`First the side: √${r*r} = ${r}. The perimeter is the distance around: 4 × ${r} = ${4*r}.`);
    const c=rnd(2,6);return nq(`A cube is built from ${c**3} small blocks. How many blocks long is one edge?`,c,`${c} × ${c} × ${c} = ${c**3}, so the edge is ∛${c**3} = ${c}.`)}
  const r=pick([12,14,15,18,20,21,22,24,28,30,35,42]),f=pfac(r);return nq(`Use prime factors to find √${r*r}.`,r,`${r*r} = ${f.map(p=>`(${p} × ${p})`).join(' × ')}. Take one number from each pair: ${f.join(' × ')} = ${r}.`)};
VAR.roots=['Squaring a number','Square roots','Cubes and cube roots','Between which two numbers?','Area, side and perimeter','Roots by prime factors'];
SHORT.roots='Squares, cubes and roots';
START.roots=['A square patch of floor is covered by 25 tiles. How many tiles run along one side?',['5','25 ÷ 4','12.5'],0,'5 rows of 5 tiles make 25. So one side is 5 tiles long. You just found a square root!'];
HOOK.roots=[`If I give you 49 tiles and ask you to lay them in a perfect square, how many tiles go in each row? Let us build it and find out!`,`Now it is your turn. Open the tab called Find a root, and slide to any number you like!`];

const ROOTS={id:'roots',ph:3,g:'Grades 7 to 8',sym:'√',t:'Squares, cubes and their roots',w:['root'],ved:['sqroot','cuberoot','esqrt','sq5'],
 idea:`Squaring a number means multiplying it by itself, which counts the tiles in a square. A square root goes backwards: from the number of tiles to the length of one side.`,
 story:[`Lay tiles in a square with 7 tiles along each side. One row holds 7 tiles. There are 7 rows, so the square holds 7 + 7 + 7 + 7 + 7 + 7 + 7 tiles, which is 7 × 7 = 49. The number of tiles that fill a shape is its area. Because this multiplication always makes a square, we call it squaring, and write 7² for 7 × 7.`,
  `Why multiply two sides and not add all four? Adding the four sides, 7 + 7 + 7 + 7 = 28, gives the distance around the square, its perimeter. That is the length of a fence, not the number of tiles. Area counts what is inside: rows times tiles in each row.`,
  `A square root asks the question backwards. A square holds 49 tiles: how long is one side? We need the number that, multiplied by itself, makes 49. It is 7, so √49 = 7. The sign √ is called the radical sign.`,
  `There are three ways to find a square root. One: know the perfect squares 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 and look for your number. Two: break the number into prime factors and make pairs, then take one from each pair. 144 = (2 × 2) × (2 × 2) × (3 × 3), so √144 = 2 × 2 × 3 = 12. Three: if the number is not a perfect square, trap it between two that are. 50 lies between 49 and 64, so √50 is between 7 and 8, and close to 7. Trying 7.1 gives 50.41, slightly too big, so √50 is about 7.07.`,
  `A cube works the same way with one more direction. A cube 3 blocks wide has layers of 3 × 3 = 9 blocks, and 3 layers, so it holds 3 × 3 × 3 = 27 blocks. We write 3³ and say "3 cubed". The cube root goes backwards: ∛27 = 3, because 3 used three times in a multiplication gives 27. For cube roots by prime factors, make groups of three instead of pairs.`],
 ex:[`Find √196 using prime factors.`,`Break 196 into primes: 196 = 2 × 98 = 2 × 2 × 49 = 2 × 2 × 7 × 7.`,`Make pairs: (2 × 2) × (7 × 7).`,`Take one number from each pair and multiply: 2 × 7 = 14.`,`Check: 14 × 14 = 196. So √196 = 14.`],
 trap:`Halving instead of finding the root. √36 is 6, not 18, because 6 × 6 = 36. And do not add the four sides: that gives the perimeter, not the area.`,
 bridge:`CBSE Class 8 has two chapters on this: Squares and Square Roots, then Cubes and Cube Roots, and it expects the prime factor method. US Common Core meets square roots and cube roots in Grade 8, and expects you to know the perfect squares and to estimate the others.`,
 film:[[`One row: 7 tiles`,`Here is the start of a square. Each side will be 7 tiles long. Look at the first row. It has 7 tiles.`,{m:'sq',s:7,rows:1}],
  [`7 + 7 + 7`,`Add a second row, and a third. Each one has 7 more tiles. So far that is 7 plus 7 plus 7, which is 21.`,{m:'sq',s:7,rows:3}],
  [`7 rows of 7 = 7 × 7 = <b>49</b>`,`A square is as tall as it is wide, so it needs 7 rows. 7 rows of 7 tiles is 7 times 7. That makes 49 tiles. The number of tiles inside is called the area.`,{m:'sq',s:7}],
  [`7 × 7 = 7²   "7 squared"`,`Multiplying a number by itself always builds a square like this one. That is why we call it squaring. We write a small 2 above the 7.`],
  [`~Around: 7 + 7 + 7 + 7 = 28`,`You may ask, why not use all four sides? Adding the four sides gives 28. That is the red line around the square, called the perimeter. It measures a fence. It does not count the tiles inside.`,{m:'per',s:7}],
  [`Inside: 7 × 7 = 49`,`To count the inside, we only need two things: how many rows, and how many tiles in each row. That is why we multiply 7 by 7 just once.`],
  [`~49 tiles. Side = ?`,`Now go backwards. I tell you a square is filled by 49 tiles. How long is one side? This backwards question has a name: the square root.`,{m:'sq',s:7,q:1}],
  [`√49 = <b>7</b>`,`We need a number that, multiplied by itself, gives 49. 7 times 7 is 49. So the square root of 49 is 7.`,{m:'sq',s:7}],
  [`~1, 4, 9, 16, 25, 36 …`,`How do we find a root? Way one: learn the perfect squares. 1 times 1, 2 times 2, 3 times 3, and so on. Find 36 in the list. It sits under 6 times 6, so its root is 6.`,{m:'find',n:36}],
  [`144 = (2×2) × (2×2) × (3×3)`,`Way two, for bigger numbers: break the number into primes and make pairs. 144 is a pair of twos, another pair of twos, and a pair of threes. Take one from each pair. 2 times 2 times 3 is 12.`,{m:'find',n:144}],
  [`√50 is between 7 and 8`,`Way three: 50 is not in the list. It sits between 49 and 64, so its root is between 7 and 8, and very close to 7. Try 7.1. That is a little too big. The root is about 7.07.`,{m:'find',n:50}],
  [`~One layer: 3 × 3 = 9`,`Now a cube. Start with one flat layer, 3 rows of 3 blocks. That is 9 blocks.`,{m:'cu',s:3,lay:1}],
  [`3 × 3 × 3 = 3³ = <b>27</b>`,`A cube is as tall as it is wide, so stack 3 layers. 3 layers of 9 is 27 blocks. We say 3 cubed.`,{m:'cu',s:3}],
  [`∛27 = <b>3</b>`,`The cube root goes backwards. A cube made of 27 blocks has an edge of 3, because 3 times 3 times 3 is 27.`]]};
TOPICS.splice(TOPICS.findIndex(t=>t.id=='expo'),0,ROOTS);TOP.roots=ROOTS;
['sqroot','cuberoot','esqrt'].forEach(k=>{if(VT[k]&&!VT[k].use.includes('roots'))VT[k].use.unshift('roots')});

/* exponents now follows the roots lesson, so it refers back instead of jumping ahead */
Object.assign(TOP.expo,{idea:`An exponent is a short way to write repeated multiplication. Squaring and cubing are the exponents 2 and 3 that you met in the last lesson.`});
TOP.expo.story[2]=`You have already met two exponents. 7² is 7 × 7 = 49, the number of tiles in a square of side 7. And 3³ is 3 × 3 × 3 = 27, the blocks in a cube. A root undoes a power: √49 = 7 and ∛27 = 3. Most numbers, like 50, are not perfect squares. 50 lies between 7² = 49 and 8² = 64, so √50 is a little more than 7.`;
TOP.expo.film.splice(-2,2,[`7² = 49, so √49 = <b>7</b>`,`Remember the tiles from the last lesson? The yellow square has 7 rows of 7 tiles. 7 to the power 2 is 49. The square root undoes that power, so the root of 49 is 7.`,{n:49}],
  [`√50 ≈ 7.07`,`50 is not a perfect square. It lies between 7 squared, which is 49, and 8 squared, which is 64. So its root is just a bit more than 7.`,{n:50}]);

/* ---------- audit: steps that used a word or a rule before explaining it ---------- */
(()=>{const INS=[];const say=(id,k,t,b)=>{const s=TOP[id].film[k];s[1]=t;if(b)s[0]=b},ins=(id,k,sc)=>INS.push([id,k,sc]);
say('primes',0,`A prime number has exactly two factors: 1 and itself. Nothing else divides it. Here are the numbers from 1 to 100. We will colour every number that can be made by multiplying two smaller numbers, because those cannot be prime.`);
say('primes',3,`Then the multiples of 5, and of 7. We can stop there. The next prime is 11, and 11 times 11 is 121, which is already past 100. Numbers that are not prime are called composite.`);
say('shapes',0,`A square has four equal sides and four equal corners. A shape whose sides and corners are all equal is called a regular shape.`);
say('frac',6,`So one half is the same as three sixths. In the same way, one third is two sixths. Now both are counted in sixths, the same size of piece, so we can add them: three sixths plus two sixths is five sixths.`);
ins('frac',6,[`1/2 + 1/3 = ?`,`Can we add one half and one third? Not yet. Halves and thirds are pieces of different sizes, like adding apples and oranges. First we must cut both into pieces of the same size.`]);
say('fracmul',4,`The square was cut into 2 columns and 4 rows, so 2 times 4, which is 8 pieces. That is why we multiply the bottoms. The overlap is 1 column by 3 rows, 3 pieces. That is why we multiply the tops.`);
say('fracmul',6,`So 3 divided by one half is 6, the same as 3 times 2. Dividing by a fraction is the same as multiplying by that fraction turned upside down.`,`3 ÷ 1/2 = 3 × 2 = 6`);
ins('fracmul',6,[`~3 ÷ 1/2 = ?`,`Now dividing. 3 divided by one half asks: how many halves fit into 3? Each whole holds 2 halves, so 3 wholes hold 6 halves.`]);
say('bodmas',7,`One with a power. 3 squared means 3 times 3, which is 9. The power is done first, then the multiplying, then the adding.`);
say('geo',4,`Now look at the angle on the right. An angle measures how far the blue arm has turned. We count turns in degrees. One full turn, all the way round, is 360 degrees.`);
say('geo',5,`A quarter of a full turn is 360 divided by 4, which is 90 degrees. It is called a right angle, like the corner of this screen.`);
say('interest',5,`Adding 10 percent is the same as multiplying by 1.1. The compound bank does that every year. In the formula, P is the money you start with, R is the rate, n is the number of years, and A is the final amount.`);
say('lines',0,`Parallel lines are lines that never meet, like railway tracks. Here are two of them, and a purple line crossing both. Eight angles appear.`);
say('polygons',1,`From one corner, draw lines to the other corners. A pentagon splits into three triangles. We do this because we know a fact about triangles: the three angles of any triangle add up to 180 degrees.`);
say('circlem',2,`Wrap a string around any circle, then lay it across the middle. It always fits a little more than 3 times. That number, about 3.14, is called pi. So the pink edge, the circumference, is pi times the diameter: about 31.4.`);
say('circlem',3,`For the area, cut the circle into thin slices and line them up, points up and points down. They make almost a rectangle. Its height is the radius, and its length is half the circumference. So the area is pi times radius times radius. Here, about 78.5.`,`Area = π × 5 × 5 ≈ 78.5`);
say('quadarea',3,`A trapezium has two parallel sides, here 8 and 4. Put two copies of it together, one upside down, and they make a parallelogram with base 8 plus 4. So one trapezium is half of that: add the parallel sides, multiply by the height, then halve.`);
say('irr',0,`The square root of 2 is the number that, multiplied by itself, gives 2. Its decimals go on for ever and never settle into a pattern.`);
say('irr',2,`Now try 4. Its root is exactly 2. A number that can be written as a fraction of whole numbers is called rational, and 2 is one of those.`);
say('irr',4,`The roots in between, like the root of 10, can never be written as a fraction. Such numbers are called irrational.`);
say('ratl',4,`A rational number is any number that can be written as a fraction of two whole numbers. Some fractions land exactly on a whole number, so every integer is rational too.`);
say('pyth',3,`The yellow square on the longest side has area exactly 25. Its side is the square root of 25, which is 5, because 5 times 5 is 25. So the longest side is 5.`);
say('coord',4,`The midpoint is halfway along each direction. Halfway between the x values negative 2 and 2 is 0. Halfway between the y values negative 1 and 2 is one half. Add the two numbers and halve.`);
say('proof',4,`The purple line and the base are parallel, and each side of the triangle crosses them like the middle stroke of the letter Z. The two angles in the corners of a Z are called alternate angles, and they are always equal. So the two new angles at A are equal to angle B and angle C.`);
say('cong',0,`Two shapes are congruent when they are exactly the same shape and the same size. Here are two triangles. All three pairs of coloured sides match. That is called S S S, for side, side, side, and it is enough to know the triangles are congruent.`);
say('cong',3,`For right-angled triangles: the right angle, the hypotenuse, which is the longest side, facing the right angle, and one more side.`);
say('heron',2,`Now take each side away from s. 9 minus 5 is 4. 9 minus 6 is 3. 9 minus 7 is 2. Multiply s by those three answers: 9 times 4 times 3 times 2 is 216.`);
say('quad',0,`A quadratic has an x squared in it, and nothing higher. Its graph is a curve called a parabola. Every quadratic makes this U shape.`);
say('quad',6,`Call the three numbers in the equation a, b and c. Here they are 1, negative 2 and negative 3. Work out b squared minus 4 a c: 4 plus 12 is 16. This is called the discriminant. Positive means two roots, zero means one, negative means none.`,`b² − 4ac = 4 + 12 = 16`);
say('zeros',2,`Add the zeros: 2. Now look at the number in front of x, called its coefficient. It is negative 2. The sum of the zeros is always the opposite of that coefficient, divided by the one in front of x squared.`);
say('vertex',0,`This parabola is written in vertex form: a, times x minus h, squared, plus k. Here a is 1, h is 2 and k is negative 3.`);
say('vertex',1,`The yellow dot is the turning point, called the vertex. The bracket is smallest, zero, when x is 2, and then y is negative 3. So the vertex is at h, k: 2, negative 3.`);
ins('vertex',2,[`x² − 4x + 1 = (x − 2)² − 3`,`How do we get this form? It is called completing the square. Halve the number in front of x: half of negative 4 is negative 2. x minus 2, squared, gives x squared minus 4 x plus 4. We only wanted plus 1, so take away 3.`]);
say('trig',2,`The pink side is exactly half the blue side. Make the triangle bigger or smaller, and as long as the angle stays 30 degrees, that ratio stays one half. So the ratio belongs to the angle. We call it the sine of 30 degrees.`);
say('trig',6,`Stand 20 metres from a tower and look up at 60 degrees. The tangent is height divided by distance, so the height is the distance times the tangent. About 34.6 metres, found without climbing.`);
say('trigid',6,`Divide the main identity by cosine squared. Sine over cosine is the tangent, and 1 over cosine has its own name, the secant, written sec. So a second identity appears for free.`);
say('section',2,`P is 2 steps from A and only 1 step from B, so it is pulled more towards B. That is why B's x is counted twice and A's x once. Add them and divide by the 3 steps.`);
say('combo',1,`For the volume, just add the two parts. A hemisphere is half a sphere, so it is half of four thirds pi r cubed, which is two thirds pi r cubed.`);
say('grouped',2,`Multiply each class mark by its number of students, and add the results. The sign at the front is sigma, and it simply means add them all up.`);
say('prob',4,`Each dice can land 6 ways, so two dice can land in 6 times 6, 36 ways. 6 of those pairs add up to 7: 1 and 6, 2 and 5, 3 and 4, and the same three the other way round. So the chance of a 7 is 6 out of 36.`);
INS.sort((a,b)=>b[1]-a[1]).forEach(([id,k,sc])=>TOP[id].film.splice(k,0,sc));
/* slope is taught in the functions lesson, so that lesson now comes before simultaneous equations */
const f=TOPICS.findIndex(t=>t.id=='func'),fn=TOPICS.splice(f,1)[0];TOPICS.splice(TOPICS.findIndex(t=>t.id=='lin2'),0,fn)})();
