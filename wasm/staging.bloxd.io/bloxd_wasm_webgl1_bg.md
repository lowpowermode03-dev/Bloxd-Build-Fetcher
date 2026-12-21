# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `6mv4m.1f885a5a` · analyzed 2026-12-22T06:34:24+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.747a43cb062f2f85c0ba.wasm
> 5,406,131 bytes (5.2 MB) · sha256 `fdac81676394e1b2…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 288 |
| Exports / imports | 182 / 289 |
| Code bytes (function bodies) | 4,451,464 (4.2 MB) |
| Total local variables | 33,896 |
| Instructions (scanable bodies) | 2,084,626 |
| Data segments / bytes | 4,555 / 900,542 |
| Element segments / entries | 1 / 795 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `d8a71da0597cf271.11440` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,605 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,239 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,457 | 182 |
| 9 | element | 1,597 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,457,312 | 3178 |
| 11 | data | 937,343 | 4555 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `XLfg.TIYV` | memory | `[128..14648]` |
| 0 | `XLfg.boyg` | func | `(i32) -> (f64)` |
| 1 | `XLfg.wVPf` | func | `(i32) -> (i32)` |
| 2 | `XLfg.FMFr` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `XLfg.RnRh` | func | `(i32) -> (i32)` |
| 4 | `XLfg.n7M4` | func | `(i32) -> ()` |
| 5 | `XLfg.IKmd` | func | `(i32 i32) -> ()` |
| 6 | `XLfg.jwEQ` | func | `(i32 i32) -> ()` |
| 7 | `XLfg.ezjA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `XLfg.SvpO` | func | `(i32 i32) -> (i32)` |
| 9 | `XLfg.kAni` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `XLfg.Rdte` | func | `(i32 i32) -> (i32)` |
| 11 | `XLfg.Izoa` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `XLfg.Mnyc` | func | `(i32) -> (i32)` |
| 13 | `XLfg.hB88` | func | `(i32 i32) -> (i32)` |
| 14 | `XLfg.GZii` | func | `(i32 i32) -> (i32)` |
| 15 | `XLfg.hSvS` | func | `(i32 i32) -> ()` |
| 16 | `XLfg.hu27` | func | `(i32) -> (i32)` |
| 17 | `XLfg.YQAi` | func | `(i32) -> (i32)` |
| 18 | `XLfg.tGeN` | func | `(i32) -> (i32)` |
| 19 | `XLfg.NOvZ` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `XLfg.p86w` | func | `(i32) -> ()` |
| 21 | `XLfg.kXOP` | func | `(i32 i32) -> ()` |
| 22 | `XLfg.wMWV` | func | `(i32 i32) -> ()` |
| 23 | `XLfg.eHSu` | func | `(i32 i32) -> (i32)` |
| 24 | `XLfg.pHOr` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `XLfg.RYIt` | func | `(i32) -> (i32)` |
| 26 | `XLfg.iXKC` | func | `() -> (f64)` |
| 27 | `XLfg.Maeq` | func | `(i32 i32) -> ()` |
| 28 | `XLfg.Vq6a` | func | `(i32) -> (i32)` |
| 29 | `XLfg.y7oE` | func | `(i32) -> (i32)` |
| 30 | `XLfg.gDQE` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `XLfg.wL9G` | func | `(i32) -> (i32)` |
| 32 | `XLfg.cbqQ` | func | `(i32) -> (i32)` |
| 33 | `XLfg.ZFFe` | func | `(i32) -> (i32)` |
| 34 | `XLfg.UlBT` | func | `(i32 i32) -> (i32)` |
| 35 | `XLfg.EA3d` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `XLfg.EuG1` | func | `(i32) -> (i32)` |
| 37 | `XLfg.xohm` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `XLfg.syvX` | func | `(i32) -> (i32)` |
| 39 | `XLfg.pMEx` | func | `(i32 i32) -> ()` |
| 40 | `XLfg.CJ6q` | func | `(i32 i32) -> (i32)` |
| 41 | `XLfg.FKFK` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `XLfg.BDEO` | func | `(i32) -> (i32)` |
| 43 | `XLfg.qf3y` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `XLfg.OZYw` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `XLfg.oyz1` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `XLfg.pdny` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `XLfg.EnUi` | func | `() -> (i32)` |
| 48 | `XLfg.LviR` | func | `(i32) -> ()` |
| 49 | `XLfg.ntSu` | func | `(i32 i32 i32) -> ()` |
| 50 | `XLfg.XQMG` | func | `(i32 i32) -> ()` |
| 51 | `XLfg.yu6k` | func | `(i32 i32) -> ()` |
| 52 | `XLfg.ngVu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `XLfg.DeRg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `XLfg.b7Um` | func | `(i32 f32 f32) -> ()` |
| 55 | `XLfg.EYxK` | func | `(i32 f32 f32) -> ()` |
| 56 | `XLfg.FfDW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `XLfg.gCS2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `XLfg.SfFR` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `XLfg.PgfD` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `XLfg.eQAc` | func | `(i32 i32 i32) -> ()` |
| 61 | `XLfg.RcdA` | func | `(i32 i32 i32) -> ()` |
| 62 | `XLfg.V69R` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `XLfg.ySsJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `XLfg.U40C` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `XLfg.xK2V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `XLfg.q7Wk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `XLfg.v3TS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `XLfg.itZZ` | func | `(i32) -> (i32)` |
| 69 | `XLfg.ojTg` | func | `(i32) -> ()` |
| 70 | `XLfg.bkrs` | func | `(i32) -> (i32)` |
| 71 | `XLfg.DAJU` | func | `(i32 i32) -> (i32)` |
| 72 | `XLfg.rvwH` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `XLfg.zj1E` | func | `(i32 i32 i32) -> ()` |
| 74 | `XLfg.ZDuN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `XLfg.oHlj` | func | `() -> (f64)` |
| 76 | `XLfg.x2Ob` | func | `() -> (f64)` |
| 77 | `XLfg.QqFa` | func | `(i32 i32) -> ()` |
| 78 | `XLfg.Zvge` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `XLfg.vPEX` | func | `(i32 i32 i32) -> ()` |
| 80 | `XLfg.mjQN` | func | `(i32 i32 i32) -> ()` |
| 81 | `XLfg.e9yV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `XLfg.dDoO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `XLfg.OIXI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `XLfg.rcvI` | func | `(i32 i32) -> ()` |
| 85 | `XLfg.Icnn` | func | `(i32 i32) -> ()` |
| 86 | `XLfg.UopG` | func | `(i32 i32 i32) -> ()` |
| 87 | `XLfg.xkl1` | func | `(i32 i32 i32) -> ()` |
| 88 | `XLfg.qAJ2` | func | `(i32) -> (i32)` |
| 89 | `XLfg.bNtL` | func | `(i32 i32) -> ()` |
| 90 | `XLfg.B5qK` | func | `(i32 i32) -> ()` |
| 91 | `XLfg.uhNi` | func | `(i32 i32 i32) -> ()` |
| 92 | `XLfg.IrOW` | func | `(i32 i32 i32) -> ()` |
| 93 | `XLfg.zoMv` | func | `(i32) -> (i32)` |
| 94 | `XLfg.JnNg` | func | `(i32) -> (i32)` |
| 95 | `XLfg.TifT` | func | `(i32 i32) -> (i32)` |
| 96 | `XLfg.jCkG` | func | `(i32 i32) -> (i32)` |
| 97 | `XLfg.EJfQ` | func | `(i32 i32) -> ()` |
| 98 | `XLfg.mBPw` | func | `(i32 i32) -> ()` |
| 99 | `XLfg.YMBO` | func | `(i32 i32 i32) -> ()` |
| 100 | `XLfg.Pf4G` | func | `(i32 i32 i32) -> ()` |
| 101 | `XLfg.cKHT` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `XLfg.yDi5` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `XLfg.R1bV` | func | `(i32 i32 f32) -> ()` |
| 104 | `XLfg.h2Eh` | func | `(i32 i32 f32) -> ()` |
| 105 | `XLfg.yzgM` | func | `(i32 i32 i32) -> ()` |
| 106 | `XLfg.na6y` | func | `(i32 i32 i32) -> ()` |
| 107 | `XLfg.ZrMo` | func | `(i32 i32 i32) -> ()` |
| 108 | `XLfg.RndO` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `XLfg.uEbI` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `XLfg.sKH3` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `XLfg.o8O2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `XLfg.J5nW` | func | `(i32 i32) -> ()` |
| 113 | `XLfg.L3Yi` | func | `(i32 i32) -> ()` |
| 114 | `XLfg.sS2o` | func | `(i32 i32) -> ()` |
| 115 | `XLfg.aqkk` | func | `(i32 i32) -> ()` |
| 116 | `XLfg.OFp0` | func | `(i32) -> (i32)` |
| 117 | `XLfg.c4Xd` | func | `(i32) -> (i32)` |
| 118 | `XLfg.SL1g` | func | `(i32) -> (i32)` |
| 119 | `XLfg.L29I` | func | `(i32) -> (i32)` |
| 120 | `XLfg.uwNG` | func | `(i32 i32) -> ()` |
| 121 | `XLfg.PpYv` | func | `(i32 i32) -> ()` |
| 122 | `XLfg.owwr` | func | `(i32 i32) -> ()` |
| 123 | `XLfg.CPsk` | func | `(i32 i32) -> ()` |
| 124 | `XLfg.fbHM` | func | `(i32 i32) -> (i32)` |
| 125 | `XLfg.JyKT` | func | `(i32 i32) -> (i32)` |
| 126 | `XLfg.K680` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `XLfg.NHNi` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `XLfg.zGSx` | func | `(i32) -> (i32)` |
| 129 | `XLfg.I9Ui` | func | `(i32) -> (i32)` |
| 130 | `XLfg.agdT` | func | `(i32 i32) -> ()` |
| 131 | `XLfg.V5JJ` | func | `(i32 i32) -> ()` |
| 132 | `XLfg.Foiy` | func | `(i32) -> (i32)` |
| 133 | `XLfg.zWVw` | func | `(i32 i32) -> ()` |
| 134 | `XLfg.fmSN` | func | `(i32 i32) -> ()` |
| 135 | `XLfg.XhZq` | func | `(i32 i32 i32) -> ()` |
| 136 | `XLfg.xzFS` | func | `(i32 i32 i32) -> ()` |
| 137 | `XLfg.wxAl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `XLfg.iy8J` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `XLfg.avE6` | func | `(i32 i32) -> ()` |
| 140 | `XLfg.xcp5` | func | `(i32 i32 i32) -> ()` |
| 141 | `XLfg.nrjr` | func | `(i32 i32 i32) -> ()` |
| 142 | `XLfg.cRIG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `XLfg.sDbG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `XLfg.CkQQ` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `XLfg.tpDm` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `XLfg.PHNi` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `XLfg.izmM` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `XLfg.L5P6` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `XLfg.HKAq` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `XLfg.ctL3` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `XLfg.waIa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `XLfg.lUi2` | func | `(i32) -> (i32)` |
| 153 | `XLfg.Kx58` | func | `(i32) -> (i32)` |
| 154 | `XLfg.Sp4A` | func | `(i32) -> (i32)` |
| 155 | `XLfg.XwGw` | func | `(i32) -> (i32)` |
| 156 | `XLfg.wcFg` | func | `() -> (i32)` |
| 157 | `XLfg.I2dT` | func | `() -> (i32)` |
| 158 | `XLfg.JY8Q` | func | `() -> (i32)` |
| 159 | `XLfg.UqZo` | func | `() -> (i32)` |
| 160 | `XLfg.nZFW` | func | `(i32 i32) -> (i32)` |
| 161 | `XLfg.niP4` | func | `(i32) -> ()` |
| 162 | `XLfg.Vq4A` | func | `(i32 i32) -> (i32)` |
| 163 | `XLfg.VX7S` | func | `(i32) -> (i32)` |
| 164 | `XLfg.a50I` | func | `(i32) -> (i32)` |
| 165 | `XLfg.VLJW` | func | `(i32 i32) -> ()` |
| 166 | `XLfg.B7bJ` | func | `(i32) -> (i32)` |
| 167 | `XLfg.qlNx` | func | `(i32 i32) -> ()` |
| 168 | `XLfg.YvkJ` | func | `(i32) -> (i32)` |
| 169 | `XLfg.wDQP` | func | `(i32) -> (i32)` |
| 170 | `XLfg.k0Rh` | func | `(i32) -> ()` |
| 171 | `XLfg.JYER` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `XLfg.fn1e` | func | `(i32) -> (i32)` |
| 173 | `XLfg.EOhp` | func | `(i32) -> (i32)` |
| 174 | `XLfg.fnqS` | func | `(i32 i32) -> (i32)` |
| 175 | `XLfg.xp1T` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `XLfg.zfIA` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `XLfg.HWC3` | func | `(i32) -> (i32)` |
| 178 | `XLfg.k3LS` | func | `(i32) -> (i32)` |
| 179 | `XLfg.mkX0` | func | `(i32) -> (i32)` |
| 180 | `XLfg.RHeU` | func | `(i32) -> ()` |
| 181 | `XLfg.ez9M` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `XLfg.Z2Mm` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `XLfg.idQ3` | func | `(i32 i32) -> ()` |
| 184 | `XLfg.ZUzd` | func | `(i32 i32 i32) -> ()` |
| 185 | `XLfg.oJb0` | func | `(i32 i32) -> ()` |
| 186 | `XLfg.ybKc` | func | `(i32 i32 i32) -> ()` |
| 187 | `XLfg.D6Sh` | func | `(i32 i32) -> ()` |
| 188 | `XLfg.KW8W` | func | `(i32 i32) -> ()` |
| 189 | `XLfg.g1dA` | func | `(i32 i32) -> ()` |
| 190 | `XLfg.jTaN` | func | `(i32 i32) -> ()` |
| 191 | `XLfg.IALZ` | func | `(i32) -> (i32)` |
| 192 | `XLfg.PmaU` | func | `(i32 i32) -> (i32)` |
| 193 | `XLfg.Pimv` | func | `(i32) -> ()` |
| 194 | `XLfg.WbAM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `XLfg.Cksa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `XLfg.CATT` | func | `(i32 i32) -> ()` |
| 197 | `XLfg.J8Um` | func | `(i32 i32) -> ()` |
| 198 | `XLfg.sr4w` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `XLfg.osUw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `XLfg.pPyj` | func | `(i32 f32) -> ()` |
| 201 | `XLfg.MrfQ` | func | `(i32 f32) -> ()` |
| 202 | `XLfg.HYdp` | func | `(i32 i32) -> ()` |
| 203 | `XLfg.MmVS` | func | `(i32 i32) -> ()` |
| 204 | `XLfg.RmRt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `XLfg.uUPh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `XLfg.DkKm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `XLfg.qgqM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `XLfg.ZZ7I` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `XLfg.s6Sg` | func | `(i32) -> (i32)` |
| 210 | `XLfg.cG4F` | func | `(i32) -> (i32)` |
| 211 | `XLfg.IfAf` | func | `(i32 i32 i32) -> ()` |
| 212 | `XLfg.ZHGl` | func | `(i32 i32 i32) -> ()` |
| 213 | `XLfg.huRU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `XLfg.YDUB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `XLfg.RpXA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `XLfg.XAII` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `XLfg.JUOm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `XLfg.K4SX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `XLfg.hKpo` | func | `(i32 i32) -> ()` |
| 220 | `XLfg.lyLx` | func | `(i32 i32) -> ()` |
| 221 | `XLfg.bQkd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `XLfg.G5X2` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `XLfg.XEdT` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `XLfg.ExTB` | func | `(i32) -> (i32)` |
| 225 | `XLfg.Uxpb` | func | `(i32) -> (i32)` |
| 226 | `XLfg.Vtcw` | func | `(i32 i32) -> ()` |
| 227 | `XLfg.t9aQ` | func | `(i32 i32) -> ()` |
| 228 | `XLfg.tPic` | func | `(i32 i32 i32) -> ()` |
| 229 | `XLfg.GP49` | func | `(i32 i32 i32) -> ()` |
| 230 | `XLfg.VRWh` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `XLfg.FVtS` | func | `(i32) -> (i32)` |
| 232 | `XLfg.y3DJ` | func | `(i32) -> (i32)` |
| 233 | `XLfg.vFSr` | func | `(i32 i32) -> ()` |
| 234 | `XLfg.HEID` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `XLfg.OT7V` | func | `(i32 i32) -> ()` |
| 236 | `XLfg.HyTc` | func | `(i32 i32) -> ()` |
| 237 | `XLfg.juyn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `XLfg.w3bt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `XLfg.UT35` | func | `(i32 i32 i32) -> ()` |
| 240 | `XLfg.O98T` | func | `(i32 i32 i32) -> ()` |
| 241 | `XLfg.l5P1` | func | `(i32 i32) -> ()` |
| 242 | `XLfg.c4OB` | func | `(i32 i32) -> ()` |
| 243 | `XLfg.kZQ9` | func | `(i32 i32) -> ()` |
| 244 | `XLfg.TSZU` | func | `(i32 i32) -> ()` |
| 245 | `XLfg.MfHF` | func | `(i32 i32) -> ()` |
| 246 | `XLfg.FSni` | func | `(i32 i32) -> ()` |
| 247 | `XLfg.sibc` | func | `(i32 f32 f32) -> ()` |
| 248 | `XLfg.AwNT` | func | `(i32 f32 f32) -> ()` |
| 249 | `XLfg.ZlVK` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `XLfg.gHVC` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `XLfg.ZeSq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `XLfg.Jpm3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `XLfg.C0he` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `XLfg.Vn9N` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `XLfg.S07k` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `XLfg.lzUi` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `XLfg.Mk2z` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `XLfg.aEyZ` | func | `(i32 i32) -> ()` |
| 259 | `XLfg.qAfE` | func | `(i32 i32) -> ()` |
| 260 | `XLfg.vsbs` | func | `(i32 i32) -> ()` |
| 261 | `XLfg.PU5M` | func | `(i32 i32) -> ()` |
| 262 | `XLfg.Bjiz` | func | `(i32 i32) -> ()` |
| 263 | `XLfg.otvI` | func | `(i32 i32) -> ()` |
| 264 | `XLfg.mNDN` | func | `(i32 i32) -> ()` |
| 265 | `XLfg.PvTy` | func | `(i32 i32) -> ()` |
| 266 | `XLfg.jPxB` | func | `(i32) -> (i32)` |
| 267 | `XLfg.dGNh` | func | `(i32) -> (i32)` |
| 268 | `XLfg.wzGX` | func | `(i32) -> (i32)` |
| 269 | `XLfg.tHNf` | func | `(i32) -> (i32)` |
| 270 | `XLfg.aUs5` | func | `(i32) -> ()` |
| 271 | `XLfg.J15P` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `XLfg.jLSY` | func | `(i32) -> ()` |
| 273 | `XLfg.faqC` | func | `(i32) -> (i32)` |
| 274 | `XLfg.baDA` | func | `(i32) -> (i32)` |
| 275 | `XLfg.GIR9` | func | `(i32 i32) -> ()` |
| 276 | `XLfg.M6wh` | func | `(i32) -> ()` |
| 277 | `XLfg.M4t9` | func | `(i32 i32) -> ()` |
| 278 | `XLfg.b9Si` | func | `(i32) -> (i32)` |
| 279 | `XLfg.EESu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `XLfg.S7Op` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `XLfg.OIQ2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `XLfg.Yamd` | func | `(i32 i32) -> (i32)` |
| 283 | `XLfg.RKZR` | func | `(i32 i32) -> (i32)` |
| 284 | `XLfg.bjLp` | func | `(i32 i32) -> (i32)` |
| 285 | `XLfg.Wwuz` | func | `(f64) -> (i32)` |
| 286 | `XLfg.g5pr` | func | `(i32 i32) -> (i32)` |
| 287 | `XLfg.CWvS` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Xnck` | func | 2770 | `(i32) -> ()` |
| `Bnte` | func | 2893 | `(i32 i32 i32) -> (i32)` |
| `A4Yr` | func | 1747 | `(i32 i32 i32 i32) -> (i32)` |
| `WX22` | func | 2191 | `(i32 f64 f64 f64) -> (i32)` |
| `IyS0` | func | 2701 | `(i32 i32) -> ()` |
| `Bmli` | func | 735 | `(f64) -> (f64)` |
| `mbOk` | func | 1382 | `(i32 i32) -> (i32)` |
| `moPq` | func | 3424 | `() -> (f64)` |
| `W7Cz` | func | 2684 | `(i32) -> (i32)` |
| `hiYB` | func | 2712 | `(i32 i32) -> (i32)` |
| `YuZn` | func | 614 | `(i32 i32) -> (i32)` |
| `yj06` | func | 1701 | `(i32 f64 f64 f64) -> (i32)` |
| `eEOf` | func | 3429 | `(i32) -> (i32)` |
| `M9EE` | func | 2697 | `(i32) -> ()` |
| `mg8I` | func | 1655 | `(i32 i32 i32 i32) -> (i32)` |
| `ZGom` | func | 2723 | `(i32) -> (i32)` |
| `YD30` | func | 3335 | `() -> (i32)` |
| `S8U5` | func | 2809 | `() -> (i32)` |
| `QMFA` | func | 1951 | `(i32 f64) -> (f64)` |
| `qxoS` | func | 1588 | `(i32 i32) -> (i32)` |
| `RJzb` | func | 2722 | `(i32) -> (i32)` |
| `kabe` | func | 2611 | `(i32) -> (i32)` |
| `xjxU` | func | 982 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dn7r` | func | 3253 | `(i32 i32) -> (i32 i32)` |
| `jeZd` | func | 2755 | `(i32 i32) -> ()` |
| `Tmqy` | func | 701 | `(i32 i32) -> (i32)` |
| `Qx2c` | func | 2631 | `(i32) -> (i32)` |
| `jP7f` | func | 1621 | `(i32 f64) -> (f64)` |
| `CWX4` | func | 2663 | `(i32 i32) -> ()` |
| `xJkN` | func | 2321 | `(i32 f64) -> (i32)` |
| `LeAa` | func | 1471 | `(i32 f64 f64) -> (i32)` |
| `DN72` | func | 1697 | `(i32 i32) -> ()` |
| `gkCz` | func | 2696 | `(i32 i32) -> ()` |
| `KHZP` | func | 2212 | `(i32 i32) -> (i32)` |
| `OeRF` | func | 1290 | `(i32 i32 i32 i32) -> (i32)` |
| `Flik` | func | 1470 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `cx5J` | func | 2686 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `e1l3` | func | 795 | `(i32 i32 i32) -> (i32)` |
| `i3df` | func | 1674 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vTld` | func | 3007 | `(i32) -> (i32)` |
| `jOnD` | func | 3264 | `(i32) -> (i32 i32)` |
| `k8az` | func | 2711 | `(i32) -> (i32)` |
| `Q7Gm` | func | 2237 | `(i32 i32 f64) -> ()` |
| `rw3w` | func | 3277 | `() -> (i32 i32)` |
| `kUu8` | func | 2612 | `(i32 i32 f64) -> ()` |
| `RL7p` | func | 3276 | `() -> (i32 i32)` |
| `iBnH` | func | 2566 | `(i32 i32) -> (i32)` |
| `GaaK` | func | 2589 | `(i32) -> (f64)` |
| `wtCK` | func | 2453 | `(i32 i32) -> ()` |
| `Y77e` | func | 2005 | `(i32 i32 f64 f64 f64) -> ()` |
| `Fz8D` | func | 1881 | `(i32 i32) -> (i32)` |
| `NieL` | func | 746 | `(i32 i32) -> (i32)` |
| `Cb5O` | func | 3261 | `(i32) -> (i32 i32)` |
| `Ujsb` | func | 3430 | `(i32) -> ()` |
| `Egcd` | func | 2529 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ouOB` | func | 3381 | `(i32) -> ()` |
| `I7XF` | func | 1289 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `XkMz` | func | 3265 | `(i32) -> (i32 i32)` |
| `ml2B` | func | 3456 | `() -> (i32)` |
| `OUDM` | func | 3309 | `(i32 i32) -> ()` |
| `dAtm` | func | 2147 | `(i32 i32) -> ()` |
| `Y18C` | func | 2211 | `(i32 i32) -> ()` |
| `d2hL` | func | 2698 | `(i32 i32 i32) -> (i32)` |
| `vmDx` | func | 2024 | `(i32 i32) -> (i32)` |
| `Sumt` | func | 3262 | `(i32) -> (i32 i32)` |
| `K6wI` | func | 1365 | `(i32) -> (i32)` |
| `JDs7` | func | 3042 | `(i32) -> ()` |
| `O6WH` | func | 2664 | `(i32) -> (i32)` |
| `aEg9` | func | 3086 | `(i32) -> (f64)` |
| `uSB3` | func | 2459 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `VvDS` | func | 2031 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `q4gd` | func | 2891 | `(i32 i32) -> ()` |
| `wiLX` | func | 1581 | `(i32 i32 i32 i32) -> (i32)` |
| `UGPH` | func | 444 | `(i32 f64 i32) -> (i32)` |
| `dN9t` | func | 738 | `(i32) -> (i32)` |
| `foLz` | func | 1342 | `(i32 i32 i32) -> (i32)` |
| `pft6` | func | 3031 | `(i32) -> (i32)` |
| `P33x` | func | 3440 | `() -> (i32)` |
| `wTlc` | func | 3213 | `(i32 i32) -> (i32)` |
| `aIk9` | func | 2333 | `(i32 i32) -> (i32)` |
| `AZds` | func | 3299 | `(i32 i32 i32 i32) -> ()` |
| `xeU9` | func | 2107 | `(i32 i32 i32 i32) -> ()` |
| `mCZi` | func | 2683 | `(i32) -> (i32)` |
| `yFRe` | global | 2 | `` |
| `fKh5` | func | 3255 | `(i32 i32) -> (i32 i32)` |
| `io0z` | func | 2037 | `(i32) -> ()` |
| `nmsl` | func | 2483 | `(i32 i32) -> ()` |
| `H8B7` | func | 2687 | `(i32) -> (i32)` |
| `EAEy` | func | 3254 | `(i32 i32) -> (i32 i32)` |
| `TDhy` | func | 1409 | `(i32 i32) -> (i32)` |
| `xYZA` | func | 1957 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `EOe7` | func | 1494 | `(i32 i32) -> (i32)` |
| `T6rZ` | func | 1577 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ILpz` | func | 1866 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wKLU` | func | 2681 | `(i32) -> (f64)` |
| `Fkgt` | func | 2534 | `(i32 i32) -> (i32)` |
| `mgfL` | func | 2789 | `(i32) -> ()` |
| `cJ3F` | global | 1 | `` |
| `TQYl` | func | 1322 | `(i32 i32 i32) -> ()` |
| `Zqte` | func | 3275 | `() -> (i32 i32)` |
| `qV16` | func | 2808 | `(i32 i32) -> ()` |
| `RHUa` | func | 1819 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `I2Fs` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `xqur` | func | 3373 | `() -> ()` |
| `mDia` | func | 2700 | `(i32) -> (i32)` |
| `Gxsc` | func | 3001 | `(i32) -> (i32)` |
| `TU5t` | func | 1176 | `(i32 i32) -> ()` |
| `maPW` | func | 2389 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MIzV` | func | 3251 | `(i32 i32) -> (i32 i32)` |
| `Ldgj` | func | 1424 | `(i32 i32 i32) -> (i32)` |
| `UL7m` | func | 2012 | `(i32 i32) -> ()` |
| `ou8L` | func | 3219 | `(i32 i32 i32 i32) -> (i32)` |
| `vagR` | func | 1860 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tUhu` | func | 2699 | `(i32) -> (i32)` |
| `hSqM` | func | 3193 | `() -> ()` |
| `BWCk` | func | 2450 | `(i32 i32 i32 i32 i32) -> ()` |
| `epZl` | func | 2685 | `(i32) -> (i32)` |
| `t4Iu` | func | 2721 | `(i32) -> (i32)` |
| `CNjI` | func | 1497 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `J0LQ` | func | 3246 | `(i32 i32 i32) -> (i32 i32)` |
| `EhR6` | func | 3455 | `() -> (i32)` |
| `f04j` | func | 3252 | `(i32 i32) -> (i32 i32)` |
| `oyXR` | func | 1685 | `(i32 i32) -> (i32)` |
| `clW1` | func | 3372 | `(i32) -> ()` |
| `wKmg` | func | 1499 | `(i32) -> (i32)` |
| `FZLP` | func | 2365 | `(i32 i32) -> (i32)` |
| `A21R` | func | 3383 | `(i32) -> ()` |
| `Zg8a` | func | 2702 | `(i32) -> (i32)` |
| `XxKj` | func | 1937 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `eDs9` | func | 2690 | `(i32) -> (i32)` |
| `O3aS` | func | 1377 | `(i32) -> ()` |
| `cerL` | func | 3264 | `(i32) -> (i32 i32)` |
| `i5HU` | func | 3257 | `(i32 i32) -> (i32 i32)` |
| `GKV7` | func | 2676 | `() -> (i32)` |
| `oGGt` | func | 2879 | `(i32 i32) -> ()` |
| `uBhm` | func | 2536 | `(i32 i32) -> (i32)` |
| `qCW8` | func | 2689 | `(i32) -> (i32)` |
| `DWgc` | func | 1534 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `KRKf` | func | 3308 | `(i32 i32 i32) -> ()` |
| `EqNg` | func | 914 | `(i32 i32) -> (i32)` |
| `s3p5` | func | 2724 | `(i32 i32) -> ()` |
| `tMCt` | func | 2581 | `(i32 i32 i32 i32) -> (i32)` |
| `svFB` | func | 3263 | `(i32) -> (i32 i32)` |
| `b1UQ` | func | 940 | `(i32 i32) -> (i32)` |
| `lnWm` | func | 1618 | `(i32 i32) -> (i32)` |
| `Tizm` | func | 2087 | `(i32) -> (i32)` |
| `trJU` | func | 1357 | `(i32) -> (i32)` |
| `Ox4U` | func | 3365 | `(i32 i32 i32) -> ()` |
| `CiU6` | func | 2582 | `(i32 i32) -> ()` |
| `xLVX` | func | 3021 | `(i32) -> (i32)` |
| `gtoY` | func | 1748 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a6ih` | func | 774 | `(i32 i32 i32 i32) -> (i32)` |
| `RshF` | func | 2414 | `(i32 f64) -> (i32)` |
| `WFaW` | func | 3442 | `() -> (i32)` |
| `T87K` | func | 957 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `UFtc` | func | 1476 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uOiH` | func | 1175 | `(i32 i32) -> (i32)` |
| `ty1p` | func | 1731 | `(i32 i32 i32 i32 i32) -> ()` |
| `WS27` | func | 2713 | `(i32 i32) -> (i32)` |
| `qT5V` | func | 597 | `(i32 i32 i32) -> (i32)` |
| `Panu` | func | 939 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rt2K` | func | 2296 | `(i32) -> (i32)` |
| `ySRK` | func | 1632 | `(i32 i32 i32) -> (i32)` |
| `zBWd` | func | 896 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JFZ6` | func | 2533 | `(i32 i32) -> (i32)` |
| `uQGd` | func | 2106 | `(i32) -> (i32)` |
| `EbyB` | func | 1950 | `() -> (i32)` |
| `RFNB` | func | 3068 | `(i32) -> (i32)` |
| `BLFY` | func | 2688 | `(i32) -> (i32)` |
| `hOO9` | func | 3256 | `(i32 i32) -> (i32 i32)` |
| `DJzx` | func | 2682 | `(i32) -> (i32)` |
| `x1zP` | func | 3245 | `(i32 i32 i32) -> (i32 i32)` |
| `hfgm` | func | 1606 | `(i32 i32) -> (i32)` |
| `iX38` | func | 713 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gseQ` | func | 1561 | `(i32 i32 i32 i32) -> ()` |
| `HyM3` | func | 2175 | `(i32 f64) -> (i32)` |
| `I10E` | func | 3225 | `(i32 i32) -> ()` |
| `Ji8f` | func | 2535 | `(i32 i32) -> (i32)` |
| `jWF2` | func | 1779 | `(i32) -> ()` |
| `voMy` | func | 1617 | `(i32 i32) -> (i32)` |
| `LV1z` | func | 1537 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 796 · max 796
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2124840, `i32` = i32.const 2125476

## Functions

- 3,178 bodies · 4,451,464 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 173 |
| <= 64 bytes | 108 |
| <= 128 bytes | 269 |
| <= 256 bytes | 408 |
| <= 512 bytes | 761 |
| <= 1024 bytes | 642 |
| <= 2048 bytes | 447 |
| <= 4096 bytes | 197 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 204 | 199,549 | 90,301 | local.get×26579, i32.const×9973, i32.load×5686, local.set×4948, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 109,980 | 53,110 | local.get×14921, i32.const×6285, i32.add×3100, local.set×2980, i32.load×2959 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,719 | 20,714 | local.get×5775, i32.const×2159, local.set×1137, local.tee×1003, i32.load×932 |
| 4 | `(i32 i32) -> ()` | 92 | 28,711 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32) -> (i32)` | 77 | 29,070 | 13,883 | local.get×3921, i32.const×1656, i32.load×1008, local.set×691, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 8 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,892 | 10,712 | local.get×2958, i32.const×1514, local.set×729, i32.add×604, local.tee×513 |
| 10 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,553 | 9,762 | local.get×2803, i32.const×1194, local.set×567, i32.add×527, i32.load×463 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,901 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 18 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 22 | `(i32 i32) -> ()` | 83 | 31,369 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,714 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,186 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 210 | `(i32 i32) -> ()` | 10 | 39,624 | 19,151 | local.get×6792, i32.load×1878, i32.const×1412, end×1217, i32.add×1086 |
| 230 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 779 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1736 | `(i32 i32) -> (i32)` | 179 | 56,079 | 20,314 | local.get×6762, i32.const×2623, i64.store×2021, i64.const×1131, i64.load×1110 |
| 2184 | `(i32 i32) -> ()` | 112 | 41,558 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2632 | `(i32 i32) -> ()` | 405 | 145,450 | 65,238 | local.get×18706, i32.const×8143, local.set×3870, i32.load×3167, end×2828 |
| 3121 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3122 | `(i32 i32) -> ()` | 81 | 38,616 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3145 | `(i32 i32) -> ()` | 157 | 35,185 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
heldAtBackstoprender-gpu (gl): AMD on Apple's OpenGL driver: terrain draws instanced (gl_VertexID lacks the first vertex)render-gpu (gl): AMD under ANGLE's Metal: a program failing to link for good li
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
terrain-atlas1-anim-packed-rest-instvs_packed_anim_instterrain-atlas1-anim-packed-instterrain-atlas1-anim-lit-packed-rest-instterrain-atlas1-anim-lit-packed-instterrain-atlas1-anim-test-packed-instter
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 593,976 |
| `i32.const` | 249,369 |
| `local.tee` | 108,007 |
| `local.set` | 104,863 |
| `i32.load` | 102,427 |
| `i32.add` | 95,604 |
| `end` | 87,647 |
| `br_if` | 72,003 |
| `i32.store` | 50,541 |
| `block` | 41,209 |
| `i64.store` | 35,839 |
| `i64.const` | 35,800 |
| `if` | 33,511 |
| `call` | 32,508 |
| `i32.sub` | 26,429 |
| `i64.load` | 26,295 |
| `br` | 25,783 |
| `i32.eqz` | 21,931 |
| `i32.and` | 18,740 |
| `select` | 18,681 |
| `i32.shl` | 18,027 |
| `i32.ne` | 17,768 |
| `i32.load8_u` | 17,745 |
| `i32.eq` | 15,838 |
| `i32.store8` | 13,958 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
