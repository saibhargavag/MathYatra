/* ---------- more speed tricks, grouped by category and source ---------- */
const SV='Vedic maths',ST='Trachtenberg system',SM='Mental math classic',SE='Exam shortcut';
const CATS=['Addition and subtraction','Multiplication','Squares','Roots','Division and divisibility','Checking','Percent and money','Fractions and equations','Sequences and patterns'];
const f4=x=>(+(+x).toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4});
const ansText=a=>mn(typeof a=='number'?f4(a):a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yn=(q,yes,why)=>mc(q,yes?'Yes':'No',['Yes','No'],why);
function digitWalk(a,f){const D=[0,...digs(a)],out=[],sc=[];let c=0;
  for(let i=D.length-1;i>=0;i--){const d=D[i],nb=i+1<D.length?D[i+1]:0,[v,txt]=f(d,nb,c);if(i==0&&v==0)break;out.unshift(v%10);
    sc.push([`${txt} = ${v}, write <b>${v%10}</b>`,`${i==0?'Finish with a zero in front of the number':'Digit '+d}: ${v>9?'the total is '+v+', so write '+v%10+' and carry '+Math.floor(v/10)+'.':'write '+v+'.'}`]);c=Math.floor(v/10)}
  if(c)out.unshift(c);return{sc,res:+out.join('')}}
function divRule(n,d){const D=digs(n),s=D.reduce((x,y)=>x+y,0),alt=D.reduce((x,y,i)=>x+((D.length-1-i)%2?-y:y),0);
  return{2:['Is the last digit even?',`Last digit: ${n%10}`],3:['Do the digits add up to a multiple of 3?',`${D.join('+')} = ${s}`],4:['Do the last two digits make a multiple of 4?',`Last two digits: ${pad(n%100)}`],5:['Does it end in 0 or 5?',`Last digit: ${n%10}`],
    6:['Is it even, and do the digits add to a multiple of 3?',`Last digit ${n%10}, digit sum ${s}`],8:['Do the last three digits make a multiple of 8?',`Last three digits: ${pad(n%1000,3)}`],9:['Do the digits add up to a multiple of 9?',`${D.join('+')} = ${s}`],10:['Does it end in 0?',`Last digit: ${n%10}`],
    11:['Add and subtract the digits in turn, starting from the right. Is the result a multiple of 11?',`Alternating total: ${mn(alt)}`]}[d]}
const OSC={7:5,13:4,19:2};
function oscChain(n,d){const k=OSC[d],st=[];let x=n;while(x>=100&&st.length<10){const y=Math.floor(x/10)+k*(x%10);st.push(`${cm(x)}: ${cm(Math.floor(x/10))} + ${k}×${x%10} = ${cm(y)}`);x=y}return{st,x}}
V.forEach(v=>{v.src=SV});VT.sub.cat='Addition and subtraction';VT.div9.cat='Division and divisibility';VT.by11.src=SV+' and '+ST;
V.push(
{id:'ltradd',src:SM,cat:'Addition and subtraction',t:'Add from left to right',when:'Adding in your head. You say the answer as you go, biggest part first.',use:['ops'],inp:[['First number',487,100,999],['Second number',356,100,999]],
 steps(a,b){const h=x=>Math.floor(x/100)*100,t=x=>Math.floor(x%100/10)*10,H=h(a)+h(b),Tt=H+t(a)+t(b);return[[`${a} + ${b}`,`School sums go right to left. In your head, go left to right, the same way you read.`],[`Hundreds: ${h(a)} + ${h(b)} = <b>${H}</b>`,`Start with the hundreds. Straight away you know roughly how big the answer is.`],[`Tens: ${H} + ${t(a)} + ${t(b)} = <b>${Tt}</b>`,`Add both lots of tens onto your running total.`],[`Ones: ${Tt} + ${a%10} + ${b%10} = <b>${cm(a+b)}</b>`,`Then the ones. You only ever hold one number in your head.`]]},
 why:`Addition can be done in any order. Going left to right means your first step is already a good estimate, and each step only improves it.`,
 gen(){const a=rnd(120,899),b=rnd(120,899),h=x=>Math.floor(x/100)*100;return nq(`${a} + ${b}`,a+b,`Hundreds give ${h(a)+h(b)}, then add the tens, then the ones.`)}},
{id:'roundsub',src:SM,cat:'Addition and subtraction',t:'Subtract by rounding up',when:'Taking away an awkward number such as 47, 98 or 386.',use:['ops'],inp:[['Start with',83,20,999],['Take away',47,11,998]],
 ok:(a,b)=>b<a?'':'The number you take away must be smaller than the number you start with.',
 steps(a,b){const st=b<100?10:100,R=Math.ceil(b/st)*st,ex=R-b;return ex?[[`${a} − ${b}`,`${b} is awkward to take away. ${R} is friendly.`],[`${a} − ${R} = <b>${mn(a-R)}</b>`,`Take away the round number instead. You have taken ${ex} too many.`],[`${mn(a-R)} + ${ex} = <b>${a-b}</b>`,`So give ${ex} back.`]]:[[`${a} − ${b}`,`${b} is already a round number, so subtract it directly.`],[`= <b>${a-b}</b>`,`Nothing to adjust.`]]},
 why:`a − b is the same as a − (b + k) + k. Taking away a bit too much and then giving it back changes nothing, and round numbers are easier to subtract.`,
 gen(){const b=rnd(2,9)*10+rnd(6,9),a=b+rnd(15,60);return nq(`${a} − ${b}`,a-b,`Take away ${Math.ceil(b/10)*10}, then add back ${Math.ceil(b/10)*10-b}.`)}},
{id:'near1000',src:SV,cat:'Multiplication',t:'Multiply numbers near 1,000',sutra:'Nikhilam Navatashcaramam Dashatah',mean:'All from 9 and the last from 10',when:'Both numbers are close to 1,000, such as 996 × 988 or 1,004 × 1,012.',use:['ops'],inp:[['First number',996,950,1050],['Second number',988,950,1050]],
 steps(a,b){const x=a-1000,y=b-1000,l=a+y,r=x*y,ok=r>=0&&r<1000;return[[`${cm(a)} × ${cm(b)}`,`The same idea as numbers near 100, but now the base is 1,000.`],[`${a} is ${sg(x)} 1,000<br>${b} is ${sg(y)} 1,000`,`Write each distance from 1,000.`],[`Cross: ${a} ${y<0?'−':'+'} ${Math.abs(y)} = <b>${l}</b>`,`Go crosswise, exactly as before.`],[`Distances: ${pn(x)} × ${pn(y)} = <b>${mn(r)}</b>`,`Multiply the two distances.`],[ok?`${l} | ${pad(r,3)}`:`${l} × 1,000 ${r<0?'−':'+'} ${Math.abs(r)}`,ok?`The base has three zeros, so the right part needs three digits.`:`The left part counts thousands. Then adjust by the product of the distances.`],[`= <b>${cm(a*b)}</b>`,`A seven-digit answer from two tiny sums.`]]},
 why:`(1000 + x)(1000 + y) = 1000 × (1000 + x + y) + xy. The method works for any base that is a power of ten.`,
 gen(){const f=()=>pick([rnd(985,999),rnd(1001,1012)]),a=f(),b=f();return nq(`${cm(a)} × ${cm(b)}`,a*b,`Crosswise gives ${a+b-1000}. The distances multiply to ${mn((a-1000)*(b-1000))}.`)}},
{id:'by12',src:SV+' and '+ST,cat:'Multiplication',t:'Multiply by 12',sutra:'Sopantyadvayamantyam',mean:'The last, and twice the one before it',when:'Any number times 12.',use:['ops'],inp:[['Number',234,10,9999]],
 steps(a){const w=digitWalk(a,(d,nb,c)=>[2*d+nb+c,`2×${d} + ${nb}${c?' + '+c:''}`]);return[[`${cm(a)} × 12`,`The rule: double each digit and add its right-hand neighbour. Work from right to left.`],...w.sc,[`= <b>${cm(w.res)}</b>`,`Read the written digits from left to right.`]]},
 why:`Multiplying by 12 is multiplying by 10 and by 2 and adding. The × 10 copy is shifted one place, so each digit's double lines up with its right-hand neighbour.`,
 gen(){const a=rnd(12,999);return nq(`${a} × 12`,a*12,'Double each digit and add its right-hand neighbour, carrying as you go.')}},
{id:'by6',src:ST,cat:'Multiplication',t:'Multiply by 6',when:'Any number times 6, without using the 6 times table.',use:['ops'],inp:[['Number',634,10,9999]],
 steps(a){const w=digitWalk(a,(d,nb,c)=>[d+Math.floor(nb/2)+(d%2?5:0)+c,`${d} + half of ${nb}${d%2?' + 5':''}${c?' + '+c:''}`]);return[[`${cm(a)} × 6`,`The rule: to each digit add half of its right-hand neighbour, ignoring any half left over. If the digit itself is odd, add 5 more.`],...w.sc,[`= <b>${cm(w.res)}</b>`,`Read the written digits from left to right.`]]},
 why:`6 is 5 + 1, and 5 is half of 10. So six times a digit is the digit itself plus half of it moved one place left. An odd digit leaves a half, which is worth 5 in its own place.`,
 gen(){const a=rnd(12,999);return nq(`${a} × 6`,a*6,'Each digit plus half its neighbour, plus 5 if the digit is odd.')}},
{id:'by5',src:SM,cat:'Multiplication',t:'Multiply by 5, 25, 50 or 125',when:'One of the numbers is 5, 25, 50 or 125.',use:['ops','dec'],inp:[['Number',48,2,9999],['Multiply by (5, 25, 50 or 125)',25,5,125]],
 ok:(n,m)=>[5,25,50,125].includes(m)?'':'The second number must be 5, 25, 50 or 125.',
 steps(n,m){const[P,D]={5:[10,2],25:[100,4],50:[100,2],125:[1000,8]}[m];return[[`${cm(n)} × ${m}`,`${m} is ${cm(P)} ÷ ${D}. Dividing by ${D} is easier than multiplying by ${m}.`],[`${cm(n)} ÷ ${D} = <b>${f4(n/D)}</b>`,D==2?'Halve the number.':D==4?'Halve it, then halve it again.':'Halve it three times.'],[`${f4(n/D)} × ${cm(P)} = <b>${cm(n*m)}</b>`,`Then multiply by ${cm(P)}, which only shifts the digits.`]]},
 why:`5 = 10 ÷ 2, 25 = 100 ÷ 4, 50 = 100 ÷ 2 and 125 = 1000 ÷ 8. Multiplying by a fraction means dividing by its bottom number.`,
 gen(){const m=pick([5,25,50,125]),n=(m==125?8:m==25?4:2)*rnd(3,30);return nq(`${n} × ${m}`,n*m,`${n} ÷ ${m==125?8:m==25?4:2} = ${n/(m==125?8:m==25?4:2)}, then × ${m==5?10:m==125?'1,000':100}.`)}},
{id:'halfdouble',src:SM,cat:'Multiplication',t:'Halve one, double the other',when:'One number is even and the other ends in 5, such as 16 × 35 or 14 × 45.',use:['ops'],inp:[['Even number',16,4,998],['Other number',35,5,995]],
 ok:a=>a%2?'The first number must be even so that it can be halved.':'',
 steps(a,b){const sc=[[`${a} × ${b}`,`Halving one number and doubling the other never changes the product.`]];let n=0;while(a%2==0&&b%10!=0&&n++<4){a/=2;b*=2;sc.push([`= ${a} × ${cm(b)}`,`Halve the first, double the second.`])}sc.push([`= <b>${cm(a*b)}</b>`,`Now the multiplication is easy.`]);return sc},
 why:`(a ÷ 2) × (2b) = a × b. The 2 you remove from one number is given to the other.`,
 gen(){const a=2*rnd(3,12),b=pick([15,25,35,45,55]);return nq(`${a} × ${b}`,a*b,`${a} × ${b} = ${a/2} × ${b*2}.`)}},
{id:'midsq',src:SM,cat:'Multiplication',t:'Numbers equally far from a round middle',when:'The two numbers sit the same distance either side of a friendly number, such as 47 × 53 or 28 × 32.',use:['poly'],inp:[['First number',47,2,999],['Second number',53,2,999]],
 ok:(a,b)=>a!=b&&(a+b)%2==0?'':'Pick two different numbers that are both odd or both even, so that there is a whole number exactly in the middle.',
 steps(a,b){const m=(a+b)/2,d=Math.abs(a-b)/2;return[[`${a} × ${b}`,`Find the number exactly in the middle: ${m}.`],[`${Math.min(a,b)} = ${m} − ${d}<br>${Math.max(a,b)} = ${m} + ${d}`,`Both are ${d} away from ${m}.`],[`${m}² − ${d}² = ${cm(m*m)} − ${d*d}`,`Square the middle, square the distance, and subtract.`],[`= <b>${cm(a*b)}</b>`,`That is the product.`]]},
 why:`(m − d)(m + d) = m² − d². This is the difference of squares identity from the polynomials lesson.`,
 gen(){const m=pick([20,30,40,50,60,100]),d=rnd(1,4);return nq(`${m-d} × ${m+d}`,m*m-d*d,`${m}² − ${d}² = ${m*m} − ${d*d}.`)}},
{id:'first10',src:SV,cat:'Multiplication',t:'Same ones digit, tens add up to 10',when:'The ones digits match and the tens digits add to 10, such as 34 × 74 or 28 × 88.',use:['ops','poly'],inp:[['First number',34,11,99],['Second number',74,11,99]],
 ok:(a,b)=>a%10==b%10&&Math.floor(a/10)+Math.floor(b/10)==10?'':'Pick two numbers with the same ones digit whose tens digits add up to 10, like 34 and 74.',
 steps(a,b){const p=Math.floor(a/10),r=Math.floor(b/10),c=a%10;return[[`${a} × ${b}`,`Same ones digit ${c}, and the tens digits ${p} and ${r} add up to 10.`],[`${p} × ${r} + ${c} = <b>${p*r+c}</b>`,`Left part: multiply the tens digits and add the shared ones digit.`],[`${c}² = <b>${pad(c*c)}</b>`,`Right part: square the ones digit. Write it with two digits.`],[`${p*r+c} | ${pad(c*c)} = <b>${cm(a*b)}</b>`,`Join the two parts.`]]},
 why:`(10p + c)(10r + c) = 100pr + 10c(p + r) + c². When p + r = 10 the middle term becomes 100c, giving 100(pr + c) + c².`,
 gen(){const p=rnd(1,9),c=rnd(1,9);return nq(`${p*10+c} × ${(10-p)*10+c}`,(p*10+c)*((10-p)*10+c),`${p} × ${10-p} + ${c} = ${p*(10-p)+c}, then ${c}² = ${pad(c*c)}.`)}},
{id:'sq100',src:SV,cat:'Squares',t:'Square a number near 100',sutra:'Yavadunam',mean:'Whatever the shortfall',when:'Numbers from about 85 to 115, such as 96² or 107².',use:['expo','poly'],inp:[['Number',96,85,115]],
 steps(a){const d=a-100,ok=d*d<100;return[[`${a}²`,`${a} is ${sg(d)} 100.`],[`${a} ${d<0?'−':'+'} ${Math.abs(d)} = <b>${a+d}</b>`,`Left part: move the number ${d<0?'down':'up'} by its own distance once more.`],[`${Math.abs(d)}² = <b>${ok?pad(d*d):d*d}</b>`,`Right part: square the distance.`],[ok?`${a+d} | ${pad(d*d)}`:`${a+d} × 100 + ${d*d}`,ok?`Write the right part with two digits and join.`:`The right part has three digits, so add it on: the left part counts hundreds.`],[`= <b>${cm(a*a)}</b>`,`That is the square.`]]},
 why:`(100 + d)² = 10000 + 200d + d² = 100 × (100 + 2d) + d², and 100 + 2d is the number moved by its distance again.`,
 gen(){const a=pick([rnd(88,99),rnd(101,112)]);return nq(`${a}²`,a*a,`${a} ${a<100?'−':'+'} ${Math.abs(a-100)} = ${2*a-100}, then ${Math.abs(a-100)}² = ${(a-100)**2}.`)}},
{id:'duplex',src:SV,cat:'Squares',t:'Square any two-digit number',sutra:'Dwandwa Yoga',mean:'The duplex combination',when:'Any two-digit number.',use:['expo','poly'],inp:[['Number',37,11,99]],
 steps(a){const p=Math.floor(a/10),q=a%10;return[[`${a}²`,`Three small pieces: the square of each digit, and twice their product.`],[`Ones: ${q}² = <b>${q*q}</b>`,`Square the ones digit. These are ones.`],[`Middle: 2 × ${p} × ${q} = <b>${2*p*q}</b>`,`Twice the product of the two digits. These are tens.`],[`Left: ${p}² = <b>${p*p}</b>`,`Square the tens digit. These are hundreds.`],[`${p*p} hundreds + ${2*p*q} tens + ${q*q} ones`,`Put each piece in its seat and carry where needed.`],[`= <b>${cm(a*a)}</b>`,`That is the square.`]]},
 why:`(10p + q)² = 100p² + 20pq + q². It is the (a + b)² identity with place value attached.`,
 gen(){const a=rnd(12,69);return nq(`${a}²`,a*a,`${Math.floor(a/10)}² = ${Math.floor(a/10)**2} hundreds, 2 × ${Math.floor(a/10)} × ${a%10} = ${2*Math.floor(a/10)*(a%10)} tens, ${a%10}² = ${(a%10)**2} ones.`)}},
{id:'sqroot',src:SV,cat:'Roots',t:'Square root of a perfect square by inspection',sutra:'Vilokanam',mean:'By mere observation',when:'A perfect square with three or four digits, such as 1,849 or 7,056.',use:['expo'],inp:[['Perfect square',1849,121,9801]],
 ok:n=>Math.round(Math.sqrt(n))**2==n?'':'That is not a perfect square. Try 1,849, 2,209, 5,776 or 7,056.',
 steps(n){const r=Math.round(Math.sqrt(n)),m=Math.floor(n/100),t=Math.floor(Math.sqrt(m)),ld=n%10,cd={0:[0],1:[1,9],4:[2,8],5:[5],6:[4,6],9:[3,7]}[ld],pv=t*(t+1);return[[`√${cm(n)}`,`For a perfect square you can read the root straight off.`],[`Drop the last two digits: ${m}<br>${t}² = ${t*t} fits, so tens digit = <b>${t}</b>`,`Ignore the last two digits. Find the biggest square that fits into what is left.`],[`Ends in ${ld}: ones digit is ${cd.join(' or ')}`,`The last digit of a square tells you the last digit of its root, usually with two choices.`],...(cd.length>1?[[`${t} × ${t+1} = ${pv}, and ${m} is ${m>=pv?'not less':'less'}`,`To choose, multiply the tens digit by the next number up. ${m>=pv?'Our number is at least that big, so take the larger choice.':'Our number is smaller, so take the smaller choice.'}`]]:[]),[`= <b>${r}</b>`,`Check: ${r} × ${r} = ${cm(n)}.`]]},
 why:`A number ending in 5 squares to t(t + 1) followed by 25. That is the halfway mark between the two possible ones digits, so comparing with t(t + 1) tells you which side you are on.`,
 gen(){const r=rnd(12,99);return nq(`√${cm(r*r)}`,r,`Tens digit ${Math.floor(r/10)}, and the last digit ${r*r%10} points to ${r%10}.`)}},
{id:'cuberoot',src:SV,cat:'Roots',t:'Cube root of a perfect cube by inspection',sutra:'Vilokanam',mean:'By mere observation',when:'A perfect cube of a two-digit number, such as 12,167 or 474,552.',use:['expo'],inp:[['Perfect cube',12167,1331,970299]],
 ok:n=>Math.round(Math.cbrt(n))**3==n?'':'That is not a perfect cube. Try 12,167, 54,872 or 474,552.',
 steps(n){const r=Math.round(Math.cbrt(n)),m=Math.floor(n/1000),t=Math.floor(r/10),mp={0:0,1:1,8:2,7:3,4:4,5:5,6:6,3:7,2:8,9:9};return[[`∛${cm(n)}`,`Every digit has its own cube ending, so the last digit gives the game away.`],[`Ends in ${n%10}: root ends in <b>${mp[n%10]}</b>`,`For cubes, 2 and 8 swap, 3 and 7 swap, and every other last digit stays the same.`],[`Drop the last three digits: ${m}`,`Now ignore the last three digits.`],[`${t}³ = ${t**3} fits, ${t+1}³ = ${(t+1)**3} does not`,`Find the biggest cube that fits into what is left. Its root is the tens digit.`],[`= <b>${r}</b>`,`Check: ${r} × ${r} × ${r} = ${cm(n)}.`]]},
 why:`The cubes of 0 to 9 all end in different digits, so the last digit of a cube fixes the last digit of its root. The leading digits fix the tens digit because (10t)³ = 1000t³.`,
 gen(){const r=rnd(11,99);return nq(`∛${cm(r**3)}`,r,`Last digit ${r**3%10} points to ${r%10}. ${cm(Math.floor(r**3/1000))} holds ${Math.floor(r/10)}³.`)}},
{id:'esqrt',src:SM,cat:'Roots',t:'Estimate any square root',when:'The number is not a perfect square and you need a quick decimal.',use:['expo'],inp:[['Number',50,2,999]],
 steps(n){const a=Math.round(Math.sqrt(n))||1,e=a+(n-a*a)/(2*a);return[[`√${n} ≈ ?`,`Start from the nearest perfect square.`],[`Nearest: ${a}² = ${a*a}`,`${a*a} is the closest perfect square, so the answer is near ${a}.`],[`${a} + (${n} − ${a*a}) ÷ (2 × ${a})`,`Adjust by the gap, divided by twice your starting number.`],[`≈ <b>${e.toFixed(2)}</b>`,`The true value is ${Math.sqrt(n).toFixed(2)}. Close enough for most problems.`]]},
 why:`(a + h)² = a² + 2ah + h². If h is small, h² is tiny and can be ignored, which leaves h ≈ (n − a²) ÷ 2a.`,
 gen(){let n;do n=rnd(10,200);while(Number.isInteger(Math.sqrt(n)));const a=Math.round(Math.sqrt(n));return nq(`Estimate √${n} to two decimal places, starting from the nearest perfect square.`,+(a+(n-a*a)/(2*a)).toFixed(2),`${a} + (${n} − ${a*a}) ÷ ${2*a}.`)}},
{id:'divis',src:SM,cat:'Division and divisibility',t:'Divisibility rules for 2 to 11',when:'You want to know whether a number divides exactly, before doing any division. Useful for simplifying fractions.',use:['hcf','frac'],inp:[['Number',4356,10,999999],['Divide by (2 to 11, not 7)',11,2,11]],
 ok:(n,d)=>d==7?'For 7, use the trick called "Test for 7, 13 or 19".':'',
 steps(n,d){const[q,c]=divRule(n,d),y=n%d==0;return[[`Is ${cm(n)} divisible by ${d}?`,`You can tell without dividing.`],[`Rule for ${d}`,q],[c,`Work it out for this number.`],[`<b>${y?'Yes':'No'}</b>: ${y?`${cm(n)} = ${d} × ${cm(n/d)}`:`remainder ${n%d}`}`,y?`It passes the test, so it divides exactly.`:`It fails the test, so it does not divide exactly.`]]},
 why:`Each rule comes from place value. For example 10, 100 and 1,000 each leave remainder 1 when divided by 3 or 9, so only the digit sum matters. And 100 is a multiple of 4, so only the last two digits matter for 4.`,
 gen(){const d=pick([3,4,6,8,9,11]),n=rnd(0,1)?d*rnd(30,900):rnd(200,9000);return yn(`Is ${cm(n)} divisible by ${d}?`,n%d==0,divRule(n,d)[1]+'.')}},
{id:'osc',src:SV,cat:'Division and divisibility',t:'Test for 7, 13 or 19',sutra:'Veshtanam',mean:'By osculation',when:'Checking whether a number divides by 7, 13 or 19, which have no simple school rule.',use:['hcf'],inp:[['Number',3416,10,999999],['Divide by (7, 13 or 19)',7,7,19]],
 ok:(n,d)=>OSC[d]?'':'The second number must be 7, 13 or 19.',
 steps(n,d){const{st,x}=oscChain(n,d),y=x%d==0;return[[`Is ${cm(n)} divisible by ${d}?`,`Each of these divisors has a helper number. For ${d} it is ${OSC[d]}.`],[`Last digit × ${OSC[d]}, add to the rest`,`Chop off the last digit, multiply it by ${OSC[d]}, and add it to what is left. Repeat until the number is small.`],[st.join('<br>')||`${n} is already small`,`Each step keeps the same answer to the question, yes or no.`],[`${x} ${y?'= '+d+' × '+x/d:'is not a multiple of '+d}`,`Now the number is small enough to recognise.`],[`<b>${y?'Yes':'No'}</b>`,y?`So ${cm(n)} is divisible by ${d}.`:`So ${cm(n)} is not divisible by ${d}.`]]},
 why:`5 × 10 = 50 leaves remainder 1 when divided by 7. So multiplying a number by 5 moves its last digit up beside the rest without changing whether 7 divides it. For 13 the helper is 4 (40 = 39 + 1) and for 19 it is 2 (20 = 19 + 1).`,
 gen(){const d=pick([7,13,19]),n=rnd(0,1)?d*rnd(15,400):rnd(150,5000),c=oscChain(n,d);return yn(`Is ${cm(n)} divisible by ${d}?`,n%d==0,`${c.st.join('; ')||n}. End with ${c.x}.`)}},
{id:'pctswap',src:SM,cat:'Percent and money',t:'Swap the percent',when:'The percent is awkward but the other number would make an easy percent, such as 4% of 75 or 16% of 25.',use:['pct'],inp:[['Percent',4,1,100],['Of this number',75,1,1000]],
 steps(p,n){return[[`${p}% of ${n}`,`This looks awkward.`],[`= ${n}% of ${p}`,`Swap the two numbers. The answer is exactly the same.`],[`= <b>${f4(p*n/100)}</b>`,`Choose whichever version is easier to work out.`]]},
 why:`p% of n is p × n ÷ 100, and n% of p is n × p ÷ 100. Multiplication does not care about order.`,
 gen(){const n=pick([25,50,75,20]),p=4*rnd(1,12);return nq(`${p}% of ${n}`,p*n/100,`Same as ${n}% of ${p}.`)}},
{id:'pct10',src:SM,cat:'Percent and money',t:'Build any percent from 10% and 1%',when:'Tips, discounts and tax in your head.',use:['pct','profit'],inp:[['Percent',17,1,99],['Of this number',240,10,5000]],
 steps(p,n){const t=Math.floor(p/10),u=p%10;return[[`${p}% of ${cm(n)}`,`Two easy building blocks give you any percent.`],[`10% = ${f4(n/10)}<br>1% = ${f4(n/100)}`,`Slide the decimal point one place for 10 percent and two places for 1 percent.`],[`${t} × ${f4(n/10)} + ${u} × ${f4(n/100)}`,`${p} percent is ${t} lots of 10 percent and ${u} lots of 1 percent.`],[`= <b>${f4(p*n/100)}</b>`,`Add them up.`]]},
 why:`Percent means hundredths, and p% = (10% × tens digit) + (1% × ones digit). Dividing by 10 or 100 only moves the decimal point.`,
 gen(){const p=pick([11,12,15,21,30,35,45,60]),n=pick([40,80,120,200,300,500]);return nq(`${p}% of ${n}`,p*n/100,`10% is ${n/10} and 1% is ${f4(n/100)}.`)}},
{id:'succ',src:SE,cat:'Percent and money',t:'Two percent changes in a row',when:'A price changes by one percent and then by another. Common in SAT and Indian entrance exam questions.',use:['pct','profit'],inp:[['First change %',20,-90,200],['Second change %',-10,-90,200]],
 steps(a,b){const c=x=>x<0?`${-x}% down`:`${x}% up`,net=a+b+a*b/100;return[[`${c(a)}, then ${c(b)}`,`Two changes in a row do not simply add.`],[`Net = a + b + (a × b) ÷ 100`,`Add the two changes, then add their product divided by 100. Use a minus sign for a fall.`],[`${pn(a)} + ${pn(b)} + ${pn(a*b/100)} = <b>${mn(f4(net))}%</b>`,`That is the overall change.`],[`Check: 100 → ${f4(100+a)} → ${f4((100+a)*(100+b)/100)}`,`Start with 100 and apply both changes. It matches.`]]},
 why:`(1 + a/100)(1 + b/100) = 1 + (a + b + ab/100)/100. The extra ab/100 is the second percent acting on the first change.`,
 gen(){const a=pick([10,20,25,50]),b=pick([-10,-20,10,20,-50]);return nq(`A price goes up ${a}% and then ${b<0?'down '+(-b):'up '+b}%. What is the overall percent change? Use a minus sign for a fall.`,a+b+a*b/100,`${a} + (${mn(b)}) + (${mn(a*b/100)}).`)}},
{id:'r72',src:SM,cat:'Percent and money',t:'Rule of 72: how long to double',when:'Estimating how many years compound interest takes to double your money.',use:['interest'],inp:[['Interest rate % per year',8,1,36]],
 steps(r){return[[`Money doubles at ${r}% in ? years`,`There is a famous shortcut for this.`],[`72 ÷ ${r} ≈ <b>${f4(72/r)} years</b>`,`Divide 72 by the interest rate.`],[`Exact answer: ${(Math.log(2)/Math.log(1+r/100)).toFixed(2)} years`,`The exact value needs logarithms. The rule of 72 gets very close for everyday rates.`]]},
 why:`Doubling means (1 + r/100)ⁿ = 2. For small rates this gives n ≈ 69.3 ÷ r. Using 72 corrects for typical rates and divides neatly by 2, 3, 4, 6, 8, 9 and 12.`,
 gen(){const r=rnd(2,24);return nq(`Using the rule of 72, about how many years does money take to double at ${r}% compound interest?`,72/r,`72 ÷ ${r}.`)}},
{id:'ci2',src:SE,cat:'Percent and money',t:'Compound minus simple interest for 2 years',when:'A question asks for the difference between compound and simple interest over 2 years.',use:['interest'],inp:[['Principal',5000,100,100000],['Rate % per year',10,1,30]],
 steps(P,r){const d=P*r*r/10000;return[[`P = ${cm(P)}, R = ${r}%, 2 years`,`How much more does compound interest pay than simple interest?`],[`Difference = P × (R ÷ 100)²`,`For exactly two years there is a one-line formula.`],[`${cm(P)} × (${r/100})² = <b>${f4(d)}</b>`,`Square the rate as a decimal and multiply by the principal.`],[`Check: simple ${f4(2*P*r/100)}, compound ${f4(P*(1+r/100)**2-P)}`,`Work both out the long way and subtract. Same answer.`]]},
 why:`P(1 + r)² − P = 2Pr + Pr². Simple interest for two years is 2Pr, so the difference is Pr²: the interest earned on the first year's interest.`,
 gen(){const P=pick([1000,2000,5000,10000]),r=pick([4,5,10,20]);return nq(`Find the difference between compound and simple interest on ${cm(P)} at ${r}% per year for 2 years.`,P*r*r/10000,`${cm(P)} × (${r/100})².`)}},
{id:'gauss',src:SM,cat:'Sequences and patterns',t:'Add 1 to n, or the first n odd numbers',when:'Adding a long run of counting numbers or odd numbers.',use:['ap'],inp:[['n',100,2,1000]],
 steps(n){return[[`1 + 2 + 3 + … + ${n}`,`Adding these one by one would take ages.`],[`${n} × ${n+1} ÷ 2 = <b>${cm(n*(n+1)/2)}</b>`,`Pair the first with the last, the second with the second last, and so on. Every pair makes ${n+1}.`],[`First ${n} odd numbers: 1 + 3 + 5 + …`,`A bonus pattern.`],[`= ${n}² = <b>${cm(n*n)}</b>`,`The first n odd numbers always add up to n squared.`]]},
 why:`Both are arithmetic progressions, so sum = n ÷ 2 × (first + last). For 1 to n that is n(n + 1) ÷ 2. For odd numbers the last term is 2n − 1, giving n ÷ 2 × 2n = n².`,
 gen(){const n=rnd(8,60);return rnd(0,1)?nq(`1 + 2 + 3 + … + ${n} = ?`,n*(n+1)/2,`${n} × ${n+1} ÷ 2.`):nq(`What is the sum of the first ${n} odd numbers?`,n*n,`${n}².`)}},
{id:'cyc',src:SE,cat:'Sequences and patterns',t:'Last digit of a big power',when:'A question asks for the units digit of something like 7¹⁰⁰.',use:['expo'],inp:[['Base',7,2,99],['Exponent',100,1,999]],
 steps(a,n){const u=a%10,cy=[u];for(;;){const x=cy[cy.length-1]*u%10;if(x==cy[0])break;cy.push(x)}const L=cy.length,p=(n-1)%L;return[[`Last digit of ${a}<sup>${n}</sup>`,`The number itself is enormous, but its last digit is easy.`],[`Only the last digit ${u} matters`,`The last digit of a product depends only on the last digits you multiply.`],[`Powers of ${u} end in ${cy.join(', ')}, then repeat`,`The last digits go round in a cycle of length ${L}.`],[`${n} ÷ ${L} leaves remainder ${n%L}`,`Find where the exponent lands in the cycle. A remainder of 0 means the last place in the cycle.`],[`Last digit = <b>${cy[p]}</b>`,`Read it off the cycle.`]]},
 why:`Multiplying only ever changes the last digit according to the last digits involved, and there are only ten possible last digits, so the pattern must repeat. Every cycle has length 1, 2 or 4.`,
 gen(){const a=pick([2,3,4,7,8,9,12,13]),n=rnd(5,60);let x=1;for(let i=0;i<n;i++)x=x*(a%10)%10;return nq(`What is the last digit of ${a}<sup>${n}</sup>?`,x,`The last digits of powers of ${a%10} repeat in a short cycle.`)}}
);
V.forEach(v=>VT[v.id]=v);

/* ---------- ten solved examples with a refresh button ---------- */
function examples(host,gen){
  const draw=()=>{const seen=new Set(),rows=[];for(let k=0;rows.length<10&&k<80;k++){const q=gen();if(seen.has(q.q))continue;seen.add(q.q);rows.push(`<li><span>${q.q}</span> <b class="exa">${ansText(q.a)}</b><small>${q.why||''}</small></li>`)}
    host.innerHTML=`<ol class="exl">${rows.join('')}</ol><button class="btn ghost" data-ex="1">Show 10 new examples</button>`};
  host.onclick=e=>{if(e.target.dataset.ex)draw()};draw()}

/* ---------- student account: Claude sign-in when available, this browser otherwise ---------- */
const acct={mode:'wait',doc:null,synced:false,err:false,sb:null,uid:null,email:''};
const SBCONF=!!(CONFIG.supabaseUrl&&CONFIG.supabaseAnonKey);
let entered=!!P.nick&&!SBCONF,wt,writing=false,dirty=false;
function push(){if(!acct.synced)return;dirty=true;clearTimeout(wt);wt=setTimeout(flush,900)}
async function flush(){if(writing||!dirty||!acct.synced)return;writing=true;dirty=false;
  try{await acct.doc.set({stars:P.stars,seen:P.seen,last:P.last,nick:P.nick,grade:P.grade,days:P.days||[],updated:Date.now()})}catch(e){acct.synced=false;acct.err=true;acctChanged()}
  writing=false;if(dirty)flush()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const hasLocal=()=>!!(Object.keys(P.stars).length||Object.keys(P.seen).length||P.nick);
function mergeCloud(d){d=d&&typeof d=='object'?d:{};
  for(const k in d.stars||{})if(typeof d.stars[k]=='number'&&!(P.stars[k]>=d.stars[k]))P.stars[k]=Math.max(0,Math.min(5,Math.round(d.stars[k])));
  for(const k in d.seen||{})P.seen[k]=1;
  if(typeof d.nick=='string'&&d.nick)P.nick=d.nick.slice(0,20);
  if(+d.grade>=1&&+d.grade<=12)P.grade=+d.grade;
  if(typeof d.last=='string'&&TOP[d.last])P.last=d.last;
  if(Array.isArray(d.days))P.days=[...new Set([...(P.days||[]),...d.days.filter(x=>/^\d{4}-\d\d-\d\d$/.test(x))])].sort().slice(-90);
  saveLocal()}
/* Supabase mode: used only when CONFIG is filled in and the page is not running inside Claude */
const loadScript=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('script'));document.head.appendChild(s)});
function sbFail(){acct.err=true;acct.synced=false;if(acct.uid){acct.mode='sb';entered=!!P.nick}else acct.mode='guest';route()}
async function initSB(){
  try{await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js');
    const sb=acct.sb=window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseAnonKey);
    const on=async session=>{
      if(!session){if(acct.mode=='sb-out')return;if(acct.uid){P={stars:{},seen:{},last:'',nick:'',grade:0};saveLocal()}acct.uid=null;acct.synced=false;acct.mode='sb-out';entered=false;route();return}
      if(acct.uid==session.user.id)return;acct.uid=session.user.id;acct.email=session.user.email||'';
      try{if(localStorage.getItem('mathyatra-uid')!==acct.uid)P={stars:{},seen:{},last:'',nick:'',grade:0};localStorage.setItem('mathyatra-uid',acct.uid)}catch(e){}
      const r=await sb.from('progress').select('data').eq('user_id',acct.uid).maybeSingle();if(r.error)throw r.error;
      const local=hasLocal();mergeCloud(r.data&&r.data.data);
      acct.doc={set:d=>sb.from('progress').upsert({user_id:acct.uid,data:d,updated_at:new Date().toISOString()}).then(x=>{if(x.error)throw x.error})};
      acct.err=false;acct.synced=true;acct.mode='sb';entered=!!P.nick;route();if(local)push()};
    const{data}=await sb.auth.getSession();await on(data.session);
    sb.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>on(session).catch(sbFail),0)});
  }catch(e){sbFail()}}
function signin(){
  app.innerHTML=`<section class="card gate"><div class="bubble">${PI_SVG}<p>Welcome to MathYatra! Sign in and I will remember your stars and where you stopped, on any device.</p></div>
  <h1>Sign in to start learning</h1><p class="cta"><button class="btn" id="sgoogle">Continue with Google</button></p>
  <form id="smail" class="gf"><label for="semail">Or use an email address<input id="semail" type="email" required autocomplete="email"></label><button class="btn ghost">Email me a sign-in link</button></form>
  <p class="q-note" id="smsg" aria-live="polite">No password to remember. A parent or teacher can sign in for a young child.</p></section>`;
  const back=location.origin+location.pathname,msg=t=>{$('#smsg').textContent=t};
  $('#sgoogle').onclick=async()=>{msg('Opening Google…');const r=await acct.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:back}}).catch(e=>({error:e}));if(r.error)msg('Google sign-in could not start. Check that the Google provider is switched on in your Supabase project.')};
  $('#smail').onsubmit=async e=>{e.preventDefault();const em=$('#semail').value.trim();if(!em)return;msg('Sending…');const r=await acct.sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:back}}).catch(x=>({error:x}));msg(r.error?'The sign-in link could not be sent. Check the address and try again in a minute.':'A sign-in link is on its way to '+em+'. Open it on this device to come back here signed in.')}}
async function initAcct(){
  if(SBCONF){let n=0;while(!(window.claude&&window.claude.use)&&n++<10)await wait(150);if(!(window.claude&&window.claude.use))return initSB()}
  const done=m=>{if(acct.mode=='wait'||m=='user'){acct.mode=m;acctChanged()}},timer=setTimeout(()=>done('guest'),10000);
  try{let n=0;while(!(window.claude&&window.claude.use)&&n++<20)await wait(150);
    if(!(window.claude&&window.claude.use))throw 0;
    const[user,db]=await Promise.all([window.claude.use('user'),window.claude.use('db')]);if(!user||!db)throw 0;
    const id=await user.id();if(!id)throw 0;
    acct.doc=db.collection('data/users/'+id).doc('progress');
    let snap;for(let k=0;k<4;k++){snap=await acct.doc.get();if(snap.exists||!(snap.metadata&&snap.metadata.fromCache))break;await wait(1500)}
    if(!snap.exists&&snap.metadata&&snap.metadata.fromCache)throw 1;
    const d=snap.exists?(snap.data()||{}):{},local=hasLocal();mergeCloud(d);acct.synced=true;clearTimeout(timer);done('user');if(local)push();
  }catch(e){clearTimeout(timer);acct.err=e===1;done('guest')}}
const acctLine=()=>acct.mode=='wait'?'Checking your sign-in…':acct.mode=='sb'?(acct.synced?'Signed in'+(acct.email?' as '+acct.email:'')+'. Your progress is saved to your account and follows you to any device.':'Signed in, but your saved progress could not be reached. Stars are being kept in this browser for now.'):acct.synced?'You are signed in through Claude, so you need no password. Your progress is saved privately to your account and follows you to any device.':acct.err?'Your account could not be reached just now, so progress is being saved in this browser only.':'No Claude sign-in was found for this visit, so progress is saved in this browser only.';
function acctChanged(){if(SBCONF&&!entered&&acct.mode!='sb-out'&&!P.nick){route();return}if(P.nick&&!entered&&acct.mode!='sb-out'){entered=true;route();return}
  if(!entered){const s=$('#gst'),b=$('#gbtn');if(s)s.textContent=acctLine();if(b)b.textContent=gateBtn();return}
  total();const h=location.hash.slice(1);if(!h||h=='home'||h=='progress')route();else{const s=$('#gst');if(s)s.textContent=acctLine()}}
const gateBtn=()=>acct.synced?'Save my profile and start':acct.mode=='wait'?'Start learning':'Start as a guest';
const gradeOpts=g=>Array.from({length:12},(_,i)=>`<option value="${i+1}" ${g==i+1?'selected':''}>Grade ${i+1}</option>`).join('');
function gate(){
  if(acct.mode=='sb-out')return signin();
  if(SBCONF&&acct.mode=='wait'){app.innerHTML=`<section class="card gate"><div class="bubble">${PI_SVG}<p>One moment. I am checking whether you are signed in.</p></div></section>`;return}
  app.innerHTML=`<section class="card gate"><div class="bubble">${PI_SVG}<p>Hello! I am Professor Pi. Tell me who you are, and I will keep your stars and remember where you stopped.</p></div>
  <h1>Create your student profile</h1><p class="note" id="gst" aria-live="polite">${esc(acctLine())}</p>
  <form id="gform" class="gf"><label for="gnick">First name or nickname<input id="gnick" type="text" maxlength="20" required autocomplete="off" value="${esc(P.nick)}"></label>
  <label for="ggrade">Your grade<select id="ggrade">${gradeOpts(P.grade||3)}</select></label><button class="btn" id="gbtn">${gateBtn()}</button></form>
  <p class="q-note">Use a first name or nickname only. You can open any lesson and go at your own pace. Your grade only decides which lesson is suggested first.</p></section>`;
  $('#gform').onsubmit=e=>{e.preventDefault();const n=$('#gnick').value.trim().slice(0,20);if(!n)return;P.nick=n;P.grade=+$('#ggrade').value;entered=true;saveP();route()}}
const mastered=id=>P.stars[id]>=4;
function nextUp(){const s=!P.grade?1:P.grade<=5?1:P.grade<=7?2:P.grade<=9?3:P.grade<=10?4:P.grade<=11?5:6;return TOPICS.find(t=>t.ph>=s&&!mastered(t.id))||TOPICS.find(t=>!mastered(t.id))}
function goBtn(){const l=TOP[P.last],n=nextUp();return l&&!mastered(l.id)?`<a class="btn" href="#learn-${l.id}">Continue: ${l.t}</a>`:n?`<a class="btn" href="#learn-${n.id}">Next for you: ${n.t}</a>`:`<a class="btn" href="#vedic">Every lesson mastered. Try the speed tricks</a>`}
function welcome(){const m=TOPICS.filter(t=>mastered(t.id)).length;
  return`<section class="card wel"><div><h2>Welcome${P.nick?', '+esc(P.nick):''}</h2><p>${m} of ${TOPICS.length} lessons mastered. A lesson is mastered when you score 4 or 5 stars in its practice.</p><div class="pbar"><i style="width:${m/TOPICS.length*100}%"></i></div></div><div class="cta">${goBtn()}<a class="btn ghost" href="#progress">My progress</a></div></section>`}
function progress(){const m=TOPICS.filter(t=>mastered(t.id)).length,ls=TOPICS.reduce((s,t)=>s+(P.stars[t.id]||0),0),vs=V.reduce((s,v)=>s+(P.stars['v-'+v.id]||0),0);
  const pill=t=>`<span class="nlv l${lvl(t.id)}">${lvIcon(lvl(t.id))}${LV[lvl(t.id)]}</span>`;
  app.innerHTML=`<h1>${P.nick?esc(P.nick)+"'s progress":'My progress'}</h1><p class="note" id="gst">${esc(acctLine())}</p>
  <div class="stat"><div><b>${streak()}</b>day streak</div><div><b>${m} of ${TOPICS.length}</b>skills at Proficient or Mastered</div><div><b>${ls} of ${TOPICS.length*5}</b>lesson stars</div><div><b>${vs} of ${V.length*5}</b>speed drill stars</div></div>
  <p class="cta">${goBtn()}</p>
  ${PHS().map(p=>{const ts=TOPICS.filter(t=>t.ph==p),k=ts.filter(t=>mastered(t.id)).length;return`<section class="phase" style="--pc:var(${PH[p].c})"><div class="phase-h"><span class="pnum">${p}</span><div><small>Phase ${p}, ${PH[p].g}: ${k} of ${ts.length} skills to Proficient</small><h2>${PH[p].n}</h2></div></div><div class="pbar"><i style="width:${k/ts.length*100}%"></i></div>
   <div class="card plist">${ts.map(t=>`<div class="prow"><a href="#learn-${t.id}">${t.t}</a>${pill(t)}<span class="q-stars" aria-label="${P.stars[t.id]||0} of 5 stars">${starStr(P.stars[t.id]||0)}</span></div>`).join('')}</div></section>`}).join('')}
  <section class="card" style="margin-top:40px"><h2>My profile</h2><form id="pform" class="gf"><label for="pnick">First name or nickname<input id="pnick" type="text" maxlength="20" required autocomplete="off" value="${esc(P.nick)}"></label><label for="pgrade">Grade<select id="pgrade">${gradeOpts(P.grade||3)}</select></label><button class="btn">Save profile</button><button type="button" class="btn ghost" id="preset">Erase my stars</button>${acct.mode=='sb'?'<button type="button" class="btn ghost" id="pout">Sign out</button>':''}</form><p class="q-note" id="pmsg" aria-live="polite"></p></section>`;
  $('#pform').onsubmit=e=>{e.preventDefault();const n=$('#pnick').value.trim().slice(0,20);if(!n)return;P.nick=n;P.grade=+$('#pgrade').value;saveP();progress();total();$('#pmsg').textContent='Profile saved.'};
  const po=$('#pout');if(po)po.onclick=()=>{acct.sb.auth.signOut().catch(()=>{})};
  let armed=false;$('#preset').onclick=()=>{if(!armed){armed=true;$('#preset').textContent='Tap again to erase every star';$('#pmsg').textContent='This cannot be undone.';return}P.stars={};P.seen={};P.last='';P.days=[];saveP();progress();total()}}

/* ---------- speed tricks page ---------- */
let vsrc='All';
function vedic(id){const fam=x=>x.src.includes(' and ')?x.src.split(' and '):[x.src],srcs=['All',...CATS.filter(c=>V.some(x=>x.cat==c))],list=V.filter(x=>vsrc=='All'||x.cat==vsrc),v=VT[id]||list[0]||V[0];
  app.innerHTML=`<h1>Speed tricks</h1><p class="lead">${V.length} short methods for working fast, organised by topic. They come from Vedic maths (the 1965 book by the Indian scholar Bharati Krishna Tirtha), the Trachtenberg system, classic mental-math practice and exam coaching shortcuts; each one names its source. Every one shows why it works. Learn the regular method in the lessons first.</p>
  <p class="q-note" style="margin:0 0 6px">Choose a topic:</p><div class="chips" role="group" aria-label="Show tricks for this topic">${srcs.map(s=>`<button class="chip ${s==vsrc?'on':''}" data-src="${s}">${s=='All'?'All topics':s} (${s=='All'?V.length:V.filter(x=>x.cat==s).length})</button>`).join('')}</div>
  <div class="vgrid"><nav class="vlist" aria-label="Speed tricks">${CATS.filter(c=>list.some(x=>x.cat==c)).map(c=>`<h3>${c}</h3>${list.filter(x=>x.cat==c).map(x=>`<a href="#trick-${x.id}" class="${x==v?'on':''}">${x.t}<small>${x.src}</small></a>`).join('')}`).join('')}</nav>
  <article class="card"><p class="meta" style="--pc:var(--p4)">${v.cat}. Source: ${v.src}</p><h2>${v.t}</h2>${v.sutra?`<p class="sutra">${v.sutra}: "${v.mean}"</p>`:''}<p><b>Use it when:</b> ${v.when}</p>
  <form class="vin" id="vform">${v.inp.map((p,i)=>`<label for="vi${i}">${p[0]}<input id="vi${i}" type="number" value="${p[1]}" min="${p[2]}" max="${p[3]}" required></label>`).join('')}<button class="btn">Show the steps</button></form><p class="err" id="verr" aria-live="polite"></p>
  <div id="vfilm"></div>
  <div class="stack"><aside class="callout vd"><h3>Why it works</h3><p>${v.why}</p></aside>
  <p>Used in: ${v.use.map(u=>`<a href="#learn-${u}">${TOP[u].t}</a>`).join(', ')}</p>
  <div><h3>Ten solved examples</h3><div id="vex"></div></div>
  <div><h3>Speed drill</h3><div id="vquiz"></div></div></div></article></div>`;
  const play=vals=>film($('#vfilm'),narr(v.steps(...vals),THOOK[V.indexOf(v)%3],'Now type in your own numbers and try it!'));play(v.inp.map(p=>p[1]));
  $('.chips').onclick=e=>{const s=e.target.dataset.src;if(s){vsrc=s;vedic(s=='All'||VT[id]&&VT[id].cat==s?id:'')}};
  $('#vform').onsubmit=e=>{e.preventDefault();const vals=v.inp.map((p,i)=>Math.round(+$('#vi'+i).value)),er=$('#verr'),bad=v.inp.find((p,i)=>!(vals[i]>=p[2]&&vals[i]<=p[3]));
    if(bad){er.textContent=`${bad[0]} must be between ${mn(bad[2])} and ${cm(bad[3])}.`;return}
    const m=v.ok?v.ok(...vals):'';er.textContent=m;if(!m)play(vals)};
  examples($('#vex'),v.gen);
  quiz($('#vquiz'),v.gen,{key:'v-'+v.id,timed:1,note:'Speed tricks are for your head. No calculator here.',done:total})}
function total(){const s=Object.values(P.stars).reduce((a,b)=>a+b,0);$('#tot').textContent=(P.nick||'My progress')+' ★ '+s}
function route(){hush();if(!entered){gate();total();return}
  const h=location.hash.slice(1)||'home',i=h.indexOf('-'),a=i<0?h:h.slice(0,i),id=i<0?'':h.slice(i+1);let nav='home';
  if(a=='learn'&&TOP[id])lesson(id);else if(a=='vedic'||a=='trick'){vedic(id);nav='vedic'}else if(a=='practice'||a=='drill'){practice(id);nav='practice'}else if(a=='progress'){progress();nav=''}else home();
  $$('[data-nav]').forEach(n=>n.classList.toggle('on',n.dataset.nav==nav));total();
  if(h=='roadmap'){const r=$('#roadmap');r&&r.scrollIntoView()}else window.scrollTo(0,0)}
if(typeof document!='undefined'&&app){addEventListener('hashchange',route);route();initAcct();
  (()=>{const sel=$('#lang'),ls=Object.keys(AUDL).sort((p,q)=>(p!='en')-(q!='en'));if(!AUDL[VO.l])VO.l='en';
    const cover=l=>TOPICS.filter(t=>narr(t.film,...HOOK[t.id]).every(s=>AUDL[l].c[fnv(s[1])])).length;
    sel.innerHTML=ls.map(l=>{const n=cover(l);return`<option value="${l}" ${l==VO.l?'selected':''}>${LNAME[l]||l}${n<TOPICS.length?': '+n+' lessons so far':''}</option>`}).join('');
    if(ls.length<2)sel.parentNode.hidden=true;
    sel.onchange=()=>{VO.l=sel.value;try{localStorage.setItem('mathyatra-voice',JSON.stringify(VO))}catch(_){}hush();route()}})();(async()=>{try{let n=0;while(!(window.claude&&window.claude.use)&&n++<20)await wait(150);if(window.claude&&window.claude.use)TTS=await window.claude.use('tts')}catch(e){}refreshVoiceUI()})();}
