# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `49qi7v.a32b8f7a` · analyzed 2026-12-30T13:01:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.67cf524e8425a3aa4c0d.wasm
> 6,946,579 bytes (6.6 MB) · sha256 `b165b4d2f2d03c28…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,945,762 → 6,946,579 bytes (+817)
- data bytes 2,110,762 → 2,111,571
- name-section module id `2cb470e9fe501860.12196` → `ae1b6dc6937f6de4.12196` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,409 / 310 |
| Exports / imports | 189 / 311 |
| Code bytes (function bodies) | 4,757,148 (4.5 MB) |
| Total local variables | 36,216 |
| Instructions (scanable bodies) | 2,224,997 |
| Data segments / bytes | 7,365 / 2,111,571 |
| Element segments / entries | 1 / 840 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ae1b6dc6937f6de4.12196` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,709 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,481 | 3409 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,687 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,763,419 | 3409 |
| 11 | data | 2,170,927 | 7365 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `V2xe.pJ6c` | memory | `[128..14648]` |
| 0 | `V2xe.spdp` | func | `(i32) -> (f64)` |
| 1 | `V2xe.myno` | func | `(i32 i32) -> (i32)` |
| 2 | `V2xe.zUyV` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `V2xe.QKAE` | func | `(i32) -> ()` |
| 4 | `V2xe.LAyJ` | func | `(i32) -> (i32)` |
| 5 | `V2xe.OBzh` | func | `(i32 i32 i32) -> ()` |
| 6 | `V2xe.Hel2` | func | `(i32) -> (i32)` |
| 7 | `V2xe.W69v` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `V2xe.lz1d` | func | `(i32) -> (i32)` |
| 9 | `V2xe.eAKW` | func | `(i32 i32) -> ()` |
| 10 | `V2xe.fC8f` | func | `(i32 i32) -> ()` |
| 11 | `V2xe.IOK5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `V2xe.ubw6` | func | `(i32 i32) -> (i32)` |
| 13 | `V2xe.XavR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `V2xe.Mdtf` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `V2xe.Ix6t` | func | `(i32) -> (i32)` |
| 16 | `V2xe.l8zi` | func | `(i32 i32) -> (i32)` |
| 17 | `V2xe.yVyY` | func | `(i32 i32) -> (i32)` |
| 18 | `V2xe.NH5i` | func | `(i32 i32) -> ()` |
| 19 | `V2xe.D5Sd` | func | `(i32) -> (i32)` |
| 20 | `V2xe.Qkfw` | func | `(i32) -> (i32)` |
| 21 | `V2xe.pz7u` | func | `(i32) -> (i32)` |
| 22 | `V2xe.nTks` | func | `(i32) -> (i32)` |
| 23 | `V2xe.c04C` | func | `(i32) -> ()` |
| 24 | `V2xe.q6aA` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `V2xe.Hw5N` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `V2xe.IdTc` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `V2xe.HeHI` | func | `(i32) -> ()` |
| 28 | `V2xe.cQPP` | func | `(i32 i32) -> ()` |
| 29 | `V2xe.OIXL` | func | `(i32 i32) -> ()` |
| 30 | `V2xe.LtGR` | func | `(i32 i32) -> (i32)` |
| 31 | `V2xe.X4Rd` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `V2xe.gA6h` | func | `(i32) -> (i32)` |
| 33 | `V2xe.BgxJ` | func | `(i32 i32) -> ()` |
| 34 | `V2xe.e7dF` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `V2xe.aZbJ` | func | `(i32) -> (i32)` |
| 36 | `V2xe.x0V4` | func | `(i32) -> (i32)` |
| 37 | `V2xe.Pe44` | func | `(i32) -> (i32)` |
| 38 | `V2xe.jYVG` | func | `() -> (f64)` |
| 39 | `V2xe.lzRW` | func | `(i32 i32) -> (i32)` |
| 40 | `V2xe.QzMM` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `V2xe.CQa4` | func | `(i32) -> (i32)` |
| 42 | `V2xe.ETWz` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `V2xe.L7e1` | func | `(i32) -> (i32)` |
| 44 | `V2xe.Puxx` | func | `(i32 i32) -> ()` |
| 45 | `V2xe.eZBT` | func | `(i32 i32) -> (i32)` |
| 46 | `V2xe.Pgny` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `V2xe.ttL5` | func | `(i32) -> (i32)` |
| 48 | `V2xe.w0Jl` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `V2xe.ni0W` | func | `(i32) -> ()` |
| 50 | `V2xe.YOnN` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `V2xe.Kf38` | func | `() -> (i32)` |
| 52 | `V2xe.dlcs` | func | `(i32) -> (i32)` |
| 53 | `V2xe.WmKu` | func | `(i32 i32 i32) -> ()` |
| 54 | `V2xe.Xw4S` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `V2xe.ZWpU` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `V2xe.jJWd` | func | `(i32 i32) -> ()` |
| 57 | `V2xe.jsNH` | func | `(i32 i32) -> ()` |
| 58 | `V2xe.y33A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `V2xe.wIo8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `V2xe.fpxB` | func | `(i32 f32 f32) -> ()` |
| 61 | `V2xe.KiPI` | func | `(i32 f32 f32) -> ()` |
| 62 | `V2xe.jc5t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `V2xe.SuAZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `V2xe.tsas` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `V2xe.f7j7` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `V2xe.NWS7` | func | `(i32 i32 i32) -> ()` |
| 67 | `V2xe.p9Ae` | func | `(i32 i32 i32) -> ()` |
| 68 | `V2xe.AWum` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `V2xe.OCj9` | func | `(i32 i32 i32) -> ()` |
| 70 | `V2xe.d5r1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `V2xe.GcIB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `V2xe.eQjY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `V2xe.fjF7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `V2xe.bZpt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `V2xe.rmS4` | func | `(i32) -> (i32)` |
| 76 | `V2xe.mpqC` | func | `(i32) -> ()` |
| 77 | `V2xe.GkSL` | func | `(i32) -> ()` |
| 78 | `V2xe.f64n` | func | `(i32) -> ()` |
| 79 | `V2xe.pY4Y` | func | `(i32 i32) -> (i32)` |
| 80 | `V2xe.M9Dm` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `V2xe.LMjf` | func | `(i32 i32 i32) -> ()` |
| 82 | `V2xe.tE8h` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `V2xe.KWKr` | func | `() -> (f64)` |
| 84 | `V2xe.IR7V` | func | `() -> (f64)` |
| 85 | `V2xe.kIC0` | func | `(i32 i32) -> ()` |
| 86 | `V2xe.i2aJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `V2xe.JVWK` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `V2xe.Vcsp` | func | `(i32 i32 i32) -> ()` |
| 89 | `V2xe.IFlj` | func | `(i32 i32 i32) -> ()` |
| 90 | `V2xe.OdOg` | func | `(i32 i32) -> ()` |
| 91 | `V2xe.omtk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `V2xe.n8cA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `V2xe.DLan` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `V2xe.tMpy` | func | `(i32 i32) -> ()` |
| 95 | `V2xe.sXui` | func | `(i32 i32) -> ()` |
| 96 | `V2xe.RPLG` | func | `(i32) -> (i32)` |
| 97 | `V2xe.c7Qx` | func | `(i32 i32 i32) -> ()` |
| 98 | `V2xe.rR6B` | func | `(i32 i32 i32) -> ()` |
| 99 | `V2xe.sN2b` | func | `(i32) -> (i32)` |
| 100 | `V2xe.PMyU` | func | `(i32) -> (i32)` |
| 101 | `V2xe.l3FT` | func | `(i32 i32) -> ()` |
| 102 | `V2xe.oleP` | func | `(i32 i32) -> ()` |
| 103 | `V2xe.QO4l` | func | `(i32 i32) -> ()` |
| 104 | `V2xe.xWwM` | func | `(i32 i32) -> ()` |
| 105 | `V2xe.jmi4` | func | `(i32 i32 i32) -> ()` |
| 106 | `V2xe.dIyy` | func | `(i32 i32 i32) -> ()` |
| 107 | `V2xe.KApg` | func | `(i32 i32 f32) -> ()` |
| 108 | `V2xe.bcVa` | func | `(i32 i32 f32) -> ()` |
| 109 | `V2xe.TYJD` | func | `(i32 i32 i32) -> ()` |
| 110 | `V2xe.jfQR` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `V2xe.p8Nf` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `V2xe.hmaD` | func | `(i32 i32) -> ()` |
| 113 | `V2xe.qPH1` | func | `(i32 i32) -> ()` |
| 114 | `V2xe.xeQf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `V2xe.EwKI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `V2xe.VPKE` | func | `(i32 i32 i32) -> ()` |
| 117 | `V2xe.Twdb` | func | `(i32 i32 i32) -> ()` |
| 118 | `V2xe.hTW6` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `V2xe.PPcn` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `V2xe.GJD9` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `V2xe.rIzk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `V2xe.Pp7g` | func | `(i32 i32) -> ()` |
| 123 | `V2xe.CnIu` | func | `(i32 i32) -> ()` |
| 124 | `V2xe.qUTP` | func | `(i32 i32) -> (i32)` |
| 125 | `V2xe.iA97` | func | `(i32 i32) -> (i32)` |
| 126 | `V2xe.ToOo` | func | `(i32) -> (i32)` |
| 127 | `V2xe.E7y9` | func | `(i32) -> (i32)` |
| 128 | `V2xe.uqYr` | func | `(i32 i32) -> ()` |
| 129 | `V2xe.Wr3b` | func | `(i32 i32) -> ()` |
| 130 | `V2xe.WhIK` | func | `(i32) -> (i32)` |
| 131 | `V2xe.BSIJ` | func | `(i32) -> (i32)` |
| 132 | `V2xe.Yix5` | func | `(i32) -> (i32)` |
| 133 | `V2xe.iS0t` | func | `(i32 i32) -> ()` |
| 134 | `V2xe.KGfs` | func | `(i32 i32) -> ()` |
| 135 | `V2xe.UFGE` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `V2xe.f97w` | func | `(i32 i32 i32) -> ()` |
| 137 | `V2xe.rY7y` | func | `(i32 i32 i32) -> ()` |
| 138 | `V2xe.HfeA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `V2xe.UiJZ` | func | `(i32 i32) -> ()` |
| 140 | `V2xe.KELs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `V2xe.zW3d` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `V2xe.YNzD` | func | `(i32) -> ()` |
| 143 | `V2xe.VUPu` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `V2xe.UgyQ` | func | `(i32 i32 i32) -> ()` |
| 145 | `V2xe.t7Ce` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `V2xe.ra83` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `V2xe.OH26` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `V2xe.PPWb` | func | `(i32 i32) -> ()` |
| 149 | `V2xe.Ntza` | func | `(i32) -> (i32)` |
| 150 | `V2xe.e8ak` | func | `(i32 i32) -> ()` |
| 151 | `V2xe.kR8V` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `V2xe.pXIf` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `V2xe.GVEn` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `V2xe.RIai` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `V2xe.rL4h` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `V2xe.VEEV` | func | `(i32 i32) -> ()` |
| 157 | `V2xe.mAAs` | func | `(i32 i32) -> ()` |
| 158 | `V2xe.u6wh` | func | `(i32 i32) -> ()` |
| 159 | `V2xe.xJkH` | func | `(i32 i32) -> ()` |
| 160 | `V2xe.itzs` | func | `(i32) -> (i32)` |
| 161 | `V2xe.mrVF` | func | `(i32) -> (i32)` |
| 162 | `V2xe.XqDB` | func | `(i32) -> (i32)` |
| 163 | `V2xe.p8BS` | func | `(i32) -> (i32)` |
| 164 | `V2xe.pamo` | func | `(i32) -> (i32)` |
| 165 | `V2xe.w5mb` | func | `(i32) -> (i32)` |
| 166 | `V2xe.xyXd` | func | `() -> (i32)` |
| 167 | `V2xe.H3UM` | func | `() -> (i32)` |
| 168 | `V2xe.Sh1q` | func | `() -> (i32)` |
| 169 | `V2xe.I1bz` | func | `() -> (i32)` |
| 170 | `V2xe.MCcv` | func | `(i32 i32) -> (i32)` |
| 171 | `V2xe.Cxmj` | func | `(i32) -> ()` |
| 172 | `V2xe.I9Qt` | func | `(i32 i32) -> (i32)` |
| 173 | `V2xe.EOYH` | func | `(i32) -> (i32)` |
| 174 | `V2xe.iXLU` | func | `(i32) -> (i32)` |
| 175 | `V2xe.YqU8` | func | `(i32 i32) -> ()` |
| 176 | `V2xe.E5aY` | func | `(i32) -> (i32)` |
| 177 | `V2xe.XRwF` | func | `(i32 i32) -> ()` |
| 178 | `V2xe.GxcX` | func | `(i32) -> (i32)` |
| 179 | `V2xe.T3aa` | func | `(i32) -> (i32)` |
| 180 | `V2xe.hrg9` | func | `(i32) -> ()` |
| 181 | `V2xe.joVO` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `V2xe.bkYP` | func | `(i32) -> (i32)` |
| 183 | `V2xe.sacy` | func | `(i32) -> (i32)` |
| 184 | `V2xe.jggF` | func | `(i32 i32) -> (i32)` |
| 185 | `V2xe.Ot5r` | func | `(i32) -> ()` |
| 186 | `V2xe.KMko` | func | `(i32) -> (i32)` |
| 187 | `V2xe.hgNn` | func | `(i32 i32) -> (i32)` |
| 188 | `V2xe.ttsa` | func | `() -> (i32)` |
| 189 | `V2xe.MTBa` | func | `(i32 i32) -> (i32)` |
| 190 | `V2xe.LOXK` | func | `(i32 i32) -> ()` |
| 191 | `V2xe.KGaa` | func | `(i32 i32) -> ()` |
| 192 | `V2xe.opUZ` | func | `(i32 i32) -> ()` |
| 193 | `V2xe.t0EQ` | func | `(i32 i32) -> ()` |
| 194 | `V2xe.ffS5` | func | `(i32 i32 i32) -> ()` |
| 195 | `V2xe.R8VO` | func | `(i32 i32 i32) -> ()` |
| 196 | `V2xe.UHDg` | func | `(i32 i32) -> ()` |
| 197 | `V2xe.EJYS` | func | `(i32 i32) -> ()` |
| 198 | `V2xe.zoyL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `V2xe.GqHA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `V2xe.DQD4` | func | `(i32 i32) -> ()` |
| 201 | `V2xe.Mtyf` | func | `(i32 i32) -> ()` |
| 202 | `V2xe.uh9Y` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `V2xe.xjm2` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `V2xe.ReJv` | func | `(i32 f32) -> ()` |
| 205 | `V2xe.A6Pl` | func | `(i32 f32) -> ()` |
| 206 | `V2xe.NTSJ` | func | `(i32 i32) -> ()` |
| 207 | `V2xe.i3f7` | func | `(i32 i32) -> ()` |
| 208 | `V2xe.QrBQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `V2xe.PpSo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `V2xe.VecG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `V2xe.lOa7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `V2xe.nKJk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `V2xe.AMgi` | func | `(i32) -> (i32)` |
| 214 | `V2xe.Z7VM` | func | `(i32) -> (i32)` |
| 215 | `V2xe.wQQX` | func | `(i32 i32 i32) -> ()` |
| 216 | `V2xe.W9Fw` | func | `(i32 i32 i32) -> ()` |
| 217 | `V2xe.TCIz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `V2xe.cggM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `V2xe.bKxp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `V2xe.PGbR` | func | `(i32) -> (i32)` |
| 221 | `V2xe.VEDG` | func | `(i32) -> (i32)` |
| 222 | `V2xe.scfi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `V2xe.Amyk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `V2xe.hWc0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `V2xe.Qlwc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `V2xe.RRJq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `V2xe.W6OA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `V2xe.wtCI` | func | `(i32) -> (i32)` |
| 229 | `V2xe.qWqo` | func | `(i32) -> (i32)` |
| 230 | `V2xe.vlpe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `V2xe.ItfH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `V2xe.SvO8` | func | `(i32 i32 i32) -> ()` |
| 233 | `V2xe.np31` | func | `(i32 i32 i32) -> ()` |
| 234 | `V2xe.iQOB` | func | `(i32 i32) -> ()` |
| 235 | `V2xe.mRB4` | func | `(i32 i32) -> ()` |
| 236 | `V2xe.EYir` | func | `(i32 i32) -> ()` |
| 237 | `V2xe.yujH` | func | `(i32 i32) -> ()` |
| 238 | `V2xe.EZGY` | func | `(i32 i32) -> ()` |
| 239 | `V2xe.tHGE` | func | `(i32 i32) -> ()` |
| 240 | `V2xe.TBRw` | func | `(i32 f32 f32) -> ()` |
| 241 | `V2xe.Yv1Z` | func | `(i32 f32 f32) -> ()` |
| 242 | `V2xe.yVMb` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `V2xe.MjLx` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `V2xe.r00k` | func | `(i32 i32 i32) -> ()` |
| 245 | `V2xe.FLJC` | func | `(i32 i32) -> ()` |
| 246 | `V2xe.sp6m` | func | `(i32 i32) -> ()` |
| 247 | `V2xe.b5Az` | func | `(i32 i32 i32) -> ()` |
| 248 | `V2xe.nbFc` | func | `(i32 i32 i32) -> ()` |
| 249 | `V2xe.AYDn` | func | `(i32 i32 i32) -> ()` |
| 250 | `V2xe.O0k1` | func | `(i32 i32 i32) -> ()` |
| 251 | `V2xe.vyTl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `V2xe.j6RL` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `V2xe.xmof` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `V2xe.tVkN` | func | `(i32 i32 i32) -> ()` |
| 255 | `V2xe.nSbD` | func | `(i32 i32 i32) -> ()` |
| 256 | `V2xe.ql1k` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `V2xe.VkhL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `V2xe.HZGm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `V2xe.iVND` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `V2xe.IDrs` | func | `(i32) -> (i32)` |
| 261 | `V2xe.Ii2u` | func | `(i32) -> (i32)` |
| 262 | `V2xe.f6Nj` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `V2xe.cQ5A` | func | `(i32 i32) -> ()` |
| 264 | `V2xe.zsCk` | func | `(i32 i32) -> ()` |
| 265 | `V2xe.Cvup` | func | `(i32 i32) -> (i32)` |
| 266 | `V2xe.PsxV` | func | `(i32 i32) -> (i32)` |
| 267 | `V2xe.iAq6` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `V2xe.A6HX` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `V2xe.AWie` | func | `(i32 i32) -> ()` |
| 270 | `V2xe.UXaM` | func | `(i32 i32) -> ()` |
| 271 | `V2xe.d0yP` | func | `(i32) -> (i32)` |
| 272 | `V2xe.NSUZ` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `V2xe.lwis` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `V2xe.l1XL` | func | `(i32) -> ()` |
| 275 | `V2xe.bT2h` | func | `(i32 i32) -> ()` |
| 276 | `V2xe.eqTz` | func | `(i32 i32) -> ()` |
| 277 | `V2xe.Hs1e` | func | `(i32 i32) -> ()` |
| 278 | `V2xe.v6Oo` | func | `(i32 i32) -> ()` |
| 279 | `V2xe.N1cJ` | func | `(i32 i32) -> ()` |
| 280 | `V2xe.jmYP` | func | `(i32 i32) -> ()` |
| 281 | `V2xe.kB8a` | func | `(i32 i32) -> ()` |
| 282 | `V2xe.g4Rq` | func | `(i32 i32) -> ()` |
| 283 | `V2xe.ti8E` | func | `(i32) -> (i32)` |
| 284 | `V2xe.EATJ` | func | `(i32) -> (i32)` |
| 285 | `V2xe.GF1K` | func | `(i32) -> (i32)` |
| 286 | `V2xe.LHKN` | func | `(i32) -> (i32)` |
| 287 | `V2xe.ec9f` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `V2xe.uynw` | func | `(i32) -> ()` |
| 289 | `V2xe.j6uP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `V2xe.fmCa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `V2xe.doDn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `V2xe.t4c9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `V2xe.mWEl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `V2xe.oUcQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `V2xe.ZJTd` | func | `(i32 i32) -> ()` |
| 296 | `V2xe.c3hd` | func | `(i32) -> ()` |
| 297 | `V2xe.u79H` | func | `(i32 i32) -> ()` |
| 298 | `V2xe.doxR` | func | `(i32) -> (i32)` |
| 299 | `V2xe.IF5s` | func | `(i32 i32) -> (i32)` |
| 300 | `V2xe.Ivq8` | func | `(i32 i32) -> (i32)` |
| 301 | `V2xe.oYi4` | func | `(i32 i32) -> (i32)` |
| 302 | `V2xe.kitM` | func | `(f64) -> (i32)` |
| 303 | `V2xe.thMu` | func | `(i32 i32) -> (i32)` |
| 304 | `V2xe.fcah` | func | `(i32 i32) -> (i32)` |
| 305 | `V2xe.hff3` | func | `(i32 i32) -> (i32)` |
| 306 | `V2xe.qyMx` | func | `(i32 i32) -> (i32)` |
| 307 | `V2xe.NHmY` | func | `(i32 i32) -> (i32)` |
| 308 | `V2xe.JaOY` | func | `(i32 i32) -> (i32)` |
| 309 | `V2xe.tr0t` | func | `(i32 i32) -> (i32)` |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hB1e` | func | 1564 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rR25` | func | 2614 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `FwBC` | func | 2155 | `(i32 i32 f64 f64 f64) -> ()` |
| `LFGb` | func | 1872 | `(i32 i32 i32 i32) -> (i32)` |
| `YtRw` | func | 3519 | `() -> (i32 i32)` |
| `lcfu` | func | 3216 | `(i32) -> (i32)` |
| `rnNM` | func | 3503 | `(i32) -> (i32 i32)` |
| `fo78` | func | 3445 | `(i32 i32) -> (i32)` |
| `ZLyK` | func | 2271 | `(i32) -> (i32)` |
| `xfeQ` | func | 2791 | `(i32) -> (i32)` |
| `ZXM9` | func | 2876 | `(i32) -> (i32)` |
| `Rt75` | func | 2272 | `(i32 i32 i32 i32) -> ()` |
| `lL5x` | func | 3633 | `(i32) -> ()` |
| `Imeq` | func | 2806 | `(i32 i32) -> ()` |
| `qduO` | func | 962 | `(i32 i32) -> (i32)` |
| `Q3Ap` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rGo7` | func | 2792 | `(i32 i32 f64) -> ()` |
| `Ng33` | func | 2893 | `(i32) -> (i32)` |
| `PXHJ` | func | 3693 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `VpaS` | func | 652 | `(i32 i32) -> (i32)` |
| `s5jE` | func | 3309 | `(i32) -> (f64)` |
| `VvER` | func | 2760 | `(i32 i32 i32 i32) -> (i32)` |
| `ewMt` | func | 2905 | `(i32 i32) -> (i32)` |
| `rBL4` | func | 2872 | `(i32) -> (i32)` |
| `hl9p` | global | 1 | `` |
| `jI1g` | func | 2954 | `(i32 i32) -> ()` |
| `Az1F` | func | 3520 | `() -> (i32 i32)` |
| `trsK` | func | 739 | `(i32 i32) -> (i32)` |
| `QxeX` | func | 3098 | `(i32 i32 i32) -> (i32)` |
| `aMjM` | func | 2805 | `(i32 i32) -> ()` |
| `Pi7v` | func | 3547 | `(i32 i32 i32 i32) -> ()` |
| `rE0x` | func | 2190 | `(i32) -> ()` |
| `hOkn` | func | 3557 | `(i32 i32 i32) -> ()` |
| `XCy1` | func | 1954 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `LeEY` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Plvo` | func | 3615 | `(i32 i32 i32) -> ()` |
| `XRFX` | func | 2895 | `(i32) -> (i32)` |
| `BeuC` | func | 2338 | `(i32 f64) -> (i32)` |
| `xkF2` | func | 3676 | `() -> (f64)` |
| `LIR7` | func | 3709 | `() -> (i32)` |
| `JFc1` | func | 3013 | `() -> (i32)` |
| `Gu9o` | func | 2870 | `(i32) -> (f64)` |
| `FYEu` | func | 2089 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `foPw` | func | 2767 | `(i32) -> (f64)` |
| `SLqA` | func | 2916 | `(i32) -> (i32)` |
| `W4E5` | func | 1741 | `(i32 i32 i32) -> (i32)` |
| `Po8a` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Y8uN` | func | 3260 | `(i32) -> ()` |
| `H9du` | func | 1698 | `(i32 i32) -> (i32)` |
| `y5tX` | func | 3479 | `(i32 i32 i32) -> (i32 i32)` |
| `sUp2` | func | 2701 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KKtP` | func | 1425 | `(i32 i32 i32) -> (i32)` |
| `HduN` | func | 2852 | `(i32 i32) -> ()` |
| `DXHC` | func | 1729 | `(i32 i32) -> (i32)` |
| `BF37` | func | 3489 | `(i32 i32) -> (i32 i32)` |
| `Cfm3` | func | 3487 | `(i32 i32) -> (i32 i32)` |
| `h4O2` | func | 3624 | `(i32) -> ()` |
| `grEx` | func | 3288 | `(i32) -> (i32)` |
| `JmMm` | func | 1466 | `(i32) -> ()` |
| `cB8Z` | func | 2102 | `(i32 f64) -> (f64)` |
| `q7jn` | func | 634 | `(i32 i32 i32) -> (i32)` |
| `Nk6T` | func | 2816 | `(i32) -> (i32)` |
| `B227` | func | 2989 | `(i32) -> ()` |
| `H9ku` | func | 2248 | `(i32) -> (i32)` |
| `Wnsw` | func | 2915 | `(i32) -> (i32)` |
| `NPlI` | func | 1250 | `(i32 i32) -> (i32)` |
| `TvYq` | func | 2877 | `(i32) -> (i32)` |
| `yb7s` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `AqvZ` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xnTX` | func | 1453 | `(i32) -> (i32)` |
| `dlX3` | func | 1501 | `(i32 i32) -> (i32)` |
| `Nb2k` | func | 1445 | `(i32) -> (i32)` |
| `J2Om` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `P2FQ` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `gjQ6` | func | 3504 | `(i32) -> (i32 i32)` |
| `ujfj` | func | 2879 | `(i32) -> (i32)` |
| `n51j` | func | 2890 | `(i32 i32 i32) -> (i32)` |
| `CF1Y` | func | 1689 | `(i32 i32 i32 i32) -> (i32)` |
| `igFW` | func | 2706 | `(i32 i32) -> (i32)` |
| `Aihc` | func | 2892 | `(i32) -> (i32)` |
| `BwGm` | func | 945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Di8t` | func | 3490 | `(i32 i32) -> (i32 i32)` |
| `Ns5X` | func | 3681 | `(i32) -> (i32)` |
| `bdpP` | func | 3501 | `(i32) -> (i32 i32)` |
| `oxGn` | func | 3451 | `(i32 i32 i32 i32) -> (i32)` |
| `Q0ba` | func | 1795 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z5tg` | func | 991 | `(i32 i32) -> (i32)` |
| `ouMA` | func | 1822 | `(i32 f64 f64 f64) -> (i32)` |
| `Mqzs` | func | 3480 | `(i32 i32 i32) -> (i32 i32)` |
| `ooun` | func | 2874 | `(i32) -> (i32)` |
| `Kkqh` | func | 2904 | `(i32) -> (i32)` |
| `APaK` | func | 3249 | `(i32) -> (i32)` |
| `S2Kr` | func | 751 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hXOJ` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `e3U8` | func | 1571 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kihq` | func | 1854 | `(i32 i32 i32 i32 i32) -> ()` |
| `VqdL` | func | 2128 | `(i32 i32 i32 i32) -> (i32)` |
| `esbw` | func | 1730 | `(i32 i32) -> (i32)` |
| `R0Nm` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Kin2` | func | 788 | `(i32 i32) -> (i32)` |
| `qwfV` | func | 3558 | `(i32 i32) -> ()` |
| `MbBF` | func | 3695 | `() -> (i32)` |
| `zVHd` | func | 1516 | `(i32 i32 i32) -> (i32)` |
| `Dzdp` | func | 3518 | `() -> (i32 i32)` |
| `f9CT` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `KQ7n` | func | 1684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TQHH` | func | 1593 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Y8SG` | func | 3521 | `() -> (i32 i32)` |
| `JMZW` | func | 2878 | `(i32) -> (i32)` |
| `xv77` | func | 2356 | `(i32 f64 f64 f64) -> (i32)` |
| `lWAm` | func | 2163 | `(i32 i32) -> ()` |
| `lf0S` | func | 3467 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `izxT` | func | 2873 | `(i32) -> (i32)` |
| `w4Go` | func | 3584 | `() -> (i32)` |
| `IUP1` | func | 2914 | `(i32) -> (i32)` |
| `cZ4l` | func | 1366 | `(i32 i32 i32 i32) -> (i32)` |
| `DRCE` | func | 2906 | `(i32 i32) -> (i32)` |
| `uQkO` | func | 1818 | `(i32 i32) -> ()` |
| `JKvX` | func | 3503 | `(i32) -> (i32 i32)` |
| `LyfS` | func | 3012 | `(i32 i32) -> ()` |
| `ebs5` | func | 3682 | `(i32) -> ()` |
| `rfXs` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `QnkS` | func | 1770 | `(i32 i32 i32 i32) -> (i32)` |
| `rZcu` | global | 2 | `` |
| `uHIj` | func | 2487 | `(i32 i32) -> ()` |
| `Qyyn` | func | 2312 | `(i32 i32) -> ()` |
| `jL88` | func | 3505 | `(i32) -> (i32 i32)` |
| `FP9s` | func | 777 | `(i32) -> (i32)` |
| `CuXS` | func | 3635 | `(i32) -> ()` |
| `PWop` | func | 2502 | `(i32 i32) -> (i32)` |
| `sTGA` | func | 818 | `(i32 i32 i32 i32) -> (i32)` |
| `Pu4p` | func | 2970 | `(i32) -> ()` |
| `AJxg` | func | 1666 | `(i32 i32 i32 i32) -> ()` |
| `itjo` | func | 1471 | `(i32 i32) -> (i32)` |
| `f9ZY` | func | 2379 | `(i32 i32) -> ()` |
| `La0S` | func | 3423 | `() -> ()` |
| `ztwH` | func | 3708 | `() -> (i32)` |
| `Ou6x` | func | 2026 | `(i32 i32) -> (i32)` |
| `yZw6` | func | 2101 | `() -> (i32)` |
| `SydJ` | func | 1426 | `(i32) -> (i32)` |
| `XwAs` | func | 3491 | `(i32 i32) -> (i32 i32)` |
| `loqb` | func | 2463 | `(i32) -> (i32)` |
| `tvLG` | func | 2917 | `(i32 i32) -> ()` |
| `Ql76` | func | 2175 | `(i32 i32) -> (i32)` |
| `AObw` | func | 3460 | `(i32) -> (i32)` |
| `Qwrv` | func | 2871 | `(i32) -> (i32)` |
| `nPua` | func | 2624 | `(i32 i32 i32 i32 i32) -> ()` |
| `Vkjk` | func | 2705 | `(i32 i32) -> (i32)` |
| `QYaa` | func | 2184 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vQi4` | func | 3238 | `(i32) -> (i32)` |
| `HroL` | func | 2628 | `(i32 i32) -> ()` |
| `oEX2` | func | 841 | `(i32 i32 i32) -> (i32)` |
| `NE4L` | func | 775 | `(f64) -> (f64)` |
| `H6PN` | func | 1565 | `(i32 f64 f64) -> (i32)` |
| `sHYs` | func | 2536 | `(i32 i32) -> (i32)` |
| `ta8e` | func | 2875 | `(i32) -> (i32)` |
| `kGDU` | func | 1806 | `(i32 i32) -> (i32)` |
| `aFVB` | func | 1643 | `() -> (i32)` |
| `ILzS` | func | 3488 | `(i32 i32) -> (i32 i32)` |
| `OiuR` | func | 2109 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `TnbL` | func | 1590 | `(i32 i32) -> (i32)` |
| `gHaT` | func | 3458 | `(i32 i32) -> ()` |
| `hnu8` | func | 2894 | `(i32 i32) -> ()` |
| `zP6C` | func | 2407 | `(i32 i32 f64) -> ()` |
| `hshw` | func | 3224 | `(i32) -> (i32)` |
| `pJin` | func | 2707 | `(i32 i32) -> (i32)` |
| `tY2D` | func | 2888 | `(i32 i32) -> ()` |
| `A7Bx` | func | 1402 | `(i32 i32 i32) -> ()` |
| `RCRy` | func | 3506 | `(i32) -> (i32 i32)` |
| `sO9H` | func | 1732 | `(i32 f64) -> (f64)` |
| `i1oF` | func | 2656 | `(i32 i32) -> ()` |
| `nDGH` | func | 1828 | `(i32) -> ()` |
| `GA1X` | func | 3502 | `(i32) -> (i32 i32)` |
| `Wyq5` | func | 1365 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Eprb` | func | 2586 | `(i32 f64) -> (i32)` |
| `IHOB` | func | 2865 | `() -> (i32)` |
| `CzvE` | func | 3625 | `() -> ()` |
| `vOTN` | func | 2708 | `(i32 i32) -> (i32)` |
| `Wq2b` | func | 2746 | `(i32 i32) -> (i32)` |
| `geCI` | func | 1251 | `(i32 i32) -> ()` |
| `Tv47` | func | 3500 | `(i32) -> (i32 i32)` |
| `SvrA` | func | 1717 | `(i32 i32) -> (i32)` |
| `N6KE` | func | 2492 | `(i32 f64) -> (i32)` |
| `cE4o` | func | 2889 | `(i32) -> ()` |
| `bT7h` | func | 2853 | `(i32) -> (i32)` |
| `coFf` | func | 1640 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `aBX2` | func | 1480 | `(i32 i32 i32 i32) -> ()` |
| `Xk2M` | func | 2380 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 841 · max 841
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3384232, `i32` = i32.const 3385060

## Functions

- 3,409 bodies · 4,757,148 code bytes · avg 1.4 KB
- instruction scan: 3,409 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 130 |
| <= 128 bytes | 284 |
| <= 256 bytes | 441 |
| <= 512 bytes | 815 |
| <= 1024 bytes | 687 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 11 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 12 | `(i32 i32 i32 i32) -> ()` | 95 | 20,424 | 8,891 | local.get×2505, i32.const×1461, local.set×481, i64.store×398, end×378 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 42,531 | 19,275 | local.get×5423, i32.const×2133, local.set×1048, br_if×1045, i32.load×946 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,404 | 7,583 | local.get×2592, i32.const×963, i64.store×816, i64.const×637, i32.store×518 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 247 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 827 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1865 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2334 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2818 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3352 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3353 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3375 | `(i32 i32) -> ()` | 157 | 35,406 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 634,056 |
| `i32.const` | 267,404 |
| `local.tee` | 114,513 |
| `local.set` | 111,218 |
| `i32.load` | 108,605 |
| `i32.add` | 102,342 |
| `end` | 93,189 |
| `br_if` | 76,779 |
| `i32.store` | 54,455 |
| `block` | 43,847 |
| `i64.store` | 39,120 |
| `i64.const` | 37,972 |
| `if` | 35,607 |
| `call` | 35,096 |
| `i64.load` | 28,962 |
| `i32.sub` | 27,925 |
| `br` | 27,286 |
| `i32.eqz` | 23,569 |
| `i32.and` | 20,273 |
| `select` | 19,675 |
| `i32.load8_u` | 19,558 |
| `i32.ne` | 19,107 |
| `i32.shl` | 18,807 |
| `i32.eq` | 16,889 |
| `i32.store8` | 15,152 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,409/3,409 (degraded: 0)
