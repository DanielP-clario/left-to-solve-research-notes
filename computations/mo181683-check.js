// Independent exact divisors sieve. Node.js, no dependencies.
// Number arithmetic below 2^53 for bounded divisors and modular exponentiation;
// quartic expressions and divisibility tests use BigInt.
const lo = 131073, hi = 262144;
const primes = [], sv = new Uint8Array(hi + 4);
for (let p = 2; p <= hi + 2; p++) {
  if (!sv[p]) {
    primes.push(p);
    for (let k = p*p; k <= hi+2; k += p) sv[k] = 1;
  }
}
const rem = Array.from({length: hi-lo+1}, (_,i) => (i+lo)**2+4);
const fac = Array.from({length: rem.length}, () => []);
function modPow(a,e,m) {
  let r = 1;
  while (e) { if (e%2) r=r*a%m; a=a*a%m; e=Math.floor(e/2); }
  return r;
}
function divideAt(h,p) {
  const i=h-lo;
  let e=0;
  while(rem[i]%p===0) { e++; rem[i]/=p; }
  if(e) fac[i].push([p,e]);
}
// A prime divisor of h^2+4 is 2 or 1 mod 4.
for(let h=lo+lo%2;h<=hi;h+=2) divideAt(h,2);
for(const p of primes) if(p%4===1) {
  let g=2;
  while(modPow(g,(p-1)/2,p)!==p-1) g++;
  const a=2*modPow(g,(p-1)/4,p)%p;
  for(const b of [a,p-a])
    for(let h=lo+(b-lo%p+p)%p;h<=hi;h+=p) divideAt(h,p);
}
function fact(n,m) {
  for(const p of primes) {
    if(p*p>n) break;
    let e=0;
    while(n%p===0){e++;n/=p;}
    if(e) m.set(p,(m.get(p)||0)+e);
  }
  if(n>1)m.set(n,(m.get(n)||0)+1);
}
let candidates=0,squareSurvivors=0,fullSurvivors=0;
for(let h=lo;h<=hi;h++){
  const i=h-lo,m=new Map(fac[i]);
  if(rem[i]>1)m.set(rem[i],(m.get(rem[i])||0)+1);
  fact(h-2,m);fact(h+2,m);
  const H=BigInt(h),F=H**4n;
  // Factorization product cross-check: h^4-16=(h-2)(h+2)(h^2+4).
  let prod=1n;
  for(const [p,e] of m) prod*=BigInt(p)**BigInt(e);
  if(prod!==F-16n) throw Error('factor product mismatch: '+h);
  let ds=[1],cap=11*h*h+h;
  for(const [p,e] of m){
    const old=ds.slice();let pp=1;
    for(let j=1;j<=e;j++){
      pp*=p;
      for(const x of old) if(x*pp<cap)ds.push(x*pp);
    }
  }
  for(const s of ds){
    if(s<h+4||(s-h)%2) continue;
    const d=(s-h)/2;
    if(d<2||2*d>=11*h*h) continue;
    const r=BigInt(3*d+h);
    if((F-81n)%r!==0n)continue;
    candidates++;
    if((F-81n-4n*r*H**3n)%(r*r)!==0n)continue;
    squareSurvivors++;
    if((BigInt(d)**4n-1n)%(4n*r*r*BigInt(s))===0n) fullSurvivors++;
  }
}
console.log({lo,hi,candidates,squareSurvivors,fullSurvivors});
if(candidates!==254||squareSurvivors!==0||fullSurvivors!==0) throw Error('unexpected counts');
