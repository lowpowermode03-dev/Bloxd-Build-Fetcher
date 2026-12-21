# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `6mv4m.1f885a5a` · analyzed 2026-12-22T06:32:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.e2917e5b857dd4aa91ea.wasm
> 346,014 bytes (337.9 KB) · sha256 `ceb9bf04698174a2…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 257 / 6 |
| Exports / imports | 54 / 6 |
| Code bytes (function bodies) | 330,499 (322.8 KB) |
| Total local variables | 2,622 |
| Instructions (scanable bodies) | 160,598 |
| Data segments / bytes | 34 / 13,456 |
| Element segments / entries | 1 / 45 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `55a23dbde447b769.1310` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 406 | 48 |
| 2 | import | 73 | 6 |
| 3 | function | 259 | 257 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 418 | 54 |
| 9 | element | 87 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 330,929 | 257 |
| 11 | data | 13,741 | 34 |
| 0 | custom:name | 29 | — |

## Types

48 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32)` ×1, `(i32) -> (i32)` ×1, `() -> ()` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `w2n3.u3kd` | func | `(i32) -> ()` |
| 1 | `w2n3.Allq` | func | `(i32) -> ()` |
| 2 | `w2n3.nVHX` | func | `(i32 i32 f64 f64) -> (f64)` |
| 3 | `w2n3.W4k7` | func | `(i32 i32) -> ()` |
| 4 | `w2n3.vMjx` | func | `(i32 i32) -> (i32)` |
| 5 | `w2n3.fNdf` | func | `(i32 i32) -> ()` |

## Exports

54 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `HGoY` | func | 22 | `() -> ()` |
| `OFUn` | func | 202 | `(i32) -> (i32)` |
| `s1CY` | func | 74 | `(i32 f64 f64 i32) -> (i32)` |
| `Rldp` | func | 219 | `() -> (i32)` |
| `s7SU` | func | 119 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Cagi` | func | 163 | `() -> (i32)` |
| `pN2e` | func | 213 | `() -> ()` |
| `rM3B` | func | 191 | `(f64) -> (i32)` |
| `CThA` | func | 103 | `(i32 f64 f64) -> (f64)` |
| `n8lz` | func | 261 | `() -> (i32)` |
| `nInF` | func | 235 | `() -> (i32)` |
| `Uz7V` | func | 226 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `MnFh` | func | 6 | `(i32 i32) -> (i32)` |
| `tPOX` | func | 224 | `() -> (i32)` |
| `rOLp` | func | 228 | `() -> (i32)` |
| `Vqzr` | func | 201 | `(i32) -> (i32)` |
| `hLoF` | func | 258 | `(i32) -> (i32)` |
| `D6q5` | func | 96 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `xDxy` | func | 170 | `(i32 i32) -> (i32)` |
| `RWgn` | func | 222 | `() -> (i32)` |
| `Uc6n` | global | 2 | `` |
| `AqAp` | func | 189 | `(i32) -> ()` |
| `OfKU` | func | 213 | `() -> ()` |
| `xWOZ` | func | 95 | `() -> (i32)` |
| `Zm69` | func | 225 | `(i32 i32 f64 f64 f64 f64) -> (i32 i32)` |
| `U7If` | func | 217 | `(i32 i32 i32 i32) -> (i32)` |
| `YlIZ` | func | 108 | `(i32 i32) -> (i32)` |
| `q9o4` | func | 128 | `(i32 i32) -> ()` |
| `WsiF` | func | 186 | `(i32) -> (i32)` |
| `K8WX` | global | 1 | `` |
| `mZ2C` | func | 223 | `() -> (i32)` |
| `KDX0` | func | 151 | `(i32 i32) -> ()` |
| `RvAM` | func | 205 | `(i32) -> (i32)` |
| `Khol` | func | 23 | `(i32 i32 i32) -> ()` |
| `eYnK` | func | 200 | `(i32) -> (i32)` |
| `uVol` | func | 229 | `(i32 i32 i32) -> (i32 i32)` |
| `sPuN` | func | 20 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nizM` | func | 165 | `(i32 f64 f64) -> (i32)` |
| `uvVl` | func | 10 | `(i32 i32) -> (i32)` |
| `nCNv` | func | 88 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `bugB` | func | 230 | `() -> (i32 i32)` |
| `weXq` | func | 60 | `(i32 f64 f64 f64 f64 i32) -> (i32)` |
| `YkAz` | func | 78 | `() -> (i32)` |
| `Um7f` | func | 227 | `() -> (i32)` |
| `K9qW` | func | 215 | `(i32 i32) -> (i32)` |
| `rIwW` | func | 216 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` |
| `hgKB` | func | 221 | `() -> (i32)` |
| `L94w` | func | 203 | `(i32) -> (i32)` |
| `eWme` | func | 220 | `() -> (i32)` |
| `gBNM` | func | 259 | `(i32) -> ()` |
| `Eti8` | func | 241 | `(i32 i32 i32) -> ()` |
| `n5hq` | func | 204 | `(i32) -> (i32)` |
| `puHd` | func | 157 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 46 · max 46
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063064, `i32` = i32.const 1063328

## Functions

- 257 bodies · 330,499 code bytes · avg 1.3 KB
- instruction scan: 257 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 32 |
| <= 64 bytes | 15 |
| <= 128 bytes | 45 |
| <= 256 bytes | 42 |
| <= 512 bytes | 40 |
| <= 1024 bytes | 28 |
| <= 2048 bytes | 25 |
| <= 4096 bytes | 14 |
| <= 8192 bytes | 8 |
| <= 16384 bytes | 4 |
| > 16384 bytes | 4 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 160 | 61,899 | 30,683 | local.get×8815, i32.const×4336, i32.add×2019, local.set×1975, local.tee×1601 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 79 | 18,304 | 9,149 | local.get×2799, i32.const×1192, local.set×661, i32.add×478, end×462 |
| 2 | `(i32 i32 f64 f64 f64 f64 i32) -> ()` | 56 | 17,767 | 8,245 | local.get×2167, i32.const×862, local.set×567, local.tee×450, end×367 |
| 3 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,273 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 4 | `(i32 i32) -> (i32)` | 57 | 10,890 | 4,954 | local.get×1440, i32.const×751, local.set×318, i32.add×247, local.tee×209 |
| 5 | `(i32 i32 f64 f64 i32) -> ()` | 60 | 9,000 | 4,199 | local.get×1135, i32.const×398, local.set×272, local.tee×227, i32.add×165 |
| 6 | `(i32 f64) -> ()` | 27 | 6,992 | 3,611 | local.get×907, i32.const×597, i32.add×253, local.set×204, local.tee×199 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 8 | `(i32 f64) -> ()` | 32 | 5,372 | 2,503 | local.get×606, i32.const×360, local.set×139, local.tee×114, i32.add×111 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 92 | 6,762 | 3,573 | local.get×1100, i32.const×417, local.set×284, i32.add×199, br_if×188 |
| 10 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,220 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 11 | `(i32) -> (i32)` | 9 | 4,901 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 12 | `(i32 i32 i32) -> ()` | 65 | 4,027 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 13 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,990 | 2,051 | local.get×619, i32.const×250, local.set×172, i32.add×101, local.tee×99 |
| 14 | `(i32 i32 i32 i32 i32) -> (i32)` | 76 | 11,473 | 5,210 | local.get×1727, i32.const×622, local.set×282, i32.store×233, i32.add×231 |
| 15 | `(i32 i32 i32 i32) -> ()` | 29 | 3,273 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 16 | `() -> ()` | 16 | 3,553 | 1,659 | local.get×343, i32.const×253, i32.load×178, local.tee×133, end×115 |
| 17 | `(i32 i32 i32) -> ()` | 20 | 3,524 | 1,626 | local.get×475, i32.const×238, i32.add×87, local.set×84, local.tee×80 |
| 18 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 19 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,782 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 20 | `(i32 i32 i32 f64 f64 f64 f64) -> ()` | 30 | 3,084 | 1,455 | local.get×350, i32.const×114, local.tee×103, i64.const×67, end×53 |
| 21 | `(i32 i32 i32 f64 f64) -> ()` | 34 | 3,173 | 1,402 | local.get×423, local.set×108, local.tee×90, i32.const×73, f64.const×60 |
| 22 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 6,601 | 3,576 | local.get×1132, i32.const×425, local.set×326, i32.add×184, br_if×168 |
| 23 | `(i32) -> ()` | 4 | 2,846 | 1,290 | local.get×349, i32.load×205, local.tee×119, end×116, i32.const×115 |
| 24 | `(i32 i32 i32) -> ()` | 32 | 2,941 | 1,236 | local.get×314, i32.const×117, f64.const×94, local.tee×74, br_if×66 |
| 25 | `(i32 i32 i32) -> ()` | 24 | 2,117 | 1,186 | local.get×373, i32.add×237, i32.const×168, i32.xor×114, local.tee×85 |
| 27 | `(i32 i32 f64 f64) -> (i32)` | 32 | 4,175 | 1,959 | local.get×560, i32.const×193, local.tee×105, local.set×95, i32.add×81 |
| 28 | `(i32 i32 f64 f64) -> ()` | 23 | 2,150 | 1,056 | local.get×230, i32.const×119, i64.const×61, local.tee×60, local.set×48 |
| 164 | `(i32 i32) -> (i32)` | 121 | 20,543 | 9,350 | local.get×2858, i32.const×1176, local.set×576, end×434, i32.add×421 |
| 210 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` | 45 | 3,801 | 1,808 | local.get×448, i32.const×157, local.tee×121, local.set×81, end×77 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
light borders not of the chunk's sizeface layout direction or diagonal out of rangeruns it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would le
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/index.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/thread/local.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
assertion failed: sky.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: blk.len() == att.len() && queue.len().is_power_of_two() &&
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/string.rs
assertion failed: l.len() == att.len() && queue.len().is_power_of_two() &&
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/fmt.rs
{"a":"","b":""}malformed voxel-crunch runschunk size must be non-zero
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 45,680 |
| `i32.const` | 20,545 |
| `local.set` | 9,311 |
| `i32.add` | 8,586 |
| `local.tee` | 8,362 |
| `end` | 6,942 |
| `i32.load` | 5,724 |
| `br_if` | 4,810 |
| `i32.store` | 3,951 |
| `if` | 2,945 |
| `block` | 2,918 |
| `call` | 2,404 |
| `i32.shl` | 2,205 |
| `i32.and` | 2,177 |
| `i32.sub` | 2,047 |
| `br` | 1,953 |
| `i64.const` | 1,859 |
| `i32.eqz` | 1,684 |
| `i64.store` | 1,447 |
| `f64.const` | 1,228 |
| `select` | 1,116 |
| `i64.load` | 1,062 |
| `i32.load8_u` | 1,045 |
| `i32.or` | 991 |
| `i32.mul` | 941 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 257/257 (degraded: 0)
