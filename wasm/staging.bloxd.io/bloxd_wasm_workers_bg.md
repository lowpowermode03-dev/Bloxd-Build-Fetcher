# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `49qi7v.a32b8f7a` · analyzed 2026-12-30T13:01:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.7d00d315806eb12fbb92.wasm
> 601,455 bytes (587.4 KB) · sha256 `463ae99ac4fb34d8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 601,215 → 601,455 bytes (+240)
- data bytes 15,163 → 15,403
- name-section module id `514a76553ebff1aa.1802` → `da17995d13aa3939.1802` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/73 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `?caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds`; `Tried to shrink to a larger capacity`; `cannot modify the panic hook from a panicking thread"`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `    queue.len() == mask + 1#`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 427 / 6 |
| Exports / imports | 73 / 6 |
| Code bytes (function bodies) | 583,048 (569.4 KB) |
| Total local variables | 4,645 |
| Instructions (scanable bodies) | 281,423 |
| Data segments / bytes | 52 / 15,403 |
| Element segments / entries | 1 / 46 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `da17995d13aa3939.1802` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 563 | 60 |
| 2 | import | 73 | 6 |
| 3 | function | 429 | 427 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 572 | 73 |
| 9 | element | 98 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 583,786 | 427 |
| 11 | data | 15,833 | 52 |
| 0 | custom:name | 29 | — |

## Types

60 function types; top shapes: `(i32) -> ()` ×1, `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `KhIH.WOLN` | func | `(i32) -> ()` |
| 1 | `KhIH.h36V` | func | `(i32) -> ()` |
| 2 | `KhIH.xSPP` | func | `(i32 i32 f64 f64) -> (f64)` |
| 3 | `KhIH.gc5v` | func | `(i32 i32) -> ()` |
| 4 | `KhIH.dV9b` | func | `(i32 i32) -> (i32)` |
| 5 | `KhIH.l6Pf` | func | `(i32 i32) -> ()` |

## Exports

73 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ClYc` | func | 431 | `() -> (i32)` |
| `pffh` | func | 186 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `qeua` | func | 15 | `(i32 i32 i32 i32) -> (i32)` |
| `glQp` | func | 368 | `() -> (i32)` |
| `vWjs` | func | 374 | `() -> ()` |
| `iVD6` | func | 81 | `(i32 i32 i32 i32) -> (i32)` |
| `aO9b` | func | 177 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64 f64 f64) -> (i32)` |
| `k3VO` | func | 287 | `() -> (i32)` |
| `xOza` | func | 354 | `(i32) -> (i32)` |
| `p8B0` | func | 388 | `() -> (i32)` |
| `s0EM` | func | 355 | `(i32) -> (i32)` |
| `yXAm` | func | 401 | `() -> (i32)` |
| `zgAB` | func | 380 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` |
| `Q6FR` | func | 298 | `() -> (i32)` |
| `rlrU` | func | 340 | `(i32) -> ()` |
| `JAD4` | func | 227 | `(i32 i32 i32) -> ()` |
| `Z0zl` | func | 155 | `() -> (i32)` |
| `uWw9` | func | 71 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `zMxu` | func | 333 | `() -> (i32)` |
| `fDhX` | func | 374 | `() -> ()` |
| `JRXN` | global | 1 | `` |
| `jrft` | func | 408 | `(i32 f64 f64 i32 f64 f64) -> (i32)` |
| `cf8s` | func | 381 | `(i32 i32 i32 i32) -> (i32)` |
| `ycDZ` | func | 308 | `(i32 i32) -> (i32)` |
| `giok` | func | 201 | `(i32 f64 f64) -> (f64)` |
| `hXOr` | func | 351 | `(i32) -> (i32)` |
| `fzb8` | func | 74 | `(i32 f64 f64 i32) -> (i32)` |
| `br3T` | func | 98 | `(i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `fa7q` | func | 379 | `(i32 i32) -> (i32)` |
| `uDWY` | func | 391 | `(i32 i32 i32) -> (i32 i32)` |
| `y9j1` | func | 364 | `() -> (i32)` |
| `Dvt0` | func | 285 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GdaL` | func | 206 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` |
| `wUlk` | func | 6 | `(i32 i32) -> (i32)` |
| `esNJ` | func | 386 | `(i32 i32 f64 f64 f64 f64) -> (i32 i32)` |
| `gxsR` | func | 217 | `(i32 i32) -> (i32)` |
| `hb0E` | func | 107 | `() -> ()` |
| `upZy` | func | 393 | `() -> (i32 i32)` |
| `YTg4` | func | 389 | `() -> (i32)` |
| `Jmby` | func | 352 | `(i32) -> (i32)` |
| `FmvY` | func | 277 | `(i32 f64 f64) -> (i32)` |
| `DUbj` | func | 290 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TKNG` | func | 410 | `(i32 i32 i32) -> ()` |
| `XcwH` | func | 385 | `() -> (i32)` |
| `uXCQ` | func | 45 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lKTF` | global | 2 | `` |
| `RgE8` | func | 387 | `() -> (i32)` |
| `UoOL` | func | 366 | `() -> (i32)` |
| `rXQR` | func | 365 | `() -> (i32)` |
| `J4k5` | func | 334 | `(i32) -> (i32)` |
| `MiGg` | func | 189 | `() -> (i32)` |
| `JiwH` | func | 376 | `() -> (i32)` |
| `yQZJ` | func | 67 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KAcJ` | func | 241 | `(i32 i32) -> ()` |
| `WsUY` | func | 12 | `(i32 f64 f64 f64 f64) -> (i32)` |
| `loiW` | func | 429 | `(i32) -> ()` |
| `bRXR` | func | 394 | `(i32 i32 i32 i32) -> ()` |
| `bdqX` | func | 398 | `() -> (i32)` |
| `iukc` | func | 11 | `(i32 i32) -> (i32)` |
| `C7qa` | func | 356 | `(i32) -> (i32)` |
| `kkmj` | func | 353 | `(i32) -> (i32)` |
| `R1sR` | func | 110 | `(i32 f64 f64 f64 f64 i32 f64 f64) -> (i32)` |
| `qoqJ` | func | 275 | `(i32 i32) -> ()` |
| `v8eK` | func | 377 | `() -> (i32)` |
| `Dp9q` | func | 363 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `ZIEv` | func | 428 | `(i32) -> (i32)` |
| `wXsc` | func | 264 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `g4hR` | func | 335 | `() -> (i32)` |
| `QUJE` | func | 344 | `(f64) -> (i32)` |
| `S8WP` | func | 260 | `(i32 i32 i32) -> ()` |
| `aDSb` | func | 367 | `() -> (i32)` |
| `nCBH` | func | 407 | `(i32 i32 i32 i32 f64 f64) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 47 · max 47
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1065316, `i32` = i32.const 1065680

## Functions

- 427 bodies · 583,048 code bytes · avg 1.3 KB
- instruction scan: 427 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 17 |
| <= 128 bytes | 72 |
| <= 256 bytes | 60 |
| <= 512 bytes | 67 |
| <= 1024 bytes | 66 |
| <= 2048 bytes | 51 |
| <= 4096 bytes | 31 |
| <= 8192 bytes | 14 |
| <= 16384 bytes | 6 |
| > 16384 bytes | 5 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 151 | 70,423 | 35,005 | local.get×10124, i32.const×4923, local.set×2301, i32.add×2275, local.tee×1786 |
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
| 50 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 86 | 4,230 | 2,192 | local.get×694, i32.const×261, local.set×169, i32.add×115, i32.load×96 |
| 75 | `(i32 i32 i32 i32) -> (i32)` | 33 | 5,266 | 2,454 | local.get×702, i32.const×308, i32.load×167, local.tee×127, end×122 |
| 92 | `(i32 i32 i32 i32 i32 i32 f64 f64) -> (i32)` | 39 | 4,322 | 1,883 | local.get×428, i32.const×290, end×98, local.set×96, i32.load×81 |
| 170 | `(i32 i32 i32 i32 f64 f64) -> (i32)` | 73 | 15,053 | 7,644 | local.get×1984, i32.const×977, local.set×475, local.tee×440, i32.add×434 |
| 284 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 84 | 36,468 | 16,309 | local.get×5116, i32.const×2008, local.set×850, i32.store×742, i32.add×715 |
| 302 | `(i32 i32) -> (i32)` | 147 | 24,203 | 11,061 | local.get×3353, i32.const×1409, local.set×707, end×550, i32.add×477 |
| 374 | `(i32 i32 f64 f64 f64 f64 f64 i32) -> (i32 i32)` | 46 | 3,808 | 1,810 | local.get×450, i32.const×156, local.tee×120, local.set×86, end×78 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
?caveBlocks|heightPitPerturbmid > len|lootChest|lootChestIds,"amount":,"attributes":{"customDisplayName":"customAttributes":{"mobSettings":{"name":"enchantments":{},"enchantmentTier":,"id":
runs it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/sort/stable/quicksort.rs
Mb`?DistRavPerturbyRavinePerturbRavineGenjitter|clusteroasisLake|prefabGeneratororeExistsoreoasisShorelilyPad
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
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 78,873 |
| `i32.const` | 35,911 |
| `local.set` | 15,508 |
| `local.tee` | 15,249 |
| `i32.add` | 13,991 |
| `end` | 12,004 |
| `i32.load` | 10,576 |
| `br_if` | 8,748 |
| `i32.store` | 6,995 |
| `if` | 5,123 |
| `block` | 4,961 |
| `call` | 4,386 |
| `i32.sub` | 3,818 |
| `i32.shl` | 3,723 |
| `i32.eqz` | 3,433 |
| `i32.and` | 3,304 |
| `br` | 3,301 |
| `i64.const` | 3,189 |
| `i64.store` | 3,045 |
| `i64.load` | 2,683 |
| `f64.const` | 2,490 |
| `select` | 2,153 |
| `i32.mul` | 1,811 |
| `i32.or` | 1,729 |
| `f64.load` | 1,600 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 427/427 (degraded: 0)
