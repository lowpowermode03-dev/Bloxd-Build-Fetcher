# WASM module: `bloxd_wasm_replay_bg`

> environment **staging.bloxd.io** · build `emduab.0f45d2ca` · analyzed 2027-01-01T01:02:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_replay_bg.b4514c7185e8cbd33eda.wasm
> 363,010 bytes (354.5 KB) · sha256 `8a445ea55730d599…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 362,440 → 363,010 bytes (+570)
- defined functions 366 → 367
- code bytes 352,982 → 353,549
- name-section module id `38a5750d2c5f3907.1145` → `d55e06959253fda6.1146`
- export identifiers rotated by the obfuscator: 1/35 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 367 / 5 |
| Exports / imports | 35 / 5 |
| Code bytes (function bodies) | 353,549 (345.3 KB) |
| Total local variables | 2,977 |
| Instructions (scanable bodies) | 172,322 |
| Data segments / bytes | 38 / 7,314 |
| Element segments / entries | 1 / 40 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `d55e06959253fda6.1146` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 283 | 40 |
| 2 | import | 61 | 5 |
| 3 | function | 369 | 367 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 280 | 35 |
| 9 | element | 86 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 354,202 | 367 |
| 11 | data | 7,628 | 38 |
| 0 | custom:name | 29 | — |

## Types

40 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

5 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `QS9g.Ul82` | func | `() -> (f64)` |
| 1 | `QS9g.q1iD` | func | `(i32 i32) -> ()` |
| 2 | `QS9g.SY0G` | func | `(i32 i32) -> ()` |
| 3 | `QS9g.mpOr` | func | `(i32 i32) -> (i32)` |
| 4 | `QS9g.rILm` | func | `() -> (i32)` |

## Exports

35 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `D9o9` | func | 259 | `(i32) -> ()` |
| `VZnk` | func | 370 | `() -> (i32)` |
| `yDhd` | global | 1 | `` |
| `IcEZ` | func | 233 | `(i32 i32) -> ()` |
| `sF1T` | func | 244 | `(i32) -> (i32)` |
| `umOM` | func | 255 | `(i32 i32 i32) -> ()` |
| `UZ9o` | func | 331 | `(i32 i32 i32 i32) -> (i32)` |
| `vxlW` | func | 230 | `(i32 f64 f64 f64 f64 f64 f64) -> ()` |
| `memory` | memory | 0 | `` |
| `bdjG` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |
| `kOO2` | func | 257 | `(i32 i32 i32) -> ()` |
| `Czpj` | func | 209 | `(i32) -> ()` |
| `xkH6` | func | 312 | `(i32) -> (i32)` |
| `ycnz` | func | 369 | `() -> ()` |
| `NUay` | func | 369 | `() -> ()` |
| `etO2` | func | 187 | `(i32 f32) -> ()` |
| `h9b2` | func | 367 | `() -> (i32)` |
| `t81q` | func | 238 | `(i32 i32 f32) -> (i32)` |
| `ccoY` | func | 202 | `(i32 i32) -> ()` |
| `Zx8Q` | func | 208 | `(i32) -> ()` |
| `AyNU` | func | 288 | `(i32) -> (i32)` |
| `tPGX` | func | 217 | `(i32 i32 i32) -> ()` |
| `gc90` | func | 329 | `(i32 i32) -> (i32)` |
| `aRF3` | func | 261 | `(i32) -> ()` |
| `cwwf` | func | 247 | `(i32 i32) -> (i32)` |
| `nIVS` | func | 256 | `(i32) -> (i32)` |
| `YZHj` | func | 252 | `(i32 i32 i32) -> ()` |
| `Y7sG` | func | 286 | `(i32) -> (i32)` |
| `Ex4q` | func | 241 | `(i32) -> (i32)` |
| `zNNy` | func | 183 | `(i32 i32 i32) -> ()` |
| `g5Pu` | global | 2 | `` |
| `BW8I` | func | 260 | `(i32) -> ()` |
| `QNK5` | func | 167 | `(i32 i32 i32 i32) -> ()` |
| `O4El` | func | 226 | `() -> (i32)` |
| `eXyx` | func | 184 | `(i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 41 · max 41
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1056384, `i32` = i32.const 1056868

## Functions

- 367 bodies · 353,549 code bytes · avg 963 B
- instruction scan: 367 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 35 |
| <= 64 bytes | 12 |
| <= 128 bytes | 39 |
| <= 256 bytes | 61 |
| <= 512 bytes | 82 |
| <= 1024 bytes | 70 |
| <= 2048 bytes | 35 |
| <= 4096 bytes | 17 |
| <= 8192 bytes | 12 |
| <= 16384 bytes | 2 |
| > 16384 bytes | 2 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32) -> ()` | 106 | 15,697 | 7,244 | local.get×2128, i32.const×843, i32.load×492, local.set×430, local.tee×376 |
| 1 | `(i32 i32) -> ()` | 57 | 20,582 | 9,917 | local.get×3165, i32.const×1087, local.set×548, local.tee×529, i32.load×525 |
| 2 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 44 | 11,405 | 5,887 | local.get×1677, i32.const×838, local.set×454, i32.add×301, local.tee×289 |
| 3 | `(i32 i32 i32) -> ()` | 40 | 6,280 | 3,229 | local.get×940, i32.const×396, local.set×220, local.tee×198, i32.add×167 |
| 4 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 4,829 | 2,568 | local.get×900, local.tee×285, i32.const×246, i32.add×156, select×143 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 22 | 7,171 | 3,841 | local.get×1297, local.tee×483, i32.const×380, i32.add×234, select×226 |
| 6 | `(i32) -> (i32)` | 10 | 4,933 | 2,157 | local.get×505, i32.const×449, i32.store×204, local.tee×154, i32.load×105 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 22 | 4,018 | 2,067 | local.get×648, local.tee×207, i32.const×150, i32.load×127, local.set×123 |
| 8 | `(i32 i32 i32 i32) -> ()` | 75 | 40,691 | 19,424 | local.get×5828, i32.const×2590, local.tee×1007, i32.add×995, i32.load×969 |
| 9 | `(i32 i32 i32) -> ()` | 43 | 8,040 | 4,031 | local.get×1172, i32.const×451, local.set×285, i32.load×241, local.tee×217 |
| 10 | `(i32 i32 i32 i32 i32) -> ()` | 28 | 3,290 | 1,838 | local.get×754, local.tee×218, select×149, i32.const×95, i32.lt_s×81 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 16 | 3,576 | 1,848 | local.get×665, local.tee×177, i64.load×174, i32.const×133, i64.store×102 |
| 12 | `(i32 i32) -> ()` | 26 | 3,891 | 1,843 | local.get×535, i32.const×261, i32.load×114, i32.add×109, local.tee×107 |
| 13 | `(i32 i32) -> ()` | 33 | 3,623 | 1,600 | local.get×520, i32.const×198, local.set×94, call×90, i32.load×83 |
| 14 | `(i32 i32) -> ()` | 12 | 2,978 | 1,383 | local.get×404, i32.const×120, br_if×95, local.tee×87, i32.load×71 |
| 15 | `(i32 i32 i32) -> ()` | 16 | 3,066 | 1,325 | local.get×433, i32.const×193, i32.load×81, call×77, i32.add×68 |
| 16 | `(i32 i32 i32) -> ()` | 21 | 2,529 | 1,276 | local.get×390, i32.const×130, local.set×85, i32.load×82, local.tee×78 |
| 18 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 28 | 4,837 | 2,527 | local.get×752, i32.const×327, local.tee×217, i32.add×163, local.set×138 |
| 20 | `(i32 i32) -> ()` | 21 | 3,242 | 1,551 | local.get×496, local.set×151, i32.load×119, i32.const×78, end×74 |
| 23 | `(i32 i32) -> ()` | 38 | 7,482 | 3,960 | local.get×1025, i32.const×383, local.set×296, i64.const×210, end×199 |
| 26 | `(i32 f32 i32 i32) -> ()` | 34 | 6,000 | 2,706 | local.get×809, local.tee×280, f64.mul×242, f64.const×141, i32.const×129 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 19 | 4,199 | 2,095 | local.get×679, i32.const×286, i32.add×197, local.tee×147, i64.load×137 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 15 | 3,538 | 1,736 | local.get×626, i64.load×189, i64.store×152, i32.const×141, local.tee×122 |
| 31 | `(i32 i32) -> ()` | 30 | 4,325 | 1,913 | local.get×581, i32.const×251, i32.load×110, i32.add×100, local.tee×96 |
| 32 | `(i32 f64) -> ()` | 40 | 5,406 | 2,461 | local.get×614, i32.const×285, local.set×154, local.tee×135, i32.add×117 |
| 110 | `(i32 i32 i32 i32 i32 i64 i32 i64 i32 f32 i32) -> ()` | 10 | 3,133 | 1,533 | local.get×311, i32.const×148, local.set×133, end×121, block×94 |
| 212 | `(i32 i32 i32) -> ()` | 42 | 3,560 | 1,557 | local.get×473, i32.const×152, i64.store×89, i64.const×67, i32.add×65 |
| 233 | `(i32 i32 f32) -> (i32)` | 24 | 4,218 | 1,978 | local.get×588, i32.const×248, local.tee×106, local.set×89, i32.load×84 |
| 250 | `(i32 i32 i32) -> ()` | 22 | 3,513 | 1,577 | local.get×492, i32.const×184, i64.store×106, i64.const×95, local.tee×83 |
| 255 | `(i32) -> ()` | 42 | 3,030 | 1,405 | local.get×433, i32.const×195, i32.add×86, local.tee×70, local.set×67 |

## Embedded strings (data segments)

54 printable strings ≥6 chars; largest:

```
Error000102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647484950515253545556575859606162636465666768697071727374757677787980818283848586878889909192939495969
timeFractionlerpModeprepostt3_t2pointPrecomputespreGradientpostGradientdeltareplayedClipNamereplayedClipAgeSecondsanimationDurationMsloopModenodeAnimationsrotationpositionscale
Errornull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTintfogOnSkyboxfogBlockDistanceOverride(
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
d/index.crates.io-1949cf8c6b5b557f/miniz_oxide-0.9.1/src/inflate/output_buffer.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/index.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/iter.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/string.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/fmt.rs
d/index.crates.io-1949cf8c6b5b557f/miniz_oxide-0.9.1/src/inflate/core.rs
assertion failed: (source_pos + 3) & out_buf_size_mask < out_slice.len()
assertion failed: (source_pos + 1) & out_buf_size_mask < out_slice.len()
assertion failed: (source_pos + 2) & out_buf_size_mask < out_slice.len()
attempted to take ownership of Rust value while it was borrowed
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 51,029 |
| `i32.const` | 20,345 |
| `local.tee` | 10,587 |
| `local.set` | 8,561 |
| `i32.add` | 8,152 |
| `i32.load` | 8,052 |
| `end` | 7,206 |
| `br_if` | 5,418 |
| `i32.store` | 4,487 |
| `block` | 3,438 |
| `call` | 3,033 |
| `i32.sub` | 2,701 |
| `i64.store` | 2,647 |
| `br` | 2,641 |
| `if` | 2,637 |
| `select` | 2,597 |
| `i64.const` | 2,493 |
| `i64.load` | 2,433 |
| `i32.eq` | 1,430 |
| `i32.load8_u` | 1,328 |
| `i32.ne` | 1,287 |
| `i32.gt_u` | 1,256 |
| `i32.shl` | 1,215 |
| `i32.store8` | 1,203 |
| `i32.eqz` | 1,188 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 367/367 (degraded: 0)
