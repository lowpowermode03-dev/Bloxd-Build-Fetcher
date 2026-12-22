# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `72s1ex.6adffc56` · analyzed 2026-12-23T05:01:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.1e74776b90bd4595b26b.wasm
> 5,510,730 bytes (5.3 MB) · sha256 `1d97cb9a46c78d80…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `199941b4080e450e.11473` → `3b28a014ff214728.11473` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/182 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,205 / 288 |
| Exports / imports | 182 / 289 |
| Code bytes (function bodies) | 4,504,273 (4.3 MB) |
| Total local variables | 34,299 |
| Instructions (scanable bodies) | 2,108,118 |
| Data segments / bytes | 4,570 / 952,121 |
| Element segments / entries | 1 / 798 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3b28a014ff214728.11473` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,605 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,266 | 3205 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,457 | 182 |
| 9 | element | 1,603 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,510,172 | 3205 |
| 11 | data | 989,049 | 4570 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `lq3y.Q5cU` | memory | `[128..14648]` |
| 0 | `lq3y.LGOV` | func | `(i32) -> (f64)` |
| 1 | `lq3y.OvO5` | func | `(i32) -> (i32)` |
| 2 | `lq3y.R4PM` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `lq3y.EQkF` | func | `(i32) -> (i32)` |
| 4 | `lq3y.jc5E` | func | `(i32) -> ()` |
| 5 | `lq3y.Gp5D` | func | `(i32 i32) -> ()` |
| 6 | `lq3y.R1UI` | func | `(i32 i32) -> ()` |
| 7 | `lq3y.CcQO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `lq3y.HLUI` | func | `(i32 i32) -> (i32)` |
| 9 | `lq3y.Vk4Y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `lq3y.F3Kg` | func | `(i32 i32) -> (i32)` |
| 11 | `lq3y.KJ1U` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `lq3y.AjDA` | func | `(i32) -> (i32)` |
| 13 | `lq3y.C9v9` | func | `(i32 i32) -> (i32)` |
| 14 | `lq3y.vyrS` | func | `(i32 i32) -> (i32)` |
| 15 | `lq3y.JRTS` | func | `(i32 i32) -> ()` |
| 16 | `lq3y.SsaG` | func | `(i32) -> (i32)` |
| 17 | `lq3y.xTaj` | func | `(i32) -> (i32)` |
| 18 | `lq3y.YkXM` | func | `(i32) -> (i32)` |
| 19 | `lq3y.gVHc` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `lq3y.cq3d` | func | `(i32) -> ()` |
| 21 | `lq3y.v6RA` | func | `(i32 i32) -> ()` |
| 22 | `lq3y.XYLG` | func | `(i32 i32) -> ()` |
| 23 | `lq3y.d62d` | func | `(i32 i32) -> (i32)` |
| 24 | `lq3y.LeU5` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `lq3y.dDpB` | func | `(i32) -> (i32)` |
| 26 | `lq3y.mpxM` | func | `() -> (f64)` |
| 27 | `lq3y.Y4cp` | func | `(i32 i32) -> ()` |
| 28 | `lq3y.EEEs` | func | `(i32) -> (i32)` |
| 29 | `lq3y.rwth` | func | `(i32) -> (i32)` |
| 30 | `lq3y.rkbb` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `lq3y.rPbO` | func | `(i32) -> (i32)` |
| 32 | `lq3y.JrMz` | func | `(i32) -> (i32)` |
| 33 | `lq3y.bRZ6` | func | `(i32) -> (i32)` |
| 34 | `lq3y.oAI0` | func | `(i32 i32) -> (i32)` |
| 35 | `lq3y.mXUE` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `lq3y.XWEH` | func | `(i32) -> (i32)` |
| 37 | `lq3y.dSe2` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `lq3y.Mm9F` | func | `(i32) -> (i32)` |
| 39 | `lq3y.gzm5` | func | `(i32 i32) -> ()` |
| 40 | `lq3y.rvTg` | func | `(i32 i32) -> (i32)` |
| 41 | `lq3y.wrc0` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `lq3y.dQuK` | func | `(i32) -> (i32)` |
| 43 | `lq3y.wVVA` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `lq3y.fqA9` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `lq3y.T09P` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `lq3y.nK3d` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `lq3y.gLXa` | func | `() -> (i32)` |
| 48 | `lq3y.sRFs` | func | `(i32) -> ()` |
| 49 | `lq3y.FmEP` | func | `(i32 i32 i32) -> ()` |
| 50 | `lq3y.PBIH` | func | `(i32 i32) -> ()` |
| 51 | `lq3y.exmO` | func | `(i32 i32) -> ()` |
| 52 | `lq3y.WmTX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `lq3y.sZi2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `lq3y.cVKQ` | func | `(i32 f32 f32) -> ()` |
| 55 | `lq3y.xO0Y` | func | `(i32 f32 f32) -> ()` |
| 56 | `lq3y.X3w1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `lq3y.DR50` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `lq3y.elXY` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `lq3y.YdHu` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `lq3y.WKAy` | func | `(i32 i32 i32) -> ()` |
| 61 | `lq3y.gw1j` | func | `(i32 i32 i32) -> ()` |
| 62 | `lq3y.yF4z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `lq3y.s8lh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `lq3y.NuFC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `lq3y.V6mE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `lq3y.N2AQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `lq3y.AXmb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `lq3y.NUjF` | func | `(i32) -> (i32)` |
| 69 | `lq3y.taAg` | func | `(i32) -> ()` |
| 70 | `lq3y.S59h` | func | `(i32) -> (i32)` |
| 71 | `lq3y.by0n` | func | `(i32 i32) -> (i32)` |
| 72 | `lq3y.TFaD` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `lq3y.vL2r` | func | `(i32 i32 i32) -> ()` |
| 74 | `lq3y.Fvuz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `lq3y.gth1` | func | `() -> (f64)` |
| 76 | `lq3y.QZPv` | func | `() -> (f64)` |
| 77 | `lq3y.KT62` | func | `(i32 i32) -> ()` |
| 78 | `lq3y.l4NM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `lq3y.ApdW` | func | `(i32 i32 i32) -> ()` |
| 80 | `lq3y.XkYr` | func | `(i32 i32 i32) -> ()` |
| 81 | `lq3y.fyhG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `lq3y.un44` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `lq3y.njWl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `lq3y.UqwP` | func | `(i32 i32) -> ()` |
| 85 | `lq3y.dlEe` | func | `(i32 i32) -> ()` |
| 86 | `lq3y.CXwv` | func | `(i32 i32 i32) -> ()` |
| 87 | `lq3y.KOck` | func | `(i32 i32 i32) -> ()` |
| 88 | `lq3y.bSOc` | func | `(i32) -> (i32)` |
| 89 | `lq3y.aXb7` | func | `(i32 i32) -> ()` |
| 90 | `lq3y.sTMN` | func | `(i32 i32) -> ()` |
| 91 | `lq3y.MK2A` | func | `(i32 i32 i32) -> ()` |
| 92 | `lq3y.QuwW` | func | `(i32 i32 i32) -> ()` |
| 93 | `lq3y.QM7r` | func | `(i32) -> (i32)` |
| 94 | `lq3y.NCgk` | func | `(i32) -> (i32)` |
| 95 | `lq3y.DanO` | func | `(i32 i32) -> (i32)` |
| 96 | `lq3y.p92E` | func | `(i32 i32) -> (i32)` |
| 97 | `lq3y.ST5h` | func | `(i32 i32) -> ()` |
| 98 | `lq3y.gOnO` | func | `(i32 i32) -> ()` |
| 99 | `lq3y.nyXH` | func | `(i32 i32 i32) -> ()` |
| 100 | `lq3y.Eqyo` | func | `(i32 i32 i32) -> ()` |
| 101 | `lq3y.Yp0H` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `lq3y.ZmIU` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `lq3y.btoQ` | func | `(i32 i32 f32) -> ()` |
| 104 | `lq3y.KuBW` | func | `(i32 i32 f32) -> ()` |
| 105 | `lq3y.zlZV` | func | `(i32 i32 i32) -> ()` |
| 106 | `lq3y.bu4x` | func | `(i32 i32 i32) -> ()` |
| 107 | `lq3y.W8nD` | func | `(i32 i32 i32) -> ()` |
| 108 | `lq3y.tBdQ` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `lq3y.WmKm` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `lq3y.M1wI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `lq3y.ot9H` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `lq3y.ePGr` | func | `(i32 i32) -> ()` |
| 113 | `lq3y.nIFD` | func | `(i32 i32) -> ()` |
| 114 | `lq3y.ZkY1` | func | `(i32 i32) -> ()` |
| 115 | `lq3y.kgVK` | func | `(i32 i32) -> ()` |
| 116 | `lq3y.AJyt` | func | `(i32) -> (i32)` |
| 117 | `lq3y.BsDh` | func | `(i32) -> (i32)` |
| 118 | `lq3y.Y0m9` | func | `(i32) -> (i32)` |
| 119 | `lq3y.TvwD` | func | `(i32) -> (i32)` |
| 120 | `lq3y.GOA9` | func | `(i32 i32) -> ()` |
| 121 | `lq3y.uSOZ` | func | `(i32 i32) -> ()` |
| 122 | `lq3y.f0n1` | func | `(i32 i32) -> ()` |
| 123 | `lq3y.hDTZ` | func | `(i32 i32) -> ()` |
| 124 | `lq3y.iFp5` | func | `(i32 i32) -> (i32)` |
| 125 | `lq3y.YLfP` | func | `(i32 i32) -> (i32)` |
| 126 | `lq3y.fRSH` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `lq3y.tL0f` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `lq3y.hVEL` | func | `(i32) -> (i32)` |
| 129 | `lq3y.I7Uw` | func | `(i32) -> (i32)` |
| 130 | `lq3y.UflR` | func | `(i32 i32) -> ()` |
| 131 | `lq3y.DKOl` | func | `(i32 i32) -> ()` |
| 132 | `lq3y.nn78` | func | `(i32) -> (i32)` |
| 133 | `lq3y.D2ZA` | func | `(i32 i32) -> ()` |
| 134 | `lq3y.pb7z` | func | `(i32 i32) -> ()` |
| 135 | `lq3y.IvAW` | func | `(i32 i32 i32) -> ()` |
| 136 | `lq3y.yzB3` | func | `(i32 i32 i32) -> ()` |
| 137 | `lq3y.pyc0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `lq3y.rp6n` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `lq3y.LD0P` | func | `(i32 i32) -> ()` |
| 140 | `lq3y.TTJP` | func | `(i32 i32 i32) -> ()` |
| 141 | `lq3y.YlaR` | func | `(i32 i32 i32) -> ()` |
| 142 | `lq3y.bvXH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `lq3y.k1Qm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `lq3y.GuhX` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `lq3y.v9Og` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `lq3y.LjXB` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `lq3y.nI2F` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `lq3y.XxmT` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `lq3y.FLng` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `lq3y.ekvI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `lq3y.r72U` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `lq3y.feVb` | func | `(i32) -> (i32)` |
| 153 | `lq3y.G9No` | func | `(i32) -> (i32)` |
| 154 | `lq3y.RSaG` | func | `(i32) -> (i32)` |
| 155 | `lq3y.k12P` | func | `(i32) -> (i32)` |
| 156 | `lq3y.b1G3` | func | `() -> (i32)` |
| 157 | `lq3y.f2DK` | func | `() -> (i32)` |
| 158 | `lq3y.r0dy` | func | `() -> (i32)` |
| 159 | `lq3y.pkW6` | func | `() -> (i32)` |
| 160 | `lq3y.jWJy` | func | `(i32 i32) -> (i32)` |
| 161 | `lq3y.Xvwn` | func | `(i32) -> ()` |
| 162 | `lq3y.lfLh` | func | `(i32 i32) -> (i32)` |
| 163 | `lq3y.sCOU` | func | `(i32) -> (i32)` |
| 164 | `lq3y.drT6` | func | `(i32) -> (i32)` |
| 165 | `lq3y.Ntsf` | func | `(i32 i32) -> ()` |
| 166 | `lq3y.RlHu` | func | `(i32) -> (i32)` |
| 167 | `lq3y.gxkH` | func | `(i32 i32) -> ()` |
| 168 | `lq3y.SIVu` | func | `(i32) -> (i32)` |
| 169 | `lq3y.cypw` | func | `(i32) -> (i32)` |
| 170 | `lq3y.Q38l` | func | `(i32) -> ()` |
| 171 | `lq3y.QDZS` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `lq3y.hWkH` | func | `(i32) -> (i32)` |
| 173 | `lq3y.OfPh` | func | `(i32) -> (i32)` |
| 174 | `lq3y.shSi` | func | `(i32 i32) -> (i32)` |
| 175 | `lq3y.CIaH` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `lq3y.GTzH` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `lq3y.GBo3` | func | `(i32) -> (i32)` |
| 178 | `lq3y.mPx3` | func | `(i32) -> (i32)` |
| 179 | `lq3y.aOsH` | func | `(i32) -> (i32)` |
| 180 | `lq3y.VPlI` | func | `(i32) -> ()` |
| 181 | `lq3y.ho1D` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `lq3y.E10J` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `lq3y.x2P3` | func | `(i32 i32) -> ()` |
| 184 | `lq3y.B1zC` | func | `(i32 i32 i32) -> ()` |
| 185 | `lq3y.PFsR` | func | `(i32 i32) -> ()` |
| 186 | `lq3y.l57E` | func | `(i32 i32 i32) -> ()` |
| 187 | `lq3y.zgpt` | func | `(i32 i32) -> ()` |
| 188 | `lq3y.f3r8` | func | `(i32 i32) -> ()` |
| 189 | `lq3y.F0mi` | func | `(i32 i32) -> ()` |
| 190 | `lq3y.OSn4` | func | `(i32 i32) -> ()` |
| 191 | `lq3y.kuvI` | func | `(i32) -> (i32)` |
| 192 | `lq3y.ZGSM` | func | `(i32 i32) -> (i32)` |
| 193 | `lq3y.yDUp` | func | `(i32) -> ()` |
| 194 | `lq3y.vfHd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `lq3y.qBj8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `lq3y.eDxF` | func | `(i32 i32) -> ()` |
| 197 | `lq3y.H00e` | func | `(i32 i32) -> ()` |
| 198 | `lq3y.T504` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `lq3y.PveH` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `lq3y.kqNN` | func | `(i32 f32) -> ()` |
| 201 | `lq3y.Jzv9` | func | `(i32 f32) -> ()` |
| 202 | `lq3y.Leb1` | func | `(i32 i32) -> ()` |
| 203 | `lq3y.W0Dq` | func | `(i32 i32) -> ()` |
| 204 | `lq3y.ktg7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `lq3y.F2Kk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `lq3y.iwrf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `lq3y.Mv9h` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `lq3y.GJUu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `lq3y.m9wN` | func | `(i32) -> (i32)` |
| 210 | `lq3y.had8` | func | `(i32) -> (i32)` |
| 211 | `lq3y.fTU4` | func | `(i32 i32 i32) -> ()` |
| 212 | `lq3y.phqN` | func | `(i32 i32 i32) -> ()` |
| 213 | `lq3y.Xsym` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `lq3y.w9A4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `lq3y.NqTq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `lq3y.NHhx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `lq3y.oDvg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `lq3y.U9va` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `lq3y.b32D` | func | `(i32 i32) -> ()` |
| 220 | `lq3y.Dru7` | func | `(i32 i32) -> ()` |
| 221 | `lq3y.Y3v6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `lq3y.DbYI` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `lq3y.O0m5` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `lq3y.U3LF` | func | `(i32) -> (i32)` |
| 225 | `lq3y.u6fx` | func | `(i32) -> (i32)` |
| 226 | `lq3y.deVl` | func | `(i32 i32) -> ()` |
| 227 | `lq3y.TemY` | func | `(i32 i32) -> ()` |
| 228 | `lq3y.Inun` | func | `(i32 i32 i32) -> ()` |
| 229 | `lq3y.WDGS` | func | `(i32 i32 i32) -> ()` |
| 230 | `lq3y.lmYx` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `lq3y.K9XM` | func | `(i32) -> (i32)` |
| 232 | `lq3y.yR2M` | func | `(i32) -> (i32)` |
| 233 | `lq3y.dEPT` | func | `(i32 i32) -> ()` |
| 234 | `lq3y.HOal` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `lq3y.UKDm` | func | `(i32 i32) -> ()` |
| 236 | `lq3y.eS5c` | func | `(i32 i32) -> ()` |
| 237 | `lq3y.eZDa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `lq3y.GGnD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `lq3y.RjUW` | func | `(i32 i32 i32) -> ()` |
| 240 | `lq3y.fXKQ` | func | `(i32 i32 i32) -> ()` |
| 241 | `lq3y.WTAb` | func | `(i32 i32) -> ()` |
| 242 | `lq3y.niiC` | func | `(i32 i32) -> ()` |
| 243 | `lq3y.WuVc` | func | `(i32 i32) -> ()` |
| 244 | `lq3y.OozA` | func | `(i32 i32) -> ()` |
| 245 | `lq3y.Rd4t` | func | `(i32 i32) -> ()` |
| 246 | `lq3y.vgGn` | func | `(i32 i32) -> ()` |
| 247 | `lq3y.BKYP` | func | `(i32 f32 f32) -> ()` |
| 248 | `lq3y.SHWd` | func | `(i32 f32 f32) -> ()` |
| 249 | `lq3y.z19q` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `lq3y.a9Ux` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `lq3y.dQq4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `lq3y.FJIl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `lq3y.OT9J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `lq3y.g7yB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `lq3y.PxRK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `lq3y.wCUP` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `lq3y.rwFI` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `lq3y.ZHdR` | func | `(i32 i32) -> ()` |
| 259 | `lq3y.BpQ0` | func | `(i32 i32) -> ()` |
| 260 | `lq3y.j1yE` | func | `(i32 i32) -> ()` |
| 261 | `lq3y.JbWD` | func | `(i32 i32) -> ()` |
| 262 | `lq3y.N5gp` | func | `(i32 i32) -> ()` |
| 263 | `lq3y.X6Uo` | func | `(i32 i32) -> ()` |
| 264 | `lq3y.JhKf` | func | `(i32 i32) -> ()` |
| 265 | `lq3y.Wok0` | func | `(i32 i32) -> ()` |
| 266 | `lq3y.jcOk` | func | `(i32) -> (i32)` |
| 267 | `lq3y.k3A8` | func | `(i32) -> (i32)` |
| 268 | `lq3y.edhn` | func | `(i32) -> (i32)` |
| 269 | `lq3y.rV7b` | func | `(i32) -> (i32)` |
| 270 | `lq3y.luoO` | func | `(i32) -> ()` |
| 271 | `lq3y.kdmq` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `lq3y.TZO9` | func | `(i32) -> ()` |
| 273 | `lq3y.pgG6` | func | `(i32) -> (i32)` |
| 274 | `lq3y.EYqY` | func | `(i32) -> (i32)` |
| 275 | `lq3y.RM57` | func | `(i32 i32) -> ()` |
| 276 | `lq3y.qSem` | func | `(i32) -> ()` |
| 277 | `lq3y.TkaA` | func | `(i32 i32) -> ()` |
| 278 | `lq3y.f5j3` | func | `(i32) -> (i32)` |
| 279 | `lq3y.RWKR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `lq3y.HJ39` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `lq3y.qqEd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `lq3y.latE` | func | `(i32 i32) -> (i32)` |
| 283 | `lq3y.cIqq` | func | `(i32 i32) -> (i32)` |
| 284 | `lq3y.kaCn` | func | `(i32 i32) -> (i32)` |
| 285 | `lq3y.PNCI` | func | `(f64) -> (i32)` |
| 286 | `lq3y.cnXL` | func | `(i32 i32) -> (i32)` |
| 287 | `lq3y.k8O4` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `UnKu` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `KgEF` | func | 2410 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LBMf` | func | 2706 | `(i32) -> (i32)` |
| `g5Ah` | func | 600 | `(i32 i32 i32) -> (i32)` |
| `qpVO` | func | 1334 | `(i32 i32 i32) -> ()` |
| `SxDJ` | func | 1509 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `fGUu` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `wGCC` | func | 1595 | `(i32 i32 i32 i32) -> (i32)` |
| `ki32` | func | 3066 | `(i32) -> ()` |
| `dgiP` | global | 2 | `` |
| `XIYT` | func | 947 | `(i32 i32) -> (i32)` |
| `HcmT` | func | 3301 | `() -> (i32 i32)` |
| `P5Ko` | func | 3055 | `(i32) -> (i32)` |
| `R6Iz` | func | 2723 | `(i32) -> (i32)` |
| `jBo7` | func | 2745 | `(i32) -> (i32)` |
| `CFs3` | func | 2211 | `(i32 f64 f64 f64) -> (i32)` |
| `hlkl` | func | 1767 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `R4lJ` | func | 3483 | `() -> (i32)` |
| `sApT` | func | 799 | `(i32 i32 i32) -> (i32)` |
| `pDwt` | func | 2435 | `(i32 f64) -> (i32)` |
| `mdw4` | func | 2903 | `(i32 i32) -> ()` |
| `meAN` | func | 1506 | `(i32 i32) -> (i32)` |
| `BFH4` | func | 1749 | `(i32 i32 i32 i32 i32) -> ()` |
| `C50F` | func | 2024 | `(i32 i32 f64 f64 f64) -> ()` |
| `memory` | memory | 0 | `` |
| `sqc1` | func | 2505 | `(i32 i32) -> ()` |
| `BJ5s` | func | 3335 | `(i32 i32 i32) -> ()` |
| `Per7` | func | 3469 | `() -> (i32)` |
| `v0Mx` | func | 3467 | `() -> (i32)` |
| `g7Zc` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `Id3K` | func | 3457 | `(i32) -> ()` |
| `trmO` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `fkni` | func | 1388 | `(i32) -> ()` |
| `Ckss` | func | 2475 | `(i32 i32) -> ()` |
| `QXwK` | func | 2031 | `(i32 i32) -> ()` |
| `dy7t` | func | 3246 | `(i32 i32 i32 i32) -> (i32)` |
| `NCRJ` | func | 2736 | `(i32 i32) -> (i32)` |
| `ATc2` | func | 946 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NFTp` | func | 1301 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xaaL` | func | 1622 | `(i32 i32) -> (i32)` |
| `z4Ge` | func | 1648 | `(i32 i32 i32) -> (i32)` |
| `GOmd` | func | 3240 | `(i32 i32) -> (i32)` |
| `JsJN` | func | 2832 | `() -> (i32)` |
| `Uv09` | func | 3302 | `() -> (i32 i32)` |
| `uAUu` | func | 739 | `(f64) -> (f64)` |
| `Ri9D` | func | 1976 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `i1bM` | func | 705 | `(i32 i32) -> (i32)` |
| `fr0J` | func | 2232 | `(i32 i32) -> (i32)` |
| `uve8` | func | 3411 | `(i32) -> ()` |
| `CRmN` | func | 3325 | `(i32 i32 i32 i32) -> ()` |
| `YNVh` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `aTfc` | func | 1634 | `(i32 i32) -> (i32)` |
| `adAw` | func | 1879 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PJpC` | func | 1633 | `(i32 i32) -> (i32)` |
| `cLRF` | func | 1797 | `(i32) -> ()` |
| `aixl` | func | 3290 | `(i32) -> (i32 i32)` |
| `ATq2` | func | 1956 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Hgs4` | func | 1637 | `(i32 f64) -> (f64)` |
| `F5Gx` | func | 2106 | `(i32) -> (i32)` |
| `WnHX` | func | 2634 | `(i32 i32 f64) -> ()` |
| `q37V` | func | 2056 | `(i32) -> ()` |
| `fKj0` | func | 2725 | `(i32) -> (i32)` |
| `KiYN` | func | 2126 | `(i32) -> (i32)` |
| `k9rI` | func | 2687 | `(i32) -> (i32)` |
| `PnOQ` | func | 2747 | `(i32 i32) -> ()` |
| `iL7x` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CZAR` | func | 1885 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kj6W` | func | 2653 | `(i32) -> (i32)` |
| `PjH4` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `BJzx` | func | 2724 | `(i32 i32) -> ()` |
| `YhNa` | func | 3272 | `(i32 i32 i32) -> (i32 i32)` |
| `rcdD` | func | 2555 | `(i32 i32) -> (i32)` |
| `WW7Z` | func | 2713 | `(i32) -> (i32)` |
| `qP1h` | func | 3400 | `(i32) -> ()` |
| `Z82y` | func | 2744 | `(i32) -> (i32)` |
| `NB9y` | func | 2710 | `(i32) -> (i32)` |
| `fD9e` | func | 1691 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lffk` | func | 3290 | `(i32) -> (i32 i32)` |
| `uHZl` | func | 2633 | `(i32) -> (i32)` |
| `vwUT` | func | 1603 | `(i32 i32) -> (i32)` |
| `Pfx8` | func | 3252 | `(i32 i32) -> ()` |
| `tAgl` | func | 1900 | `(i32 i32) -> (i32)` |
| `y3by` | func | 2558 | `(i32 i32) -> (i32)` |
| `l5qp` | func | 3392 | `(i32 i32 i32) -> ()` |
| `dA69` | func | 3045 | `(i32) -> (i32)` |
| `jbnf` | func | 1591 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sPez` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ijuy` | func | 3362 | `() -> (i32)` |
| `ogeU` | func | 2721 | `(i32 i32 i32) -> (i32)` |
| `XYV9` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `jLlP` | func | 3288 | `(i32) -> (i32 i32)` |
| `hWx3` | func | 1376 | `(i32) -> (i32)` |
| `dJMG` | func | 2915 | `(i32 i32) -> ()` |
| `LCdh` | func | 2258 | `(i32 i32 f64) -> ()` |
| `T3yX` | func | 3111 | `(i32) -> (f64)` |
| `n83H` | func | 2050 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `pDZ7` | func | 1482 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `d0Yg` | func | 2735 | `(i32 i32) -> (i32)` |
| `MDHQ` | func | 2746 | `(i32) -> (i32)` |
| `HDDu` | func | 742 | `(i32) -> (i32)` |
| `QelW` | func | 1549 | `() -> (i32)` |
| `KBz5` | func | 2043 | `(i32 i32) -> (i32)` |
| `Qlg9` | func | 1969 | `() -> (i32)` |
| `sasA` | func | 2720 | `(i32) -> ()` |
| `t9iW` | global | 1 | `` |
| `pawU` | func | 1837 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `C1RQ` | func | 1546 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `uGno` | func | 2704 | `(i32) -> (f64)` |
| `FHYY` | func | 2699 | `() -> (i32)` |
| `FxPr` | func | 2722 | `(i32) -> (i32)` |
| `C6Pp` | func | 3303 | `() -> (i32 i32)` |
| `ZEy2` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Zd98` | func | 2551 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k4eS` | func | 2708 | `(i32) -> (i32)` |
| `PZEu` | func | 2831 | `(i32 i32) -> ()` |
| `gzlG` | func | 2557 | `(i32 i32) -> (i32)` |
| `Hucw` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `oDnH` | func | 3456 | `(i32) -> (i32)` |
| `pIRh` | func | 2719 | `(i32 i32) -> ()` |
| `oTwV` | func | 3409 | `(i32) -> ()` |
| `cJtr` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `iC7J` | func | 2793 | `(i32) -> ()` |
| `Iwjm` | func | 3289 | `(i32) -> (i32 i32)` |
| `Ycvc` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `hYEG` | func | 1435 | `(i32 i32 i32) -> (i32)` |
| `UBKr` | func | 903 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P1pk` | func | 2386 | `(i32 i32) -> (i32)` |
| `pQjh` | func | 1368 | `(i32) -> (i32)` |
| `NAae` | func | 1511 | `(i32) -> (i32)` |
| `Nc0Y` | func | 1719 | `(i32 f64 f64 f64) -> (i32)` |
| `ryfh` | func | 921 | `(i32 i32) -> (i32)` |
| `JjDR` | func | 3283 | `(i32 i32) -> (i32 i32)` |
| `Qtwv` | func | 2195 | `(i32 f64) -> (i32)` |
| `GQDz` | func | 3031 | `(i32) -> (i32)` |
| `I4M9` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `hXTR` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `km7V` | func | 2341 | `(i32 f64) -> (i32)` |
| `FwMd` | func | 2712 | `(i32) -> (i32)` |
| `O8s1` | func | 3401 | `() -> ()` |
| `QM2E` | func | 3451 | `() -> (f64)` |
| `KXa4` | func | 1970 | `(i32 f64) -> (f64)` |
| `Bqvd` | func | 3336 | `(i32 i32) -> ()` |
| `RrA9` | func | 3271 | `(i32 i32 i32) -> (i32 i32)` |
| `tDa6` | func | 3220 | `() -> ()` |
| `wEK8` | func | 2472 | `(i32 i32 i32 i32 i32) -> ()` |
| `IUeN` | func | 2588 | `(i32 i32) -> (i32)` |
| `udBh` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `bkmF` | func | 2707 | `(i32) -> (i32)` |
| `YZfG` | func | 1483 | `(i32 f64 f64) -> (i32)` |
| `bgL9` | func | 1186 | `(i32 i32) -> (i32)` |
| `l0Bd` | func | 2316 | `(i32) -> (i32)` |
| `gxLs` | func | 3092 | `(i32) -> (i32)` |
| `UYhh` | func | 2167 | `(i32 i32) -> ()` |
| `FwQn` | func | 2556 | `(i32 i32) -> (i32)` |
| `b4Nt` | func | 2686 | `(i32 i32) -> ()` |
| `mL5y` | func | 2705 | `(i32) -> (i32)` |
| `nE8l` | func | 1393 | `(i32 i32) -> (i32)` |
| `TciN` | func | 2917 | `(i32 i32 i32) -> (i32)` |
| `BgPM` | func | 1703 | `(i32 i32) -> (i32)` |
| `Lm61` | func | 2604 | `(i32 i32) -> ()` |
| `mgVu` | func | 2734 | `(i32) -> (i32)` |
| `oUsS` | func | 2778 | `(i32 i32) -> ()` |
| `o2GR` | func | 2709 | `(i32) -> (i32)` |
| `JxNY` | func | 3287 | `(i32) -> (i32 i32)` |
| `LPx5` | func | 988 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P5F6` | func | 1997 | `(i32 i32 i32 i32) -> (i32)` |
| `cZWX` | func | 445 | `(i32 f64 i32) -> (i32)` |
| `nt1e` | func | 3291 | `(i32) -> (i32 i32)` |
| `uaqx` | func | 2611 | `(i32) -> (f64)` |
| `JxJa` | func | 3025 | `(i32) -> (i32)` |
| `eyLV` | func | 2812 | `(i32) -> ()` |
| `Vd9S` | func | 1715 | `(i32 i32) -> ()` |
| `J6gk` | func | 2711 | `(i32) -> (i32)` |
| `I8aH` | func | 617 | `(i32 i32) -> (i32)` |
| `xMrH` | func | 3482 | `() -> (i32)` |
| `lsmv` | func | 1420 | `(i32 i32) -> (i32)` |
| `q5Ki` | func | 750 | `(i32 i32) -> (i32)` |
| `nLik` | func | 2353 | `(i32 i32) -> (i32)` |
| `jUSO` | func | 1302 | `(i32 i32 i32 i32) -> (i32)` |
| `Y5ag` | func | 1187 | `(i32 i32) -> ()` |
| `UZBh` | func | 1575 | `(i32 i32 i32 i32) -> ()` |
| `B9qc` | func | 2231 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 799 · max 799
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2184784, `i32` = i32.const 2185484

## Functions

- 3,205 bodies · 4,504,273 code bytes · avg 1.4 KB
- instruction scan: 3,205 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 173 |
| <= 64 bytes | 111 |
| <= 128 bytes | 269 |
| <= 256 bytes | 410 |
| <= 512 bytes | 764 |
| <= 1024 bytes | 651 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 200 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,715 | 90,378 | local.get×26611, i32.const×9972, i32.load×5690, local.set×4950, local.tee×4666 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 109,980 | 53,110 | local.get×14921, i32.const×6285, i32.add×3100, local.set×2980, i32.load×2959 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,078 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,553 | 9,762 | local.get×2803, i32.const×1194, local.set×567, i32.add×527, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,716 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 214 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 235 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 787 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1755 | `(i32 i32) -> (i32)` | 180 | 64,157 | 22,842 | local.get×7900, i32.const×2726, i64.store×2607, i64.load×1550, i64.const×1277 |
| 2206 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2656 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3148 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3149 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3172 | `(i32 i32) -> ()` | 157 | 35,193 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 600,849 |
| `i32.const` | 252,309 |
| `local.tee` | 109,196 |
| `local.set` | 105,897 |
| `i32.load` | 103,190 |
| `i32.add` | 96,651 |
| `end` | 88,438 |
| `br_if` | 72,708 |
| `i32.store` | 51,085 |
| `block` | 41,565 |
| `i64.store` | 36,620 |
| `i64.const` | 36,090 |
| `if` | 33,824 |
| `call` | 32,789 |
| `i64.load` | 26,891 |
| `i32.sub` | 26,591 |
| `br` | 25,983 |
| `i32.eqz` | 22,226 |
| `i32.and` | 19,005 |
| `select` | 18,958 |
| `i32.shl` | 18,278 |
| `i32.load8_u` | 18,003 |
| `i32.ne` | 17,987 |
| `i32.eq` | 15,983 |
| `i32.store8` | 14,090 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,205/3,205 (degraded: 0)
