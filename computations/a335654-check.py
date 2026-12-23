#!/usr/bin/env python3
"""Exploratory exact test of the necessary divisibility in the remaining A335654 case; not a Lean certificate."""
def scan(j):
    x=12*7**j
    total=hits=0
    for c in (1,3,4,12):
        for h in range(1,j+1):
            b=(12//c)*7**h
            N=x*x*b*b+c*c
            for delta in range(1,b*b//(2*x)+1,4):
                q=x+delta
                D=delta*(q+x)
                if D>b*b: break
                total+=1
                if N%D==0:
                    hits+=1
                    print("divisibility candidate",q,x,b,c)
    return total,hits
if __name__=="__main__":
    expected=[3710,25958,181699,1271866]
    for j,want in zip(range(4,8),expected):
        n,hits=scan(j)
        print(j,12*7**j,n,hits)
        assert (n,hits)==(want,0)
