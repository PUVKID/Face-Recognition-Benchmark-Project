# Round 3 · Face-model research viewer

[한국어](../../1단계/3차/docs/차수설명.md)

<a id="reading-level-1"></a>

## LEVEL 1 - Beginner

**UI improvements and research outcomes are distinct.**

| Item | Implementation and behavior | Evidence and limit |
|---|---|---|
| Purpose | Improve the viewer for face-model research status | No new training, face originals or GPU evaluation |
| Navigation | Overview, models/benchmarks, downloads, techniques/settings and logs | Navigation and next-step selection do not start an experiment |
| Display | White/mint palette, Nanum Gothic Bold700, persistent light/dark mode | Retain unmeasured values, failures and stale-observation warnings |

<a id="reading-level-2"></a>

## LEVEL 2 - Explorer

**UI improvements and research outcomes are distinct.**

| Item | Implementation and behavior | Evidence and limit |
|---|---|---|
| Input | Allowed state and logs from stage-1 revision-2 benchmark.status | Reuse read_public_status, log_tail and json_bytes |
| Flow | Allowed state/logs → loopback Python API → React display | Three-second refresh; separate direct measurements from author-reported metrics |
| 3D guide | Preserve Workflow task flow and stage selection | Motion is not measured performance or completion evidence |

<a id="reading-level-3"></a>

## LEVEL 3 - Practitioner

**UI improvements and research outcomes are distinct.**

| Item | Implementation and behavior | Evidence and limit |
|---|---|---|
| Dependencies | React19.3.1, Three0.187.0, Vite8.3.5 and Astryx0.7.17 | Declared in package.json; environments and models are not copied |
| Run | Build the frontend, then run server.py --port 8882 | The Python status adapter reads sibling stage-1 revision 2 |
| Theme generation | Call the Rust compiler under ASTRYX_SHARED_ROOT once per light/dark mode | Generated CSS is included; regeneration has explicit external-tool prerequisites |

<a id="reading-level-4"></a>

## LEVEL 4 - Advanced

**UI improvements and research outcomes are distinct.**

| Item | Implementation and behavior | Evidence and limit |
|---|---|---|
| Boundary | Loopback Host, static root, reject hidden paths, links and traversal | Read status and allowed logs without research control |
| Log query | Unknown keys, duplicates, malformed inputs and invalid ranges return400 | Separate from successful200 reads |
| Async behavior | Test source changes, late responses, aborts and failures in useLogs | Synthetic regression controls only React lifecycle, time and network |
| Accessibility | 44px controls, 2px focus, keyboard support, reduced motion and internal table scrolling | Preserve functionality and repair mobile overflow |

<a id="reading-level-5"></a>

## LEVEL 5 - Expert

**UI improvements and research outcomes are distinct.**

| Item | Implementation and behavior | Evidence and limit |
|---|---|---|
| Inherited evidence | Retain official Button CSR warning; 204-module build exit0 | Build success does not establish GPU acceleration or research improvement |
| Visual checks | 17 checks across1440px/390px, both themes, actual Tab, hover and control size | Repair initial165px mobile overflow to0px |
| Public copy | Replace owner-specific paths with sibling or environment inputs | Record current source checks, isolated HTTP and frontend regressions separately |
| Interpretation | Separate LFW direct measurement, IJB-C author reports, external waiting and stale observations | UI changes do not create new model-performance results |
