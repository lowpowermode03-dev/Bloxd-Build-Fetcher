# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `sc9uua.5741bbec` · analyzed 2026-12-30T21:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.64d882a5c995dee72d95.wasm
> 5,609,609 bytes (5.3 MB) · sha256 `911ba81bb545b377…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,608,811 → 5,609,609 bytes (+798)
- data bytes 1,004,774 → 1,005,572
- name-section module id `51919dcaa1f62301.11602` → `60982d4770ed5d74.11602` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/184 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,244 / 291 |
| Exports / imports | 184 / 292 |
| Code bytes (function bodies) | 4,549,084 (4.3 MB) |
| Total local variables | 34,635 |
| Instructions (scanable bodies) | 2,128,513 |
| Data segments / bytes | 4,620 / 1,005,572 |
| Element segments / entries | 1 / 813 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `60982d4770ed5d74.11602` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,306 | 3244 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,473 | 184 |
| 9 | element | 1,633 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,555,051 | 3244 |
| 11 | data | 1,042,920 | 4620 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `jHtb.y3ce` | memory | `[128..14648]` |
| 0 | `jHtb.kyAY` | func | `(i32) -> (f64)` |
| 1 | `jHtb.Vq1h` | func | `(i32 i32) -> (i32)` |
| 2 | `jHtb.Ll38` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `jHtb.KYC3` | func | `(i32) -> ()` |
| 4 | `jHtb.F107` | func | `(i32) -> (i32)` |
| 5 | `jHtb.ZHgT` | func | `(i32 i32 i32) -> ()` |
| 6 | `jHtb.V6lO` | func | `(i32) -> (i32)` |
| 7 | `jHtb.WQH6` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `jHtb.AUwB` | func | `(i32) -> (i32)` |
| 9 | `jHtb.U4Bm` | func | `(i32 i32) -> ()` |
| 10 | `jHtb.ohOK` | func | `(i32 i32) -> ()` |
| 11 | `jHtb.CiAg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `jHtb.Oufn` | func | `(i32 i32) -> (i32)` |
| 13 | `jHtb.peUF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `jHtb.MczU` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `jHtb.AlmO` | func | `(i32) -> (i32)` |
| 16 | `jHtb.PPfK` | func | `(i32 i32) -> (i32)` |
| 17 | `jHtb.PKZg` | func | `(i32 i32) -> (i32)` |
| 18 | `jHtb.MFNE` | func | `(i32 i32) -> ()` |
| 19 | `jHtb.X5l4` | func | `(i32) -> (i32)` |
| 20 | `jHtb.qbKV` | func | `(i32) -> (i32)` |
| 21 | `jHtb.wJhN` | func | `(i32) -> (i32)` |
| 22 | `jHtb.gFxC` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `jHtb.wON0` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `jHtb.u6Li` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `jHtb.rn4X` | func | `(i32) -> ()` |
| 26 | `jHtb.wvDz` | func | `(i32 i32) -> ()` |
| 27 | `jHtb.qUbM` | func | `(i32 i32) -> ()` |
| 28 | `jHtb.dBts` | func | `(i32 i32) -> (i32)` |
| 29 | `jHtb.OqU5` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `jHtb.KPXD` | func | `(i32) -> (i32)` |
| 31 | `jHtb.VKDi` | func | `() -> (f64)` |
| 32 | `jHtb.RsUl` | func | `(i32 i32) -> ()` |
| 33 | `jHtb.eBIR` | func | `(i32) -> (i32)` |
| 34 | `jHtb.PerA` | func | `(i32) -> (i32)` |
| 35 | `jHtb.Ko6W` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `jHtb.agFL` | func | `(i32) -> (i32)` |
| 37 | `jHtb.cYtZ` | func | `(i32) -> (i32)` |
| 38 | `jHtb.fiVD` | func | `(i32) -> (i32)` |
| 39 | `jHtb.hA0p` | func | `(i32 i32) -> (i32)` |
| 40 | `jHtb.B1Gc` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `jHtb.hXOV` | func | `(i32) -> (i32)` |
| 42 | `jHtb.CkL3` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `jHtb.iIqB` | func | `(i32) -> (i32)` |
| 44 | `jHtb.ETTQ` | func | `(i32 i32) -> ()` |
| 45 | `jHtb.jItx` | func | `(i32 i32) -> (i32)` |
| 46 | `jHtb.t9de` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `jHtb.Xqas` | func | `(i32) -> (i32)` |
| 48 | `jHtb.m5rG` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `jHtb.AVGo` | func | `(i32) -> ()` |
| 50 | `jHtb.jE9Q` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `jHtb.JQ0s` | func | `() -> (i32)` |
| 52 | `jHtb.Ma7Y` | func | `(i32 i32 i32) -> ()` |
| 53 | `jHtb.UsXa` | func | `(i32 i32) -> ()` |
| 54 | `jHtb.z9VZ` | func | `(i32 i32) -> ()` |
| 55 | `jHtb.EW0b` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `jHtb.U11Z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `jHtb.CbSt` | func | `(i32 f32 f32) -> ()` |
| 58 | `jHtb.tHeI` | func | `(i32 f32 f32) -> ()` |
| 59 | `jHtb.UUWM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `jHtb.FvMR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `jHtb.qbfd` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `jHtb.j2Ic` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `jHtb.sEpw` | func | `(i32 i32 i32) -> ()` |
| 64 | `jHtb.cMiA` | func | `(i32 i32 i32) -> ()` |
| 65 | `jHtb.Res4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `jHtb.kKPh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `jHtb.sSEb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `jHtb.da3r` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `jHtb.fVnf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `jHtb.zSPP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `jHtb.jO91` | func | `(i32) -> (i32)` |
| 72 | `jHtb.mCtx` | func | `(i32) -> ()` |
| 73 | `jHtb.WO9E` | func | `(i32) -> (i32)` |
| 74 | `jHtb.KC5M` | func | `(i32 i32) -> (i32)` |
| 75 | `jHtb.fYKh` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `jHtb.Vr7C` | func | `(i32 i32 i32) -> ()` |
| 77 | `jHtb.do23` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `jHtb.AuBx` | func | `() -> (f64)` |
| 79 | `jHtb.Iu32` | func | `() -> (f64)` |
| 80 | `jHtb.wOlv` | func | `(i32 i32) -> ()` |
| 81 | `jHtb.X8hZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `jHtb.x8d0` | func | `(i32 i32 i32) -> ()` |
| 83 | `jHtb.IzBy` | func | `(i32 i32 i32) -> ()` |
| 84 | `jHtb.z30w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `jHtb.SjvB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `jHtb.Mszr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `jHtb.hjXG` | func | `(i32 i32) -> ()` |
| 88 | `jHtb.ZOIs` | func | `(i32 i32) -> ()` |
| 89 | `jHtb.Xpe6` | func | `(i32 i32 i32) -> ()` |
| 90 | `jHtb.ZvDA` | func | `(i32 i32 i32) -> ()` |
| 91 | `jHtb.bG1I` | func | `(i32) -> (i32)` |
| 92 | `jHtb.sMJU` | func | `(i32 i32) -> ()` |
| 93 | `jHtb.Mgl5` | func | `(i32 i32) -> ()` |
| 94 | `jHtb.EwL7` | func | `(i32 i32 i32) -> ()` |
| 95 | `jHtb.m3qY` | func | `(i32 i32 i32) -> ()` |
| 96 | `jHtb.CMIj` | func | `(i32) -> (i32)` |
| 97 | `jHtb.D8cg` | func | `(i32) -> (i32)` |
| 98 | `jHtb.Y1VW` | func | `(i32 i32) -> (i32)` |
| 99 | `jHtb.p38B` | func | `(i32 i32) -> (i32)` |
| 100 | `jHtb.xvcG` | func | `(i32 i32) -> ()` |
| 101 | `jHtb.LKYd` | func | `(i32 i32) -> ()` |
| 102 | `jHtb.NDog` | func | `(i32 i32 i32) -> ()` |
| 103 | `jHtb.OAme` | func | `(i32 i32 i32) -> ()` |
| 104 | `jHtb.Mgna` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `jHtb.XKD1` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `jHtb.Inr7` | func | `(i32 i32 f32) -> ()` |
| 107 | `jHtb.fhvF` | func | `(i32 i32 f32) -> ()` |
| 108 | `jHtb.QLPm` | func | `(i32 i32 i32) -> ()` |
| 109 | `jHtb.Dr84` | func | `(i32 i32 i32) -> ()` |
| 110 | `jHtb.vBFU` | func | `(i32 i32 i32) -> ()` |
| 111 | `jHtb.HXQF` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `jHtb.RTio` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `jHtb.tTCv` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `jHtb.HtUp` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `jHtb.HIsk` | func | `(i32 i32) -> ()` |
| 116 | `jHtb.mpiw` | func | `(i32 i32) -> ()` |
| 117 | `jHtb.ytzq` | func | `(i32 i32) -> ()` |
| 118 | `jHtb.CH9v` | func | `(i32 i32) -> ()` |
| 119 | `jHtb.ds9c` | func | `(i32) -> (i32)` |
| 120 | `jHtb.ArgF` | func | `(i32) -> (i32)` |
| 121 | `jHtb.QdBI` | func | `(i32) -> (i32)` |
| 122 | `jHtb.iR4l` | func | `(i32) -> (i32)` |
| 123 | `jHtb.hUk7` | func | `(i32 i32) -> ()` |
| 124 | `jHtb.FTFb` | func | `(i32 i32) -> ()` |
| 125 | `jHtb.mgHb` | func | `(i32 i32) -> ()` |
| 126 | `jHtb.wGji` | func | `(i32 i32) -> ()` |
| 127 | `jHtb.LyPs` | func | `(i32 i32) -> (i32)` |
| 128 | `jHtb.tq4V` | func | `(i32 i32) -> (i32)` |
| 129 | `jHtb.rFmZ` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `jHtb.Ae34` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `jHtb.i4JP` | func | `(i32) -> (i32)` |
| 132 | `jHtb.yEGp` | func | `(i32) -> (i32)` |
| 133 | `jHtb.h25u` | func | `(i32 i32) -> ()` |
| 134 | `jHtb.CUGZ` | func | `(i32 i32) -> ()` |
| 135 | `jHtb.QKFf` | func | `(i32) -> (i32)` |
| 136 | `jHtb.AVVy` | func | `(i32 i32) -> ()` |
| 137 | `jHtb.TzdW` | func | `(i32 i32) -> ()` |
| 138 | `jHtb.lbCo` | func | `(i32 i32 i32) -> ()` |
| 139 | `jHtb.x5XL` | func | `(i32 i32 i32) -> ()` |
| 140 | `jHtb.hBl2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `jHtb.RldI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `jHtb.ArKo` | func | `(i32 i32) -> ()` |
| 143 | `jHtb.TKLi` | func | `(i32 i32 i32) -> ()` |
| 144 | `jHtb.pf6Y` | func | `(i32 i32 i32) -> ()` |
| 145 | `jHtb.mApO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `jHtb.BJJy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `jHtb.zo48` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `jHtb.EA2O` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `jHtb.MjHy` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `jHtb.cbXx` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `jHtb.rMfV` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `jHtb.ZusZ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `jHtb.jHUn` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `jHtb.bmXS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `jHtb.RDUg` | func | `(i32) -> (i32)` |
| 156 | `jHtb.zcFQ` | func | `(i32) -> (i32)` |
| 157 | `jHtb.ZZyX` | func | `(i32) -> (i32)` |
| 158 | `jHtb.V9Bm` | func | `(i32) -> (i32)` |
| 159 | `jHtb.UbVE` | func | `() -> (i32)` |
| 160 | `jHtb.nLyS` | func | `() -> (i32)` |
| 161 | `jHtb.KnXA` | func | `() -> (i32)` |
| 162 | `jHtb.TgIn` | func | `() -> (i32)` |
| 163 | `jHtb.jqLC` | func | `(i32 i32) -> (i32)` |
| 164 | `jHtb.w6hh` | func | `(i32) -> ()` |
| 165 | `jHtb.aMbk` | func | `(i32 i32) -> (i32)` |
| 166 | `jHtb.kBbO` | func | `(i32) -> (i32)` |
| 167 | `jHtb.iL3J` | func | `(i32) -> (i32)` |
| 168 | `jHtb.XmyW` | func | `(i32 i32) -> ()` |
| 169 | `jHtb.W0qB` | func | `(i32) -> (i32)` |
| 170 | `jHtb.uo46` | func | `(i32 i32) -> ()` |
| 171 | `jHtb.OwYm` | func | `(i32) -> (i32)` |
| 172 | `jHtb.mSoQ` | func | `(i32) -> (i32)` |
| 173 | `jHtb.qSds` | func | `(i32) -> ()` |
| 174 | `jHtb.aPHJ` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `jHtb.v0Rs` | func | `(i32) -> (i32)` |
| 176 | `jHtb.fSjX` | func | `(i32) -> (i32)` |
| 177 | `jHtb.CRWT` | func | `(i32 i32) -> (i32)` |
| 178 | `jHtb.o5Sj` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `jHtb.EuAK` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `jHtb.q7zP` | func | `(i32) -> (i32)` |
| 181 | `jHtb.CqeV` | func | `(i32) -> (i32)` |
| 182 | `jHtb.rCek` | func | `(i32) -> (i32)` |
| 183 | `jHtb.l3qX` | func | `(i32) -> ()` |
| 184 | `jHtb.XqnJ` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `jHtb.zkbl` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `jHtb.KYWc` | func | `(i32 i32) -> ()` |
| 187 | `jHtb.BXyL` | func | `(i32 i32 i32) -> ()` |
| 188 | `jHtb.HkUF` | func | `(i32 i32) -> ()` |
| 189 | `jHtb.hOz5` | func | `(i32 i32 i32) -> ()` |
| 190 | `jHtb.yf8o` | func | `(i32 i32) -> ()` |
| 191 | `jHtb.Ax5W` | func | `(i32 i32) -> ()` |
| 192 | `jHtb.gGQr` | func | `(i32 i32) -> ()` |
| 193 | `jHtb.gBuQ` | func | `(i32 i32) -> ()` |
| 194 | `jHtb.JHDs` | func | `(i32) -> (i32)` |
| 195 | `jHtb.PlnB` | func | `(i32 i32) -> (i32)` |
| 196 | `jHtb.wLNY` | func | `(i32) -> ()` |
| 197 | `jHtb.DLfw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `jHtb.rhe4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `jHtb.aJSD` | func | `(i32 i32) -> ()` |
| 200 | `jHtb.kt0g` | func | `(i32 i32) -> ()` |
| 201 | `jHtb.Ly28` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `jHtb.cH3l` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `jHtb.U88y` | func | `(i32 f32) -> ()` |
| 204 | `jHtb.Q8ty` | func | `(i32 f32) -> ()` |
| 205 | `jHtb.ODFC` | func | `(i32 i32) -> ()` |
| 206 | `jHtb.E4I2` | func | `(i32 i32) -> ()` |
| 207 | `jHtb.SCqg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `jHtb.kqpz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `jHtb.yR7M` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `jHtb.hFFF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `jHtb.rLZM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `jHtb.ByFE` | func | `(i32) -> (i32)` |
| 213 | `jHtb.pjm8` | func | `(i32) -> (i32)` |
| 214 | `jHtb.F3rG` | func | `(i32 i32 i32) -> ()` |
| 215 | `jHtb.tVEd` | func | `(i32 i32 i32) -> ()` |
| 216 | `jHtb.INqn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `jHtb.hyhQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `jHtb.PSlX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `jHtb.yHFK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `jHtb.WVEV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `jHtb.GJtv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `jHtb.EJxC` | func | `(i32) -> (i32)` |
| 223 | `jHtb.m4zg` | func | `(i32) -> (i32)` |
| 224 | `jHtb.zkTL` | func | `(i32 i32) -> ()` |
| 225 | `jHtb.c7XI` | func | `(i32 i32) -> ()` |
| 226 | `jHtb.aZ0r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `jHtb.UwRk` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `jHtb.hhXO` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `jHtb.A03c` | func | `(i32) -> (i32)` |
| 230 | `jHtb.STTN` | func | `(i32) -> (i32)` |
| 231 | `jHtb.qrs5` | func | `(i32 i32) -> ()` |
| 232 | `jHtb.G6qC` | func | `(i32 i32) -> ()` |
| 233 | `jHtb.mEJC` | func | `(i32 i32 i32) -> ()` |
| 234 | `jHtb.Uuca` | func | `(i32 i32 i32) -> ()` |
| 235 | `jHtb.djPz` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `jHtb.JKVN` | func | `(i32) -> (i32)` |
| 237 | `jHtb.MwsN` | func | `(i32) -> (i32)` |
| 238 | `jHtb.hWlg` | func | `(i32 i32) -> ()` |
| 239 | `jHtb.vjQh` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `jHtb.pzLR` | func | `(i32 i32) -> ()` |
| 241 | `jHtb.v9Mn` | func | `(i32 i32) -> ()` |
| 242 | `jHtb.hLSg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `jHtb.hkjv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `jHtb.IkMC` | func | `(i32 i32 i32) -> ()` |
| 245 | `jHtb.C3aH` | func | `(i32 i32 i32) -> ()` |
| 246 | `jHtb.fNHV` | func | `(i32 i32) -> ()` |
| 247 | `jHtb.HP7S` | func | `(i32 i32) -> ()` |
| 248 | `jHtb.F23C` | func | `(i32 i32) -> ()` |
| 249 | `jHtb.uUXG` | func | `(i32 i32) -> ()` |
| 250 | `jHtb.ijp3` | func | `(i32 i32) -> ()` |
| 251 | `jHtb.g6bb` | func | `(i32 i32) -> ()` |
| 252 | `jHtb.hGnT` | func | `(i32 f32 f32) -> ()` |
| 253 | `jHtb.ulpx` | func | `(i32 f32 f32) -> ()` |
| 254 | `jHtb.TXry` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `jHtb.FhH9` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `jHtb.Hdgg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `jHtb.afd9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `jHtb.v8Qo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `jHtb.KZ5d` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `jHtb.qWym` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `jHtb.Chul` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `jHtb.KM6R` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `jHtb.XX4t` | func | `(i32 i32) -> ()` |
| 264 | `jHtb.sVVO` | func | `(i32 i32) -> ()` |
| 265 | `jHtb.ZDQx` | func | `(i32 i32) -> ()` |
| 266 | `jHtb.r7FC` | func | `(i32 i32) -> ()` |
| 267 | `jHtb.RBNw` | func | `(i32 i32) -> ()` |
| 268 | `jHtb.PpgL` | func | `(i32 i32) -> ()` |
| 269 | `jHtb.tYiJ` | func | `(i32 i32) -> ()` |
| 270 | `jHtb.Ecd4` | func | `(i32 i32) -> ()` |
| 271 | `jHtb.Xywe` | func | `(i32) -> (i32)` |
| 272 | `jHtb.EE7v` | func | `(i32) -> (i32)` |
| 273 | `jHtb.gw8t` | func | `(i32) -> (i32)` |
| 274 | `jHtb.jeC7` | func | `(i32) -> (i32)` |
| 275 | `jHtb.Y9vD` | func | `(i32) -> ()` |
| 276 | `jHtb.LDMq` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `jHtb.zJGb` | func | `(i32) -> ()` |
| 278 | `jHtb.NOzq` | func | `(i32 i32) -> ()` |
| 279 | `jHtb.vorR` | func | `(i32) -> ()` |
| 280 | `jHtb.nCr1` | func | `(i32 i32) -> ()` |
| 281 | `jHtb.OKlh` | func | `(i32) -> (i32)` |
| 282 | `jHtb.MTHc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `jHtb.JnkD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `jHtb.ja0n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `jHtb.rULs` | func | `(i32 i32) -> (i32)` |
| 286 | `jHtb.q9af` | func | `(i32 i32) -> (i32)` |
| 287 | `jHtb.rgOj` | func | `(i32 i32) -> (i32)` |
| 288 | `jHtb.omvx` | func | `(f64) -> (i32)` |
| 289 | `jHtb.Bgi2` | func | `(i32 i32) -> (i32)` |
| 290 | `jHtb.yyJn` | func | `(i32 i32) -> (i32)` |

## Exports

184 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `cLJg` | func | 2753 | `(i32 i32) -> ()` |
| `Cv0T` | func | 2740 | `(i32) -> (i32)` |
| `bhrw` | func | 1386 | `(i32) -> (i32)` |
| `Mh1s` | func | 2259 | `(i32 i32) -> (i32)` |
| `d4MA` | func | 2750 | `(i32 i32 i32) -> (i32)` |
| `M0RJ` | func | 2751 | `(i32) -> (i32)` |
| `Yprs` | func | 2943 | `(i32 i32) -> ()` |
| `f3TI` | func | 2662 | `(i32) -> (i32)` |
| `QrRI` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `nlVz` | func | 2579 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Nq31` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `C7D5` | func | 2749 | `(i32) -> ()` |
| `iSxe` | func | 3442 | `(i32) -> ()` |
| `JK1o` | func | 1705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iEYx` | func | 3376 | `(i32 i32) -> ()` |
| `jmXd` | func | 757 | `(i32 i32) -> (i32)` |
| `xwkt` | func | 2466 | `(i32 f64) -> (i32)` |
| `hnUA` | func | 2773 | `(i32) -> (i32)` |
| `wicS` | func | 2151 | `(i32) -> (i32)` |
| `GU0u` | func | 3318 | `(i32 i32) -> (i32 i32)` |
| `eCXj` | func | 2129 | `(i32) -> (i32)` |
| `oFrf` | func | 2764 | `(i32 i32) -> (i32)` |
| `dVlZ` | func | 1342 | `(i32 i32 i32) -> ()` |
| `dQeX` | func | 3143 | `(i32) -> (f64)` |
| `jwuK` | func | 2728 | `() -> (i32)` |
| `aH2J` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `cpsS` | func | 1919 | `(i32 i32) -> (i32)` |
| `uhNp` | func | 2737 | `(i32) -> (i32)` |
| `cxnD` | func | 745 | `(f64) -> (f64)` |
| `Jgh7` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xzQI` | func | 2776 | `(i32 i32) -> ()` |
| `kGyf` | func | 2076 | `(i32) -> ()` |
| `RBi8` | func | 3499 | `(i32) -> (i32)` |
| `DmVC` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cbbE` | func | 3054 | `(i32) -> (i32)` |
| `L9ix` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `lfn8` | func | 3512 | `() -> (i32)` |
| `zjaF` | func | 3375 | `(i32 i32 i32) -> ()` |
| `GoN0` | func | 3525 | `() -> (i32)` |
| `IzXU` | func | 3324 | `(i32) -> (i32 i32)` |
| `b2KG` | func | 2822 | `(i32) -> ()` |
| `aZ7N` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `euRX` | func | 2440 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KgE3` | func | 2736 | `(i32) -> (i32)` |
| `fZ7Y` | func | 3494 | `() -> (f64)` |
| `Q3a8` | func | 2585 | `(i32 i32) -> (i32)` |
| `GPfA` | func | 1988 | `(i32 f64) -> (f64)` |
| `YITp` | func | 2774 | `(i32) -> (i32)` |
| `GUYt` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `BK9u` | func | 2748 | `(i32 i32) -> ()` |
| `JJFl` | func | 1618 | `(i32 i32) -> (i32)` |
| `RkSf` | func | 3288 | `(i32 i32) -> ()` |
| `tIap` | func | 1855 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Wcio` | func | 2587 | `(i32 i32) -> (i32)` |
| `UD2j` | func | 3323 | `(i32) -> (i32 i32)` |
| `PRnf` | func | 1975 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nJtC` | func | 1363 | `(i32) -> (i32)` |
| `emov` | func | 3443 | `() -> ()` |
| `PI1H` | func | 2584 | `(i32 i32) -> (i32)` |
| `jTAH` | func | 2931 | `(i32 i32) -> ()` |
| `z1TD` | func | 2258 | `(i32 i32) -> ()` |
| `VDhh` | func | 621 | `(i32 i32) -> (i32)` |
| `FkaF` | func | 1779 | `(i32 i32 i32 i32) -> (i32)` |
| `CXSY` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `FuGs` | func | 2775 | `(i32) -> (i32)` |
| `W6KP` | func | 3307 | `(i32 i32 i32) -> (i32 i32)` |
| `GFdD` | func | 2682 | `(i32) -> (i32)` |
| `qTvs` | func | 2586 | `(i32 i32) -> (i32)` |
| `WpdJ` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `TQvC` | func | 2061 | `(i32 i32) -> (i32)` |
| `Jw4w` | func | 2734 | `(i32) -> (i32)` |
| `kU21` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `B48H` | func | 908 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vnFh` | func | 3325 | `(i32) -> (i32 i32)` |
| `l7Tc` | func | 950 | `(i32 i32) -> (i32)` |
| `zUqq` | func | 2739 | `(i32) -> (i32)` |
| `JhM8` | func | 1520 | `(i32 i32) -> (i32)` |
| `Ca6I` | func | 2765 | `(i32 i32) -> (i32)` |
| `QG1c` | func | 746 | `(i32) -> (i32)` |
| `QSwW` | func | 3510 | `() -> (i32)` |
| `KTWT` | global | 2 | `` |
| `yiZl` | func | 2752 | `(i32) -> (i32)` |
| `QyLD` | func | 3365 | `(i32 i32 i32 i32) -> ()` |
| `iT96` | func | 3329 | `(i32) -> (i32 i32)` |
| `iS8e` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `SVdn` | func | 3085 | `(i32) -> (i32)` |
| `U2Zh` | func | 2841 | `(i32) -> ()` |
| `bU6l` | func | 2715 | `(i32 i32) -> ()` |
| `BE4e` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `AGjB` | func | 1649 | `(i32 i32) -> (i32)` |
| `WlNm` | func | 1987 | `() -> (i32)` |
| `hZz5` | func | 2070 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `BhUT` | func | 3327 | `(i32) -> (i32 i32)` |
| `QrE3` | func | 3317 | `(i32 i32) -> (i32 i32)` |
| `Wco0` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KuJU` | func | 1812 | `(i32) -> ()` |
| `wvmO` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `eWk9` | func | 2633 | `(i32 i32 i32 i32) -> (i32)` |
| `vzhZ` | func | 2285 | `(i32 i32 f64) -> ()` |
| `gaW6` | func | 2344 | `(i32) -> (i32)` |
| `fGnd` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `vwHh` | func | 3326 | `(i32) -> (i32 i32)` |
| `TaCF` | func | 3340 | `() -> (i32 i32)` |
| `mf5H` | func | 2618 | `(i32 i32) -> (i32)` |
| `Bhzr` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wNVZ` | func | 2152 | `(i32 i32 i32 i32) -> ()` |
| `jPZ8` | func | 3254 | `() -> ()` |
| `Vqk4` | func | 2735 | `(i32) -> (i32)` |
| `nJk0` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NKPz` | func | 3061 | `(i32) -> (i32)` |
| `gyCs` | func | 3123 | `(i32) -> (i32)` |
| `bvhu` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `vlTy` | func | 2742 | `(i32) -> (i32)` |
| `Tpn1` | func | 2383 | `(i32 i32) -> (i32)` |
| `UM1Q` | func | 3339 | `() -> (i32 i32)` |
| `iLfE` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `CK5U` | func | 1431 | `(i32 i32) -> (i32)` |
| `IWpg` | func | 2763 | `(i32) -> (i32)` |
| `s9yl` | func | 3451 | `(i32) -> ()` |
| `PLz9` | func | 3524 | `() -> (i32)` |
| `FNjS` | func | 3276 | `(i32 i32) -> (i32)` |
| `yQUl` | func | 3326 | `(i32) -> (i32 i32)` |
| `HyUO` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `NjYf` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `P9tA` | func | 2533 | `(i32 i32) -> ()` |
| `h1BK` | func | 1732 | `(i32 f64 f64 f64) -> (i32)` |
| `d2jE` | func | 2754 | `(i32) -> (i32)` |
| `Vh1g` | func | 2738 | `(i32) -> (i32)` |
| `Vku6` | func | 3282 | `(i32 i32 i32 i32) -> (i32)` |
| `IsC6` | func | 1762 | `(i32 i32 i32 i32 i32) -> ()` |
| `BMXn` | func | 1716 | `(i32 i32) -> (i32)` |
| `kOWx` | func | 2220 | `(i32 f64) -> (i32)` |
| `OwAV` | func | 1195 | `(i32 i32) -> (i32)` |
| `IGGx` | func | 926 | `(i32 i32) -> (i32)` |
| `ZVXb` | func | 3433 | `(i32 i32 i32) -> ()` |
| `QZOD` | func | 1196 | `(i32 i32) -> ()` |
| `yQth` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `hYED` | func | 3308 | `(i32 i32 i32) -> (i32 i32)` |
| `rrL6` | func | 3319 | `(i32 i32) -> (i32 i32)` |
| `WQBa` | func | 3453 | `(i32) -> ()` |
| `KrIB` | func | 2372 | `(i32 f64) -> (i32)` |
| `XqII` | func | 2502 | `(i32 i32 i32 i32 i32) -> ()` |
| `jJUW` | func | 1904 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `J27i` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oj8k` | func | 1378 | `(i32) -> (i32)` |
| `IANm` | func | 2806 | `(i32 i32) -> ()` |
| `lRCw` | func | 1563 | `() -> (i32)` |
| `dL1a` | func | 1399 | `(i32) -> ()` |
| `IbbJ` | func | 2049 | `(i32 i32) -> ()` |
| `EWkX` | func | 1652 | `(i32 f64) -> (f64)` |
| `P7fL` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `VTUi` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `GiTb` | func | 3075 | `(i32) -> (i32)` |
| `V7P3` | func | 2237 | `(i32 f64 f64 f64) -> (i32)` |
| `jYil` | func | 2861 | `() -> (i32)` |
| `f6JY` | func | 2733 | `(i32) -> (f64)` |
| `ag8G` | func | 3402 | `() -> (i32)` |
| `gwFC` | func | 1404 | `(i32 i32) -> (i32)` |
| `mm8t` | func | 3500 | `(i32) -> ()` |
| `HWAL` | func | 2366 | `(i32 i32) -> ()` |
| `hb0Z` | func | 2192 | `(i32 i32) -> ()` |
| `l3vp` | func | 2663 | `(i32 i32 f64) -> ()` |
| `phmk` | func | 2716 | `(i32) -> (i32)` |
| `YTTE` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `zWky` | func | 3341 | `() -> (i32 i32)` |
| `gwqf` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `GcAY` | func | 2945 | `(i32 i32 i32) -> (i32)` |
| `nocH` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `HD3d` | func | 3328 | `(i32) -> (i32 i32)` |
| `rLlx` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `CxJk` | func | 1648 | `(i32 i32) -> (i32)` |
| `Mthh` | func | 710 | `(i32 i32) -> (i32)` |
| `v3Aw` | global | 1 | `` |
| `DiDS` | func | 1728 | `(i32 i32) -> ()` |
| `yMQ3` | func | 968 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `oDqT` | func | 2505 | `(i32 i32) -> ()` |
| `etXh` | func | 2640 | `(i32) -> (f64)` |
| `B5iq` | func | 3096 | `(i32) -> ()` |
| `uq57` | func | 2860 | `(i32 i32) -> ()` |
| `mrvA` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `EymS` | func | 1636 | `(i32 i32) -> (i32)` |
| `cy53` | func | 2741 | `(i32) -> (i32)` |
| `GNWE` | func | 2415 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 814 · max 814
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245960, `i32` = i32.const 2246660

## Functions

- 3,244 bodies · 4,549,084 code bytes · avg 1.4 KB
- instruction scan: 3,244 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 117 |
| <= 128 bytes | 271 |
| <= 256 bytes | 411 |
| <= 512 bytes | 782 |
| <= 1024 bytes | 655 |
| <= 2048 bytes | 456 |
| <= 4096 bytes | 203 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 20,759 | 9,870 | local.get×2830, i32.const×1204, local.set×570, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 95 | 19,795 | 8,768 | local.get×2355, i32.const×1524, local.set×490, end×405, call×328 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,700 | 14,456 | local.get×3909, i32.const×1763, local.set×788, i32.load×745, end×675 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1770 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2231 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2681 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3187 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3188 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3212 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
one-time initialization may not be performed recursively|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 606,552 |
| `i32.const` | 254,878 |
| `local.tee` | 110,238 |
| `local.set` | 106,830 |
| `i32.load` | 104,061 |
| `i32.add` | 97,439 |
| `end` | 89,223 |
| `br_if` | 73,531 |
| `i32.store` | 51,643 |
| `block` | 41,993 |
| `i64.store` | 36,958 |
| `i64.const` | 36,373 |
| `if` | 34,086 |
| `call` | 33,077 |
| `i64.load` | 27,107 |
| `i32.sub` | 26,848 |
| `br` | 26,278 |
| `i32.eqz` | 22,469 |
| `i32.and` | 19,270 |
| `select` | 19,183 |
| `i32.shl` | 18,395 |
| `i32.load8_u` | 18,236 |
| `i32.ne` | 18,194 |
| `i32.eq` | 16,128 |
| `i32.store8` | 14,245 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,244/3,244 (degraded: 0)
