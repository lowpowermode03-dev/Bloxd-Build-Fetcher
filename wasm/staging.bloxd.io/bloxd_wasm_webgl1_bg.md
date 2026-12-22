# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `n07lhx.7a0e17e6` · analyzed 2026-12-23T01:02:08+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.1e63a79e9fb70821a0d5.wasm
> 5,509,950 bytes (5.3 MB) · sha256 `3a50a6d447ccace5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,406,131 → 5,509,950 bytes (+103,819)
- defined functions 3,178 → 3,205
- code bytes 4,451,464 → 4,504,273
- data bytes 900,542 → 951,341
- name-section module id `d8a71da0597cf271.11440` → `38f1e0e46e6a9c91.11473`
- export identifiers rotated by the obfuscator: 1/182 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; `EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE`; `HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDam`; `]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]`; `gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg`; `vvvvvvvvvvvvvvvvwwwwwwwwwwwwwwwwvvvvvvvvvvvvvvvvwwwwwwwwwwww`
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`; ` !"#$%&'()*+,-./01234567in_sineout_sinein_out_sinein_quadout`; `DEEJJJJJJEEEEEEEHHHHDDEEEEEDDDDDDDDDDDDEEEEEEEEEDDDDDDEEEEEE`; `DEEJJJJJJHHHHEEEEEEEEEEEEEEEEEEEEEJJJJJJDDDEEEEEDDDDDDDDEEEE`; `schema23canChangeblockReachezBridgingezBridgingGrowMsezTower`; `surface depth slopesurface depthsurface cullsurface alphaatt`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,205 / 288 |
| Exports / imports | 182 / 289 |
| Code bytes (function bodies) | 4,504,273 (4.3 MB) |
| Total local variables | 34,299 |
| Instructions (scanable bodies) | 2,108,118 |
| Data segments / bytes | 4,570 / 951,341 |
| Element segments / entries | 1 / 798 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `38f1e0e46e6a9c91.11473` |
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
| 11 | data | 988,269 | 4570 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `h0uS.V4Zy` | memory | `[128..14648]` |
| 0 | `h0uS.j3Is` | func | `(i32) -> (f64)` |
| 1 | `h0uS.ejEB` | func | `(i32) -> (i32)` |
| 2 | `h0uS.hjs8` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `h0uS.zyHf` | func | `(i32) -> (i32)` |
| 4 | `h0uS.JoX7` | func | `(i32) -> ()` |
| 5 | `h0uS.HR94` | func | `(i32 i32) -> ()` |
| 6 | `h0uS.Vg8r` | func | `(i32 i32) -> ()` |
| 7 | `h0uS.QJdh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `h0uS.KlZn` | func | `(i32 i32) -> (i32)` |
| 9 | `h0uS.LC0X` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `h0uS.ebKw` | func | `(i32 i32) -> (i32)` |
| 11 | `h0uS.RuHs` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `h0uS.B9ms` | func | `(i32) -> (i32)` |
| 13 | `h0uS.yH3Y` | func | `(i32 i32) -> (i32)` |
| 14 | `h0uS.WUvN` | func | `(i32 i32) -> (i32)` |
| 15 | `h0uS.d13e` | func | `(i32 i32) -> ()` |
| 16 | `h0uS.EQ9B` | func | `(i32) -> (i32)` |
| 17 | `h0uS.WOzb` | func | `(i32) -> (i32)` |
| 18 | `h0uS.CKMc` | func | `(i32) -> (i32)` |
| 19 | `h0uS.H2Ii` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `h0uS.AQSb` | func | `(i32) -> ()` |
| 21 | `h0uS.Cy0E` | func | `(i32 i32) -> ()` |
| 22 | `h0uS.KUH2` | func | `(i32 i32) -> ()` |
| 23 | `h0uS.tGbZ` | func | `(i32 i32) -> (i32)` |
| 24 | `h0uS.jyGd` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `h0uS.vHZ7` | func | `(i32) -> (i32)` |
| 26 | `h0uS.y6Hx` | func | `() -> (f64)` |
| 27 | `h0uS.APjY` | func | `(i32 i32) -> ()` |
| 28 | `h0uS.N7D7` | func | `(i32) -> (i32)` |
| 29 | `h0uS.ijsq` | func | `(i32) -> (i32)` |
| 30 | `h0uS.cpAY` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `h0uS.R0Ok` | func | `(i32) -> (i32)` |
| 32 | `h0uS.ZZG7` | func | `(i32) -> (i32)` |
| 33 | `h0uS.m4Q4` | func | `(i32) -> (i32)` |
| 34 | `h0uS.ROq5` | func | `(i32 i32) -> (i32)` |
| 35 | `h0uS.nlpo` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `h0uS.lOe4` | func | `(i32) -> (i32)` |
| 37 | `h0uS.mW6z` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `h0uS.jY6t` | func | `(i32) -> (i32)` |
| 39 | `h0uS.uIr2` | func | `(i32 i32) -> ()` |
| 40 | `h0uS.E28T` | func | `(i32 i32) -> (i32)` |
| 41 | `h0uS.IbXM` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `h0uS.YNQq` | func | `(i32) -> (i32)` |
| 43 | `h0uS.wkd0` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `h0uS.pY0E` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `h0uS.Oojv` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `h0uS.ZZF5` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `h0uS.EmhN` | func | `() -> (i32)` |
| 48 | `h0uS.lWxX` | func | `(i32) -> ()` |
| 49 | `h0uS.gyqR` | func | `(i32 i32 i32) -> ()` |
| 50 | `h0uS.ltTu` | func | `(i32 i32) -> ()` |
| 51 | `h0uS.sdwJ` | func | `(i32 i32) -> ()` |
| 52 | `h0uS.IdqO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `h0uS.eetA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `h0uS.kIP3` | func | `(i32 f32 f32) -> ()` |
| 55 | `h0uS.lGWA` | func | `(i32 f32 f32) -> ()` |
| 56 | `h0uS.uUBk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `h0uS.yQR5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `h0uS.Nciv` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `h0uS.DrEu` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `h0uS.CumN` | func | `(i32 i32 i32) -> ()` |
| 61 | `h0uS.OYG0` | func | `(i32 i32 i32) -> ()` |
| 62 | `h0uS.XMlw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `h0uS.erRk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `h0uS.nKS1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `h0uS.a6lv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `h0uS.ftvZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `h0uS.EZ1P` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `h0uS.RBaK` | func | `(i32) -> (i32)` |
| 69 | `h0uS.Eyh4` | func | `(i32) -> ()` |
| 70 | `h0uS.JxL1` | func | `(i32) -> (i32)` |
| 71 | `h0uS.aKgy` | func | `(i32 i32) -> (i32)` |
| 72 | `h0uS.juBD` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `h0uS.FGFO` | func | `(i32 i32 i32) -> ()` |
| 74 | `h0uS.o1rn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `h0uS.dLjR` | func | `() -> (f64)` |
| 76 | `h0uS.yolM` | func | `() -> (f64)` |
| 77 | `h0uS.ILsm` | func | `(i32 i32) -> ()` |
| 78 | `h0uS.WBqB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `h0uS.icL5` | func | `(i32 i32 i32) -> ()` |
| 80 | `h0uS.HhRX` | func | `(i32 i32 i32) -> ()` |
| 81 | `h0uS.icPm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `h0uS.UedT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `h0uS.sKrV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `h0uS.odRe` | func | `(i32 i32) -> ()` |
| 85 | `h0uS.Qutp` | func | `(i32 i32) -> ()` |
| 86 | `h0uS.BuBE` | func | `(i32 i32 i32) -> ()` |
| 87 | `h0uS.r3WO` | func | `(i32 i32 i32) -> ()` |
| 88 | `h0uS.KbA2` | func | `(i32) -> (i32)` |
| 89 | `h0uS.zlA9` | func | `(i32 i32) -> ()` |
| 90 | `h0uS.kEhA` | func | `(i32 i32) -> ()` |
| 91 | `h0uS.XwYn` | func | `(i32 i32 i32) -> ()` |
| 92 | `h0uS.zBYC` | func | `(i32 i32 i32) -> ()` |
| 93 | `h0uS.Mjtt` | func | `(i32) -> (i32)` |
| 94 | `h0uS.KVGU` | func | `(i32) -> (i32)` |
| 95 | `h0uS.MDk9` | func | `(i32 i32) -> (i32)` |
| 96 | `h0uS.Fov9` | func | `(i32 i32) -> (i32)` |
| 97 | `h0uS.E4vM` | func | `(i32 i32) -> ()` |
| 98 | `h0uS.yjgq` | func | `(i32 i32) -> ()` |
| 99 | `h0uS.zqhW` | func | `(i32 i32 i32) -> ()` |
| 100 | `h0uS.WXBR` | func | `(i32 i32 i32) -> ()` |
| 101 | `h0uS.Cktc` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `h0uS.xHaE` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `h0uS.GlRt` | func | `(i32 i32 f32) -> ()` |
| 104 | `h0uS.I5lZ` | func | `(i32 i32 f32) -> ()` |
| 105 | `h0uS.CgQ3` | func | `(i32 i32 i32) -> ()` |
| 106 | `h0uS.Di6g` | func | `(i32 i32 i32) -> ()` |
| 107 | `h0uS.Zpzv` | func | `(i32 i32 i32) -> ()` |
| 108 | `h0uS.JoM2` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `h0uS.zuvg` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `h0uS.RL2T` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `h0uS.eUmM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `h0uS.aMbM` | func | `(i32 i32) -> ()` |
| 113 | `h0uS.it40` | func | `(i32 i32) -> ()` |
| 114 | `h0uS.xmcv` | func | `(i32 i32) -> ()` |
| 115 | `h0uS.ZdPm` | func | `(i32 i32) -> ()` |
| 116 | `h0uS.WBtM` | func | `(i32) -> (i32)` |
| 117 | `h0uS.TpKe` | func | `(i32) -> (i32)` |
| 118 | `h0uS.ErIk` | func | `(i32) -> (i32)` |
| 119 | `h0uS.KPIE` | func | `(i32) -> (i32)` |
| 120 | `h0uS.xpJR` | func | `(i32 i32) -> ()` |
| 121 | `h0uS.xBBg` | func | `(i32 i32) -> ()` |
| 122 | `h0uS.moU2` | func | `(i32 i32) -> ()` |
| 123 | `h0uS.uF5I` | func | `(i32 i32) -> ()` |
| 124 | `h0uS.h35u` | func | `(i32 i32) -> (i32)` |
| 125 | `h0uS.PSJY` | func | `(i32 i32) -> (i32)` |
| 126 | `h0uS.JO62` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `h0uS.aX8v` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `h0uS.Hf84` | func | `(i32) -> (i32)` |
| 129 | `h0uS.BDbG` | func | `(i32) -> (i32)` |
| 130 | `h0uS.NEMz` | func | `(i32 i32) -> ()` |
| 131 | `h0uS.ilMy` | func | `(i32 i32) -> ()` |
| 132 | `h0uS.taSq` | func | `(i32) -> (i32)` |
| 133 | `h0uS.avhJ` | func | `(i32 i32) -> ()` |
| 134 | `h0uS.KiMn` | func | `(i32 i32) -> ()` |
| 135 | `h0uS.LTtW` | func | `(i32 i32 i32) -> ()` |
| 136 | `h0uS.PD1I` | func | `(i32 i32 i32) -> ()` |
| 137 | `h0uS.FVjC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `h0uS.KSEk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `h0uS.Z9xm` | func | `(i32 i32) -> ()` |
| 140 | `h0uS.g05T` | func | `(i32 i32 i32) -> ()` |
| 141 | `h0uS.y5lb` | func | `(i32 i32 i32) -> ()` |
| 142 | `h0uS.zQIj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `h0uS.n9sK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `h0uS.Q7be` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `h0uS.nj08` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `h0uS.gUBQ` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `h0uS.fp7i` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `h0uS.CV6l` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `h0uS.AVy5` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `h0uS.RvrE` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `h0uS.oAzt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `h0uS.D6r2` | func | `(i32) -> (i32)` |
| 153 | `h0uS.HSXR` | func | `(i32) -> (i32)` |
| 154 | `h0uS.qm3l` | func | `(i32) -> (i32)` |
| 155 | `h0uS.pdQ5` | func | `(i32) -> (i32)` |
| 156 | `h0uS.bZQw` | func | `() -> (i32)` |
| 157 | `h0uS.tnaP` | func | `() -> (i32)` |
| 158 | `h0uS.E28x` | func | `() -> (i32)` |
| 159 | `h0uS.q81Z` | func | `() -> (i32)` |
| 160 | `h0uS.n6gs` | func | `(i32 i32) -> (i32)` |
| 161 | `h0uS.YggO` | func | `(i32) -> ()` |
| 162 | `h0uS.Qg5H` | func | `(i32 i32) -> (i32)` |
| 163 | `h0uS.aqbo` | func | `(i32) -> (i32)` |
| 164 | `h0uS.dB99` | func | `(i32) -> (i32)` |
| 165 | `h0uS.CTNO` | func | `(i32 i32) -> ()` |
| 166 | `h0uS.ataL` | func | `(i32) -> (i32)` |
| 167 | `h0uS.s0Pc` | func | `(i32 i32) -> ()` |
| 168 | `h0uS.R4hL` | func | `(i32) -> (i32)` |
| 169 | `h0uS.l5yX` | func | `(i32) -> (i32)` |
| 170 | `h0uS.Noq3` | func | `(i32) -> ()` |
| 171 | `h0uS.fMf4` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `h0uS.Z9Sg` | func | `(i32) -> (i32)` |
| 173 | `h0uS.q8xi` | func | `(i32) -> (i32)` |
| 174 | `h0uS.jECA` | func | `(i32 i32) -> (i32)` |
| 175 | `h0uS.Kuxi` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `h0uS.CNny` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `h0uS.Piv6` | func | `(i32) -> (i32)` |
| 178 | `h0uS.nR6w` | func | `(i32) -> (i32)` |
| 179 | `h0uS.TUTq` | func | `(i32) -> (i32)` |
| 180 | `h0uS.hzvq` | func | `(i32) -> ()` |
| 181 | `h0uS.Hq01` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `h0uS.PPkE` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `h0uS.zZAZ` | func | `(i32 i32) -> ()` |
| 184 | `h0uS.Q8Aq` | func | `(i32 i32 i32) -> ()` |
| 185 | `h0uS.IJ06` | func | `(i32 i32) -> ()` |
| 186 | `h0uS.wtkQ` | func | `(i32 i32 i32) -> ()` |
| 187 | `h0uS.R0hm` | func | `(i32 i32) -> ()` |
| 188 | `h0uS.td65` | func | `(i32 i32) -> ()` |
| 189 | `h0uS.ghzp` | func | `(i32 i32) -> ()` |
| 190 | `h0uS.PtXi` | func | `(i32 i32) -> ()` |
| 191 | `h0uS.aYlR` | func | `(i32) -> (i32)` |
| 192 | `h0uS.PscM` | func | `(i32 i32) -> (i32)` |
| 193 | `h0uS.s4bk` | func | `(i32) -> ()` |
| 194 | `h0uS.xrl4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `h0uS.WtZS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `h0uS.Arvc` | func | `(i32 i32) -> ()` |
| 197 | `h0uS.nh6N` | func | `(i32 i32) -> ()` |
| 198 | `h0uS.kCv0` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `h0uS.GRV4` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `h0uS.QQ5A` | func | `(i32 f32) -> ()` |
| 201 | `h0uS.D8cx` | func | `(i32 f32) -> ()` |
| 202 | `h0uS.SHf9` | func | `(i32 i32) -> ()` |
| 203 | `h0uS.ZImF` | func | `(i32 i32) -> ()` |
| 204 | `h0uS.jBmG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `h0uS.DZiU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `h0uS.vtWN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `h0uS.Qg8Y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `h0uS.MqXj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `h0uS.tONE` | func | `(i32) -> (i32)` |
| 210 | `h0uS.tV6r` | func | `(i32) -> (i32)` |
| 211 | `h0uS.pSfC` | func | `(i32 i32 i32) -> ()` |
| 212 | `h0uS.nfr0` | func | `(i32 i32 i32) -> ()` |
| 213 | `h0uS.v4fP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `h0uS.ZwAf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `h0uS.Q7hQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `h0uS.obZ0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `h0uS.Qdml` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `h0uS.m8bX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `h0uS.nWQb` | func | `(i32 i32) -> ()` |
| 220 | `h0uS.MQ0b` | func | `(i32 i32) -> ()` |
| 221 | `h0uS.vaQg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `h0uS.Ad1L` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `h0uS.VNiY` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `h0uS.H7dB` | func | `(i32) -> (i32)` |
| 225 | `h0uS.FjwD` | func | `(i32) -> (i32)` |
| 226 | `h0uS.xbwx` | func | `(i32 i32) -> ()` |
| 227 | `h0uS.zl1P` | func | `(i32 i32) -> ()` |
| 228 | `h0uS.ti82` | func | `(i32 i32 i32) -> ()` |
| 229 | `h0uS.TcAR` | func | `(i32 i32 i32) -> ()` |
| 230 | `h0uS.zjXJ` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `h0uS.XQHX` | func | `(i32) -> (i32)` |
| 232 | `h0uS.pJCz` | func | `(i32) -> (i32)` |
| 233 | `h0uS.zge5` | func | `(i32 i32) -> ()` |
| 234 | `h0uS.NIqL` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `h0uS.ysoG` | func | `(i32 i32) -> ()` |
| 236 | `h0uS.WmYw` | func | `(i32 i32) -> ()` |
| 237 | `h0uS.su78` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `h0uS.cYUB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `h0uS.H1ji` | func | `(i32 i32 i32) -> ()` |
| 240 | `h0uS.xubs` | func | `(i32 i32 i32) -> ()` |
| 241 | `h0uS.vN8X` | func | `(i32 i32) -> ()` |
| 242 | `h0uS.OpYL` | func | `(i32 i32) -> ()` |
| 243 | `h0uS.M0gt` | func | `(i32 i32) -> ()` |
| 244 | `h0uS.EToG` | func | `(i32 i32) -> ()` |
| 245 | `h0uS.B3X9` | func | `(i32 i32) -> ()` |
| 246 | `h0uS.mvM5` | func | `(i32 i32) -> ()` |
| 247 | `h0uS.UhsY` | func | `(i32 f32 f32) -> ()` |
| 248 | `h0uS.xjgP` | func | `(i32 f32 f32) -> ()` |
| 249 | `h0uS.pYwF` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `h0uS.qdWX` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `h0uS.Bpid` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `h0uS.CLyR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `h0uS.Yd4z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `h0uS.ouRZ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `h0uS.mtWm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `h0uS.Geis` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `h0uS.Bmg6` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `h0uS.cCMF` | func | `(i32 i32) -> ()` |
| 259 | `h0uS.mDyV` | func | `(i32 i32) -> ()` |
| 260 | `h0uS.F7G4` | func | `(i32 i32) -> ()` |
| 261 | `h0uS.tVQx` | func | `(i32 i32) -> ()` |
| 262 | `h0uS.FFlt` | func | `(i32 i32) -> ()` |
| 263 | `h0uS.iwUu` | func | `(i32 i32) -> ()` |
| 264 | `h0uS.CQtW` | func | `(i32 i32) -> ()` |
| 265 | `h0uS.FF7W` | func | `(i32 i32) -> ()` |
| 266 | `h0uS.hRUw` | func | `(i32) -> (i32)` |
| 267 | `h0uS.XwFz` | func | `(i32) -> (i32)` |
| 268 | `h0uS.Bhm0` | func | `(i32) -> (i32)` |
| 269 | `h0uS.cRCz` | func | `(i32) -> (i32)` |
| 270 | `h0uS.k2IV` | func | `(i32) -> ()` |
| 271 | `h0uS.gOQP` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `h0uS.Rwpa` | func | `(i32) -> ()` |
| 273 | `h0uS.IlNP` | func | `(i32) -> (i32)` |
| 274 | `h0uS.QEnS` | func | `(i32) -> (i32)` |
| 275 | `h0uS.QDcZ` | func | `(i32 i32) -> ()` |
| 276 | `h0uS.S9aC` | func | `(i32) -> ()` |
| 277 | `h0uS.wZKf` | func | `(i32 i32) -> ()` |
| 278 | `h0uS.NzEL` | func | `(i32) -> (i32)` |
| 279 | `h0uS.QDcn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `h0uS.zqXG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `h0uS.RBqh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `h0uS.uBF7` | func | `(i32 i32) -> (i32)` |
| 283 | `h0uS.zJu6` | func | `(i32 i32) -> (i32)` |
| 284 | `h0uS.sHYj` | func | `(i32 i32) -> (i32)` |
| 285 | `h0uS.HaXT` | func | `(f64) -> (i32)` |
| 286 | `h0uS.O3tY` | func | `(i32 i32) -> (i32)` |
| 287 | `h0uS.i4z3` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `f5xy` | func | 1546 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `SHBF` | func | 1420 | `(i32 i32) -> (i32)` |
| `JSHg` | func | 742 | `(i32) -> (i32)` |
| `r67h` | func | 3301 | `() -> (i32 i32)` |
| `D0az` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `xUjJ` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `AyZt` | func | 3055 | `(i32) -> (i32)` |
| `viYy` | func | 3303 | `() -> (i32 i32)` |
| `CvpI` | func | 1703 | `(i32 i32) -> (i32)` |
| `BrDE` | func | 2746 | `(i32) -> (i32)` |
| `fCog` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `s7uR` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `GSg6` | func | 3289 | `(i32) -> (i32 i32)` |
| `W2ko` | func | 2475 | `(i32 i32) -> ()` |
| `ZMbR` | func | 3111 | `(i32) -> (f64)` |
| `h0SG` | func | 1622 | `(i32 i32) -> (i32)` |
| `JDgg` | func | 2558 | `(i32 i32) -> (i32)` |
| `km1o` | func | 2812 | `(i32) -> ()` |
| `MPjI` | func | 2722 | `(i32) -> (i32)` |
| `ZlUI` | func | 2211 | `(i32 f64 f64 f64) -> (i32)` |
| `DXB8` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `jkx0` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `g3y3` | func | 2556 | `(i32 i32) -> (i32)` |
| `oGFN` | func | 2699 | `() -> (i32)` |
| `iWe0` | func | 946 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oHTo` | func | 2353 | `(i32 i32) -> (i32)` |
| `bXtj` | func | 2687 | `(i32) -> (i32)` |
| `zoaB` | func | 1797 | `(i32) -> ()` |
| `HXDK` | func | 3031 | `(i32) -> (i32)` |
| `b6pO` | func | 1186 | `(i32 i32) -> (i32)` |
| `ScXm` | func | 1637 | `(i32 f64) -> (f64)` |
| `oFTb` | global | 1 | `` |
| `wE53` | func | 1633 | `(i32 i32) -> (i32)` |
| `DgxY` | func | 903 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jLW0` | func | 2435 | `(i32 f64) -> (i32)` |
| `Athn` | func | 1393 | `(i32 i32) -> (i32)` |
| `IAv1` | func | 2557 | `(i32 i32) -> (i32)` |
| `qRCw` | func | 2831 | `(i32 i32) -> ()` |
| `GtWU` | func | 3271 | `(i32 i32 i32) -> (i32 i32)` |
| `akI0` | func | 3392 | `(i32 i32 i32) -> ()` |
| `oIvt` | func | 1885 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dYMl` | func | 3246 | `(i32 i32 i32 i32) -> (i32)` |
| `oply` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `MoGk` | func | 3288 | `(i32) -> (i32 i32)` |
| `gVMq` | func | 3283 | `(i32 i32) -> (i32 i32)` |
| `QmHG` | func | 3400 | `(i32) -> ()` |
| `NabM` | func | 1334 | `(i32 i32 i32) -> ()` |
| `CEAU` | func | 2745 | `(i32) -> (i32)` |
| `pYo0` | func | 2706 | `(i32) -> (i32)` |
| `aTjq` | func | 1603 | `(i32 i32) -> (i32)` |
| `RbL0` | func | 2505 | `(i32 i32) -> ()` |
| `xm9l` | func | 1970 | `(i32 f64) -> (f64)` |
| `nqwe` | func | 1900 | `(i32 i32) -> (i32)` |
| `fxH7` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `IcnG` | func | 2386 | `(i32 i32) -> (i32)` |
| `JjkM` | func | 1511 | `(i32) -> (i32)` |
| `k0Of` | func | 1368 | `(i32) -> (i32)` |
| `UNXm` | func | 2735 | `(i32 i32) -> (i32)` |
| `OWgq` | func | 3066 | `(i32) -> ()` |
| `HtfX` | func | 2710 | `(i32) -> (i32)` |
| `BmOh` | func | 3325 | `(i32 i32 i32 i32) -> ()` |
| `M5fQ` | func | 2653 | `(i32) -> (i32)` |
| `useJ` | func | 1301 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `EXLR` | func | 3451 | `() -> (f64)` |
| `ui1x` | func | 2720 | `(i32) -> ()` |
| `rC5q` | func | 3272 | `(i32 i32 i32) -> (i32 i32)` |
| `LokR` | func | 3482 | `() -> (i32)` |
| `rMJy` | func | 2686 | `(i32 i32) -> ()` |
| `ecYr` | func | 617 | `(i32 i32) -> (i32)` |
| `YNz0` | func | 2734 | `(i32) -> (i32)` |
| `MMeB` | func | 1634 | `(i32 i32) -> (i32)` |
| `XGGf` | func | 1976 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `o3tT` | func | 1302 | `(i32 i32 i32 i32) -> (i32)` |
| `yRcz` | func | 2031 | `(i32 i32) -> ()` |
| `cGj0` | func | 1997 | `(i32 i32 i32 i32) -> (i32)` |
| `AzQv` | func | 3409 | `(i32) -> ()` |
| `Hvc7` | func | 750 | `(i32 i32) -> (i32)` |
| `mvqF` | func | 2704 | `(i32) -> (f64)` |
| `HjkI` | func | 2195 | `(i32 f64) -> (i32)` |
| `ELom` | func | 1187 | `(i32 i32) -> ()` |
| `eTWK` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Pd1a` | func | 988 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `u0Uy` | func | 2709 | `(i32) -> (i32)` |
| `Y0Sb` | func | 3335 | `(i32 i32 i32) -> ()` |
| `PKWp` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `cTBW` | func | 3467 | `() -> (i32)` |
| `B96B` | func | 1956 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dys8` | func | 2231 | `(i32 i32) -> ()` |
| `CZvp` | func | 2316 | `(i32) -> (i32)` |
| `DH6T` | func | 2106 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `bvDH` | func | 2232 | `(i32 i32) -> (i32)` |
| `wVe0` | func | 3469 | `() -> (i32)` |
| `pTjw` | func | 2410 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t6zZ` | func | 1509 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Iepr` | func | 2167 | `(i32 i32) -> ()` |
| `y0Hv` | func | 921 | `(i32 i32) -> (i32)` |
| `AAvp` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `zsg2` | func | 3287 | `(i32) -> (i32 i32)` |
| `nhOJ` | func | 947 | `(i32 i32) -> (i32)` |
| `RNWF` | func | 2050 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `OUO6` | func | 1767 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OACL` | func | 3290 | `(i32) -> (i32 i32)` |
| `gTAz` | func | 2903 | `(i32 i32) -> ()` |
| `FsKZ` | func | 2725 | `(i32) -> (i32)` |
| `CisL` | func | 2711 | `(i32) -> (i32)` |
| `Aaro` | func | 2551 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YK1E` | func | 1719 | `(i32 f64 f64 f64) -> (i32)` |
| `Hipm` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `tp8b` | func | 3025 | `(i32) -> (i32)` |
| `giFh` | func | 2713 | `(i32) -> (i32)` |
| `tWKn` | func | 3290 | `(i32) -> (i32 i32)` |
| `FPLo` | func | 2736 | `(i32 i32) -> (i32)` |
| `LRMy` | func | 1879 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JFS8` | func | 1575 | `(i32 i32 i32 i32) -> ()` |
| `BS1s` | func | 1837 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jm5o` | func | 2555 | `(i32 i32) -> (i32)` |
| `F8ag` | func | 1591 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SOCH` | func | 3456 | `(i32) -> (i32)` |
| `l9HK` | func | 3291 | `(i32) -> (i32 i32)` |
| `y0f4` | func | 2721 | `(i32 i32 i32) -> (i32)` |
| `FAh4` | func | 1691 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a9op` | func | 3411 | `(i32) -> ()` |
| `MUcM` | func | 3457 | `(i32) -> ()` |
| `UX8c` | func | 3092 | `(i32) -> (i32)` |
| `jfAh` | func | 1435 | `(i32 i32 i32) -> (i32)` |
| `TNrF` | func | 600 | `(i32 i32 i32) -> (i32)` |
| `xlJ3` | func | 1506 | `(i32 i32) -> (i32)` |
| `YTrr` | func | 2723 | `(i32) -> (i32)` |
| `IISr` | func | 2056 | `(i32) -> ()` |
| `Ag7x` | func | 2917 | `(i32 i32 i32) -> (i32)` |
| `ycr0` | func | 2778 | `(i32 i32) -> ()` |
| `mtyF` | func | 3220 | `() -> ()` |
| `NG15` | func | 3045 | `(i32) -> (i32)` |
| `WbsF` | func | 2604 | `(i32 i32) -> ()` |
| `E0ex` | func | 2588 | `(i32 i32) -> (i32)` |
| `d5eL` | func | 3401 | `() -> ()` |
| `XMH2` | func | 2793 | `(i32) -> ()` |
| `l3bF` | func | 2724 | `(i32 i32) -> ()` |
| `xi3S` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `MQl1` | func | 3336 | `(i32 i32) -> ()` |
| `uUvz` | func | 3252 | `(i32 i32) -> ()` |
| `BgCx` | func | 2633 | `(i32) -> (i32)` |
| `oWEJ` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `Y6eR` | func | 2747 | `(i32 i32) -> ()` |
| `vz4h` | global | 2 | `` |
| `Gpd8` | func | 1969 | `() -> (i32)` |
| `qRhx` | func | 3362 | `() -> (i32)` |
| `KXH0` | func | 2024 | `(i32 i32 f64 f64 f64) -> ()` |
| `nuT7` | func | 2719 | `(i32 i32) -> ()` |
| `cN20` | func | 1648 | `(i32 i32 i32) -> (i32)` |
| `A1FJ` | func | 2126 | `(i32) -> (i32)` |
| `rvll` | func | 2341 | `(i32 f64) -> (i32)` |
| `H5F0` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `ozOg` | func | 1749 | `(i32 i32 i32 i32 i32) -> ()` |
| `mXUU` | func | 445 | `(i32 f64 i32) -> (i32)` |
| `d3sF` | func | 2744 | `(i32) -> (i32)` |
| `FtPK` | func | 1483 | `(i32 f64 f64) -> (i32)` |
| `n8hh` | func | 3240 | `(i32 i32) -> (i32)` |
| `A0mZ` | func | 705 | `(i32 i32) -> (i32)` |
| `mUAH` | func | 1376 | `(i32) -> (i32)` |
| `NPQF` | func | 2258 | `(i32 i32 f64) -> ()` |
| `NxGR` | func | 2043 | `(i32 i32) -> (i32)` |
| `kHng` | func | 2712 | `(i32) -> (i32)` |
| `uFt0` | func | 2832 | `() -> (i32)` |
| `AggF` | func | 1715 | `(i32 i32) -> ()` |
| `zjQI` | func | 799 | `(i32 i32 i32) -> (i32)` |
| `duZB` | func | 3302 | `() -> (i32 i32)` |
| `mQfU` | func | 2915 | `(i32 i32) -> ()` |
| `ocMz` | func | 2708 | `(i32) -> (i32)` |
| `vc11` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `b7b1` | func | 3483 | `() -> (i32)` |
| `an1V` | func | 2707 | `(i32) -> (i32)` |
| `CbdL` | func | 1388 | `(i32) -> ()` |
| `I2Oc` | func | 1595 | `(i32 i32 i32 i32) -> (i32)` |
| `ED6A` | func | 1482 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TbQx` | func | 739 | `(f64) -> (f64)` |
| `Yc3b` | func | 2611 | `(i32) -> (f64)` |
| `zdjE` | func | 1549 | `() -> (i32)` |
| `KBM4` | func | 2705 | `(i32) -> (i32)` |
| `StPP` | func | 2472 | `(i32 i32 i32 i32 i32) -> ()` |
| `mn5h` | func | 2634 | `(i32 i32 f64) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 799 · max 799
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2184016, `i32` = i32.const 2184716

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
