# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `damc28.c01b215b` · analyzed 2026-12-30T17:35:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.01ea300909c3106e037e.wasm
> 6,945,762 bytes (6.6 MB) · sha256 `fc9d8b4c39337b6f…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,946,579 → 6,945,762 bytes (-817)
- data bytes 2,111,571 → 2,110,762
- name-section module id `ae1b6dc6937f6de4.12196` → `3e01fc2c4288936e.12196` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,409 / 310 |
| Exports / imports | 189 / 311 |
| Code bytes (function bodies) | 4,757,148 (4.5 MB) |
| Total local variables | 36,216 |
| Instructions (scanable bodies) | 2,224,997 |
| Data segments / bytes | 7,364 / 2,110,762 |
| Element segments / entries | 1 / 840 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3e01fc2c4288936e.12196` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,709 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,481 | 3409 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,687 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,763,419 | 3409 |
| 11 | data | 2,170,110 | 7364 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `SnKs.fqyr` | memory | `[128..14648]` |
| 0 | `SnKs.bQFe` | func | `(i32) -> (f64)` |
| 1 | `SnKs.NdCl` | func | `(i32 i32) -> (i32)` |
| 2 | `SnKs.erXr` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `SnKs.mhNR` | func | `(i32) -> ()` |
| 4 | `SnKs.Y7kf` | func | `(i32) -> (i32)` |
| 5 | `SnKs.uv94` | func | `(i32 i32 i32) -> ()` |
| 6 | `SnKs.EaVG` | func | `(i32) -> (i32)` |
| 7 | `SnKs.DMni` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `SnKs.WnAo` | func | `(i32) -> (i32)` |
| 9 | `SnKs.kwi7` | func | `(i32 i32) -> ()` |
| 10 | `SnKs.ulcP` | func | `(i32 i32) -> ()` |
| 11 | `SnKs.mJt1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `SnKs.t9Xz` | func | `(i32 i32) -> (i32)` |
| 13 | `SnKs.h3ua` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `SnKs.yOAT` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `SnKs.PZhS` | func | `(i32) -> (i32)` |
| 16 | `SnKs.aDq8` | func | `(i32 i32) -> (i32)` |
| 17 | `SnKs.DleC` | func | `(i32 i32) -> (i32)` |
| 18 | `SnKs.YRPl` | func | `(i32 i32) -> ()` |
| 19 | `SnKs.tbpJ` | func | `(i32) -> (i32)` |
| 20 | `SnKs.PWW6` | func | `(i32) -> (i32)` |
| 21 | `SnKs.DWx2` | func | `(i32) -> (i32)` |
| 22 | `SnKs.Ic2c` | func | `(i32) -> (i32)` |
| 23 | `SnKs.Ff1o` | func | `(i32) -> ()` |
| 24 | `SnKs.e0N9` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `SnKs.Ns59` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `SnKs.yASl` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `SnKs.cWe5` | func | `(i32) -> ()` |
| 28 | `SnKs.auGL` | func | `(i32 i32) -> ()` |
| 29 | `SnKs.EtyT` | func | `(i32 i32) -> ()` |
| 30 | `SnKs.zg2I` | func | `(i32 i32) -> (i32)` |
| 31 | `SnKs.yhvG` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `SnKs.jFpA` | func | `(i32) -> (i32)` |
| 33 | `SnKs.EHaa` | func | `(i32 i32) -> ()` |
| 34 | `SnKs.UEC9` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `SnKs.Mnne` | func | `(i32) -> (i32)` |
| 36 | `SnKs.e7II` | func | `(i32) -> (i32)` |
| 37 | `SnKs.FHaD` | func | `(i32) -> (i32)` |
| 38 | `SnKs.aWjU` | func | `() -> (f64)` |
| 39 | `SnKs.ImwQ` | func | `(i32 i32) -> (i32)` |
| 40 | `SnKs.mxwe` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `SnKs.gsrj` | func | `(i32) -> (i32)` |
| 42 | `SnKs.OwV4` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `SnKs.ZMjY` | func | `(i32) -> (i32)` |
| 44 | `SnKs.e8QQ` | func | `(i32 i32) -> ()` |
| 45 | `SnKs.hGwf` | func | `(i32 i32) -> (i32)` |
| 46 | `SnKs.J3wD` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `SnKs.VUbb` | func | `(i32) -> (i32)` |
| 48 | `SnKs.tUtR` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `SnKs.Fr4R` | func | `(i32) -> ()` |
| 50 | `SnKs.i1Vr` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `SnKs.kFHM` | func | `() -> (i32)` |
| 52 | `SnKs.U45r` | func | `(i32) -> (i32)` |
| 53 | `SnKs.phA5` | func | `(i32 i32 i32) -> ()` |
| 54 | `SnKs.IIgE` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `SnKs.RFfO` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `SnKs.VHFm` | func | `(i32 i32) -> ()` |
| 57 | `SnKs.lBF5` | func | `(i32 i32) -> ()` |
| 58 | `SnKs.ylcD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `SnKs.zqod` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `SnKs.fJYo` | func | `(i32 f32 f32) -> ()` |
| 61 | `SnKs.mEMr` | func | `(i32 f32 f32) -> ()` |
| 62 | `SnKs.XiXM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `SnKs.CukU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `SnKs.OyKy` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `SnKs.nunI` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `SnKs.uMB8` | func | `(i32 i32 i32) -> ()` |
| 67 | `SnKs.tFWa` | func | `(i32 i32 i32) -> ()` |
| 68 | `SnKs.k6qX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `SnKs.bqu6` | func | `(i32 i32 i32) -> ()` |
| 70 | `SnKs.L2fe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `SnKs.X97x` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `SnKs.NjyN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `SnKs.WzMF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `SnKs.CGXX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `SnKs.t4ix` | func | `(i32) -> (i32)` |
| 76 | `SnKs.scXS` | func | `(i32) -> ()` |
| 77 | `SnKs.ptlg` | func | `(i32) -> ()` |
| 78 | `SnKs.d4gb` | func | `(i32) -> ()` |
| 79 | `SnKs.fEDO` | func | `(i32 i32) -> (i32)` |
| 80 | `SnKs.dnqF` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `SnKs.yDl9` | func | `(i32 i32 i32) -> ()` |
| 82 | `SnKs.xXaC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `SnKs.kR0O` | func | `() -> (f64)` |
| 84 | `SnKs.oUVp` | func | `() -> (f64)` |
| 85 | `SnKs.gA0O` | func | `(i32 i32) -> ()` |
| 86 | `SnKs.uVu7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `SnKs.ofh1` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `SnKs.EXFd` | func | `(i32 i32 i32) -> ()` |
| 89 | `SnKs.HAn4` | func | `(i32 i32 i32) -> ()` |
| 90 | `SnKs.PoW1` | func | `(i32 i32) -> ()` |
| 91 | `SnKs.uzR1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `SnKs.fVmu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `SnKs.uKu4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `SnKs.E56k` | func | `(i32 i32) -> ()` |
| 95 | `SnKs.FHc5` | func | `(i32 i32) -> ()` |
| 96 | `SnKs.QBCy` | func | `(i32) -> (i32)` |
| 97 | `SnKs.YA8p` | func | `(i32 i32 i32) -> ()` |
| 98 | `SnKs.bFTu` | func | `(i32 i32 i32) -> ()` |
| 99 | `SnKs.IfhK` | func | `(i32) -> (i32)` |
| 100 | `SnKs.csmk` | func | `(i32) -> (i32)` |
| 101 | `SnKs.C5j0` | func | `(i32 i32) -> ()` |
| 102 | `SnKs.Anaj` | func | `(i32 i32) -> ()` |
| 103 | `SnKs.D2yt` | func | `(i32 i32) -> ()` |
| 104 | `SnKs.i8Zw` | func | `(i32 i32) -> ()` |
| 105 | `SnKs.jG2A` | func | `(i32 i32 i32) -> ()` |
| 106 | `SnKs.OIez` | func | `(i32 i32 i32) -> ()` |
| 107 | `SnKs.B3NO` | func | `(i32 i32 f32) -> ()` |
| 108 | `SnKs.avQ1` | func | `(i32 i32 f32) -> ()` |
| 109 | `SnKs.WMpY` | func | `(i32 i32 i32) -> ()` |
| 110 | `SnKs.cbBW` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `SnKs.QfDd` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `SnKs.Fi7a` | func | `(i32 i32) -> ()` |
| 113 | `SnKs.Aljy` | func | `(i32 i32) -> ()` |
| 114 | `SnKs.IPcq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `SnKs.EZ7k` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `SnKs.S38c` | func | `(i32 i32 i32) -> ()` |
| 117 | `SnKs.PDI2` | func | `(i32 i32 i32) -> ()` |
| 118 | `SnKs.vZkQ` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `SnKs.P9lO` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `SnKs.s73p` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `SnKs.fp6J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `SnKs.e56U` | func | `(i32 i32) -> ()` |
| 123 | `SnKs.fXdt` | func | `(i32 i32) -> ()` |
| 124 | `SnKs.u61J` | func | `(i32 i32) -> (i32)` |
| 125 | `SnKs.b4HP` | func | `(i32 i32) -> (i32)` |
| 126 | `SnKs.CgqF` | func | `(i32) -> (i32)` |
| 127 | `SnKs.GZEP` | func | `(i32) -> (i32)` |
| 128 | `SnKs.vGqn` | func | `(i32 i32) -> ()` |
| 129 | `SnKs.F6fU` | func | `(i32 i32) -> ()` |
| 130 | `SnKs.MnZZ` | func | `(i32) -> (i32)` |
| 131 | `SnKs.SSqT` | func | `(i32) -> (i32)` |
| 132 | `SnKs.Me4S` | func | `(i32) -> (i32)` |
| 133 | `SnKs.P9q6` | func | `(i32 i32) -> ()` |
| 134 | `SnKs.SXXp` | func | `(i32 i32) -> ()` |
| 135 | `SnKs.xI04` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `SnKs.TnlH` | func | `(i32 i32 i32) -> ()` |
| 137 | `SnKs.wAeY` | func | `(i32 i32 i32) -> ()` |
| 138 | `SnKs.IpZj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `SnKs.GRfP` | func | `(i32 i32) -> ()` |
| 140 | `SnKs.GnAE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `SnKs.tiKt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `SnKs.w7g5` | func | `(i32) -> ()` |
| 143 | `SnKs.BMDL` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `SnKs.ZI3T` | func | `(i32 i32 i32) -> ()` |
| 145 | `SnKs.xgO0` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `SnKs.wtEC` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `SnKs.LyGM` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `SnKs.aWBt` | func | `(i32 i32) -> ()` |
| 149 | `SnKs.VVUA` | func | `(i32) -> (i32)` |
| 150 | `SnKs.pwCk` | func | `(i32 i32) -> ()` |
| 151 | `SnKs.VAJ0` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `SnKs.kRp2` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `SnKs.cZ9g` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `SnKs.TJYF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `SnKs.sgGt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `SnKs.x295` | func | `(i32 i32) -> ()` |
| 157 | `SnKs.oj4h` | func | `(i32 i32) -> ()` |
| 158 | `SnKs.HoRv` | func | `(i32 i32) -> ()` |
| 159 | `SnKs.vwSr` | func | `(i32 i32) -> ()` |
| 160 | `SnKs.j5qS` | func | `(i32) -> (i32)` |
| 161 | `SnKs.LI8Y` | func | `(i32) -> (i32)` |
| 162 | `SnKs.mrDn` | func | `(i32) -> (i32)` |
| 163 | `SnKs.zeNI` | func | `(i32) -> (i32)` |
| 164 | `SnKs.UJYv` | func | `(i32) -> (i32)` |
| 165 | `SnKs.RemJ` | func | `(i32) -> (i32)` |
| 166 | `SnKs.FcKs` | func | `() -> (i32)` |
| 167 | `SnKs.Wesm` | func | `() -> (i32)` |
| 168 | `SnKs.W4eL` | func | `() -> (i32)` |
| 169 | `SnKs.ESHK` | func | `() -> (i32)` |
| 170 | `SnKs.AePP` | func | `(i32 i32) -> (i32)` |
| 171 | `SnKs.XXJh` | func | `(i32) -> ()` |
| 172 | `SnKs.xbgW` | func | `(i32 i32) -> (i32)` |
| 173 | `SnKs.meEq` | func | `(i32) -> (i32)` |
| 174 | `SnKs.NInP` | func | `(i32) -> (i32)` |
| 175 | `SnKs.GbP9` | func | `(i32 i32) -> ()` |
| 176 | `SnKs.XuwX` | func | `(i32) -> (i32)` |
| 177 | `SnKs.jqxg` | func | `(i32 i32) -> ()` |
| 178 | `SnKs.G77Q` | func | `(i32) -> (i32)` |
| 179 | `SnKs.q72L` | func | `(i32) -> (i32)` |
| 180 | `SnKs.REoC` | func | `(i32) -> ()` |
| 181 | `SnKs.tOCq` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `SnKs.Xf3f` | func | `(i32) -> (i32)` |
| 183 | `SnKs.umep` | func | `(i32) -> (i32)` |
| 184 | `SnKs.pFNm` | func | `(i32 i32) -> (i32)` |
| 185 | `SnKs.N97Z` | func | `(i32) -> ()` |
| 186 | `SnKs.mHcV` | func | `(i32) -> (i32)` |
| 187 | `SnKs.plq4` | func | `(i32 i32) -> (i32)` |
| 188 | `SnKs.kSFN` | func | `() -> (i32)` |
| 189 | `SnKs.Aloh` | func | `(i32 i32) -> (i32)` |
| 190 | `SnKs.JQ4T` | func | `(i32 i32) -> ()` |
| 191 | `SnKs.ItIs` | func | `(i32 i32) -> ()` |
| 192 | `SnKs.fVdt` | func | `(i32 i32) -> ()` |
| 193 | `SnKs.cyQV` | func | `(i32 i32) -> ()` |
| 194 | `SnKs.rdqc` | func | `(i32 i32 i32) -> ()` |
| 195 | `SnKs.VCbz` | func | `(i32 i32 i32) -> ()` |
| 196 | `SnKs.HvWP` | func | `(i32 i32) -> ()` |
| 197 | `SnKs.CqIr` | func | `(i32 i32) -> ()` |
| 198 | `SnKs.juJA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `SnKs.A7GQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `SnKs.DOaC` | func | `(i32 i32) -> ()` |
| 201 | `SnKs.Q53N` | func | `(i32 i32) -> ()` |
| 202 | `SnKs.GHw3` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `SnKs.geAG` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `SnKs.AovB` | func | `(i32 f32) -> ()` |
| 205 | `SnKs.JFeh` | func | `(i32 f32) -> ()` |
| 206 | `SnKs.X6cX` | func | `(i32 i32) -> ()` |
| 207 | `SnKs.XVtJ` | func | `(i32 i32) -> ()` |
| 208 | `SnKs.IdJO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `SnKs.rSGJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `SnKs.lgoK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `SnKs.vOjv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `SnKs.xtbw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `SnKs.S6Cs` | func | `(i32) -> (i32)` |
| 214 | `SnKs.ZUG1` | func | `(i32) -> (i32)` |
| 215 | `SnKs.E7AM` | func | `(i32 i32 i32) -> ()` |
| 216 | `SnKs.Mc0I` | func | `(i32 i32 i32) -> ()` |
| 217 | `SnKs.BWfP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `SnKs.ljZ1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `SnKs.CHgm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `SnKs.o51E` | func | `(i32) -> (i32)` |
| 221 | `SnKs.ZdnR` | func | `(i32) -> (i32)` |
| 222 | `SnKs.nA7k` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `SnKs.Tm3V` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `SnKs.al8m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `SnKs.NYgG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `SnKs.jAES` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `SnKs.jkiK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `SnKs.xLmX` | func | `(i32) -> (i32)` |
| 229 | `SnKs.jpHZ` | func | `(i32) -> (i32)` |
| 230 | `SnKs.rQ96` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `SnKs.v80j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `SnKs.LwAL` | func | `(i32 i32 i32) -> ()` |
| 233 | `SnKs.F2kU` | func | `(i32 i32 i32) -> ()` |
| 234 | `SnKs.UfhL` | func | `(i32 i32) -> ()` |
| 235 | `SnKs.rc28` | func | `(i32 i32) -> ()` |
| 236 | `SnKs.uKgQ` | func | `(i32 i32) -> ()` |
| 237 | `SnKs.bnnS` | func | `(i32 i32) -> ()` |
| 238 | `SnKs.s6st` | func | `(i32 i32) -> ()` |
| 239 | `SnKs.evun` | func | `(i32 i32) -> ()` |
| 240 | `SnKs.wIvS` | func | `(i32 f32 f32) -> ()` |
| 241 | `SnKs.km1m` | func | `(i32 f32 f32) -> ()` |
| 242 | `SnKs.n6Xo` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `SnKs.WDhO` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `SnKs.BdNV` | func | `(i32 i32 i32) -> ()` |
| 245 | `SnKs.xVwg` | func | `(i32 i32) -> ()` |
| 246 | `SnKs.Wo70` | func | `(i32 i32) -> ()` |
| 247 | `SnKs.qTQk` | func | `(i32 i32 i32) -> ()` |
| 248 | `SnKs.VCVv` | func | `(i32 i32 i32) -> ()` |
| 249 | `SnKs.pC4z` | func | `(i32 i32 i32) -> ()` |
| 250 | `SnKs.cYwt` | func | `(i32 i32 i32) -> ()` |
| 251 | `SnKs.uhM1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `SnKs.TLMv` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `SnKs.gcPE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `SnKs.BmKZ` | func | `(i32 i32 i32) -> ()` |
| 255 | `SnKs.XMWC` | func | `(i32 i32 i32) -> ()` |
| 256 | `SnKs.oiFC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `SnKs.PTbS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `SnKs.qTPT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `SnKs.Qsew` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `SnKs.NmOI` | func | `(i32) -> (i32)` |
| 261 | `SnKs.htSM` | func | `(i32) -> (i32)` |
| 262 | `SnKs.j7Pt` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `SnKs.Dkko` | func | `(i32 i32) -> ()` |
| 264 | `SnKs.z482` | func | `(i32 i32) -> ()` |
| 265 | `SnKs.mElk` | func | `(i32 i32) -> (i32)` |
| 266 | `SnKs.QIVr` | func | `(i32 i32) -> (i32)` |
| 267 | `SnKs.AxnH` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `SnKs.WgoK` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `SnKs.nykZ` | func | `(i32 i32) -> ()` |
| 270 | `SnKs.su40` | func | `(i32 i32) -> ()` |
| 271 | `SnKs.VTN4` | func | `(i32) -> (i32)` |
| 272 | `SnKs.fpmX` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `SnKs.SJ7w` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `SnKs.hp9H` | func | `(i32) -> ()` |
| 275 | `SnKs.KtiI` | func | `(i32 i32) -> ()` |
| 276 | `SnKs.Q2uv` | func | `(i32 i32) -> ()` |
| 277 | `SnKs.oLIb` | func | `(i32 i32) -> ()` |
| 278 | `SnKs.fVxL` | func | `(i32 i32) -> ()` |
| 279 | `SnKs.JTzv` | func | `(i32 i32) -> ()` |
| 280 | `SnKs.CbTA` | func | `(i32 i32) -> ()` |
| 281 | `SnKs.lh5o` | func | `(i32 i32) -> ()` |
| 282 | `SnKs.vuC8` | func | `(i32 i32) -> ()` |
| 283 | `SnKs.k4s7` | func | `(i32) -> (i32)` |
| 284 | `SnKs.dG44` | func | `(i32) -> (i32)` |
| 285 | `SnKs.q6Vh` | func | `(i32) -> (i32)` |
| 286 | `SnKs.NWHr` | func | `(i32) -> (i32)` |
| 287 | `SnKs.xvOq` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `SnKs.kXaG` | func | `(i32) -> ()` |
| 289 | `SnKs.iZar` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `SnKs.Z0iR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `SnKs.rtwh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `SnKs.Bszj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `SnKs.UnTp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `SnKs.mVPJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `SnKs.l5Jz` | func | `(i32 i32) -> ()` |
| 296 | `SnKs.ptDb` | func | `(i32) -> ()` |
| 297 | `SnKs.HjCc` | func | `(i32 i32) -> ()` |
| 298 | `SnKs.iVgJ` | func | `(i32) -> (i32)` |
| 299 | `SnKs.xSNO` | func | `(i32 i32) -> (i32)` |
| 300 | `SnKs.r4vs` | func | `(i32 i32) -> (i32)` |
| 301 | `SnKs.jrGx` | func | `(i32 i32) -> (i32)` |
| 302 | `SnKs.R02V` | func | `(f64) -> (i32)` |
| 303 | `SnKs.aMJT` | func | `(i32 i32) -> (i32)` |
| 304 | `SnKs.KH5Q` | func | `(i32 i32) -> (i32)` |
| 305 | `SnKs.HTHl` | func | `(i32 i32) -> (i32)` |
| 306 | `SnKs.ZYRa` | func | `(i32 i32) -> (i32)` |
| 307 | `SnKs.lvMQ` | func | `(i32 i32) -> (i32)` |
| 308 | `SnKs.pTJA` | func | `(i32 i32) -> (i32)` |
| 309 | `SnKs.XApU` | func | `(i32 i32) -> (i32)` |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `mplg` | func | 1471 | `(i32 i32) -> (i32)` |
| `L7cW` | func | 3584 | `() -> (i32)` |
| `PmFF` | func | 3693 | `() -> (i32)` |
| `fpWG` | func | 2128 | `(i32 i32 i32 i32) -> (i32)` |
| `rfef` | func | 3224 | `(i32) -> (i32)` |
| `i7zS` | func | 3625 | `() -> ()` |
| `mhXv` | func | 3238 | `(i32) -> (i32)` |
| `gyAo` | func | 2865 | `() -> (i32)` |
| `xKss` | func | 1640 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `e6Oa` | func | 1689 | `(i32 i32 i32 i32) -> (i32)` |
| `zgWN` | func | 3708 | `() -> (i32)` |
| `K2yB` | func | 2852 | `(i32 i32) -> ()` |
| `HCkO` | func | 652 | `(i32 i32) -> (i32)` |
| `KVIn` | func | 1366 | `(i32 i32 i32 i32) -> (i32)` |
| `VZmW` | func | 3503 | `(i32) -> (i32 i32)` |
| `oTyu` | func | 2889 | `(i32) -> ()` |
| `EwyU` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Lpmi` | func | 1480 | `(i32 i32 i32 i32) -> ()` |
| `Dlhe` | func | 1732 | `(i32 f64) -> (f64)` |
| `Rw9g` | func | 2905 | `(i32 i32) -> (i32)` |
| `nxVK` | func | 1445 | `(i32) -> (i32)` |
| `lrhw` | func | 962 | `(i32 i32) -> (i32)` |
| `TFvD` | func | 2805 | `(i32 i32) -> ()` |
| `ARR4` | func | 2586 | `(i32 f64) -> (i32)` |
| `zJKU` | func | 3681 | `(i32) -> (i32)` |
| `ccgm` | func | 3695 | `() -> (i32)` |
| `PhYt` | func | 1643 | `() -> (i32)` |
| `MkL5` | func | 634 | `(i32 i32 i32) -> (i32)` |
| `E9Js` | func | 2760 | `(i32 i32 i32 i32) -> (i32)` |
| `oCSH` | func | 2536 | `(i32 i32) -> (i32)` |
| `q2W0` | func | 3288 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `X9kk` | func | 2904 | `(i32) -> (i32)` |
| `PPGJ` | func | 2175 | `(i32 i32) -> (i32)` |
| `haZv` | func | 2876 | `(i32) -> (i32)` |
| `kLmZ` | func | 945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bVDC` | func | 3505 | `(i32) -> (i32 i32)` |
| `gtb7` | func | 2893 | `(i32) -> (i32)` |
| `vOuc` | func | 2767 | `(i32) -> (f64)` |
| `dg5f` | func | 1593 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `l938` | func | 3519 | `() -> (i32 i32)` |
| `QIhO` | func | 1564 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mNTn` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `eB7K` | func | 2184 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vIvS` | func | 1770 | `(i32 i32 i32 i32) -> (i32)` |
| `Ehhj` | func | 2190 | `(i32) -> ()` |
| `GvMC` | func | 3503 | `(i32) -> (i32 i32)` |
| `kMs2` | func | 3615 | `(i32 i32 i32) -> ()` |
| `sVPL` | func | 3479 | `(i32 i32 i32) -> (i32 i32)` |
| `lHqQ` | func | 3260 | `(i32) -> ()` |
| `Q5t8` | func | 2874 | `(i32) -> (i32)` |
| `Y1Yx` | func | 1590 | `(i32 i32) -> (i32)` |
| `b1sl` | func | 1822 | `(i32 f64 f64 f64) -> (i32)` |
| `mIMJ` | func | 2906 | `(i32 i32) -> (i32)` |
| `PgFR` | func | 991 | `(i32 i32) -> (i32)` |
| `O0jq` | func | 1466 | `(i32) -> ()` |
| `Fdky` | func | 2895 | `(i32) -> (i32)` |
| `z183` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CxAp` | func | 3506 | `(i32) -> (i32 i32)` |
| `krI6` | global | 1 | `` |
| `zJcR` | func | 2892 | `(i32) -> (i32)` |
| `dUbq` | func | 3633 | `(i32) -> ()` |
| `xm6s` | func | 2624 | `(i32 i32 i32 i32 i32) -> ()` |
| `PSHG` | func | 3557 | `(i32 i32 i32) -> ()` |
| `KfyP` | func | 3013 | `() -> (i32)` |
| `CU7V` | func | 2380 | `(i32 i32) -> (i32)` |
| `qDWb` | func | 2853 | `(i32) -> (i32)` |
| `JNts` | func | 2407 | `(i32 i32 f64) -> ()` |
| `vzBu` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ULzT` | func | 2628 | `(i32 i32) -> ()` |
| `fdRq` | func | 1854 | `(i32 i32 i32 i32 i32) -> ()` |
| `vY0T` | func | 1250 | `(i32 i32) -> (i32)` |
| `agZY` | func | 2248 | `(i32) -> (i32)` |
| `M25m` | func | 1426 | `(i32) -> (i32)` |
| `TDHU` | func | 818 | `(i32 i32 i32 i32) -> (i32)` |
| `fEpN` | func | 3502 | `(i32) -> (i32 i32)` |
| `WS1I` | func | 2917 | `(i32 i32) -> ()` |
| `zduy` | func | 775 | `(f64) -> (f64)` |
| `BKfa` | func | 2746 | `(i32 i32) -> (i32)` |
| `hznN` | func | 2163 | `(i32 i32) -> ()` |
| `q6FD` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `j9TN` | func | 2875 | `(i32) -> (i32)` |
| `OnZO` | func | 2705 | `(i32 i32) -> (i32)` |
| `DyZ3` | func | 1717 | `(i32 i32) -> (i32)` |
| `yvnD` | func | 3309 | `(i32) -> (f64)` |
| `xeZf` | global | 2 | `` |
| `mcNR` | func | 2502 | `(i32 i32) -> (i32)` |
| `IYjX` | func | 2101 | `() -> (i32)` |
| `O9YW` | func | 2706 | `(i32 i32) -> (i32)` |
| `qBuT` | func | 1453 | `(i32) -> (i32)` |
| `MSzU` | func | 2914 | `(i32) -> (i32)` |
| `ypv0` | func | 739 | `(i32 i32) -> (i32)` |
| `S2Gi` | func | 2492 | `(i32 f64) -> (i32)` |
| `FVN6` | func | 1698 | `(i32 i32) -> (i32)` |
| `rvW0` | func | 2708 | `(i32 i32) -> (i32)` |
| `ER0T` | func | 3249 | `(i32) -> (i32)` |
| `I3Wb` | func | 3458 | `(i32 i32) -> ()` |
| `lP2Z` | func | 3676 | `() -> (f64)` |
| `w9V5` | func | 2614 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `wlj6` | func | 2272 | `(i32 i32 i32 i32) -> ()` |
| `ENCM` | func | 3521 | `() -> (i32 i32)` |
| `sDpA` | func | 2870 | `(i32) -> (f64)` |
| `V78c` | func | 2915 | `(i32) -> (i32)` |
| `vqC4` | func | 3423 | `() -> ()` |
| `a207` | func | 3558 | `(i32 i32) -> ()` |
| `Wgpf` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oLG3` | func | 2888 | `(i32 i32) -> ()` |
| `NSyt` | func | 3504 | `(i32) -> (i32 i32)` |
| `kyfB` | func | 1516 | `(i32 i32 i32) -> (i32)` |
| `YTJ9` | func | 3216 | `(i32) -> (i32)` |
| `bd1n` | func | 1684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zNqt` | func | 3491 | `(i32 i32) -> (i32 i32)` |
| `QxCC` | func | 1666 | `(i32 i32 i32 i32) -> ()` |
| `sdQZ` | func | 3501 | `(i32) -> (i32 i32)` |
| `hmnq` | func | 841 | `(i32 i32 i32) -> (i32)` |
| `XdEW` | func | 2312 | `(i32 i32) -> ()` |
| `EPc9` | func | 2792 | `(i32 i32 f64) -> ()` |
| `NcGf` | func | 1730 | `(i32 i32) -> (i32)` |
| `aoXa` | func | 2877 | `(i32) -> (i32)` |
| `l3di` | func | 2954 | `(i32 i32) -> ()` |
| `FVyN` | func | 3709 | `() -> (i32)` |
| `YiTG` | func | 751 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v6GU` | func | 3682 | `(i32) -> ()` |
| `cKDZ` | func | 1741 | `(i32 i32 i32) -> (i32)` |
| `Vd7M` | func | 2102 | `(i32 f64) -> (f64)` |
| `TsGz` | func | 777 | `(i32) -> (i32)` |
| `tyeU` | func | 1251 | `(i32 i32) -> ()` |
| `hBTl` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ok6X` | func | 2872 | `(i32) -> (i32)` |
| `LvcR` | func | 2463 | `(i32) -> (i32)` |
| `zjTI` | func | 3012 | `(i32 i32) -> ()` |
| `Kp8U` | func | 3490 | `(i32 i32) -> (i32 i32)` |
| `Dq4S` | func | 2487 | `(i32 i32) -> ()` |
| `eUci` | func | 2871 | `(i32) -> (i32)` |
| `z75L` | func | 3500 | `(i32) -> (i32 i32)` |
| `L3yN` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Wl4a` | func | 3467 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `KIKQ` | func | 3489 | `(i32 i32) -> (i32 i32)` |
| `T3CE` | func | 1501 | `(i32 i32) -> (i32)` |
| `qmMJ` | func | 2026 | `(i32 i32) -> (i32)` |
| `ex9U` | func | 2356 | `(i32 f64 f64 f64) -> (i32)` |
| `HZGb` | func | 1365 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `fqKg` | func | 3098 | `(i32 i32 i32) -> (i32)` |
| `ST7r` | func | 3624 | `(i32) -> ()` |
| `H0Ya` | func | 1795 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Qk2v` | func | 2970 | `(i32) -> ()` |
| `xFL2` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tfTP` | func | 1565 | `(i32 f64 f64) -> (i32)` |
| `UbPQ` | func | 1872 | `(i32 i32 i32 i32) -> (i32)` |
| `tPw3` | func | 2701 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oSJ8` | func | 2890 | `(i32 i32 i32) -> (i32)` |
| `aTtu` | func | 3487 | `(i32 i32) -> (i32 i32)` |
| `GRdU` | func | 3445 | `(i32 i32) -> (i32)` |
| `Dmuo` | func | 1402 | `(i32 i32 i32) -> ()` |
| `inWw` | func | 2338 | `(i32 f64) -> (i32)` |
| `UzYc` | func | 2155 | `(i32 i32 f64 f64 f64) -> ()` |
| `xt77` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `mKiY` | func | 3460 | `(i32) -> (i32)` |
| `uQh9` | func | 3547 | `(i32 i32 i32 i32) -> ()` |
| `YFvS` | func | 2816 | `(i32) -> (i32)` |
| `X2G3` | func | 3635 | `(i32) -> ()` |
| `IaD4` | func | 2089 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `UIEh` | func | 2656 | `(i32 i32) -> ()` |
| `w3qt` | func | 3520 | `() -> (i32 i32)` |
| `ZcJI` | func | 2379 | `(i32 i32) -> ()` |
| `aEXC` | func | 2791 | `(i32) -> (i32)` |
| `GeTU` | func | 2878 | `(i32) -> (i32)` |
| `RB6P` | func | 1828 | `(i32) -> ()` |
| `km0d` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `DcLX` | func | 3480 | `(i32 i32 i32) -> (i32 i32)` |
| `atJ2` | func | 3488 | `(i32 i32) -> (i32 i32)` |
| `E5B7` | func | 1425 | `(i32 i32 i32) -> (i32)` |
| `j2UC` | func | 1818 | `(i32 i32) -> ()` |
| `mD9x` | func | 1571 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UVWM` | func | 2109 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `FC02` | func | 2989 | `(i32) -> ()` |
| `GR5r` | func | 2916 | `(i32) -> (i32)` |
| `ZsZI` | func | 788 | `(i32 i32) -> (i32)` |
| `Zj9m` | func | 3518 | `() -> (i32 i32)` |
| `lq1g` | func | 2894 | `(i32 i32) -> ()` |
| `Lsnt` | func | 2271 | `(i32) -> (i32)` |
| `UEgY` | func | 2806 | `(i32 i32) -> ()` |
| `r2cq` | func | 3451 | `(i32 i32 i32 i32) -> (i32)` |
| `NvGu` | func | 1729 | `(i32 i32) -> (i32)` |
| `eyGf` | func | 2879 | `(i32) -> (i32)` |
| `OgDf` | func | 1806 | `(i32 i32) -> (i32)` |
| `StAK` | func | 2873 | `(i32) -> (i32)` |
| `laJG` | func | 1954 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `CsKV` | func | 2707 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 841 · max 841
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3383416, `i32` = i32.const 3384244

## Functions

- 3,409 bodies · 4,757,148 code bytes · avg 1.4 KB
- instruction scan: 3,409 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 130 |
| <= 128 bytes | 284 |
| <= 256 bytes | 441 |
| <= 512 bytes | 815 |
| <= 1024 bytes | 687 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 11 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 12 | `(i32 i32 i32 i32) -> ()` | 95 | 20,424 | 8,891 | local.get×2505, i32.const×1461, local.set×481, i64.store×398, end×378 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 42,531 | 19,275 | local.get×5423, i32.const×2133, local.set×1048, br_if×1045, i32.load×946 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,404 | 7,583 | local.get×2592, i32.const×963, i64.store×816, i64.const×637, i32.store×518 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 247 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 827 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1865 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2334 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2818 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3352 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3353 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3375 | `(i32 i32) -> ()` | 157 | 35,406 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 634,056 |
| `i32.const` | 267,404 |
| `local.tee` | 114,513 |
| `local.set` | 111,218 |
| `i32.load` | 108,605 |
| `i32.add` | 102,342 |
| `end` | 93,189 |
| `br_if` | 76,779 |
| `i32.store` | 54,455 |
| `block` | 43,847 |
| `i64.store` | 39,120 |
| `i64.const` | 37,972 |
| `if` | 35,607 |
| `call` | 35,096 |
| `i64.load` | 28,962 |
| `i32.sub` | 27,925 |
| `br` | 27,286 |
| `i32.eqz` | 23,569 |
| `i32.and` | 20,273 |
| `select` | 19,675 |
| `i32.load8_u` | 19,558 |
| `i32.ne` | 19,107 |
| `i32.shl` | 18,807 |
| `i32.eq` | 16,889 |
| `i32.store8` | 15,152 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,409/3,409 (degraded: 0)
