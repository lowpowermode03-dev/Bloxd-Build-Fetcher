# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `teh2lt.de3f7299` · analyzed 2026-12-24T02:02:16+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.9150ae52a5eff2cba73f.wasm
> 6,893,413 bytes (6.6 MB) · sha256 `8a4dbf4ae3ed201f…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,835,000 → 6,893,413 bytes (+58,413)
- defined functions 3,366 → 3,373
- code bytes 4,708,441 → 4,714,568
- data bytes 2,049,331 → 2,101,448
- name-section module id `1e4576d4909d6c7d.12043` → `0998c67b45964b94.12061`
- export signatures: +1 × `(i32) -> (i32 i32)`
- export identifiers rotated by the obfuscator: 1/187 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `              !!!!!!!!!!!!!!""""""""""""""##############$$$$`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanC`; `!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin`
- removed embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,373 / 306 |
| Exports / imports | 187 / 307 |
| Code bytes (function bodies) | 4,714,568 (4.5 MB) |
| Total local variables | 35,881 |
| Instructions (scanable bodies) | 2,205,172 |
| Data segments / bytes | 7,332 / 2,101,448 |
| Element segments / entries | 1 / 826 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `0998c67b45964b94.12061` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,703 | 198 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,444 | 3373 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,497 | 187 |
| 9 | element | 1,659 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,720,774 | 3373 |
| 11 | data | 2,160,541 | 7332 |
| 0 | custom:name | 30 | — |

## Types

198 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `eMv2.qthG` | memory | `[128..14648]` |
| 0 | `eMv2.Dey0` | func | `(i32) -> (f64)` |
| 1 | `eMv2.dbCJ` | func | `(i32) -> (i32)` |
| 2 | `eMv2.sMe1` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `eMv2.I4rK` | func | `(i32) -> (i32)` |
| 4 | `eMv2.SluO` | func | `(i32) -> ()` |
| 5 | `eMv2.qH95` | func | `(i32 i32) -> ()` |
| 6 | `eMv2.LJlc` | func | `(i32 i32) -> ()` |
| 7 | `eMv2.M9Vj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `eMv2.W1Ar` | func | `(i32 i32) -> (i32)` |
| 9 | `eMv2.qOn5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `eMv2.wPyb` | func | `(i32 i32) -> (i32)` |
| 11 | `eMv2.a1oT` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `eMv2.L60P` | func | `(i32) -> (i32)` |
| 13 | `eMv2.QeWY` | func | `(i32 i32) -> (i32)` |
| 14 | `eMv2.qPLJ` | func | `(i32 i32) -> (i32)` |
| 15 | `eMv2.l59f` | func | `(i32 i32) -> ()` |
| 16 | `eMv2.pPLq` | func | `(i32) -> (i32)` |
| 17 | `eMv2.mYT8` | func | `(i32) -> (i32)` |
| 18 | `eMv2.udeI` | func | `(i32) -> (i32)` |
| 19 | `eMv2.zFg5` | func | `(i32) -> ()` |
| 20 | `eMv2.va4k` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `eMv2.qlHc` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `eMv2.fdlj` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `eMv2.RwMP` | func | `(i32) -> ()` |
| 24 | `eMv2.hI6l` | func | `(i32 i32) -> ()` |
| 25 | `eMv2.ABAz` | func | `(i32 i32) -> ()` |
| 26 | `eMv2.wJJT` | func | `(i32 i32) -> (i32)` |
| 27 | `eMv2.brTQ` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `eMv2.kXKI` | func | `(i32) -> (i32)` |
| 29 | `eMv2.tvbK` | func | `(i32 i32) -> ()` |
| 30 | `eMv2.f9Sw` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `eMv2.EKZU` | func | `(i32) -> (i32)` |
| 32 | `eMv2.wELd` | func | `(i32) -> (i32)` |
| 33 | `eMv2.CvUY` | func | `(i32) -> (i32)` |
| 34 | `eMv2.jOaV` | func | `() -> (f64)` |
| 35 | `eMv2.fXtC` | func | `(i32 i32) -> (i32)` |
| 36 | `eMv2.VEip` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `eMv2.ndhr` | func | `(i32) -> (i32)` |
| 38 | `eMv2.AEo7` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `eMv2.tRyd` | func | `(i32) -> (i32)` |
| 40 | `eMv2.lsAN` | func | `(i32 i32) -> ()` |
| 41 | `eMv2.BqSU` | func | `(i32 i32) -> (i32)` |
| 42 | `eMv2.Bi3M` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `eMv2.I7TD` | func | `(i32) -> (i32)` |
| 44 | `eMv2.hOtR` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `eMv2.PAGN` | func | `(i32) -> ()` |
| 46 | `eMv2.aeHm` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `eMv2.eeqn` | func | `() -> (i32)` |
| 48 | `eMv2.oG57` | func | `(i32) -> (i32)` |
| 49 | `eMv2.Djq5` | func | `(i32 i32 i32) -> ()` |
| 50 | `eMv2.oUBf` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `eMv2.yvXN` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `eMv2.HdhV` | func | `(i32 i32) -> ()` |
| 53 | `eMv2.EqPp` | func | `(i32 i32) -> ()` |
| 54 | `eMv2.VFLN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `eMv2.FBLy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `eMv2.kLSK` | func | `(i32 f32 f32) -> ()` |
| 57 | `eMv2.SH9x` | func | `(i32 f32 f32) -> ()` |
| 58 | `eMv2.nmUm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `eMv2.i9Y8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `eMv2.CU48` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `eMv2.I0N8` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `eMv2.tSMa` | func | `(i32 i32 i32) -> ()` |
| 63 | `eMv2.wNct` | func | `(i32 i32 i32) -> ()` |
| 64 | `eMv2.SW5m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `eMv2.QGd8` | func | `(i32 i32 i32) -> ()` |
| 66 | `eMv2.bXn4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `eMv2.ftuC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `eMv2.Jj9l` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `eMv2.f24b` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `eMv2.Y3xy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `eMv2.vndP` | func | `(i32) -> (i32)` |
| 72 | `eMv2.Rdo8` | func | `(i32) -> ()` |
| 73 | `eMv2.aKMJ` | func | `(i32) -> ()` |
| 74 | `eMv2.enUE` | func | `(i32) -> ()` |
| 75 | `eMv2.OmhD` | func | `(i32 i32) -> (i32)` |
| 76 | `eMv2.DdTK` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `eMv2.cBQe` | func | `(i32 i32 i32) -> ()` |
| 78 | `eMv2.BlpQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `eMv2.VLTn` | func | `() -> (f64)` |
| 80 | `eMv2.CLxC` | func | `() -> (f64)` |
| 81 | `eMv2.sVjC` | func | `(i32 i32) -> ()` |
| 82 | `eMv2.GmwJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `eMv2.CuF4` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `eMv2.bR5p` | func | `(i32 i32 i32) -> ()` |
| 85 | `eMv2.qfev` | func | `(i32 i32 i32) -> ()` |
| 86 | `eMv2.heou` | func | `(i32 i32) -> ()` |
| 87 | `eMv2.yjb4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `eMv2.itLt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `eMv2.ufqL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `eMv2.W75u` | func | `(i32 i32) -> ()` |
| 91 | `eMv2.XfFf` | func | `(i32 i32) -> ()` |
| 92 | `eMv2.t0vX` | func | `(i32) -> (i32)` |
| 93 | `eMv2.fVR4` | func | `(i32 i32 i32) -> ()` |
| 94 | `eMv2.OMUD` | func | `(i32 i32 i32) -> ()` |
| 95 | `eMv2.MTRF` | func | `(i32) -> (i32)` |
| 96 | `eMv2.nmQJ` | func | `(i32) -> (i32)` |
| 97 | `eMv2.XdPu` | func | `(i32 i32) -> ()` |
| 98 | `eMv2.o7ZJ` | func | `(i32 i32) -> ()` |
| 99 | `eMv2.UNUg` | func | `(i32 i32) -> ()` |
| 100 | `eMv2.uOEF` | func | `(i32 i32) -> ()` |
| 101 | `eMv2.wecm` | func | `(i32 i32 i32) -> ()` |
| 102 | `eMv2.mw9t` | func | `(i32 i32 i32) -> ()` |
| 103 | `eMv2.yph2` | func | `(i32 i32 f32) -> ()` |
| 104 | `eMv2.sZhp` | func | `(i32 i32 f32) -> ()` |
| 105 | `eMv2.ialr` | func | `(i32 i32 i32) -> ()` |
| 106 | `eMv2.FR1g` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `eMv2.vMTx` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `eMv2.Zzdv` | func | `(i32 i32) -> ()` |
| 109 | `eMv2.umgl` | func | `(i32 i32) -> ()` |
| 110 | `eMv2.vuuu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `eMv2.E3OD` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `eMv2.pn7h` | func | `(i32 i32 i32) -> ()` |
| 113 | `eMv2.CE1v` | func | `(i32 i32 i32) -> ()` |
| 114 | `eMv2.OhBU` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `eMv2.yZNC` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `eMv2.qJ1w` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `eMv2.S0Bn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `eMv2.ATpW` | func | `(i32 i32) -> ()` |
| 119 | `eMv2.TMvO` | func | `(i32 i32) -> ()` |
| 120 | `eMv2.eks8` | func | `(i32 i32) -> (i32)` |
| 121 | `eMv2.c1fe` | func | `(i32 i32) -> (i32)` |
| 122 | `eMv2.mP2j` | func | `(i32) -> (i32)` |
| 123 | `eMv2.Da4z` | func | `(i32) -> (i32)` |
| 124 | `eMv2.PPvg` | func | `(i32 i32) -> ()` |
| 125 | `eMv2.eRVo` | func | `(i32 i32) -> ()` |
| 126 | `eMv2.IhdW` | func | `(i32) -> (i32)` |
| 127 | `eMv2.dPV8` | func | `(i32) -> (i32)` |
| 128 | `eMv2.vcDT` | func | `(i32) -> (i32)` |
| 129 | `eMv2.c81o` | func | `(i32 i32) -> ()` |
| 130 | `eMv2.ywuO` | func | `(i32 i32) -> ()` |
| 131 | `eMv2.H0kR` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `eMv2.Wxxt` | func | `(i32 i32 i32) -> ()` |
| 133 | `eMv2.sVlO` | func | `(i32 i32 i32) -> ()` |
| 134 | `eMv2.WlOv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `eMv2.VPpJ` | func | `(i32 i32) -> ()` |
| 136 | `eMv2.Xubf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `eMv2.m29I` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `eMv2.V1ZL` | func | `(i32) -> ()` |
| 139 | `eMv2.Prv9` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `eMv2.mZYK` | func | `(i32 i32 i32) -> ()` |
| 141 | `eMv2.kcaU` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `eMv2.eDWc` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `eMv2.OgIb` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `eMv2.VFG2` | func | `(i32 i32) -> ()` |
| 145 | `eMv2.wDre` | func | `(i32) -> (i32)` |
| 146 | `eMv2.qVKS` | func | `(i32 i32) -> ()` |
| 147 | `eMv2.RaJi` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `eMv2.K1Gk` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `eMv2.e1Ub` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `eMv2.n1GQ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `eMv2.qc1K` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `eMv2.hdOO` | func | `(i32 i32) -> ()` |
| 153 | `eMv2.IQQo` | func | `(i32 i32) -> ()` |
| 154 | `eMv2.sDIA` | func | `(i32 i32) -> ()` |
| 155 | `eMv2.RUrH` | func | `(i32 i32) -> ()` |
| 156 | `eMv2.bzI0` | func | `(i32) -> (i32)` |
| 157 | `eMv2.ANrS` | func | `(i32) -> (i32)` |
| 158 | `eMv2.Z2U4` | func | `(i32) -> (i32)` |
| 159 | `eMv2.vkxn` | func | `(i32) -> (i32)` |
| 160 | `eMv2.XJuT` | func | `(i32) -> (i32)` |
| 161 | `eMv2.e43W` | func | `(i32) -> (i32)` |
| 162 | `eMv2.gcBJ` | func | `() -> (i32)` |
| 163 | `eMv2.k940` | func | `() -> (i32)` |
| 164 | `eMv2.QGav` | func | `() -> (i32)` |
| 165 | `eMv2.WkSC` | func | `() -> (i32)` |
| 166 | `eMv2.k3h3` | func | `(i32 i32) -> (i32)` |
| 167 | `eMv2.OQ3y` | func | `(i32) -> ()` |
| 168 | `eMv2.qLf2` | func | `(i32 i32) -> (i32)` |
| 169 | `eMv2.QVxp` | func | `(i32) -> (i32)` |
| 170 | `eMv2.ZhFi` | func | `(i32) -> (i32)` |
| 171 | `eMv2.XSgO` | func | `(i32 i32) -> ()` |
| 172 | `eMv2.yerA` | func | `(i32) -> (i32)` |
| 173 | `eMv2.WAQn` | func | `(i32 i32) -> ()` |
| 174 | `eMv2.Rat4` | func | `(i32) -> (i32)` |
| 175 | `eMv2.Uygq` | func | `(i32) -> (i32)` |
| 176 | `eMv2.Gnot` | func | `(i32) -> ()` |
| 177 | `eMv2.cBif` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `eMv2.qz14` | func | `(i32) -> (i32)` |
| 179 | `eMv2.Vwla` | func | `(i32) -> (i32)` |
| 180 | `eMv2.q9Dy` | func | `(i32 i32) -> (i32)` |
| 181 | `eMv2.f7fv` | func | `(i32) -> ()` |
| 182 | `eMv2.LZUZ` | func | `(i32) -> (i32)` |
| 183 | `eMv2.yJhx` | func | `(i32 i32) -> (i32)` |
| 184 | `eMv2.rjHN` | func | `() -> (i32)` |
| 185 | `eMv2.u1Mj` | func | `(i32 i32) -> (i32)` |
| 186 | `eMv2.WIqG` | func | `(i32 i32) -> ()` |
| 187 | `eMv2.U97W` | func | `(i32 i32) -> ()` |
| 188 | `eMv2.uczR` | func | `(i32 i32) -> ()` |
| 189 | `eMv2.m1PQ` | func | `(i32 i32) -> ()` |
| 190 | `eMv2.flen` | func | `(i32 i32 i32) -> ()` |
| 191 | `eMv2.BQkD` | func | `(i32 i32 i32) -> ()` |
| 192 | `eMv2.ee6u` | func | `(i32 i32) -> ()` |
| 193 | `eMv2.Golf` | func | `(i32 i32) -> ()` |
| 194 | `eMv2.CLWX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `eMv2.pHSk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `eMv2.WkSk` | func | `(i32 i32) -> ()` |
| 197 | `eMv2.bPh2` | func | `(i32 i32) -> ()` |
| 198 | `eMv2.bxFu` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `eMv2.TRUG` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `eMv2.QETQ` | func | `(i32 f32) -> ()` |
| 201 | `eMv2.ohUT` | func | `(i32 f32) -> ()` |
| 202 | `eMv2.Og2u` | func | `(i32 i32) -> ()` |
| 203 | `eMv2.khFR` | func | `(i32 i32) -> ()` |
| 204 | `eMv2.o03V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `eMv2.qcpT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `eMv2.sJWO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `eMv2.P5Ws` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `eMv2.tngz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `eMv2.cWVQ` | func | `(i32) -> (i32)` |
| 210 | `eMv2.NTCK` | func | `(i32) -> (i32)` |
| 211 | `eMv2.eNcY` | func | `(i32 i32 i32) -> ()` |
| 212 | `eMv2.fghp` | func | `(i32 i32 i32) -> ()` |
| 213 | `eMv2.cTjf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `eMv2.osks` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `eMv2.U7xu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `eMv2.BiDs` | func | `(i32) -> (i32)` |
| 217 | `eMv2.ZJyV` | func | `(i32) -> (i32)` |
| 218 | `eMv2.Y5bu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `eMv2.zEBS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `eMv2.KXYI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `eMv2.UdhQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `eMv2.e5sa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `eMv2.EvAn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `eMv2.FY24` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `eMv2.dK7Q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `eMv2.O4j4` | func | `(i32 i32 i32) -> ()` |
| 227 | `eMv2.jEPT` | func | `(i32 i32 i32) -> ()` |
| 228 | `eMv2.MvK1` | func | `(i32 i32) -> ()` |
| 229 | `eMv2.x8du` | func | `(i32 i32) -> ()` |
| 230 | `eMv2.wHxe` | func | `(i32 i32) -> ()` |
| 231 | `eMv2.dCBv` | func | `(i32 i32) -> ()` |
| 232 | `eMv2.zZ9X` | func | `(i32 i32) -> ()` |
| 233 | `eMv2.AhtO` | func | `(i32 i32) -> ()` |
| 234 | `eMv2.NOfZ` | func | `(i32 f32 f32) -> ()` |
| 235 | `eMv2.T9rm` | func | `(i32 f32 f32) -> ()` |
| 236 | `eMv2.EQdW` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `eMv2.MALX` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `eMv2.pjmj` | func | `(i32 i32 i32) -> ()` |
| 239 | `eMv2.jdPz` | func | `(i32 i32) -> ()` |
| 240 | `eMv2.NgSN` | func | `(i32 i32) -> ()` |
| 241 | `eMv2.nD0v` | func | `(i32 i32 i32) -> ()` |
| 242 | `eMv2.LkUe` | func | `(i32 i32 i32) -> ()` |
| 243 | `eMv2.mqAj` | func | `(i32 i32 i32) -> ()` |
| 244 | `eMv2.SVSV` | func | `(i32 i32 i32) -> ()` |
| 245 | `eMv2.xLzb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `eMv2.JNO0` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `eMv2.zbxY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `eMv2.f23g` | func | `(i32 i32 i32) -> ()` |
| 249 | `eMv2.HiGl` | func | `(i32 i32 i32) -> ()` |
| 250 | `eMv2.mV9b` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `eMv2.CtNx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `eMv2.fYnU` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `eMv2.iG9V` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `eMv2.GZL0` | func | `(i32) -> (i32)` |
| 255 | `eMv2.quw2` | func | `(i32) -> (i32)` |
| 256 | `eMv2.OErG` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `eMv2.oU8l` | func | `(i32 i32) -> ()` |
| 258 | `eMv2.c1rw` | func | `(i32 i32) -> ()` |
| 259 | `eMv2.PVQX` | func | `(i32 i32) -> (i32)` |
| 260 | `eMv2.nVmz` | func | `(i32 i32) -> (i32)` |
| 261 | `eMv2.DPTi` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `eMv2.ih3U` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `eMv2.rwZl` | func | `(i32 i32) -> ()` |
| 264 | `eMv2.O9hj` | func | `(i32 i32) -> ()` |
| 265 | `eMv2.eeaB` | func | `(i32) -> (i32)` |
| 266 | `eMv2.dp9j` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `eMv2.WiDO` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `eMv2.nh22` | func | `(i32) -> ()` |
| 269 | `eMv2.pFJs` | func | `(i32 i32) -> ()` |
| 270 | `eMv2.JVoo` | func | `(i32 i32) -> ()` |
| 271 | `eMv2.e3Vg` | func | `(i32 i32) -> ()` |
| 272 | `eMv2.Pyd0` | func | `(i32 i32) -> ()` |
| 273 | `eMv2.CDXC` | func | `(i32 i32) -> ()` |
| 274 | `eMv2.RlYd` | func | `(i32 i32) -> ()` |
| 275 | `eMv2.jYjZ` | func | `(i32 i32) -> ()` |
| 276 | `eMv2.jwaD` | func | `(i32 i32) -> ()` |
| 277 | `eMv2.aBM6` | func | `(i32) -> (i32)` |
| 278 | `eMv2.gGrB` | func | `(i32) -> (i32)` |
| 279 | `eMv2.jSB1` | func | `(i32) -> (i32)` |
| 280 | `eMv2.EknS` | func | `(i32) -> (i32)` |
| 281 | `eMv2.prFe` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `eMv2.e0eS` | func | `(i32) -> ()` |
| 283 | `eMv2.qtrf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `eMv2.AFTV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `eMv2.Z7kO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `eMv2.HQZM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `eMv2.sRzX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `eMv2.S1bB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `eMv2.BsAd` | func | `(i32) -> (i32)` |
| 290 | `eMv2.aQ9I` | func | `(i32) -> (i32)` |
| 291 | `eMv2.t63W` | func | `(i32 i32) -> ()` |
| 292 | `eMv2.k8si` | func | `(i32) -> ()` |
| 293 | `eMv2.HN7o` | func | `(i32 i32) -> ()` |
| 294 | `eMv2.XHb5` | func | `(i32) -> (i32)` |
| 295 | `eMv2.e828` | func | `(i32 i32) -> (i32)` |
| 296 | `eMv2.Hezw` | func | `(i32 i32) -> (i32)` |
| 297 | `eMv2.SYjG` | func | `(i32 i32) -> (i32)` |
| 298 | `eMv2.Dk8g` | func | `(f64) -> (i32)` |
| 299 | `eMv2.Sp97` | func | `(i32 i32) -> (i32)` |
| 300 | `eMv2.axT7` | func | `(i32 i32) -> (i32)` |
| 301 | `eMv2.cbGo` | func | `(i32 i32) -> (i32)` |
| 302 | `eMv2.IkrT` | func | `(i32 i32) -> (i32)` |
| 303 | `eMv2.WYCr` | func | `(i32 i32) -> (i32)` |
| 304 | `eMv2.y24a` | func | `(i32 i32) -> (i32)` |
| 305 | `eMv2.BlAe` | func | `(i32 i32) -> (i32)` |

## Exports

187 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Ci7v` | func | 2863 | `(i32) -> (i32)` |
| `lu5m` | func | 2506 | `(i32 i32) -> (i32)` |
| `Eiwd` | func | 1498 | `(i32 i32 i32) -> (i32)` |
| `kZIx` | func | 3654 | `() -> (i32)` |
| `vyj9` | func | 2762 | `(i32 i32 f64) -> ()` |
| `OT0K` | func | 3544 | `() -> (i32)` |
| `zJrB` | func | 1429 | `(i32) -> (i32)` |
| `qpBH` | func | 1807 | `(i32 f64 f64 f64) -> (i32)` |
| `Tneo` | func | 3450 | `(i32 i32) -> (i32 i32)` |
| `mKbF` | func | 1803 | `(i32 i32) -> ()` |
| `Bbl7` | func | 1669 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KdRB` | func | 2245 | `(i32 i32 i32 i32) -> ()` |
| `qPLa` | func | 3652 | `() -> (i32)` |
| `esEK` | global | 1 | `` |
| `dU71` | func | 2473 | `(i32 i32) -> (i32)` |
| `C0BR` | func | 3454 | `(i32 i32) -> (i32 i32)` |
| `oa3N` | func | 3453 | `(i32 i32) -> (i32 i32)` |
| `cX5t` | func | 2555 | `(i32 f64) -> (i32)` |
| `VTm2` | func | 3255 | `(i32) -> (i32)` |
| `oGNe` | func | 2715 | `(i32 i32) -> (i32)` |
| `t439` | func | 2670 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `icfX` | func | 1934 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `bTFp` | func | 736 | `(i32 i32) -> (i32)` |
| `F9jK` | func | 1004 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `rTgW` | func | 1857 | `(i32 i32 i32 i32) -> (i32)` |
| `gCaN` | func | 2856 | `(i32 i32) -> ()` |
| `xbY2` | func | 2876 | `(i32 i32) -> (i32)` |
| `qdXs` | func | 2858 | `(i32 i32 i32) -> (i32)` |
| `Hvvb` | func | 632 | `(i32 i32 i32) -> (i32)` |
| `MPGh` | func | 1718 | `(i32 f64) -> (f64)` |
| `QXBC` | func | 2108 | `(i32 i32 i32 i32) -> (i32)` |
| `MYZI` | func | 836 | `(i32 i32 i32) -> (i32)` |
| `NFWb` | func | 3583 | `(i32) -> ()` |
| `S7XW` | func | 1715 | `(i32 i32) -> (i32)` |
| `zfAn` | func | 2845 | `(i32) -> (i32)` |
| `Jpsn` | func | 2729 | `(i32 i32 i32 i32) -> (i32)` |
| `uh9d` | func | 1553 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wclY` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `dD3v` | func | 3468 | `(i32) -> (i32 i32)` |
| `pCKg` | global | 2 | `` |
| `ktkk` | func | 2677 | `(i32 i32) -> (i32)` |
| `jqYd` | func | 3669 | `() -> (i32)` |
| `vSvc` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gmUr` | func | 2884 | `(i32) -> (i32)` |
| `rR0s` | func | 1717 | `(i32 i32 i32 i32) -> ()` |
| `pdov` | func | 2861 | `(i32 i32) -> ()` |
| `EnO0` | func | 2313 | `(i32 f64) -> (i32)` |
| `RnyM` | func | 2678 | `(i32 i32) -> (i32)` |
| `Q3QM` | func | 2840 | `(i32) -> (i32)` |
| `QQWb` | func | 1628 | `() -> (i32)` |
| `aQEu` | func | 2982 | `() -> (i32)` |
| `exdZ` | func | 2924 | `(i32 i32) -> ()` |
| `xuoR` | func | 2844 | `(i32) -> (i32)` |
| `hXQJ` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MlEE` | func | 3452 | `(i32 i32) -> (i32 i32)` |
| `Lrgu` | func | 3421 | `(i32 i32) -> ()` |
| `kNFr` | func | 1791 | `(i32 i32) -> (i32)` |
| `VKzk` | func | 2862 | `(i32) -> (i32)` |
| `BFsA` | func | 3430 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `zojR` | func | 1389 | `(i32 i32 i32) -> ()` |
| `RH3c` | func | 3192 | `(i32) -> (i32)` |
| `prk8` | func | 3228 | `(i32) -> ()` |
| `iAWK` | func | 3443 | `(i32 i32 i32) -> (i32 i32)` |
| `Do6f` | func | 956 | `(i32 i32) -> (i32)` |
| `kxcy` | func | 2841 | `(i32) -> (i32)` |
| `MVwO` | func | 2737 | `(i32) -> (f64)` |
| `jASn` | func | 1454 | `(i32 i32) -> (i32)` |
| `vNZH` | func | 3467 | `(i32) -> (i32 i32)` |
| `EXAX` | func | 3592 | `(i32) -> ()` |
| `aLaf` | func | 1682 | `(i32 i32) -> (i32)` |
| `i81N` | func | 773 | `(i32) -> (i32)` |
| `F3VR` | func | 2821 | `(i32) -> (i32)` |
| `qMmR` | func | 2154 | `(i32 i32) -> (i32)` |
| `QZWM` | func | 2860 | `(i32 i32) -> ()` |
| `Y1Iv` | func | 2330 | `(i32 f64 f64 f64) -> (i32)` |
| `GjQu` | func | 3639 | `(i32) -> (i32)` |
| `HA4L` | func | 2761 | `(i32) -> (i32)` |
| `bIvd` | func | 2287 | `(i32 i32) -> ()` |
| `lPiJ` | func | 2784 | `(i32) -> (i32)` |
| `iPmp` | func | 1652 | `(i32 i32 i32 i32) -> ()` |
| `QPCV` | func | 3414 | `(i32 i32 i32 i32) -> (i32)` |
| `WbOg` | func | 747 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NfiR` | func | 2593 | `(i32 i32 i32 i32 i32) -> ()` |
| `Ju1k` | func | 1675 | `(i32 i32 i32 i32) -> (i32)` |
| `JSda` | func | 1352 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `jMJM` | func | 2244 | `(i32) -> (i32)` |
| `NZrm` | func | 3408 | `(i32 i32) -> (i32)` |
| `Vjj6` | func | 1779 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RufB` | func | 3455 | `(i32 i32) -> (i32 i32)` |
| `DDlx` | func | 2839 | `(i32) -> (i32)` |
| `IWCR` | func | 2676 | `(i32 i32) -> (i32)` |
| `E7Xg` | func | 2874 | `(i32) -> (i32)` |
| `LcOA` | func | 2530 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xql7` | func | 3465 | `(i32) -> (i32 i32)` |
| `X1WX` | func | 3466 | `(i32) -> (i32 i32)` |
| `RwYh` | func | 1449 | `(i32) -> ()` |
| `F9N4` | func | 2939 | `(i32) -> ()` |
| `Vp4l` | func | 2885 | `(i32) -> (i32)` |
| `AoaR` | func | 2625 | `(i32 i32) -> ()` |
| `frQd` | func | 1576 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `MAme` | func | 986 | `(i32 i32) -> (i32)` |
| `OBzn` | func | 649 | `(i32 i32) -> (i32)` |
| `EpF7` | func | 771 | `(f64) -> (f64)` |
| `fgbz` | func | 2857 | `(i32) -> ()` |
| `JYBU` | func | 3206 | `(i32) -> (i32)` |
| `rnsd` | func | 3518 | `(i32 i32) -> ()` |
| `uJpx` | func | 1727 | `(i32 i32 i32) -> (i32)` |
| `mQ47` | func | 2820 | `(i32 i32) -> ()` |
| `HTNJ` | func | 2089 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LB6C` | func | 2162 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `NSqp` | func | 2222 | `(i32) -> (i32)` |
| `CflV` | func | 1412 | `(i32 i32 i32) -> (i32)` |
| `SFv9` | func | 2379 | `(i32 i32 f64) -> ()` |
| `YaZk` | func | 2082 | `(i32 f64) -> (f64)` |
| `HGsd` | func | 1353 | `(i32 i32 i32 i32) -> (i32)` |
| `GU1G` | func | 3640 | `(i32) -> ()` |
| `cTWh` | func | 1838 | `(i32 i32 i32 i32 i32) -> ()` |
| `AidZ` | func | 2843 | `(i32) -> (i32)` |
| `Lunh` | func | 1029 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eebM` | func | 2886 | `(i32) -> (i32)` |
| `MwAi` | func | 3634 | `() -> (f64)` |
| `I8xh` | func | 3466 | `(i32) -> (i32 i32)` |
| `N1xp` | func | 2006 | `(i32 i32) -> (i32)` |
| `r40g` | func | 2833 | `() -> (i32)` |
| `v9s3` | func | 3482 | `() -> (i32 i32)` |
| `gC55` | func | 3574 | `(i32 i32 i32) -> ()` |
| `AS4X` | func | 2842 | `(i32) -> (i32)` |
| `td0V` | func | 3449 | `(i32 i32) -> (i32 i32)` |
| `iFsr` | func | 2847 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `jWUX` | func | 2462 | `(i32 f64) -> (i32)` |
| `KaN9` | func | 3388 | `() -> ()` |
| `NMTI` | func | 2981 | `(i32 i32) -> ()` |
| `mMv0` | func | 784 | `(i32 i32) -> (i32)` |
| `ZKnE` | func | 3668 | `() -> (i32)` |
| `sISf` | func | 1573 | `(i32 i32) -> (i32)` |
| `xhL3` | func | 2887 | `(i32 i32) -> ()` |
| `DJa5` | func | 1983 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lzsr` | func | 1483 | `(i32 i32) -> (i32)` |
| `asy1` | func | 3464 | `(i32) -> (i32 i32)` |
| `LeVp` | func | 3217 | `(i32) -> (i32)` |
| `nCnM` | func | 2838 | `(i32) -> (f64)` |
| `UFvv` | func | 987 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `v8yb` | func | 1546 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `LS0w` | func | 3483 | `() -> (i32 i32)` |
| `YMk7` | func | 3185 | `(i32) -> (i32)` |
| `zy5L` | func | 3517 | `(i32 i32 i32) -> ()` |
| `iPUZ` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `jQiV` | func | 1579 | `(i32) -> (i32)` |
| `MNQU` | func | 1237 | `(i32 i32) -> (i32)` |
| `KQMq` | func | 814 | `(i32 i32 i32 i32) -> (i32)` |
| `E1YW` | func | 3451 | `(i32 i32) -> (i32 i32)` |
| `w3HT` | func | 3507 | `(i32 i32 i32 i32) -> ()` |
| `ZlP8` | func | 1990 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oTG3` | func | 3463 | `(i32) -> (i32 i32)` |
| `rTAv` | func | 1238 | `(i32 i32) -> ()` |
| `z0Wb` | func | 1702 | `(i32 i32) -> (i32)` |
| `aNxB` | func | 2864 | `(i32 i32) -> ()` |
| `zHfB` | func | 2069 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cpTe` | func | 2168 | `(i32) -> ()` |
| `GOnD` | func | 2352 | `(i32 i32) -> ()` |
| `iJux` | func | 3275 | `(i32) -> (f64)` |
| `lD7x` | func | 3481 | `() -> (i32 i32)` |
| `Uix6` | func | 1547 | `(i32 f64 f64) -> (i32)` |
| `ozmp` | func | 1437 | `(i32) -> (i32)` |
| `xnrf` | func | 2846 | `(i32) -> (i32)` |
| `R1mo` | func | 2353 | `(i32 i32) -> (i32)` |
| `pC9V` | func | 3068 | `(i32 i32 i32) -> (i32)` |
| `GKQn` | func | 3423 | `(i32) -> (i32)` |
| `qE0S` | func | 2580 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nDAd` | func | 3594 | `(i32) -> ()` |
| `tfV6` | func | 1840 | `(i32) -> ()` |
| `vP1j` | func | 2675 | `(i32 i32) -> (i32)` |
| `gg2C` | func | 2875 | `(i32 i32) -> (i32)` |
| `usZ4` | func | 2958 | `(i32) -> ()` |
| `L0j6` | func | 3442 | `(i32 i32 i32) -> (i32 i32)` |
| `kRVV` | func | 2081 | `() -> (i32)` |
| `hMAd` | func | 2436 | `(i32) -> (i32)` |
| `gD7u` | func | 2865 | `(i32) -> (i32)` |
| `fQjQ` | func | 2135 | `(i32 i32 f64 f64 f64) -> ()` |
| `y1vp` | func | 2597 | `(i32 i32) -> ()` |
| `fMq9` | func | 3480 | `() -> (i32 i32)` |
| `hCZJ` | func | 469 | `(i32 f64 i32) -> (i32)` |
| `b3of` | func | 3584 | `() -> ()` |
| `xuZN` | func | 2730 | `(i32 i32) -> ()` |
| `uKxG` | func | 1714 | `(i32 i32) -> (i32)` |
| `xeQW` | func | 2142 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 827 · max 827
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3373800, `i32` = i32.const 3374628

## Functions

- 3,373 bodies · 4,714,568 code bytes · avg 1.4 KB
- instruction scan: 3,373 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 126 |
| <= 128 bytes | 281 |
| <= 256 bytes | 441 |
| <= 512 bytes | 798 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 475 |
| <= 4096 bytes | 208 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,673 | 90,807 | local.get×26731, i32.const×10000, i32.load×5713, local.set×4976, local.tee×4690 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,611 | 52,373 | local.get×14763, i32.const×6169, i32.add×3063, i32.load×2925, local.set×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,175 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,263 | 19,171 | local.get×5397, i32.const×2123, br_if×1044, local.set×1043, i32.load×942 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,488 | 19,085 | local.get×6767, i32.load×1870, i32.const×1409, end×1213, i32.add×1083 |
| 246 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 823 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1848 | `(i32 i32) -> (i32)` | 180 | 64,307 | 22,833 | local.get×7901, i32.const×2720, i64.store×2608, i64.load×1551, i64.const×1277 |
| 2307 | `(i32 i32) -> ()` | 112 | 41,874 | 18,557 | local.get×5410, i32.const×1775, local.set×960, local.tee×786, end×712 |
| 2792 | `(i32 i32) -> ()` | 406 | 146,382 | 65,533 | local.get×18782, i32.const×8170, local.set×3875, i32.load×3170, end×2834 |
| 3315 | `(i32 i32 i32 i32) -> ()` | 135 | 27,177 | 12,344 | local.get×3646, i32.const×1376, local.tee×619, br_if×595, local.set×582 |
| 3316 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3337 | `(i32 i32) -> ()` | 157 | 35,209 | 15,632 | local.get×4414, i32.const×2014, local.set×847, local.tee×741, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 628,353 |
| `i32.const` | 265,011 |
| `local.tee` | 113,509 |
| `local.set` | 110,311 |
| `i32.load` | 107,720 |
| `i32.add` | 101,532 |
| `end` | 92,459 |
| `br_if` | 75,993 |
| `i32.store` | 53,887 |
| `block` | 43,475 |
| `i64.store` | 38,789 |
| `i64.const` | 37,724 |
| `if` | 35,357 |
| `call` | 34,826 |
| `i64.load` | 28,745 |
| `i32.sub` | 27,668 |
| `br` | 27,039 |
| `i32.eqz` | 23,347 |
| `i32.and` | 20,043 |
| `select` | 19,445 |
| `i32.load8_u` | 19,270 |
| `i32.ne` | 18,895 |
| `i32.shl` | 18,678 |
| `i32.eq` | 16,757 |
| `i32.store8` | 15,007 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,373/3,373 (degraded: 0)
