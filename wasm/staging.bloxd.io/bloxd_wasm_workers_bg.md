# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `4rici8.5a649d89` · analyzed 2026-12-25T00:02:15+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.a41c7372a067cf488859.wasm
> 513,989 bytes (501.9 KB) · sha256 `1a3bab9ae7bb68c7…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `bd4aed5fcdb77845.1593` → `cf8a62abde0dc247.1593` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/63 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 360 / 6 |
| Exports / imports | 63 / 6 |
| Code bytes (function bodies) | 496,652 (485.0 KB) |
| Total local variables | 3,952 |
| Instructions (scanable bodies) | 239,916 |
| Data segments / bytes | 37 / 14,780 |
| Element segments / entries | 1 / 45 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `cf8a62abde0dc247.1593` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 503 | 57 |
| 2 | import | 73 | 6 |
| 3 | function | 362 | 360 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 492 | 63 |
| 9 | element | 96 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 497,272 | 360 |
| 11 | data | 15,090 | 37 |
| 0 | custom:name | 29 | — |

## Types

57 function types; top shapes: `(i32) -> ()` ×1, `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32)` ×1, `(i32) -> (i32)` ×1, `() -> ()` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `bWps.gr11` | func | `(i32) -> ()` |
| 1 | `bWps.zFG8` | func | `(i32) -> ()` |
| 2 | `bWps.FBX0` | func | `(i32 i32 f64 f64) -> (f64)` |
| 3 | `bWps.fptj` | func | `(i32 i32) -> ()` |
| 4 | `bWps.YdJV` | func | `(i32 i32) -> (i32)` |
| 5 | `bWps.IbUC` | func | `(i32 i32) -> ()` |

## Exports

63 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `VUv4` | func | 325 | `() -> (i32)` |
| `RwdV` | func | 32 | `(i32 i32) -> (i32)` |
| `XLxN` | func | 190 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `U89N` | func | 297 | `(i32) -> (i32)` |
| `APv0` | func | 337 | `() -> (i32)` |
| `uQBz` | func | 288 | `(f64) -> (i32)` |
| `KQJi` | func | 284 | `(i32) -> ()` |
| `p4Wr` | func | 361 | `(i32) -> (i32)` |
| `lvnv` | func | 328 | `() -> (i32)` |
| `psmC` | func | 311 | `() -> (i32)` |
| `oipA` | global | 1 | `` |
| `RVOr` | func | 364 | `() -> (i32)` |
| `ZpTy` | func | 299 | `(i32) -> (i32)` |
| `TFfN` | func | 242 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zgw9` | func | 331 | `() -> (i32 i32)` |
| `w8Gm` | func | 16 | `(i32 i32 i32 i32) -> (i32)` |
| `Hqrb` | func | 310 | `() -> (i32)` |
| `r5d7` | func | 171 | `(i32 f64 f64) -> (f64)` |
| `DB0q` | func | 278 | `() -> (i32)` |
| `FIQ7` | func | 228 | `(i32 i32) -> ()` |
| `cyo8` | func | 281 | `() -> (i32)` |
| `QY9e` | func | 248 | `(i32 f64 f64) -> (i32)` |
| `L2nT` | func | 6 | `(i32 i32) -> (i32)` |
| `qPlp` | func | 12 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `nFzD` | func | 66 | `(i32 f64 f64 i32) -> (i32)` |
| `FR8V` | func | 178 | `(i32 i32) -> (i32)` |
| `vrZv` | func | 10 | `(i32 i32) -> (i32)` |
| `VbuZ` | func | 250 | `() -> (i32)` |
| `SMKn` | func | 343 | `(i32 i32 i32) -> ()` |
| `seLY` | func | 320 | `(i32 i32) -> (i32)` |
| `HmCv` | func | 362 | `(i32) -> ()` |
| `AIRy` | global | 2 | `` |
| `BhNz` | func | 158 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `NoZ1` | func | 280 | `(i32) -> (i32)` |
| `Stwd` | func | 257 | `(i32 i32) -> (i32)` |
| `dzxV` | func | 300 | `(i32) -> (i32)` |
| `k6Co` | func | 75 | `(i32 i32 i32 i32) -> (i32)` |
| `WUOI` | func | 156 | `() -> (i32)` |
| `hSuU` | func | 132 | `() -> (i32)` |
| `LqOA` | func | 34 | `() -> ()` |
| `QaIP` | func | 322 | `(i32 i32 i32 i32) -> (i32)` |
| `zNMn` | func | 51 | `(i32 f64 f64 i32) -> (i32)` |
| `cwyE` | func | 302 | `(i32) -> (i32)` |
| `Vy7x` | func | 318 | `() -> ()` |
| `u73K` | func | 239 | `() -> (i32)` |
| `GPHR` | func | 96 | `(i32 f64 f64 f64 f64 i32) -> (i32)` |
| `SlXv` | func | 330 | `(i32 i32 i32) -> (i32 i32)` |
| `PEUm` | func | 308 | `() -> (i32)` |
| `DbGh` | func | 321 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` |
| `pbIn` | func | 309 | `() -> (i32)` |
| `go3U` | func | 146 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `AH8l` | func | 318 | `() -> ()` |
| `sqdz` | func | 38 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `hJNI` | func | 198 | `(i32 i32) -> ()` |
| `Bhoc` | func | 301 | `(i32) -> (i32)` |
| `V3KE` | func | 298 | `(i32) -> (i32)` |
| `I2kJ` | func | 312 | `() -> (i32)` |
| `rDSo` | func | 23 | `(i32 i32 i32) -> ()` |
| `nXnv` | func | 329 | `() -> (i32)` |
| `ds9z` | func | 327 | `() -> (i32)` |
| `vTzY` | func | 326 | `(i32 i32 f64 f64 f64 f64) -> (i32 i32)` |
| `q1Q2` | func | 307 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 46 · max 46
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1064428, `i32` = i32.const 1064864

## Functions

- 360 bodies · 496,652 code bytes · avg 1.3 KB
- instruction scan: 360 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 34 |
| <= 64 bytes | 11 |
| <= 128 bytes | 64 |
| <= 256 bytes | 55 |
| <= 512 bytes | 54 |
| <= 1024 bytes | 51 |
| <= 2048 bytes | 44 |
| <= 4096 bytes | 24 |
| <= 8192 bytes | 15 |
| <= 16384 bytes | 3 |
| > 16384 bytes | 5 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 151 | 70,332 | 34,967 | local.get×10102, i32.const×4919, local.set×2299, i32.add×2272, local.tee×1785 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 79 | 18,315 | 9,149 | local.get×2799, i32.const×1192, local.set×661, i32.add×478, end×462 |
| 2 | `(i32 i32 f64 f64 f64 f64 i32) -> ()` | 47 | 14,920 | 6,809 | local.get×1815, i32.const×603, local.set×438, local.tee×396, end×295 |
| 3 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,287 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 4 | `(i32 i32) -> (i32)` | 49 | 8,410 | 3,665 | local.get×1113, i32.const×529, local.set×187, i32.add×181, local.tee×154 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 35 | 6,579 | 3,387 | local.get×800, i32.const×681, local.set×329, i32.add×172, i32.load×124 |
| 6 | `(i32 f64 f64 f64 f64) -> (i32)` | 52 | 7,608 | 3,369 | local.get×780, i32.const×599, i32.load×195, i32.add×188, local.tee×162 |
| 7 | `(i32 f64) -> ()` | 27 | 7,009 | 3,611 | local.get×907, i32.const×597, i32.add×253, local.set×204, local.tee×199 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 9 | `(i32 f64) -> ()` | 32 | 5,372 | 2,503 | local.get×606, i32.const×360, local.set×139, local.tee×114, i32.add×111 |
| 10 | `(i32 i32 i32 i32) -> (i32)` | 41 | 4,501 | 2,290 | local.get×589, i32.const×275, local.set×161, i32.add×131, local.tee×114 |
| 11 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 12 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 13 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 36 | 4,968 | 2,543 | local.get×786, i32.const×307, local.set×201, i32.add×127, end×119 |
| 14 | `(i32 i32 i32) -> ()` | 65 | 4,039 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 16 | `(i32 i32 i32 i32) -> ()` | 17 | 3,600 | 1,879 | local.get×646, i32.const×173, i64.load×172, local.tee×164, i32.add×129 |
| 17 | `(i32 i32 i32) -> ()` | 20 | 3,524 | 1,626 | local.get×475, i32.const×238, i32.add×87, local.set×84, local.tee×80 |
| 18 | `(i32 i32 f64 f64) -> ()` | 35 | 3,347 | 1,609 | local.get×409, i32.const×180, local.tee×96, local.set×78, end×66 |
| 21 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 7,320 | 3,984 | local.get×1240, i32.const×485, local.set×350, i32.add×220, br_if×192 |
| 26 | `(i32 i32) -> (i32)` | 25 | 4,353 | 2,100 | local.get×569, i32.const×294, end×111, br_if×102, i32.load×100 |
| 29 | `(i32 i32 i32 i32 f64 f64 f64) -> ()` | 43 | 4,680 | 2,243 | local.get×617, i32.const×236, local.set×127, local.tee×122, i32.add×96 |
| 37 | `(i32 i32 f64 f64) -> (i32)` | 32 | 4,171 | 1,957 | local.get×558, i32.const×193, local.tee×107, local.set×93, i32.add×81 |
| 41 | `(i32 f64 f64) -> (i32)` | 30 | 3,585 | 1,762 | local.get×449, i32.const×196, local.tee×108, i32.add×84, i64.const×71 |
| 42 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 86 | 4,230 | 2,192 | local.get×694, i32.const×261, local.set×169, i32.add×115, i32.load×96 |
| 43 | `(i32 i32 i32 f64 f64 i32 i32 f64 f64) -> ()` | 23 | 3,741 | 1,817 | local.get×481, i32.const×199, local.tee×105, i32.add×95, local.set×69 |
| 60 | `(i32 f64 f64 i32) -> (i32)` | 91 | 29,996 | 14,090 | local.get×3800, i32.const×1309, local.tee×767, local.set×724, end×558 |
| 69 | `(i32 i32 i32 i32) -> (i32)` | 33 | 5,136 | 2,398 | local.get×694, i32.const×295, i32.load×161, local.tee×121, end×117 |
| 236 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 82 | 31,567 | 14,094 | local.get×4456, i32.const×1764, local.set×746, i32.store×693, i32.add×655 |
| 251 | `(i32 i32) -> (i32)` | 147 | 23,950 | 10,926 | local.get×3310, i32.const×1394, local.set×707, end×531, i32.add×477 |
| 315 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` | 46 | 3,802 | 1,807 | local.get×448, i32.const×156, local.tee×119, local.set×86, end×78 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds,"amount":,"attributes":{"customDisplayName":"customAttributes":{"mobSettings":{"name":"enchantments":{},"enchantmentTier":,"id":
runs it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rustpts
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
Mb`?DistRavPerturbyRavinePerturbRavineGenjitter|clusteroasisLake|prefabGeneratororeExistsoreoasisShorelilyPad
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
light borders not of the chunk's sizeface layout direction or diagonal out of range
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/index.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/thread/local.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/iter.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/vec/mod.rs
assertion failed: sky.len() == att.len() && queue.len().is_power_of_two() &&
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 67,611 |
| `i32.const` | 30,398 |
| `local.set` | 13,374 |
| `local.tee` | 12,779 |
| `i32.add` | 12,283 |
| `end` | 10,279 |
| `i32.load` | 8,787 |
| `br_if` | 7,399 |
| `i32.store` | 6,194 |
| `if` | 4,453 |
| `block` | 4,174 |
| `call` | 3,675 |
| `i32.sub` | 3,173 |
| `i32.shl` | 3,133 |
| `i32.eqz` | 2,950 |
| `i64.const` | 2,931 |
| `br` | 2,806 |
| `i32.and` | 2,754 |
| `i64.store` | 2,555 |
| `i64.load` | 2,262 |
| `f64.const` | 2,059 |
| `select` | 1,717 |
| `i32.mul` | 1,465 |
| `i32.or` | 1,340 |
| `f64.load` | 1,331 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 360/360 (degraded: 0)
