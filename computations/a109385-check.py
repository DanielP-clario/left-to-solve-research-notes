#!/usr/bin/env python3
"""Check the small Shannon-inequality counterexample and compression example."""
from itertools import product

def primes(n, mask):
    truth={i for i in range(2**n) if (mask>>i)&1}
    cubes={}
    for p in product((0,1,2),repeat=n):
        points={x for x in range(2**n) if all(t==2 or ((x>>j)&1)==t for j,t in enumerate(p))}
        if points<=truth: cubes[p]=points
    return {p for p,points in cubes.items() if not any(points<other for other in cubes.values())}

def mask(*points):
    return sum(1<<int(p,2) for p in points)

if __name__=="__main__":
    assert len(primes(3,mask("010","101")))==2
    assert len(primes(3,mask("010","110")))==1
    A,B,C=primes(3,126),primes(3,127),primes(3,126&127)
    counts=(len(A),len(B),len(C),len(A&B),len(A|B|C))
    print("slice counts, overlap, exact union:", counts)
    assert counts==(6,3,6,0,9)
    assert len(primes(4,126|(127<<8)))==9
