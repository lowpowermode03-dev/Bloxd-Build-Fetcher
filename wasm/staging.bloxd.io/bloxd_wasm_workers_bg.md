# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `txy4so.c1788b14` · analyzed 2026-12-23T03:01:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.acfcb69e27b9cc65063d.wasm
> 506,922 bytes (495.0 KB) · sha256 `c3113c3804619866…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 506,714 → 506,922 bytes (+208)
- data bytes 14,784 → 14,992
- name-section module id `0b75375df011a0ee.1587` → `c8061d47862a9ae3.1587` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/63 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `Tried to shrink to a larger capacity:`; `cannot modify the panic hook from a panicking thread]`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `    queue.len() == mask + 1x`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`; `Tried to shrink to a larger capacity`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 347 / 6 |
| Exports / imports | 63 / 6 |
| Code bytes (function bodies) | 489,404 (477.9 KB) |
| Total local variables | 3,838 |
| Instructions (scanable bodies) | 236,346 |
| Data segments / bytes | 37 / 14,992 |
| Element segments / entries | 1 / 45 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `c8061d47862a9ae3.1587` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 511 | 58 |
| 2 | import | 73 | 6 |
| 3 | function | 349 | 347 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 491 | 63 |
| 9 | element | 96 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 489,999 | 347 |
| 11 | data | 15,302 | 37 |
| 0 | custom:name | 29 | — |

## Types

58 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> (i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Tmkg.umoJ` | func | `(i32) -> ()` |
| 1 | `Tmkg.XDcz` | func | `(i32) -> ()` |
| 2 | `Tmkg.M1cx` | func | `(i32 i32 f64 f64) -> (f64)` |
| 3 | `Tmkg.bZCq` | func | `(i32 i32) -> ()` |
| 4 | `Tmkg.wFQL` | func | `(i32 i32) -> (i32)` |
| 5 | `Tmkg.qh3G` | func | `(i32 i32) -> ()` |

## Exports

63 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `dK09` | global | 2 | `` |
| `S3CZ` | func | 317 | `(i32 i32 i32) -> (i32 i32)` |
| `czlc` | func | 272 | `(i32) -> ()` |
| `rnJO` | func | 314 | `() -> (i32)` |
| `mt7L` | func | 230 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B3tz` | func | 289 | `(i32) -> (i32)` |
| `uLDM` | func | 269 | `() -> (i32)` |
| `waZN` | func | 318 | `() -> (i32 i32)` |
| `ahcu` | func | 276 | `(f64) -> (i32)` |
| `HyAH` | func | 71 | `(i32 i32 i32 i32) -> (i32)` |
| `fJsv` | func | 237 | `() -> (i32)` |
| `mRBb` | func | 160 | `(i32 f64 f64) -> (f64)` |
| `m67u` | func | 310 | `() -> (i32)` |
| `XSQ5` | func | 302 | `(i32 i32) -> (i32)` |
| `zxZn` | func | 300 | `() -> ()` |
| `E6bb` | func | 348 | `(i32) -> (i32)` |
| `rdlx` | func | 8 | `(i32 f64 f64 i32) -> (i32)` |
| `Wbtl` | func | 287 | `(i32) -> (i32)` |
| `FrvG` | func | 125 | `() -> (i32)` |
| `MZp8` | func | 11 | `() -> ()` |
| `GPVm` | func | 309 | `() -> (i32)` |
| `x1AR` | func | 25 | `(i32 i32 i32) -> ()` |
| `nNJK` | func | 217 | `(i32 i32) -> ()` |
| `L4Fj` | func | 313 | `(i32 i32 f64 f64 f64 f64) -> (i32 i32)` |
| `Izk4` | func | 285 | `(i32) -> (i32)` |
| `qUXA` | func | 306 | `() -> (i32)` |
| `rEJo` | func | 286 | `(i32) -> (i32)` |
| `evq9` | func | 288 | `(i32) -> (i32)` |
| `mJTY` | func | 349 | `(i32) -> ()` |
| `gS6L` | func | 351 | `() -> (i32)` |
| `GE7A` | func | 267 | `() -> (i32)` |
| `nMMD` | func | 187 | `(i32 i32) -> ()` |
| `e5zv` | func | 51 | `(i32 f64 f64 i32) -> (i32)` |
| `DcWG` | func | 93 | `(i32 f64 f64 f64 f64 i32) -> (i32)` |
| `ZF0G` | func | 290 | `(i32) -> (i32)` |
| `VPMe` | func | 330 | `(i32 i32 i32) -> ()` |
| `NU5o` | global | 1 | `` |
| `jx7Z` | func | 32 | `(i32 i32) -> (i32)` |
| `nDDi` | func | 268 | `(i32) -> (i32)` |
| `wT56` | func | 308 | `() -> (i32)` |
| `mscn` | func | 300 | `() -> ()` |
| `HOgz` | func | 179 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `slWm` | func | 227 | `() -> (i32)` |
| `yTDF` | func | 304 | `(i32 i32 i32 i32) -> (i32)` |
| `XwNi` | func | 307 | `() -> (i32)` |
| `ojKp` | func | 14 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `skps` | func | 152 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `ycj6` | func | 303 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` |
| `HBiI` | func | 150 | `() -> (i32)` |
| `qK1K` | func | 141 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `S7kS` | func | 311 | `() -> (i32)` |
| `mdWh` | func | 37 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `izKF` | func | 6 | `(i32 i32) -> (i32)` |
| `NgV2` | func | 245 | `(i32 i32) -> (i32)` |
| `W3dl` | func | 312 | `() -> (i32)` |
| `CJXW` | func | 168 | `(i32 i32) -> (i32)` |
| `rewr` | func | 12 | `(i32 i32) -> (i32)` |
| `JRe5` | func | 239 | `(i32 f64 f64) -> (i32)` |
| `cwRE` | func | 315 | `() -> (i32)` |
| `i8n9` | func | 18 | `(i32 i32 i32 i32) -> (i32)` |
| `XX5N` | func | 316 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `BxAo` | func | 324 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 46 · max 46
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1064640, `i32` = i32.const 1065024

## Functions

- 347 bodies · 489,404 code bytes · avg 1.4 KB
- instruction scan: 347 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 34 |
| <= 64 bytes | 16 |
| <= 128 bytes | 58 |
| <= 256 bytes | 54 |
| <= 512 bytes | 49 |
| <= 1024 bytes | 49 |
| <= 2048 bytes | 40 |
| <= 4096 bytes | 23 |
| <= 8192 bytes | 15 |
| <= 16384 bytes | 4 |
| > 16384 bytes | 5 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 151 | 70,332 | 34,967 | local.get×10102, i32.const×4919, local.set×2299, i32.add×2272, local.tee×1785 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 79 | 18,315 | 9,149 | local.get×2799, i32.const×1192, local.set×661, i32.add×478, end×462 |
| 2 | `(i32 f64 f64 i32) -> (i32)` | 89 | 29,639 | 13,944 | local.get×3777, i32.const×1268, local.tee×758, local.set×704, end×551 |
| 3 | `(i32 i32 f64 f64 f64 f64 i32) -> ()` | 46 | 14,568 | 6,611 | local.get×1768, i32.const×574, local.set×424, local.tee×384, end×283 |
| 4 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,287 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 5 | `() -> ()` | 22 | 8,796 | 4,131 | local.get×887, i32.const×554, i32.load×424, local.tee×356, end×289 |
| 6 | `(i32 i32) -> (i32)` | 49 | 8,643 | 3,746 | local.get×1153, i32.const×535, local.set×190, i32.add×183, i64.store×158 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 35 | 6,579 | 3,387 | local.get×800, i32.const×681, local.set×329, i32.add×172, i32.load×124 |
| 8 | `(i32 f64 f64 f64 f64) -> (i32)` | 52 | 7,608 | 3,369 | local.get×780, i32.const×599, i32.load×195, i32.add×188, local.tee×162 |
| 9 | `(i32 f64) -> ()` | 27 | 7,009 | 3,611 | local.get×907, i32.const×597, i32.add×253, local.set×204, local.tee×199 |
| 10 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 11 | `(i32 f64) -> ()` | 32 | 5,372 | 2,503 | local.get×606, i32.const×360, local.set×139, local.tee×114, i32.add×111 |
| 12 | `(i32 i32 i32 i32) -> (i32)` | 41 | 4,501 | 2,290 | local.get×589, i32.const×275, local.set×161, i32.add×131, local.tee×114 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 14 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 15 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 36 | 4,966 | 2,543 | local.get×786, i32.const×307, local.set×201, i32.add×127, end×119 |
| 16 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 18 | `(i32 i32 i32 i32) -> ()` | 17 | 3,600 | 1,879 | local.get×646, i32.const×173, i64.load×172, local.tee×164, i32.add×129 |
| 19 | `(i32 i32 i32) -> ()` | 20 | 3,524 | 1,626 | local.get×475, i32.const×238, i32.add×87, local.set×84, local.tee×80 |
| 26 | `(i32 i32) -> (i32)` | 25 | 4,353 | 2,100 | local.get×569, i32.const×294, end×111, br_if×102, i32.load×100 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 6,612 | 3,576 | local.get×1132, i32.const×425, local.set×326, i32.add×184, br_if×168 |
| 29 | `(i32 i32 i32 i32 f64 f64 f64) -> ()` | 43 | 4,646 | 2,224 | local.get×612, i32.const×232, local.set×128, local.tee×120, i32.add×94 |
| 37 | `(i32 i32 f64 f64) -> (i32)` | 32 | 4,171 | 1,957 | local.get×558, i32.const×193, local.tee×107, local.set×93, i32.add×81 |
| 40 | `(i32 f64 f64) -> (i32)` | 30 | 3,585 | 1,762 | local.get×449, i32.const×196, local.tee×108, i32.add×84, i64.const×71 |
| 42 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 86 | 4,230 | 2,192 | local.get×694, i32.const×261, local.set×169, i32.add×115, i32.load×96 |
| 43 | `(i32 i32 i32 f64 f64 i32 i32 f64 f64) -> ()` | 23 | 3,743 | 1,817 | local.get×481, i32.const×199, local.tee×105, i32.add×95, local.set×69 |
| 65 | `(i32 i32 i32 i32) -> (i32)` | 33 | 5,136 | 2,398 | local.get×694, i32.const×295, i32.load×161, local.tee×121, end×117 |
| 224 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 82 | 31,034 | 13,860 | local.get×4415, i32.const×1730, local.set×727, i32.store×692, i32.add×630 |
| 239 | `(i32 i32) -> (i32)` | 147 | 23,950 | 10,926 | local.get×3310, i32.const×1394, local.set×707, end×531, i32.add×477 |
| 297 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` | 46 | 3,802 | 1,807 | local.get×448, i32.const×156, local.tee×119, local.set×86, end×78 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds,"amount":,"attributes":{"customDisplayName":"customAttributes":{"mobSettings":{"name":"enchantments":{},"enchantmentTier":,"id":
runs it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rustpts
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/raw_vec/mod.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/index.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/std/src/thread/local.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/iter.rs
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/string.rs
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
light borders not of the chunk's sizeface layout direction or diagonal out of range
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/vec/mod.rs
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 66,943 |
| `i32.const` | 29,704 |
| `local.set` | 13,217 |
| `local.tee` | 12,509 |
| `i32.add` | 12,027 |
| `end` | 10,032 |
| `i32.load` | 8,648 |
| `br_if` | 7,337 |
| `i32.store` | 6,157 |
| `if` | 4,317 |
| `block` | 4,081 |
| `call` | 3,594 |
| `i32.sub` | 3,138 |
| `i32.shl` | 3,074 |
| `i32.eqz` | 2,934 |
| `i64.const` | 2,849 |
| `i32.and` | 2,769 |
| `br` | 2,731 |
| `i64.store` | 2,489 |
| `i64.load` | 2,269 |
| `f64.const` | 2,058 |
| `select` | 1,630 |
| `i32.mul` | 1,444 |
| `i32.or` | 1,340 |
| `f64.load` | 1,324 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 347/347 (degraded: 0)
