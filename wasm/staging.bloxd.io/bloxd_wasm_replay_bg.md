# WASM module: `bloxd_wasm_replay_bg`

> environment **staging.bloxd.io** · build `49qi7v.a32b8f7a` · analyzed 2026-12-30T13:01:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_replay_bg.1ffdcbac56d6ba916b0f.wasm
> 362,504 bytes (354.0 KB) · sha256 `511e9367cdc2b77b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 362,440 → 362,504 bytes (+64)
- data bytes 7,314 → 7,378
- name-section module id `6a3afd590716f142.1145` → `78f8cb5cc26db0ed.1145` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/35 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `Hash table capacity overflow?`; `MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTin`; `cannot modify the panic hook from a panicking thread`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `Hash table capacity overflow%`; `MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTin`; `cannot modify the panic hook from a panicking thread\`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 366 / 5 |
| Exports / imports | 35 / 5 |
| Code bytes (function bodies) | 352,982 (344.7 KB) |
| Total local variables | 2,963 |
| Instructions (scanable bodies) | 172,134 |
| Data segments / bytes | 38 / 7,378 |
| Element segments / entries | 1 / 40 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `78f8cb5cc26db0ed.1145` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 283 | 40 |
| 2 | import | 61 | 5 |
| 3 | function | 368 | 366 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 280 | 35 |
| 9 | element | 86 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 353,633 | 366 |
| 11 | data | 7,692 | 38 |
| 0 | custom:name | 29 | — |

## Types

40 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

5 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ds6f.BYiS` | func | `() -> (f64)` |
| 1 | `ds6f.d73D` | func | `(i32 i32) -> ()` |
| 2 | `ds6f.F40b` | func | `(i32 i32) -> ()` |
| 3 | `ds6f.cV4A` | func | `(i32 i32) -> (i32)` |
| 4 | `ds6f.SEOb` | func | `() -> (i32)` |

## Exports

35 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `heIe` | func | 216 | `(i32 i32 i32) -> ()` |
| `MYUO` | func | 240 | `(i32) -> (i32)` |
| `GQm5` | func | 330 | `(i32 i32 i32 i32) -> (i32)` |
| `bitN` | global | 2 | `` |
| `GmvE` | func | 328 | `(i32 i32) -> (i32)` |
| `JAld` | func | 167 | `(i32 i32 i32 i32) -> ()` |
| `vrtj` | func | 256 | `(i32 i32 i32) -> ()` |
| `Q6Hp` | func | 260 | `(i32) -> ()` |
| `gIdL` | func | 366 | `() -> (i32)` |
| `Gyab` | func | 285 | `(i32) -> (i32)` |
| `jXzB` | func | 246 | `(i32 i32) -> (i32)` |
| `HSH4` | func | 311 | `(i32) -> (i32)` |
| `taCC` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `enml` | func | 201 | `(i32 i32) -> ()` |
| `SoC7` | func | 368 | `() -> ()` |
| `fH3Q` | func | 243 | `(i32) -> (i32)` |
| `RBu6` | func | 229 | `(i32 f64 f64 f64 f64 f64 f64) -> ()` |
| `GGEY` | func | 251 | `(i32 i32 i32) -> ()` |
| `erDw` | func | 254 | `(i32 i32 i32) -> ()` |
| `BvqV` | func | 287 | `(i32) -> (i32)` |
| `Sncy` | func | 207 | `(i32) -> ()` |
| `vGOJ` | func | 182 | `(i32 i32 i32) -> ()` |
| `hvKn` | func | 225 | `() -> (i32)` |
| `c9eK` | func | 237 | `(i32 i32 f32) -> (i32)` |
| `krWl` | func | 186 | `(i32 f32) -> ()` |
| `FJcn` | func | 369 | `() -> (i32)` |
| `ylwl` | func | 258 | `(i32) -> ()` |
| `QN23` | func | 232 | `(i32 i32) -> ()` |
| `WxE2` | func | 183 | `(i32 i32 i32) -> ()` |
| `VxBw` | func | 255 | `(i32) -> (i32)` |
| `lc5a` | func | 259 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `Mv8M` | func | 368 | `() -> ()` |
| `Kr5m` | func | 208 | `(i32) -> ()` |
| `LB2v` | global | 1 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 41 · max 41
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1056448, `i32` = i32.const 1056932

## Functions

- 366 bodies · 352,982 code bytes · avg 964 B
- instruction scan: 366 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 35 |
| <= 64 bytes | 12 |
| <= 128 bytes | 39 |
| <= 256 bytes | 61 |
| <= 512 bytes | 81 |
| <= 1024 bytes | 69 |
| <= 2048 bytes | 36 |
| <= 4096 bytes | 17 |
| <= 8192 bytes | 12 |
| <= 16384 bytes | 2 |
| > 16384 bytes | 2 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32) -> ()` | 106 | 15,535 | 7,208 | local.get×2116, i32.const×843, i32.load×492, local.set×430, local.tee×376 |
| 1 | `(i32 i32) -> ()` | 51 | 20,550 | 9,940 | local.get×3112, i32.const×1100, local.set×563, local.tee×551, i32.load×542 |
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
| 13 | `(i32 i32) -> ()` | 33 | 3,616 | 1,597 | local.get×518, i32.const×199, local.set×93, call×90, i32.load×83 |
| 14 | `(i32 i32) -> ()` | 12 | 2,978 | 1,383 | local.get×404, i32.const×120, br_if×95, local.tee×87, i32.load×71 |
| 15 | `(i32 i32 i32) -> ()` | 16 | 3,066 | 1,325 | local.get×433, i32.const×193, i32.load×81, call×77, i32.add×68 |
| 16 | `(i32 i32 i32) -> ()` | 21 | 2,529 | 1,276 | local.get×390, i32.const×130, local.set×85, i32.load×82, local.tee×78 |
| 18 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 28 | 4,837 | 2,527 | local.get×752, i32.const×327, local.tee×217, i32.add×163, local.set×138 |
| 20 | `(i32 i32) -> ()` | 21 | 3,242 | 1,551 | local.get×496, local.set×151, i32.load×119, i32.const×78, end×74 |
| 23 | `(i32 i32) -> ()` | 38 | 7,482 | 3,960 | local.get×1025, i32.const×383, local.set×296, i64.const×210, end×199 |
| 26 | `(i32 f32 i32 i32) -> ()` | 34 | 6,000 | 2,706 | local.get×809, local.tee×280, f64.mul×242, f64.const×141, i32.const×129 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 19 | 4,199 | 2,095 | local.get×679, i32.const×286, i32.add×197, local.tee×147, i64.load×137 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 15 | 3,538 | 1,736 | local.get×626, i64.load×189, i64.store×152, i32.const×141, local.tee×122 |
| 31 | `(i32 i32) -> ()` | 30 | 4,310 | 1,907 | local.get×579, i32.const×250, i32.load×110, i32.add×100, local.tee×96 |
| 32 | `(i32 f64) -> ()` | 40 | 5,406 | 2,461 | local.get×614, i32.const×285, local.set×154, local.tee×135, i32.add×117 |
| 110 | `(i32 i32 i32 i32 i32 i64 i32 i64 i32 f32 i32) -> ()` | 10 | 3,133 | 1,533 | local.get×311, i32.const×148, local.set×133, end×121, block×94 |
| 211 | `(i32 i32 i32) -> ()` | 42 | 3,560 | 1,557 | local.get×473, i32.const×152, i64.store×89, i64.const×67, i32.add×65 |
| 232 | `(i32 i32 f32) -> (i32)` | 24 | 4,218 | 1,978 | local.get×588, i32.const×248, local.tee×106, local.set×89, i32.load×84 |
| 249 | `(i32 i32 i32) -> ()` | 22 | 3,513 | 1,577 | local.get×492, i32.const×184, i64.store×106, i64.const×95, local.tee×83 |
| 254 | `(i32) -> ()` | 42 | 3,030 | 1,405 | local.get×433, i32.const×195, i32.add×86, local.tee×70, local.set×67 |

## Embedded strings (data segments)

54 printable strings ≥6 chars; largest:

```
Error000102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647484950515253545556575859606162636465666768697071727374757677787980818283848586878889909192939495969
timeFractionlerpModeprepostt3_t2pointPrecomputespreGradientpostGradientdeltareplayedClipNamereplayedClipAgeSecondsanimationDurationMsloopModenodeAnimationsrotationpositionscale
Errornull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/index.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/iter.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/string.rs
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTintfogOnSkyboxfogBlockDistanceOverridet
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
d/index.crates.io-1949cf8c6b5b557f/miniz_oxide-0.9.1/src/inflate/output_buffer.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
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
| `local.get` | 50,921 |
| `i32.const` | 20,348 |
| `local.tee` | 10,597 |
| `local.set` | 8,571 |
| `i32.add` | 8,154 |
| `i32.load` | 8,057 |
| `end` | 7,195 |
| `br_if` | 5,411 |
| `i32.store` | 4,474 |
| `block` | 3,429 |
| `call` | 3,029 |
| `i32.sub` | 2,705 |
| `br` | 2,634 |
| `if` | 2,632 |
| `i64.store` | 2,626 |
| `select` | 2,595 |
| `i64.const` | 2,489 |
| `i64.load` | 2,434 |
| `i32.eq` | 1,429 |
| `i32.load8_u` | 1,324 |
| `i32.ne` | 1,289 |
| `i32.gt_u` | 1,262 |
| `i32.shl` | 1,217 |
| `i32.store8` | 1,197 |
| `i32.eqz` | 1,185 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 366/366 (degraded: 0)
