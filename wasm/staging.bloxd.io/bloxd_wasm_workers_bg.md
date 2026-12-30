# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `f61kqq.249dffbe` · analyzed 2026-12-31T01:33:30+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.7761e691a0742e23df49.wasm
> 609,749 bytes (595.5 KB) · sha256 `6f724ba16b49b043…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 601,455 → 609,749 bytes (+8,294)
- defined functions 427 → 430
- code bytes 583,048 → 591,461
- data bytes 15,403 → 15,275
- name-section module id `eb9f6a0e6ba7c666.1802` → `65a77bff24ea006a.1805`
- export identifiers rotated by the obfuscator: 1/73 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `    queue.len() == mask + 1#`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`
- removed embedded strings: `?caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds`; `cannot modify the panic hook from a panicking thread"`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 430 / 6 |
| Exports / imports | 73 / 6 |
| Code bytes (function bodies) | 591,461 (577.6 KB) |
| Total local variables | 4,697 |
| Instructions (scanable bodies) | 285,711 |
| Data segments / bytes | 52 / 15,275 |
| Element segments / entries | 1 / 46 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `65a77bff24ea006a.1805` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 563 | 60 |
| 2 | import | 73 | 6 |
| 3 | function | 432 | 430 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 572 | 73 |
| 9 | element | 98 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 592,205 | 430 |
| 11 | data | 15,705 | 52 |
| 0 | custom:name | 29 | — |

## Types

60 function types; top shapes: `(i32) -> ()` ×1, `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> (i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `JnNO.jIUE` | func | `(i32) -> ()` |
| 1 | `JnNO.F7Ld` | func | `(i32) -> ()` |
| 2 | `JnNO.AHur` | func | `(i32 i32 f64 f64) -> (f64)` |
| 3 | `JnNO.VBBW` | func | `(i32 i32) -> ()` |
| 4 | `JnNO.aqXk` | func | `(i32 i32) -> (i32)` |
| 5 | `JnNO.KlMx` | func | `(i32 i32) -> ()` |

## Exports

73 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `sbEO` | func | 337 | `(i32) -> (i32)` |
| `HrRi` | func | 110 | `(i32 f64 f64 f64 f64 i32 f64 f64) -> (i32)` |
| `vZ3u` | func | 390 | `() -> (i32)` |
| `yehi` | func | 301 | `() -> (i32)` |
| `n2jE` | func | 81 | `(i32 i32 i32 i32) -> (i32)` |
| `FfJy` | func | 358 | `(i32) -> (i32)` |
| `Umtt` | func | 98 | `(i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `cGfd` | func | 370 | `() -> (i32)` |
| `JNhr` | func | 431 | `(i32) -> (i32)` |
| `D4y0` | func | 347 | `(f64) -> (i32)` |
| `A6c9` | func | 209 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `D6N4` | func | 397 | `(i32 i32 i32 i32) -> ()` |
| `cNyn` | func | 74 | `(i32 f64 f64 i32) -> (i32)` |
| `hzS7` | func | 389 | `(i32 i32 f64 f64 f64 f64) -> (i32 i32)` |
| `a95s` | func | 382 | `(i32 i32) -> (i32)` |
| `cLIQ` | func | 355 | `(i32) -> (i32)` |
| `oifx` | func | 388 | `() -> (i32)` |
| `VfnE` | func | 371 | `() -> (i32)` |
| `vVSs` | func | 359 | `(i32) -> (i32)` |
| `gMcR` | func | 368 | `() -> (i32)` |
| `ygqk` | func | 401 | `() -> (i32)` |
| `LFup` | func | 71 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Bg2x` | func | 380 | `() -> (i32)` |
| `Pjtf` | func | 15 | `(i32 i32 i32 i32) -> (i32)` |
| `uutv` | func | 67 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `I4fO` | func | 155 | `() -> (i32)` |
| `yAbE` | func | 367 | `() -> (i32)` |
| `PfS2` | func | 280 | `(i32 f64 f64) -> (i32)` |
| `ViYw` | func | 244 | `(i32 i32) -> ()` |
| `SgG3` | global | 1 | `` |
| `m5Iv` | func | 377 | `() -> ()` |
| `DW1d` | func | 404 | `() -> (i32)` |
| `bhED` | func | 432 | `(i32) -> ()` |
| `oNu3` | func | 267 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QWzi` | func | 369 | `() -> (i32)` |
| `wiUE` | func | 366 | `() -> (i32)` |
| `RNbq` | func | 434 | `() -> (i32)` |
| `v4ZB` | func | 290 | `() -> (i32)` |
| `nVIc` | func | 278 | `(i32 i32) -> ()` |
| `oATf` | func | 288 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bshD` | func | 230 | `(i32 i32 i32) -> ()` |
| `sMmF` | func | 354 | `(i32) -> (i32)` |
| `Dnue` | func | 413 | `(i32 i32 i32) -> ()` |
| `g6JZ` | global | 2 | `` |
| `O0Mg` | func | 204 | `(i32 f64 f64) -> (f64)` |
| `hC8i` | func | 311 | `(i32 i32) -> (i32)` |
| `uAIy` | func | 392 | `() -> (i32)` |
| `Eh8a` | func | 379 | `() -> (i32)` |
| `VB8U` | func | 391 | `() -> (i32)` |
| `jN8P` | func | 377 | `() -> ()` |
| `qG9U` | func | 356 | `(i32) -> (i32)` |
| `CCTB` | func | 338 | `() -> (i32)` |
| `sB6I` | func | 6 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `FigN` | func | 293 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EGiS` | func | 177 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64 f64 f64) -> (i32)` |
| `IKJo` | func | 12 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `vxs8` | func | 411 | `(i32 f64 f64 i32 f64 f64) -> (i32)` |
| `NUtF` | func | 190 | `() -> (i32)` |
| `XwOB` | func | 45 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Feh5` | func | 383 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` |
| `boCj` | func | 384 | `(i32 i32 i32 i32) -> (i32)` |
| `Tw3L` | func | 336 | `() -> (i32)` |
| `CXgL` | func | 11 | `(i32 i32) -> (i32)` |
| `FLDN` | func | 394 | `(i32 i32 i32) -> (i32 i32)` |
| `yRhz` | func | 220 | `(i32 i32) -> (i32)` |
| `Vpks` | func | 187 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `q8dw` | func | 107 | `() -> ()` |
| `UcIl` | func | 263 | `(i32 i32 i32) -> ()` |
| `hbjv` | func | 343 | `(i32) -> ()` |
| `FmwO` | func | 410 | `(i32 i32 i32 i32 f64 f64) -> (i32)` |
| `MIYo` | func | 396 | `() -> (i32 i32)` |
| `TDpK` | func | 357 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 47 · max 47
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1065188, `i32` = i32.const 1065552

## Functions

- 430 bodies · 591,461 code bytes · avg 1.3 KB
- instruction scan: 430 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 17 |
| <= 128 bytes | 72 |
| <= 256 bytes | 60 |
| <= 512 bytes | 70 |
| <= 1024 bytes | 66 |
| <= 2048 bytes | 51 |
| <= 4096 bytes | 31 |
| <= 8192 bytes | 13 |
| <= 16384 bytes | 7 |
| > 16384 bytes | 5 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 153 | 71,808 | 35,650 | local.get×10361, i32.const×4961, local.set×2345, i32.add×2244, local.tee×1815 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 79 | 18,315 | 9,149 | local.get×2799, i32.const×1192, local.set×661, i32.add×478, end×462 |
| 2 | `(i32 i32 f64 f64 f64 f64 i32) -> ()` | 47 | 14,957 | 6,814 | local.get×1819, i32.const×603, local.set×438, local.tee×398, end×295 |
| 3 | `(i32 i32 i32 i32 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32 i32) -> ()` | 85 | 32,623 | 15,250 | local.get×4121, i32.const×1376, local.tee×849, local.set×749, end×590 |
| 4 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,287 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 5 | `(i32 i32) -> (i32)` | 49 | 8,676 | 3,776 | local.get×1150, i32.const×543, local.set×188, i32.add×183, local.tee×159 |
| 6 | `(i32 f64 f64 f64 f64) -> (i32)` | 52 | 7,530 | 3,327 | local.get×769, i32.const×591, i32.load×191, i32.add×187, local.tee×158 |
| 7 | `(i32 f64) -> ()` | 27 | 7,009 | 3,611 | local.get×907, i32.const×597, i32.add×253, local.set×204, local.tee×199 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 9 | `(i32 i32 i32 i32) -> (i32)` | 40 | 10,920 | 5,117 | local.get×1387, i32.const×719, br_if×293, i32.load×267, end×234 |
| 10 | `(i32 f64) -> ()` | 32 | 5,372 | 2,503 | local.get×606, i32.const×360, local.set×139, local.tee×114, i32.add×111 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 41 | 4,771 | 2,455 | local.get×632, i32.const×447, local.set×175, i32.add×125, i32.load×108 |
| 12 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 24 | 4,024 | 2,147 | local.get×593, i32.const×353, local.set×136, local.tee×128, i32.and×93 |
| 14 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 15 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 36 | 4,972 | 2,543 | local.get×786, i32.const×307, local.set×201, i32.add×127, end×119 |
| 16 | `(i32 i32 i32) -> ()` | 65 | 4,039 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 17 | `(i32 i32 i32 i32 i32) -> (i32)` | 45 | 10,038 | 4,895 | local.get×1313, i32.const×739, local.set×314, local.tee×298, i32.load×283 |
| 18 | `(i32) -> ()` | 10 | 3,820 | 1,798 | local.get×412, i32.const×229, i32.load×209, local.tee×153, end×130 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 7,326 | 3,984 | local.get×1240, i32.const×485, local.set×350, i32.add×220, br_if×192 |
| 28 | `(i32 i32 f64 f64 i32) -> ()` | 26 | 3,961 | 1,757 | local.get×508, local.set×126, i32.const×103, local.tee×102, br_if×81 |
| 33 | `(i32 i32 i32 i32 f64 f64 f64) -> ()` | 43 | 4,682 | 2,243 | local.get×617, i32.const×236, local.set×127, local.tee×122, i32.add×96 |
| 43 | `(i32 i32 f64 f64) -> (i32)` | 32 | 4,171 | 1,957 | local.get×558, i32.const×193, local.tee×107, local.set×93, i32.add×81 |
| 46 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 111 | 10,066 | 5,260 | local.get×1607, i32.const×658, local.set×344, i32.add×282, local.tee×245 |
| 75 | `(i32 i32 i32 i32) -> (i32)` | 33 | 5,266 | 2,454 | local.get×702, i32.const×308, i32.load×167, local.tee×127, end×122 |
| 92 | `(i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` | 39 | 4,322 | 1,883 | local.get×428, i32.const×290, end×98, local.set×96, i32.load×81 |
| 170 | `(i32 i32 i32 i32 f64 f64) -> (i32)` | 73 | 15,053 | 7,644 | local.get×1984, i32.const×977, local.set×475, local.tee×440, i32.add×434 |
| 287 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 84 | 36,468 | 16,309 | local.get×5116, i32.const×2008, local.set×850, i32.store×742, i32.add×715 |
| 305 | `(i32 i32) -> (i32)` | 147 | 24,238 | 11,060 | local.get×3369, i32.const×1411, local.set×700, end×545, i32.add×478 |
| 377 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` | 46 | 3,808 | 1,810 | local.get×450, i32.const×156, local.tee×120, local.set×86, end×78 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
?caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds,"amount":,"attributes":{"customDisplayName":"customAttributes":{"mobSettings":{"name":"enchantments":{},"enchantmentTier":,"id":o
runs it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
Mb`?DistRavPerturbyRavinePerturbRavineGenjitter|clusteroasisLake|prefabGeneratororeExistsoreoasisShorelilyPad
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/stable/quicksort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
light borders not of the chunk's sizeface layout direction or diagonal out of range
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/index.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/thread/local.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/iter.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/vec/mod.rs
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 80,191 |
| `i32.const` | 36,425 |
| `local.set` | 15,750 |
| `local.tee` | 15,453 |
| `i32.add` | 14,157 |
| `end` | 12,174 |
| `i32.load` | 10,743 |
| `br_if` | 8,912 |
| `i32.store` | 7,083 |
| `if` | 5,189 |
| `block` | 5,054 |
| `call` | 4,417 |
| `i32.sub` | 3,878 |
| `i32.shl` | 3,798 |
| `i32.eqz` | 3,466 |
| `i32.and` | 3,368 |
| `br` | 3,355 |
| `i64.const` | 3,212 |
| `i64.store` | 3,071 |
| `i64.load` | 2,698 |
| `f64.const` | 2,495 |
| `select` | 2,200 |
| `i32.mul` | 1,821 |
| `i32.or` | 1,750 |
| `f64.load` | 1,605 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 430/430 (degraded: 0)
