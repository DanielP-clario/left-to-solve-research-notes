// Exact bounded replay of the A308376 inverse-sum test.
// Node.js, no dependencies. Usage: node computations/a308376-check.js
'use strict';
const assert=require('node:assert/strict');
const LIMIT=10000000;
function isqrt(n){let r=Math.floor(Math.sqrt(n));while((r+1)*(r+1)<=n)r++;while(r*r>n)r--;return r}
const S=new Uint8Array(LIMIT+1).fill(1);S[0]=S[1]=0;
for(let i=2;i*i<=LIMIT;i++)if(S[i])for(let j=i*i;j<=LIMIT;j+=i)S[j]=0;
function pow(a,n,p){let r=1;a=(a%p+p)%p;while(n){if(n%2)r=r*a%p;n=Math.floor(n/2);if(n)a=a*a%p}return r}
function feasible(p,s){
  const d=Math.abs(s-p),r=((d*d-4)%p+p)%p;
  if(r&&pow(r,(p-1)/2,p)!==1)return false;
  for(let c=0;4*(c*p+1)<=d*d;c++){
    const D=d*d-4*(c*p+1),q=isqrt(D);
    if(q*q===D&&(d-q)%2===0&&d>q)return false;
  }
  return true;
}
const sq=t=>t*t,tri=t=>t*(t+1)/2;
const excluded=new Set([2,5,7,11,43,79]);
function nearest(p,T,base){
  let i=base,j=base+1;
  while(i>=1||T(j)<=2*p-2){
    let lo=i>=1?T(i):-Infinity,hi=T(j),s;
    if(p-lo<=hi-p){s=lo;i--}else{s=hi;j++}
    if(s<2||s>2*p-2)continue;
    if((s-p)*(s-p)>3600*p)break;
    if(feasible(p,s))return s;
  }
}
function checkDirect(p,T){
  for(let i=1;T(i)<=2*p-2;i++){
    const s=T(i);
    for(let k=1;k<p;k++){
      const m=s-k;
      if(m>=1&&m<p&&k*m%p===1)return true;
    }
  }
  return false;
}
for(let p of [2,3,5,7,11,13,17,43,79]){
  assert.equal(checkDirect(p,sq),!excluded.has(p));
  if(p>18)assert.equal(checkDirect(p,tri),true);
}
const out={square:{count:0,witness:null},tri:{count:0,witness:null}};
for(let p=19;p<=LIMIT;p++)if(S[p]){
  for(let [name,T,base] of [["square",sq,isqrt(p)],["tri",tri,Math.floor((isqrt(8*p+1)-1)/2)]]){
    if(name==="square"&&excluded.has(p))continue;
    const o=out[name];o.count++;
    const q=nearest(p,T,base);assert.notEqual(q,undefined,"missing p="+p+" "+name);
    const d=Math.abs(q-p);
    if(!o.witness||BigInt(d)*BigInt(d)*BigInt(o.witness.p)>BigInt(o.witness.d)*BigInt(o.witness.d)*BigInt(p))o.witness={p,q,d};
  }
}
assert.deepEqual(out.square,{count:664570,witness:{p:6752219,q:6812100,d:59881}});
assert.deepEqual(out.tri,{count:664572,witness:{p:1884523,q:1902225,d:17702}});
for(let [p,s,k,m] of [[6752219,6812100,2370218,4441882],[1884523,1902225,1851995,50230],[725639,743044,72502,670542]]){
  assert(k>0&&k<p&&m>0&&m<p&&k+m===s&&k*m%p===1);
}
let ss=0;for(let x=1;x<13;x++){const t=(x+pow(x,11,13))%13;ss+=t===0?0:pow(t,6,13)===1?1:-1}
assert.equal(ss,6);
console.log(out);
console.log("small cases, exact witnesses, and character sum at p=13 checked");
