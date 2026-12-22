# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `n07lhx.7a0e17e6` · analyzed 2026-12-23T01:02:08+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.4e4805748ce7fe996b58.wasm
> 6,311,038 bytes (6.0 MB) · sha256 `87b175f232207d5b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,212,793 → 6,311,038 bytes (+98,245)
- defined functions 3,404 → 3,425
- code bytes 4,775,155 → 4,820,399
- data bytes 1,383,094 → 1,435,912
- name-section module id `b89fc02aca9185e5.13269` → `a286092a8ce548ff.13296`
- export identifiers rotated by the obfuscator: 1/185 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; `AmmoIron Hang GliderGold Hang GliderDiamond Hang GliderArrow`; `EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE`; `HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDam`; `]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]`; `gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg`
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`; `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`; `animation.cosmetic.bubbles_eyesanimation.cosmetic.bubbles_ta`; `bloxdRenderDebugAndroidMacintoshWindowsChrome/iPhoneiPodiPad`; `fn vs_mesh_01c48040073(@location(0) position: vec3f, @locati`; `schema023canChangeblockReachezBridgingezBridgingGrowMsezTowe`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,425 / 397 |
| Exports / imports | 185 / 398 |
| Code bytes (function bodies) | 4,820,399 (4.6 MB) |
| Total local variables | 36,565 |
| Instructions (scanable bodies) | 2,252,765 |
| Data segments / bytes | 4,341 / 1,435,912 |
| Element segments / entries | 1 / 911 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a286092a8ce548ff.13296` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,489 | 3425 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,829 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,826,680 | 3425 |
| 11 | data | 1,471,026 | 4341 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `c2Of.rkZw` | memory | `[128..14648]` |
| 0 | `c2Of.P1eb` | func | `(i32) -> (i32)` |
| 1 | `c2Of.egTk` | func | `(i32) -> (f64)` |
| 2 | `c2Of.a3hW` | func | `(i32) -> (i32)` |
| 3 | `c2Of.fY9P` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `c2Of.ddd7` | func | `(i32) -> (i32)` |
| 5 | `c2Of.Ezy8` | func | `(i32) -> ()` |
| 6 | `c2Of.FS3f` | func | `(i32 i32) -> ()` |
| 7 | `c2Of.efU4` | func | `(i32 i32) -> ()` |
| 8 | `c2Of.qBnU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `c2Of.CRO7` | func | `(i32 i32) -> (i32)` |
| 10 | `c2Of.zZ9u` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `c2Of.dK1Z` | func | `(i32 i32) -> (i32)` |
| 12 | `c2Of.QDpi` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `c2Of.phpB` | func | `(i32) -> (i32)` |
| 14 | `c2Of.uGJY` | func | `(i32 i32) -> (i32)` |
| 15 | `c2Of.Hguv` | func | `(i32 i32) -> (i32)` |
| 16 | `c2Of.nfCP` | func | `(i32 i32) -> ()` |
| 17 | `c2Of.mPlk` | func | `(i32) -> (i32)` |
| 18 | `c2Of.jUPs` | func | `(i32) -> (i32)` |
| 19 | `c2Of.ScTA` | func | `(i32) -> (i32)` |
| 20 | `c2Of.oHGt` | func | `(i32 i32) -> (i32)` |
| 21 | `c2Of.GpeV` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `c2Of.OoEV` | func | `(i32 i32 i32) -> ()` |
| 23 | `c2Of.B7jc` | func | `(i32 i32) -> (i32)` |
| 24 | `c2Of.piJ8` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `c2Of.NWU9` | func | `(i32) -> (i32)` |
| 26 | `c2Of.Jflu` | func | `(i32) -> (i32)` |
| 27 | `c2Of.gNDZ` | func | `(i32) -> (i32)` |
| 28 | `c2Of.Hysk` | func | `(i32) -> (i32)` |
| 29 | `c2Of.zTw0` | func | `(i32) -> (i32)` |
| 30 | `c2Of.a95V` | func | `(i32) -> (i32)` |
| 31 | `c2Of.lmKz` | func | `() -> (i32)` |
| 32 | `c2Of.T8mV` | func | `(i32 i32 i32) -> ()` |
| 33 | `c2Of.WM23` | func | `(i32 i32) -> (i32)` |
| 34 | `c2Of.OROm` | func | `(i32) -> (i32)` |
| 35 | `c2Of.hwvp` | func | `(i32) -> (i32)` |
| 36 | `c2Of.DGDZ` | func | `(i32) -> ()` |
| 37 | `c2Of.U0kg` | func | `(i32) -> (i32)` |
| 38 | `c2Of.AMY4` | func | `(i32) -> (i32)` |
| 39 | `c2Of.QuqN` | func | `(i32) -> ()` |
| 40 | `c2Of.OHWg` | func | `(i32 i32) -> ()` |
| 41 | `c2Of.ZyoO` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `c2Of.l9cZ` | func | `(i32) -> ()` |
| 43 | `c2Of.Prwm` | func | `(i32) -> ()` |
| 44 | `c2Of.VPrA` | func | `() -> (i32)` |
| 45 | `c2Of.FzFO` | func | `(i32 i32) -> (i32)` |
| 46 | `c2Of.ZdvD` | func | `(i32 i32) -> (i32)` |
| 47 | `c2Of.Coqn` | func | `(i32) -> (i32)` |
| 48 | `c2Of.SRSO` | func | `(i32) -> (i32)` |
| 49 | `c2Of.DYUW` | func | `(i32) -> (i32)` |
| 50 | `c2Of.sdcs` | func | `(i32 i32) -> ()` |
| 51 | `c2Of.EJRn` | func | `(i32) -> (i32)` |
| 52 | `c2Of.iFuZ` | func | `(i32) -> ()` |
| 53 | `c2Of.TL3d` | func | `(i32 i32) -> (i32)` |
| 54 | `c2Of.dVRd` | func | `(i32) -> (i32)` |
| 55 | `c2Of.APbr` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `c2Of.PCod` | func | `(i32) -> (i32)` |
| 57 | `c2Of.oAHO` | func | `(i32 i32) -> ()` |
| 58 | `c2Of.vHMf` | func | `(i32 i32) -> (i32)` |
| 59 | `c2Of.ZMS5` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `c2Of.jedb` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `c2Of.Ki12` | func | `(i32) -> ()` |
| 62 | `c2Of.fiva` | func | `(i32 i32 i32) -> ()` |
| 63 | `c2Of.FvTI` | func | `(i32 i32) -> ()` |
| 64 | `c2Of.wMh8` | func | `(i32) -> (i32)` |
| 65 | `c2Of.mDfo` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `c2Of.HmXC` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `c2Of.T6m1` | func | `(i32) -> ()` |
| 68 | `c2Of.Pbld` | func | `(i32 i32 i32) -> ()` |
| 69 | `c2Of.rI8L` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `c2Of.p2RQ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `c2Of.VQwp` | func | `(i32 i32 f64) -> ()` |
| 72 | `c2Of.Zk4I` | func | `(i32) -> (i32)` |
| 73 | `c2Of.PoXe` | func | `(i32 i32) -> ()` |
| 74 | `c2Of.Dzb0` | func | `(i32 i32 i32) -> ()` |
| 75 | `c2Of.wdQJ` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `c2Of.vSjA` | func | `(i32 i32) -> ()` |
| 77 | `c2Of.gRID` | func | `(i32 i32 i32) -> ()` |
| 78 | `c2Of.tpK7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `c2Of.e9Wv` | func | `(i32) -> ()` |
| 80 | `c2Of.rnoI` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `c2Of.iEdn` | func | `(i32 i32 i32) -> ()` |
| 82 | `c2Of.CTnX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `c2Of.vtka` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `c2Of.Sg7c` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `c2Of.In5t` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `c2Of.Nmqg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `c2Of.DYJX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `c2Of.gYIX` | func | `(i32 i32 i32) -> ()` |
| 89 | `c2Of.B3Oy` | func | `(i32) -> ()` |
| 90 | `c2Of.E0uq` | func | `(i32) -> (i32)` |
| 91 | `c2Of.r3wK` | func | `(i32 i32) -> (i32)` |
| 92 | `c2Of.YqU0` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `c2Of.ZMa8` | func | `(i32 i32 i32) -> ()` |
| 94 | `c2Of.z7Dx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `c2Of.CBAO` | func | `() -> (f64)` |
| 96 | `c2Of.BWPA` | func | `() -> (f64)` |
| 97 | `c2Of.FlKS` | func | `(i32 i32) -> ()` |
| 98 | `c2Of.Ngm8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `c2Of.d0yw` | func | `(i32) -> (i32)` |
| 100 | `c2Of.a5b8` | func | `(i32) -> (i32)` |
| 101 | `c2Of.oIhB` | func | `(i32) -> (i32)` |
| 102 | `c2Of.u7Yp` | func | `() -> (i32)` |
| 103 | `c2Of.m2dd` | func | `() -> (i32)` |
| 104 | `c2Of.M1kX` | func | `() -> (i32)` |
| 105 | `c2Of.O7ID` | func | `() -> (i32)` |
| 106 | `c2Of.Xnwl` | func | `(i32 i32) -> (i32)` |
| 107 | `c2Of.UlLW` | func | `(i32) -> ()` |
| 108 | `c2Of.txEY` | func | `(i32 i32) -> (i32)` |
| 109 | `c2Of.BtMu` | func | `(i32) -> (i32)` |
| 110 | `c2Of.BpO7` | func | `() -> (f64)` |
| 111 | `c2Of.JJK8` | func | `(i32 i32) -> (i32)` |
| 112 | `c2Of.DoJB` | func | `(i32) -> (i32)` |
| 113 | `c2Of.RvYY` | func | `(i32 i32) -> ()` |
| 114 | `c2Of.dnAr` | func | `(i32 i32) -> ()` |
| 115 | `c2Of.Z73Y` | func | `(i32 i32) -> ()` |
| 116 | `c2Of.TGLV` | func | `(i32 f32) -> ()` |
| 117 | `c2Of.Go7m` | func | `(i32 f32) -> ()` |
| 118 | `c2Of.W4Hy` | func | `(i32 i32) -> ()` |
| 119 | `c2Of.nMIb` | func | `(i32 i32) -> ()` |
| 120 | `c2Of.hQso` | func | `(i32 i32) -> ()` |
| 121 | `c2Of.I27D` | func | `(i32 i32) -> ()` |
| 122 | `c2Of.xGBW` | func | `(i32 i32 i32) -> ()` |
| 123 | `c2Of.y8ze` | func | `(i32 i32) -> (i32)` |
| 124 | `c2Of.cWvp` | func | `(i32 i32) -> (i32)` |
| 125 | `c2Of.x5cm` | func | `(i32 i32) -> ()` |
| 126 | `c2Of.a5I2` | func | `(i32 i32) -> ()` |
| 127 | `c2Of.l7Ik` | func | `(i32 i32) -> ()` |
| 128 | `c2Of.Ppt9` | func | `(i32 i32) -> ()` |
| 129 | `c2Of.fvWG` | func | `(i32 f64) -> ()` |
| 130 | `c2Of.Xuy6` | func | `(i32 f64) -> ()` |
| 131 | `c2Of.aONF` | func | `(i32 i32) -> ()` |
| 132 | `c2Of.XwiK` | func | `(i32 i32 i32) -> ()` |
| 133 | `c2Of.gICV` | func | `(i32 i32) -> ()` |
| 134 | `c2Of.Q6Vz` | func | `(i32 i32) -> (i32)` |
| 135 | `c2Of.Wkhr` | func | `(i32 i32 i32) -> ()` |
| 136 | `c2Of.cwzU` | func | `(i32 i32 i32) -> ()` |
| 137 | `c2Of.LAdq` | func | `(i32 i32) -> (i32)` |
| 138 | `c2Of.wx71` | func | `(i32 i32) -> (i32)` |
| 139 | `c2Of.gX8F` | func | `(i32 i32 i32) -> ()` |
| 140 | `c2Of.zsK9` | func | `(i32 i32 i32) -> ()` |
| 141 | `c2Of.Z0HE` | func | `(i32 i32) -> (i32)` |
| 142 | `c2Of.nk62` | func | `(i32) -> (i32)` |
| 143 | `c2Of.tRFn` | func | `(i32) -> (i32)` |
| 144 | `c2Of.tDlW` | func | `(i32 i32) -> ()` |
| 145 | `c2Of.uIyz` | func | `(i32 i32) -> ()` |
| 146 | `c2Of.d7iy` | func | `(i32 i32) -> ()` |
| 147 | `c2Of.MshC` | func | `(i32 i32) -> ()` |
| 148 | `c2Of.TVAV` | func | `(i32 i32) -> ()` |
| 149 | `c2Of.enBr` | func | `(i32 i32) -> ()` |
| 150 | `c2Of.Kmrv` | func | `(i32 i32) -> ()` |
| 151 | `c2Of.VqB8` | func | `(i32 f64) -> ()` |
| 152 | `c2Of.BUug` | func | `(i32 i32) -> ()` |
| 153 | `c2Of.fvHb` | func | `(i32 i32) -> ()` |
| 154 | `c2Of.f6ka` | func | `(i32 i32) -> ()` |
| 155 | `c2Of.Rxp4` | func | `(i32 i32) -> ()` |
| 156 | `c2Of.KxJA` | func | `(i32 i32) -> ()` |
| 157 | `c2Of.EO7x` | func | `(i32 i32) -> ()` |
| 158 | `c2Of.pDGg` | func | `(i32 i32) -> ()` |
| 159 | `c2Of.Olbv` | func | `(i32 i32) -> ()` |
| 160 | `c2Of.s15W` | func | `(i32 i32) -> ()` |
| 161 | `c2Of.WsRQ` | func | `(i32 i32 i32) -> ()` |
| 162 | `c2Of.CDLi` | func | `(i32 i32 i32) -> ()` |
| 163 | `c2Of.ukC0` | func | `(i32 i32) -> (i32)` |
| 164 | `c2Of.AOuV` | func | `(i32 i32) -> ()` |
| 165 | `c2Of.FGtx` | func | `(i32 i32) -> ()` |
| 166 | `c2Of.MD4V` | func | `(i32 f64) -> ()` |
| 167 | `c2Of.vPva` | func | `(i32 i32) -> ()` |
| 168 | `c2Of.xXNA` | func | `(i32 i32) -> ()` |
| 169 | `c2Of.TB5j` | func | `(i32 i32) -> ()` |
| 170 | `c2Of.d33U` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `c2Of.eom5` | func | `(i32 i32) -> ()` |
| 172 | `c2Of.zwTo` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `c2Of.dDkv` | func | `(i32 f64) -> ()` |
| 174 | `c2Of.jxCH` | func | `(i32 f64) -> ()` |
| 175 | `c2Of.IvS1` | func | `(i32 f64) -> ()` |
| 176 | `c2Of.i6Br` | func | `(i32 f64) -> ()` |
| 177 | `c2Of.k7GB` | func | `(i32 i32) -> ()` |
| 178 | `c2Of.V4nY` | func | `(i32 i32) -> ()` |
| 179 | `c2Of.VvVF` | func | `(i32 i32) -> ()` |
| 180 | `c2Of.XLnQ` | func | `(i32 i32) -> ()` |
| 181 | `c2Of.gJJr` | func | `(i32 i32) -> ()` |
| 182 | `c2Of.vskQ` | func | `(i32 i32 i32) -> ()` |
| 183 | `c2Of.k16N` | func | `(i32 i32) -> ()` |
| 184 | `c2Of.H06q` | func | `(i32 f32) -> ()` |
| 185 | `c2Of.Hlfy` | func | `(i32 i32) -> ()` |
| 186 | `c2Of.B2t8` | func | `(i32 i32) -> ()` |
| 187 | `c2Of.rHuM` | func | `(i32 i32) -> ()` |
| 188 | `c2Of.NjR5` | func | `(i32 i32) -> ()` |
| 189 | `c2Of.fEf1` | func | `(i32 i32) -> ()` |
| 190 | `c2Of.yC46` | func | `(i32 i32) -> ()` |
| 191 | `c2Of.sqtP` | func | `(i32 i32) -> ()` |
| 192 | `c2Of.Fix8` | func | `(i32 i32) -> ()` |
| 193 | `c2Of.ZgZZ` | func | `(i32 i32) -> ()` |
| 194 | `c2Of.NeAQ` | func | `(i32 i32) -> ()` |
| 195 | `c2Of.M2LH` | func | `(i32 i32) -> ()` |
| 196 | `c2Of.qFsk` | func | `(i32 i32) -> ()` |
| 197 | `c2Of.oGIH` | func | `(i32 i32) -> (i32)` |
| 198 | `c2Of.W4hk` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `c2Of.UzwQ` | func | `(i32 i32) -> ()` |
| 200 | `c2Of.IcFV` | func | `(i32 i32 i32) -> ()` |
| 201 | `c2Of.pocy` | func | `(i32 i32) -> (i32)` |
| 202 | `c2Of.zUZH` | func | `(i32) -> (i32)` |
| 203 | `c2Of.KtLY` | func | `(i32 i32) -> ()` |
| 204 | `c2Of.VJ3y` | func | `(i32 i32) -> ()` |
| 205 | `c2Of.eKcm` | func | `(i32 i32) -> ()` |
| 206 | `c2Of.lAw8` | func | `(i32 i32) -> ()` |
| 207 | `c2Of.L22T` | func | `(i32 i32) -> ()` |
| 208 | `c2Of.Q3Dx` | func | `(i32 i32) -> ()` |
| 209 | `c2Of.QFna` | func | `(i32 i32) -> ()` |
| 210 | `c2Of.mKe8` | func | `(i32 i32) -> ()` |
| 211 | `c2Of.xp7d` | func | `(i32) -> (i32)` |
| 212 | `c2Of.bhc9` | func | `(i32 i32 i32) -> ()` |
| 213 | `c2Of.pKPW` | func | `(i32 i32) -> ()` |
| 214 | `c2Of.dPG8` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `c2Of.SwJl` | func | `(i32 i32) -> ()` |
| 216 | `c2Of.Xes8` | func | `(i32) -> ()` |
| 217 | `c2Of.Tvu6` | func | `(i32 i32) -> ()` |
| 218 | `c2Of.Ny9c` | func | `(i32) -> (i32)` |
| 219 | `c2Of.nm2H` | func | `(i32 i32 i32) -> ()` |
| 220 | `c2Of.URvf` | func | `(i32 i32) -> ()` |
| 221 | `c2Of.YYxh` | func | `(i32 i32) -> ()` |
| 222 | `c2Of.pHgS` | func | `(i32 i32) -> ()` |
| 223 | `c2Of.FOSz` | func | `(i32 i32) -> ()` |
| 224 | `c2Of.No9A` | func | `(i32 i32) -> (i32)` |
| 225 | `c2Of.xixH` | func | `(i32 i32) -> ()` |
| 226 | `c2Of.tgNA` | func | `(i32 i32) -> ()` |
| 227 | `c2Of.Z16p` | func | `(i32 i32) -> ()` |
| 228 | `c2Of.gQgn` | func | `(i32 i32) -> ()` |
| 229 | `c2Of.sWOZ` | func | `(i32 i32) -> ()` |
| 230 | `c2Of.rzBD` | func | `(i32 i32) -> ()` |
| 231 | `c2Of.oAIL` | func | `(i32 i32) -> ()` |
| 232 | `c2Of.H7Q4` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `c2Of.hpxG` | func | `(i32) -> (i32)` |
| 234 | `c2Of.w9mY` | func | `(i32) -> ()` |
| 235 | `c2Of.K8aS` | func | `(i32 f64) -> ()` |
| 236 | `c2Of.kWE2` | func | `(i32 i32) -> ()` |
| 237 | `c2Of.Ws0L` | func | `(i32 i32) -> ()` |
| 238 | `c2Of.Svvz` | func | `(i32 i32 i32) -> ()` |
| 239 | `c2Of.J2YA` | func | `(i32 i32) -> (i32)` |
| 240 | `c2Of.izpP` | func | `(i32 i32) -> ()` |
| 241 | `c2Of.sARN` | func | `(i32 i32) -> ()` |
| 242 | `c2Of.rLi6` | func | `(i32 i32) -> ()` |
| 243 | `c2Of.eHJw` | func | `(i32 i32 i32) -> ()` |
| 244 | `c2Of.tpXi` | func | `(i32 i32) -> ()` |
| 245 | `c2Of.UvSY` | func | `(i32 i32) -> ()` |
| 246 | `c2Of.PHAE` | func | `(i32 i32) -> ()` |
| 247 | `c2Of.FFHi` | func | `(i32 i32 i32) -> ()` |
| 248 | `c2Of.fA7D` | func | `(i32 i32) -> ()` |
| 249 | `c2Of.ZlEn` | func | `(i32 i32) -> ()` |
| 250 | `c2Of.mLUH` | func | `(i32 i32 i32) -> ()` |
| 251 | `c2Of.pR4a` | func | `(i32 i32) -> (i32)` |
| 252 | `c2Of.sywI` | func | `(i32 i32) -> ()` |
| 253 | `c2Of.Fzda` | func | `(i32 i32 i32) -> ()` |
| 254 | `c2Of.JPgf` | func | `(i32 i32) -> ()` |
| 255 | `c2Of.sZeo` | func | `(i32 f64) -> ()` |
| 256 | `c2Of.P3pI` | func | `(i32 i32) -> ()` |
| 257 | `c2Of.XOdv` | func | `(i32 f64) -> ()` |
| 258 | `c2Of.LGTk` | func | `(i32 i32 i32) -> ()` |
| 259 | `c2Of.arhc` | func | `(i32 i32) -> ()` |
| 260 | `c2Of.B1lU` | func | `(i32 i32 i32) -> ()` |
| 261 | `c2Of.lP0M` | func | `(i32 i32) -> ()` |
| 262 | `c2Of.LJBe` | func | `(i32 i32) -> ()` |
| 263 | `c2Of.IoOs` | func | `(i32 i32) -> ()` |
| 264 | `c2Of.pCum` | func | `(i32 i32 i32) -> ()` |
| 265 | `c2Of.Cqx0` | func | `(i32 i32) -> ()` |
| 266 | `c2Of.bZTj` | func | `(i32 i32) -> ()` |
| 267 | `c2Of.AMIx` | func | `(i32 i32) -> ()` |
| 268 | `c2Of.Iovo` | func | `(i32 i32) -> ()` |
| 269 | `c2Of.hXl4` | func | `(i32 f32) -> ()` |
| 270 | `c2Of.HpHj` | func | `(i32 f32) -> ()` |
| 271 | `c2Of.OefX` | func | `(i32 i32) -> ()` |
| 272 | `c2Of.Oj5D` | func | `(i32 i32) -> ()` |
| 273 | `c2Of.JB6D` | func | `(i32 i32) -> ()` |
| 274 | `c2Of.xPcw` | func | `(i32 i32) -> ()` |
| 275 | `c2Of.nxCj` | func | `(i32 i32) -> ()` |
| 276 | `c2Of.ZkmY` | func | `(i32 i32) -> ()` |
| 277 | `c2Of.Tew7` | func | `(i32 i32) -> ()` |
| 278 | `c2Of.vo5R` | func | `(i32 i32) -> ()` |
| 279 | `c2Of.xqvX` | func | `(i32 i32) -> ()` |
| 280 | `c2Of.GrcI` | func | `(i32 i32) -> ()` |
| 281 | `c2Of.BGaE` | func | `(i32 i32) -> ()` |
| 282 | `c2Of.OaVD` | func | `(i32 i32) -> ()` |
| 283 | `c2Of.GVZ7` | func | `(i32 i32) -> ()` |
| 284 | `c2Of.IILF` | func | `(i32 i32) -> ()` |
| 285 | `c2Of.nVvH` | func | `(i32 i32) -> ()` |
| 286 | `c2Of.o2gp` | func | `(i32 i32) -> ()` |
| 287 | `c2Of.hF9t` | func | `(i32 i32) -> ()` |
| 288 | `c2Of.CMKZ` | func | `(i32 i32) -> ()` |
| 289 | `c2Of.gkse` | func | `(i32 i32 i32) -> ()` |
| 290 | `c2Of.RU5X` | func | `(i32 i32 i32) -> ()` |
| 291 | `c2Of.b1yV` | func | `(i32 i32) -> ()` |
| 292 | `c2Of.Abqt` | func | `(i32 i32) -> ()` |
| 293 | `c2Of.ubMo` | func | `(i32 i32) -> ()` |
| 294 | `c2Of.zA2T` | func | `(i32 i32) -> ()` |
| 295 | `c2Of.FAPG` | func | `(i32 i32) -> ()` |
| 296 | `c2Of.Y82H` | func | `(i32 i32) -> ()` |
| 297 | `c2Of.wVOY` | func | `(i32 i32) -> ()` |
| 298 | `c2Of.uQnf` | func | `(i32 i32) -> ()` |
| 299 | `c2Of.IMly` | func | `(i32 i32) -> ()` |
| 300 | `c2Of.shb4` | func | `(i32 i32) -> ()` |
| 301 | `c2Of.oOr6` | func | `(i32 i32) -> ()` |
| 302 | `c2Of.X32U` | func | `(i32 i32) -> (i32)` |
| 303 | `c2Of.jKdJ` | func | `(i32 i32) -> ()` |
| 304 | `c2Of.XvjE` | func | `(i32 i32 i32) -> ()` |
| 305 | `c2Of.lxBa` | func | `(i32 i32) -> ()` |
| 306 | `c2Of.fCpm` | func | `(i32 i32) -> ()` |
| 307 | `c2Of.Nqa8` | func | `(i32 i32) -> ()` |
| 308 | `c2Of.evhC` | func | `(i32 i32 i32) -> ()` |
| 309 | `c2Of.TMrA` | func | `(i32 i32) -> (i32)` |
| 310 | `c2Of.rsW7` | func | `(i32 i32 i32) -> ()` |
| 311 | `c2Of.PasL` | func | `(i32 i32 i32) -> ()` |
| 312 | `c2Of.ezKW` | func | `(i32 i32) -> ()` |
| 313 | `c2Of.aFmD` | func | `(i32 i32) -> ()` |
| 314 | `c2Of.xPB8` | func | `(i32 i32) -> ()` |
| 315 | `c2Of.Yzpp` | func | `(i32 i32) -> ()` |
| 316 | `c2Of.uBYm` | func | `(i32 i32) -> (i32)` |
| 317 | `c2Of.pVhh` | func | `(i32) -> (i32)` |
| 318 | `c2Of.f9ol` | func | `(i32) -> (i32)` |
| 319 | `c2Of.MlNq` | func | `(i32) -> (i32)` |
| 320 | `c2Of.OpxR` | func | `(i32) -> (i32)` |
| 321 | `c2Of.K7bd` | func | `(i32) -> (i32)` |
| 322 | `c2Of.o3M1` | func | `(i32) -> (i32)` |
| 323 | `c2Of.aJAh` | func | `(i32) -> (i32)` |
| 324 | `c2Of.TeNW` | func | `(i32) -> (i32)` |
| 325 | `c2Of.W70O` | func | `(i32) -> (i32)` |
| 326 | `c2Of.vaih` | func | `(i32) -> (i32)` |
| 327 | `c2Of.twQv` | func | `(i32) -> (i32)` |
| 328 | `c2Of.cseh` | func | `(i32) -> (i32)` |
| 329 | `c2Of.pbh6` | func | `(i32) -> (i32)` |
| 330 | `c2Of.vEhe` | func | `(i32) -> (i32)` |
| 331 | `c2Of.rrk5` | func | `(i32) -> (f64)` |
| 332 | `c2Of.o7vY` | func | `(i32) -> (f64)` |
| 333 | `c2Of.zpYh` | func | `(i32) -> (i32)` |
| 334 | `c2Of.L0Eo` | func | `(i32) -> (f64)` |
| 335 | `c2Of.Ihqx` | func | `(i32) -> (i32)` |
| 336 | `c2Of.WLJm` | func | `(i32) -> (i32)` |
| 337 | `c2Of.TlmX` | func | `(i32) -> (i32)` |
| 338 | `c2Of.oBDO` | func | `(i32) -> (i32)` |
| 339 | `c2Of.sywL` | func | `(i32) -> (i32)` |
| 340 | `c2Of.bCy4` | func | `(i32) -> (i32)` |
| 341 | `c2Of.EswE` | func | `(i32) -> (i32)` |
| 342 | `c2Of.tpo1` | func | `(i32) -> (i32)` |
| 343 | `c2Of.IQNW` | func | `(i32) -> (i32)` |
| 344 | `c2Of.z1cu` | func | `(i32) -> (i32)` |
| 345 | `c2Of.cPFe` | func | `(i32) -> (i32)` |
| 346 | `c2Of.DM0a` | func | `(i32) -> (i32)` |
| 347 | `c2Of.DhoH` | func | `(i32) -> (i32)` |
| 348 | `c2Of.Oobs` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `c2Of.eHjE` | func | `() -> (i32)` |
| 350 | `c2Of.VLcu` | func | `(i32 i32) -> ()` |
| 351 | `c2Of.k9yw` | func | `(i32 i32 i32) -> ()` |
| 352 | `c2Of.t3ds` | func | `(i32 i32 i32) -> ()` |
| 353 | `c2Of.DWHs` | func | `(i32 i32) -> (i32)` |
| 354 | `c2Of.RYPv` | func | `(i32) -> (i32)` |
| 355 | `c2Of.q6Ip` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `c2Of.mgRE` | func | `(i32) -> ()` |
| 357 | `c2Of.cVdr` | func | `(i32) -> (i32)` |
| 358 | `c2Of.intq` | func | `(i32 i32) -> ()` |
| 359 | `c2Of.bT4w` | func | `(i32) -> (i32)` |
| 360 | `c2Of.PlUI` | func | `(i32) -> (i32)` |
| 361 | `c2Of.EaW9` | func | `(i32) -> (i32)` |
| 362 | `c2Of.hfSD` | func | `(i32) -> (i32)` |
| 363 | `c2Of.DkPz` | func | `(i32) -> (i32)` |
| 364 | `c2Of.xRZE` | func | `(i32 i32) -> ()` |
| 365 | `c2Of.Islr` | func | `(i32 i32) -> ()` |
| 366 | `c2Of.Igvq` | func | `(i32 i32) -> ()` |
| 367 | `c2Of.F21o` | func | `(i32 i32) -> ()` |
| 368 | `c2Of.wXbQ` | func | `(i32 i32) -> ()` |
| 369 | `c2Of.Rzwd` | func | `(i32 i32) -> ()` |
| 370 | `c2Of.bS2h` | func | `(i32 i32) -> ()` |
| 371 | `c2Of.kLrL` | func | `(i32 i32 i32) -> ()` |
| 372 | `c2Of.hQaQ` | func | `(i32 i32) -> ()` |
| 373 | `c2Of.UTEa` | func | `(i32 i32) -> (i32)` |
| 374 | `c2Of.Qo9M` | func | `(i32) -> (i32)` |
| 375 | `c2Of.QW0x` | func | `(i32) -> (i32)` |
| 376 | `c2Of.K3Js` | func | `(i32 i32) -> ()` |
| 377 | `c2Of.Vjwj` | func | `(i32) -> (i32)` |
| 378 | `c2Of.mvHw` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `c2Of.SEZu` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `c2Of.O3OK` | func | `(i32 i32) -> ()` |
| 381 | `c2Of.tSGA` | func | `(i32) -> (i32)` |
| 382 | `c2Of.TwfP` | func | `(i32) -> (i32)` |
| 383 | `c2Of.bGl6` | func | `(i32) -> (i32)` |
| 384 | `c2Of.GXW9` | func | `(i32) -> (i32)` |
| 385 | `c2Of.W9E2` | func | `(i32) -> (i32)` |
| 386 | `c2Of.aAUV` | func | `(i32) -> (i32)` |
| 387 | `c2Of.VWg3` | func | `(i32 i32) -> ()` |
| 388 | `c2Of.pwFJ` | func | `(i32 i32) -> (i32)` |
| 389 | `c2Of.K8wI` | func | `(i32 i32) -> (i32)` |
| 390 | `c2Of.MJTB` | func | `(i32 i32) -> (i32)` |
| 391 | `c2Of.G67w` | func | `(i32 i32) -> (i32)` |
| 392 | `c2Of.RLPW` | func | `(i32 i32) -> (i32)` |
| 393 | `c2Of.xrYD` | func | `(i32 i32) -> (i32)` |
| 394 | `c2Of.paoN` | func | `(f64) -> (i32)` |
| 395 | `c2Of.AzfM` | func | `(i32 i32) -> (i32)` |
| 396 | `c2Of.Wnd5` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ElTJ` | func | 3312 | `(i32) -> (i32)` |
| `ekbt` | func | 1100 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `A5Lw` | func | 1542 | `(i32) -> (i32)` |
| `ixy2` | func | 1961 | `(i32 i32 i32 i32 i32) -> ()` |
| `N4up` | func | 3793 | `() -> (i32)` |
| `amOz` | func | 1692 | `(i32) -> (i32)` |
| `akrA` | func | 1501 | `(i32 i32 i32) -> ()` |
| `pBaf` | func | 2492 | `(i32 i32 f64) -> ()` |
| `OmRo` | func | 3305 | `(i32) -> (i32)` |
| `x1MP` | func | 1079 | `(i32 i32) -> (i32)` |
| `oyHx` | func | 2667 | `(i32 f64) -> (i32)` |
| `DjKw` | func | 3379 | `(i32) -> (i32)` |
| `OCe5` | global | 1 | `` |
| `WdWk` | func | 2996 | `(i32) -> (i32)` |
| `AJkB` | func | 1845 | `(i32 i32 i32) -> (i32)` |
| `GlzK` | func | 3037 | `(i32 i32) -> ()` |
| `N3ZS` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `KQ69` | func | 1762 | `(i32 i32 i32 i32) -> ()` |
| `KUSm` | func | 3583 | `(i32 i32) -> (i32 i32)` |
| `JLGx` | func | 3645 | `(i32 i32 i32) -> (i32)` |
| `Pyhz` | func | 3073 | `(i32) -> ()` |
| `nC6v` | func | 2614 | `(i32 i32) -> (i32)` |
| `NPCe` | func | 1469 | `(i32 i32 i32 i32) -> (i32)` |
| `DGNs` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `wYfi` | func | 2273 | `(i32 i32) -> (i32)` |
| `DwN9` | func | 3707 | `(i32 i32 i32) -> ()` |
| `WZ4S` | func | 3096 | `() -> (i32)` |
| `AmVA` | func | 2962 | `(i32) -> (i32)` |
| `sLYc` | func | 3568 | `(i32 i32 i32) -> (i32 i32)` |
| `fCxp` | func | 2965 | `(i32) -> (i32)` |
| `xTOf` | func | 1551 | `(i32) -> (i32)` |
| `rLBD` | func | 2885 | `(i32 i32 f64) -> ()` |
| `mz0n` | func | 3804 | `(f64) -> (f64)` |
| `r1kS` | func | 1927 | `(i32 i32) -> ()` |
| `YQ3p` | func | 3809 | `() -> (i32)` |
| `c79k` | func | 2566 | `(i32 f64) -> (i32)` |
| `Ukvl` | func | 3803 | `() -> (i32)` |
| `vpT4` | func | 2341 | `(i32) -> (i32)` |
| `XNS5` | func | 2253 | `(i32 i32 f64 f64 f64) -> ()` |
| `oZ7C` | func | 2884 | `(i32) -> (i32)` |
| `vtGC` | func | 3189 | `(i32 i32) -> ()` |
| `EZwI` | func | 2945 | `(i32) -> (i32)` |
| `ASML` | func | 1732 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `HKDe` | func | 2985 | `(i32) -> (i32)` |
| `n4r5` | func | 1979 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Qeqk` | func | 2280 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `BVIf` | func | 3607 | `() -> (i32 i32)` |
| `hcHe` | func | 1831 | `(i32 i32) -> (i32)` |
| `StoQ` | func | 2797 | `(i32 i32) -> (i32)` |
| `cxPV` | func | 1667 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gjIR` | func | 3009 | `(i32 i32) -> ()` |
| `cHwS` | func | 2738 | `(i32 i32) -> ()` |
| `Ohot` | func | 1737 | `() -> (i32)` |
| `cJLP` | func | 1564 | `(i32) -> ()` |
| `jtEe` | func | 2207 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `vexv` | func | 1687 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `LbRd` | func | 2402 | `(i32 i32) -> ()` |
| `vfM4` | func | 2794 | `(i32 i32) -> (i32)` |
| `ijdn` | func | 2100 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `I23w` | func | 3543 | `(i32 i32 i32 i32) -> (i32)` |
| `T3EJ` | func | 2967 | `(i32) -> (i32)` |
| `vAMb` | func | 2997 | `(i32 i32) -> (i32)` |
| `kwV4` | func | 1834 | `(i32 f64) -> (f64)` |
| `gHmi` | func | 2970 | `(i32) -> (i32)` |
| `KVCR` | func | 2126 | `(i32 i32) -> (i32)` |
| `uk8K` | func | 3514 | `() -> ()` |
| `IVdT` | func | 913 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P3iY` | func | 2285 | `(i32) -> ()` |
| `qXl5` | func | 2980 | `(i32 i32) -> ()` |
| `XHjW` | func | 2696 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Ks8I` | func | 2578 | `(i32 i32) -> (i32)` |
| `MiFb` | func | 3579 | `(i32 i32) -> (i32 i32)` |
| `TjxT` | func | 2849 | `(i32 i32 i32 i32) -> (i32)` |
| `AyO3` | func | 3729 | `(i32) -> ()` |
| `uvTY` | func | 3595 | `(i32) -> (i32 i32)` |
| `RAQi` | func | 3549 | `(i32 i32) -> ()` |
| `IgHk` | func | 3350 | `(i32) -> ()` |
| `c5YK` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yYmM` | func | 2363 | `(i32 i32 i32 i32) -> ()` |
| `oQSW` | func | 1352 | `(i32 i32) -> (i32)` |
| `caRm` | func | 2430 | `(i32 f64) -> (i32)` |
| `AhiT` | func | 1684 | `(i32 i32) -> (i32)` |
| `FSmi` | func | 2982 | `(i32 i32 i32) -> (i32)` |
| `gttT` | func | 2961 | `(i32) -> (f64)` |
| `HDl9` | func | 3578 | `(i32 i32) -> (i32 i32)` |
| `tdZq` | func | 3718 | `(i32) -> ()` |
| `qWpR` | func | 2906 | `(i32) -> (i32)` |
| `S1hP` | func | 2542 | `(i32) -> (i32)` |
| `FGBA` | func | 740 | `(i32 i32) -> (i32)` |
| `CLmg` | func | 1597 | `(i32 i32) -> (i32)` |
| `HxKE` | func | 1032 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `M2B4` | func | 840 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FTMl` | func | 1830 | `(i32 i32) -> (i32)` |
| `X8e2` | func | 1660 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vUPd` | func | 1468 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `YPzH` | func | 3776 | `(i32) -> (i32)` |
| `YMt7` | func | 2467 | `(i32 i32) -> ()` |
| `bou5` | func | 1931 | `(i32 f64 f64 f64) -> (i32)` |
| `BXjp` | func | 2259 | `(i32 i32) -> ()` |
| `tEv2` | func | 3174 | `(i32 i32) -> ()` |
| `im8x` | func | 3634 | `(i32 i32 i32 i32) -> ()` |
| `OAY7` | func | 2796 | `(i32 i32) -> (i32)` |
| `ADsi` | func | 2795 | `(i32 i32) -> (i32)` |
| `bVCx` | func | 2968 | `(i32) -> (i32)` |
| `tocr` | func | 3777 | `(i32) -> ()` |
| `Dbm6` | func | 3808 | `() -> (i32)` |
| `LdAE` | func | 828 | `(i32 i32) -> (i32)` |
| `A1ob` | func | 1611 | `(i32 i32 i32) -> (i32)` |
| `E0Jm` | func | 3582 | `(i32 i32) -> (i32 i32)` |
| `Pam5` | func | 3608 | `() -> (i32 i32)` |
| `yDRR` | func | 2964 | `(i32) -> (i32)` |
| `IKx3` | func | 3008 | `(i32) -> (i32)` |
| `Df9w` | func | 2187 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `O16l` | func | 3592 | `(i32) -> (i32 i32)` |
| `S1Vi` | func | 2447 | `(i32 f64 f64 f64) -> (i32)` |
| `jJjj` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `XrPQ` | func | 2226 | `(i32 i32 i32 i32) -> (i32)` |
| `wkxY` | func | 3673 | `() -> (i32)` |
| `I1bE` | func | 1914 | `(i32 i32) -> (i32)` |
| `mlva` | func | 3339 | `(i32) -> (i32)` |
| `fQvb` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `mwaU` | func | 3732 | `(i32) -> ()` |
| `JLPP` | func | 723 | `(i32 i32 i32) -> (i32)` |
| `zdX0` | func | 2987 | `(i32) -> (i32)` |
| `Xmuu` | func | 2200 | `(i32 f64) -> (f64)` |
| `c1aF` | func | 3055 | `(i32) -> ()` |
| `Kdpq` | func | 1078 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `l5Cg` | func | 3535 | `(i32 i32) -> (i32)` |
| `EdZZ` | func | 3593 | `(i32) -> (i32 i32)` |
| `vKOz` | func | 1795 | `(i32 i32) -> (i32)` |
| `cuOY` | func | 1568 | `(i32 i32) -> (i32)` |
| `s099` | func | 3399 | `(i32) -> (f64)` |
| `vKuh` | func | 3328 | `(i32) -> (i32)` |
| `PybA` | func | 3590 | `(i32) -> (i32 i32)` |
| `qM9d` | func | 3720 | `() -> ()` |
| `IOg1` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `aPgp` | func | 2850 | `(i32 i32) -> ()` |
| `E1cr` | func | 3771 | `() -> (f64)` |
| `VWEA` | func | 3095 | `(i32 i32) -> ()` |
| `NvaE` | func | 3580 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `OlrT` | func | 3007 | `(i32) -> (i32)` |
| `rJob` | func | 1788 | `(i32 i32 i32 i32) -> (i32)` |
| `ksr1` | func | 2199 | `() -> (i32)` |
| `GzMO` | func | 2969 | `(i32) -> (i32)` |
| `tePS` | func | 1129 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yRWj` | func | 2830 | `(i32 i32) -> (i32)` |
| `PbRO` | func | 3577 | `(i32 i32) -> (i32 i32)` |
| `QOIY` | func | 2998 | `(i32 i32) -> (i32)` |
| `gmPf` | func | 3192 | `(i32 i32 i32) -> (i32)` |
| `AssM` | func | 1661 | `(i32 f64 f64) -> (i32)` |
| `JfHO` | func | 2859 | `(i32) -> (f64)` |
| `Y7Am` | func | 2706 | `(i32 i32 i32 i32 i32) -> ()` |
| `gnWs` | func | 926 | `(i32 i32 i32) -> (i32)` |
| `DzNK` | func | 2110 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `H2yI` | func | 1781 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vhh2` | func | 2013 | `(i32) -> ()` |
| `w9XX` | func | 1522 | `(i32 i32 i32) -> (i32)` |
| `tGYX` | func | 3594 | `(i32) -> (i32 i32)` |
| `UaNe` | func | 870 | `(i32) -> (i32)` |
| `JNhT` | global | 2 | `` |
| `kJNu` | func | 3591 | `(i32) -> (i32 i32)` |
| `q6fr` | func | 1871 | `(i32 i32 i32 i32) -> (i32)` |
| `rs8S` | func | 1050 | `(i32 i32) -> (i32)` |
| `YekA` | func | 3581 | `(i32 i32) -> (i32 i32)` |
| `kka8` | func | 3647 | `(i32 i32 i32) -> ()` |
| `ntGJ` | func | 878 | `(i32 i32) -> (i32)` |
| `XiK0` | func | 2057 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `SVZ0` | func | 908 | `(i32 i32 i32 i32) -> (i32)` |
| `KTuO` | func | 2966 | `(i32) -> (i32)` |
| `juKU` | func | 2362 | `(i32) -> (i32)` |
| `KPId` | func | 2956 | `() -> (i32)` |
| `bmae` | func | 3006 | `(i32) -> (i32)` |
| `XKVY` | func | 2963 | `(i32) -> (i32)` |
| `TS5O` | func | 2468 | `(i32 i32) -> (i32)` |
| `J50o` | func | 2709 | `(i32 i32) -> ()` |
| `vZ6i` | func | 2986 | `(i32 i32) -> ()` |
| `NdqP` | func | 2944 | `(i32 i32) -> ()` |
| `AoDO` | func | 1353 | `(i32 i32) -> ()` |
| `whMi` | func | 2639 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iMaU` | func | 2984 | `(i32) -> (i32)` |
| `GPY4` | func | 1816 | `(i32 i32) -> (i32)` |
| `qAWr` | func | 3609 | `() -> (i32 i32)` |
| `Va9R` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `zduj` | func | 2981 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 912 · max 912
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2663848, `i32` = i32.const 2664884

## Functions

- 3,425 bodies · 4,820,399 code bytes · avg 1.4 KB
- instruction scan: 3,425 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 123 |
| <= 128 bytes | 298 |
| <= 256 bytes | 445 |
| <= 512 bytes | 787 |
| <= 1024 bytes | 705 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 206 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 42 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,661 | 90,358 | local.get×26607, i32.const×9964, i32.load×5690, local.set×4950, local.tee×4665 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,294 | 52,641 | local.get×14865, i32.const×6208, i32.add×3096, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,136 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1045, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,674 | 16,389 | local.get×4649, i32.const×2253, i32.load×1015, i32.add×768, local.set×735 |
| 6 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 176 | 41,437 | 18,601 | local.get×5261, i32.const×2117, local.set×1038, br_if×937, i32.load×918 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 225 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 252 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 836 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1876 | `(i32 i32) -> (i32)` | 180 | 63,206 | 22,466 | local.get×7809, i32.const×2653, i64.store×2603, i64.load×1550, i64.const×1273 |
| 2331 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2822 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3359 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3360 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3384 | `(i32 i32) -> ()` | 157 | 35,193 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 644,359 |
| `i32.const` | 271,547 |
| `local.tee` | 117,143 |
| `local.set` | 113,238 |
| `i32.load` | 108,553 |
| `i32.add` | 103,175 |
| `end` | 93,760 |
| `br_if` | 76,262 |
| `i32.store` | 54,533 |
| `block` | 43,907 |
| `i64.store` | 40,097 |
| `i64.const` | 37,667 |
| `call` | 36,062 |
| `if` | 35,976 |
| `i64.load` | 29,474 |
| `i32.sub` | 28,415 |
| `br` | 27,306 |
| `i32.eqz` | 23,096 |
| `select` | 20,775 |
| `i32.and` | 19,979 |
| `i32.load8_u` | 19,872 |
| `i32.ne` | 18,994 |
| `i32.shl` | 18,975 |
| `i32.eq` | 16,673 |
| `i32.store8` | 15,739 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,425/3,425 (degraded: 0)
