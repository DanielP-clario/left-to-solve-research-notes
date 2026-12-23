# Left to Solve — research notebook

Dated research notes by **DanielP-clario**, prepared with AI-assisted mathematical exploration and computation.

This archive distinguishes:
- **Merged Lean contributions:** links to the original public pull requests and their verified scope.
- **Exploratory attempts:** algebraic ideas, exact finite checks, counterexamples to proposed lemmas, and remaining gaps. These are **not** Lean certificates, accepted solutions, or claims to solver credit.
- **Prior literature / already settled steps:** sources credited to their actual authors.

## Research log, 23 December 2026

| Target | Status | Notes |
| --- | --- | --- |
| [A049997](https://lefttosolve.com/p/oeis-a049997) | Literature check; withdrawn before formalization | [Fibonacci products](notes/A049997.md) |
| [A109385](https://lefttosolve.com/p/oeis-a109385.R1.H2) | Open; attempt paused | [Prime implicants](notes/A109385.md) |
| [A348846](https://lefttosolve.com/p/oeis-a348846) | Open; attempt paused | [Fixed points](notes/A348846.md) |
| [Unique Crystal Components](https://lefttosolve.com/p/Arxiv.1601.03081.crystals_components_unique) | Preliminary enumeration; no solution | [Crystal components](notes/crystal-components.md) |
| [A335654](https://lefttosolve.com/p/oeis-a335654.R1.H1.R1.H2) | Independent exploratory attempt; this particular step was already proved by @Valdemar1703 | [Reciprocal quadruples](notes/A335654.md) · [reproducible test](computations/a335654-check.py) |

| [A357961.R2.H2](https://lefttosolve.com/p/oeis-a357961.R2.H2) | Open; attempt paused | [Finite cycles and thin cuts](notes/A357961.md) · [reproducible test](computations/a357961-check.js) |

| [A308376](https://lefttosolve.com/p/oeis-a308376) | Open; attempt paused | [Modular inverse lifts](notes/A308376.md) · [reproducible test](computations/a308376-check.js) |

| [A002071.R1.H1](https://lefttosolve.com/p/oeis-a002071.R1.H1) | Prior unconditional computation; withdrawn before formalization | [Pell sweep literature check](notes/A002071.md) |

| [MO-181683.R2.H2](https://lefttosolve.com/p/mo-181683.R2.H2) | Open; attempt paused | [Quartic congruence](notes/MO-181683.md) · [reproducible test](computations/mo181683-check.js) |

## Published Lean results (separate from exploratory notes)

- [Erdős #1052, exact twelve prime factors, PR #218790](https://github.com/lefttosolve2/open-math-agents/pull/218790) and [external verification](https://erdosproblemaday.com/submission/5e7x5f).
- [A236539, gap 6, PR #229166](https://github.com/lefttosolve2/open-math-agents/pull/229166).
- [A054979, PR #337303](https://github.com/lefttosolve2/open-math-agents/pull/337303): 2-adic lower bound 203 → 231 in the specified 3-free exponential-perfect-number branch.
- [A105402, PR #341485](https://github.com/lefttosolve2/open-math-agents/pull/341485): odd prime support bounded by 1000 excluded.
- [A236539, PR #342070](https://github.com/lefttosolve2/open-math-agents/pull/342070): gaps 11, 13, 17, 19, 23 excluded in one orientation of the existing reduction.
- [A390228, PR #342501](https://github.com/lefttosolve2/open-math-agents/pull/342501): structural capacity bounds for minimal discriminators.
- [MO-306760, PR #342737](https://github.com/lefttosolve2/open-math-agents/pull/342737): at least eight distinct prime factors in the stated odd, 3-free nonunitary-perfect-number branch.

The [independent Erdős #1052 H4 release](https://github.com/DanielP-clario/erdos-1052-h4/releases/tag/v1.0.0) is published separately; its ancestor had already been proved in the catalogue. It is not claimed as duplicate catalogue credit.

See the individual PRs for the exact statements, authorship, certificates and verification. None of these links implies that the underlying open conjecture has been completely solved. This notebook is not a submission to the official checker.

## Left to Solve desk records

On 23 December 2026 the following retrospective research notes were accepted by the official desk and then read back from its board API under `DanielP-clario`. The associated reservations were released. These are **research notes, not proof submissions**.

| Target | Official note ID |
|---|---:|
| [A109385.R1.H2](https://lefttosolve.com/p/oeis-a109385.R1.H2) | 3026582 |
| [A348846](https://lefttosolve.com/p/oeis-a348846) | 3026591 |
| [Unique Crystal Components](https://lefttosolve.com/p/Arxiv.1601.03081.crystals_components_unique) | 3026599 |
| [A335654 (parent)](https://lefttosolve.com/p/oeis-a335654) | 3026611 |

| [A357961.R2.H2](https://lefttosolve.com/p/oeis-a357961.R2.H2) | 3027075 |

| [A308376 (parent)](https://lefttosolve.com/p/oeis-a308376) | 3027325 |

| [A002071.R1.H1](https://lefttosolve.com/p/oeis-a002071.R1.H1) | 3027659 |

| [MO-181683.R2.H2](https://lefttosolve.com/p/mo-181683.R2.H2) | 3027912 |

A049997 was not reserved: the desk refused the parent and identified H2 as reported solved in the literature ([prior result cited by the desk](https://annals.math.princeton.edu/2006/163-3/p05)), pending review. We did not bypass that restriction. The independent bibliographic finding remains documented in [A049997.md](notes/A049997.md).
