# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `6mv4m.1f885a5a` · analyzed 2026-12-22T06:32:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.966c3d3577ff8d6c6fe5.wasm
> 6,212,793 bytes (5.9 MB) · sha256 `c401bbddc6d462cc…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,404 / 397 |
| Exports / imports | 185 / 398 |
| Code bytes (function bodies) | 4,775,155 (4.6 MB) |
| Total local variables | 36,260 |
| Instructions (scanable bodies) | 2,233,331 |
| Data segments / bytes | 4,327 / 1,383,094 |
| Element segments / entries | 1 / 908 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `b89fc02aca9185e5.13269` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,468 | 3404 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,823 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,781,397 | 3404 |
| 11 | data | 1,418,091 | 4327 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `jkRl.wEJ8` | memory | `[128..14648]` |
| 0 | `jkRl.bBDY` | func | `(i32) -> (i32)` |
| 1 | `jkRl.Ot1R` | func | `(i32) -> (f64)` |
| 2 | `jkRl.aliW` | func | `(i32) -> (i32)` |
| 3 | `jkRl.wp8u` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `jkRl.iUZl` | func | `(i32) -> (i32)` |
| 5 | `jkRl.KQ09` | func | `(i32) -> ()` |
| 6 | `jkRl.Gvvu` | func | `(i32 i32) -> ()` |
| 7 | `jkRl.kfjv` | func | `(i32 i32) -> ()` |
| 8 | `jkRl.jIag` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `jkRl.s7Sa` | func | `(i32 i32) -> (i32)` |
| 10 | `jkRl.kt9P` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `jkRl.R2k0` | func | `(i32 i32) -> (i32)` |
| 12 | `jkRl.tBhe` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `jkRl.cQy9` | func | `(i32) -> (i32)` |
| 14 | `jkRl.ul36` | func | `(i32 i32) -> (i32)` |
| 15 | `jkRl.on55` | func | `(i32 i32) -> (i32)` |
| 16 | `jkRl.qxAV` | func | `(i32 i32) -> ()` |
| 17 | `jkRl.IQe1` | func | `(i32) -> (i32)` |
| 18 | `jkRl.Mjky` | func | `(i32) -> (i32)` |
| 19 | `jkRl.KUFC` | func | `(i32) -> (i32)` |
| 20 | `jkRl.ptEh` | func | `(i32 i32) -> (i32)` |
| 21 | `jkRl.lNE3` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `jkRl.IHyy` | func | `(i32 i32 i32) -> ()` |
| 23 | `jkRl.dXGR` | func | `(i32 i32) -> (i32)` |
| 24 | `jkRl.VZFg` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `jkRl.Tiv4` | func | `(i32) -> (i32)` |
| 26 | `jkRl.Yft6` | func | `(i32) -> (i32)` |
| 27 | `jkRl.sF6v` | func | `(i32) -> (i32)` |
| 28 | `jkRl.FSKk` | func | `(i32) -> (i32)` |
| 29 | `jkRl.QVSa` | func | `(i32) -> (i32)` |
| 30 | `jkRl.LMP0` | func | `(i32) -> (i32)` |
| 31 | `jkRl.XgXF` | func | `() -> (i32)` |
| 32 | `jkRl.fGvu` | func | `(i32 i32 i32) -> ()` |
| 33 | `jkRl.Q5sj` | func | `(i32 i32) -> (i32)` |
| 34 | `jkRl.Kqdp` | func | `(i32) -> (i32)` |
| 35 | `jkRl.mJMP` | func | `(i32) -> (i32)` |
| 36 | `jkRl.yfL2` | func | `(i32) -> ()` |
| 37 | `jkRl.XbKU` | func | `(i32) -> (i32)` |
| 38 | `jkRl.L0jz` | func | `(i32) -> (i32)` |
| 39 | `jkRl.hL3t` | func | `(i32) -> ()` |
| 40 | `jkRl.KAE8` | func | `(i32 i32) -> ()` |
| 41 | `jkRl.YftZ` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `jkRl.aNwU` | func | `(i32) -> ()` |
| 43 | `jkRl.deaM` | func | `(i32) -> ()` |
| 44 | `jkRl.Exxk` | func | `() -> (i32)` |
| 45 | `jkRl.IF2c` | func | `(i32 i32) -> (i32)` |
| 46 | `jkRl.jwSH` | func | `(i32 i32) -> (i32)` |
| 47 | `jkRl.lF9b` | func | `(i32) -> (i32)` |
| 48 | `jkRl.asi6` | func | `(i32) -> (i32)` |
| 49 | `jkRl.dIfl` | func | `(i32) -> (i32)` |
| 50 | `jkRl.mNxL` | func | `(i32 i32) -> ()` |
| 51 | `jkRl.pbFd` | func | `(i32) -> (i32)` |
| 52 | `jkRl.qwAc` | func | `(i32) -> ()` |
| 53 | `jkRl.qiOF` | func | `(i32 i32) -> (i32)` |
| 54 | `jkRl.gXCb` | func | `(i32) -> (i32)` |
| 55 | `jkRl.cxst` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `jkRl.t7Ff` | func | `(i32) -> (i32)` |
| 57 | `jkRl.GAm6` | func | `(i32 i32) -> ()` |
| 58 | `jkRl.oHVb` | func | `(i32 i32) -> (i32)` |
| 59 | `jkRl.r3Px` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `jkRl.cRkF` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `jkRl.DbwY` | func | `(i32) -> ()` |
| 62 | `jkRl.oxzm` | func | `(i32 i32 i32) -> ()` |
| 63 | `jkRl.u6Id` | func | `(i32 i32) -> ()` |
| 64 | `jkRl.KQ2g` | func | `(i32) -> (i32)` |
| 65 | `jkRl.LGrm` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `jkRl.sBgD` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `jkRl.Wh1s` | func | `(i32) -> ()` |
| 68 | `jkRl.JNCM` | func | `(i32 i32 i32) -> ()` |
| 69 | `jkRl.S0Gk` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `jkRl.AYuW` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `jkRl.aoPn` | func | `(i32 i32 f64) -> ()` |
| 72 | `jkRl.Prx9` | func | `(i32) -> (i32)` |
| 73 | `jkRl.CqsP` | func | `(i32 i32) -> ()` |
| 74 | `jkRl.zyQY` | func | `(i32 i32 i32) -> ()` |
| 75 | `jkRl.Vfps` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `jkRl.RU9s` | func | `(i32 i32) -> ()` |
| 77 | `jkRl.fS97` | func | `(i32 i32 i32) -> ()` |
| 78 | `jkRl.iKmk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `jkRl.XIar` | func | `(i32) -> ()` |
| 80 | `jkRl.aAhr` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `jkRl.vPJP` | func | `(i32 i32 i32) -> ()` |
| 82 | `jkRl.iLkD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `jkRl.rnVZ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `jkRl.EhT7` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `jkRl.SFiJ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `jkRl.zqG3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `jkRl.XUOz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `jkRl.neGh` | func | `(i32 i32 i32) -> ()` |
| 89 | `jkRl.jNjH` | func | `(i32) -> ()` |
| 90 | `jkRl.yrCj` | func | `(i32) -> (i32)` |
| 91 | `jkRl.u5B9` | func | `(i32 i32) -> (i32)` |
| 92 | `jkRl.Trng` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `jkRl.N9zr` | func | `(i32 i32 i32) -> ()` |
| 94 | `jkRl.y14w` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `jkRl.xFIg` | func | `() -> (f64)` |
| 96 | `jkRl.r1DE` | func | `() -> (f64)` |
| 97 | `jkRl.gd1z` | func | `(i32 i32) -> ()` |
| 98 | `jkRl.n4t1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `jkRl.UJkQ` | func | `(i32) -> (i32)` |
| 100 | `jkRl.YeEF` | func | `(i32) -> (i32)` |
| 101 | `jkRl.Py2w` | func | `(i32) -> (i32)` |
| 102 | `jkRl.CvFm` | func | `() -> (i32)` |
| 103 | `jkRl.mrtm` | func | `() -> (i32)` |
| 104 | `jkRl.d6iQ` | func | `() -> (i32)` |
| 105 | `jkRl.SyDw` | func | `() -> (i32)` |
| 106 | `jkRl.hHun` | func | `(i32 i32) -> (i32)` |
| 107 | `jkRl.xmsd` | func | `(i32) -> ()` |
| 108 | `jkRl.b7UH` | func | `(i32 i32) -> (i32)` |
| 109 | `jkRl.bwGf` | func | `(i32) -> (i32)` |
| 110 | `jkRl.VRpr` | func | `() -> (f64)` |
| 111 | `jkRl.Cmwc` | func | `(i32 i32) -> (i32)` |
| 112 | `jkRl.ApAL` | func | `(i32) -> (i32)` |
| 113 | `jkRl.MvX5` | func | `(i32 i32) -> ()` |
| 114 | `jkRl.xgV2` | func | `(i32 i32) -> ()` |
| 115 | `jkRl.l053` | func | `(i32 i32) -> ()` |
| 116 | `jkRl.N3LD` | func | `(i32 f32) -> ()` |
| 117 | `jkRl.BcAw` | func | `(i32 f32) -> ()` |
| 118 | `jkRl.yOcp` | func | `(i32 i32) -> ()` |
| 119 | `jkRl.j0fK` | func | `(i32 i32) -> ()` |
| 120 | `jkRl.foSg` | func | `(i32 i32) -> ()` |
| 121 | `jkRl.dEJp` | func | `(i32 i32) -> ()` |
| 122 | `jkRl.caBw` | func | `(i32 i32 i32) -> ()` |
| 123 | `jkRl.VFYb` | func | `(i32 i32) -> (i32)` |
| 124 | `jkRl.loE8` | func | `(i32 i32) -> (i32)` |
| 125 | `jkRl.GFN4` | func | `(i32 i32) -> ()` |
| 126 | `jkRl.dVte` | func | `(i32 i32) -> ()` |
| 127 | `jkRl.Oees` | func | `(i32 i32) -> ()` |
| 128 | `jkRl.jjsa` | func | `(i32 i32) -> ()` |
| 129 | `jkRl.PaDm` | func | `(i32 f64) -> ()` |
| 130 | `jkRl.FZOf` | func | `(i32 f64) -> ()` |
| 131 | `jkRl.J8hM` | func | `(i32 i32) -> ()` |
| 132 | `jkRl.Vkby` | func | `(i32 i32 i32) -> ()` |
| 133 | `jkRl.wxJt` | func | `(i32 i32) -> ()` |
| 134 | `jkRl.e8P2` | func | `(i32 i32) -> (i32)` |
| 135 | `jkRl.gxKt` | func | `(i32 i32 i32) -> ()` |
| 136 | `jkRl.CURi` | func | `(i32 i32 i32) -> ()` |
| 137 | `jkRl.yBxH` | func | `(i32 i32) -> (i32)` |
| 138 | `jkRl.RAlE` | func | `(i32 i32) -> (i32)` |
| 139 | `jkRl.xkc2` | func | `(i32 i32 i32) -> ()` |
| 140 | `jkRl.gIhf` | func | `(i32 i32 i32) -> ()` |
| 141 | `jkRl.Uqm8` | func | `(i32 i32) -> (i32)` |
| 142 | `jkRl.GFT3` | func | `(i32) -> (i32)` |
| 143 | `jkRl.mWbz` | func | `(i32) -> (i32)` |
| 144 | `jkRl.PxGj` | func | `(i32 i32) -> ()` |
| 145 | `jkRl.lmZJ` | func | `(i32 i32) -> ()` |
| 146 | `jkRl.x43A` | func | `(i32 i32) -> ()` |
| 147 | `jkRl.gOul` | func | `(i32 i32) -> ()` |
| 148 | `jkRl.taW6` | func | `(i32 i32) -> ()` |
| 149 | `jkRl.EO86` | func | `(i32 i32) -> ()` |
| 150 | `jkRl.QRiV` | func | `(i32 i32) -> ()` |
| 151 | `jkRl.IL1b` | func | `(i32 f64) -> ()` |
| 152 | `jkRl.dMJR` | func | `(i32 i32) -> ()` |
| 153 | `jkRl.z4hs` | func | `(i32 i32) -> ()` |
| 154 | `jkRl.ZyDE` | func | `(i32 i32) -> ()` |
| 155 | `jkRl.q7RN` | func | `(i32 i32) -> ()` |
| 156 | `jkRl.Jmjj` | func | `(i32 i32) -> ()` |
| 157 | `jkRl.KBuX` | func | `(i32 i32) -> ()` |
| 158 | `jkRl.PE23` | func | `(i32 i32) -> ()` |
| 159 | `jkRl.EQ0k` | func | `(i32 i32) -> ()` |
| 160 | `jkRl.ORnf` | func | `(i32 i32) -> ()` |
| 161 | `jkRl.yBwJ` | func | `(i32 i32 i32) -> ()` |
| 162 | `jkRl.dlpn` | func | `(i32 i32 i32) -> ()` |
| 163 | `jkRl.lSge` | func | `(i32 i32) -> (i32)` |
| 164 | `jkRl.wHfz` | func | `(i32 i32) -> ()` |
| 165 | `jkRl.J82z` | func | `(i32 i32) -> ()` |
| 166 | `jkRl.uNzB` | func | `(i32 f64) -> ()` |
| 167 | `jkRl.hbdp` | func | `(i32 i32) -> ()` |
| 168 | `jkRl.AgoT` | func | `(i32 i32) -> ()` |
| 169 | `jkRl.lcXo` | func | `(i32 i32) -> ()` |
| 170 | `jkRl.okYc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `jkRl.Sw9K` | func | `(i32 i32) -> ()` |
| 172 | `jkRl.JnjF` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `jkRl.n0GZ` | func | `(i32 f64) -> ()` |
| 174 | `jkRl.rnGh` | func | `(i32 f64) -> ()` |
| 175 | `jkRl.mjay` | func | `(i32 f64) -> ()` |
| 176 | `jkRl.fEUt` | func | `(i32 f64) -> ()` |
| 177 | `jkRl.lqYY` | func | `(i32 i32) -> ()` |
| 178 | `jkRl.RsnN` | func | `(i32 i32) -> ()` |
| 179 | `jkRl.uiqV` | func | `(i32 i32) -> ()` |
| 180 | `jkRl.HjLB` | func | `(i32 i32) -> ()` |
| 181 | `jkRl.gjjS` | func | `(i32 i32) -> ()` |
| 182 | `jkRl.mI5L` | func | `(i32 i32 i32) -> ()` |
| 183 | `jkRl.eIoE` | func | `(i32 i32) -> ()` |
| 184 | `jkRl.Dj9j` | func | `(i32 f32) -> ()` |
| 185 | `jkRl.MLED` | func | `(i32 i32) -> ()` |
| 186 | `jkRl.Fgw2` | func | `(i32 i32) -> ()` |
| 187 | `jkRl.Bbvm` | func | `(i32 i32) -> ()` |
| 188 | `jkRl.VZHk` | func | `(i32 i32) -> ()` |
| 189 | `jkRl.Ec17` | func | `(i32 i32) -> ()` |
| 190 | `jkRl.IyeC` | func | `(i32 i32) -> ()` |
| 191 | `jkRl.h6Fn` | func | `(i32 i32) -> ()` |
| 192 | `jkRl.OJs9` | func | `(i32 i32) -> ()` |
| 193 | `jkRl.iTbk` | func | `(i32 i32) -> ()` |
| 194 | `jkRl.DKHB` | func | `(i32 i32) -> ()` |
| 195 | `jkRl.UIIL` | func | `(i32 i32) -> ()` |
| 196 | `jkRl.RlLw` | func | `(i32 i32) -> ()` |
| 197 | `jkRl.j1hm` | func | `(i32 i32) -> (i32)` |
| 198 | `jkRl.VEBH` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `jkRl.a9Tw` | func | `(i32 i32) -> ()` |
| 200 | `jkRl.YMjm` | func | `(i32 i32 i32) -> ()` |
| 201 | `jkRl.BCn4` | func | `(i32 i32) -> (i32)` |
| 202 | `jkRl.cq30` | func | `(i32) -> (i32)` |
| 203 | `jkRl.mWw6` | func | `(i32 i32) -> ()` |
| 204 | `jkRl.Sznt` | func | `(i32 i32) -> ()` |
| 205 | `jkRl.KVd3` | func | `(i32 i32) -> ()` |
| 206 | `jkRl.lWXX` | func | `(i32 i32) -> ()` |
| 207 | `jkRl.e3Ef` | func | `(i32 i32) -> ()` |
| 208 | `jkRl.ws06` | func | `(i32 i32) -> ()` |
| 209 | `jkRl.xExt` | func | `(i32 i32) -> ()` |
| 210 | `jkRl.zzzf` | func | `(i32 i32) -> ()` |
| 211 | `jkRl.WRCq` | func | `(i32) -> (i32)` |
| 212 | `jkRl.rHA4` | func | `(i32 i32 i32) -> ()` |
| 213 | `jkRl.Xpea` | func | `(i32 i32) -> ()` |
| 214 | `jkRl.GR1A` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `jkRl.mUTi` | func | `(i32 i32) -> ()` |
| 216 | `jkRl.kTWa` | func | `(i32) -> ()` |
| 217 | `jkRl.Gr91` | func | `(i32 i32) -> ()` |
| 218 | `jkRl.jm2R` | func | `(i32) -> (i32)` |
| 219 | `jkRl.nIWx` | func | `(i32 i32 i32) -> ()` |
| 220 | `jkRl.rA1p` | func | `(i32 i32) -> ()` |
| 221 | `jkRl.lvQ9` | func | `(i32 i32) -> ()` |
| 222 | `jkRl.t7Xz` | func | `(i32 i32) -> ()` |
| 223 | `jkRl.cbpl` | func | `(i32 i32) -> ()` |
| 224 | `jkRl.oyRT` | func | `(i32 i32) -> (i32)` |
| 225 | `jkRl.h4nd` | func | `(i32 i32) -> ()` |
| 226 | `jkRl.A8p7` | func | `(i32 i32) -> ()` |
| 227 | `jkRl.HtId` | func | `(i32 i32) -> ()` |
| 228 | `jkRl.bmxs` | func | `(i32 i32) -> ()` |
| 229 | `jkRl.DYOk` | func | `(i32 i32) -> ()` |
| 230 | `jkRl.iSUw` | func | `(i32 i32) -> ()` |
| 231 | `jkRl.pV8f` | func | `(i32 i32) -> ()` |
| 232 | `jkRl.ZsfD` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `jkRl.Flxe` | func | `(i32) -> (i32)` |
| 234 | `jkRl.R3bm` | func | `(i32) -> ()` |
| 235 | `jkRl.wuRE` | func | `(i32 f64) -> ()` |
| 236 | `jkRl.kaZi` | func | `(i32 i32) -> ()` |
| 237 | `jkRl.usSt` | func | `(i32 i32) -> ()` |
| 238 | `jkRl.cOoJ` | func | `(i32 i32 i32) -> ()` |
| 239 | `jkRl.Y04N` | func | `(i32 i32) -> (i32)` |
| 240 | `jkRl.IMmG` | func | `(i32 i32) -> ()` |
| 241 | `jkRl.QuVv` | func | `(i32 i32) -> ()` |
| 242 | `jkRl.TzUR` | func | `(i32 i32) -> ()` |
| 243 | `jkRl.KJZq` | func | `(i32 i32 i32) -> ()` |
| 244 | `jkRl.SfaS` | func | `(i32 i32) -> ()` |
| 245 | `jkRl.wSO8` | func | `(i32 i32) -> ()` |
| 246 | `jkRl.aePn` | func | `(i32 i32) -> ()` |
| 247 | `jkRl.ZtPI` | func | `(i32 i32 i32) -> ()` |
| 248 | `jkRl.lIK9` | func | `(i32 i32) -> ()` |
| 249 | `jkRl.OyzW` | func | `(i32 i32) -> ()` |
| 250 | `jkRl.odYu` | func | `(i32 i32 i32) -> ()` |
| 251 | `jkRl.fwAd` | func | `(i32 i32) -> (i32)` |
| 252 | `jkRl.qF2d` | func | `(i32 i32) -> ()` |
| 253 | `jkRl.PIku` | func | `(i32 i32 i32) -> ()` |
| 254 | `jkRl.Xff4` | func | `(i32 i32) -> ()` |
| 255 | `jkRl.bItZ` | func | `(i32 f64) -> ()` |
| 256 | `jkRl.QTE0` | func | `(i32 i32) -> ()` |
| 257 | `jkRl.FmHv` | func | `(i32 f64) -> ()` |
| 258 | `jkRl.agMZ` | func | `(i32 i32 i32) -> ()` |
| 259 | `jkRl.FN1K` | func | `(i32 i32) -> ()` |
| 260 | `jkRl.aEC0` | func | `(i32 i32 i32) -> ()` |
| 261 | `jkRl.Jp7Q` | func | `(i32 i32) -> ()` |
| 262 | `jkRl.jA4G` | func | `(i32 i32) -> ()` |
| 263 | `jkRl.ZBsg` | func | `(i32 i32) -> ()` |
| 264 | `jkRl.bsEM` | func | `(i32 i32 i32) -> ()` |
| 265 | `jkRl.MdBV` | func | `(i32 i32) -> ()` |
| 266 | `jkRl.PG1g` | func | `(i32 i32) -> ()` |
| 267 | `jkRl.Zq2v` | func | `(i32 i32) -> ()` |
| 268 | `jkRl.KN3e` | func | `(i32 i32) -> ()` |
| 269 | `jkRl.b7zT` | func | `(i32 f32) -> ()` |
| 270 | `jkRl.NeaW` | func | `(i32 f32) -> ()` |
| 271 | `jkRl.pd4F` | func | `(i32 i32) -> ()` |
| 272 | `jkRl.Q2KS` | func | `(i32 i32) -> ()` |
| 273 | `jkRl.IPzm` | func | `(i32 i32) -> ()` |
| 274 | `jkRl.cXZ6` | func | `(i32 i32) -> ()` |
| 275 | `jkRl.axBT` | func | `(i32 i32) -> ()` |
| 276 | `jkRl.iuBj` | func | `(i32 i32) -> ()` |
| 277 | `jkRl.XITE` | func | `(i32 i32) -> ()` |
| 278 | `jkRl.H5Sx` | func | `(i32 i32) -> ()` |
| 279 | `jkRl.MamA` | func | `(i32 i32) -> ()` |
| 280 | `jkRl.ITsl` | func | `(i32 i32) -> ()` |
| 281 | `jkRl.LQxd` | func | `(i32 i32) -> ()` |
| 282 | `jkRl.FUGo` | func | `(i32 i32) -> ()` |
| 283 | `jkRl.pYys` | func | `(i32 i32) -> ()` |
| 284 | `jkRl.T4tP` | func | `(i32 i32) -> ()` |
| 285 | `jkRl.WDi7` | func | `(i32 i32) -> ()` |
| 286 | `jkRl.GYNC` | func | `(i32 i32) -> ()` |
| 287 | `jkRl.xfMn` | func | `(i32 i32) -> ()` |
| 288 | `jkRl.eTFJ` | func | `(i32 i32) -> ()` |
| 289 | `jkRl.utgA` | func | `(i32 i32 i32) -> ()` |
| 290 | `jkRl.Puse` | func | `(i32 i32 i32) -> ()` |
| 291 | `jkRl.yYiC` | func | `(i32 i32) -> ()` |
| 292 | `jkRl.snLI` | func | `(i32 i32) -> ()` |
| 293 | `jkRl.qYJ5` | func | `(i32 i32) -> ()` |
| 294 | `jkRl.imVe` | func | `(i32 i32) -> ()` |
| 295 | `jkRl.e44h` | func | `(i32 i32) -> ()` |
| 296 | `jkRl.eOxF` | func | `(i32 i32) -> ()` |
| 297 | `jkRl.y0vU` | func | `(i32 i32) -> ()` |
| 298 | `jkRl.unZD` | func | `(i32 i32) -> ()` |
| 299 | `jkRl.lqKL` | func | `(i32 i32) -> ()` |
| 300 | `jkRl.wdXI` | func | `(i32 i32) -> ()` |
| 301 | `jkRl.yE37` | func | `(i32 i32) -> ()` |
| 302 | `jkRl.a2du` | func | `(i32 i32) -> (i32)` |
| 303 | `jkRl.aoRz` | func | `(i32 i32) -> ()` |
| 304 | `jkRl.HaEu` | func | `(i32 i32 i32) -> ()` |
| 305 | `jkRl.NmFT` | func | `(i32 i32) -> ()` |
| 306 | `jkRl.rXMv` | func | `(i32 i32) -> ()` |
| 307 | `jkRl.Dwi4` | func | `(i32 i32) -> ()` |
| 308 | `jkRl.doZu` | func | `(i32 i32 i32) -> ()` |
| 309 | `jkRl.qrwo` | func | `(i32 i32) -> (i32)` |
| 310 | `jkRl.TroO` | func | `(i32 i32 i32) -> ()` |
| 311 | `jkRl.QERs` | func | `(i32 i32 i32) -> ()` |
| 312 | `jkRl.GDK7` | func | `(i32 i32) -> ()` |
| 313 | `jkRl.mO4C` | func | `(i32 i32) -> ()` |
| 314 | `jkRl.dpko` | func | `(i32 i32) -> ()` |
| 315 | `jkRl.KrC3` | func | `(i32 i32) -> ()` |
| 316 | `jkRl.pgoP` | func | `(i32 i32) -> (i32)` |
| 317 | `jkRl.aRFd` | func | `(i32) -> (i32)` |
| 318 | `jkRl.I1Kt` | func | `(i32) -> (i32)` |
| 319 | `jkRl.Q7KL` | func | `(i32) -> (i32)` |
| 320 | `jkRl.GN4c` | func | `(i32) -> (i32)` |
| 321 | `jkRl.Tfa8` | func | `(i32) -> (i32)` |
| 322 | `jkRl.gvw4` | func | `(i32) -> (i32)` |
| 323 | `jkRl.GHiQ` | func | `(i32) -> (i32)` |
| 324 | `jkRl.WHXi` | func | `(i32) -> (i32)` |
| 325 | `jkRl.Vp8Y` | func | `(i32) -> (i32)` |
| 326 | `jkRl.jYCX` | func | `(i32) -> (i32)` |
| 327 | `jkRl.k9Hj` | func | `(i32) -> (i32)` |
| 328 | `jkRl.wvpY` | func | `(i32) -> (i32)` |
| 329 | `jkRl.Xbpp` | func | `(i32) -> (i32)` |
| 330 | `jkRl.ss1i` | func | `(i32) -> (i32)` |
| 331 | `jkRl.xRJo` | func | `(i32) -> (f64)` |
| 332 | `jkRl.c0Ni` | func | `(i32) -> (f64)` |
| 333 | `jkRl.jt7F` | func | `(i32) -> (i32)` |
| 334 | `jkRl.iZnG` | func | `(i32) -> (f64)` |
| 335 | `jkRl.lIwz` | func | `(i32) -> (i32)` |
| 336 | `jkRl.N7kx` | func | `(i32) -> (i32)` |
| 337 | `jkRl.XMf5` | func | `(i32) -> (i32)` |
| 338 | `jkRl.xlVe` | func | `(i32) -> (i32)` |
| 339 | `jkRl.CuED` | func | `(i32) -> (i32)` |
| 340 | `jkRl.Okee` | func | `(i32) -> (i32)` |
| 341 | `jkRl.KRHo` | func | `(i32) -> (i32)` |
| 342 | `jkRl.MyH9` | func | `(i32) -> (i32)` |
| 343 | `jkRl.tO0Z` | func | `(i32) -> (i32)` |
| 344 | `jkRl.lH3k` | func | `(i32) -> (i32)` |
| 345 | `jkRl.NNqs` | func | `(i32) -> (i32)` |
| 346 | `jkRl.RBeA` | func | `(i32) -> (i32)` |
| 347 | `jkRl.DOjY` | func | `(i32) -> (i32)` |
| 348 | `jkRl.ZoNj` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `jkRl.qt8E` | func | `() -> (i32)` |
| 350 | `jkRl.Moa5` | func | `(i32 i32) -> ()` |
| 351 | `jkRl.gZmX` | func | `(i32 i32 i32) -> ()` |
| 352 | `jkRl.eW4u` | func | `(i32 i32 i32) -> ()` |
| 353 | `jkRl.ITc8` | func | `(i32 i32) -> (i32)` |
| 354 | `jkRl.rofR` | func | `(i32) -> (i32)` |
| 355 | `jkRl.qnoY` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `jkRl.q8EZ` | func | `(i32) -> ()` |
| 357 | `jkRl.QpBS` | func | `(i32) -> (i32)` |
| 358 | `jkRl.VBSo` | func | `(i32 i32) -> ()` |
| 359 | `jkRl.c6yC` | func | `(i32) -> (i32)` |
| 360 | `jkRl.d9Bo` | func | `(i32) -> (i32)` |
| 361 | `jkRl.WXVE` | func | `(i32) -> (i32)` |
| 362 | `jkRl.zMHj` | func | `(i32) -> (i32)` |
| 363 | `jkRl.Z5Qi` | func | `(i32) -> (i32)` |
| 364 | `jkRl.iO0g` | func | `(i32 i32) -> ()` |
| 365 | `jkRl.K01i` | func | `(i32 i32) -> ()` |
| 366 | `jkRl.xCS4` | func | `(i32 i32) -> ()` |
| 367 | `jkRl.iKgr` | func | `(i32 i32) -> ()` |
| 368 | `jkRl.y9Ho` | func | `(i32 i32) -> ()` |
| 369 | `jkRl.RCEC` | func | `(i32 i32) -> ()` |
| 370 | `jkRl.iVzX` | func | `(i32 i32) -> ()` |
| 371 | `jkRl.Loy6` | func | `(i32 i32 i32) -> ()` |
| 372 | `jkRl.y1LE` | func | `(i32 i32) -> ()` |
| 373 | `jkRl.meBX` | func | `(i32 i32) -> (i32)` |
| 374 | `jkRl.vIGb` | func | `(i32) -> (i32)` |
| 375 | `jkRl.AIGe` | func | `(i32) -> (i32)` |
| 376 | `jkRl.FCtU` | func | `(i32 i32) -> ()` |
| 377 | `jkRl.toKM` | func | `(i32) -> (i32)` |
| 378 | `jkRl.SAkA` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `jkRl.dBRe` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `jkRl.i1iC` | func | `(i32 i32) -> ()` |
| 381 | `jkRl.cxH9` | func | `(i32) -> (i32)` |
| 382 | `jkRl.O7lI` | func | `(i32) -> (i32)` |
| 383 | `jkRl.Q6jY` | func | `(i32) -> (i32)` |
| 384 | `jkRl.s4M1` | func | `(i32) -> (i32)` |
| 385 | `jkRl.Jk8Y` | func | `(i32) -> (i32)` |
| 386 | `jkRl.RfB5` | func | `(i32) -> (i32)` |
| 387 | `jkRl.euGg` | func | `(i32 i32) -> ()` |
| 388 | `jkRl.B1Ot` | func | `(i32 i32) -> (i32)` |
| 389 | `jkRl.Uao1` | func | `(i32 i32) -> (i32)` |
| 390 | `jkRl.xDCp` | func | `(i32 i32) -> (i32)` |
| 391 | `jkRl.hjqW` | func | `(i32 i32) -> (i32)` |
| 392 | `jkRl.Qeft` | func | `(i32 i32) -> (i32)` |
| 393 | `jkRl.Munk` | func | `(i32 i32) -> (i32)` |
| 394 | `jkRl.LmGh` | func | `(f64) -> (i32)` |
| 395 | `jkRl.Qtbu` | func | `(i32 i32) -> (i32)` |
| 396 | `jkRl.wSt4` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ISlk` | func | 1752 | `(i32 i32 i32 i32) -> ()` |
| `dWuc` | func | 3575 | `(i32) -> (i32 i32)` |
| `zvew` | func | 2778 | `(i32 i32) -> (i32)` |
| `bD4D` | func | 1028 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `uE8M` | func | 2951 | `(i32) -> (i32)` |
| `GMH4` | func | 2889 | `(i32) -> (i32)` |
| `ZxMd` | func | 3782 | `() -> (i32)` |
| `rhgt` | func | 3557 | `(i32 i32) -> (i32 i32)` |
| `hQn3` | func | 3788 | `() -> (i32)` |
| `gZWh` | func | 2679 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iGGw` | func | 1074 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nXtT` | func | 2943 | `(i32) -> (f64)` |
| `LtTF` | func | 2414 | `(i32 f64) -> (i32)` |
| `iKYN` | func | 2964 | `(i32 i32 i32) -> (i32)` |
| `k5uN` | func | 3077 | `(i32 i32) -> ()` |
| `dkQM` | func | 1964 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WMB5` | func | 2967 | `(i32) -> (i32)` |
| `icIT` | func | 738 | `(i32 i32) -> (i32)` |
| `Rewl` | func | 1513 | `(i32 i32 i32) -> (i32)` |
| `Rxe5` | func | 2990 | `(i32) -> (i32)` |
| `v6RI` | func | 2966 | `(i32) -> (i32)` |
| `PkGb` | func | 1658 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `s56s` | func | 2085 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qaOs` | func | 1046 | `(i32 i32) -> (i32)` |
| `is6J` | func | 2868 | `(i32 i32 f64) -> ()` |
| `uxc2` | func | 3514 | `(i32 i32) -> (i32)` |
| `KUHl` | func | 3783 | `(f64) -> (f64)` |
| `T0aR` | func | 2926 | `(i32 i32) -> ()` |
| `I6ss` | func | 2192 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `OElM` | func | 1560 | `(i32 i32) -> (i32)` |
| `MbsU` | func | 1778 | `(i32 i32 i32 i32) -> (i32)` |
| `xUxE` | func | 2270 | `(i32) -> ()` |
| `Mcex` | func | 924 | `(i32 i32 i32) -> (i32)` |
| `Zk38` | func | 1460 | `(i32 i32 i32 i32) -> (i32)` |
| `DEQB` | func | 2938 | `() -> (i32)` |
| `go7y` | func | 3332 | `(i32) -> ()` |
| `YeX1` | func | 1917 | `(i32 f64 f64 f64) -> (i32)` |
| `ccvQ` | func | 2689 | `(i32 i32 i32 i32 i32) -> ()` |
| `ceEV` | func | 3589 | `() -> (i32 i32)` |
| `BhN9` | func | 3380 | `(i32) -> (f64)` |
| `ATjZ` | func | 1913 | `(i32 i32) -> ()` |
| `G8ue` | func | 3055 | `(i32) -> ()` |
| `w5cR` | func | 3155 | `(i32 i32) -> ()` |
| `OkEX` | func | 3562 | `(i32 i32) -> (i32 i32)` |
| `LWxm` | func | 2989 | `(i32) -> (i32)` |
| `KcXh` | func | 3549 | `(i32 i32 i32) -> (i32 i32)` |
| `keq8` | func | 3626 | `(i32 i32 i32) -> ()` |
| `joQ7` | func | 3310 | `(i32) -> (i32)` |
| `LlWX` | func | 1804 | `(i32 i32) -> (i32)` |
| `j96J` | func | 1822 | `(i32 f64) -> (f64)` |
| `UT07` | func | 2968 | `(i32 i32) -> ()` |
| `wW7k` | func | 3574 | `(i32) -> (i32 i32)` |
| `El8b` | func | 2623 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `V67G` | func | 838 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VyO6` | func | 2386 | `(i32 i32) -> ()` |
| `aMhQ` | func | 1589 | `(i32 i32) -> (i32)` |
| `lfSe` | func | 2111 | `(i32 i32) -> (i32)` |
| `V1SR` | func | 3756 | `(i32) -> ()` |
| `vUXe` | func | 2452 | `(i32 i32) -> (i32)` |
| `eULl` | func | 3294 | `(i32) -> (i32)` |
| `aiQP` | func | 906 | `(i32 i32 i32 i32) -> (i32)` |
| `HxJm` | func | 2842 | `(i32) -> (f64)` |
| `L8Qv` | func | 3561 | `(i32 i32) -> (i32 i32)` |
| `E7Vk` | func | 2550 | `(i32 f64) -> (i32)` |
| `Q0Qh` | func | 2095 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xOBc` | func | 3560 | `(i32 i32) -> (i32 i32)` |
| `TeAB` | func | 2813 | `(i32 i32) -> (i32)` |
| `Trmr` | global | 2 | `` |
| `KH8i` | func | 3549 | `(i32 i32 i32) -> (i32 i32)` |
| `ifKe` | func | 3588 | `() -> (i32 i32)` |
| `j7DS` | func | 1819 | `(i32 i32) -> (i32)` |
| `Jcs8` | func | 2692 | `(i32 i32) -> ()` |
| `Zir0` | func | 2947 | `(i32) -> (i32)` |
| `z3mP` | func | 3571 | `(i32) -> (i32 i32)` |
| `Ur4I` | func | 721 | `(i32 i32 i32) -> (i32)` |
| `T8x1` | func | 2980 | `(i32 i32) -> (i32)` |
| `Ptnd` | func | 1947 | `(i32 i32 i32 i32 i32) -> ()` |
| `V5Ko` | func | 1683 | `(i32) -> (i32)` |
| `UAXn` | func | 1492 | `(i32 i32 i32) -> ()` |
| `ah9h` | func | 2832 | `(i32 i32 i32 i32) -> (i32)` |
| `e2ls` | func | 2945 | `(i32) -> (i32)` |
| `gEoS` | func | 2475 | `(i32 i32 f64) -> ()` |
| `wfdI` | func | 1345 | `(i32 i32) -> ()` |
| `wxzn` | func | 2867 | `(i32) -> (i32)` |
| `m1tD` | func | 2326 | `(i32) -> (i32)` |
| `pNF6` | func | 2780 | `(i32 i32) -> (i32)` |
| `hUem` | global | 1 | `` |
| `IGHr` | func | 3772 | `() -> (i32)` |
| `zgI0` | func | 1603 | `(i32 i32 i32) -> (i32)` |
| `OQot` | func | 2598 | `(i32 i32) -> (i32)` |
| `iHPb` | func | 2969 | `(i32) -> (i32)` |
| `BImC` | func | 911 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `OFsX` | func | 2238 | `(i32 i32 f64 f64 f64) -> ()` |
| `FIl2` | func | 1784 | `(i32 i32) -> (i32)` |
| `BYea` | func | 3549 | `(i32 i32 i32) -> (i32 i32)` |
| `zAk0` | func | 3587 | `() -> (i32 i32)` |
| `NNoQ` | func | 1678 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RFg1` | func | 2346 | `(i32) -> (i32)` |
| `qC2M` | func | 560 | `(i32 f64 i32) -> (i32)` |
| `kyyQ` | func | 3321 | `(i32) -> (i32)` |
| `x9KF` | func | 2721 | `(i32 i32) -> ()` |
| `QUnG` | func | 3558 | `(i32 i32) -> (i32 i32)` |
| `kkRH` | func | 1857 | `(i32 i32 i32 i32) -> (i32)` |
| `IxNI` | func | 1097 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `gNYK` | func | 1818 | `(i32 i32) -> (i32)` |
| `IpxI` | func | 2948 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `kzzN` | func | 3572 | `(i32) -> (i32 i32)` |
| `eobb` | func | 2777 | `(i32 i32) -> (i32)` |
| `tZlY` | func | 2451 | `(i32 i32) -> ()` |
| `Wp5A` | func | 2952 | `(i32) -> (i32)` |
| `DeHx` | func | 3170 | `(i32 i32) -> ()` |
| `A2BH` | func | 2185 | `(i32 f64) -> (f64)` |
| `fk0g` | func | 1652 | `(i32 f64 f64) -> (i32)` |
| `boTM` | func | 2963 | `(i32) -> ()` |
| `CUGI` | func | 2978 | `(i32) -> (i32)` |
| `PcFq` | func | 1651 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `irmH` | func | 2979 | `(i32 i32) -> (i32)` |
| `aQY6` | func | 2211 | `(i32 i32 i32 i32) -> (i32)` |
| `if8Q` | func | 3750 | `() -> (f64)` |
| `VB1S` | func | 2927 | `(i32) -> (i32)` |
| `nS1b` | func | 1963 | `(i32 i32 i32 i32) -> (i32)` |
| `czLT` | func | 1459 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `nsm7` | func | 3710 | `(i32) -> ()` |
| `Ybvw` | func | 2172 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MCMV` | func | 2779 | `(i32 i32) -> (i32)` |
| `gbab` | func | 1728 | `() -> (i32)` |
| `kLwk` | func | 868 | `(i32) -> (i32)` |
| `hDEH` | func | 2651 | `(i32 f64) -> (i32)` |
| `AWXF` | func | 3522 | `(i32 i32 i32 i32) -> (i32)` |
| `z6No` | func | 3614 | `(i32 i32 i32 i32) -> ()` |
| `iknQ` | func | 3573 | `(i32) -> (i32 i32)` |
| `PxLK` | func | 3548 | `(i32 i32 i32) -> (i32 i32)` |
| `LDmM` | func | 2184 | `() -> (i32)` |
| `g6Qv` | func | 3686 | `(i32 i32 i32) -> ()` |
| `Pv8j` | func | 2043 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `vHRk` | func | 1126 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o22w` | func | 3787 | `() -> (i32)` |
| `LAjR` | func | 2244 | `(i32 i32) -> ()` |
| `tMWH` | func | 2562 | `(i32 i32) -> (i32)` |
| `iZNV` | func | 1900 | `(i32 i32) -> (i32)` |
| `dbIr` | func | 3528 | `(i32 i32) -> ()` |
| `RoeU` | func | 1999 | `(i32) -> ()` |
| `Mo2l` | func | 1723 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NCFz` | func | 2962 | `(i32 i32) -> ()` |
| `kQ9T` | func | 1543 | `(i32) -> (i32)` |
| `Y7ld` | func | 3696 | `(i32) -> ()` |
| `WJeM` | func | 3698 | `() -> ()` |
| `GMei` | func | 3549 | `(i32 i32 i32) -> (i32 i32)` |
| `i2y0` | func | 2949 | `(i32) -> (i32)` |
| `xr33` | func | 1075 | `(i32 i32) -> (i32)` |
| `TQHI` | func | 2431 | `(i32 f64 f64 f64) -> (i32)` |
| `gWA4` | func | 1675 | `(i32 i32) -> (i32)` |
| `IKC6` | func | 1534 | `(i32) -> (i32)` |
| `hBXX` | func | 3570 | `(i32) -> (i32 i32)` |
| `TT7K` | func | 2946 | `(i32) -> (i32)` |
| `Phka` | func | 2526 | `(i32) -> (i32)` |
| `pQE1` | func | 3707 | `(i32) -> ()` |
| `tS8R` | func | 3559 | `(i32 i32) -> (i32 i32)` |
| `XbjL` | func | 3286 | `(i32) -> (i32)` |
| `FFxL` | func | 1344 | `(i32 i32) -> (i32)` |
| `EN4B` | func | 2258 | `(i32 i32) -> (i32)` |
| `h0ug` | func | 3361 | `(i32) -> (i32)` |
| `ivjG` | func | 2988 | `(i32) -> (i32)` |
| `FiE3` | func | 3173 | `(i32 i32 i32) -> (i32)` |
| `jNTg` | func | 3019 | `(i32 i32) -> ()` |
| `twQG` | func | 3624 | `(i32 i32 i32) -> (i32)` |
| `Jugu` | func | 876 | `(i32 i32) -> (i32)` |
| `cyQe` | func | 2347 | `(i32 i32 i32 i32) -> ()` |
| `UCaN` | func | 2950 | `(i32) -> (i32)` |
| `rWsT` | func | 2944 | `(i32) -> (i32)` |
| `YDA6` | func | 2991 | `(i32 i32) -> ()` |
| `pjAB` | func | 1833 | `(i32 i32 i32) -> (i32)` |
| `GsXa` | func | 3652 | `() -> (i32)` |
| `WNXj` | func | 826 | `(i32 i32) -> (i32)` |
| `UN5x` | func | 3493 | `() -> ()` |
| `yOcH` | func | 3078 | `() -> (i32)` |
| `NTz5` | func | 3755 | `(i32) -> (i32)` |
| `Guij` | func | 2265 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `NGrv` | func | 3563 | `(i32 i32) -> (i32 i32)` |
| `VLlz` | func | 3037 | `(i32) -> ()` |
| `nndf` | func | 1771 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ACLL` | func | 2833 | `(i32 i32) -> ()` |
| `veLj` | func | 1885 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yPfm` | func | 1556 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 909 · max 909
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2602648, `i32` = i32.const 2603636

## Functions

- 3,404 bodies · 4,775,155 code bytes · avg 1.4 KB
- instruction scan: 3,404 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 120 |
| <= 128 bytes | 298 |
| <= 256 bytes | 444 |
| <= 512 bytes | 785 |
| <= 1024 bytes | 696 |
| <= 2048 bytes | 479 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 42 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 204 | 199,495 | 90,281 | local.get×26575, i32.const×9965, i32.load×5686, local.set×4948, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,294 | 52,641 | local.get×14865, i32.const×6208, i32.add×3096, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,719 | 20,714 | local.get×5775, i32.const×2159, local.set×1137, local.tee×1003, i32.load×932 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 139 | 43,121 | 20,282 | local.get×5409, i32.const×2291, local.tee×1209, i32.add×1045, local.set×1037 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,674 | 16,389 | local.get×4649, i32.const×2253, i32.load×1015, i32.add×768, local.set×735 |
| 6 | `(i32 i32) -> ()` | 92 | 28,711 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,892 | 10,712 | local.get×2958, i32.const×1514, local.set×729, i32.add×604, local.tee×513 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,901 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 19 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 23 | `(i32 i32) -> ()` | 83 | 31,369 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 176 | 41,437 | 18,601 | local.get×5261, i32.const×2117, local.set×1038, br_if×937, i32.load×918 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 88 | `(i32 i32) -> (i32)` | 71 | 24,518 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 222 | `(i32 i32) -> ()` | 10 | 39,624 | 19,151 | local.get×6792, i32.load×1878, i32.const×1412, end×1217, i32.add×1086 |
| 249 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 831 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1861 | `(i32 i32) -> (i32)` | 179 | 55,147 | 19,950 | local.get×6672, i32.const×2555, i64.store×2017, i64.const×1127, i64.load×1110 |
| 2314 | `(i32 i32) -> ()` | 112 | 41,558 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2803 | `(i32 i32) -> ()` | 405 | 145,450 | 65,238 | local.get×18706, i32.const×8143, local.set×3870, i32.load×3167, end×2828 |
| 3338 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3339 | `(i32 i32) -> ()` | 81 | 38,616 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3363 | `(i32 i32) -> ()` | 157 | 35,185 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDist
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 638,598 |
| `i32.const` | 269,210 |
| `local.tee` | 116,305 |
| `local.set` | 112,381 |
| `i32.load` | 107,932 |
| `i32.add` | 102,342 |
| `end` | 93,113 |
| `br_if` | 75,641 |
| `i32.store` | 54,067 |
| `block` | 43,615 |
| `i64.store` | 39,315 |
| `i64.const` | 37,376 |
| `call` | 35,823 |
| `if` | 35,713 |
| `i64.load` | 28,877 |
| `i32.sub` | 28,313 |
| `br` | 27,141 |
| `i32.eqz` | 22,840 |
| `select` | 20,597 |
| `i32.and` | 19,738 |
| `i32.load8_u` | 19,621 |
| `i32.shl` | 18,823 |
| `i32.ne` | 18,787 |
| `i32.eq` | 16,548 |
| `i32.store8` | 15,612 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,404/3,404 (degraded: 0)
