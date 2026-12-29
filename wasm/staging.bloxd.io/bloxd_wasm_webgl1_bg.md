# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `vzkonn.8dead62b` · analyzed 2026-12-30T02:01:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.17e09338114e6e30a1ee.wasm
> 5,608,811 bytes (5.3 MB) · sha256 `8dc1751b8ccfc80e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,600,134 → 5,608,811 bytes (+8,677)
- defined functions 3,239 → 3,244
- code bytes 4,540,646 → 4,549,084
- data bytes 1,004,792 → 1,004,774
- name-section module id `c7936b84c1fcb0ef.11601` → `f9bb19563c6bcc82.11602`
- export signatures: +1 × `(i32) -> (i32 i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/184 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `heldAtBackstoprender-gpu (gl): AMD on Apple's OpenGL driver:`
- removed embedded strings: `heldAtBackstoprender-gpu (gl): AMD on Apple's OpenGL driver:`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,244 / 291 |
| Exports / imports | 184 / 292 |
| Code bytes (function bodies) | 4,549,084 (4.3 MB) |
| Total local variables | 34,635 |
| Instructions (scanable bodies) | 2,128,513 |
| Data segments / bytes | 4,620 / 1,004,774 |
| Element segments / entries | 1 / 813 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `f9bb19563c6bcc82.11602` |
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
| 11 | data | 1,042,122 | 4620 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `UGU2.KuJ1` | memory | `[128..14648]` |
| 0 | `UGU2.sJXv` | func | `(i32) -> (f64)` |
| 1 | `UGU2.em5W` | func | `(i32 i32) -> (i32)` |
| 2 | `UGU2.zB70` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `UGU2.ImNu` | func | `(i32) -> ()` |
| 4 | `UGU2.wDmX` | func | `(i32) -> (i32)` |
| 5 | `UGU2.k9N1` | func | `(i32 i32 i32) -> ()` |
| 6 | `UGU2.Cl0M` | func | `(i32) -> (i32)` |
| 7 | `UGU2.XJeJ` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `UGU2.nDgW` | func | `(i32) -> (i32)` |
| 9 | `UGU2.qBsl` | func | `(i32 i32) -> ()` |
| 10 | `UGU2.Y3Hk` | func | `(i32 i32) -> ()` |
| 11 | `UGU2.p5VO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `UGU2.Rnto` | func | `(i32 i32) -> (i32)` |
| 13 | `UGU2.XHhN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `UGU2.WXAZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `UGU2.z4K6` | func | `(i32) -> (i32)` |
| 16 | `UGU2.bLzB` | func | `(i32 i32) -> (i32)` |
| 17 | `UGU2.qOhT` | func | `(i32 i32) -> (i32)` |
| 18 | `UGU2.dy4a` | func | `(i32 i32) -> ()` |
| 19 | `UGU2.S22k` | func | `(i32) -> (i32)` |
| 20 | `UGU2.MBxN` | func | `(i32) -> (i32)` |
| 21 | `UGU2.Hw6z` | func | `(i32) -> (i32)` |
| 22 | `UGU2.AdoV` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `UGU2.Zb0r` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `UGU2.KYUO` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `UGU2.BUY7` | func | `(i32) -> ()` |
| 26 | `UGU2.ozDo` | func | `(i32 i32) -> ()` |
| 27 | `UGU2.rtsn` | func | `(i32 i32) -> ()` |
| 28 | `UGU2.WWfZ` | func | `(i32 i32) -> (i32)` |
| 29 | `UGU2.e3gi` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `UGU2.rDj0` | func | `(i32) -> (i32)` |
| 31 | `UGU2.cAkz` | func | `() -> (f64)` |
| 32 | `UGU2.IyTe` | func | `(i32 i32) -> ()` |
| 33 | `UGU2.bZsv` | func | `(i32) -> (i32)` |
| 34 | `UGU2.MhSC` | func | `(i32) -> (i32)` |
| 35 | `UGU2.gFgV` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `UGU2.wpNb` | func | `(i32) -> (i32)` |
| 37 | `UGU2.vx53` | func | `(i32) -> (i32)` |
| 38 | `UGU2.fzXx` | func | `(i32) -> (i32)` |
| 39 | `UGU2.Ps5K` | func | `(i32 i32) -> (i32)` |
| 40 | `UGU2.Sy2Q` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `UGU2.G7hP` | func | `(i32) -> (i32)` |
| 42 | `UGU2.jfcR` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `UGU2.Rals` | func | `(i32) -> (i32)` |
| 44 | `UGU2.N9by` | func | `(i32 i32) -> ()` |
| 45 | `UGU2.YQHG` | func | `(i32 i32) -> (i32)` |
| 46 | `UGU2.friz` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `UGU2.magI` | func | `(i32) -> (i32)` |
| 48 | `UGU2.Im0U` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `UGU2.LXQh` | func | `(i32) -> ()` |
| 50 | `UGU2.cscf` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `UGU2.Rkwh` | func | `() -> (i32)` |
| 52 | `UGU2.UekB` | func | `(i32 i32 i32) -> ()` |
| 53 | `UGU2.KrdC` | func | `(i32 i32) -> ()` |
| 54 | `UGU2.yc9H` | func | `(i32 i32) -> ()` |
| 55 | `UGU2.RqhY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `UGU2.z0dE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `UGU2.xvAz` | func | `(i32 f32 f32) -> ()` |
| 58 | `UGU2.B9Et` | func | `(i32 f32 f32) -> ()` |
| 59 | `UGU2.nwzV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `UGU2.DDwQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `UGU2.Ahx9` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `UGU2.sfhD` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `UGU2.uSoR` | func | `(i32 i32 i32) -> ()` |
| 64 | `UGU2.ResF` | func | `(i32 i32 i32) -> ()` |
| 65 | `UGU2.g17C` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `UGU2.GQpq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `UGU2.xlEn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `UGU2.NNEi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `UGU2.PrJs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `UGU2.M7mv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `UGU2.NRsJ` | func | `(i32) -> (i32)` |
| 72 | `UGU2.ia9L` | func | `(i32) -> ()` |
| 73 | `UGU2.LHRq` | func | `(i32) -> (i32)` |
| 74 | `UGU2.t8mQ` | func | `(i32 i32) -> (i32)` |
| 75 | `UGU2.PSWP` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `UGU2.lGbU` | func | `(i32 i32 i32) -> ()` |
| 77 | `UGU2.yKsh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `UGU2.KktI` | func | `() -> (f64)` |
| 79 | `UGU2.IRni` | func | `() -> (f64)` |
| 80 | `UGU2.qzde` | func | `(i32 i32) -> ()` |
| 81 | `UGU2.GZ3V` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `UGU2.I2ls` | func | `(i32 i32 i32) -> ()` |
| 83 | `UGU2.kanC` | func | `(i32 i32 i32) -> ()` |
| 84 | `UGU2.j1Yh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `UGU2.UyNS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `UGU2.V2sa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `UGU2.JFBE` | func | `(i32 i32) -> ()` |
| 88 | `UGU2.ogRD` | func | `(i32 i32) -> ()` |
| 89 | `UGU2.EuHH` | func | `(i32 i32 i32) -> ()` |
| 90 | `UGU2.ZexI` | func | `(i32 i32 i32) -> ()` |
| 91 | `UGU2.Clns` | func | `(i32) -> (i32)` |
| 92 | `UGU2.Cmtn` | func | `(i32 i32) -> ()` |
| 93 | `UGU2.t8Wl` | func | `(i32 i32) -> ()` |
| 94 | `UGU2.j5jP` | func | `(i32 i32 i32) -> ()` |
| 95 | `UGU2.Ct32` | func | `(i32 i32 i32) -> ()` |
| 96 | `UGU2.xfRP` | func | `(i32) -> (i32)` |
| 97 | `UGU2.I6D5` | func | `(i32) -> (i32)` |
| 98 | `UGU2.IhM9` | func | `(i32 i32) -> (i32)` |
| 99 | `UGU2.njeb` | func | `(i32 i32) -> (i32)` |
| 100 | `UGU2.UpTu` | func | `(i32 i32) -> ()` |
| 101 | `UGU2.i2Ey` | func | `(i32 i32) -> ()` |
| 102 | `UGU2.ePKH` | func | `(i32 i32 i32) -> ()` |
| 103 | `UGU2.bzrg` | func | `(i32 i32 i32) -> ()` |
| 104 | `UGU2.zJOo` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `UGU2.mznv` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `UGU2.ytLO` | func | `(i32 i32 f32) -> ()` |
| 107 | `UGU2.SrGW` | func | `(i32 i32 f32) -> ()` |
| 108 | `UGU2.Bc9K` | func | `(i32 i32 i32) -> ()` |
| 109 | `UGU2.pg9E` | func | `(i32 i32 i32) -> ()` |
| 110 | `UGU2.V4NH` | func | `(i32 i32 i32) -> ()` |
| 111 | `UGU2.TfeR` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `UGU2.nAT3` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `UGU2.PCJx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `UGU2.ZqdX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `UGU2.ZKee` | func | `(i32 i32) -> ()` |
| 116 | `UGU2.SrIE` | func | `(i32 i32) -> ()` |
| 117 | `UGU2.vNX4` | func | `(i32 i32) -> ()` |
| 118 | `UGU2.h5pg` | func | `(i32 i32) -> ()` |
| 119 | `UGU2.sr0z` | func | `(i32) -> (i32)` |
| 120 | `UGU2.pmEn` | func | `(i32) -> (i32)` |
| 121 | `UGU2.cZ5X` | func | `(i32) -> (i32)` |
| 122 | `UGU2.q6sX` | func | `(i32) -> (i32)` |
| 123 | `UGU2.o4Ul` | func | `(i32 i32) -> ()` |
| 124 | `UGU2.zcd1` | func | `(i32 i32) -> ()` |
| 125 | `UGU2.RJXg` | func | `(i32 i32) -> ()` |
| 126 | `UGU2.DIuL` | func | `(i32 i32) -> ()` |
| 127 | `UGU2.sZpS` | func | `(i32 i32) -> (i32)` |
| 128 | `UGU2.hthJ` | func | `(i32 i32) -> (i32)` |
| 129 | `UGU2.duhN` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `UGU2.AtgW` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `UGU2.qlqe` | func | `(i32) -> (i32)` |
| 132 | `UGU2.op1M` | func | `(i32) -> (i32)` |
| 133 | `UGU2.VxWB` | func | `(i32 i32) -> ()` |
| 134 | `UGU2.AoWQ` | func | `(i32 i32) -> ()` |
| 135 | `UGU2.ZlEU` | func | `(i32) -> (i32)` |
| 136 | `UGU2.sf5s` | func | `(i32 i32) -> ()` |
| 137 | `UGU2.HDVQ` | func | `(i32 i32) -> ()` |
| 138 | `UGU2.um3Z` | func | `(i32 i32 i32) -> ()` |
| 139 | `UGU2.QS6x` | func | `(i32 i32 i32) -> ()` |
| 140 | `UGU2.R9S2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `UGU2.a4mC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `UGU2.OiX3` | func | `(i32 i32) -> ()` |
| 143 | `UGU2.T0b5` | func | `(i32 i32 i32) -> ()` |
| 144 | `UGU2.pAaS` | func | `(i32 i32 i32) -> ()` |
| 145 | `UGU2.yi8e` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `UGU2.CGeN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `UGU2.exXb` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `UGU2.JNnH` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `UGU2.dELr` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `UGU2.DKvf` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `UGU2.T1Ie` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `UGU2.bJyO` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `UGU2.ENGU` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `UGU2.sJQ8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `UGU2.btjU` | func | `(i32) -> (i32)` |
| 156 | `UGU2.XE0A` | func | `(i32) -> (i32)` |
| 157 | `UGU2.e16g` | func | `(i32) -> (i32)` |
| 158 | `UGU2.O2zY` | func | `(i32) -> (i32)` |
| 159 | `UGU2.nn2O` | func | `() -> (i32)` |
| 160 | `UGU2.Up36` | func | `() -> (i32)` |
| 161 | `UGU2.mTLy` | func | `() -> (i32)` |
| 162 | `UGU2.feWK` | func | `() -> (i32)` |
| 163 | `UGU2.jiQi` | func | `(i32 i32) -> (i32)` |
| 164 | `UGU2.Sfni` | func | `(i32) -> ()` |
| 165 | `UGU2.tdfm` | func | `(i32 i32) -> (i32)` |
| 166 | `UGU2.w4DB` | func | `(i32) -> (i32)` |
| 167 | `UGU2.SNOr` | func | `(i32) -> (i32)` |
| 168 | `UGU2.bTEm` | func | `(i32 i32) -> ()` |
| 169 | `UGU2.nI8x` | func | `(i32) -> (i32)` |
| 170 | `UGU2.jGMt` | func | `(i32 i32) -> ()` |
| 171 | `UGU2.oVLb` | func | `(i32) -> (i32)` |
| 172 | `UGU2.jGpL` | func | `(i32) -> (i32)` |
| 173 | `UGU2.qc4q` | func | `(i32) -> ()` |
| 174 | `UGU2.MbqM` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `UGU2.D7mK` | func | `(i32) -> (i32)` |
| 176 | `UGU2.Z6G0` | func | `(i32) -> (i32)` |
| 177 | `UGU2.oggQ` | func | `(i32 i32) -> (i32)` |
| 178 | `UGU2.HhT4` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `UGU2.Ff2a` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `UGU2.AKex` | func | `(i32) -> (i32)` |
| 181 | `UGU2.dnaY` | func | `(i32) -> (i32)` |
| 182 | `UGU2.f4Hb` | func | `(i32) -> (i32)` |
| 183 | `UGU2.vVFS` | func | `(i32) -> ()` |
| 184 | `UGU2.ELBH` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `UGU2.rutr` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `UGU2.in99` | func | `(i32 i32) -> ()` |
| 187 | `UGU2.vf5f` | func | `(i32 i32 i32) -> ()` |
| 188 | `UGU2.k65L` | func | `(i32 i32) -> ()` |
| 189 | `UGU2.ARbH` | func | `(i32 i32 i32) -> ()` |
| 190 | `UGU2.UmdH` | func | `(i32 i32) -> ()` |
| 191 | `UGU2.yqM3` | func | `(i32 i32) -> ()` |
| 192 | `UGU2.vpHr` | func | `(i32 i32) -> ()` |
| 193 | `UGU2.kcIv` | func | `(i32 i32) -> ()` |
| 194 | `UGU2.LYCb` | func | `(i32) -> (i32)` |
| 195 | `UGU2.TqJb` | func | `(i32 i32) -> (i32)` |
| 196 | `UGU2.Yf6q` | func | `(i32) -> ()` |
| 197 | `UGU2.WUHL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `UGU2.LUKZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `UGU2.wyyx` | func | `(i32 i32) -> ()` |
| 200 | `UGU2.ZGCR` | func | `(i32 i32) -> ()` |
| 201 | `UGU2.SbMD` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `UGU2.qrA9` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `UGU2.fJaq` | func | `(i32 f32) -> ()` |
| 204 | `UGU2.Xa2q` | func | `(i32 f32) -> ()` |
| 205 | `UGU2.qrp7` | func | `(i32 i32) -> ()` |
| 206 | `UGU2.WbM0` | func | `(i32 i32) -> ()` |
| 207 | `UGU2.xk89` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `UGU2.nGBQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `UGU2.fSaC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `UGU2.hPTm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `UGU2.XX0v` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `UGU2.P7VL` | func | `(i32) -> (i32)` |
| 213 | `UGU2.LL7Z` | func | `(i32) -> (i32)` |
| 214 | `UGU2.HI6C` | func | `(i32 i32 i32) -> ()` |
| 215 | `UGU2.ccVb` | func | `(i32 i32 i32) -> ()` |
| 216 | `UGU2.CNBk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `UGU2.EwFl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `UGU2.F24F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `UGU2.TzfH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `UGU2.lWda` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `UGU2.sl66` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `UGU2.ranx` | func | `(i32) -> (i32)` |
| 223 | `UGU2.Ljdn` | func | `(i32) -> (i32)` |
| 224 | `UGU2.VPIi` | func | `(i32 i32) -> ()` |
| 225 | `UGU2.y3i7` | func | `(i32 i32) -> ()` |
| 226 | `UGU2.h8k3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `UGU2.dgdH` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `UGU2.MDdY` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `UGU2.raQb` | func | `(i32) -> (i32)` |
| 230 | `UGU2.cYFg` | func | `(i32) -> (i32)` |
| 231 | `UGU2.JlsY` | func | `(i32 i32) -> ()` |
| 232 | `UGU2.HDpt` | func | `(i32 i32) -> ()` |
| 233 | `UGU2.egmb` | func | `(i32 i32 i32) -> ()` |
| 234 | `UGU2.hUz1` | func | `(i32 i32 i32) -> ()` |
| 235 | `UGU2.kK1k` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `UGU2.qpqT` | func | `(i32) -> (i32)` |
| 237 | `UGU2.DYNb` | func | `(i32) -> (i32)` |
| 238 | `UGU2.lzH0` | func | `(i32 i32) -> ()` |
| 239 | `UGU2.LMpp` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `UGU2.Jr3z` | func | `(i32 i32) -> ()` |
| 241 | `UGU2.u8i5` | func | `(i32 i32) -> ()` |
| 242 | `UGU2.txQk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `UGU2.c7i6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `UGU2.bDfe` | func | `(i32 i32 i32) -> ()` |
| 245 | `UGU2.YdTl` | func | `(i32 i32 i32) -> ()` |
| 246 | `UGU2.pvaV` | func | `(i32 i32) -> ()` |
| 247 | `UGU2.WXvN` | func | `(i32 i32) -> ()` |
| 248 | `UGU2.MhxT` | func | `(i32 i32) -> ()` |
| 249 | `UGU2.lV7Y` | func | `(i32 i32) -> ()` |
| 250 | `UGU2.S4Kh` | func | `(i32 i32) -> ()` |
| 251 | `UGU2.puuV` | func | `(i32 i32) -> ()` |
| 252 | `UGU2.h31k` | func | `(i32 f32 f32) -> ()` |
| 253 | `UGU2.zKg6` | func | `(i32 f32 f32) -> ()` |
| 254 | `UGU2.YdHJ` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `UGU2.BsIE` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `UGU2.DKNZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `UGU2.seOZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `UGU2.jUq9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `UGU2.CYZJ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `UGU2.W0v5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `UGU2.f6wF` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `UGU2.bkeU` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `UGU2.haeL` | func | `(i32 i32) -> ()` |
| 264 | `UGU2.mzVE` | func | `(i32 i32) -> ()` |
| 265 | `UGU2.RSzv` | func | `(i32 i32) -> ()` |
| 266 | `UGU2.fmbD` | func | `(i32 i32) -> ()` |
| 267 | `UGU2.cTAu` | func | `(i32 i32) -> ()` |
| 268 | `UGU2.fwJ7` | func | `(i32 i32) -> ()` |
| 269 | `UGU2.yOYg` | func | `(i32 i32) -> ()` |
| 270 | `UGU2.ahHe` | func | `(i32 i32) -> ()` |
| 271 | `UGU2.HgXs` | func | `(i32) -> (i32)` |
| 272 | `UGU2.w3uX` | func | `(i32) -> (i32)` |
| 273 | `UGU2.zZr9` | func | `(i32) -> (i32)` |
| 274 | `UGU2.PNoj` | func | `(i32) -> (i32)` |
| 275 | `UGU2.m9DK` | func | `(i32) -> ()` |
| 276 | `UGU2.EyDV` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `UGU2.uEKF` | func | `(i32) -> ()` |
| 278 | `UGU2.D1OP` | func | `(i32 i32) -> ()` |
| 279 | `UGU2.HYN5` | func | `(i32) -> ()` |
| 280 | `UGU2.TVBa` | func | `(i32 i32) -> ()` |
| 281 | `UGU2.nsxs` | func | `(i32) -> (i32)` |
| 282 | `UGU2.tlFn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `UGU2.JeT3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `UGU2.B5Jd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `UGU2.Aaeq` | func | `(i32 i32) -> (i32)` |
| 286 | `UGU2.Lfs5` | func | `(i32 i32) -> (i32)` |
| 287 | `UGU2.WBJJ` | func | `(i32 i32) -> (i32)` |
| 288 | `UGU2.ONOJ` | func | `(f64) -> (i32)` |
| 289 | `UGU2.Mte3` | func | `(i32 i32) -> (i32)` |
| 290 | `UGU2.bsaO` | func | `(i32 i32) -> (i32)` |

## Exports

184 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `EUQT` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `RIAk` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `L2sW` | func | 2440 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ca4e` | func | 1975 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `n6DH` | func | 3308 | `(i32 i32 i32) -> (i32 i32)` |
| `W7m4` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aplc` | func | 2618 | `(i32 i32) -> (i32)` |
| `iNEQ` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `ksBc` | func | 3324 | `(i32) -> (i32 i32)` |
| `C7Yi` | func | 3307 | `(i32 i32 i32) -> (i32 i32)` |
| `m8f7` | func | 2822 | `(i32) -> ()` |
| `Culw` | func | 3326 | `(i32) -> (i32 i32)` |
| `IThq` | func | 2751 | `(i32) -> (i32)` |
| `pjnr` | func | 2775 | `(i32) -> (i32)` |
| `K3Uc` | func | 2662 | `(i32) -> (i32)` |
| `f5DR` | func | 2749 | `(i32) -> ()` |
| `iiA1` | func | 2776 | `(i32 i32) -> ()` |
| `afJ5` | func | 1988 | `(i32 f64) -> (f64)` |
| `yeEa` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `jXBs` | func | 3524 | `() -> (i32)` |
| `VDeV` | func | 2502 | `(i32 i32 i32 i32 i32) -> ()` |
| `ligT` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `by2c` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `zC9F` | func | 3326 | `(i32) -> (i32 i32)` |
| `u3EW` | func | 2735 | `(i32) -> (i32)` |
| `FTAK` | func | 1563 | `() -> (i32)` |
| `pi5T` | func | 2738 | `(i32) -> (i32)` |
| `wSg5` | func | 2733 | `(i32) -> (f64)` |
| `y304` | func | 2579 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k5PE` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `TSoY` | global | 1 | `` |
| `luz1` | func | 2716 | `(i32) -> (i32)` |
| `iLNy` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `Y9WN` | func | 1618 | `(i32 i32) -> (i32)` |
| `depI` | func | 2415 | `(i32 i32) -> (i32)` |
| `mPnA` | func | 3433 | `(i32 i32 i32) -> ()` |
| `R8M0` | func | 2259 | `(i32 i32) -> (i32)` |
| `fBSV` | func | 1342 | `(i32 i32 i32) -> ()` |
| `UO5H` | func | 1386 | `(i32) -> (i32)` |
| `otCe` | func | 1636 | `(i32 i32) -> (i32)` |
| `H3li` | func | 3085 | `(i32) -> (i32)` |
| `fWMS` | func | 2151 | `(i32) -> (i32)` |
| `zbw5` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zs25` | func | 2285 | `(i32 i32 f64) -> ()` |
| `zynN` | func | 2682 | `(i32) -> (i32)` |
| `DLqe` | func | 1904 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aCrJ` | func | 2344 | `(i32) -> (i32)` |
| `U4yG` | func | 2152 | `(i32 i32 i32 i32) -> ()` |
| `sIxl` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `LbOU` | func | 2192 | `(i32 i32) -> ()` |
| `mWHR` | func | 2841 | `(i32) -> ()` |
| `oXUr` | func | 3494 | `() -> (f64)` |
| `dXfP` | func | 2533 | `(i32 i32) -> ()` |
| `FWpL` | func | 2748 | `(i32 i32) -> ()` |
| `WriX` | func | 968 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `NWr2` | func | 3282 | `(i32 i32 i32 i32) -> (i32)` |
| `whzE` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `wb74` | func | 3123 | `(i32) -> (i32)` |
| `Ahms` | func | 1648 | `(i32 i32) -> (i32)` |
| `Nt8f` | func | 2931 | `(i32 i32) -> ()` |
| `esFc` | func | 2640 | `(i32) -> (f64)` |
| `KO4e` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `HPRk` | func | 2076 | `(i32) -> ()` |
| `KJid` | func | 757 | `(i32 i32) -> (i32)` |
| `NFZU` | func | 2586 | `(i32 i32) -> (i32)` |
| `pUhF` | func | 2070 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `EQVT` | func | 3327 | `(i32) -> (i32 i32)` |
| `pSiQ` | func | 1431 | `(i32 i32) -> (i32)` |
| `aTUW` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `XKua` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `vLUV` | func | 1363 | `(i32) -> (i32)` |
| `zozK` | func | 3341 | `() -> (i32 i32)` |
| `FIM0` | func | 2741 | `(i32) -> (i32)` |
| `h47I` | func | 2372 | `(i32 f64) -> (i32)` |
| `uovK` | func | 3340 | `() -> (i32 i32)` |
| `IGLQ` | func | 1716 | `(i32 i32) -> (i32)` |
| `l0TU` | func | 621 | `(i32 i32) -> (i32)` |
| `Q8kp` | func | 710 | `(i32 i32) -> (i32)` |
| `H6Pv` | func | 1196 | `(i32 i32) -> ()` |
| `DNBD` | func | 2752 | `(i32) -> (i32)` |
| `mqP4` | func | 3329 | `(i32) -> (i32 i32)` |
| `ebLk` | func | 3317 | `(i32 i32) -> (i32 i32)` |
| `mbqZ` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `t0aA` | func | 3054 | `(i32) -> (i32)` |
| `pD5H` | func | 3375 | `(i32 i32 i32) -> ()` |
| `Xpmg` | func | 1728 | `(i32 i32) -> ()` |
| `qcbg` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `I9Zx` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `UazW` | func | 2220 | `(i32 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `flYn` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `G22N` | func | 3288 | `(i32 i32) -> ()` |
| `GjdL` | func | 1378 | `(i32) -> (i32)` |
| `Mksx` | func | 3075 | `(i32) -> (i32)` |
| `Pygs` | func | 2753 | `(i32 i32) -> ()` |
| `xODQ` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `okyS` | func | 2715 | `(i32 i32) -> ()` |
| `LKhb` | func | 2585 | `(i32 i32) -> (i32)` |
| `I3QO` | func | 1919 | `(i32 i32) -> (i32)` |
| `fJnJ` | func | 908 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cLtN` | func | 3323 | `(i32) -> (i32 i32)` |
| `ubjG` | func | 2049 | `(i32 i32) -> ()` |
| `HwVX` | func | 950 | `(i32 i32) -> (i32)` |
| `gG0v` | func | 3499 | `(i32) -> (i32)` |
| `YDIz` | func | 1649 | `(i32 i32) -> (i32)` |
| `Fqw3` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Gnhw` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `VY6O` | func | 3376 | `(i32 i32) -> ()` |
| `dfXm` | func | 1987 | `() -> (i32)` |
| `EOQQ` | func | 3512 | `() -> (i32)` |
| `l87z` | func | 2763 | `(i32) -> (i32)` |
| `sY5h` | func | 2773 | `(i32) -> (i32)` |
| `v3Tj` | func | 3143 | `(i32) -> (f64)` |
| `QNFA` | func | 1779 | `(i32 i32 i32 i32) -> (i32)` |
| `nqED` | func | 2129 | `(i32) -> (i32)` |
| `c7uG` | func | 2237 | `(i32 f64 f64 f64) -> (i32)` |
| `Rne4` | func | 3443 | `() -> ()` |
| `F3kB` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fLCA` | func | 3402 | `() -> (i32)` |
| `YPCe` | func | 3453 | `(i32) -> ()` |
| `sADL` | func | 2742 | `(i32) -> (i32)` |
| `yy8J` | func | 1195 | `(i32 i32) -> (i32)` |
| `w3pE` | func | 3096 | `(i32) -> ()` |
| `DIRu` | func | 926 | `(i32 i32) -> (i32)` |
| `jItd` | func | 3276 | `(i32 i32) -> (i32)` |
| `APFs` | func | 1399 | `(i32) -> ()` |
| `me4v` | func | 2943 | `(i32 i32) -> ()` |
| `TlGs` | func | 2258 | `(i32 i32) -> ()` |
| `VWnP` | func | 2366 | `(i32 i32) -> ()` |
| `c94q` | func | 3328 | `(i32) -> (i32 i32)` |
| `IC6A` | func | 2806 | `(i32 i32) -> ()` |
| `hZmf` | func | 2505 | `(i32 i32) -> ()` |
| `tHpZ` | func | 1855 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `aDK7` | func | 2734 | `(i32) -> (i32)` |
| `RIBV` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TI5U` | func | 2774 | `(i32) -> (i32)` |
| `DGeS` | func | 1762 | `(i32 i32 i32 i32 i32) -> ()` |
| `GRZg` | func | 2728 | `() -> (i32)` |
| `YBGR` | func | 3442 | `(i32) -> ()` |
| `eYQg` | func | 746 | `(i32) -> (i32)` |
| `SDuM` | func | 2740 | `(i32) -> (i32)` |
| `lbaU` | func | 2584 | `(i32 i32) -> (i32)` |
| `k5Qp` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `oOIP` | func | 2754 | `(i32) -> (i32)` |
| `J1bK` | func | 2466 | `(i32 f64) -> (i32)` |
| `qkaY` | func | 2739 | `(i32) -> (i32)` |
| `tNS6` | func | 3365 | `(i32 i32 i32 i32) -> ()` |
| `ZcYt` | func | 2587 | `(i32 i32) -> (i32)` |
| `K7Tp` | func | 2861 | `() -> (i32)` |
| `Y3Lw` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `aOsK` | func | 1812 | `(i32) -> ()` |
| `EpsZ` | func | 2383 | `(i32 i32) -> (i32)` |
| `HhIl` | func | 3451 | `(i32) -> ()` |
| `B1aH` | func | 2860 | `(i32 i32) -> ()` |
| `uHgy` | func | 2736 | `(i32) -> (i32)` |
| `F522` | func | 3061 | `(i32) -> (i32)` |
| `Mknh` | func | 3525 | `() -> (i32)` |
| `r5k6` | func | 2061 | `(i32 i32) -> (i32)` |
| `oyt7` | global | 2 | `` |
| `zFdU` | func | 2945 | `(i32 i32 i32) -> (i32)` |
| `kF33` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `eH68` | func | 3325 | `(i32) -> (i32 i32)` |
| `chGK` | func | 2737 | `(i32) -> (i32)` |
| `zs9U` | func | 3510 | `() -> (i32)` |
| `O2cg` | func | 1652 | `(i32 f64) -> (f64)` |
| `WJgG` | func | 3339 | `() -> (i32 i32)` |
| `ZGit` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `x071` | func | 1705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JCZb` | func | 3318 | `(i32 i32) -> (i32 i32)` |
| `eWNn` | func | 2633 | `(i32 i32 i32 i32) -> (i32)` |
| `DcRl` | func | 2764 | `(i32 i32) -> (i32)` |
| `OTrV` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Hc7i` | func | 1520 | `(i32 i32) -> (i32)` |
| `mfxH` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `dNln` | func | 1732 | `(i32 f64 f64 f64) -> (i32)` |
| `iCqk` | func | 3254 | `() -> ()` |
| `pT8J` | func | 2765 | `(i32 i32) -> (i32)` |
| `t7DV` | func | 2663 | `(i32 i32 f64) -> ()` |
| `Fcnx` | func | 2750 | `(i32 i32 i32) -> (i32)` |
| `jzfa` | func | 3319 | `(i32 i32) -> (i32 i32)` |
| `J66X` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `teAI` | func | 3500 | `(i32) -> ()` |
| `rbla` | func | 1404 | `(i32 i32) -> (i32)` |
| `uNAB` | func | 745 | `(f64) -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 814 · max 814
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245176, `i32` = i32.const 2245876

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
