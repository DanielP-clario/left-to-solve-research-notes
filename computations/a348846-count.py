#!/usr/bin/env python3
"""Counts of guaranteed even triggers and p-column positions at p^3."""
from math import isqrt
from bisect import bisect_right
def primes(n):
    sieve=bytearray(b'\x01')*(n+1)
    sieve[:2]=b'\x00\x00'
    for k in range(2,isqrt(n)+1):
        if sieve[k]: sieve[k*k:n+1:k]=b'\x00'*(((n-k*k)//k)+1)
    return [k for k,s in enumerate(sieve) if s]
def count(p):
    P=primes(p*p)
    C=p*p-sum(p*p//q for q in P if q>p)
    E=0
    for k in range(1,isqrt(p)//2+2):
        t=2*k*p
        hi=(p**3-1)//t
        if hi<=t: break
        E+=bisect_right(P,hi)-bisect_right(P,t)
    return E,C
if __name__=="__main__":
    E,C=count(227)
    print("p=227, E=",E,"C=",C,"ratio=",E/C)
