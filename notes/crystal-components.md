# Unique Crystal Components
23 December 2026 · DanielP-clario · preliminary numerical exploration only.

[Catalogue](https://lefttosolve.com/p/Arxiv.1601.03081.crystals_components_unique) · Marco Abrate, Stefano Barbero, Umberto Cerruti and Nadir Murru, [The Biharmonic mean, arXiv:1601.03081](https://arxiv.org/abs/1601.03081), 2016.

The question is whether a crystal n=ab uniquely determines its unordered pair of components. The source paper supplies a divisibility characterization for the odd components a,b>1:
```
(a+1)(b+1) | (ab+1)².
```
Reducing modulo each factor gives the necessary conditions b+1|(a−1)² and a+1|(b−1)². These enable a finite search via the divisors of (a−1)², rather than a two-dimensional grid of candidate components.

In our initial exact scan of smaller component a≤200,000, we checked 100,728 candidate pairs after preliminary filters; 100,701 matched the tested divisibility condition, with no product collision. These are historical exploration counts, not a formal certificate; the old trace is not archived here and the scan does not constrain a beyond the stated limit. The paper's Vieta-type recurrence and the already established catalogue reductions are prior work, not claimed as our own.

**Remaining gap:** no proof that distinct admissible pairs cannot have the same product in the unbounded range. The candidate was not pursued further once A335654 was chosen. No PR or new Lean theorem.
