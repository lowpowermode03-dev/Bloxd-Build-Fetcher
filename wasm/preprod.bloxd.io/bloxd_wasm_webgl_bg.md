# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `n07lhx.7a0e17e6` · analyzed 2026-12-23T01:02:02+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.32176297c8a94ebd4d0e.wasm
> 6,834,225 bytes (6.5 MB) · sha256 `22913a9318f812e9…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,735,644 → 6,834,225 bytes (+98,581)
- defined functions 3,344 → 3,366
- code bytes 4,662,226 → 4,708,441
- data bytes 1,996,403 → 2,048,556
- name-section module id `d06d5731d6ee5661.12015` → `de8e78d4f2d03e5a.12043`
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanCha`; `EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE`; `HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDam`; `]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]`; `gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg`; `vvvvvvvvvvvvvvvvwwwwwwwwwwwwwwwwvvvvvvvvvvvvvvvvwwwwwwwwwwww`
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`; `^_`abcdefghijklmnopqrstu^_`abcdefghijklmnopqrstu^_`abcdefghi`; `schema23canChangeblockReachezBridgingezBridgingGrowMsezTower`; `terrain-atlas1-lit-packed-tex-low-strict-terrainterrain-atla`; `terrain-atlas1-packed-cells-underwaterterrain-atlas1-lit-pac`; `terrain-atlasn-packed-cells-underwaterterrain-atlasn-lit-pac`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,366 / 306 |
| Exports / imports | 186 / 307 |
| Code bytes (function bodies) | 4,708,441 (4.5 MB) |
| Total local variables | 35,824 |
| Instructions (scanable bodies) | 2,202,616 |
| Data segments / bytes | 7,317 / 2,048,556 |
| Element segments / entries | 1 / 825 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `de8e78d4f2d03e5a.12043` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,702 | 198 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,437 | 3366 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,657 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,714,635 | 3366 |
| 11 | data | 2,107,510 | 7317 |
| 0 | custom:name | 30 | — |

## Types

198 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `qH2E.fn31` | memory | `[128..14648]` |
| 0 | `qH2E.a7iC` | func | `(i32) -> (f64)` |
| 1 | `qH2E.MqUV` | func | `(i32) -> (i32)` |
| 2 | `qH2E.ZQ7v` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `qH2E.whm5` | func | `(i32) -> (i32)` |
| 4 | `qH2E.h3BU` | func | `(i32) -> ()` |
| 5 | `qH2E.NrAE` | func | `(i32 i32) -> ()` |
| 6 | `qH2E.y9XF` | func | `(i32 i32) -> ()` |
| 7 | `qH2E.WBcW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `qH2E.iosc` | func | `(i32 i32) -> (i32)` |
| 9 | `qH2E.IQh8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `qH2E.JQzA` | func | `(i32 i32) -> (i32)` |
| 11 | `qH2E.maS3` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `qH2E.gAVF` | func | `(i32) -> (i32)` |
| 13 | `qH2E.Wn1a` | func | `(i32 i32) -> (i32)` |
| 14 | `qH2E.p1by` | func | `(i32 i32) -> (i32)` |
| 15 | `qH2E.a6cX` | func | `(i32 i32) -> ()` |
| 16 | `qH2E.l4bR` | func | `(i32) -> (i32)` |
| 17 | `qH2E.QujH` | func | `(i32) -> (i32)` |
| 18 | `qH2E.K9Kf` | func | `(i32) -> (i32)` |
| 19 | `qH2E.jQWk` | func | `(i32) -> ()` |
| 20 | `qH2E.QAeM` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `qH2E.y9U4` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `qH2E.X9hx` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `qH2E.RVdc` | func | `(i32) -> ()` |
| 24 | `qH2E.dzUy` | func | `(i32 i32) -> ()` |
| 25 | `qH2E.EoHw` | func | `(i32 i32) -> ()` |
| 26 | `qH2E.uSSh` | func | `(i32 i32) -> (i32)` |
| 27 | `qH2E.WgQA` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `qH2E.gcVJ` | func | `(i32) -> (i32)` |
| 29 | `qH2E.kKcl` | func | `(i32 i32) -> ()` |
| 30 | `qH2E.T1mZ` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `qH2E.LJ6Q` | func | `(i32) -> (i32)` |
| 32 | `qH2E.BWEi` | func | `(i32) -> (i32)` |
| 33 | `qH2E.AKoX` | func | `(i32) -> (i32)` |
| 34 | `qH2E.Xdln` | func | `() -> (f64)` |
| 35 | `qH2E.erbd` | func | `(i32 i32) -> (i32)` |
| 36 | `qH2E.FnjH` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `qH2E.CoUm` | func | `(i32) -> (i32)` |
| 38 | `qH2E.gptF` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `qH2E.cEWK` | func | `(i32) -> (i32)` |
| 40 | `qH2E.G5cF` | func | `(i32 i32) -> ()` |
| 41 | `qH2E.ER0z` | func | `(i32 i32) -> (i32)` |
| 42 | `qH2E.baTW` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `qH2E.ix42` | func | `(i32) -> (i32)` |
| 44 | `qH2E.GOVm` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `qH2E.SFu5` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `qH2E.MERd` | func | `() -> (i32)` |
| 47 | `qH2E.ORr0` | func | `(i32) -> ()` |
| 48 | `qH2E.vQaD` | func | `(i32) -> (i32)` |
| 49 | `qH2E.ij7t` | func | `(i32 i32 i32) -> ()` |
| 50 | `qH2E.UqBL` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `qH2E.Rzr2` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `qH2E.rcxZ` | func | `(i32 i32) -> ()` |
| 53 | `qH2E.Smgu` | func | `(i32 i32) -> ()` |
| 54 | `qH2E.q3IS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `qH2E.vhlD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `qH2E.hrb9` | func | `(i32 f32 f32) -> ()` |
| 57 | `qH2E.ukfw` | func | `(i32 f32 f32) -> ()` |
| 58 | `qH2E.OeZb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `qH2E.Ypg1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `qH2E.zs7m` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `qH2E.FJju` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `qH2E.AaYf` | func | `(i32 i32 i32) -> ()` |
| 63 | `qH2E.HH3l` | func | `(i32 i32 i32) -> ()` |
| 64 | `qH2E.KuFT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `qH2E.V1wb` | func | `(i32 i32 i32) -> ()` |
| 66 | `qH2E.dF1d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `qH2E.SHf0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `qH2E.VGRj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `qH2E.c8YQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `qH2E.nYRZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `qH2E.mOlH` | func | `(i32) -> (i32)` |
| 72 | `qH2E.lBPX` | func | `(i32) -> ()` |
| 73 | `qH2E.DDVn` | func | `(i32) -> ()` |
| 74 | `qH2E.dxjo` | func | `(i32) -> ()` |
| 75 | `qH2E.VjyA` | func | `(i32 i32) -> (i32)` |
| 76 | `qH2E.X01J` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `qH2E.ExSc` | func | `(i32 i32 i32) -> ()` |
| 78 | `qH2E.F9MZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `qH2E.I58o` | func | `() -> (f64)` |
| 80 | `qH2E.KO40` | func | `() -> (f64)` |
| 81 | `qH2E.vKEb` | func | `(i32 i32) -> ()` |
| 82 | `qH2E.GSHa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `qH2E.SK8K` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `qH2E.cZto` | func | `(i32 i32 i32) -> ()` |
| 85 | `qH2E.g9xG` | func | `(i32 i32 i32) -> ()` |
| 86 | `qH2E.rPAV` | func | `(i32 i32) -> ()` |
| 87 | `qH2E.fBL9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `qH2E.whXQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `qH2E.nIu4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `qH2E.dqsZ` | func | `(i32 i32) -> ()` |
| 91 | `qH2E.pVeH` | func | `(i32 i32) -> ()` |
| 92 | `qH2E.iDqz` | func | `(i32) -> (i32)` |
| 93 | `qH2E.w0K9` | func | `(i32 i32 i32) -> ()` |
| 94 | `qH2E.uHYX` | func | `(i32 i32 i32) -> ()` |
| 95 | `qH2E.zGqp` | func | `(i32) -> (i32)` |
| 96 | `qH2E.IVd9` | func | `(i32) -> (i32)` |
| 97 | `qH2E.Cf2J` | func | `(i32 i32) -> ()` |
| 98 | `qH2E.ZmBn` | func | `(i32 i32) -> ()` |
| 99 | `qH2E.OJ4L` | func | `(i32 i32) -> ()` |
| 100 | `qH2E.o9ao` | func | `(i32 i32) -> ()` |
| 101 | `qH2E.PlLC` | func | `(i32 i32 i32) -> ()` |
| 102 | `qH2E.eocj` | func | `(i32 i32 i32) -> ()` |
| 103 | `qH2E.JN59` | func | `(i32 i32 f32) -> ()` |
| 104 | `qH2E.EXPP` | func | `(i32 i32 f32) -> ()` |
| 105 | `qH2E.iWSY` | func | `(i32 i32 i32) -> ()` |
| 106 | `qH2E.peIn` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `qH2E.fgpz` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `qH2E.EX9i` | func | `(i32 i32) -> ()` |
| 109 | `qH2E.heGC` | func | `(i32 i32) -> ()` |
| 110 | `qH2E.mqvl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `qH2E.DANb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `qH2E.hSPm` | func | `(i32 i32 i32) -> ()` |
| 113 | `qH2E.cYqz` | func | `(i32 i32 i32) -> ()` |
| 114 | `qH2E.Aups` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `qH2E.gfaV` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `qH2E.AZpo` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `qH2E.jVg3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `qH2E.s4Jd` | func | `(i32 i32) -> ()` |
| 119 | `qH2E.q60c` | func | `(i32 i32) -> ()` |
| 120 | `qH2E.R0aL` | func | `(i32 i32) -> (i32)` |
| 121 | `qH2E.KNJc` | func | `(i32 i32) -> (i32)` |
| 122 | `qH2E.nYZe` | func | `(i32) -> (i32)` |
| 123 | `qH2E.q9Wd` | func | `(i32) -> (i32)` |
| 124 | `qH2E.I88a` | func | `(i32 i32) -> ()` |
| 125 | `qH2E.J0RD` | func | `(i32 i32) -> ()` |
| 126 | `qH2E.bxX1` | func | `(i32) -> (i32)` |
| 127 | `qH2E.hg3h` | func | `(i32) -> (i32)` |
| 128 | `qH2E.XrKp` | func | `(i32) -> (i32)` |
| 129 | `qH2E.g9RS` | func | `(i32 i32) -> ()` |
| 130 | `qH2E.ESHW` | func | `(i32 i32) -> ()` |
| 131 | `qH2E.fXx9` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `qH2E.KW0A` | func | `(i32 i32 i32) -> ()` |
| 133 | `qH2E.CGuw` | func | `(i32 i32 i32) -> ()` |
| 134 | `qH2E.CMmr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `qH2E.P8wI` | func | `(i32 i32) -> ()` |
| 136 | `qH2E.mqk3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `qH2E.NIJC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `qH2E.rHEo` | func | `(i32) -> ()` |
| 139 | `qH2E.kkmR` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `qH2E.EVzl` | func | `(i32 i32 i32) -> ()` |
| 141 | `qH2E.VsmT` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `qH2E.thBp` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `qH2E.B6tb` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `qH2E.Rq0R` | func | `(i32 i32) -> ()` |
| 145 | `qH2E.t6ef` | func | `(i32) -> (i32)` |
| 146 | `qH2E.eSZN` | func | `(i32 i32) -> ()` |
| 147 | `qH2E.LgbL` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `qH2E.YgbF` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `qH2E.Iugy` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `qH2E.LXfH` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `qH2E.p9Ci` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `qH2E.cEzQ` | func | `(i32 i32) -> ()` |
| 153 | `qH2E.Xitr` | func | `(i32 i32) -> ()` |
| 154 | `qH2E.s3cX` | func | `(i32 i32) -> ()` |
| 155 | `qH2E.LbNq` | func | `(i32 i32) -> ()` |
| 156 | `qH2E.CPi7` | func | `(i32) -> (i32)` |
| 157 | `qH2E.GNGm` | func | `(i32) -> (i32)` |
| 158 | `qH2E.yzyh` | func | `(i32) -> (i32)` |
| 159 | `qH2E.w7G1` | func | `(i32) -> (i32)` |
| 160 | `qH2E.yI8U` | func | `(i32) -> (i32)` |
| 161 | `qH2E.QYX0` | func | `(i32) -> (i32)` |
| 162 | `qH2E.SlFj` | func | `() -> (i32)` |
| 163 | `qH2E.l3kh` | func | `() -> (i32)` |
| 164 | `qH2E.l7zE` | func | `() -> (i32)` |
| 165 | `qH2E.E1CJ` | func | `() -> (i32)` |
| 166 | `qH2E.DZFQ` | func | `(i32 i32) -> (i32)` |
| 167 | `qH2E.GJfD` | func | `(i32) -> ()` |
| 168 | `qH2E.zt7F` | func | `(i32 i32) -> (i32)` |
| 169 | `qH2E.Xt8h` | func | `(i32) -> (i32)` |
| 170 | `qH2E.kDjV` | func | `(i32) -> (i32)` |
| 171 | `qH2E.mWhU` | func | `(i32 i32) -> ()` |
| 172 | `qH2E.Dr78` | func | `(i32) -> (i32)` |
| 173 | `qH2E.kkfy` | func | `(i32 i32) -> ()` |
| 174 | `qH2E.p2g9` | func | `(i32) -> (i32)` |
| 175 | `qH2E.fIVw` | func | `(i32) -> (i32)` |
| 176 | `qH2E.ebrG` | func | `(i32) -> ()` |
| 177 | `qH2E.jefd` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `qH2E.Ksi9` | func | `(i32) -> (i32)` |
| 179 | `qH2E.tKVh` | func | `(i32) -> (i32)` |
| 180 | `qH2E.SbPu` | func | `(i32 i32) -> (i32)` |
| 181 | `qH2E.wRth` | func | `(i32) -> ()` |
| 182 | `qH2E.M1mm` | func | `(i32) -> (i32)` |
| 183 | `qH2E.RJMd` | func | `(i32 i32) -> (i32)` |
| 184 | `qH2E.dZUw` | func | `() -> (i32)` |
| 185 | `qH2E.LtlA` | func | `(i32 i32) -> (i32)` |
| 186 | `qH2E.BBI3` | func | `(i32 i32) -> ()` |
| 187 | `qH2E.Lh6Z` | func | `(i32 i32) -> ()` |
| 188 | `qH2E.lDFL` | func | `(i32 i32) -> ()` |
| 189 | `qH2E.Y3aH` | func | `(i32 i32) -> ()` |
| 190 | `qH2E.febv` | func | `(i32 i32 i32) -> ()` |
| 191 | `qH2E.cMxY` | func | `(i32 i32 i32) -> ()` |
| 192 | `qH2E.BG7b` | func | `(i32 i32) -> ()` |
| 193 | `qH2E.QdcG` | func | `(i32 i32) -> ()` |
| 194 | `qH2E.JCWB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `qH2E.PDJc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `qH2E.QBJG` | func | `(i32 i32) -> ()` |
| 197 | `qH2E.k2ZG` | func | `(i32 i32) -> ()` |
| 198 | `qH2E.nWIu` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `qH2E.Qgjl` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `qH2E.jomr` | func | `(i32 f32) -> ()` |
| 201 | `qH2E.lj7T` | func | `(i32 f32) -> ()` |
| 202 | `qH2E.ZagB` | func | `(i32 i32) -> ()` |
| 203 | `qH2E.vYcC` | func | `(i32 i32) -> ()` |
| 204 | `qH2E.pTaX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `qH2E.Nzjy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `qH2E.VkxZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `qH2E.M4BD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `qH2E.HbIi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `qH2E.jeR5` | func | `(i32) -> (i32)` |
| 210 | `qH2E.d2RJ` | func | `(i32) -> (i32)` |
| 211 | `qH2E.YPeS` | func | `(i32 i32 i32) -> ()` |
| 212 | `qH2E.uV2f` | func | `(i32 i32 i32) -> ()` |
| 213 | `qH2E.Kz1V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `qH2E.xRcu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `qH2E.DOwg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `qH2E.wGvW` | func | `(i32) -> (i32)` |
| 217 | `qH2E.S0pE` | func | `(i32) -> (i32)` |
| 218 | `qH2E.exiB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `qH2E.ZZKP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `qH2E.ibCL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `qH2E.GlbQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `qH2E.HA8E` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `qH2E.ubGh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `qH2E.bj7Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `qH2E.B756` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `qH2E.SlYx` | func | `(i32 i32 i32) -> ()` |
| 227 | `qH2E.IyOU` | func | `(i32 i32 i32) -> ()` |
| 228 | `qH2E.BjEV` | func | `(i32 i32) -> ()` |
| 229 | `qH2E.JYrl` | func | `(i32 i32) -> ()` |
| 230 | `qH2E.yLP7` | func | `(i32 i32) -> ()` |
| 231 | `qH2E.LapN` | func | `(i32 i32) -> ()` |
| 232 | `qH2E.LwUU` | func | `(i32 i32) -> ()` |
| 233 | `qH2E.eS4z` | func | `(i32 i32) -> ()` |
| 234 | `qH2E.wvVJ` | func | `(i32 f32 f32) -> ()` |
| 235 | `qH2E.c9UD` | func | `(i32 f32 f32) -> ()` |
| 236 | `qH2E.jr12` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `qH2E.jfzq` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `qH2E.zPQp` | func | `(i32 i32 i32) -> ()` |
| 239 | `qH2E.ktIo` | func | `(i32 i32) -> ()` |
| 240 | `qH2E.Mtd9` | func | `(i32 i32) -> ()` |
| 241 | `qH2E.KDIb` | func | `(i32 i32 i32) -> ()` |
| 242 | `qH2E.fsxm` | func | `(i32 i32 i32) -> ()` |
| 243 | `qH2E.wXeQ` | func | `(i32 i32 i32) -> ()` |
| 244 | `qH2E.v2Kj` | func | `(i32 i32 i32) -> ()` |
| 245 | `qH2E.TTWK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `qH2E.ljYk` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `qH2E.vz5u` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `qH2E.RJBt` | func | `(i32 i32 i32) -> ()` |
| 249 | `qH2E.nlYM` | func | `(i32 i32 i32) -> ()` |
| 250 | `qH2E.GRrx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `qH2E.f5Re` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `qH2E.VrBe` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `qH2E.ecCA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `qH2E.zc9W` | func | `(i32) -> (i32)` |
| 255 | `qH2E.cWDC` | func | `(i32) -> (i32)` |
| 256 | `qH2E.w69I` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `qH2E.y9KO` | func | `(i32 i32) -> ()` |
| 258 | `qH2E.Vb7r` | func | `(i32 i32) -> ()` |
| 259 | `qH2E.z4hy` | func | `(i32 i32) -> (i32)` |
| 260 | `qH2E.z2vo` | func | `(i32 i32) -> (i32)` |
| 261 | `qH2E.rpCz` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `qH2E.xlAj` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `qH2E.WCRk` | func | `(i32 i32) -> ()` |
| 264 | `qH2E.EvD2` | func | `(i32 i32) -> ()` |
| 265 | `qH2E.Jazr` | func | `(i32) -> (i32)` |
| 266 | `qH2E.hybw` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `qH2E.o3Jx` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `qH2E.Hv0R` | func | `(i32) -> ()` |
| 269 | `qH2E.BF84` | func | `(i32 i32) -> ()` |
| 270 | `qH2E.iDjs` | func | `(i32 i32) -> ()` |
| 271 | `qH2E.n8Mm` | func | `(i32 i32) -> ()` |
| 272 | `qH2E.MKsC` | func | `(i32 i32) -> ()` |
| 273 | `qH2E.bMJD` | func | `(i32 i32) -> ()` |
| 274 | `qH2E.t1Xd` | func | `(i32 i32) -> ()` |
| 275 | `qH2E.p1Kx` | func | `(i32 i32) -> ()` |
| 276 | `qH2E.mFb4` | func | `(i32 i32) -> ()` |
| 277 | `qH2E.lGEf` | func | `(i32) -> (i32)` |
| 278 | `qH2E.Up0b` | func | `(i32) -> (i32)` |
| 279 | `qH2E.J1DY` | func | `(i32) -> (i32)` |
| 280 | `qH2E.jZR8` | func | `(i32) -> (i32)` |
| 281 | `qH2E.I8u3` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `qH2E.Ve95` | func | `(i32) -> ()` |
| 283 | `qH2E.N0pD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `qH2E.l27H` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `qH2E.x0T4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `qH2E.KKju` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `qH2E.kxpt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `qH2E.WjhQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `qH2E.CqcI` | func | `(i32) -> (i32)` |
| 290 | `qH2E.KvHs` | func | `(i32) -> (i32)` |
| 291 | `qH2E.I42c` | func | `(i32 i32) -> ()` |
| 292 | `qH2E.igQ6` | func | `(i32) -> ()` |
| 293 | `qH2E.ZdY7` | func | `(i32 i32) -> ()` |
| 294 | `qH2E.Xk03` | func | `(i32) -> (i32)` |
| 295 | `qH2E.r6JC` | func | `(i32 i32) -> (i32)` |
| 296 | `qH2E.JnXR` | func | `(i32 i32) -> (i32)` |
| 297 | `qH2E.irKK` | func | `(i32 i32) -> (i32)` |
| 298 | `qH2E.kzV4` | func | `(f64) -> (i32)` |
| 299 | `qH2E.LrBD` | func | `(i32 i32) -> (i32)` |
| 300 | `qH2E.Pn3t` | func | `(i32 i32) -> (i32)` |
| 301 | `qH2E.MnQQ` | func | `(i32 i32) -> (i32)` |
| 302 | `qH2E.gO8k` | func | `(i32 i32) -> (i32)` |
| 303 | `qH2E.OKoo` | func | `(i32 i32) -> (i32)` |
| 304 | `qH2E.GBOf` | func | `(i32 i32) -> (i32)` |
| 305 | `qH2E.MLVB` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tt2K` | func | 2978 | `() -> (i32)` |
| `AoXB` | func | 3461 | `(i32) -> (i32 i32)` |
| `Vvse` | func | 3064 | `(i32 i32 i32) -> (i32)` |
| `ajiL` | func | 3474 | `() -> (i32 i32)` |
| `o1ad` | func | 1725 | `(i32 i32 i32) -> (i32)` |
| `LlPN` | func | 3181 | `(i32) -> (i32)` |
| `wb2b` | func | 1623 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `efl4` | func | 2107 | `(i32 i32 i32 i32) -> (i32)` |
| `d6pM` | func | 3587 | `(i32) -> ()` |
| `DWEF` | func | 1483 | `(i32 i32) -> (i32)` |
| `ro4W` | func | 3447 | `(i32 i32) -> (i32 i32)` |
| `IVgr` | func | 1004 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `YLlO` | func | 3662 | `() -> (i32)` |
| `j8UJ` | func | 2870 | `(i32) -> (i32)` |
| `H8ZT` | func | 782 | `(i32 i32) -> (i32)` |
| `X8xV` | func | 3446 | `(i32 i32) -> (i32 i32)` |
| `rUq0` | func | 2881 | `(i32) -> (i32)` |
| `L9WD` | func | 3450 | `(i32 i32) -> (i32 i32)` |
| `aUtd` | func | 1578 | `(i32) -> (i32)` |
| `QvNk` | func | 3251 | `(i32) -> (i32)` |
| `jGax` | func | 2666 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qRZI` | func | 2725 | `(i32 i32 i32 i32) -> (i32)` |
| `Xbes` | func | 3213 | `(i32) -> (i32)` |
| `YuZm` | func | 3501 | `(i32 i32 i32 i32) -> ()` |
| `Xv3L` | func | 1388 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `J3MU` | func | 1714 | `(i32 i32 i32 i32) -> ()` |
| `JvzX` | func | 1807 | `(i32 f64 f64 f64) -> (i32)` |
| `mQNj` | func | 2589 | `(i32 i32 i32 i32 i32) -> ()` |
| `enMx` | func | 3437 | `(i32 i32 i32) -> (i32 i32)` |
| `cd0A` | func | 2672 | `(i32 i32) -> (i32)` |
| `RcFg` | func | 3477 | `() -> (i32 i32)` |
| `n0qh` | func | 2161 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `OpSJ` | func | 2843 | `(i32) -> (i32)` |
| `Z8e0` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nARD` | func | 2859 | `(i32) -> (i32)` |
| `DlWW` | func | 2242 | `(i32 i32 i32 i32) -> ()` |
| `bZRp` | func | 3461 | `(i32) -> (i32 i32)` |
| `tBTX` | func | 2840 | `(i32) -> (i32)` |
| `OWDG` | func | 2852 | `(i32 i32) -> ()` |
| `PayS` | func | 1779 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UNZA` | global | 2 | `` |
| `yh5D` | func | 1547 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `eKbX` | func | 1711 | `(i32 i32) -> (i32)` |
| `nCle` | func | 2674 | `(i32 i32) -> (i32)` |
| `RUZQ` | func | 2432 | `(i32) -> (i32)` |
| `aYFd` | func | 3444 | `(i32 i32) -> (i32 i32)` |
| `dx8h` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MbrN` | func | 1352 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `pecZ` | func | 3416 | `(i32 i32) -> ()` |
| `AKpo` | func | 1803 | `(i32 i32) -> ()` |
| `iRtU` | func | 3188 | `(i32) -> (i32)` |
| `tYUK` | func | 3448 | `(i32 i32) -> (i32 i32)` |
| `WHfR` | func | 2220 | `(i32) -> (i32)` |
| `xLfM` | func | 3632 | `(i32) -> (i32)` |
| `g672` | func | 2241 | `(i32) -> (i32)` |
| `WPXM` | func | 3438 | `(i32 i32 i32) -> (i32 i32)` |
| `X3lZ` | func | 2858 | `(i32) -> (i32)` |
| `nOqM` | func | 2842 | `(i32) -> (i32)` |
| `egZA` | func | 1651 | `(i32 i32 i32 i32) -> ()` |
| `NNJ7` | func | 2920 | `(i32 i32) -> ()` |
| `cJEu` | func | 3645 | `() -> (i32)` |
| `MFqw` | func | 3512 | `(i32 i32) -> ()` |
| `LYq4` | func | 2154 | `(i32 i32) -> (i32)` |
| `DMaH` | func | 2068 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `G3bx` | func | 3577 | `() -> ()` |
| `IjRG` | func | 2829 | `() -> (i32)` |
| `GzRF` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nzPd` | func | 2871 | `(i32 i32) -> (i32)` |
| `iJUh` | func | 1840 | `(i32) -> ()` |
| `rS2G` | func | 1982 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RdxA` | func | 834 | `(i32 i32 i32) -> (i32)` |
| `bi6y` | func | 1712 | `(i32 i32) -> (i32)` |
| `td79` | func | 3418 | `(i32) -> (i32)` |
| `Uo0q` | func | 1353 | `(i32 i32 i32 i32) -> (i32)` |
| `kOeU` | func | 2835 | `(i32) -> (i32)` |
| `dSqC` | func | 648 | `(i32 i32) -> (i32)` |
| `tQ3U` | func | 2283 | `(i32 i32) -> ()` |
| `Zt4W` | func | 1572 | `(i32 i32) -> (i32)` |
| `tAXb` | func | 3445 | `(i32 i32) -> (i32 i32)` |
| `sQzw` | func | 1449 | `(i32) -> ()` |
| `SpgP` | func | 3627 | `() -> (f64)` |
| `E6OF` | func | 3458 | `(i32) -> (i32 i32)` |
| `lHnz` | func | 3538 | `() -> (i32)` |
| `FeR3` | func | 2860 | `(i32 i32) -> ()` |
| `Gdgd` | func | 3661 | `() -> (i32)` |
| `thBa` | func | 3449 | `(i32 i32) -> (i32 i32)` |
| `iFQl` | func | 2349 | `(i32 i32) -> (i32)` |
| `sSwG` | func | 2883 | `(i32 i32) -> ()` |
| `lM5b` | func | 956 | `(i32 i32) -> (i32)` |
| `pbAe` | func | 2839 | `(i32) -> (i32)` |
| `iyHA` | func | 2081 | `(i32 f64) -> (f64)` |
| `EpOz` | func | 774 | `(i32) -> (i32)` |
| `t0A9` | func | 2780 | `(i32) -> (i32)` |
| `csEO` | func | 470 | `(i32 f64 i32) -> (i32)` |
| `ne7P` | func | 1626 | `() -> (i32)` |
| `bSwg` | func | 3383 | `() -> ()` |
| `ZcMS` | func | 1791 | `(i32 i32) -> (i32)` |
| `TdyP` | func | 2621 | `(i32 i32) -> ()` |
| `Ms8F` | func | 1715 | `(i32 f64) -> (f64)` |
| `azWv` | func | 2853 | `(i32) -> ()` |
| `vMVl` | func | 1029 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `piRo` | func | 812 | `(i32 i32 i32 i32) -> (i32)` |
| `QHjd` | func | 2757 | `(i32) -> (i32)` |
| `vNFH` | func | 2551 | `(i32 f64) -> (i32)` |
| `Ehoa` | func | 2005 | `(i32 i32) -> (i32)` |
| `eBih` | func | 1239 | `(i32 i32) -> ()` |
| `yj70` | func | 1838 | `(i32 i32 i32 i32 i32) -> ()` |
| `c3xD` | func | 3475 | `() -> (i32 i32)` |
| `KTRI` | func | 2088 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Jqw3` | func | 3202 | `(i32) -> (i32)` |
| `ejV3` | func | 2856 | `(i32 i32) -> ()` |
| `XD0Y` | func | 2142 | `(i32 i32) -> ()` |
| `iaaD` | func | 1857 | `(i32 i32 i32 i32) -> (i32)` |
| `npqS` | func | 3224 | `(i32) -> ()` |
| `Uda2` | func | 1989 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xzNK` | func | 1238 | `(i32 i32) -> (i32)` |
| `W92C` | func | 3476 | `() -> (i32 i32)` |
| `OiRD` | func | 1575 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `zOy3` | func | 987 | `(i32 i32) -> (i32)` |
| `rH6q` | func | 2872 | `(i32 i32) -> (i32)` |
| `tkK0` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `wLop` | func | 3462 | `(i32) -> (i32 i32)` |
| `aTwY` | func | 2935 | `(i32) -> ()` |
| `Seqq` | func | 1454 | `(i32 i32) -> (i32)` |
| `rVMS` | func | 2977 | `(i32 i32) -> ()` |
| `DnEL` | func | 3585 | `(i32) -> ()` |
| `Vl4j` | func | 746 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YZro` | func | 3511 | `(i32 i32 i32) -> ()` |
| `CiVJ` | func | 2309 | `(i32 f64) -> (i32)` |
| `WLsk` | func | 2135 | `(i32 i32 f64 f64 f64) -> ()` |
| `RXGK` | func | 2167 | `(i32) -> ()` |
| `uwwZ` | func | 3633 | `(i32) -> ()` |
| `uVW9` | func | 1553 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `MsLS` | func | 2836 | `(i32) -> (i32)` |
| `N0m4` | func | 2758 | `(i32 i32 f64) -> ()` |
| `yUs3` | func | 3425 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `hNu6` | func | 1680 | `(i32 i32) -> (i32)` |
| `NgTB` | global | 1 | `` |
| `pTSa` | func | 3576 | `(i32) -> ()` |
| `bqvR` | func | 2671 | `(i32 i32) -> (i32)` |
| `kw4G` | func | 2882 | `(i32) -> (i32)` |
| `ta6j` | func | 1934 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `teig` | func | 2834 | `(i32) -> (f64)` |
| `sM2j` | func | 2880 | `(i32) -> (i32)` |
| `CjGP` | func | 2817 | `(i32) -> (i32)` |
| `gXwN` | func | 2375 | `(i32 i32 f64) -> ()` |
| `QTNx` | func | 3403 | `(i32 i32) -> (i32)` |
| `A8r2` | func | 2726 | `(i32 i32) -> ()` |
| `EKe5` | func | 1700 | `(i32 i32) -> (i32)` |
| `Ultk` | func | 3459 | `(i32) -> (i32 i32)` |
| `pbSQ` | func | 2348 | `(i32 i32) -> ()` |
| `z6A1` | func | 2593 | `(i32 i32) -> ()` |
| `eiXY` | func | 3647 | `() -> (i32)` |
| `Og9P` | func | 986 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mwfO` | func | 2673 | `(i32 i32) -> (i32)` |
| `NGT4` | func | 2838 | `(i32) -> (i32)` |
| `IH09` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `w6GT` | func | 1437 | `(i32) -> (i32)` |
| `rLa2` | func | 771 | `(f64) -> (f64)` |
| `Y3Fx` | func | 2326 | `(i32 f64 f64 f64) -> (i32)` |
| `g4sK` | func | 2080 | `() -> (i32)` |
| `RisK` | func | 2711 | `(i32 i32) -> (i32)` |
| `H8QA` | func | 2837 | `(i32) -> (i32)` |
| `g8Dy` | func | 2469 | `(i32 i32) -> (i32)` |
| `oNgH` | func | 2857 | `(i32 i32) -> ()` |
| `S9Sw` | func | 2954 | `(i32) -> ()` |
| `niJT` | func | 2854 | `(i32 i32 i32) -> (i32)` |
| `Mpes` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `gxBo` | func | 3409 | `(i32 i32 i32 i32) -> (i32)` |
| `LFWR` | func | 2733 | `(i32) -> (f64)` |
| `UomQ` | func | 2502 | `(i32 i32) -> (i32)` |
| `bVIh` | func | 1548 | `(i32 f64 f64) -> (i32)` |
| `zTzn` | func | 1429 | `(i32) -> (i32)` |
| `pBdZ` | func | 735 | `(i32 i32) -> (i32)` |
| `sYxC` | func | 2841 | `(i32) -> (i32)` |
| `NFLD` | func | 1668 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Jdcd` | func | 2458 | `(i32 f64) -> (i32)` |
| `STRi` | func | 3460 | `(i32) -> (i32 i32)` |
| `qbzQ` | func | 2526 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rHcv` | func | 631 | `(i32 i32 i32) -> (i32)` |
| `kkQo` | func | 3271 | `(i32) -> (f64)` |
| `IT8m` | func | 2816 | `(i32 i32) -> ()` |
| `VpWb` | func | 2861 | `(i32) -> (i32)` |
| `RKru` | func | 1498 | `(i32 i32 i32) -> (i32)` |
| `dJ09` | func | 3568 | `(i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 826 · max 826
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3313496, `i32` = i32.const 3314316

## Functions

- 3,366 bodies · 4,708,441 code bytes · avg 1.4 KB
- instruction scan: 3,366 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 124 |
| <= 128 bytes | 282 |
| <= 256 bytes | 441 |
| <= 512 bytes | 793 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 206 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,715 | 90,378 | local.get×26611, i32.const×9972, i32.load×5690, local.set×4950, local.tee×4666 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,611 | 52,373 | local.get×14763, i32.const×6169, i32.add×3063, i32.load×2925, local.set×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,263 | 19,171 | local.get×5397, i32.const×2123, br_if×1044, local.set×1043, i32.load×942 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×699 |
| 225 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 246 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 823 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1848 | `(i32 i32) -> (i32)` | 180 | 64,157 | 22,842 | local.get×7900, i32.const×2726, i64.store×2607, i64.load×1550, i64.const×1277 |
| 2303 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2788 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3308 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3309 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3330 | `(i32 i32) -> ()` | 157 | 35,094 | 15,632 | local.get×4414, i32.const×2014, local.set×847, local.tee×741, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 627,735 |
| `i32.const` | 264,620 |
| `local.tee` | 113,382 |
| `local.set` | 110,151 |
| `i32.load` | 107,660 |
| `i32.add` | 101,476 |
| `end` | 92,326 |
| `br_if` | 75,871 |
| `i32.store` | 53,844 |
| `block` | 43,397 |
| `i64.store` | 38,764 |
| `i64.const` | 37,692 |
| `if` | 35,308 |
| `call` | 34,789 |
| `i64.load` | 28,731 |
| `i32.sub` | 27,631 |
| `br` | 26,993 |
| `i32.eqz` | 23,312 |
| `i32.and` | 19,992 |
| `select` | 19,420 |
| `i32.load8_u` | 19,237 |
| `i32.ne` | 18,860 |
| `i32.shl` | 18,682 |
| `i32.eq` | 16,721 |
| `i32.store8` | 14,986 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,366/3,366 (degraded: 0)
