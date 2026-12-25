# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `bh5xp.f7492d1c` · analyzed 2026-12-26T06:01:44+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.15d2d111ef4aeb951320.wasm
> 5,581,685 bytes (5.3 MB) · sha256 `9163bf7230ad525c…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,580,891 → 5,581,685 bytes (+794)
- data bytes 1,004,680 → 1,005,474
- name-section module id `053095ae48b701f1.11546` → `fdbe5b60ad671623.11546` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,228 / 288 |
| Exports / imports | 183 / 289 |
| Code bytes (function bodies) | 4,521,613 (4.3 MB) |
| Total local variables | 34,463 |
| Instructions (scanable bodies) | 2,116,088 |
| Data segments / bytes | 4,586 / 1,005,474 |
| Element segments / entries | 1 / 807 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fdbe5b60ad671623.11546` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,627 | 189 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,291 | 3228 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,621 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,527,553 | 3228 |
| 11 | data | 1,042,550 | 4586 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `SN01.cABs` | memory | `[128..14648]` |
| 0 | `SN01.CJMr` | func | `(i32) -> (f64)` |
| 1 | `SN01.P924` | func | `(i32) -> (i32)` |
| 2 | `SN01.qQgD` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `SN01.eQpm` | func | `(i32) -> (i32)` |
| 4 | `SN01.i2QL` | func | `(i32) -> ()` |
| 5 | `SN01.oQ0x` | func | `(i32 i32) -> ()` |
| 6 | `SN01.ciJP` | func | `(i32 i32) -> ()` |
| 7 | `SN01.qqzY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `SN01.LvPL` | func | `(i32 i32) -> (i32)` |
| 9 | `SN01.Y2oK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `SN01.Srcm` | func | `(i32 i32) -> (i32)` |
| 11 | `SN01.uluR` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `SN01.je04` | func | `(i32) -> (i32)` |
| 13 | `SN01.PKTF` | func | `(i32 i32) -> (i32)` |
| 14 | `SN01.N4kw` | func | `(i32 i32) -> (i32)` |
| 15 | `SN01.vfpR` | func | `(i32 i32) -> ()` |
| 16 | `SN01.EIxp` | func | `(i32) -> (i32)` |
| 17 | `SN01.m2IP` | func | `(i32) -> (i32)` |
| 18 | `SN01.daNY` | func | `(i32) -> (i32)` |
| 19 | `SN01.zoe3` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `SN01.jfMs` | func | `(i32) -> ()` |
| 21 | `SN01.RRaf` | func | `(i32 i32) -> ()` |
| 22 | `SN01.dO9u` | func | `(i32 i32) -> ()` |
| 23 | `SN01.rgUI` | func | `(i32 i32) -> (i32)` |
| 24 | `SN01.rqpb` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `SN01.pQOg` | func | `(i32) -> (i32)` |
| 26 | `SN01.U49H` | func | `() -> (f64)` |
| 27 | `SN01.eIyb` | func | `(i32 i32) -> ()` |
| 28 | `SN01.K3xb` | func | `(i32) -> (i32)` |
| 29 | `SN01.W2Hb` | func | `(i32) -> (i32)` |
| 30 | `SN01.qyAx` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `SN01.ECsd` | func | `(i32) -> (i32)` |
| 32 | `SN01.fbeJ` | func | `(i32) -> (i32)` |
| 33 | `SN01.dKVT` | func | `(i32) -> (i32)` |
| 34 | `SN01.ykuA` | func | `(i32 i32) -> (i32)` |
| 35 | `SN01.yr7t` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `SN01.l5hO` | func | `(i32) -> (i32)` |
| 37 | `SN01.xc3Y` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `SN01.jLkP` | func | `(i32) -> (i32)` |
| 39 | `SN01.sALL` | func | `(i32 i32) -> ()` |
| 40 | `SN01.xj9c` | func | `(i32 i32) -> (i32)` |
| 41 | `SN01.d5zr` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `SN01.KAV3` | func | `(i32) -> (i32)` |
| 43 | `SN01.KSQ6` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `SN01.e6Jd` | func | `(i32) -> ()` |
| 45 | `SN01.N12V` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `SN01.A29p` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `SN01.sVAW` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `SN01.Eh9J` | func | `() -> (i32)` |
| 49 | `SN01.okMU` | func | `(i32 i32 i32) -> ()` |
| 50 | `SN01.e0tn` | func | `(i32 i32) -> ()` |
| 51 | `SN01.giYp` | func | `(i32 i32) -> ()` |
| 52 | `SN01.CnVM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `SN01.FAUp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `SN01.fuOi` | func | `(i32 f32 f32) -> ()` |
| 55 | `SN01.ekGr` | func | `(i32 f32 f32) -> ()` |
| 56 | `SN01.T1ci` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `SN01.QPOJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `SN01.e2eS` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `SN01.K52s` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `SN01.dMG7` | func | `(i32 i32 i32) -> ()` |
| 61 | `SN01.IZE7` | func | `(i32 i32 i32) -> ()` |
| 62 | `SN01.eTaW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `SN01.TOL3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `SN01.aWQt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `SN01.p9ab` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `SN01.ptDZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `SN01.iRu8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `SN01.iC8L` | func | `(i32) -> (i32)` |
| 69 | `SN01.j36f` | func | `(i32) -> ()` |
| 70 | `SN01.ITir` | func | `(i32) -> (i32)` |
| 71 | `SN01.e4Ll` | func | `(i32 i32) -> (i32)` |
| 72 | `SN01.KyEn` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `SN01.BkzU` | func | `(i32 i32 i32) -> ()` |
| 74 | `SN01.WM2O` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `SN01.bUI0` | func | `() -> (f64)` |
| 76 | `SN01.LfKy` | func | `() -> (f64)` |
| 77 | `SN01.wqNp` | func | `(i32 i32) -> ()` |
| 78 | `SN01.fYx2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `SN01.kLkt` | func | `(i32 i32 i32) -> ()` |
| 80 | `SN01.YZ6n` | func | `(i32 i32 i32) -> ()` |
| 81 | `SN01.phN6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `SN01.dc9z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `SN01.hiRj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `SN01.HXdh` | func | `(i32 i32) -> ()` |
| 85 | `SN01.ZZpA` | func | `(i32 i32) -> ()` |
| 86 | `SN01.UoOn` | func | `(i32 i32 i32) -> ()` |
| 87 | `SN01.TFVn` | func | `(i32 i32 i32) -> ()` |
| 88 | `SN01.MKny` | func | `(i32) -> (i32)` |
| 89 | `SN01.bOJm` | func | `(i32 i32) -> ()` |
| 90 | `SN01.CNQt` | func | `(i32 i32) -> ()` |
| 91 | `SN01.Hx4d` | func | `(i32 i32 i32) -> ()` |
| 92 | `SN01.sZJk` | func | `(i32 i32 i32) -> ()` |
| 93 | `SN01.ietI` | func | `(i32) -> (i32)` |
| 94 | `SN01.aZdu` | func | `(i32) -> (i32)` |
| 95 | `SN01.DUjr` | func | `(i32 i32) -> (i32)` |
| 96 | `SN01.Imlg` | func | `(i32 i32) -> (i32)` |
| 97 | `SN01.DB0E` | func | `(i32 i32) -> ()` |
| 98 | `SN01.KHxb` | func | `(i32 i32) -> ()` |
| 99 | `SN01.MPXf` | func | `(i32 i32 i32) -> ()` |
| 100 | `SN01.C3NK` | func | `(i32 i32 i32) -> ()` |
| 101 | `SN01.tWyk` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `SN01.wuFS` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `SN01.Yu1v` | func | `(i32 i32 f32) -> ()` |
| 104 | `SN01.TLa6` | func | `(i32 i32 f32) -> ()` |
| 105 | `SN01.oqhT` | func | `(i32 i32 i32) -> ()` |
| 106 | `SN01.kDUR` | func | `(i32 i32 i32) -> ()` |
| 107 | `SN01.ZWOw` | func | `(i32 i32 i32) -> ()` |
| 108 | `SN01.WeJO` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `SN01.cOaf` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `SN01.fOq9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `SN01.kNAQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `SN01.bAXv` | func | `(i32 i32) -> ()` |
| 113 | `SN01.bJw2` | func | `(i32 i32) -> ()` |
| 114 | `SN01.b0Rx` | func | `(i32 i32) -> ()` |
| 115 | `SN01.iPfc` | func | `(i32 i32) -> ()` |
| 116 | `SN01.ziQR` | func | `(i32) -> (i32)` |
| 117 | `SN01.oIN6` | func | `(i32) -> (i32)` |
| 118 | `SN01.FWRq` | func | `(i32) -> (i32)` |
| 119 | `SN01.FVUs` | func | `(i32) -> (i32)` |
| 120 | `SN01.cJMm` | func | `(i32 i32) -> ()` |
| 121 | `SN01.JuQ5` | func | `(i32 i32) -> ()` |
| 122 | `SN01.qh6o` | func | `(i32 i32) -> ()` |
| 123 | `SN01.FXyQ` | func | `(i32 i32) -> ()` |
| 124 | `SN01.B9Qt` | func | `(i32 i32) -> (i32)` |
| 125 | `SN01.RM74` | func | `(i32 i32) -> (i32)` |
| 126 | `SN01.CCMm` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `SN01.iHmT` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `SN01.HjHs` | func | `(i32) -> (i32)` |
| 129 | `SN01.TDw0` | func | `(i32) -> (i32)` |
| 130 | `SN01.tkPl` | func | `(i32 i32) -> ()` |
| 131 | `SN01.bi3i` | func | `(i32 i32) -> ()` |
| 132 | `SN01.fv5Y` | func | `(i32) -> (i32)` |
| 133 | `SN01.EWNU` | func | `(i32 i32) -> ()` |
| 134 | `SN01.xxrQ` | func | `(i32 i32) -> ()` |
| 135 | `SN01.vSun` | func | `(i32 i32 i32) -> ()` |
| 136 | `SN01.IJbB` | func | `(i32 i32 i32) -> ()` |
| 137 | `SN01.f7hr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `SN01.lSxn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `SN01.EZmC` | func | `(i32 i32) -> ()` |
| 140 | `SN01.DEBv` | func | `(i32 i32 i32) -> ()` |
| 141 | `SN01.G0ZH` | func | `(i32 i32 i32) -> ()` |
| 142 | `SN01.nvaI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `SN01.UBc7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `SN01.WQCr` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `SN01.YQj0` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `SN01.TAHO` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `SN01.oUoI` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `SN01.gwyn` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `SN01.xpbI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `SN01.ZjyM` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `SN01.aJM3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `SN01.lYTx` | func | `(i32) -> (i32)` |
| 153 | `SN01.NAqM` | func | `(i32) -> (i32)` |
| 154 | `SN01.AC0W` | func | `(i32) -> (i32)` |
| 155 | `SN01.MYR3` | func | `(i32) -> (i32)` |
| 156 | `SN01.guDS` | func | `() -> (i32)` |
| 157 | `SN01.A60a` | func | `() -> (i32)` |
| 158 | `SN01.VCs7` | func | `() -> (i32)` |
| 159 | `SN01.OtF4` | func | `() -> (i32)` |
| 160 | `SN01.FYmE` | func | `(i32 i32) -> (i32)` |
| 161 | `SN01.rukO` | func | `(i32) -> ()` |
| 162 | `SN01.rX87` | func | `(i32 i32) -> (i32)` |
| 163 | `SN01.WV7u` | func | `(i32) -> (i32)` |
| 164 | `SN01.lHRx` | func | `(i32) -> (i32)` |
| 165 | `SN01.XdTM` | func | `(i32 i32) -> ()` |
| 166 | `SN01.w2gZ` | func | `(i32) -> (i32)` |
| 167 | `SN01.J0L7` | func | `(i32 i32) -> ()` |
| 168 | `SN01.rXmf` | func | `(i32) -> (i32)` |
| 169 | `SN01.PcsD` | func | `(i32) -> (i32)` |
| 170 | `SN01.ZSES` | func | `(i32) -> ()` |
| 171 | `SN01.docQ` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `SN01.TvU9` | func | `(i32) -> (i32)` |
| 173 | `SN01.XJGT` | func | `(i32) -> (i32)` |
| 174 | `SN01.rncL` | func | `(i32 i32) -> (i32)` |
| 175 | `SN01.okgY` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `SN01.pTlk` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `SN01.mjH7` | func | `(i32) -> (i32)` |
| 178 | `SN01.Y15M` | func | `(i32) -> (i32)` |
| 179 | `SN01.FVMj` | func | `(i32) -> (i32)` |
| 180 | `SN01.kJ90` | func | `(i32) -> ()` |
| 181 | `SN01.JedP` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `SN01.o47m` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `SN01.Y1rE` | func | `(i32 i32) -> ()` |
| 184 | `SN01.srHW` | func | `(i32 i32 i32) -> ()` |
| 185 | `SN01.Jm83` | func | `(i32 i32) -> ()` |
| 186 | `SN01.qKnm` | func | `(i32 i32 i32) -> ()` |
| 187 | `SN01.KDuU` | func | `(i32 i32) -> ()` |
| 188 | `SN01.cuNX` | func | `(i32 i32) -> ()` |
| 189 | `SN01.NGOT` | func | `(i32 i32) -> ()` |
| 190 | `SN01.gFm1` | func | `(i32 i32) -> ()` |
| 191 | `SN01.JBi5` | func | `(i32) -> (i32)` |
| 192 | `SN01.kDfs` | func | `(i32 i32) -> (i32)` |
| 193 | `SN01.WtPb` | func | `(i32) -> ()` |
| 194 | `SN01.vHL8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `SN01.Fxf6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `SN01.DICj` | func | `(i32 i32) -> ()` |
| 197 | `SN01.Rmnw` | func | `(i32 i32) -> ()` |
| 198 | `SN01.iDR0` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `SN01.ftEb` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `SN01.cX2H` | func | `(i32 f32) -> ()` |
| 201 | `SN01.ZQZ6` | func | `(i32 f32) -> ()` |
| 202 | `SN01.ukbW` | func | `(i32 i32) -> ()` |
| 203 | `SN01.DxYO` | func | `(i32 i32) -> ()` |
| 204 | `SN01.qQ81` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `SN01.g61I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `SN01.ylZT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `SN01.rTfB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `SN01.asuK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `SN01.Fy6L` | func | `(i32) -> (i32)` |
| 210 | `SN01.hF9C` | func | `(i32) -> (i32)` |
| 211 | `SN01.rWMU` | func | `(i32 i32 i32) -> ()` |
| 212 | `SN01.ChhG` | func | `(i32 i32 i32) -> ()` |
| 213 | `SN01.XRJI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `SN01.K3vw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `SN01.HqOt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `SN01.ECbb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `SN01.ZtEU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `SN01.NBPQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `SN01.YlEB` | func | `(i32) -> (i32)` |
| 220 | `SN01.leoy` | func | `(i32) -> (i32)` |
| 221 | `SN01.LRCQ` | func | `(i32 i32) -> ()` |
| 222 | `SN01.Du6Y` | func | `(i32 i32) -> ()` |
| 223 | `SN01.BBGD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `SN01.uP8U` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `SN01.V56E` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `SN01.K7ys` | func | `(i32) -> (i32)` |
| 227 | `SN01.lvuQ` | func | `(i32) -> (i32)` |
| 228 | `SN01.kWo1` | func | `(i32 i32) -> ()` |
| 229 | `SN01.HqHu` | func | `(i32 i32) -> ()` |
| 230 | `SN01.vW9K` | func | `(i32 i32 i32) -> ()` |
| 231 | `SN01.Va2Z` | func | `(i32 i32 i32) -> ()` |
| 232 | `SN01.ExmW` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `SN01.nkWX` | func | `(i32) -> (i32)` |
| 234 | `SN01.BH2I` | func | `(i32) -> (i32)` |
| 235 | `SN01.Neei` | func | `(i32 i32) -> ()` |
| 236 | `SN01.iO5X` | func | `(i32 i32 i32) -> (i32)` |
| 237 | `SN01.kmZh` | func | `(i32 i32) -> ()` |
| 238 | `SN01.wB1C` | func | `(i32 i32) -> ()` |
| 239 | `SN01.SRGt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 240 | `SN01.c6QZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 241 | `SN01.YiZY` | func | `(i32 i32 i32) -> ()` |
| 242 | `SN01.M9M5` | func | `(i32 i32 i32) -> ()` |
| 243 | `SN01.mV47` | func | `(i32 i32) -> ()` |
| 244 | `SN01.lLXZ` | func | `(i32 i32) -> ()` |
| 245 | `SN01.vLc1` | func | `(i32 i32) -> ()` |
| 246 | `SN01.nlLh` | func | `(i32 i32) -> ()` |
| 247 | `SN01.irs2` | func | `(i32 i32) -> ()` |
| 248 | `SN01.itoh` | func | `(i32 i32) -> ()` |
| 249 | `SN01.B7cv` | func | `(i32 f32 f32) -> ()` |
| 250 | `SN01.v0V1` | func | `(i32 f32 f32) -> ()` |
| 251 | `SN01.I6U9` | func | `(i32 i32 i32 i32) -> ()` |
| 252 | `SN01.JZEh` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `SN01.kZ8b` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `SN01.X0La` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 255 | `SN01.hQ5P` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 256 | `SN01.OkHh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 257 | `SN01.A7zK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 258 | `SN01.ISDn` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `SN01.TgLw` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `SN01.kSIs` | func | `(i32 i32) -> ()` |
| 261 | `SN01.YxTr` | func | `(i32 i32) -> ()` |
| 262 | `SN01.ApIG` | func | `(i32 i32) -> ()` |
| 263 | `SN01.zItp` | func | `(i32 i32) -> ()` |
| 264 | `SN01.exzt` | func | `(i32 i32) -> ()` |
| 265 | `SN01.YIXm` | func | `(i32 i32) -> ()` |
| 266 | `SN01.PtU6` | func | `(i32 i32) -> ()` |
| 267 | `SN01.yYZ0` | func | `(i32 i32) -> ()` |
| 268 | `SN01.zbih` | func | `(i32) -> (i32)` |
| 269 | `SN01.gCTt` | func | `(i32) -> (i32)` |
| 270 | `SN01.eCXU` | func | `(i32) -> (i32)` |
| 271 | `SN01.L0Bw` | func | `(i32) -> (i32)` |
| 272 | `SN01.OI9U` | func | `(i32) -> ()` |
| 273 | `SN01.oobo` | func | `(i32 i32 i32 i32) -> ()` |
| 274 | `SN01.fl2D` | func | `(i32) -> ()` |
| 275 | `SN01.EWVv` | func | `(i32 i32) -> ()` |
| 276 | `SN01.rFUJ` | func | `(i32) -> ()` |
| 277 | `SN01.UNk2` | func | `(i32 i32) -> ()` |
| 278 | `SN01.WMvl` | func | `(i32) -> (i32)` |
| 279 | `SN01.R0ZB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `SN01.gJy8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `SN01.y3O0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `SN01.Asfs` | func | `(i32 i32) -> (i32)` |
| 283 | `SN01.RHoF` | func | `(i32 i32) -> (i32)` |
| 284 | `SN01.MieQ` | func | `(i32 i32) -> (i32)` |
| 285 | `SN01.mOlF` | func | `(f64) -> (i32)` |
| 286 | `SN01.vPs0` | func | `(i32 i32) -> (i32)` |
| 287 | `SN01.bDo3` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `i72f` | func | 1769 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sSAc` | func | 3300 | `(i32 i32) -> (i32 i32)` |
| `yi1Y` | func | 948 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZzX8` | func | 2740 | `(i32 i32) -> ()` |
| `E0F8` | func | 3260 | `(i32 i32) -> (i32)` |
| `GJu6` | func | 2573 | `(i32 i32) -> (i32)` |
| `ndaK` | func | 2736 | `(i32) -> ()` |
| `ti5b` | func | 1907 | `(i32 i32) -> (i32)` |
| `yHSr` | global | 1 | `` |
| `PfCP` | func | 719 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MAck` | func | 1394 | `(i32 i32) -> (i32)` |
| `izLV` | func | 1978 | `() -> (i32)` |
| `jeA9` | func | 3291 | `(i32 i32 i32) -> (i32 i32)` |
| `vKcu` | func | 947 | `(i32 i32) -> (i32)` |
| `r6td` | func | 2703 | `(i32) -> (i32)` |
| `Y7KB` | func | 2521 | `(i32 i32) -> ()` |
| `lVvI` | func | 2331 | `(i32) -> (i32)` |
| `sbtO` | func | 3041 | `(i32) -> (i32)` |
| `hEO1` | func | 2725 | `(i32) -> (i32)` |
| `GVIo` | func | 2715 | `() -> (i32)` |
| `RH4X` | func | 2848 | `(i32 i32) -> ()` |
| `pUPj` | func | 1190 | `(i32 i32) -> ()` |
| `F3Gh` | func | 1484 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `aEvP` | func | 1768 | `(i32 i32 i32 i32) -> (i32)` |
| `HHnO` | func | 922 | `(i32 i32) -> (i32)` |
| `VcKC` | func | 3310 | `(i32) -> (i32 i32)` |
| `hUDl` | func | 2849 | `() -> (i32)` |
| `FkXe` | func | 2066 | `(i32) -> ()` |
| `FME4` | func | 2751 | `(i32 i32) -> (i32)` |
| `ATiR` | func | 2368 | `(i32 i32) -> (i32)` |
| `v6WP` | func | 3323 | `() -> (i32 i32)` |
| `FWMr` | func | 2919 | `(i32 i32) -> ()` |
| `lHtH` | func | 2728 | `(i32) -> (i32)` |
| `PPsd` | func | 1717 | `(i32 i32) -> ()` |
| `Xw0I` | func | 1751 | `(i32 i32 i32 i32 i32) -> ()` |
| `dDjA` | func | 2401 | `(i32 i32) -> (i32)` |
| `wLvk` | func | 744 | `(i32) -> (i32)` |
| `SfiQ` | func | 1800 | `(i32) -> ()` |
| `zvMg` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `k5VT` | func | 2933 | `(i32 i32 i32) -> (i32)` |
| `ZHFE` | func | 1369 | `(i32) -> (i32)` |
| `NQzc` | func | 3425 | `() -> ()` |
| `SUbr` | func | 3129 | `(i32) -> (f64)` |
| `jFoC` | func | 3239 | `() -> ()` |
| `Z1Cn` | func | 2669 | `(i32) -> (i32)` |
| `MYb1` | func | 2627 | `(i32) -> (f64)` |
| `rhf9` | func | 1189 | `(i32 i32) -> (i32)` |
| `Oc9q` | func | 2451 | `(i32 f64) -> (i32)` |
| `i5MR` | func | 3322 | `() -> (i32 i32)` |
| `qiPj` | func | 601 | `(i32 i32 i32) -> (i32)` |
| `SYrp` | func | 444 | `(i32 f64 i32) -> (i32)` |
| `WvP3` | func | 2727 | `(i32) -> (i32)` |
| `D5QN` | func | 3324 | `() -> (i32 i32)` |
| `J2Oj` | func | 3062 | `(i32) -> (i32)` |
| `rNs3` | func | 3433 | `(i32) -> ()` |
| `RTNt` | func | 1985 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `kAnV` | func | 2619 | `(i32 i32 i32 i32) -> (i32)` |
| `LZTP` | func | 1421 | `(i32 i32) -> (i32)` |
| `FaI2` | func | 1595 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dyVj` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `m39K` | func | 3301 | `(i32 i32) -> (i32 i32)` |
| `GdLz` | func | 2273 | `(i32 i32 f64) -> ()` |
| `K8lA` | func | 3493 | `() -> (i32)` |
| `Nb9W` | func | 1841 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZmNt` | func | 965 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `fTmk` | func | 2738 | `(i32) -> (i32)` |
| `hATY` | func | 2750 | `(i32) -> (i32)` |
| `trEH` | func | 1389 | `(i32) -> ()` |
| `RPHc` | func | 2794 | `(i32 i32) -> ()` |
| `nSqM` | func | 1436 | `(i32 i32 i32) -> (i32)` |
| `WwzJ` | func | 3481 | `(i32) -> ()` |
| `ulT7` | func | 2737 | `(i32 i32 i32) -> (i32)` |
| `xCzR` | func | 3266 | `(i32 i32 i32 i32) -> (i32)` |
| `JZ0z` | func | 3475 | `() -> (f64)` |
| `Vsi9` | func | 1626 | `(i32 i32) -> (i32)` |
| `TAlo` | func | 1721 | `(i32 f64 f64 f64) -> (i32)` |
| `ayrp` | func | 3480 | `(i32) -> (i32)` |
| `Uj7X` | func | 1336 | `(i32 i32 i32) -> ()` |
| `AhCQ` | func | 2060 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `dwV1` | func | 3303 | `(i32 i32) -> (i32 i32)` |
| `Ib2V` | func | 2604 | `(i32 i32) -> (i32)` |
| `Ixnl` | func | 618 | `(i32 i32) -> (i32)` |
| `CRdQ` | func | 3348 | `(i32 i32 i32 i32) -> ()` |
| `C9wv` | func | 3424 | `(i32) -> ()` |
| `oyuU` | func | 2702 | `(i32 i32) -> ()` |
| `mdbs` | func | 1639 | `(i32 i32) -> (i32)` |
| `rXWV` | func | 1578 | `(i32 i32 i32 i32) -> ()` |
| `w4wn` | func | 2357 | `(i32 f64) -> (i32)` |
| `DZRF` | func | 3272 | `(i32 i32) -> ()` |
| `AtvG` | func | 1979 | `(i32 f64) -> (f64)` |
| `U0HK` | func | 2760 | `(i32) -> (i32)` |
| `RyC5` | func | 1652 | `(i32 i32 i32) -> (i32)` |
| `b8gN` | func | 2761 | `(i32) -> (i32)` |
| `YkJZ` | func | 3310 | `(i32) -> (i32 i32)` |
| `YjU9` | func | 3505 | `() -> (i32)` |
| `uZq0` | func | 3297 | `(i32 i32) -> (i32 i32)` |
| `OeDA` | func | 2247 | `(i32 i32) -> (i32)` |
| `vhpY` | func | 1515 | `(i32) -> (i32)` |
| `EQgF` | func | 3359 | `(i32 i32) -> ()` |
| `y7Dc` | func | 3302 | `(i32 i32) -> (i32 i32)` |
| `JMHj` | func | 2729 | `(i32) -> (i32)` |
| `t4n9` | func | 2931 | `(i32 i32) -> ()` |
| `LG5n` | func | 2574 | `(i32 i32) -> (i32)` |
| `rPSP` | func | 3048 | `(i32) -> (i32)` |
| `N9Zu` | func | 2721 | `(i32) -> (i32)` |
| `VtR9` | func | 2039 | `(i32 i32) -> ()` |
| `oyE2` | func | 2208 | `(i32 f64) -> (i32)` |
| `ua5s` | global | 2 | `` |
| `lvsM` | func | 3311 | `(i32) -> (i32 i32)` |
| `wHtp` | func | 2426 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fJQm` | func | 2735 | `(i32 i32) -> ()` |
| `AFAH` | func | 2567 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `EfsX` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `j6u3` | func | 3415 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `iA69` | func | 2180 | `(i32 i32) -> ()` |
| `vOSN` | func | 2726 | `(i32) -> (i32)` |
| `qie8` | func | 1676 | `(i32 i32 i32 i32) -> (i32)` |
| `POch` | func | 1608 | `(i32 i32) -> (i32)` |
| `NNTf` | func | 2488 | `(i32 i32 i32 i32 i32) -> ()` |
| `vnho` | func | 2763 | `(i32 i32) -> ()` |
| `d27v` | func | 1693 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TRmT` | func | 2810 | `(i32) -> ()` |
| `apCA` | func | 3299 | `(i32 i32) -> (i32 i32)` |
| `Fdfw` | func | 2741 | `(i32) -> (i32)` |
| `UPXt` | func | 1638 | `(i32 i32) -> (i32)` |
| `avou` | func | 803 | `(i32 i32 i32) -> (i32)` |
| `tg9i` | func | 1642 | `(i32 f64) -> (f64)` |
| `rH9B` | func | 2752 | `(i32 i32) -> (i32)` |
| `wZTv` | func | 3307 | `(i32) -> (i32 i32)` |
| `uVRB` | func | 1356 | `(i32 i32 i32) -> (i32)` |
| `B5fP` | func | 2118 | `(i32) -> (i32)` |
| `lVDb` | func | 3308 | `(i32) -> (i32 i32)` |
| `Oxlx` | func | 2829 | `(i32) -> ()` |
| `srjw` | func | 2571 | `(i32 i32) -> (i32)` |
| `Un3K` | func | 3358 | `(i32 i32 i32) -> ()` |
| `EasO` | func | 3298 | `(i32 i32) -> (i32 i32)` |
| `GlZw` | func | 2051 | `(i32 i32) -> (i32)` |
| `ZIFj` | func | 2649 | `(i32) -> (i32)` |
| `CaQS` | func | 2723 | `(i32) -> (i32)` |
| `LXJG` | func | 3109 | `(i32) -> (i32)` |
| `Kf6i` | func | 1510 | `(i32 i32) -> (i32)` |
| `lC1L` | func | 990 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zqhn` | func | 2572 | `(i32 i32) -> (i32)` |
| `Nj71` | func | 754 | `(i32 i32) -> (i32)` |
| `miOL` | func | 2491 | `(i32 i32) -> ()` |
| `sv22` | func | 2225 | `(i32 f64 f64 f64) -> (i32)` |
| `AuTy` | func | 3435 | `(i32) -> ()` |
| `rKfR` | func | 3292 | `(i32 i32 i32) -> (i32 i32)` |
| `WlqT` | func | 3385 | `() -> (i32)` |
| `mGIA` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `jb4i` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tphu` | func | 2140 | `(i32) -> (i32)` |
| `bBl9` | func | 1377 | `(i32) -> (i32)` |
| `xrWz` | func | 707 | `(i32 i32) -> (i32)` |
| `rVXW` | func | 2141 | `(i32 i32 i32 i32) -> ()` |
| `fxNE` | func | 3506 | `() -> (i32)` |
| `TwEk` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `QDiI` | func | 1554 | `() -> (i32)` |
| `XWem` | func | 2620 | `(i32 i32) -> ()` |
| `M0RI` | func | 3309 | `(i32) -> (i32 i32)` |
| `Yrmv` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `wZTS` | func | 2739 | `(i32) -> (i32)` |
| `sOHu` | func | 2722 | `(i32) -> (i32)` |
| `GVGy` | func | 3083 | `(i32) -> ()` |
| `b2PF` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `T4LL` | func | 2762 | `(i32) -> (i32)` |
| `smOq` | func | 2650 | `(i32 i32 f64) -> ()` |
| `ozRq` | func | 3072 | `(i32) -> (i32)` |
| `W4dN` | func | 1485 | `(i32 f64 f64) -> (i32)` |
| `BUrC` | func | 3491 | `() -> (i32)` |
| `wZOW` | func | 2724 | `(i32) -> (i32)` |
| `vPzB` | func | 2246 | `(i32 i32) -> ()` |
| `zmtp` | func | 2720 | `(i32) -> (f64)` |
| `psmZ` | func | 741 | `(f64) -> (f64)` |
| `AhVF` | func | 1965 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `AMTQ` | func | 3312 | `(i32) -> (i32 i32)` |
| `mh9P` | func | 1551 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `DYJN` | func | 1599 | `(i32 i32 i32 i32) -> (i32)` |
| `t6Rd` | func | 1705 | `(i32 i32) -> (i32)` |
| `Qpr8` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Spqi` | func | 1491 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `avqp` | func | 2032 | `(i32 i32 f64 f64 f64) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 808 · max 808
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245560, `i32` = i32.const 2246260

## Functions

- 3,228 bodies · 4,521,613 code bytes · avg 1.4 KB
- instruction scan: 3,228 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 173 |
| <= 64 bytes | 114 |
| <= 128 bytes | 271 |
| <= 256 bytes | 412 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 651 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,673 | 90,807 | local.get×26731, i32.const×10000, i32.load×5713, local.set×4976, local.tee×4690 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 141 | 110,042 | 53,131 | local.get×14927, i32.const×6287, i32.add×3102, local.set×2983, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,715 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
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
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,338 | 9,100 | local.get×2550, i32.const×1158, local.set×438, local.tee×396, i32.load×387 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,276 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,716 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,834 | 19,255 | local.get×6823, i32.load×1884, i32.const×1431, end×1223, i32.add×1095 |
| 235 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1763 | `(i32 i32) -> (i32)` | 180 | 64,236 | 22,856 | local.get×7912, i32.const×2721, i64.store×2612, i64.load×1554, i64.const×1278 |
| 2222 | `(i32 i32) -> ()` | 112 | 41,879 | 18,557 | local.get×5412, i32.const×1773, local.set×960, local.tee×787, end×712 |
| 2672 | `(i32 i32) -> ()` | 406 | 147,782 | 66,228 | local.get×18976, i32.const×8263, local.set×3927, i32.load×3205, end×2866 |
| 3172 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3173 | `(i32 i32) -> ()` | 81 | 38,666 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3196 | `(i32 i32) -> ()` | 157 | 35,390 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 602,908 |
| `i32.const` | 253,475 |
| `local.tee` | 109,550 |
| `local.set` | 106,317 |
| `i32.load` | 103,477 |
| `i32.add` | 96,962 |
| `end` | 88,825 |
| `br_if` | 73,025 |
| `i32.store` | 51,290 |
| `block` | 41,774 |
| `i64.store` | 36,726 |
| `i64.const` | 36,163 |
| `if` | 33,954 |
| `call` | 32,907 |
| `i64.load` | 26,954 |
| `i32.sub` | 26,699 |
| `br` | 26,138 |
| `i32.eqz` | 22,337 |
| `i32.and` | 19,112 |
| `select` | 19,025 |
| `i32.shl` | 18,320 |
| `i32.load8_u` | 18,104 |
| `i32.ne` | 18,072 |
| `i32.eq` | 16,050 |
| `i32.store8` | 14,150 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,228/3,228 (degraded: 0)
