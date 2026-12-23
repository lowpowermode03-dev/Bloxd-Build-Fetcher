# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `teh2lt.de3f7299` · analyzed 2026-12-24T02:02:16+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.ef7baaece84991af76b4.wasm
> 5,569,024 bytes (5.3 MB) · sha256 `4ff53b493098b0de…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,510,730 → 5,569,024 bytes (+58,294)
- defined functions 3,205 → 3,212
- code bytes 4,504,273 → 4,510,270
- data bytes 952,121 → 1,004,247
- name-section module id `3b28a014ff214728.11473` → `77036e7f7affef92.11491`
- export signatures: +1 × `(i32) -> (i32 i32)`
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `              !!!!!!!!!!!!!!""""""""""""""##############$$$$`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanC`; `!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin`; `xxxxyyyyzzzz{{{{xxxxyyyyzzzz{{{{xxxxyyyyzzzz{{{{xxxxyyyyzzzz`
- removed embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; `?durationturnRatecorneringSpeedDampinggripStrengthgripInFlui`; `DDDDDDEEEEEEEEEEEEHHHHHHHHEHHHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEE`; `opacityzIndexoverlayColourcanAttackcanSeeinteractablelockHea`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,212 / 288 |
| Exports / imports | 183 / 289 |
| Code bytes (function bodies) | 4,510,270 (4.3 MB) |
| Total local variables | 34,356 |
| Instructions (scanable bodies) | 2,110,604 |
| Data segments / bytes | 4,585 / 1,004,247 |
| Element segments / entries | 1 / 799 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `77036e7f7affef92.11491` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,606 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,273 | 3212 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,605 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,516,181 | 3212 |
| 11 | data | 1,041,316 | 4585 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `gzGW.VMRs` | memory | `[128..14648]` |
| 0 | `gzGW.UGgF` | func | `(i32) -> (f64)` |
| 1 | `gzGW.L0lm` | func | `(i32) -> (i32)` |
| 2 | `gzGW.YG0n` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `gzGW.EzmS` | func | `(i32) -> (i32)` |
| 4 | `gzGW.ODQX` | func | `(i32) -> ()` |
| 5 | `gzGW.ECjM` | func | `(i32 i32) -> ()` |
| 6 | `gzGW.joHt` | func | `(i32 i32) -> ()` |
| 7 | `gzGW.nCD0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `gzGW.yYBB` | func | `(i32 i32) -> (i32)` |
| 9 | `gzGW.xZpb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `gzGW.GRHC` | func | `(i32 i32) -> (i32)` |
| 11 | `gzGW.x9C2` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `gzGW.ktsl` | func | `(i32) -> (i32)` |
| 13 | `gzGW.TZzl` | func | `(i32 i32) -> (i32)` |
| 14 | `gzGW.sQN2` | func | `(i32 i32) -> (i32)` |
| 15 | `gzGW.EyO4` | func | `(i32 i32) -> ()` |
| 16 | `gzGW.uxol` | func | `(i32) -> (i32)` |
| 17 | `gzGW.j7WX` | func | `(i32) -> (i32)` |
| 18 | `gzGW.Psa0` | func | `(i32) -> (i32)` |
| 19 | `gzGW.W3Zt` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `gzGW.p3bj` | func | `(i32) -> ()` |
| 21 | `gzGW.aSAk` | func | `(i32 i32) -> ()` |
| 22 | `gzGW.aMqf` | func | `(i32 i32) -> ()` |
| 23 | `gzGW.w3Yh` | func | `(i32 i32) -> (i32)` |
| 24 | `gzGW.nIYR` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `gzGW.umFf` | func | `(i32) -> (i32)` |
| 26 | `gzGW.WgYa` | func | `() -> (f64)` |
| 27 | `gzGW.uCbF` | func | `(i32 i32) -> ()` |
| 28 | `gzGW.MC8v` | func | `(i32) -> (i32)` |
| 29 | `gzGW.oaav` | func | `(i32) -> (i32)` |
| 30 | `gzGW.YDJG` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `gzGW.OXIV` | func | `(i32) -> (i32)` |
| 32 | `gzGW.Vz9o` | func | `(i32) -> (i32)` |
| 33 | `gzGW.ZV0I` | func | `(i32) -> (i32)` |
| 34 | `gzGW.WxR5` | func | `(i32 i32) -> (i32)` |
| 35 | `gzGW.GTh0` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `gzGW.jMQF` | func | `(i32) -> (i32)` |
| 37 | `gzGW.YhwS` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `gzGW.dRDY` | func | `(i32) -> (i32)` |
| 39 | `gzGW.N9UG` | func | `(i32 i32) -> ()` |
| 40 | `gzGW.jaAX` | func | `(i32 i32) -> (i32)` |
| 41 | `gzGW.xa5i` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `gzGW.rJJL` | func | `(i32) -> (i32)` |
| 43 | `gzGW.qHTf` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `gzGW.Wvvd` | func | `(i32) -> ()` |
| 45 | `gzGW.ybyj` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `gzGW.N53r` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `gzGW.ojUf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `gzGW.cO6x` | func | `() -> (i32)` |
| 49 | `gzGW.meFs` | func | `(i32 i32 i32) -> ()` |
| 50 | `gzGW.hwGx` | func | `(i32 i32) -> ()` |
| 51 | `gzGW.XKiA` | func | `(i32 i32) -> ()` |
| 52 | `gzGW.MJNe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `gzGW.KAiU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `gzGW.ytqN` | func | `(i32 f32 f32) -> ()` |
| 55 | `gzGW.YWq2` | func | `(i32 f32 f32) -> ()` |
| 56 | `gzGW.Mjmm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `gzGW.g9xn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `gzGW.tv9O` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `gzGW.u80u` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `gzGW.IiqI` | func | `(i32 i32 i32) -> ()` |
| 61 | `gzGW.k9Xr` | func | `(i32 i32 i32) -> ()` |
| 62 | `gzGW.a0Ay` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `gzGW.AsJs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `gzGW.WjRB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `gzGW.h7Yr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `gzGW.CUuu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `gzGW.T4ed` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `gzGW.C0QD` | func | `(i32) -> (i32)` |
| 69 | `gzGW.AHhu` | func | `(i32) -> ()` |
| 70 | `gzGW.g6Gi` | func | `(i32) -> (i32)` |
| 71 | `gzGW.bLYs` | func | `(i32 i32) -> (i32)` |
| 72 | `gzGW.FUT7` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `gzGW.OayL` | func | `(i32 i32 i32) -> ()` |
| 74 | `gzGW.MYTp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `gzGW.M6LI` | func | `() -> (f64)` |
| 76 | `gzGW.Xzqr` | func | `() -> (f64)` |
| 77 | `gzGW.th2e` | func | `(i32 i32) -> ()` |
| 78 | `gzGW.m2BR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `gzGW.YbIO` | func | `(i32 i32 i32) -> ()` |
| 80 | `gzGW.LVza` | func | `(i32 i32 i32) -> ()` |
| 81 | `gzGW.Ol46` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `gzGW.oeNU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `gzGW.o3ot` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `gzGW.mVv6` | func | `(i32 i32) -> ()` |
| 85 | `gzGW.lPHs` | func | `(i32 i32) -> ()` |
| 86 | `gzGW.tfUE` | func | `(i32 i32 i32) -> ()` |
| 87 | `gzGW.FsJF` | func | `(i32 i32 i32) -> ()` |
| 88 | `gzGW.aE2t` | func | `(i32) -> (i32)` |
| 89 | `gzGW.HPPM` | func | `(i32 i32) -> ()` |
| 90 | `gzGW.GyAk` | func | `(i32 i32) -> ()` |
| 91 | `gzGW.EpWY` | func | `(i32 i32 i32) -> ()` |
| 92 | `gzGW.k2u8` | func | `(i32 i32 i32) -> ()` |
| 93 | `gzGW.DwGB` | func | `(i32) -> (i32)` |
| 94 | `gzGW.vAk7` | func | `(i32) -> (i32)` |
| 95 | `gzGW.OI2R` | func | `(i32 i32) -> (i32)` |
| 96 | `gzGW.I6Es` | func | `(i32 i32) -> (i32)` |
| 97 | `gzGW.FmuK` | func | `(i32 i32) -> ()` |
| 98 | `gzGW.zYuh` | func | `(i32 i32) -> ()` |
| 99 | `gzGW.Oocw` | func | `(i32 i32 i32) -> ()` |
| 100 | `gzGW.lDjR` | func | `(i32 i32 i32) -> ()` |
| 101 | `gzGW.yXSQ` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `gzGW.Ne9X` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `gzGW.kG8M` | func | `(i32 i32 f32) -> ()` |
| 104 | `gzGW.dRhB` | func | `(i32 i32 f32) -> ()` |
| 105 | `gzGW.aTP1` | func | `(i32 i32 i32) -> ()` |
| 106 | `gzGW.DBOf` | func | `(i32 i32 i32) -> ()` |
| 107 | `gzGW.ZoDk` | func | `(i32 i32 i32) -> ()` |
| 108 | `gzGW.CZcQ` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `gzGW.OslZ` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `gzGW.f6CD` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `gzGW.HkY7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `gzGW.abA6` | func | `(i32 i32) -> ()` |
| 113 | `gzGW.BAHM` | func | `(i32 i32) -> ()` |
| 114 | `gzGW.Dmuk` | func | `(i32 i32) -> ()` |
| 115 | `gzGW.RVSq` | func | `(i32 i32) -> ()` |
| 116 | `gzGW.r7wM` | func | `(i32) -> (i32)` |
| 117 | `gzGW.QWah` | func | `(i32) -> (i32)` |
| 118 | `gzGW.fksZ` | func | `(i32) -> (i32)` |
| 119 | `gzGW.jTUW` | func | `(i32) -> (i32)` |
| 120 | `gzGW.Lgcy` | func | `(i32 i32) -> ()` |
| 121 | `gzGW.jXW3` | func | `(i32 i32) -> ()` |
| 122 | `gzGW.vT0O` | func | `(i32 i32) -> ()` |
| 123 | `gzGW.phJD` | func | `(i32 i32) -> ()` |
| 124 | `gzGW.jVzV` | func | `(i32 i32) -> (i32)` |
| 125 | `gzGW.HGoI` | func | `(i32 i32) -> (i32)` |
| 126 | `gzGW.HkLr` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `gzGW.u6Wo` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `gzGW.IVQy` | func | `(i32) -> (i32)` |
| 129 | `gzGW.x3VQ` | func | `(i32) -> (i32)` |
| 130 | `gzGW.XXq4` | func | `(i32 i32) -> ()` |
| 131 | `gzGW.LqVZ` | func | `(i32 i32) -> ()` |
| 132 | `gzGW.YBUr` | func | `(i32) -> (i32)` |
| 133 | `gzGW.baLr` | func | `(i32 i32) -> ()` |
| 134 | `gzGW.AEOf` | func | `(i32 i32) -> ()` |
| 135 | `gzGW.ru2k` | func | `(i32 i32 i32) -> ()` |
| 136 | `gzGW.QXoE` | func | `(i32 i32 i32) -> ()` |
| 137 | `gzGW.ixia` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `gzGW.l5oe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `gzGW.d6xt` | func | `(i32 i32) -> ()` |
| 140 | `gzGW.g6pn` | func | `(i32 i32 i32) -> ()` |
| 141 | `gzGW.CTbV` | func | `(i32 i32 i32) -> ()` |
| 142 | `gzGW.RUMA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `gzGW.MEHW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `gzGW.X1wS` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `gzGW.JKu6` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `gzGW.QsIA` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `gzGW.JZl7` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `gzGW.za5q` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `gzGW.Bt6G` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `gzGW.vF4V` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `gzGW.t0Vn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `gzGW.L8U9` | func | `(i32) -> (i32)` |
| 153 | `gzGW.Bmjd` | func | `(i32) -> (i32)` |
| 154 | `gzGW.baeh` | func | `(i32) -> (i32)` |
| 155 | `gzGW.N1dB` | func | `(i32) -> (i32)` |
| 156 | `gzGW.BGc2` | func | `() -> (i32)` |
| 157 | `gzGW.EC4Z` | func | `() -> (i32)` |
| 158 | `gzGW.PSeC` | func | `() -> (i32)` |
| 159 | `gzGW.f6Pi` | func | `() -> (i32)` |
| 160 | `gzGW.HVoj` | func | `(i32 i32) -> (i32)` |
| 161 | `gzGW.Sipk` | func | `(i32) -> ()` |
| 162 | `gzGW.hz1M` | func | `(i32 i32) -> (i32)` |
| 163 | `gzGW.rQWS` | func | `(i32) -> (i32)` |
| 164 | `gzGW.TEFw` | func | `(i32) -> (i32)` |
| 165 | `gzGW.lTzx` | func | `(i32 i32) -> ()` |
| 166 | `gzGW.sxUD` | func | `(i32) -> (i32)` |
| 167 | `gzGW.eeg5` | func | `(i32 i32) -> ()` |
| 168 | `gzGW.l6i7` | func | `(i32) -> (i32)` |
| 169 | `gzGW.lIKB` | func | `(i32) -> (i32)` |
| 170 | `gzGW.x6l2` | func | `(i32) -> ()` |
| 171 | `gzGW.q9Gk` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `gzGW.bscn` | func | `(i32) -> (i32)` |
| 173 | `gzGW.p0Zt` | func | `(i32) -> (i32)` |
| 174 | `gzGW.oRUP` | func | `(i32 i32) -> (i32)` |
| 175 | `gzGW.Dx9H` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `gzGW.lduR` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `gzGW.sPoS` | func | `(i32) -> (i32)` |
| 178 | `gzGW.pDUX` | func | `(i32) -> (i32)` |
| 179 | `gzGW.gUE0` | func | `(i32) -> (i32)` |
| 180 | `gzGW.N1km` | func | `(i32) -> ()` |
| 181 | `gzGW.vOoo` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `gzGW.XFyW` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `gzGW.w71a` | func | `(i32 i32) -> ()` |
| 184 | `gzGW.zZhZ` | func | `(i32 i32 i32) -> ()` |
| 185 | `gzGW.LWx2` | func | `(i32 i32) -> ()` |
| 186 | `gzGW.KcMV` | func | `(i32 i32 i32) -> ()` |
| 187 | `gzGW.jdGw` | func | `(i32 i32) -> ()` |
| 188 | `gzGW.lJ0r` | func | `(i32 i32) -> ()` |
| 189 | `gzGW.Z2lV` | func | `(i32 i32) -> ()` |
| 190 | `gzGW.CHdy` | func | `(i32 i32) -> ()` |
| 191 | `gzGW.uYVD` | func | `(i32) -> (i32)` |
| 192 | `gzGW.F1V5` | func | `(i32 i32) -> (i32)` |
| 193 | `gzGW.D7uo` | func | `(i32) -> ()` |
| 194 | `gzGW.lLvS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `gzGW.YDqh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `gzGW.SjgX` | func | `(i32 i32) -> ()` |
| 197 | `gzGW.AXZm` | func | `(i32 i32) -> ()` |
| 198 | `gzGW.T2p8` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `gzGW.xjDB` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `gzGW.ll1Z` | func | `(i32 f32) -> ()` |
| 201 | `gzGW.P70Z` | func | `(i32 f32) -> ()` |
| 202 | `gzGW.E7ql` | func | `(i32 i32) -> ()` |
| 203 | `gzGW.o6tf` | func | `(i32 i32) -> ()` |
| 204 | `gzGW.rsY9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `gzGW.MW0s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `gzGW.D7po` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `gzGW.yMNB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `gzGW.fVh3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `gzGW.Sp3C` | func | `(i32) -> (i32)` |
| 210 | `gzGW.J6pq` | func | `(i32) -> (i32)` |
| 211 | `gzGW.rngi` | func | `(i32 i32 i32) -> ()` |
| 212 | `gzGW.qxwl` | func | `(i32 i32 i32) -> ()` |
| 213 | `gzGW.PHXa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `gzGW.m5ph` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `gzGW.A93W` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `gzGW.iBb3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `gzGW.yCkm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `gzGW.FsRm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `gzGW.ptI5` | func | `(i32 i32) -> ()` |
| 220 | `gzGW.yAKW` | func | `(i32 i32) -> ()` |
| 221 | `gzGW.rMgd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `gzGW.EVzk` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `gzGW.thoZ` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `gzGW.wAwe` | func | `(i32) -> (i32)` |
| 225 | `gzGW.cu6H` | func | `(i32) -> (i32)` |
| 226 | `gzGW.wvv7` | func | `(i32 i32) -> ()` |
| 227 | `gzGW.R08W` | func | `(i32 i32) -> ()` |
| 228 | `gzGW.ZOxg` | func | `(i32 i32 i32) -> ()` |
| 229 | `gzGW.R8sS` | func | `(i32 i32 i32) -> ()` |
| 230 | `gzGW.Yqti` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `gzGW.kDvf` | func | `(i32) -> (i32)` |
| 232 | `gzGW.G7oE` | func | `(i32) -> (i32)` |
| 233 | `gzGW.kFNm` | func | `(i32 i32) -> ()` |
| 234 | `gzGW.VLcy` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `gzGW.xDKB` | func | `(i32 i32) -> ()` |
| 236 | `gzGW.gJ9Q` | func | `(i32 i32) -> ()` |
| 237 | `gzGW.KXWz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `gzGW.QsoN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `gzGW.mAQF` | func | `(i32 i32 i32) -> ()` |
| 240 | `gzGW.cD1z` | func | `(i32 i32 i32) -> ()` |
| 241 | `gzGW.K307` | func | `(i32 i32) -> ()` |
| 242 | `gzGW.rEjw` | func | `(i32 i32) -> ()` |
| 243 | `gzGW.DBEp` | func | `(i32 i32) -> ()` |
| 244 | `gzGW.y21O` | func | `(i32 i32) -> ()` |
| 245 | `gzGW.BLgl` | func | `(i32 i32) -> ()` |
| 246 | `gzGW.sO5q` | func | `(i32 i32) -> ()` |
| 247 | `gzGW.Cg2S` | func | `(i32 f32 f32) -> ()` |
| 248 | `gzGW.GnEY` | func | `(i32 f32 f32) -> ()` |
| 249 | `gzGW.L8tM` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `gzGW.pbWb` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `gzGW.lktJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `gzGW.d8bK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `gzGW.UoUg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `gzGW.rBR3` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `gzGW.KTy7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `gzGW.ggZr` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `gzGW.A474` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `gzGW.DyCQ` | func | `(i32 i32) -> ()` |
| 259 | `gzGW.w5od` | func | `(i32 i32) -> ()` |
| 260 | `gzGW.qiX1` | func | `(i32 i32) -> ()` |
| 261 | `gzGW.gf8w` | func | `(i32 i32) -> ()` |
| 262 | `gzGW.HI8u` | func | `(i32 i32) -> ()` |
| 263 | `gzGW.CsRQ` | func | `(i32 i32) -> ()` |
| 264 | `gzGW.c3Wv` | func | `(i32 i32) -> ()` |
| 265 | `gzGW.NP5x` | func | `(i32 i32) -> ()` |
| 266 | `gzGW.zWMc` | func | `(i32) -> (i32)` |
| 267 | `gzGW.dTuR` | func | `(i32) -> (i32)` |
| 268 | `gzGW.xzdW` | func | `(i32) -> (i32)` |
| 269 | `gzGW.PiMl` | func | `(i32) -> (i32)` |
| 270 | `gzGW.CHBo` | func | `(i32) -> ()` |
| 271 | `gzGW.Z5vf` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `gzGW.RXpp` | func | `(i32) -> ()` |
| 273 | `gzGW.GvCr` | func | `(i32) -> (i32)` |
| 274 | `gzGW.dxew` | func | `(i32) -> (i32)` |
| 275 | `gzGW.X54i` | func | `(i32 i32) -> ()` |
| 276 | `gzGW.woSZ` | func | `(i32) -> ()` |
| 277 | `gzGW.yVsN` | func | `(i32 i32) -> ()` |
| 278 | `gzGW.wK7l` | func | `(i32) -> (i32)` |
| 279 | `gzGW.hrXo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `gzGW.gwG7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `gzGW.TNHp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `gzGW.yHSG` | func | `(i32 i32) -> (i32)` |
| 283 | `gzGW.iS1X` | func | `(i32 i32) -> (i32)` |
| 284 | `gzGW.r7Rk` | func | `(i32 i32) -> (i32)` |
| 285 | `gzGW.l1Hx` | func | `(f64) -> (i32)` |
| 286 | `gzGW.c4vO` | func | `(i32 i32) -> (i32)` |
| 287 | `gzGW.BDT9` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `llJ4` | func | 3295 | `(i32) -> (i32 i32)` |
| `DmQg` | func | 2198 | `(i32 f64) -> (i32)` |
| `tH2A` | func | 3307 | `() -> (i32 i32)` |
| `hcqJ` | func | 2608 | `(i32 i32) -> ()` |
| `CcUR` | func | 2607 | `(i32 i32 i32 i32) -> (i32)` |
| `HMCO` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `FgTq` | func | 1482 | `(i32 f64 f64) -> (i32)` |
| `FIwC` | func | 780 | `(i32 i32 i32 i32) -> (i32)` |
| `I7uh` | func | 1551 | `() -> (i32)` |
| `Q4Bz` | func | 3251 | `(i32 i32 i32 i32) -> (i32)` |
| `kL5D` | func | 2637 | `(i32) -> (i32)` |
| `KVXa` | func | 1301 | `(i32 i32 i32 i32) -> (i32)` |
| `oUpi` | func | 2592 | `(i32 i32) -> (i32)` |
| `xYOL` | func | 3115 | `(i32) -> (f64)` |
| `tfUL` | func | 3342 | `(i32 i32) -> ()` |
| `FP1M` | func | 3029 | `(i32) -> (i32)` |
| `Yczc` | func | 3464 | `(i32) -> ()` |
| `oMBi` | func | 3408 | `() -> ()` |
| `hoCn` | func | 2717 | `(i32) -> (i32)` |
| `RalW` | func | 1185 | `(i32 i32) -> (i32)` |
| `b66f` | func | 1300 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `YUeK` | func | 3049 | `(i32) -> (i32)` |
| `u9Ay` | func | 3294 | `(i32) -> (i32 i32)` |
| `CdQO` | func | 1767 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TXBz` | func | 1691 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kXLB` | func | 2921 | `(i32 i32 i32) -> (i32)` |
| `Y4Zl` | func | 3225 | `() -> ()` |
| `SpOr` | func | 2835 | `(i32 i32) -> ()` |
| `jklV` | func | 2032 | `(i32 i32) -> ()` |
| `xLCH` | func | 3286 | `(i32 i32) -> (i32 i32)` |
| `QDHX` | func | 739 | `(f64) -> (f64)` |
| `ydpB` | func | 1548 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `yd47` | func | 1387 | `(i32) -> ()` |
| `GH6r` | func | 2052 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `uyFi` | func | 1715 | `(i32 i32) -> ()` |
| `e8AO` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v7Qw` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `bCHP` | func | 2559 | `(i32 i32) -> (i32)` |
| `o5NZ` | func | 1375 | `(i32) -> (i32)` |
| `AKVD` | func | 2751 | `(i32 i32) -> ()` |
| `NTZ5` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `ui5a` | func | 2479 | `(i32 i32) -> ()` |
| `csuM` | func | 2725 | `(i32 i32 i32) -> (i32)` |
| `BRC6` | func | 2234 | `(i32 i32) -> ()` |
| `XoaI` | func | 2711 | `(i32) -> (i32)` |
| `TlvT` | func | 903 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `AvKw` | func | 2555 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `o8a6` | func | 1971 | `() -> (i32)` |
| `FMt7` | func | 2907 | `(i32 i32) -> ()` |
| `F9ZY` | func | 741 | `(i32) -> (i32)` |
| `BckU` | func | 1512 | `(i32) -> (i32)` |
| `eWnn` | func | 2726 | `(i32) -> (i32)` |
| `Z2pG` | func | 3292 | `(i32) -> (i32 i32)` |
| `Dlw4` | func | 618 | `(i32 i32) -> (i32)` |
| `JcG4` | func | 1958 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `sqI2` | func | 2691 | `(i32) -> (i32)` |
| `Prdr` | func | 2703 | `() -> (i32)` |
| `BbFF` | func | 2485 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `xdz7` | func | 3285 | `(i32 i32) -> (i32 i32)` |
| `Gqv6` | func | 1972 | `(i32 f64) -> (f64)` |
| `Yyxd` | func | 988 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `D6dH` | func | 1640 | `(i32 f64) -> (f64)` |
| `Jxey` | func | 2716 | `(i32) -> (i32)` |
| `MKWE` | func | 2709 | `(i32) -> (i32)` |
| `RUWZ` | func | 2439 | `(i32 f64) -> (i32)` |
| `zApe` | func | 3418 | `(i32) -> ()` |
| `ggEM` | func | 1367 | `(i32) -> (i32)` |
| `xTNA` | func | 1749 | `(i32 i32 i32 i32 i32) -> ()` |
| `afG4` | func | 2044 | `(i32 i32) -> (i32)` |
| `LIV0` | func | 1510 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `GItk` | func | 3309 | `() -> (i32 i32)` |
| `HHSa` | func | 2657 | `(i32) -> (i32)` |
| `nOL0` | func | 2560 | `(i32 i32) -> (i32)` |
| `SN76` | func | 2615 | `(i32) -> (f64)` |
| `erQ8` | func | 2390 | `(i32 i32) -> (i32)` |
| `nSkM` | func | 3287 | `(i32 i32) -> (i32 i32)` |
| `kpvy` | func | 1703 | `(i32 i32) -> (i32)` |
| `LT5r` | func | 2816 | `(i32) -> ()` |
| `PIqv` | func | 2171 | `(i32 i32) -> ()` |
| `pL2y` | func | 3059 | `(i32) -> (i32)` |
| `A2lI` | func | 2476 | `(i32 i32 i32 i32 i32) -> ()` |
| `rlal` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KD6V` | func | 2710 | `(i32) -> (i32)` |
| `dJsl` | func | 2723 | `(i32 i32) -> ()` |
| `S81j` | func | 2782 | `(i32 i32) -> ()` |
| `iM3m` | func | 2728 | `(i32 i32) -> ()` |
| `iXCl` | func | 1978 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `VdRc` | func | 2131 | `(i32 i32 i32 i32) -> ()` |
| `uT9s` | func | 3288 | `(i32 i32) -> (i32 i32)` |
| `MxEo` | func | 1576 | `(i32 i32 i32 i32) -> ()` |
| `jhQF` | func | 1434 | `(i32 i32 i32) -> (i32)` |
| `a0SV` | func | 1392 | `(i32 i32) -> (i32)` |
| `htPb` | func | 3293 | `(i32) -> (i32 i32)` |
| `rRRn` | func | 3070 | `(i32) -> ()` |
| `LFIE` | func | 752 | `(i32 i32) -> (i32)` |
| `VtO6` | func | 921 | `(i32 i32) -> (i32)` |
| `xDoz` | func | 601 | `(i32 i32 i32) -> (i32)` |
| `sDZy` | func | 2690 | `(i32 i32) -> ()` |
| `D1fb` | func | 2261 | `(i32 i32 f64) -> ()` |
| `JvCP` | func | 2712 | `(i32) -> (i32)` |
| `mfDI` | func | 2561 | `(i32 i32) -> (i32)` |
| `lwwp` | func | 3368 | `() -> (i32)` |
| `mrBg` | func | 1797 | `(i32) -> ()` |
| `dxCr` | func | 801 | `(i32 i32 i32) -> (i32)` |
| `njYr` | func | 2638 | `(i32 i32 f64) -> ()` |
| `vMgS` | func | 3416 | `(i32) -> ()` |
| `rUXk` | func | 2562 | `(i32 i32) -> (i32)` |
| `AAtH` | func | 2750 | `(i32) -> (i32)` |
| `AuIE` | func | 2109 | `(i32) -> (i32)` |
| `NHYO` | func | 2797 | `(i32) -> ()` |
| `SY6Z` | func | 3277 | `(i32 i32 i32) -> (i32 i32)` |
| `GEjv` | func | 3308 | `() -> (i32 i32)` |
| `mPOZ` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `frwp` | func | 3297 | `(i32) -> (i32 i32)` |
| `gbve` | func | 3296 | `(i32) -> (i32 i32)` |
| `WbIA` | func | 3331 | `(i32 i32 i32 i32) -> ()` |
| `H7T9` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `eFgY` | func | 2235 | `(i32 i32) -> (i32)` |
| `rxPx` | func | 2729 | `(i32) -> (i32)` |
| `iIXB` | func | 3096 | `(i32) -> (i32)` |
| `rULN` | func | 2739 | `(i32 i32) -> (i32)` |
| `klCH` | func | 3295 | `(i32) -> (i32 i32)` |
| `Obxa` | func | 2727 | `(i32) -> (i32)` |
| `N4Pt` | func | 2320 | `(i32) -> (i32)` |
| `RoaB` | func | 1719 | `(i32 f64 f64 f64) -> (i32)` |
| `FGh1` | func | 2724 | `(i32) -> ()` |
| `FKUK` | func | 1334 | `(i32 i32 i32) -> ()` |
| `CI3N` | func | 3276 | `(i32 i32 i32) -> (i32 i32)` |
| `IXDi` | func | 2836 | `() -> (i32)` |
| `YT5W` | func | 2740 | `(i32 i32) -> (i32)` |
| `gvdo` | func | 2357 | `(i32 i32) -> (i32)` |
| `VzXT` | global | 2 | `` |
| `ytEo` | func | 947 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KYs1` | func | 1636 | `(i32 i32) -> (i32)` |
| `VSdM` | func | 1637 | `(i32 i32) -> (i32)` |
| `EXb7` | func | 2749 | `(i32) -> (i32)` |
| `IX6X` | func | 1481 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `zeBb` | func | 2130 | `(i32) -> (i32)` |
| `KP2K` | func | 3284 | `(i32 i32) -> (i32 i32)` |
| `etqU` | func | 3283 | `(i32 i32) -> (i32 i32)` |
| `ibDF` | func | 3458 | `() -> (f64)` |
| `hCj3` | func | 1507 | `(i32 i32) -> (i32)` |
| `PFka` | func | 1624 | `(i32 i32) -> (i32)` |
| `tFfm` | func | 2214 | `(i32 f64 f64 f64) -> (i32)` |
| `Exgv` | func | 3407 | `(i32) -> ()` |
| `E7Xr` | func | 3257 | `(i32 i32) -> ()` |
| `d2C2` | func | 2509 | `(i32 i32) -> ()` |
| `fkOt` | func | 2748 | `(i32) -> (i32)` |
| `lLtY` | func | 444 | `(i32 f64 i32) -> (i32)` |
| `iVG5` | func | 1650 | `(i32 i32 i32) -> (i32)` |
| `mjsQ` | func | 1901 | `(i32 i32) -> (i32)` |
| `cIro` | func | 2715 | `(i32) -> (i32)` |
| `QpY1` | func | 1597 | `(i32 i32 i32 i32) -> (i32)` |
| `kSPm` | func | 1605 | `(i32 i32) -> (i32)` |
| `Wk0S` | func | 2025 | `(i32 i32 f64 f64 f64) -> ()` |
| `Z8F9` | func | 1419 | `(i32 i32) -> (i32)` |
| `mpLz` | func | 3398 | `(i32 i32 i32) -> ()` |
| `lMbU` | func | 2414 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VtcW` | func | 706 | `(i32 i32) -> (i32)` |
| `KxYP` | func | 3463 | `(i32) -> (i32)` |
| `pSg6` | func | 2058 | `(i32) -> ()` |
| `wuog` | func | 3490 | `() -> (i32)` |
| `uM9H` | func | 717 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oVSc` | func | 3474 | `() -> (i32)` |
| `vk1A` | func | 3489 | `() -> (i32)` |
| `Eebi` | func | 2713 | `(i32) -> (i32)` |
| `NVHT` | global | 1 | `` |
| `Qjzk` | func | 2714 | `(i32) -> (i32)` |
| `NRJv` | func | 1999 | `(i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `sotA` | func | 3341 | `(i32 i32 i32) -> ()` |
| `tV61` | func | 3476 | `() -> (i32)` |
| `YgMA` | func | 3245 | `(i32 i32) -> (i32)` |
| `dIXu` | func | 946 | `(i32 i32) -> (i32)` |
| `O9Hs` | func | 1592 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zkhk` | func | 2345 | `(i32 f64) -> (i32)` |
| `WtBh` | func | 1837 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `UlLL` | func | 1880 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HoZ5` | func | 2708 | `(i32) -> (f64)` |
| `cZCf` | func | 2919 | `(i32 i32) -> ()` |
| `ngvi` | func | 1186 | `(i32 i32) -> ()` |
| `xgce` | func | 2738 | `(i32) -> (i32)` |
| `so6h` | func | 3035 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 800 · max 800
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2244312, `i32` = i32.const 2245012

## Functions

- 3,212 bodies · 4,510,270 code bytes · avg 1.4 KB
- instruction scan: 3,212 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 174 |
| <= 64 bytes | 113 |
| <= 128 bytes | 268 |
| <= 256 bytes | 410 |
| <= 512 bytes | 769 |
| <= 1024 bytes | 652 |
| <= 2048 bytes | 451 |
| <= 4096 bytes | 202 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,673 | 90,807 | local.get×26731, i32.const×10000, i32.load×5713, local.set×4976, local.tee×4690 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 109,980 | 53,110 | local.get×14921, i32.const×6285, i32.add×3100, local.set×2980, i32.load×2959 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,078 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,175 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,553 | 9,762 | local.get×2803, i32.const×1194, local.set×567, i32.add×527, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,716 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,488 | 19,085 | local.get×6767, i32.load×1870, i32.const×1409, end×1213, i32.add×1083 |
| 235 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 787 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1756 | `(i32 i32) -> (i32)` | 180 | 64,307 | 22,833 | local.get×7901, i32.const×2720, i64.store×2608, i64.load×1551, i64.const×1277 |
| 2210 | `(i32 i32) -> ()` | 112 | 41,874 | 18,557 | local.get×5410, i32.const×1775, local.set×960, local.tee×786, end×712 |
| 2660 | `(i32 i32) -> ()` | 406 | 146,382 | 65,533 | local.get×18782, i32.const×8170, local.set×3875, i32.load×3170, end×2834 |
| 3155 | `(i32 i32 i32 i32) -> ()` | 135 | 27,177 | 12,344 | local.get×3646, i32.const×1376, local.tee×619, br_if×595, local.set×582 |
| 3156 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3179 | `(i32 i32) -> ()` | 157 | 35,308 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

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
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 601,444 |
| `i32.const` | 252,699 |
| `local.tee` | 109,322 |
| `local.set` | 106,053 |
| `i32.load` | 103,246 |
| `i32.add` | 96,706 |
| `end` | 88,562 |
| `br_if` | 72,824 |
| `i32.store` | 51,123 |
| `block` | 41,634 |
| `i64.store` | 36,643 |
| `i64.const` | 36,121 |
| `if` | 33,874 |
| `call` | 32,826 |
| `i64.load` | 26,903 |
| `i32.sub` | 26,624 |
| `br` | 26,028 |
| `i32.eqz` | 22,263 |
| `i32.and` | 19,056 |
| `select` | 18,983 |
| `i32.shl` | 18,278 |
| `i32.load8_u` | 18,037 |
| `i32.ne` | 18,020 |
| `i32.eq` | 16,019 |
| `i32.store8` | 14,115 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,212/3,212 (degraded: 0)
