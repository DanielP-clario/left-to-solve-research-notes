// Exact bounded replay of the A357961 exploratory checks. Node.js, no dependencies.
// Usage: node computations/a357961-check.js
'use strict';
const assert = require('node:assert/strict');
const LIMIT=2**22+1000;
const a=new Uint32Array(LIMIT+1), free=[];
let next=2,max=1; a[1]=1;
const cuts=[1];
function wt(x){let k=0;while(x){x&=x-1;k++}return k}
for(let n=2;n<=LIMIT;n++){
  const k=wt(a[n-1]);
  while(free.length<k) free.push(next++);
  a[n]=free.splice(k-1,1)[0];
  max=Math.max(max,a[n]);
  if(max===n)cuts.push(n);
}
function orbit(i){
  let x=i,steps=0,peak=i;
  do{x=a[x];steps++;peak=Math.max(peak,x);}while(x>i&&x<=LIMIT);
  return {returned:x<=i,end:x,steps,peak};
}
let checked=0,maxSteps=0,maxPeak=0;
for(let m=7;m<=22;m++){
  const X=2**m,lo=X-Math.floor(Math.log2((m+3)**2))+1,hi=X+(m+1)*(m+2);
  let yes=0,no=0;
  for(let i=lo;i<=hi;i++){
    const o=orbit(i);
    if(o.returned){yes++;if(m<=21){maxSteps=Math.max(maxSteps,o.steps);maxPeak=Math.max(maxPeak,o.peak)}}
    else no++;
  }
  console.log({m,lo,hi,returned:yes,outsidePrefix:no});
  if(m<=21){assert.equal(no,0);checked+=yes;}
  else{assert.equal(yes,415);assert.equal(no,146);}
}
assert.equal(checked,3994);assert.equal(maxSteps,1440419);assert.equal(maxPeak,4194368);
assert.deepEqual(cuts,[1,2,3,9,10,18]);
const witness=orbit(510);
assert.deepEqual(witness,{returned:true,end:498,steps:2223,peak:4098});
console.log({checked,maxSteps,maxPeak,cuts,witness});
for(const N of [512,1024,2048,4096]){
  const images=new Set(a.slice(1,N+1));
  let holes=0,escapes=0;for(let i=1;i<=N;i++){if(!images.has(i))holes++;if(a[i]>N)escapes++;}
  assert.equal(holes,4);assert.equal(escapes,4);
  console.log({N,holes,escapes});
}
