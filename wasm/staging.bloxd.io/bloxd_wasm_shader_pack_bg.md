# WASM module: `bloxd_wasm_shader_pack_bg`

> environment **staging.bloxd.io** · build `txy4so.c1788b14` · analyzed 2026-12-23T03:01:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_shader_pack_bg.bb19ad0e4548a34bc7ce.wasm
> 355,276 bytes (346.9 KB) · sha256 `12fdc2a2dfbb1b95…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 354,964 → 355,276 bytes (+312)
- data bytes 60,718 → 61,030
- name-section module id `c6c70a1eb4a588d9.1237` → `3d18edc3ff3dd1ce.1237` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/30 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `Like bloxdShadow, but at a point between the camera (t = 0) `; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `    abs acos acosh asin asinh atan atan2 atanh ceil clamp co`; `    subgroupBroadcast subgroupBroadcastFirst subgroupElect s`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`; `Like bloxdShadow, but at a point between the camera (t = 0) `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 276 / 10 |
| Exports / imports | 30 / 10 |
| Code bytes (function bodies) | 291,458 (284.6 KB) |
| Total local variables | 2,085 |
| Instructions (scanable bodies) | 143,402 |
| Data segments / bytes | 128 / 61,030 |
| Element segments / entries | 1 / 94 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `3d18edc3ff3dd1ce.1237` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 338 | 40 |
| 2 | import | 121 | 10 |
| 3 | function | 278 | 276 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 240 | 30 |
| 9 | element | 191 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 291,921 | 276 |
| 11 | data | 62,083 | 128 |
| 0 | custom:name | 29 | — |

## Types

40 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `() -> ()` ×1

## Imports

10 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `BzYq.KDCT` | func | `(i32 i32) -> ()` |
| 1 | `BzYq.JY8j` | func | `(i32) -> ()` |
| 2 | `BzYq.XSLC` | func | `(i32) -> (i32)` |
| 3 | `BzYq.n2Zl` | func | `(i32 i32) -> (f64)` |
| 4 | `BzYq.yCon` | func | `(i32 i32) -> ()` |
| 5 | `BzYq.kuRI` | func | `(i32) -> (i32)` |
| 6 | `BzYq.NpSK` | func | `(i32 i32) -> (i32)` |
| 7 | `BzYq.czQb` | func | `(i32) -> (i32)` |
| 8 | `BzYq.H5ct` | func | `(i32 i32) -> ()` |
| 9 | `BzYq.A7Zi` | func | `(i32 i32) -> (i32)` |

## Exports

30 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jcHd` | func | 220 | `(i32) -> (i32 i32 i32 i32)` |
| `FtV3` | func | 213 | `(i32 i32 i32 i32) -> (i32)` |
| `jAi1` | func | 212 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `TYJz` | func | 209 | `(i32 i32 f64 f64 i32 i32) -> (i32 i32 i32 i32)` |
| `NU7G` | global | 2 | `` |
| `xYPr` | func | 227 | `(i32) -> (i32 i32)` |
| `oT8k` | func | 238 | `() -> (i32 i32)` |
| `ifiM` | func | 284 | `() -> (i32)` |
| `PRIX` | func | 204 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `siyD` | func | 240 | `() -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `xoQK` | func | 237 | `() -> (i32 i32)` |
| `oSeP` | func | 281 | `() -> ()` |
| `N5oP` | func | 256 | `(i32 i32 i32) -> ()` |
| `q0Za` | func | 219 | `(i32) -> (i32 i32 i32 i32)` |
| `eWNo` | func | 226 | `(i32) -> (i32 i32)` |
| `aUcK` | func | 228 | `(i32) -> (i32 i32)` |
| `gsL5` | func | 234 | `(i32) -> (i32 i32)` |
| `TGp4` | global | 1 | `` |
| `CWV7` | func | 211 | `(i32 i32) -> (i32)` |
| `C32A` | func | 232 | `(i32) -> (i32 i32)` |
| `rRfG` | func | 233 | `(i32) -> (i32 i32)` |
| `gaQx` | func | 239 | `() -> (i32 i32)` |
| `TlsR` | func | 156 | `(i32 i32) -> ()` |
| `FsuT` | func | 230 | `(i32) -> (i32 i32)` |
| `bPdu` | func | 281 | `() -> ()` |
| `IAF0` | func | 201 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `GXxd` | func | 231 | `(i32) -> (i32 i32)` |
| `xuFc` | func | 229 | `(i32) -> (i32 i32)` |
| `rMLy` | func | 235 | `(i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 18 pages · max ∞ · shared=False
- table 0: funcref · min 95 · max 95
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1113984, `i32` = i32.const 1114564

## Functions

- 276 bodies · 291,458 code bytes · avg 1.0 KB
- instruction scan: 276 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 48 |
| <= 64 bytes | 18 |
| <= 128 bytes | 27 |
| <= 256 bytes | 30 |
| <= 512 bytes | 67 |
| <= 1024 bytes | 43 |
| <= 2048 bytes | 16 |
| <= 4096 bytes | 14 |
| <= 8192 bytes | 6 |
| <= 16384 bytes | 5 |
| > 16384 bytes | 2 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 24 | 9,637 | 5,162 | local.get×1194, i32.const×998, local.set×538, i32.add×280, end×258 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 25 | 9,121 | 4,881 | local.get×1117, i32.const×931, local.set×521, end×255, i32.and×236 |
| 2 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 25 | 9,069 | 4,863 | local.get×1115, i32.const×931, local.set×521, end×255, i32.and×236 |
| 3 | `() -> ()` | 46 | 9,794 | 4,624 | local.get×1231, i32.const×736, local.set×251, end×250, i32.add×218 |
| 4 | `(i32 i32 i32 i32 i32) -> ()` | 54 | 8,946 | 4,688 | local.get×1854, local.tee×608, select×392, i32.const×289, i32.load×194 |
| 5 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 36 | 7,229 | 3,566 | local.get×951, i32.const×438, local.set×245, i32.add×200, local.tee×199 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 28 | 6,151 | 3,172 | local.get×886, i32.const×451, local.set×291, end×164, i32.add×120 |
| 7 | `(i32 i32 i32 i32) -> ()` | 22 | 5,621 | 2,763 | local.get×684, i32.const×482, i32.add×158, br_if×157, end×156 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 90 | 41,728 | 19,878 | local.get×5229, i32.const×2550, i32.add×1122, i32.load×1084, local.tee×1057 |
| 9 | `(i32) -> (i32)` | 10 | 4,929 | 2,157 | local.get×505, i32.const×449, i32.store×204, local.tee×154, i32.load×105 |
| 10 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 3,169 | 1,696 | local.get×424, i32.const×284, local.set×145, end×87, i32.add×85 |
| 11 | `(i32 i32 i32) -> ()` | 23 | 4,241 | 2,242 | local.get×562, i32.const×444, i32.add×106, end×98, local.set×92 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 31 | 3,098 | 1,575 | local.get×410, i32.const×154, local.tee×94, local.set×90, i32.add×86 |
| 13 | `(i32 i32 i32) -> ()` | 3 | 3,236 | 1,462 | i64.const×372, local.get×222, i64.or×161, i64.and×140, i64.shl×92 |
| 14 | `(i32 i32 i32) -> ()` | 4 | 3,201 | 1,434 | i64.const×346, local.get×219, i64.or×150, i64.and×128, i64.shl×84 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,629 | 1,426 | local.get×340, i32.const×251, local.set×134, end×74, local.tee×71 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,626 | 1,424 | local.get×340, i32.const×249, local.set×133, end×74, local.tee×73 |
| 17 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,567 | 1,402 | local.get×332, i32.const×257, local.set×136, end×73, i32.add×69 |
| 18 | `() -> ()` | 21 | 2,537 | 1,142 | local.get×314, i32.const×191, i32.load×88, call×69, local.tee×67 |
| 19 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 12 | 2,684 | 1,366 | local.get×377, i32.const×209, local.set×95, i32.add×91, local.tee×80 |
| 20 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 12 | 1,743 | 833 | local.get×262, i32.const×100, local.set×55, i32.add×52, i32.load×50 |
| 21 | `(i32 i32 i32) -> ()` | 28 | 3,486 | 1,722 | local.get×473, i32.const×195, local.tee×107, i32.add×93, local.set×85 |
| 24 | `(i32 i32 i32 i32) -> ()` | 16 | 1,823 | 939 | local.get×260, i32.const×105, i32.add×56, local.set×56, end×50 |
| 33 | `(i32 i32) -> ()` | 27 | 2,061 | 1,051 | local.get×231, i32.const×175, local.set×82, i32.add×60, local.tee×57 |
| 67 | `(i32 i32 i32) -> ()` | 5 | 2,108 | 1,015 | i32.const×210, local.get×207, local.tee×66, i32.add×47, local.set×44 |
| 191 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 97 | 42,785 | 20,204 | local.get×5548, i32.const×2846, local.set×1220, local.tee×1076, i32.add×1050 |
| 194 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32 i32)` | 27 | 3,168 | 1,516 | local.get×473, i32.const×190, local.set×96, i32.store×82, end×80 |
| 199 | `(i32 i32 f64 f64 i32 i32) -> (i32 i32 i32 i32)` | 30 | 3,118 | 1,545 | local.get×433, i32.const×188, local.set×93, end×91, i32.load×70 |
| 202 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` | 24 | 1,901 | 949 | local.get×257, i32.const×151, local.set×73, end×49, i32.add×42 |
| 230 | `() -> (i32 i32)` | 39 | 6,188 | 2,745 | local.get×761, i32.const×365, local.set×159, i32.add×152, end×139 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
, with an argument that has a type, such as 0.5f or an inputPacks can't declare names starting with bloxd, other than the hook functions bloxd<Terrain|Liquid|Model><Vertex|Surface|Light>, bloxdSkyLigh
Each textureId has a name: bloxdTextureId followed by its texture pack filename, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,skip the frame number, e.g. bloxdTextureIdLava for
terrainmodelsundefinedDefined for liquids, enabling bloxdOpaqueBehind().Defined for liquids and non-strict games.Defined in strict games, which enforce visibility.bloxdFragmentBlockPositionbloxdShadow
A line starting with # must be #define, #ifdef, #ifndef, #else or #endif.defineifdefifndefelseendifThis #ifdef or #ifndef already has an #else.#define takes only a flag name; values use const.Names st
The sky's colour in a direction, e.g. for reflections: what bloxdSkyLightreturns, or the skybox's in games with one. It has the Earth sky's small sundisc, but not the fog or the day/night cycle's star
pack_var<private> bloxdValidationP: vec4f;    let p = bloxdValidationP;@vertexfn bloxdValidateVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {    let p = vec4f(f32(i));    return ve
mixsmoothstepreflectrefractfaceForwardtransposedeterminantquantizeToF16modffrexpldexpextractBitsinsertBitsbitcastpack4x8snormpack4x8unormpack2x16snormpack2x16unormpack2x16floatpack4xI8pack4xU8pack4xI8
@compute @workgroup_size(1)fn bloxdValidateSkyCells(@builtin(global_invocation_id) g: vec3u) {    bloxdValidationP = vec4f(vec3f(g), 1.0);vec2iparray<vec4f, 9>(p, p, p, p, p, p, p, p, p)vec4u(p)vec3u(
called `Option::unwrap()` on a `None` value0001020304050607080910111213141516171819202122232425262728293031323334353637383940414243444546474849505152535455565758596061626364656667686970717273747576777
bloxdTerrainVertexbloxdTerrainSurfacebloxdTerrainLightbloxdLiquidVertexbloxdLiquidSurfacebloxdLiquidLightbloxdModelVertexbloxdModelSurfacebloxdModelLightbloxdDefaultSurfacebloxdDefaultLightbloxdDefaul
Using a fragment's position and normal, identify the block's world position.Terrain looks half a block behind the face, and models 1/64 behind. Wherethat point is inside a placed block model's own blo
The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry(dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.Only valid in surface and light hooks, and in func
BloxdSurfaceTexel width and height of the textures bloxdTexel reads for round(mipLevel):atlas textures, which all share the same size, or a face's own texture, e.g.one player's skin. 1 by 1 for faces 
BloxdSkyInThe Earth sky's colour at sky.position, as the engine draws it from sky'sluminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of yourown, start from it and overwrite the colour.
pathsourcetexture namealias namealias texturelineNumlinePosmessagemessage typeterrainwatermodelsskylightingmovesGeometryanimatedsceneDepthsunShadowsstrictdiagnostic filediagnostic message
position: vec3f, normal: vec3ft: f32offset: f32, count: u32textureId: u32, uv: vec2f, mipLevel: f32vec4fmipLevel: f32vec2uarray<vec4f, 9>direction: vec3fsky: BloxdSkyInBloxdSkycover: f32
Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.1 on flags.emissive faces.
, BLOXD_LIGHTING was removed in apiVersion 5; test bloxdLit() in code instead.This conditional isn't closed with #endif before the end of the file.bloxdSkyLight
Like bloxdShadow, but at a point between the camera (t = 0) and the fragment(t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.l
BloxdOpaqueBehindThe mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, inone call. offset is clamped to 0-1, and count to 1 to 2^24.
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 37,758 |
| `i32.const` | 20,426 |
| `local.set` | 8,626 |
| `local.tee` | 7,498 |
| `i32.add` | 7,147 |
| `end` | 6,905 |
| `i32.load` | 5,819 |
| `br_if` | 4,153 |
| `i32.store` | 3,284 |
| `block` | 2,973 |
| `if` | 2,785 |
| `i64.const` | 2,729 |
| `call` | 2,621 |
| `i32.and` | 2,324 |
| `br` | 2,318 |
| `i32.sub` | 2,089 |
| `i32.shl` | 1,618 |
| `i64.store` | 1,593 |
| `i64.load` | 1,585 |
| `i32.or` | 1,303 |
| `i32.eqz` | 1,242 |
| `i32.eq` | 1,217 |
| `i32.load8_u` | 1,116 |
| `select` | 990 |
| `i32.ne` | 891 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 276/276 (degraded: 0)
