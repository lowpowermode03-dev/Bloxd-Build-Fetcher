# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `teh2lt.de3f7299` · analyzed 2026-12-24T02:02:16+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.5a7ebbe03500d5e31450.wasm
> 6,383,019 bytes (6.1 MB) · sha256 `dd86d9a58b52af6b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,311,978 → 6,383,019 bytes (+71,041)
- defined functions 3,425 → 3,437
- code bytes 4,820,399 → 4,839,168
- data bytes 1,436,852 → 1,488,913
- name-section module id `886df08950a3b8a5.13296` → `6f195e831ca45bc0.13319`
- export signatures: +1 × `(i32) -> (i32 i32)`
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `              !!!!!!!!!!!!!!""""""""""""""##############$$$$`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanC`; `!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin`
- removed embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`; ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; ``````````^^^^^^^^^]]]]]]]]]\\\\\\\\\[[[[[[[[[ZZZZZZZZZYYYYYY`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,437 / 397 |
| Exports / imports | 186 / 398 |
| Code bytes (function bodies) | 4,839,168 (4.6 MB) |
| Total local variables | 36,695 |
| Instructions (scanable bodies) | 2,261,380 |
| Data segments / bytes | 4,359 / 1,488,913 |
| Element segments / entries | 1 / 912 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `6f195e831ca45bc0.13319` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,648 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,501 | 3437 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,831 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,845,471 | 3437 |
| 11 | data | 1,524,193 | 4359 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `abGW.mcFq` | memory | `[128..14648]` |
| 0 | `abGW.vZtC` | func | `(i32) -> (i32)` |
| 1 | `abGW.Xyv6` | func | `(i32) -> (f64)` |
| 2 | `abGW.BRiS` | func | `(i32) -> (i32)` |
| 3 | `abGW.Irhi` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `abGW.TnK0` | func | `(i32) -> (i32)` |
| 5 | `abGW.w6PH` | func | `(i32) -> ()` |
| 6 | `abGW.MFvE` | func | `(i32 i32) -> ()` |
| 7 | `abGW.Jbtk` | func | `(i32 i32) -> ()` |
| 8 | `abGW.syPo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `abGW.Oqfe` | func | `(i32 i32) -> (i32)` |
| 10 | `abGW.JQC0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `abGW.Zql4` | func | `(i32 i32) -> (i32)` |
| 12 | `abGW.ENFZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `abGW.Lvmj` | func | `(i32) -> (i32)` |
| 14 | `abGW.ifUl` | func | `(i32 i32) -> (i32)` |
| 15 | `abGW.Rb1N` | func | `(i32 i32) -> (i32)` |
| 16 | `abGW.HJ21` | func | `(i32 i32) -> ()` |
| 17 | `abGW.H1RL` | func | `(i32) -> (i32)` |
| 18 | `abGW.FObx` | func | `(i32) -> (i32)` |
| 19 | `abGW.seXY` | func | `(i32) -> (i32)` |
| 20 | `abGW.I4VC` | func | `(i32 i32) -> (i32)` |
| 21 | `abGW.RDbK` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `abGW.sqfo` | func | `(i32 i32 i32) -> ()` |
| 23 | `abGW.zPdc` | func | `(i32 i32) -> (i32)` |
| 24 | `abGW.Ybfs` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `abGW.JKJA` | func | `(i32) -> (i32)` |
| 26 | `abGW.Mz6t` | func | `(i32) -> (i32)` |
| 27 | `abGW.x6q1` | func | `(i32) -> (i32)` |
| 28 | `abGW.sYvI` | func | `(i32) -> (i32)` |
| 29 | `abGW.XVGM` | func | `(i32) -> (i32)` |
| 30 | `abGW.t8q4` | func | `(i32) -> (i32)` |
| 31 | `abGW.uKxj` | func | `() -> (i32)` |
| 32 | `abGW.Zk4m` | func | `(i32 i32 i32) -> ()` |
| 33 | `abGW.xwjP` | func | `(i32 i32) -> (i32)` |
| 34 | `abGW.Dg0S` | func | `(i32) -> (i32)` |
| 35 | `abGW.iodr` | func | `(i32) -> (i32)` |
| 36 | `abGW.xVkv` | func | `(i32) -> ()` |
| 37 | `abGW.jrpm` | func | `(i32) -> (i32)` |
| 38 | `abGW.e1Kr` | func | `(i32) -> (i32)` |
| 39 | `abGW.qWni` | func | `(i32) -> ()` |
| 40 | `abGW.H9Gd` | func | `(i32) -> ()` |
| 41 | `abGW.RmuE` | func | `(i32 i32) -> ()` |
| 42 | `abGW.Ca9M` | func | `(i32 i32 i32) -> (i32)` |
| 43 | `abGW.A77S` | func | `(i32) -> ()` |
| 44 | `abGW.UCaC` | func | `(i32) -> ()` |
| 45 | `abGW.DowP` | func | `() -> (i32)` |
| 46 | `abGW.O8WD` | func | `(i32 i32) -> (i32)` |
| 47 | `abGW.sSIf` | func | `(i32 i32) -> (i32)` |
| 48 | `abGW.eDw3` | func | `(i32) -> (i32)` |
| 49 | `abGW.nFoS` | func | `(i32) -> (i32)` |
| 50 | `abGW.qV6E` | func | `(i32) -> (i32)` |
| 51 | `abGW.xU5m` | func | `(i32 i32) -> ()` |
| 52 | `abGW.bI49` | func | `(i32) -> (i32)` |
| 53 | `abGW.BH9C` | func | `(i32) -> ()` |
| 54 | `abGW.PnfL` | func | `(i32 i32) -> (i32)` |
| 55 | `abGW.s2Y0` | func | `(i32) -> (i32)` |
| 56 | `abGW.X3Oj` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `abGW.xmvf` | func | `(i32) -> (i32)` |
| 58 | `abGW.TI6g` | func | `(i32 i32) -> ()` |
| 59 | `abGW.Wr4d` | func | `(i32 i32) -> (i32)` |
| 60 | `abGW.Azlb` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `abGW.dwNe` | func | `(i32 i32 i32) -> (i32)` |
| 62 | `abGW.ibi3` | func | `(i32 i32 i32) -> ()` |
| 63 | `abGW.oUbC` | func | `(i32 i32) -> ()` |
| 64 | `abGW.hTQy` | func | `(i32) -> (i32)` |
| 65 | `abGW.TfX3` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `abGW.ESWa` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `abGW.CWcT` | func | `(i32) -> ()` |
| 68 | `abGW.oLXs` | func | `(i32 i32 i32) -> ()` |
| 69 | `abGW.KZJl` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `abGW.dZL1` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `abGW.t9yd` | func | `(i32 i32 f64) -> ()` |
| 72 | `abGW.xB6Q` | func | `(i32) -> (i32)` |
| 73 | `abGW.GIPc` | func | `(i32 i32) -> ()` |
| 74 | `abGW.g4F1` | func | `(i32 i32 i32) -> ()` |
| 75 | `abGW.jzvD` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `abGW.ISGz` | func | `(i32 i32) -> ()` |
| 77 | `abGW.PJDA` | func | `(i32 i32 i32) -> ()` |
| 78 | `abGW.WOR1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `abGW.PYBs` | func | `(i32) -> ()` |
| 80 | `abGW.y1xB` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `abGW.iUSW` | func | `(i32 i32 i32) -> ()` |
| 82 | `abGW.IC7f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `abGW.KKZd` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `abGW.jQ2h` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `abGW.lNi3` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `abGW.lliI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `abGW.Szqo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `abGW.QigK` | func | `(i32 i32 i32) -> ()` |
| 89 | `abGW.HGeK` | func | `(i32) -> ()` |
| 90 | `abGW.TgZL` | func | `(i32) -> (i32)` |
| 91 | `abGW.yucQ` | func | `(i32 i32) -> (i32)` |
| 92 | `abGW.TMN5` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `abGW.uVfX` | func | `(i32 i32 i32) -> ()` |
| 94 | `abGW.P7mg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `abGW.Cktp` | func | `() -> (f64)` |
| 96 | `abGW.Q9Ag` | func | `() -> (f64)` |
| 97 | `abGW.IYD3` | func | `(i32 i32) -> ()` |
| 98 | `abGW.zftZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `abGW.shHA` | func | `(i32) -> (i32)` |
| 100 | `abGW.alui` | func | `(i32) -> (i32)` |
| 101 | `abGW.YsJN` | func | `(i32) -> (i32)` |
| 102 | `abGW.HYNO` | func | `() -> (i32)` |
| 103 | `abGW.j4qM` | func | `() -> (i32)` |
| 104 | `abGW.IG9q` | func | `() -> (i32)` |
| 105 | `abGW.aAcd` | func | `() -> (i32)` |
| 106 | `abGW.xiZm` | func | `(i32 i32) -> (i32)` |
| 107 | `abGW.DOjS` | func | `(i32) -> ()` |
| 108 | `abGW.ei1D` | func | `(i32 i32) -> (i32)` |
| 109 | `abGW.X1Kh` | func | `(i32) -> (i32)` |
| 110 | `abGW.MBNp` | func | `() -> (f64)` |
| 111 | `abGW.MDzl` | func | `(i32 i32) -> (i32)` |
| 112 | `abGW.u7Yd` | func | `(i32) -> (i32)` |
| 113 | `abGW.NAHX` | func | `(i32 i32) -> ()` |
| 114 | `abGW.oR3t` | func | `(i32 i32) -> ()` |
| 115 | `abGW.yF0l` | func | `(i32 i32) -> ()` |
| 116 | `abGW.Lybk` | func | `(i32 f32) -> ()` |
| 117 | `abGW.KAyV` | func | `(i32 f32) -> ()` |
| 118 | `abGW.L9U2` | func | `(i32 i32) -> ()` |
| 119 | `abGW.NBBD` | func | `(i32 i32) -> ()` |
| 120 | `abGW.tb0o` | func | `(i32 i32) -> ()` |
| 121 | `abGW.DboF` | func | `(i32 i32) -> ()` |
| 122 | `abGW.RWEG` | func | `(i32 i32 i32) -> ()` |
| 123 | `abGW.EzeK` | func | `(i32 i32) -> (i32)` |
| 124 | `abGW.Wdyo` | func | `(i32 i32) -> (i32)` |
| 125 | `abGW.ywc9` | func | `(i32 i32) -> ()` |
| 126 | `abGW.AFBE` | func | `(i32 i32) -> ()` |
| 127 | `abGW.BLvI` | func | `(i32 i32) -> ()` |
| 128 | `abGW.THy5` | func | `(i32 i32) -> ()` |
| 129 | `abGW.uFj9` | func | `(i32 f64) -> ()` |
| 130 | `abGW.eoyK` | func | `(i32 f64) -> ()` |
| 131 | `abGW.Wff8` | func | `(i32 i32) -> ()` |
| 132 | `abGW.Fnpw` | func | `(i32 i32 i32) -> ()` |
| 133 | `abGW.KKxb` | func | `(i32 i32) -> ()` |
| 134 | `abGW.q7dr` | func | `(i32 i32) -> (i32)` |
| 135 | `abGW.ZB9s` | func | `(i32 i32 i32) -> ()` |
| 136 | `abGW.uFt3` | func | `(i32 i32 i32) -> ()` |
| 137 | `abGW.A8VE` | func | `(i32 i32) -> (i32)` |
| 138 | `abGW.vsTi` | func | `(i32 i32) -> (i32)` |
| 139 | `abGW.G9o5` | func | `(i32 i32 i32) -> ()` |
| 140 | `abGW.SfuI` | func | `(i32 i32 i32) -> ()` |
| 141 | `abGW.oN0G` | func | `(i32 i32) -> (i32)` |
| 142 | `abGW.mhuc` | func | `(i32) -> (i32)` |
| 143 | `abGW.ueWH` | func | `(i32) -> (i32)` |
| 144 | `abGW.Tox7` | func | `(i32 i32) -> ()` |
| 145 | `abGW.Oadn` | func | `(i32 i32) -> ()` |
| 146 | `abGW.RDBt` | func | `(i32 i32) -> ()` |
| 147 | `abGW.ZKuD` | func | `(i32 i32) -> ()` |
| 148 | `abGW.WWgR` | func | `(i32 i32) -> ()` |
| 149 | `abGW.YP0o` | func | `(i32 i32) -> ()` |
| 150 | `abGW.MO9x` | func | `(i32 i32) -> ()` |
| 151 | `abGW.SSJK` | func | `(i32 f64) -> ()` |
| 152 | `abGW.daSK` | func | `(i32 i32) -> ()` |
| 153 | `abGW.NACa` | func | `(i32 i32) -> ()` |
| 154 | `abGW.ApHl` | func | `(i32 i32) -> ()` |
| 155 | `abGW.t4pY` | func | `(i32 i32) -> ()` |
| 156 | `abGW.gWJn` | func | `(i32 i32) -> ()` |
| 157 | `abGW.vHfS` | func | `(i32 i32) -> ()` |
| 158 | `abGW.mf50` | func | `(i32 i32) -> ()` |
| 159 | `abGW.XjD1` | func | `(i32 i32) -> ()` |
| 160 | `abGW.daEj` | func | `(i32 i32) -> ()` |
| 161 | `abGW.wZYt` | func | `(i32 i32 i32) -> ()` |
| 162 | `abGW.tYPN` | func | `(i32 i32 i32) -> ()` |
| 163 | `abGW.U4LL` | func | `(i32 i32) -> (i32)` |
| 164 | `abGW.AOvQ` | func | `(i32 i32) -> ()` |
| 165 | `abGW.yDk7` | func | `(i32 i32) -> ()` |
| 166 | `abGW.c8cr` | func | `(i32 f64) -> ()` |
| 167 | `abGW.afyx` | func | `(i32 i32) -> ()` |
| 168 | `abGW.NfbI` | func | `(i32 i32) -> ()` |
| 169 | `abGW.tiAn` | func | `(i32 i32) -> ()` |
| 170 | `abGW.LYNU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `abGW.AbRn` | func | `(i32 i32) -> ()` |
| 172 | `abGW.pTG3` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `abGW.SGU0` | func | `(i32 f64) -> ()` |
| 174 | `abGW.zy5B` | func | `(i32 f64) -> ()` |
| 175 | `abGW.EjHC` | func | `(i32 f64) -> ()` |
| 176 | `abGW.a21k` | func | `(i32 f64) -> ()` |
| 177 | `abGW.FrHV` | func | `(i32 i32) -> ()` |
| 178 | `abGW.zy10` | func | `(i32 i32) -> ()` |
| 179 | `abGW.B7ZA` | func | `(i32 i32) -> ()` |
| 180 | `abGW.yqrC` | func | `(i32 i32) -> ()` |
| 181 | `abGW.kksF` | func | `(i32 i32) -> ()` |
| 182 | `abGW.CrPI` | func | `(i32 i32 i32) -> ()` |
| 183 | `abGW.B3gr` | func | `(i32 i32) -> ()` |
| 184 | `abGW.xakg` | func | `(i32 f32) -> ()` |
| 185 | `abGW.cxWR` | func | `(i32 i32) -> ()` |
| 186 | `abGW.chaz` | func | `(i32 i32) -> ()` |
| 187 | `abGW.njAS` | func | `(i32 i32) -> ()` |
| 188 | `abGW.GGcu` | func | `(i32 i32) -> ()` |
| 189 | `abGW.E3BC` | func | `(i32 i32) -> ()` |
| 190 | `abGW.Noli` | func | `(i32 i32) -> ()` |
| 191 | `abGW.fRwt` | func | `(i32 i32) -> ()` |
| 192 | `abGW.CzYE` | func | `(i32 i32) -> ()` |
| 193 | `abGW.KtWm` | func | `(i32 i32) -> ()` |
| 194 | `abGW.zHh5` | func | `(i32 i32) -> ()` |
| 195 | `abGW.RHBF` | func | `(i32 i32) -> ()` |
| 196 | `abGW.j4qo` | func | `(i32 i32) -> ()` |
| 197 | `abGW.V8b3` | func | `(i32 i32) -> (i32)` |
| 198 | `abGW.qW1f` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `abGW.Z5ZD` | func | `(i32 i32) -> ()` |
| 200 | `abGW.uLJO` | func | `(i32 i32 i32) -> ()` |
| 201 | `abGW.Xo24` | func | `(i32 i32) -> (i32)` |
| 202 | `abGW.NzI1` | func | `(i32) -> (i32)` |
| 203 | `abGW.ZQfJ` | func | `(i32 i32) -> ()` |
| 204 | `abGW.iZw7` | func | `(i32 i32) -> ()` |
| 205 | `abGW.Jnfa` | func | `(i32 i32) -> ()` |
| 206 | `abGW.vtfK` | func | `(i32 i32) -> ()` |
| 207 | `abGW.LxYJ` | func | `(i32 i32) -> ()` |
| 208 | `abGW.QeHU` | func | `(i32 i32) -> ()` |
| 209 | `abGW.X3v7` | func | `(i32 i32) -> ()` |
| 210 | `abGW.Dj2k` | func | `(i32 i32) -> ()` |
| 211 | `abGW.FWnk` | func | `(i32) -> (i32)` |
| 212 | `abGW.iXkD` | func | `(i32 i32 i32) -> ()` |
| 213 | `abGW.S5FR` | func | `(i32 i32) -> ()` |
| 214 | `abGW.oQIt` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `abGW.fYKJ` | func | `(i32 i32) -> ()` |
| 216 | `abGW.hNFn` | func | `(i32) -> ()` |
| 217 | `abGW.DDwd` | func | `(i32 i32) -> ()` |
| 218 | `abGW.aUGs` | func | `(i32) -> (i32)` |
| 219 | `abGW.wot5` | func | `(i32 i32 i32) -> ()` |
| 220 | `abGW.Bk9U` | func | `(i32 i32) -> ()` |
| 221 | `abGW.zblQ` | func | `(i32 i32) -> ()` |
| 222 | `abGW.oJoq` | func | `(i32 i32) -> ()` |
| 223 | `abGW.uXNP` | func | `(i32 i32) -> ()` |
| 224 | `abGW.vorF` | func | `(i32 i32) -> (i32)` |
| 225 | `abGW.PUeD` | func | `(i32 i32) -> ()` |
| 226 | `abGW.X5uJ` | func | `(i32 i32) -> ()` |
| 227 | `abGW.T3sb` | func | `(i32 i32) -> ()` |
| 228 | `abGW.HTmU` | func | `(i32 i32) -> ()` |
| 229 | `abGW.GsPo` | func | `(i32 i32) -> ()` |
| 230 | `abGW.Ew4b` | func | `(i32 i32) -> ()` |
| 231 | `abGW.yuFu` | func | `(i32 i32) -> ()` |
| 232 | `abGW.yhv4` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `abGW.cM0s` | func | `(i32) -> (i32)` |
| 234 | `abGW.d7BC` | func | `(i32) -> ()` |
| 235 | `abGW.sWVN` | func | `(i32 f64) -> ()` |
| 236 | `abGW.rjDD` | func | `(i32 i32) -> ()` |
| 237 | `abGW.IKz9` | func | `(i32 i32) -> ()` |
| 238 | `abGW.pYBw` | func | `(i32 i32 i32) -> ()` |
| 239 | `abGW.gm22` | func | `(i32 i32) -> (i32)` |
| 240 | `abGW.OWZz` | func | `(i32 i32) -> ()` |
| 241 | `abGW.ZoS7` | func | `(i32 i32) -> ()` |
| 242 | `abGW.auhI` | func | `(i32 i32) -> ()` |
| 243 | `abGW.Xz3A` | func | `(i32 i32 i32) -> ()` |
| 244 | `abGW.vvuT` | func | `(i32 i32) -> ()` |
| 245 | `abGW.A7FD` | func | `(i32 i32) -> ()` |
| 246 | `abGW.d9rZ` | func | `(i32 i32) -> ()` |
| 247 | `abGW.fqMj` | func | `(i32 i32 i32) -> ()` |
| 248 | `abGW.dpt4` | func | `(i32 i32) -> ()` |
| 249 | `abGW.UMVn` | func | `(i32 i32) -> ()` |
| 250 | `abGW.L7kn` | func | `(i32 i32 i32) -> ()` |
| 251 | `abGW.mKIK` | func | `(i32 i32) -> (i32)` |
| 252 | `abGW.DjsM` | func | `(i32 i32) -> ()` |
| 253 | `abGW.D7JI` | func | `(i32 i32 i32) -> ()` |
| 254 | `abGW.UiUs` | func | `(i32 i32) -> ()` |
| 255 | `abGW.PrIr` | func | `(i32 f64) -> ()` |
| 256 | `abGW.HljN` | func | `(i32 i32) -> ()` |
| 257 | `abGW.dRAy` | func | `(i32 f64) -> ()` |
| 258 | `abGW.yGmj` | func | `(i32 i32 i32) -> ()` |
| 259 | `abGW.Dxhf` | func | `(i32 i32) -> ()` |
| 260 | `abGW.VD3G` | func | `(i32 i32 i32) -> ()` |
| 261 | `abGW.sH3K` | func | `(i32 i32) -> ()` |
| 262 | `abGW.AGkp` | func | `(i32 i32) -> ()` |
| 263 | `abGW.ybA4` | func | `(i32 i32) -> ()` |
| 264 | `abGW.ydaT` | func | `(i32 i32 i32) -> ()` |
| 265 | `abGW.lNx9` | func | `(i32 i32) -> ()` |
| 266 | `abGW.y49P` | func | `(i32 i32) -> ()` |
| 267 | `abGW.IAHe` | func | `(i32 i32) -> ()` |
| 268 | `abGW.o9lc` | func | `(i32 i32) -> ()` |
| 269 | `abGW.nBB7` | func | `(i32 f32) -> ()` |
| 270 | `abGW.RwpK` | func | `(i32 f32) -> ()` |
| 271 | `abGW.KspF` | func | `(i32 i32) -> ()` |
| 272 | `abGW.YX5g` | func | `(i32 i32) -> ()` |
| 273 | `abGW.YssR` | func | `(i32 i32) -> ()` |
| 274 | `abGW.FZvU` | func | `(i32 i32) -> ()` |
| 275 | `abGW.x7Te` | func | `(i32 i32) -> ()` |
| 276 | `abGW.p0QN` | func | `(i32 i32) -> ()` |
| 277 | `abGW.fYET` | func | `(i32 i32) -> ()` |
| 278 | `abGW.xj2D` | func | `(i32 i32) -> ()` |
| 279 | `abGW.NZBj` | func | `(i32 i32) -> ()` |
| 280 | `abGW.lBIl` | func | `(i32 i32) -> ()` |
| 281 | `abGW.XzEw` | func | `(i32 i32) -> ()` |
| 282 | `abGW.RVll` | func | `(i32 i32) -> ()` |
| 283 | `abGW.BBVF` | func | `(i32 i32) -> ()` |
| 284 | `abGW.VvXy` | func | `(i32 i32) -> ()` |
| 285 | `abGW.H5tw` | func | `(i32 i32) -> ()` |
| 286 | `abGW.i2Gw` | func | `(i32 i32) -> ()` |
| 287 | `abGW.qqKb` | func | `(i32 i32) -> ()` |
| 288 | `abGW.IS1x` | func | `(i32 i32) -> ()` |
| 289 | `abGW.qBp5` | func | `(i32 i32 i32) -> ()` |
| 290 | `abGW.jWS7` | func | `(i32 i32 i32) -> ()` |
| 291 | `abGW.peT9` | func | `(i32 i32) -> ()` |
| 292 | `abGW.rRZB` | func | `(i32 i32) -> ()` |
| 293 | `abGW.sxwz` | func | `(i32 i32) -> ()` |
| 294 | `abGW.wPSi` | func | `(i32 i32) -> ()` |
| 295 | `abGW.Ixyn` | func | `(i32 i32) -> ()` |
| 296 | `abGW.vPi2` | func | `(i32 i32) -> ()` |
| 297 | `abGW.ArJR` | func | `(i32 i32) -> ()` |
| 298 | `abGW.OXlZ` | func | `(i32 i32) -> ()` |
| 299 | `abGW.kbKC` | func | `(i32 i32) -> ()` |
| 300 | `abGW.ns22` | func | `(i32 i32) -> ()` |
| 301 | `abGW.XEPm` | func | `(i32 i32) -> ()` |
| 302 | `abGW.NOid` | func | `(i32 i32) -> (i32)` |
| 303 | `abGW.f1Y0` | func | `(i32 i32) -> ()` |
| 304 | `abGW.FDjN` | func | `(i32 i32 i32) -> ()` |
| 305 | `abGW.osjG` | func | `(i32 i32) -> ()` |
| 306 | `abGW.Nkr9` | func | `(i32 i32) -> ()` |
| 307 | `abGW.Joq0` | func | `(i32 i32) -> ()` |
| 308 | `abGW.jk4B` | func | `(i32 i32 i32) -> ()` |
| 309 | `abGW.evbQ` | func | `(i32 i32) -> (i32)` |
| 310 | `abGW.e9zq` | func | `(i32 i32 i32) -> ()` |
| 311 | `abGW.T4GU` | func | `(i32 i32 i32) -> ()` |
| 312 | `abGW.xk55` | func | `(i32 i32) -> ()` |
| 313 | `abGW.fH0H` | func | `(i32 i32) -> ()` |
| 314 | `abGW.Wh2a` | func | `(i32 i32) -> ()` |
| 315 | `abGW.Frsi` | func | `(i32 i32) -> ()` |
| 316 | `abGW.KOMU` | func | `(i32 i32) -> (i32)` |
| 317 | `abGW.Uwyt` | func | `(i32) -> (i32)` |
| 318 | `abGW.GjFA` | func | `(i32) -> (i32)` |
| 319 | `abGW.K7S7` | func | `(i32) -> (i32)` |
| 320 | `abGW.r296` | func | `(i32) -> (i32)` |
| 321 | `abGW.hZJT` | func | `(i32) -> (i32)` |
| 322 | `abGW.cClc` | func | `(i32) -> (i32)` |
| 323 | `abGW.ZKsN` | func | `(i32) -> (i32)` |
| 324 | `abGW.ukC0` | func | `(i32) -> (i32)` |
| 325 | `abGW.p4pA` | func | `(i32) -> (i32)` |
| 326 | `abGW.P7bl` | func | `(i32) -> (i32)` |
| 327 | `abGW.JNtv` | func | `(i32) -> (i32)` |
| 328 | `abGW.pDye` | func | `(i32) -> (i32)` |
| 329 | `abGW.jQLh` | func | `(i32) -> (i32)` |
| 330 | `abGW.PQpu` | func | `(i32) -> (i32)` |
| 331 | `abGW.Q9FA` | func | `(i32) -> (f64)` |
| 332 | `abGW.wka2` | func | `(i32) -> (f64)` |
| 333 | `abGW.yE66` | func | `(i32) -> (i32)` |
| 334 | `abGW.Rq0t` | func | `(i32) -> (f64)` |
| 335 | `abGW.NdOD` | func | `(i32) -> (i32)` |
| 336 | `abGW.K0uL` | func | `(i32) -> (i32)` |
| 337 | `abGW.VV5h` | func | `(i32) -> (i32)` |
| 338 | `abGW.LVrw` | func | `(i32) -> (i32)` |
| 339 | `abGW.WQv0` | func | `(i32) -> (i32)` |
| 340 | `abGW.myvx` | func | `(i32) -> (i32)` |
| 341 | `abGW.Dldl` | func | `(i32) -> (i32)` |
| 342 | `abGW.OEY2` | func | `(i32) -> (i32)` |
| 343 | `abGW.AsGc` | func | `(i32) -> (i32)` |
| 344 | `abGW.Gigs` | func | `(i32) -> (i32)` |
| 345 | `abGW.Rc9i` | func | `(i32) -> (i32)` |
| 346 | `abGW.CHTo` | func | `(i32) -> (i32)` |
| 347 | `abGW.J4Zk` | func | `(i32) -> (i32)` |
| 348 | `abGW.AoIX` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `abGW.AM16` | func | `() -> (i32)` |
| 350 | `abGW.d1rs` | func | `(i32 i32) -> ()` |
| 351 | `abGW.MQhl` | func | `(i32 i32 i32) -> ()` |
| 352 | `abGW.tGZB` | func | `(i32 i32 i32) -> ()` |
| 353 | `abGW.TOXd` | func | `(i32 i32) -> (i32)` |
| 354 | `abGW.HFIa` | func | `(i32) -> (i32)` |
| 355 | `abGW.szOv` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `abGW.aG5l` | func | `(i32) -> ()` |
| 357 | `abGW.GvCN` | func | `(i32) -> (i32)` |
| 358 | `abGW.RV68` | func | `(i32 i32) -> ()` |
| 359 | `abGW.g1PH` | func | `(i32) -> (i32)` |
| 360 | `abGW.lZyN` | func | `(i32) -> (i32)` |
| 361 | `abGW.IQ8S` | func | `(i32) -> (i32)` |
| 362 | `abGW.zt7B` | func | `(i32) -> (i32)` |
| 363 | `abGW.wJVJ` | func | `(i32) -> (i32)` |
| 364 | `abGW.YgL8` | func | `(i32 i32) -> ()` |
| 365 | `abGW.MxRn` | func | `(i32 i32) -> ()` |
| 366 | `abGW.wa5L` | func | `(i32 i32) -> ()` |
| 367 | `abGW.HyIT` | func | `(i32 i32) -> ()` |
| 368 | `abGW.wrJR` | func | `(i32 i32) -> ()` |
| 369 | `abGW.i2re` | func | `(i32 i32) -> ()` |
| 370 | `abGW.AcbN` | func | `(i32 i32) -> ()` |
| 371 | `abGW.XBEa` | func | `(i32 i32 i32) -> ()` |
| 372 | `abGW.IIgF` | func | `(i32 i32) -> ()` |
| 373 | `abGW.a7fR` | func | `(i32 i32) -> (i32)` |
| 374 | `abGW.OlSV` | func | `(i32) -> (i32)` |
| 375 | `abGW.isPw` | func | `(i32) -> (i32)` |
| 376 | `abGW.mR62` | func | `(i32 i32) -> ()` |
| 377 | `abGW.BIDb` | func | `(i32) -> (i32)` |
| 378 | `abGW.H8Gb` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `abGW.PMCk` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `abGW.FG5u` | func | `(i32 i32) -> ()` |
| 381 | `abGW.hJ7u` | func | `(i32) -> (i32)` |
| 382 | `abGW.XTGh` | func | `(i32) -> (i32)` |
| 383 | `abGW.JKc6` | func | `(i32) -> (i32)` |
| 384 | `abGW.wlqN` | func | `(i32) -> (i32)` |
| 385 | `abGW.sghB` | func | `(i32) -> (i32)` |
| 386 | `abGW.a6N9` | func | `(i32) -> (i32)` |
| 387 | `abGW.we98` | func | `(i32 i32) -> ()` |
| 388 | `abGW.Y7Mf` | func | `(i32 i32) -> (i32)` |
| 389 | `abGW.xkfh` | func | `(i32 i32) -> (i32)` |
| 390 | `abGW.YOI3` | func | `(i32 i32) -> (i32)` |
| 391 | `abGW.xaCk` | func | `(i32 i32) -> (i32)` |
| 392 | `abGW.hWYk` | func | `(i32 i32) -> (i32)` |
| 393 | `abGW.yl3J` | func | `(i32 i32) -> (i32)` |
| 394 | `abGW.YaJD` | func | `(f64) -> (i32)` |
| 395 | `abGW.WbDP` | func | `(i32 i32) -> (i32)` |
| 396 | `abGW.gaXJ` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `XUdA` | func | 3788 | `(i32) -> (i32)` |
| `Rl2w` | func | 3007 | `(i32 i32) -> (i32)` |
| `jAIy` | func | 1543 | `(i32) -> (i32)` |
| `WWeR` | func | 2806 | `(i32 i32) -> (i32)` |
| `qmgk` | func | 1933 | `(i32 f64 f64 f64) -> (i32)` |
| `k3jL` | func | 871 | `(i32) -> (i32)` |
| `rN0s` | func | 2993 | `(i32) -> (i32)` |
| `Gn18` | func | 2894 | `(i32 i32 f64) -> ()` |
| `VDbK` | func | 1916 | `(i32 i32) -> (i32)` |
| `x65t` | func | 3015 | `(i32) -> (i32)` |
| `ZZRr` | func | 3321 | `(i32) -> (i32)` |
| `ZCmQ` | func | 3589 | `(i32 i32) -> (i32 i32)` |
| `dTSg` | func | 3546 | `(i32 i32) -> (i32)` |
| `wJJe` | func | 3815 | `() -> (i32)` |
| `PVBP` | func | 1612 | `(i32 i32 i32) -> (i32)` |
| `DTPv` | func | 2991 | `(i32 i32 i32) -> (i32)` |
| `Nql6` | func | 3064 | `(i32) -> ()` |
| `lGXn` | func | 1980 | `(i32 i32 i32 i32) -> (i32)` |
| `akv8` | func | 2207 | `(i32 f64) -> (f64)` |
| `LwOn` | func | 844 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ELHc` | func | 3018 | `(i32 i32) -> ()` |
| `Np9Q` | func | 2194 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Lhuh` | func | 1839 | `(i32 f64) -> (f64)` |
| `Y9yG` | func | 3016 | `(i32) -> (i32)` |
| `hsjN` | func | 3560 | `(i32 i32) -> ()` |
| `ETB6` | func | 2575 | `(i32 f64) -> (i32)` |
| `aNdd` | func | 3659 | `(i32 i32 i32) -> ()` |
| `DQSA` | func | 2995 | `(i32 i32) -> ()` |
| `y3iN` | func | 3732 | `() -> ()` |
| `Ea1C` | func | 2839 | `(i32 i32) -> (i32)` |
| `cDYC` | func | 2859 | `(i32 i32) -> ()` |
| `w6Pf` | func | 1470 | `(i32 i32 i32 i32) -> (i32)` |
| `DBuX` | func | 1820 | `(i32 i32) -> (i32)` |
| `Q75G` | func | 2550 | `(i32) -> (i32)` |
| `SB3A` | func | 1849 | `(i32 i32 i32) -> (i32)` |
| `Y8AP` | func | 3183 | `(i32 i32) -> ()` |
| `G1Sv` | func | 2858 | `(i32 i32 i32 i32) -> (i32)` |
| `pqnQ` | func | 2747 | `(i32 i32) -> ()` |
| `STiq` | func | 2114 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t2pY` | func | 2994 | `(i32) -> (i32)` |
| `GFoO` | func | 2718 | `(i32 i32) -> ()` |
| `luJ7` | func | 1963 | `(i32 i32 i32 i32 i32) -> ()` |
| `bvBs` | func | 3606 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `tAM3` | func | 3388 | `(i32) -> (i32)` |
| `i9oj` | func | 1799 | `(i32 i32) -> (i32)` |
| `KkNZ` | func | 2437 | `(i32 f64) -> (i32)` |
| `Rppw` | func | 1353 | `(i32 i32) -> (i32)` |
| `nH9n` | func | 3621 | `() -> (i32 i32)` |
| `aQDe` | func | 2975 | `(i32) -> (i32)` |
| `X7SN` | func | 2971 | `(i32) -> (i32)` |
| `FGp2` | func | 3348 | `(i32) -> (i32)` |
| `eTsY` | func | 1765 | `(i32 i32 i32 i32) -> ()` |
| `mAET` | func | 3017 | `(i32) -> (i32)` |
| `RrAu` | global | 2 | `` |
| `KTWD` | func | 3525 | `() -> ()` |
| `rTtJ` | func | 3590 | `(i32 i32) -> (i32 i32)` |
| `K11y` | func | 1694 | `(i32) -> (i32)` |
| `yz08` | func | 2454 | `(i32 f64 f64 f64) -> (i32)` |
| `l3q7` | func | 3408 | `(i32) -> (f64)` |
| `TyTq` | global | 1 | `` |
| `D6f5` | func | 3580 | `(i32 i32 i32) -> (i32 i32)` |
| `Z7VG` | func | 3783 | `() -> (f64)` |
| `VqbV` | func | 2474 | `(i32 i32) -> ()` |
| `PyBH` | func | 2676 | `(i32 f64) -> (i32)` |
| `IIsu` | func | 2372 | `(i32 i32 i32 i32) -> ()` |
| `MDst` | func | 1686 | `(i32 i32) -> (i32)` |
| `oR1T` | func | 3730 | `(i32) -> ()` |
| `gopq` | func | 3605 | `(i32) -> (i32 i32)` |
| `Dfsk` | func | 2804 | `(i32 i32) -> (i32)` |
| `ZKVb` | func | 3588 | `(i32 i32) -> (i32 i32)` |
| `IUE8` | func | 1503 | `(i32 i32 i32) -> ()` |
| `H495` | func | 3359 | `(i32) -> ()` |
| `WMpu` | func | 2623 | `(i32 i32) -> (i32)` |
| `RmqR` | func | 2970 | `(i32) -> (f64)` |
| `bgGF` | func | 2131 | `(i32 i32) -> (i32)` |
| `rDDf` | func | 3046 | `(i32 i32) -> ()` |
| `TMug` | func | 918 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Z7hi` | func | 3104 | `(i32 i32) -> ()` |
| `pTWS` | func | 1661 | `(i32 f64 f64) -> (i32)` |
| `kGKk` | func | 1131 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AcsU` | func | 3741 | `(i32) -> ()` |
| `yPr0` | func | 2805 | `(i32 i32) -> (i32)` |
| `CUH8` | func | 3005 | `(i32) -> (i32)` |
| `OeW8` | func | 1052 | `(i32 i32) -> (i32)` |
| `jADn` | func | 2232 | `(i32 i32 i32 i32) -> (i32)` |
| `UTZ2` | func | 3620 | `() -> (i32 i32)` |
| `mpaa` | func | 1080 | `(i32 i32) -> (i32)` |
| `mhP2` | func | 2953 | `(i32 i32) -> ()` |
| `SHiv` | func | 1929 | `(i32 i32) -> ()` |
| `BczJ` | func | 2206 | `() -> (i32)` |
| `Mx8L` | func | 3592 | `(i32 i32) -> (i32 i32)` |
| `FrSz` | func | 3603 | `(i32) -> (i32 i32)` |
| `wHVz` | func | 3554 | `(i32 i32 i32 i32) -> (i32)` |
| `A7F2` | func | 2996 | `(i32) -> (i32)` |
| `LDTK` | func | 1901 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ATsr` | func | 1082 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `exp1` | func | 1873 | `(i32 i32 i32 i32) -> (i32)` |
| `kga5` | func | 2499 | `(i32 i32 f64) -> ()` |
| `LNTu` | func | 1569 | `(i32 i32) -> (i32)` |
| `K0Uv` | func | 3591 | `(i32 i32) -> (i32 i32)` |
| `LoXN` | func | 3105 | `() -> (i32)` |
| `qUqB` | func | 2803 | `(i32 i32) -> (i32)` |
| `Pq3b` | func | 1981 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GXRl` | func | 1102 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `HgMP` | func | 2287 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `OiIz` | func | 2868 | `(i32) -> (f64)` |
| `PlZ4` | func | 2214 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LCXN` | func | 832 | `(i32 i32) -> (i32)` |
| `g5yC` | func | 1552 | `(i32) -> (i32)` |
| `s9Ua` | func | 2279 | `(i32 i32) -> (i32)` |
| `g8Hx` | func | 2972 | `(i32) -> (i32)` |
| `AYFQ` | func | 1792 | `(i32 i32 i32 i32) -> (i32)` |
| `CNI8` | func | 1524 | `(i32 i32 i32) -> (i32)` |
| `fEEd` | func | 2259 | `(i32 i32 f64 f64 f64) -> ()` |
| `EyMp` | func | 2954 | `(i32) -> (i32)` |
| `s488` | func | 3619 | `() -> (i32 i32)` |
| `HuoR` | func | 3580 | `(i32 i32 i32) -> (i32 i32)` |
| `nHsP` | func | 913 | `(i32 i32 i32 i32) -> (i32)` |
| `kP5Q` | func | 2990 | `(i32) -> ()` |
| `dBwa` | func | 1836 | `(i32 i32) -> (i32)` |
| `kCE7` | func | 1741 | `() -> (i32)` |
| `hL1u` | func | 883 | `(i32 i32) -> (i32)` |
| `W664` | func | 3789 | `(i32) -> ()` |
| `l5i8` | func | 3805 | `() -> (i32)` |
| `aW7X` | func | 1354 | `(i32 i32) -> ()` |
| `Srbq` | func | 2587 | `(i32 i32) -> (i32)` |
| `BYN5` | func | 2974 | `(i32) -> (i32)` |
| `lIQU` | func | 3580 | `(i32 i32 i32) -> (i32 i32)` |
| `omLf` | func | 3646 | `(i32 i32 i32 i32) -> ()` |
| `Ma2Z` | func | 2976 | `(i32) -> (i32)` |
| `elce` | func | 1598 | `(i32 i32) -> (i32)` |
| `uz8d` | func | 3601 | `(i32) -> (i32 i32)` |
| `cobN` | func | 2475 | `(i32 i32) -> (i32)` |
| `w9cL` | func | 3607 | `(i32) -> (i32 i32)` |
| `yVTX` | func | 1034 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `byqD` | func | 3719 | `(i32 i32 i32) -> ()` |
| `VOlC` | func | 2977 | `(i32) -> (i32)` |
| `QKYO` | func | 2411 | `(i32 i32) -> ()` |
| `L0cF` | func | 3744 | `(i32) -> ()` |
| `gJVf` | func | 2989 | `(i32 i32) -> ()` |
| `LTPy` | func | 3198 | `(i32 i32) -> ()` |
| `V1i8` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `WC3G` | func | 3602 | `(i32) -> (i32 i32)` |
| `OWmv` | func | 3593 | `(i32 i32) -> (i32 i32)` |
| `H6Gt` | func | 2293 | `(i32) -> ()` |
| `VRKb` | func | 3604 | `(i32) -> (i32 i32)` |
| `tpEC` | func | 1736 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `eYBN` | func | 3580 | `(i32 i32 i32) -> (i32 i32)` |
| `hVru` | func | 3820 | `() -> (i32)` |
| `nfD9` | func | 2015 | `(i32) -> ()` |
| `ICvG` | func | 2705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `za7p` | func | 931 | `(i32 i32 i32) -> (i32)` |
| `R4jA` | func | 2104 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G3sE` | func | 2973 | `(i32) -> (i32)` |
| `dNYS` | func | 3685 | `() -> (i32)` |
| `RgNv` | func | 2965 | `() -> (i32)` |
| `zUWK` | func | 2978 | `(i32) -> (i32)` |
| `qmcW` | func | 3816 | `(f64) -> (f64)` |
| `S4Gm` | func | 726 | `(i32 i32 i32) -> (i32)` |
| `w1d6` | func | 1784 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `icH0` | func | 2715 | `(i32 i32 i32 i32 i32) -> ()` |
| `TLmB` | func | 1835 | `(i32 i32) -> (i32)` |
| `sqWG` | func | 1565 | `(i32) -> ()` |
| `VTBq` | func | 3201 | `(i32 i32 i32) -> (i32)` |
| `jRo1` | func | 3594 | `(i32 i32) -> (i32 i32)` |
| `o3D0` | func | 2915 | `(i32) -> (i32)` |
| `Cxhm` | func | 1660 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hScc` | func | 2979 | `(i32) -> (i32)` |
| `wnaD` | func | 3657 | `(i32 i32 i32) -> (i32)` |
| `biXY` | func | 3006 | `(i32 i32) -> (i32)` |
| `Bwm8` | func | 1689 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RAX7` | func | 2265 | `(i32 i32) -> ()` |
| `b4D9` | func | 3337 | `(i32) -> (i32)` |
| `rspY` | func | 3579 | `(i32 i32 i32) -> (i32 i32)` |
| `Ksa6` | func | 2893 | `(i32) -> (i32)` |
| `kcC2` | func | 2349 | `(i32) -> (i32)` |
| `jmMa` | func | 3821 | `() -> (i32)` |
| `UdG9` | func | 1668 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rZ2o` | func | 2371 | `(i32) -> (i32)` |
| `EaYK` | func | 2648 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zk4b` | func | 1469 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `TEzi` | func | 743 | `(i32 i32) -> (i32)` |
| `qbsm` | func | 3082 | `(i32) -> ()` |
| `kK2l` | func | 3314 | `(i32) -> (i32)` |
| `EKhF` | func | 2060 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 913 · max 913
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2724264, `i32` = i32.const 2725316

## Functions

- 3,437 bodies · 4,839,168 code bytes · avg 1.4 KB
- instruction scan: 3,437 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 125 |
| <= 128 bytes | 298 |
| <= 256 bytes | 445 |
| <= 512 bytes | 794 |
| <= 1024 bytes | 706 |
| <= 2048 bytes | 481 |
| <= 4096 bytes | 210 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,619 | 90,787 | local.get×26727, i32.const×9992, i32.load×5713, local.set×4976, local.tee×4689 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,294 | 52,641 | local.get×14865, i32.const×6208, i32.add×3096, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,674 | 16,389 | local.get×4649, i32.const×2253, i32.load×1015, i32.add×768, local.set×735 |
| 6 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,175 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,397 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 177 | 45,056 | 20,356 | local.get×5714, i32.const×2352, local.set×1152, i32.load×996, br_if×990 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 227 | `(i32 i32) -> ()` | 10 | 39,488 | 19,085 | local.get×6767, i32.load×1870, i32.const×1409, end×1213, i32.add×1083 |
| 255 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 838 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1882 | `(i32 i32) -> (i32)` | 180 | 63,375 | 22,469 | local.get×7811, i32.const×2652, i64.store×2604, i64.load×1551, i64.const×1273 |
| 2340 | `(i32 i32) -> ()` | 112 | 41,881 | 18,557 | local.get×5410, i32.const×1775, local.set×960, local.tee×786, end×712 |
| 2831 | `(i32 i32) -> ()` | 406 | 146,384 | 65,533 | local.get×18782, i32.const×8170, local.set×3875, i32.load×3170, end×2834 |
| 3371 | `(i32 i32 i32 i32) -> ()` | 135 | 27,177 | 12,344 | local.get×3646, i32.const×1376, local.tee×619, br_if×595, local.set×582 |
| 3372 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3396 | `(i32 i32) -> ()` | 157 | 35,308 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 646,603 |
| `i32.const` | 272,554 |
| `local.tee` | 117,599 |
| `local.set` | 113,840 |
| `i32.load` | 108,840 |
| `i32.add` | 103,549 |
| `end` | 94,181 |
| `br_if` | 76,519 |
| `i32.store` | 54,702 |
| `block` | 44,053 |
| `i64.store` | 40,183 |
| `i64.const` | 38,027 |
| `if` | 36,188 |
| `call` | 36,181 |
| `i64.load` | 29,632 |
| `i32.sub` | 28,555 |
| `br` | 27,396 |
| `i32.eqz` | 23,190 |
| `select` | 20,854 |
| `i32.and` | 20,048 |
| `i32.load8_u` | 19,920 |
| `i32.shl` | 19,069 |
| `i32.ne` | 19,060 |
| `i32.eq` | 16,735 |
| `i32.store8` | 15,772 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,437/3,437 (degraded: 0)
