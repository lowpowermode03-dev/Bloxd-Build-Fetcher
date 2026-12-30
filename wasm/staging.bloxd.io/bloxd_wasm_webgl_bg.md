# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `1snwdh.321deb68` · analyzed 2026-12-31T04:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.4f540e4c31712f57c7fe.wasm
> 6,980,774 bytes (6.7 MB) · sha256 `562bbed69e78db26…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `3494a7a3ec1cb084.12219` → `150fd0d9b453e792.12219` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/190 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,421 / 310 |
| Exports / imports | 190 / 311 |
| Code bytes (function bodies) | 4,781,288 (4.6 MB) |
| Total local variables | 36,388 |
| Instructions (scanable bodies) | 2,236,161 |
| Data segments / bytes | 7,374 / 2,121,510 |
| Element segments / entries | 1 / 841 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `150fd0d9b453e792.12219` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,710 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,493 | 3421 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,521 | 190 |
| 9 | element | 1,689 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,787,578 | 3421 |
| 11 | data | 2,180,940 | 7374 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `AMKV.YOLs` | memory | `[128..14648]` |
| 0 | `AMKV.wpLk` | func | `(i32) -> (f64)` |
| 1 | `AMKV.A751` | func | `(i32 i32) -> (i32)` |
| 2 | `AMKV.fOCF` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `AMKV.PMaB` | func | `(i32) -> ()` |
| 4 | `AMKV.FdJV` | func | `(i32) -> (i32)` |
| 5 | `AMKV.PvCG` | func | `(i32 i32 i32) -> ()` |
| 6 | `AMKV.B0uB` | func | `(i32) -> (i32)` |
| 7 | `AMKV.AADe` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `AMKV.uQaG` | func | `(i32) -> (i32)` |
| 9 | `AMKV.nhTX` | func | `(i32 i32) -> ()` |
| 10 | `AMKV.ACag` | func | `(i32 i32) -> ()` |
| 11 | `AMKV.DXHb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `AMKV.xUgW` | func | `(i32 i32) -> (i32)` |
| 13 | `AMKV.pIKE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `AMKV.NN5M` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `AMKV.QmaI` | func | `(i32) -> (i32)` |
| 16 | `AMKV.w2OR` | func | `(i32 i32) -> (i32)` |
| 17 | `AMKV.wquj` | func | `(i32 i32) -> (i32)` |
| 18 | `AMKV.b4Df` | func | `(i32 i32) -> ()` |
| 19 | `AMKV.JWLu` | func | `(i32) -> (i32)` |
| 20 | `AMKV.c5WC` | func | `(i32) -> (i32)` |
| 21 | `AMKV.CLvW` | func | `(i32) -> (i32)` |
| 22 | `AMKV.cDXa` | func | `(i32) -> (i32)` |
| 23 | `AMKV.c8ow` | func | `(i32) -> ()` |
| 24 | `AMKV.FPvE` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `AMKV.lf8R` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `AMKV.Cz1W` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `AMKV.QZC9` | func | `(i32) -> ()` |
| 28 | `AMKV.Nzua` | func | `(i32 i32) -> ()` |
| 29 | `AMKV.YdRQ` | func | `(i32 i32) -> ()` |
| 30 | `AMKV.bMCk` | func | `(i32 i32) -> (i32)` |
| 31 | `AMKV.KFhF` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `AMKV.FwW4` | func | `(i32) -> (i32)` |
| 33 | `AMKV.Sh0C` | func | `(i32 i32) -> ()` |
| 34 | `AMKV.tJXz` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `AMKV.uTVZ` | func | `(i32) -> (i32)` |
| 36 | `AMKV.CodN` | func | `(i32) -> (i32)` |
| 37 | `AMKV.itCu` | func | `(i32) -> (i32)` |
| 38 | `AMKV.by8i` | func | `() -> (f64)` |
| 39 | `AMKV.bYum` | func | `(i32 i32) -> (i32)` |
| 40 | `AMKV.u22a` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `AMKV.yv71` | func | `(i32) -> (i32)` |
| 42 | `AMKV.IyqU` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `AMKV.Cpiv` | func | `(i32) -> (i32)` |
| 44 | `AMKV.azTK` | func | `(i32 i32) -> ()` |
| 45 | `AMKV.RrHi` | func | `(i32 i32) -> (i32)` |
| 46 | `AMKV.dVLg` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `AMKV.HQK5` | func | `(i32) -> (i32)` |
| 48 | `AMKV.rbow` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `AMKV.Z46d` | func | `(i32) -> ()` |
| 50 | `AMKV.r0BK` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `AMKV.wLBB` | func | `() -> (i32)` |
| 52 | `AMKV.LcEs` | func | `(i32) -> (i32)` |
| 53 | `AMKV.vGQO` | func | `(i32 i32 i32) -> ()` |
| 54 | `AMKV.ptDZ` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `AMKV.hWeb` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `AMKV.if0N` | func | `(i32 i32) -> ()` |
| 57 | `AMKV.hPqG` | func | `(i32 i32) -> ()` |
| 58 | `AMKV.XNlC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `AMKV.ZrS2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `AMKV.Ccc5` | func | `(i32 f32 f32) -> ()` |
| 61 | `AMKV.eOVd` | func | `(i32 f32 f32) -> ()` |
| 62 | `AMKV.J0ZO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `AMKV.fM16` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `AMKV.y1a1` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `AMKV.vieh` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `AMKV.tn5n` | func | `(i32 i32 i32) -> ()` |
| 67 | `AMKV.rQcT` | func | `(i32 i32 i32) -> ()` |
| 68 | `AMKV.NjVm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `AMKV.mP5v` | func | `(i32 i32 i32) -> ()` |
| 70 | `AMKV.ckZD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `AMKV.Vq1h` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `AMKV.kuwv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `AMKV.yuB3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `AMKV.D3Qi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `AMKV.bO7s` | func | `(i32) -> (i32)` |
| 76 | `AMKV.TePN` | func | `(i32) -> ()` |
| 77 | `AMKV.UrNY` | func | `(i32) -> ()` |
| 78 | `AMKV.vkeb` | func | `(i32) -> ()` |
| 79 | `AMKV.aWY6` | func | `(i32 i32) -> (i32)` |
| 80 | `AMKV.WDiw` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `AMKV.QrCq` | func | `(i32 i32 i32) -> ()` |
| 82 | `AMKV.ayYf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `AMKV.MwkU` | func | `() -> (f64)` |
| 84 | `AMKV.eKHj` | func | `() -> (f64)` |
| 85 | `AMKV.SDjP` | func | `(i32 i32) -> ()` |
| 86 | `AMKV.ZOfI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `AMKV.Atbk` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `AMKV.LdrE` | func | `(i32 i32 i32) -> ()` |
| 89 | `AMKV.ZPm0` | func | `(i32 i32 i32) -> ()` |
| 90 | `AMKV.gMMf` | func | `(i32 i32) -> ()` |
| 91 | `AMKV.RAHD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `AMKV.qQ9t` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `AMKV.yPCN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `AMKV.PhPI` | func | `(i32 i32) -> ()` |
| 95 | `AMKV.Snvj` | func | `(i32 i32) -> ()` |
| 96 | `AMKV.N0qb` | func | `(i32) -> (i32)` |
| 97 | `AMKV.ZwUI` | func | `(i32 i32 i32) -> ()` |
| 98 | `AMKV.XdF9` | func | `(i32 i32 i32) -> ()` |
| 99 | `AMKV.Ax8S` | func | `(i32) -> (i32)` |
| 100 | `AMKV.Pgdc` | func | `(i32) -> (i32)` |
| 101 | `AMKV.RTt7` | func | `(i32 i32) -> ()` |
| 102 | `AMKV.cgLl` | func | `(i32 i32) -> ()` |
| 103 | `AMKV.ggQC` | func | `(i32 i32) -> ()` |
| 104 | `AMKV.cgJX` | func | `(i32 i32) -> ()` |
| 105 | `AMKV.ny28` | func | `(i32 i32 i32) -> ()` |
| 106 | `AMKV.pScC` | func | `(i32 i32 i32) -> ()` |
| 107 | `AMKV.jC34` | func | `(i32 i32 f32) -> ()` |
| 108 | `AMKV.VZbx` | func | `(i32 i32 f32) -> ()` |
| 109 | `AMKV.eV6w` | func | `(i32 i32 i32) -> ()` |
| 110 | `AMKV.eWnM` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `AMKV.Yn7w` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `AMKV.VbAW` | func | `(i32 i32) -> ()` |
| 113 | `AMKV.V3ES` | func | `(i32 i32) -> ()` |
| 114 | `AMKV.ZfTb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `AMKV.uqAL` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `AMKV.Myx0` | func | `(i32 i32 i32) -> ()` |
| 117 | `AMKV.ySyy` | func | `(i32 i32 i32) -> ()` |
| 118 | `AMKV.w3Ln` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `AMKV.dHeY` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `AMKV.t0b5` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `AMKV.plgo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `AMKV.gntQ` | func | `(i32 i32) -> ()` |
| 123 | `AMKV.d7FW` | func | `(i32 i32) -> ()` |
| 124 | `AMKV.MV15` | func | `(i32 i32) -> (i32)` |
| 125 | `AMKV.QuiL` | func | `(i32 i32) -> (i32)` |
| 126 | `AMKV.VE4O` | func | `(i32) -> (i32)` |
| 127 | `AMKV.Ydl7` | func | `(i32) -> (i32)` |
| 128 | `AMKV.S7RM` | func | `(i32 i32) -> ()` |
| 129 | `AMKV.qGAq` | func | `(i32 i32) -> ()` |
| 130 | `AMKV.gVBl` | func | `(i32) -> (i32)` |
| 131 | `AMKV.jYSu` | func | `(i32) -> (i32)` |
| 132 | `AMKV.ggf3` | func | `(i32) -> (i32)` |
| 133 | `AMKV.k3WG` | func | `(i32 i32) -> ()` |
| 134 | `AMKV.nshy` | func | `(i32 i32) -> ()` |
| 135 | `AMKV.RyUH` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `AMKV.ERTq` | func | `(i32 i32 i32) -> ()` |
| 137 | `AMKV.FPFn` | func | `(i32 i32 i32) -> ()` |
| 138 | `AMKV.iia5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `AMKV.uXXc` | func | `(i32 i32) -> ()` |
| 140 | `AMKV.XJfX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `AMKV.SWQc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `AMKV.yUhC` | func | `(i32) -> ()` |
| 143 | `AMKV.GNOa` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `AMKV.Y3AN` | func | `(i32 i32 i32) -> ()` |
| 145 | `AMKV.kHXs` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `AMKV.dijb` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `AMKV.YWwi` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `AMKV.YZfy` | func | `(i32 i32) -> ()` |
| 149 | `AMKV.bVZn` | func | `(i32) -> (i32)` |
| 150 | `AMKV.XNBD` | func | `(i32 i32) -> ()` |
| 151 | `AMKV.ndnU` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `AMKV.WKJq` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `AMKV.gJ7Y` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `AMKV.ovfe` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `AMKV.jfkw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `AMKV.SUqh` | func | `(i32 i32) -> ()` |
| 157 | `AMKV.koS0` | func | `(i32 i32) -> ()` |
| 158 | `AMKV.tvRN` | func | `(i32 i32) -> ()` |
| 159 | `AMKV.ocyD` | func | `(i32 i32) -> ()` |
| 160 | `AMKV.rwis` | func | `(i32) -> (i32)` |
| 161 | `AMKV.ZEUU` | func | `(i32) -> (i32)` |
| 162 | `AMKV.Jxdp` | func | `(i32) -> (i32)` |
| 163 | `AMKV.RoRL` | func | `(i32) -> (i32)` |
| 164 | `AMKV.VTw0` | func | `(i32) -> (i32)` |
| 165 | `AMKV.pzek` | func | `(i32) -> (i32)` |
| 166 | `AMKV.dIZE` | func | `() -> (i32)` |
| 167 | `AMKV.QWY0` | func | `() -> (i32)` |
| 168 | `AMKV.AHdj` | func | `() -> (i32)` |
| 169 | `AMKV.JHN6` | func | `() -> (i32)` |
| 170 | `AMKV.CwMu` | func | `(i32 i32) -> (i32)` |
| 171 | `AMKV.sDT1` | func | `(i32) -> ()` |
| 172 | `AMKV.CYkw` | func | `(i32 i32) -> (i32)` |
| 173 | `AMKV.buDp` | func | `(i32) -> (i32)` |
| 174 | `AMKV.t9eB` | func | `(i32) -> (i32)` |
| 175 | `AMKV.nNVU` | func | `(i32 i32) -> ()` |
| 176 | `AMKV.Z9jm` | func | `(i32) -> (i32)` |
| 177 | `AMKV.LgLR` | func | `(i32 i32) -> ()` |
| 178 | `AMKV.cAev` | func | `(i32) -> (i32)` |
| 179 | `AMKV.SbFU` | func | `(i32) -> (i32)` |
| 180 | `AMKV.WgEZ` | func | `(i32) -> ()` |
| 181 | `AMKV.Va0S` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `AMKV.bQwR` | func | `(i32) -> (i32)` |
| 183 | `AMKV.RrLY` | func | `(i32) -> (i32)` |
| 184 | `AMKV.zIlp` | func | `(i32 i32) -> (i32)` |
| 185 | `AMKV.ncr7` | func | `(i32) -> ()` |
| 186 | `AMKV.lCyH` | func | `(i32) -> (i32)` |
| 187 | `AMKV.qU4V` | func | `(i32 i32) -> (i32)` |
| 188 | `AMKV.y7N2` | func | `() -> (i32)` |
| 189 | `AMKV.sl3Y` | func | `(i32 i32) -> (i32)` |
| 190 | `AMKV.CE2l` | func | `(i32 i32) -> ()` |
| 191 | `AMKV.daZR` | func | `(i32 i32) -> ()` |
| 192 | `AMKV.JXCd` | func | `(i32 i32) -> ()` |
| 193 | `AMKV.x093` | func | `(i32 i32) -> ()` |
| 194 | `AMKV.BntO` | func | `(i32 i32 i32) -> ()` |
| 195 | `AMKV.zr0J` | func | `(i32 i32 i32) -> ()` |
| 196 | `AMKV.jYZQ` | func | `(i32 i32) -> ()` |
| 197 | `AMKV.YdiK` | func | `(i32 i32) -> ()` |
| 198 | `AMKV.KNTi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `AMKV.elCX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `AMKV.eLIc` | func | `(i32 i32) -> ()` |
| 201 | `AMKV.BvNE` | func | `(i32 i32) -> ()` |
| 202 | `AMKV.mPjt` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `AMKV.ozAJ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `AMKV.Z32O` | func | `(i32 f32) -> ()` |
| 205 | `AMKV.VAZq` | func | `(i32 f32) -> ()` |
| 206 | `AMKV.THsA` | func | `(i32 i32) -> ()` |
| 207 | `AMKV.NosR` | func | `(i32 i32) -> ()` |
| 208 | `AMKV.kCe0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `AMKV.yEHm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `AMKV.MiPa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `AMKV.Q6Js` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `AMKV.ZiGr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `AMKV.eVGY` | func | `(i32) -> (i32)` |
| 214 | `AMKV.ZWHP` | func | `(i32) -> (i32)` |
| 215 | `AMKV.PfG3` | func | `(i32 i32 i32) -> ()` |
| 216 | `AMKV.CAT1` | func | `(i32 i32 i32) -> ()` |
| 217 | `AMKV.waIS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `AMKV.SofY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `AMKV.IWuc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `AMKV.oA0w` | func | `(i32) -> (i32)` |
| 221 | `AMKV.LwGG` | func | `(i32) -> (i32)` |
| 222 | `AMKV.uxnr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `AMKV.QfUw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `AMKV.A7X2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `AMKV.fzpL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `AMKV.rIUB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `AMKV.cdMB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `AMKV.BX5W` | func | `(i32) -> (i32)` |
| 229 | `AMKV.PsCI` | func | `(i32) -> (i32)` |
| 230 | `AMKV.nCGN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `AMKV.Mrjp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `AMKV.ZZb0` | func | `(i32 i32 i32) -> ()` |
| 233 | `AMKV.gWTr` | func | `(i32 i32 i32) -> ()` |
| 234 | `AMKV.l32P` | func | `(i32 i32) -> ()` |
| 235 | `AMKV.KqAX` | func | `(i32 i32) -> ()` |
| 236 | `AMKV.BCwl` | func | `(i32 i32) -> ()` |
| 237 | `AMKV.NTNo` | func | `(i32 i32) -> ()` |
| 238 | `AMKV.U1zn` | func | `(i32 i32) -> ()` |
| 239 | `AMKV.VUfb` | func | `(i32 i32) -> ()` |
| 240 | `AMKV.d3CJ` | func | `(i32 f32 f32) -> ()` |
| 241 | `AMKV.brmH` | func | `(i32 f32 f32) -> ()` |
| 242 | `AMKV.yJUR` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `AMKV.p335` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `AMKV.jtkN` | func | `(i32 i32 i32) -> ()` |
| 245 | `AMKV.mrlu` | func | `(i32 i32) -> ()` |
| 246 | `AMKV.fbKh` | func | `(i32 i32) -> ()` |
| 247 | `AMKV.mXTt` | func | `(i32 i32 i32) -> ()` |
| 248 | `AMKV.HBfF` | func | `(i32 i32 i32) -> ()` |
| 249 | `AMKV.kD1F` | func | `(i32 i32 i32) -> ()` |
| 250 | `AMKV.Twoc` | func | `(i32 i32 i32) -> ()` |
| 251 | `AMKV.p2pp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `AMKV.BQQl` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `AMKV.LXsA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `AMKV.VHFJ` | func | `(i32 i32 i32) -> ()` |
| 255 | `AMKV.f9lq` | func | `(i32 i32 i32) -> ()` |
| 256 | `AMKV.S8uY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `AMKV.UQNP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `AMKV.rSg9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `AMKV.yEI9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `AMKV.u2gz` | func | `(i32) -> (i32)` |
| 261 | `AMKV.ojmE` | func | `(i32) -> (i32)` |
| 262 | `AMKV.uKV2` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `AMKV.dc6t` | func | `(i32 i32) -> ()` |
| 264 | `AMKV.oY7h` | func | `(i32 i32) -> ()` |
| 265 | `AMKV.UXnt` | func | `(i32 i32) -> (i32)` |
| 266 | `AMKV.IZi0` | func | `(i32 i32) -> (i32)` |
| 267 | `AMKV.AP3R` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `AMKV.ZLRD` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `AMKV.PNqU` | func | `(i32 i32) -> ()` |
| 270 | `AMKV.lwC2` | func | `(i32 i32) -> ()` |
| 271 | `AMKV.aLOC` | func | `(i32) -> (i32)` |
| 272 | `AMKV.blnf` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `AMKV.FWcP` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `AMKV.XxGm` | func | `(i32) -> ()` |
| 275 | `AMKV.jW77` | func | `(i32 i32) -> ()` |
| 276 | `AMKV.BQLE` | func | `(i32 i32) -> ()` |
| 277 | `AMKV.Ahho` | func | `(i32 i32) -> ()` |
| 278 | `AMKV.qupp` | func | `(i32 i32) -> ()` |
| 279 | `AMKV.BNrq` | func | `(i32 i32) -> ()` |
| 280 | `AMKV.i42U` | func | `(i32 i32) -> ()` |
| 281 | `AMKV.XpXT` | func | `(i32 i32) -> ()` |
| 282 | `AMKV.aWR9` | func | `(i32 i32) -> ()` |
| 283 | `AMKV.Rmke` | func | `(i32) -> (i32)` |
| 284 | `AMKV.IEgM` | func | `(i32) -> (i32)` |
| 285 | `AMKV.koRd` | func | `(i32) -> (i32)` |
| 286 | `AMKV.gZpa` | func | `(i32) -> (i32)` |
| 287 | `AMKV.DQrW` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `AMKV.RT7S` | func | `(i32) -> ()` |
| 289 | `AMKV.AV8f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `AMKV.eqpd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `AMKV.vp9j` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `AMKV.nFCV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `AMKV.riPm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `AMKV.ZN41` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `AMKV.mqwZ` | func | `(i32 i32) -> ()` |
| 296 | `AMKV.g6gT` | func | `(i32) -> ()` |
| 297 | `AMKV.Cdbp` | func | `(i32 i32) -> ()` |
| 298 | `AMKV.uZAR` | func | `(i32) -> (i32)` |
| 299 | `AMKV.UMXF` | func | `(i32 i32) -> (i32)` |
| 300 | `AMKV.cfrp` | func | `(i32 i32) -> (i32)` |
| 301 | `AMKV.n8EK` | func | `(i32 i32) -> (i32)` |
| 302 | `AMKV.qs1g` | func | `(f64) -> (i32)` |
| 303 | `AMKV.e6Qa` | func | `(i32 i32) -> (i32)` |
| 304 | `AMKV.Yt0r` | func | `(i32 i32) -> (i32)` |
| 305 | `AMKV.LFo5` | func | `(i32 i32) -> (i32)` |
| 306 | `AMKV.NzFk` | func | `(i32 i32) -> (i32)` |
| 307 | `AMKV.dxxS` | func | `(i32 i32) -> (i32)` |
| 308 | `AMKV.Wdj1` | func | `(i32 i32) -> (i32)` |
| 309 | `AMKV.r8Fp` | func | `(i32 i32) -> (i32)` |

## Exports

190 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ggAj` | func | 1450 | `(i32) -> (i32)` |
| `YwcD` | func | 2634 | `(i32 i32) -> ()` |
| `OysI` | func | 3518 | `(i32) -> (i32 i32)` |
| `ZRZt` | func | 1646 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `cph7` | func | 2858 | `(i32 i32) -> ()` |
| `GVVc` | func | 2317 | `(i32 i32) -> ()` |
| `puWb` | func | 1828 | `(i32 f64 f64 f64) -> (i32)` |
| `nflm` | func | 3596 | `() -> (i32)` |
| `SfHq` | func | 2115 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `eofH` | func | 448 | `(i32 f64 i32) -> (i32)` |
| `u35W` | func | 2798 | `(i32 i32 f64) -> ()` |
| `unre` | func | 951 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ChFg` | func | 3531 | `() -> (i32 i32)` |
| `VY6y` | func | 2107 | `() -> (i32)` |
| `pIA2` | func | 2811 | `(i32 i32) -> ()` |
| `O0zE` | func | 3569 | `(i32 i32 i32) -> ()` |
| `h7oU` | func | 1599 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `hBJ3` | func | 2871 | `() -> (i32)` |
| `CtUG` | func | 3559 | `(i32 i32 i32 i32) -> ()` |
| `uYWh` | func | 782 | `(f64) -> (f64)` |
| `PRCL` | func | 2386 | `(i32 i32) -> (i32)` |
| `P6qc` | func | 2662 | `(i32 i32) -> ()` |
| `ZW9w` | func | 2995 | `(i32) -> ()` |
| `wSYN` | func | 1596 | `(i32 i32) -> (i32)` |
| `lYfe` | func | 1747 | `(i32 i32 i32) -> (i32)` |
| `x03X` | func | 2960 | `(i32 i32) -> ()` |
| `gTrS` | func | 2859 | `(i32) -> (i32)` |
| `a42k` | func | 795 | `(i32 i32) -> (i32)` |
| `rdmz` | func | 3472 | `(i32) -> (i32)` |
| `BDoU` | func | 1431 | `(i32) -> (i32)` |
| `V9Uu` | func | 1577 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `C5SM` | func | 1472 | `(i32) -> ()` |
| `BBJW` | func | 2901 | `(i32) -> (i32)` |
| `ygs3` | func | 2498 | `(i32 f64) -> (i32)` |
| `sX9p` | func | 3258 | `(i32) -> (i32)` |
| `vPso` | func | 2181 | `(i32 i32) -> (i32)` |
| `c1oM` | func | 968 | `(i32 i32) -> (i32)` |
| `fooZ` | func | 1834 | `(i32) -> ()` |
| `jwdo` | func | 2276 | `(i32) -> (i32)` |
| `hVeD` | func | 3533 | `() -> (i32 i32)` |
| `tg61` | func | 2766 | `(i32 i32 i32 i32) -> (i32)` |
| `s3ss` | func | 3320 | `(i32) -> (f64)` |
| `rXXP` | global | 1 | `` |
| `Y2HT` | func | 3263 | `(i32 f32 f32) -> ()` |
| `NlEx` | func | 1738 | `(i32 f64) -> (f64)` |
| `jTwU` | func | 3491 | `(i32 i32 i32) -> (i32 i32)` |
| `UKse` | global | 2 | `` |
| `eycg` | func | 2894 | `(i32 i32) -> ()` |
| `fuwe` | func | 2508 | `(i32 i32) -> (i32)` |
| `lnfB` | func | 3720 | `() -> (i32)` |
| `WE5f` | func | 3470 | `(i32 i32) -> ()` |
| `dUAj` | func | 2344 | `(i32 f64) -> (i32)` |
| `fqEG` | func | 3647 | `(i32) -> ()` |
| `kjBB` | func | 1504 | `(i32 i32) -> (i32)` |
| `YRSO` | func | 1477 | `(i32 i32) -> (i32)` |
| `iRth` | func | 3018 | `(i32 i32) -> ()` |
| `m1tJ` | func | 3721 | `() -> (i32)` |
| `v4IW` | func | 1861 | `(i32 i32 i32 i32 i32) -> ()` |
| `HeZE` | func | 3270 | `(i32) -> ()` |
| `d257` | func | 2190 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `m4do` | func | 1722 | `(i32 i32) -> (i32)` |
| `mFse` | func | 3637 | `() -> ()` |
| `dbu9` | func | 2134 | `(i32 i32 i32 i32) -> (i32)` |
| `lNUZ` | func | 3705 | `() -> (i32)` |
| `G89f` | func | 3492 | `(i32 i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `hmc3` | func | 1369 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `frE2` | func | 2896 | `(i32 i32 i32) -> (i32)` |
| `YUuz` | func | 1649 | `() -> (i32)` |
| `KcDl` | func | 2822 | `(i32) -> (i32)` |
| `pOIC` | func | 1694 | `(i32 i32 i32 i32) -> (i32)` |
| `Jja8` | func | 2882 | `(i32) -> (i32)` |
| `H8z0` | func | 2034 | `(i32 i32) -> (i32)` |
| `N2yb` | func | 3502 | `(i32 i32) -> (i32 i32)` |
| `PnA3` | func | 2885 | `(i32) -> (i32)` |
| `BydD` | func | 1485 | `(i32 i32 i32 i32) -> ()` |
| `md9X` | func | 2923 | `(i32 i32) -> ()` |
| `kuCO` | func | 2884 | `(i32) -> (i32)` |
| `TziV` | func | 2899 | `(i32) -> (i32)` |
| `orux` | func | 2018 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rKx3` | func | 3499 | `(i32 i32) -> (i32 i32)` |
| `HQMp` | func | 3694 | `(i32) -> ()` |
| `fPwH` | func | 846 | `(i32 i32 i32) -> (i32)` |
| `bZ8K` | func | 3513 | `(i32) -> (i32 i32)` |
| `SLD8` | func | 3570 | `(i32 i32) -> ()` |
| `icln` | func | 3627 | `(i32 i32 i32) -> ()` |
| `D5Yi` | func | 3434 | `() -> ()` |
| `zbo3` | func | 1430 | `(i32 i32 i32) -> (i32)` |
| `u5Qd` | func | 2712 | `(i32 i32) -> (i32)` |
| `nepc` | func | 2812 | `(i32 i32) -> ()` |
| `qWRN` | func | 1824 | `(i32 i32) -> ()` |
| `l9g8` | func | 1800 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B5QO` | func | 2254 | `(i32) -> (i32)` |
| `Rk95` | func | 3530 | `() -> (i32 i32)` |
| `Gx4j` | func | 2169 | `(i32 i32) -> ()` |
| `xK3v` | func | 784 | `(i32) -> (i32)` |
| `PwAu` | func | 2096 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `F4M2` | func | 1519 | `(i32 i32 i32) -> (i32)` |
| `ldZA` | func | 1255 | `(i32 i32) -> ()` |
| `lnt9` | func | 2976 | `(i32) -> ()` |
| `bxuA` | func | 2713 | `(i32 i32) -> (i32)` |
| `QvJ3` | func | 1571 | `(i32 f64 f64) -> (i32)` |
| `TLDy` | func | 3688 | `() -> (f64)` |
| `ydL2` | func | 1878 | `(i32 i32 i32 i32) -> (i32)` |
| `Pfpa` | func | 2196 | `(i32) -> ()` |
| `nIqY` | func | 3298 | `(i32) -> (i32)` |
| `Tk0O` | func | 2543 | `(i32 i32) -> (i32)` |
| `Tzop` | func | 2706 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xIzI` | func | 2921 | `(i32) -> (i32)` |
| `B2IU` | func | 2883 | `(i32) -> (i32)` |
| `oCyZ` | func | 2879 | `(i32) -> (i32)` |
| `GT1c` | func | 3225 | `(i32) -> (i32)` |
| `dZZr` | func | 1703 | `(i32 i32) -> (i32)` |
| `FoNn` | func | 3514 | `(i32) -> (i32 i32)` |
| `BRS8` | func | 3516 | `(i32) -> (i32 i32)` |
| `PlfK` | func | 1407 | `(i32 i32 i32) -> ()` |
| `cse6` | func | 3233 | `(i32) -> (i32)` |
| `D34q` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `YHp0` | func | 824 | `(i32 i32 i32 i32) -> (i32)` |
| `xtj9` | func | 1042 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iHQy` | func | 2912 | `(i32 i32) -> (i32)` |
| `CeTv` | func | 2277 | `(i32 i32 i32 i32) -> ()` |
| `ThrN` | func | 758 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MVEL` | func | 2710 | `(i32 i32) -> (i32)` |
| `Whsk` | func | 2880 | `(i32) -> (i32)` |
| `JWKc` | func | 753 | `(i32 i32) -> (i32)` |
| `gjo1` | func | 3501 | `(i32 i32) -> (i32 i32)` |
| `e1oP` | func | 2362 | `(i32 f64 f64 f64) -> (i32)` |
| `puTy` | func | 3463 | `(i32 i32 i32 i32) -> (i32)` |
| `ISue` | func | 3515 | `(i32) -> (i32 i32)` |
| `M04K` | func | 3532 | `() -> (i32 i32)` |
| `bAbS` | func | 3105 | `(i32 i32 i32) -> (i32)` |
| `kaK1` | func | 2881 | `(i32) -> (i32)` |
| `Sz2n` | func | 2895 | `(i32) -> ()` |
| `btNb` | func | 1776 | `(i32 i32 i32 i32) -> (i32)` |
| `Amje` | func | 2108 | `(i32 f64) -> (f64)` |
| `UnB1` | func | 2877 | `(i32) -> (i32)` |
| `gAgK` | func | 2568 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Cbhz` | func | 2878 | `(i32) -> (i32)` |
| `gxOx` | func | 1735 | `(i32 i32) -> (i32)` |
| `NtxL` | func | 2593 | `(i32 f64) -> (i32)` |
| `uQmU` | func | 637 | `(i32 i32 i32) -> (i32)` |
| `aifn` | func | 3504 | `(i32 i32) -> (i32 i32)` |
| `j0s2` | func | 2161 | `(i32 i32 f64 f64 f64) -> ()` |
| `nXgM` | func | 1689 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wFZS` | func | 1736 | `(i32 i32) -> (i32)` |
| `IcO0` | func | 2620 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `HZ7I` | func | 3456 | `(i32 i32) -> (i32)` |
| `XclT` | func | 998 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nVDh` | func | 657 | `(i32 i32) -> (i32)` |
| `xdJ7` | func | 2911 | `(i32 i32) -> (i32)` |
| `F6by` | func | 3500 | `(i32 i32) -> (i32 i32)` |
| `OORP` | func | 743 | `(i32 i32) -> (i32)` |
| `V49R` | func | 2469 | `(i32) -> (i32)` |
| `ajm0` | func | 2910 | `(i32) -> (i32)` |
| `o187` | func | 3517 | `(i32) -> (i32 i32)` |
| `IDSc` | func | 1458 | `(i32) -> (i32)` |
| `CArc` | func | 3019 | `() -> (i32)` |
| `oGcm` | func | 2493 | `(i32 i32) -> ()` |
| `nNwy` | func | 2011 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c74y` | func | 1812 | `(i32 i32) -> (i32)` |
| `dZdH` | func | 1570 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pwb5` | func | 1699 | `(i32 i32 i32 i32) -> ()` |
| `c1fr` | func | 2630 | `(i32 i32 i32 i32 i32) -> ()` |
| `MGYt` | func | 1879 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SqLT` | func | 3645 | `(i32) -> ()` |
| `IIKC` | func | 3247 | `(i32) -> (i32)` |
| `crYP` | func | 2711 | `(i32 i32) -> (i32)` |
| `ctIZ` | func | 3479 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `v4S1` | func | 2920 | `(i32) -> (i32)` |
| `tdj9` | func | 2385 | `(i32 i32) -> ()` |
| `vhua` | func | 3503 | `(i32 i32) -> (i32 i32)` |
| `JHVa` | func | 1671 | `(i32 i32 i32 i32) -> ()` |
| `jmkA` | func | 3515 | `(i32) -> (i32 i32)` |
| `jODz` | func | 2773 | `(i32) -> (f64)` |
| `RT1N` | func | 3512 | `(i32) -> (i32 i32)` |
| `fBcz` | func | 2900 | `(i32 i32) -> ()` |
| `Dp9d` | func | 3636 | `(i32) -> ()` |
| `Dr6L` | func | 997 | `(i32 i32) -> (i32)` |
| `uTuv` | func | 2413 | `(i32 i32 f64) -> ()` |
| `QN8Q` | func | 1370 | `(i32 i32 i32 i32) -> (i32)` |
| `XbDh` | func | 3707 | `() -> (i32)` |
| `XjZb` | func | 2876 | `(i32) -> (f64)` |
| `fs8x` | func | 1017 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `a9Fm` | func | 2922 | `(i32) -> (i32)` |
| `OFbt` | func | 1965 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `kFic` | func | 2797 | `(i32) -> (i32)` |
| `eAyG` | func | 2898 | `(i32) -> (i32)` |
| `gp2r` | func | 2751 | `(i32 i32) -> (i32)` |
| `SNQE` | func | 3693 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 842 · max 842
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3394312, `i32` = i32.const 3395148

## Functions

- 3,421 bodies · 4,781,288 code bytes · avg 1.4 KB
- instruction scan: 3,421 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 131 |
| <= 128 bytes | 288 |
| <= 256 bytes | 444 |
| <= 512 bytes | 812 |
| <= 1024 bytes | 688 |
| <= 2048 bytes | 485 |
| <= 4096 bytes | 210 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,599 | 90,830 | local.get×26719, i32.const×9964, i32.load×5725, local.set×4980, local.tee×4705 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 83,177 | 37,675 | local.get×10945, i32.const×4609, local.set×2120, i32.add×1846, local.tee×1767 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 78 | 28,697 | 13,533 | local.get×3834, i32.const×1557, i32.load×1019, local.set×680, br_if×596 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,396 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32 i32 i32) -> ()` | 52 | 21,709 | 9,721 | local.get×2716, i32.const×1189, i32.load×583, local.tee×440, i32.add×440 |
| 12 | `(i32 i32 i32 i32) -> ()` | 96 | 20,881 | 9,091 | local.get×2563, i32.const×1493, local.set×506, i64.store×407, end×389 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 44,414 | 20,171 | local.get×5600, i32.const×2267, br_if×1120, local.set×1093, i32.load×994 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 103 | 20,455 | 7,606 | local.get×2599, i32.const×968, i64.store×816, i64.const×637, i32.store×520 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 226 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 248 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 832 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1871 | `(i32 i32) -> (i32)` | 180 | 65,985 | 23,441 | local.get×8044, i32.const×2844, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2340 | `(i32 i32) -> ()` | 112 | 42,683 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2826 | `(i32 i32) -> ()` | 403 | 150,640 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3364 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3365 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3387 | `(i32 i32) -> ()` | 157 | 35,405 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 636,694 |
| `i32.const` | 269,274 |
| `local.tee` | 115,242 |
| `local.set` | 111,897 |
| `i32.load` | 108,817 |
| `i32.add` | 102,844 |
| `end` | 93,554 |
| `br_if` | 77,435 |
| `i32.store` | 54,576 |
| `block` | 44,048 |
| `i64.store` | 39,237 |
| `i64.const` | 38,070 |
| `if` | 35,690 |
| `call` | 35,180 |
| `i64.load` | 29,062 |
| `i32.sub` | 28,138 |
| `br` | 27,319 |
| `i32.eqz` | 23,839 |
| `i32.and` | 20,493 |
| `i32.load8_u` | 19,748 |
| `select` | 19,745 |
| `i32.ne` | 19,132 |
| `i32.shl` | 18,922 |
| `i32.eq` | 16,953 |
| `i32.store8` | 15,330 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,421/3,421 (degraded: 0)
