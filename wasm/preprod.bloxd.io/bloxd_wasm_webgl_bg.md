# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `vulf6.a745cd61` · analyzed 2026-12-27T20:01:58+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.d637776caa0460665320.wasm
> 6,935,119 bytes (6.6 MB) · sha256 `7cf8853d09e725cf…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,915,867 → 6,935,119 bytes (+19,252)
- defined functions 3,391 → 3,402
- imported functions 306 → 310
- code bytes 4,727,767 → 4,746,803
- data bytes 2,110,606 → 2,110,737
- name-section module id `3ad0846b1eb3f33c.12126` → `a884077d8bb74245.12193`
- import signatures: +1 × `(i32 i32 i32) -> (i32)`; +2 × `(i32) -> (i32)`; +1 × `(i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Woo`
- removed embedded strings: `Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,402 / 310 |
| Exports / imports | 188 / 311 |
| Code bytes (function bodies) | 4,746,803 (4.5 MB) |
| Total local variables | 36,138 |
| Instructions (scanable bodies) | 2,220,094 |
| Data segments / bytes | 7,332 / 2,110,737 |
| Element segments / entries | 1 / 838 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a884077d8bb74245.12193` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,724 | 200 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,475 | 3402 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,505 | 188 |
| 9 | element | 1,683 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,753,060 | 3402 |
| 11 | data | 2,169,829 | 7332 |
| 0 | custom:name | 30 | — |

## Types

200 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Myvk.V1EX` | memory | `[128..14648]` |
| 0 | `Myvk.u7h4` | func | `(i32) -> (f64)` |
| 1 | `Myvk.hQhz` | func | `(i32 i32) -> (i32)` |
| 2 | `Myvk.xo2C` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Myvk.DlhZ` | func | `(i32) -> ()` |
| 4 | `Myvk.jRq2` | func | `(i32) -> (i32)` |
| 5 | `Myvk.YJhP` | func | `(i32 i32 i32) -> ()` |
| 6 | `Myvk.l0tM` | func | `(i32) -> (i32)` |
| 7 | `Myvk.cUhv` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `Myvk.lUfd` | func | `(i32) -> (i32)` |
| 9 | `Myvk.Gp45` | func | `(i32 i32) -> ()` |
| 10 | `Myvk.WvaS` | func | `(i32 i32) -> ()` |
| 11 | `Myvk.q1tc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `Myvk.MrcW` | func | `(i32 i32) -> (i32)` |
| 13 | `Myvk.xgb7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `Myvk.SINk` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `Myvk.sSkQ` | func | `(i32) -> (i32)` |
| 16 | `Myvk.L6Bk` | func | `(i32 i32) -> (i32)` |
| 17 | `Myvk.tVmT` | func | `(i32 i32) -> (i32)` |
| 18 | `Myvk.Tel1` | func | `(i32 i32) -> ()` |
| 19 | `Myvk.Vd83` | func | `(i32) -> (i32)` |
| 20 | `Myvk.anHe` | func | `(i32) -> (i32)` |
| 21 | `Myvk.XT3y` | func | `(i32) -> (i32)` |
| 22 | `Myvk.Eg5d` | func | `(i32) -> (i32)` |
| 23 | `Myvk.daNy` | func | `(i32) -> ()` |
| 24 | `Myvk.xkqA` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Myvk.e2P9` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `Myvk.GGbP` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `Myvk.dMwy` | func | `(i32) -> ()` |
| 28 | `Myvk.Wfui` | func | `(i32 i32) -> ()` |
| 29 | `Myvk.Ke3e` | func | `(i32 i32) -> ()` |
| 30 | `Myvk.R1Mz` | func | `(i32 i32) -> (i32)` |
| 31 | `Myvk.jNFo` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `Myvk.rpyp` | func | `(i32) -> (i32)` |
| 33 | `Myvk.vmT8` | func | `(i32 i32) -> ()` |
| 34 | `Myvk.MCPa` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `Myvk.VpAI` | func | `(i32) -> (i32)` |
| 36 | `Myvk.k92Q` | func | `(i32) -> (i32)` |
| 37 | `Myvk.Cd2X` | func | `(i32) -> (i32)` |
| 38 | `Myvk.pOcm` | func | `() -> (f64)` |
| 39 | `Myvk.QCPR` | func | `(i32 i32) -> (i32)` |
| 40 | `Myvk.zJ3p` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `Myvk.mySE` | func | `(i32) -> (i32)` |
| 42 | `Myvk.y7g0` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `Myvk.RmMn` | func | `(i32) -> (i32)` |
| 44 | `Myvk.dDxd` | func | `(i32 i32) -> ()` |
| 45 | `Myvk.tN5P` | func | `(i32 i32) -> (i32)` |
| 46 | `Myvk.yLro` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `Myvk.Cooq` | func | `(i32) -> (i32)` |
| 48 | `Myvk.BFZ9` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `Myvk.CGGt` | func | `(i32) -> ()` |
| 50 | `Myvk.Mfi8` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `Myvk.irDm` | func | `() -> (i32)` |
| 52 | `Myvk.EkYz` | func | `(i32) -> (i32)` |
| 53 | `Myvk.lGBT` | func | `(i32 i32 i32) -> ()` |
| 54 | `Myvk.qO5z` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `Myvk.zWy8` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `Myvk.rIX2` | func | `(i32 i32) -> ()` |
| 57 | `Myvk.kwIx` | func | `(i32 i32) -> ()` |
| 58 | `Myvk.h5wu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `Myvk.gqcm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `Myvk.f3VI` | func | `(i32 f32 f32) -> ()` |
| 61 | `Myvk.gyKM` | func | `(i32 f32 f32) -> ()` |
| 62 | `Myvk.R8pb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `Myvk.EPZ9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `Myvk.ysbl` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `Myvk.Zh9c` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `Myvk.g5QO` | func | `(i32 i32 i32) -> ()` |
| 67 | `Myvk.PF1z` | func | `(i32 i32 i32) -> ()` |
| 68 | `Myvk.wq0t` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Myvk.slbZ` | func | `(i32 i32 i32) -> ()` |
| 70 | `Myvk.mLcG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `Myvk.uLZk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `Myvk.nxzH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `Myvk.NBqm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `Myvk.iP7I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `Myvk.ytVI` | func | `(i32) -> (i32)` |
| 76 | `Myvk.dCDg` | func | `(i32) -> ()` |
| 77 | `Myvk.yHEj` | func | `(i32) -> ()` |
| 78 | `Myvk.ooYV` | func | `(i32) -> ()` |
| 79 | `Myvk.El0c` | func | `(i32 i32) -> (i32)` |
| 80 | `Myvk.klYW` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `Myvk.pUIH` | func | `(i32 i32 i32) -> ()` |
| 82 | `Myvk.HAwW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `Myvk.fKsv` | func | `() -> (f64)` |
| 84 | `Myvk.dLb5` | func | `() -> (f64)` |
| 85 | `Myvk.EBm8` | func | `(i32 i32) -> ()` |
| 86 | `Myvk.Ny0c` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `Myvk.nfjv` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `Myvk.qbhd` | func | `(i32 i32 i32) -> ()` |
| 89 | `Myvk.UqPy` | func | `(i32 i32 i32) -> ()` |
| 90 | `Myvk.b6ps` | func | `(i32 i32) -> ()` |
| 91 | `Myvk.ENTT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `Myvk.DsOe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `Myvk.YnNi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `Myvk.HJq9` | func | `(i32 i32) -> ()` |
| 95 | `Myvk.FTpo` | func | `(i32 i32) -> ()` |
| 96 | `Myvk.cpGY` | func | `(i32) -> (i32)` |
| 97 | `Myvk.JhGK` | func | `(i32 i32 i32) -> ()` |
| 98 | `Myvk.qEuO` | func | `(i32 i32 i32) -> ()` |
| 99 | `Myvk.ukSm` | func | `(i32) -> (i32)` |
| 100 | `Myvk.XsuF` | func | `(i32) -> (i32)` |
| 101 | `Myvk.GxSl` | func | `(i32 i32) -> ()` |
| 102 | `Myvk.IBdL` | func | `(i32 i32) -> ()` |
| 103 | `Myvk.jdK6` | func | `(i32 i32) -> ()` |
| 104 | `Myvk.ZpHH` | func | `(i32 i32) -> ()` |
| 105 | `Myvk.UGAb` | func | `(i32 i32 i32) -> ()` |
| 106 | `Myvk.Nro9` | func | `(i32 i32 i32) -> ()` |
| 107 | `Myvk.rWaa` | func | `(i32 i32 f32) -> ()` |
| 108 | `Myvk.Piy1` | func | `(i32 i32 f32) -> ()` |
| 109 | `Myvk.RbzA` | func | `(i32 i32 i32) -> ()` |
| 110 | `Myvk.uHA1` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `Myvk.bJSP` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `Myvk.kr8V` | func | `(i32 i32) -> ()` |
| 113 | `Myvk.G1xt` | func | `(i32 i32) -> ()` |
| 114 | `Myvk.fwiH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `Myvk.Euxm` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `Myvk.izwF` | func | `(i32 i32 i32) -> ()` |
| 117 | `Myvk.u6fo` | func | `(i32 i32 i32) -> ()` |
| 118 | `Myvk.nPFi` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `Myvk.i3Yi` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `Myvk.wVh3` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `Myvk.LIcm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `Myvk.vX5s` | func | `(i32 i32) -> ()` |
| 123 | `Myvk.YX3F` | func | `(i32 i32) -> ()` |
| 124 | `Myvk.DcZJ` | func | `(i32 i32) -> (i32)` |
| 125 | `Myvk.cOJa` | func | `(i32 i32) -> (i32)` |
| 126 | `Myvk.GJdB` | func | `(i32) -> (i32)` |
| 127 | `Myvk.vbwc` | func | `(i32) -> (i32)` |
| 128 | `Myvk.Qkvb` | func | `(i32 i32) -> ()` |
| 129 | `Myvk.Berf` | func | `(i32 i32) -> ()` |
| 130 | `Myvk.gFkY` | func | `(i32) -> (i32)` |
| 131 | `Myvk.H5VK` | func | `(i32) -> (i32)` |
| 132 | `Myvk.XmbO` | func | `(i32) -> (i32)` |
| 133 | `Myvk.wvrC` | func | `(i32 i32) -> ()` |
| 134 | `Myvk.QK6h` | func | `(i32 i32) -> ()` |
| 135 | `Myvk.Y6EI` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `Myvk.DwNk` | func | `(i32 i32 i32) -> ()` |
| 137 | `Myvk.oH7R` | func | `(i32 i32 i32) -> ()` |
| 138 | `Myvk.rUwg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `Myvk.rN4A` | func | `(i32 i32) -> ()` |
| 140 | `Myvk.NHtV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `Myvk.sf5H` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `Myvk.Ht4t` | func | `(i32) -> ()` |
| 143 | `Myvk.WyTL` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `Myvk.DscM` | func | `(i32 i32 i32) -> ()` |
| 145 | `Myvk.BLIA` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `Myvk.udEN` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `Myvk.P3iI` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `Myvk.Ow6z` | func | `(i32 i32) -> ()` |
| 149 | `Myvk.xDBG` | func | `(i32) -> (i32)` |
| 150 | `Myvk.q3DB` | func | `(i32 i32) -> ()` |
| 151 | `Myvk.IJ7C` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `Myvk.O7ao` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `Myvk.Fsp8` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `Myvk.kidt` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `Myvk.XVKu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `Myvk.PMjW` | func | `(i32 i32) -> ()` |
| 157 | `Myvk.a7ct` | func | `(i32 i32) -> ()` |
| 158 | `Myvk.nAlL` | func | `(i32 i32) -> ()` |
| 159 | `Myvk.gkX5` | func | `(i32 i32) -> ()` |
| 160 | `Myvk.sphk` | func | `(i32) -> (i32)` |
| 161 | `Myvk.MQpB` | func | `(i32) -> (i32)` |
| 162 | `Myvk.X07e` | func | `(i32) -> (i32)` |
| 163 | `Myvk.l3a7` | func | `(i32) -> (i32)` |
| 164 | `Myvk.OjTP` | func | `(i32) -> (i32)` |
| 165 | `Myvk.AhtF` | func | `(i32) -> (i32)` |
| 166 | `Myvk.z7VR` | func | `() -> (i32)` |
| 167 | `Myvk.k2Nl` | func | `() -> (i32)` |
| 168 | `Myvk.aYDr` | func | `() -> (i32)` |
| 169 | `Myvk.x2fO` | func | `() -> (i32)` |
| 170 | `Myvk.aZPi` | func | `(i32 i32) -> (i32)` |
| 171 | `Myvk.vumP` | func | `(i32) -> ()` |
| 172 | `Myvk.tIgi` | func | `(i32 i32) -> (i32)` |
| 173 | `Myvk.aU6W` | func | `(i32) -> (i32)` |
| 174 | `Myvk.cpDR` | func | `(i32) -> (i32)` |
| 175 | `Myvk.JL9k` | func | `(i32 i32) -> ()` |
| 176 | `Myvk.tiZy` | func | `(i32) -> (i32)` |
| 177 | `Myvk.uQ8T` | func | `(i32 i32) -> ()` |
| 178 | `Myvk.xo1l` | func | `(i32) -> (i32)` |
| 179 | `Myvk.Tpbz` | func | `(i32) -> (i32)` |
| 180 | `Myvk.mNS2` | func | `(i32) -> ()` |
| 181 | `Myvk.TLTy` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `Myvk.xT6Q` | func | `(i32) -> (i32)` |
| 183 | `Myvk.E1Mz` | func | `(i32) -> (i32)` |
| 184 | `Myvk.ttk2` | func | `(i32 i32) -> (i32)` |
| 185 | `Myvk.KdtR` | func | `(i32) -> ()` |
| 186 | `Myvk.zn6S` | func | `(i32) -> (i32)` |
| 187 | `Myvk.oSlR` | func | `(i32 i32) -> (i32)` |
| 188 | `Myvk.cjps` | func | `() -> (i32)` |
| 189 | `Myvk.NGo9` | func | `(i32 i32) -> (i32)` |
| 190 | `Myvk.u4X1` | func | `(i32 i32) -> ()` |
| 191 | `Myvk.aPHI` | func | `(i32 i32) -> ()` |
| 192 | `Myvk.M6UG` | func | `(i32 i32) -> ()` |
| 193 | `Myvk.a2OV` | func | `(i32 i32) -> ()` |
| 194 | `Myvk.WFOH` | func | `(i32 i32 i32) -> ()` |
| 195 | `Myvk.BXhX` | func | `(i32 i32 i32) -> ()` |
| 196 | `Myvk.IRI8` | func | `(i32 i32) -> ()` |
| 197 | `Myvk.kxqX` | func | `(i32 i32) -> ()` |
| 198 | `Myvk.liYQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `Myvk.ae7o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `Myvk.B7W9` | func | `(i32 i32) -> ()` |
| 201 | `Myvk.Wmxp` | func | `(i32 i32) -> ()` |
| 202 | `Myvk.gMdd` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `Myvk.OM1I` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `Myvk.UEKR` | func | `(i32 f32) -> ()` |
| 205 | `Myvk.nFdb` | func | `(i32 f32) -> ()` |
| 206 | `Myvk.Bh7E` | func | `(i32 i32) -> ()` |
| 207 | `Myvk.JbW2` | func | `(i32 i32) -> ()` |
| 208 | `Myvk.Z7io` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `Myvk.IYIz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `Myvk.UTnY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `Myvk.bnQw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `Myvk.GO2O` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `Myvk.p29q` | func | `(i32) -> (i32)` |
| 214 | `Myvk.Zxsm` | func | `(i32) -> (i32)` |
| 215 | `Myvk.a6cX` | func | `(i32 i32 i32) -> ()` |
| 216 | `Myvk.HmJt` | func | `(i32 i32 i32) -> ()` |
| 217 | `Myvk.XyOy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `Myvk.r4pN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `Myvk.FNVm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Myvk.H7s8` | func | `(i32) -> (i32)` |
| 221 | `Myvk.muIH` | func | `(i32) -> (i32)` |
| 222 | `Myvk.YtPs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `Myvk.iPDM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `Myvk.idgI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `Myvk.infP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `Myvk.zECt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `Myvk.knYq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `Myvk.xIUi` | func | `(i32) -> (i32)` |
| 229 | `Myvk.VBqb` | func | `(i32) -> (i32)` |
| 230 | `Myvk.OOZ1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `Myvk.lLOJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `Myvk.az0u` | func | `(i32 i32 i32) -> ()` |
| 233 | `Myvk.iEq7` | func | `(i32 i32 i32) -> ()` |
| 234 | `Myvk.FQ5j` | func | `(i32 i32) -> ()` |
| 235 | `Myvk.L0oA` | func | `(i32 i32) -> ()` |
| 236 | `Myvk.Yc8K` | func | `(i32 i32) -> ()` |
| 237 | `Myvk.ELyQ` | func | `(i32 i32) -> ()` |
| 238 | `Myvk.lgdF` | func | `(i32 i32) -> ()` |
| 239 | `Myvk.fYpy` | func | `(i32 i32) -> ()` |
| 240 | `Myvk.yIIQ` | func | `(i32 f32 f32) -> ()` |
| 241 | `Myvk.SNfp` | func | `(i32 f32 f32) -> ()` |
| 242 | `Myvk.Rmrf` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `Myvk.fGHA` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `Myvk.m4Ed` | func | `(i32 i32 i32) -> ()` |
| 245 | `Myvk.vDx2` | func | `(i32 i32) -> ()` |
| 246 | `Myvk.Db5i` | func | `(i32 i32) -> ()` |
| 247 | `Myvk.DwJg` | func | `(i32 i32 i32) -> ()` |
| 248 | `Myvk.lDmE` | func | `(i32 i32 i32) -> ()` |
| 249 | `Myvk.hhxR` | func | `(i32 i32 i32) -> ()` |
| 250 | `Myvk.VUxs` | func | `(i32 i32 i32) -> ()` |
| 251 | `Myvk.J7tW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `Myvk.boC9` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `Myvk.fdek` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `Myvk.k5yP` | func | `(i32 i32 i32) -> ()` |
| 255 | `Myvk.ozEU` | func | `(i32 i32 i32) -> ()` |
| 256 | `Myvk.VBA6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `Myvk.bGSW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `Myvk.ErSa` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `Myvk.beiy` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `Myvk.pDKU` | func | `(i32) -> (i32)` |
| 261 | `Myvk.jkHr` | func | `(i32) -> (i32)` |
| 262 | `Myvk.FkZ1` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `Myvk.yaZG` | func | `(i32 i32) -> ()` |
| 264 | `Myvk.QVhB` | func | `(i32 i32) -> ()` |
| 265 | `Myvk.QRFZ` | func | `(i32 i32) -> (i32)` |
| 266 | `Myvk.h7D1` | func | `(i32 i32) -> (i32)` |
| 267 | `Myvk.w9Mf` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `Myvk.dilO` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `Myvk.OESg` | func | `(i32 i32) -> ()` |
| 270 | `Myvk.q4Fb` | func | `(i32 i32) -> ()` |
| 271 | `Myvk.ATh1` | func | `(i32) -> (i32)` |
| 272 | `Myvk.Bv7D` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `Myvk.RT8c` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `Myvk.Eokx` | func | `(i32) -> ()` |
| 275 | `Myvk.seCI` | func | `(i32 i32) -> ()` |
| 276 | `Myvk.FmSl` | func | `(i32 i32) -> ()` |
| 277 | `Myvk.ZFdr` | func | `(i32 i32) -> ()` |
| 278 | `Myvk.rUk5` | func | `(i32 i32) -> ()` |
| 279 | `Myvk.lzaC` | func | `(i32 i32) -> ()` |
| 280 | `Myvk.GvKS` | func | `(i32 i32) -> ()` |
| 281 | `Myvk.TzAa` | func | `(i32 i32) -> ()` |
| 282 | `Myvk.K29b` | func | `(i32 i32) -> ()` |
| 283 | `Myvk.bIls` | func | `(i32) -> (i32)` |
| 284 | `Myvk.A8UA` | func | `(i32) -> (i32)` |
| 285 | `Myvk.uHnL` | func | `(i32) -> (i32)` |
| 286 | `Myvk.ZDia` | func | `(i32) -> (i32)` |
| 287 | `Myvk.HyeZ` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `Myvk.SqrM` | func | `(i32) -> ()` |
| 289 | `Myvk.UCqf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `Myvk.eZBI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `Myvk.rO9i` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `Myvk.oPs7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `Myvk.nSxr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `Myvk.CjCn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `Myvk.WoIm` | func | `(i32 i32) -> ()` |
| 296 | `Myvk.UhCP` | func | `(i32) -> ()` |
| 297 | `Myvk.nfy9` | func | `(i32 i32) -> ()` |
| 298 | `Myvk.RO6B` | func | `(i32) -> (i32)` |
| 299 | `Myvk.QTZ7` | func | `(i32 i32) -> (i32)` |
| 300 | `Myvk.jU3g` | func | `(i32 i32) -> (i32)` |
| 301 | `Myvk.O0xg` | func | `(i32 i32) -> (i32)` |
| 302 | `Myvk.Gvmh` | func | `(f64) -> (i32)` |
| 303 | `Myvk.YaId` | func | `(i32 i32) -> (i32)` |
| 304 | `Myvk.PrBy` | func | `(i32 i32) -> (i32)` |
| 305 | `Myvk.A2MW` | func | `(i32 i32) -> (i32)` |
| 306 | `Myvk.BG4i` | func | `(i32 i32) -> (i32)` |
| 307 | `Myvk.vuFL` | func | `(i32 i32) -> (i32)` |
| 308 | `Myvk.ggRZ` | func | `(i32 i32) -> (i32)` |
| 309 | `Myvk.xa5l` | func | `(i32 i32) -> (i32)` |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `p9rF` | func | 3218 | `(i32) -> (i32)` |
| `Ki10` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x5Ix` | func | 1793 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JEqg` | func | 962 | `(i32 i32) -> (i32)` |
| `wXIs` | func | 3454 | `(i32) -> (i32)` |
| `ZrKH` | func | 2874 | `(i32) -> (i32)` |
| `DrnG` | func | 3093 | `(i32 i32 i32) -> (i32)` |
| `OWFN` | func | 2009 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lHFI` | func | 2532 | `(i32 i32) -> (i32)` |
| `lzHX` | func | 991 | `(i32 i32) -> (i32)` |
| `YiWk` | func | 3445 | `(i32 i32 i32 i32) -> (i32)` |
| `Tv90` | func | 1449 | `(i32) -> (i32)` |
| `egC3` | func | 2787 | `(i32 i32 f64) -> ()` |
| `rUrf` | func | 1740 | `(i32 i32 i32) -> (i32)` |
| `TipA` | func | 1872 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mkXL` | func | 3686 | `() -> (i32)` |
| `oXxT` | func | 1952 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `OovH` | func | 1728 | `(i32 i32) -> (i32)` |
| `HpjQ` | func | 2848 | `(i32) -> (i32)` |
| `eh7c` | func | 2901 | `(i32 i32) -> (i32)` |
| `FL5h` | func | 2865 | `(i32) -> (f64)` |
| `wgED` | func | 3628 | `(i32) -> ()` |
| `VS7J` | func | 1498 | `(i32 i32) -> (i32)` |
| `PtcF` | func | 2860 | `() -> (i32)` |
| `fkZT` | func | 2786 | `(i32) -> (i32)` |
| `UFDd` | func | 3608 | `(i32 i32 i32) -> ()` |
| `CAaa` | func | 1249 | `(i32 i32) -> (i32)` |
| `GCPq` | func | 1821 | `(i32 f64 f64 f64) -> (i32)` |
| `FRjD` | func | 2899 | `(i32) -> (i32)` |
| `bzHT` | func | 2984 | `(i32) -> ()` |
| `bN0Z` | func | 3417 | `() -> ()` |
| `MCOQ` | func | 1693 | `(i32 i32 i32 i32) -> ()` |
| `mbmk` | func | 1853 | `(i32 i32 i32 i32 i32) -> ()` |
| `iNHM` | func | 777 | `(i32) -> (i32)` |
| `CgYy` | func | 3480 | `(i32 i32) -> (i32 i32)` |
| `Pr3v` | func | 2624 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `z5jt` | func | 1568 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `K0u8` | func | 775 | `(f64) -> (f64)` |
| `gQNd` | func | 2884 | `(i32) -> ()` |
| `Tzic` | func | 3008 | `() -> (i32)` |
| `PZS5` | func | 3483 | `(i32 i32) -> (i32 i32)` |
| `BxBL` | func | 1827 | `(i32) -> ()` |
| `ZDBJ` | func | 2483 | `(i32 i32) -> ()` |
| `Y7GW` | func | 2702 | `(i32 i32) -> (i32)` |
| `gc9D` | global | 2 | `` |
| `KwCZ` | func | 2704 | `(i32 i32) -> (i32)` |
| `NkEx` | func | 3577 | `() -> (i32)` |
| `GOHD` | func | 2246 | `(i32) -> (i32)` |
| `u2Hw` | func | 1805 | `(i32 i32) -> (i32)` |
| `jHJ3` | func | 1484 | `(i32) -> (i32)` |
| `xwxK` | func | 1697 | `(i32 i32) -> (i32)` |
| `NI6s` | func | 2088 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XREW` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `uw0i` | func | 2353 | `(i32 f64 f64 f64) -> (i32)` |
| `i4FL` | func | 1731 | `(i32 f64) -> (f64)` |
| `UuSf` | func | 2965 | `(i32) -> ()` |
| `HVuk` | func | 3439 | `(i32 i32) -> (i32)` |
| `qdjT` | func | 2912 | `(i32 i32) -> ()` |
| `cljj` | func | 2188 | `(i32) -> ()` |
| `c8gE` | func | 3497 | `(i32) -> (i32 i32)` |
| `x0Ia` | func | 3498 | `(i32) -> (i32 i32)` |
| `FXld` | func | 3482 | `(i32 i32) -> (i32 i32)` |
| `bNdW` | func | 3702 | `() -> (i32)` |
| `mYMg` | func | 2377 | `(i32 i32) -> (i32)` |
| `mdsY` | func | 2002 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RiaS` | func | 3282 | `(i32) -> (i32)` |
| `xO3z` | func | 3540 | `(i32 i32 i32 i32) -> ()` |
| `H9LN` | func | 2872 | `(i32) -> (i32)` |
| `S4LQ` | func | 2869 | `(i32) -> (i32)` |
| `m3vh` | func | 752 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `myby` | func | 2101 | `(i32 f64) -> (f64)` |
| `rDMH` | func | 1642 | `() -> (i32)` |
| `QpHZ` | func | 1363 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xC0W` | func | 2498 | `(i32 i32) -> (i32)` |
| `JMX5` | func | 2269 | `(i32) -> (i32)` |
| `vDmM` | func | 2889 | `(i32 i32) -> ()` |
| `a8LE` | func | 2811 | `(i32) -> (i32)` |
| `pW0U` | func | 2404 | `(i32 i32 f64) -> ()` |
| `Y3lW` | func | 1729 | `(i32 i32) -> (i32)` |
| `UcDf` | func | 3254 | `(i32) -> ()` |
| `PY87` | func | 3495 | `(i32) -> (i32 i32)` |
| `mNbS` | func | 2620 | `(i32 i32 i32 i32 i32) -> ()` |
| `EfsY` | func | 1683 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MYD7` | func | 2161 | `(i32 i32) -> ()` |
| `WTfW` | func | 2910 | `(i32) -> (i32)` |
| `gQAL` | func | 2108 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `FsPX` | func | 3673 | `(i32) -> (i32)` |
| `o5gG` | func | 2867 | `(i32) -> (i32)` |
| `Tm4P` | func | 2335 | `(i32 f64) -> (i32)` |
| `LdSq` | func | 2652 | `(i32 i32) -> ()` |
| `yTFS` | func | 1422 | `(i32 i32 i32) -> (i32)` |
| `o19D` | func | 3499 | `(i32) -> (i32 i32)` |
| `treo` | func | 2608 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z2jx` | func | 3474 | `(i32 i32 i32) -> (i32 i32)` |
| `Gc0Z` | func | 3512 | `() -> (i32 i32)` |
| `mou0` | func | 2873 | `(i32) -> (i32)` |
| `j7Os` | func | 2762 | `(i32) -> (f64)` |
| `x229` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ycIL` | func | 2800 | `(i32 i32) -> ()` |
| `mPgr` | func | 2887 | `(i32) -> (i32)` |
| `L65G` | func | 2909 | `(i32) -> (i32)` |
| `xgAE` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `PK9n` | func | 2025 | `(i32 i32) -> (i32)` |
| `Hamz` | func | 1476 | `(i32 i32 i32 i32) -> ()` |
| `ODYy` | func | 740 | `(i32 i32) -> (i32)` |
| `wmlK` | func | 2883 | `(i32 i32) -> ()` |
| `Luqx` | func | 2697 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `n2AX` | func | 2949 | `(i32 i32) -> ()` |
| `F0Ai` | func | 3617 | `(i32) -> ()` |
| `NzGn` | func | 3551 | `(i32 i32) -> ()` |
| `GLXd` | func | 1364 | `(i32 i32 i32 i32) -> (i32)` |
| `QURF` | func | 1591 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `vUpF` | func | 2890 | `(i32) -> (i32)` |
| `ff5X` | func | 2868 | `(i32) -> (i32)` |
| `rMBV` | func | 2900 | `(i32 i32) -> (i32)` |
| `I0zu` | func | 3701 | `() -> (i32)` |
| `Cc1F` | func | 3514 | `() -> (i32 i32)` |
| `wdID` | func | 2911 | `(i32) -> (i32)` |
| `SpRG` | func | 2741 | `(i32 i32) -> (i32)` |
| `LPxf` | func | 2870 | `(i32) -> (i32)` |
| `hvC6` | func | 3484 | `(i32 i32) -> (i32 i32)` |
| `Nx6p` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `cQqq` | func | 3232 | `(i32) -> (i32)` |
| `RON9` | func | 3511 | `() -> (i32 i32)` |
| `d3BB` | func | 1817 | `(i32 i32) -> ()` |
| `D9IC` | func | 3626 | `(i32) -> ()` |
| `WJIE` | global | 1 | `` |
| `KniP` | func | 842 | `(i32 i32 i32) -> (i32)` |
| `H6kX` | func | 2488 | `(i32 f64) -> (i32)` |
| `WFkK` | func | 2703 | `(i32 i32) -> (i32)` |
| `h3De` | func | 1561 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YaAL` | func | 3481 | `(i32 i32) -> (i32 i32)` |
| `YcQz` | func | 3007 | `(i32 i32) -> ()` |
| `aDeR` | func | 3243 | `(i32) -> (i32)` |
| `J0hX` | func | 1562 | `(i32 f64 f64) -> (i32)` |
| `XFY6` | func | 1716 | `(i32 i32) -> (i32)` |
| `Z70f` | func | 2154 | `(i32 i32 f64 f64 f64) -> ()` |
| `fDi5` | func | 2885 | `(i32 i32 i32) -> (i32)` |
| `jwnT` | func | 653 | `(i32 i32) -> (i32)` |
| `zTiN` | func | 2270 | `(i32 i32 i32 i32) -> ()` |
| `B4Hx` | func | 3452 | `(i32 i32) -> ()` |
| `XoDb` | func | 1250 | `(i32 i32) -> ()` |
| `PnqF` | func | 1639 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `EJHR` | func | 2847 | `(i32 i32) -> ()` |
| `jlWv` | func | 3210 | `(i32) -> (i32)` |
| `gkbZ` | func | 2582 | `(i32 f64) -> (i32)` |
| `rZBd` | func | 1588 | `(i32 i32) -> (i32)` |
| `UTFi` | func | 1399 | `(i32 i32 i32) -> ()` |
| `SFRu` | func | 2866 | `(i32) -> (i32)` |
| `zA9o` | func | 2127 | `(i32 i32 i32 i32) -> (i32)` |
| `ZWLl` | func | 2888 | `(i32) -> (i32)` |
| `S4Bh` | func | 3513 | `() -> (i32 i32)` |
| `GdsV` | func | 3550 | `(i32 i32 i32) -> ()` |
| `HZqo` | func | 2100 | `() -> (i32)` |
| `QoQp` | func | 2376 | `(i32 i32) -> ()` |
| `EncF` | func | 3674 | `(i32) -> ()` |
| `WfCx` | func | 3618 | `() -> ()` |
| `i95K` | func | 3303 | `(i32) -> (f64)` |
| `CtTm` | func | 3688 | `() -> (i32)` |
| `C4DI` | func | 1871 | `(i32 i32 i32 i32) -> (i32)` |
| `pQuS` | func | 3485 | `(i32 i32) -> (i32 i32)` |
| `e09C` | func | 3494 | `(i32) -> (i32 i32)` |
| `bznq` | func | 3668 | `() -> (f64)` |
| `HXWB` | func | 819 | `(i32 i32 i32 i32) -> (i32)` |
| `S7vH` | func | 1688 | `(i32 i32 i32 i32) -> (i32)` |
| `DLon` | func | 1441 | `(i32) -> (i32)` |
| `KC5a` | func | 3497 | `(i32) -> (i32 i32)` |
| `Mbvp` | func | 2701 | `(i32 i32) -> (i32)` |
| `k6ky` | func | 1462 | `(i32) -> ()` |
| `Ps1H` | func | 789 | `(i32 i32) -> (i32)` |
| `ftFq` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `O7Pt` | func | 2182 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `oyUn` | func | 2557 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XgiC` | func | 946 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `a9Wi` | func | 1467 | `(i32 i32) -> (i32)` |
| `OPgf` | func | 3473 | `(i32 i32 i32) -> (i32 i32)` |
| `qla6` | func | 2871 | `(i32) -> (i32)` |
| `rNBs` | func | 3496 | `(i32) -> (i32 i32)` |
| `jC1w` | func | 2173 | `(i32 i32) -> (i32)` |
| `uWvr` | func | 2309 | `(i32 i32) -> ()` |
| `Aa0X` | func | 2755 | `(i32 i32 i32 i32) -> (i32)` |
| `xVKl` | func | 636 | `(i32 i32 i32) -> (i32)` |
| `yJB2` | func | 3461 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `NhIm` | func | 1665 | `(i32 i32 i32 i32) -> ()` |
| `lBTz` | func | 1513 | `(i32 i32 i32) -> (i32)` |
| `jLvO` | func | 2801 | `(i32 i32) -> ()` |
| `Usg3` | func | 2460 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 839 · max 839
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3383080, `i32` = i32.const 3383908

## Functions

- 3,402 bodies · 4,746,803 code bytes · avg 1.4 KB
- instruction scan: 3,402 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 130 |
| <= 128 bytes | 284 |
| <= 256 bytes | 440 |
| <= 512 bytes | 810 |
| <= 1024 bytes | 687 |
| <= 2048 bytes | 481 |
| <= 4096 bytes | 208 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,498 | 90,819 | local.get×26711, i32.const×9980, i32.load×5720, local.set×4979, local.tee×4710 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 16 | `(i32 i32 i32 i32) -> ()` | 95 | 19,455 | 8,369 | local.get×2383, i32.const×1366, local.set×444, i64.store×398, end×358 |
| 20 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,293 | 19,177 | local.get×5399, i32.const×2124, local.set×1046, br_if×1044, i32.load×942 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 226 | `(i32 i32) -> ()` | 10 | 39,074 | 18,885 | local.get×6688, i32.load×1844, i32.const×1411, end×1198, i32.add×1075 |
| 248 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 828 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1863 | `(i32 i32) -> (i32)` | 180 | 65,115 | 23,160 | local.get×7983, i32.const×2780, i64.store×2612, i64.load×1554, i64.const×1278 |
| 2330 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2813 | `(i32 i32) -> ()` | 406 | 150,035 | 67,217 | local.get×19305, i32.const×8365, local.set×3976, i32.load×3249, end×2889 |
| 3345 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3346 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3367 | `(i32 i32) -> ()` | 157 | 35,406 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 632,652 |
| `i32.const` | 266,893 |
| `local.tee` | 114,249 |
| `local.set` | 110,973 |
| `i32.load` | 108,349 |
| `i32.add` | 102,196 |
| `end` | 93,011 |
| `br_if` | 76,573 |
| `i32.store` | 54,343 |
| `block` | 43,777 |
| `i64.store` | 39,041 |
| `i64.const` | 37,909 |
| `if` | 35,514 |
| `call` | 35,014 |
| `i64.load` | 28,923 |
| `i32.sub` | 27,858 |
| `br` | 27,248 |
| `i32.eqz` | 23,503 |
| `i32.and` | 20,208 |
| `select` | 19,628 |
| `i32.load8_u` | 19,432 |
| `i32.ne` | 19,035 |
| `i32.shl` | 18,819 |
| `i32.eq` | 16,859 |
| `i32.store8` | 15,110 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,402/3,402 (degraded: 0)
