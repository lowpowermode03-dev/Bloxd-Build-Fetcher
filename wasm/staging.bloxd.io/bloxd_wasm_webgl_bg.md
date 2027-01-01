# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `uvb2m.710711b0` · analyzed 2027-01-01T22:02:11+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.0000e465836d4928489c.wasm
> 6,989,133 bytes (6.7 MB) · sha256 `98707d5493f3445d…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `567c015cfd5a06dd.12310` → `c3b1210f1f7bc4ed.12310` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/191 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,446 / 310 |
| Exports / imports | 191 / 311 |
| Code bytes (function bodies) | 4,791,885 (4.6 MB) |
| Total local variables | 36,626 |
| Instructions (scanable bodies) | 2,241,155 |
| Data segments / bytes | 7,382 / 2,119,071 |
| Element segments / entries | 1 / 855 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `c3b1210f1f7bc4ed.12310` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,737 | 202 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,521 | 3446 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,529 | 191 |
| 9 | element | 1,717 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,798,220 | 3446 |
| 11 | data | 2,178,566 | 7382 |
| 0 | custom:name | 30 | — |

## Types

202 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `tlOn.xLhC` | memory | `[128..14648]` |
| 0 | `tlOn.aywg` | func | `(i32) -> (f64)` |
| 1 | `tlOn.mL5g` | func | `(i32 i32) -> (i32)` |
| 2 | `tlOn.bTWd` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `tlOn.XCMj` | func | `(i32) -> ()` |
| 4 | `tlOn.pNWd` | func | `(i32) -> (i32)` |
| 5 | `tlOn.JBDJ` | func | `(i32 i32 i32) -> ()` |
| 6 | `tlOn.B6Ra` | func | `(i32) -> (i32)` |
| 7 | `tlOn.c7D6` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `tlOn.TAd2` | func | `(i32) -> (i32)` |
| 9 | `tlOn.FAfY` | func | `(i32 i32) -> ()` |
| 10 | `tlOn.tyr2` | func | `(i32 i32) -> ()` |
| 11 | `tlOn.XCqG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `tlOn.t5o4` | func | `(i32 i32) -> (i32)` |
| 13 | `tlOn.BhGr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `tlOn.swlU` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `tlOn.bOsc` | func | `(i32) -> (i32)` |
| 16 | `tlOn.MRDn` | func | `(i32 i32) -> (i32)` |
| 17 | `tlOn.CwBa` | func | `(i32 i32) -> (i32)` |
| 18 | `tlOn.ouum` | func | `(i32 i32) -> ()` |
| 19 | `tlOn.lGbH` | func | `(i32) -> (i32)` |
| 20 | `tlOn.w3m7` | func | `(i32) -> (i32)` |
| 21 | `tlOn.MXtQ` | func | `(i32) -> (i32)` |
| 22 | `tlOn.UT55` | func | `(i32) -> (i32)` |
| 23 | `tlOn.nt1d` | func | `(i32) -> ()` |
| 24 | `tlOn.myC6` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `tlOn.VwsZ` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `tlOn.o2wu` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `tlOn.MTpC` | func | `(i32) -> ()` |
| 28 | `tlOn.NJMW` | func | `(i32 i32) -> ()` |
| 29 | `tlOn.vhDy` | func | `(i32 i32) -> ()` |
| 30 | `tlOn.N705` | func | `(i32 i32) -> (i32)` |
| 31 | `tlOn.HfZf` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `tlOn.Vgot` | func | `(i32) -> (i32)` |
| 33 | `tlOn.tEbY` | func | `(i32 i32) -> ()` |
| 34 | `tlOn.fbGi` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `tlOn.BglX` | func | `(i32) -> (i32)` |
| 36 | `tlOn.rNMl` | func | `(i32) -> (i32)` |
| 37 | `tlOn.lBmH` | func | `(i32) -> (i32)` |
| 38 | `tlOn.p7SU` | func | `() -> (f64)` |
| 39 | `tlOn.MRYL` | func | `(i32 i32) -> (i32)` |
| 40 | `tlOn.CVfm` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `tlOn.hymp` | func | `(i32) -> (i32)` |
| 42 | `tlOn.F7zM` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `tlOn.LBMB` | func | `(i32) -> (i32)` |
| 44 | `tlOn.Ffq1` | func | `(i32 i32) -> ()` |
| 45 | `tlOn.BHjY` | func | `(i32 i32) -> (i32)` |
| 46 | `tlOn.BYLW` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `tlOn.DXe1` | func | `(i32) -> (i32)` |
| 48 | `tlOn.b9Aw` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `tlOn.MedR` | func | `(i32) -> ()` |
| 50 | `tlOn.rBH8` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `tlOn.PBM3` | func | `() -> (i32)` |
| 52 | `tlOn.XBnh` | func | `(i32) -> (i32)` |
| 53 | `tlOn.eG25` | func | `(i32 i32 i32) -> ()` |
| 54 | `tlOn.BOcu` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `tlOn.SD55` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `tlOn.jfXg` | func | `(i32 i32) -> ()` |
| 57 | `tlOn.iKVF` | func | `(i32 i32) -> ()` |
| 58 | `tlOn.McfM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `tlOn.ZIjn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `tlOn.CeQ8` | func | `(i32 f32 f32) -> ()` |
| 61 | `tlOn.GpwI` | func | `(i32 f32 f32) -> ()` |
| 62 | `tlOn.B70F` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `tlOn.cZhM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `tlOn.XqDC` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `tlOn.PzlU` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `tlOn.dWXj` | func | `(i32 i32 i32) -> ()` |
| 67 | `tlOn.iGo4` | func | `(i32 i32 i32) -> ()` |
| 68 | `tlOn.kKoy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `tlOn.qDcC` | func | `(i32 i32 i32) -> ()` |
| 70 | `tlOn.OMva` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `tlOn.xttr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `tlOn.U9f6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `tlOn.obYR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `tlOn.aXlD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `tlOn.t3IR` | func | `(i32) -> (i32)` |
| 76 | `tlOn.IHWr` | func | `(i32) -> ()` |
| 77 | `tlOn.sawd` | func | `(i32) -> ()` |
| 78 | `tlOn.RD7P` | func | `(i32) -> ()` |
| 79 | `tlOn.KPJ8` | func | `(i32 i32) -> (i32)` |
| 80 | `tlOn.q4cl` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `tlOn.DSxl` | func | `(i32 i32 i32) -> ()` |
| 82 | `tlOn.YgHW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `tlOn.Q3nE` | func | `() -> (f64)` |
| 84 | `tlOn.hKsY` | func | `() -> (f64)` |
| 85 | `tlOn.XZu3` | func | `(i32 i32) -> ()` |
| 86 | `tlOn.nuU6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `tlOn.pgzj` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `tlOn.bUom` | func | `(i32 i32 i32) -> ()` |
| 89 | `tlOn.r7qf` | func | `(i32 i32 i32) -> ()` |
| 90 | `tlOn.XRzh` | func | `(i32 i32) -> ()` |
| 91 | `tlOn.CU2U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `tlOn.iZx3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `tlOn.VG37` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `tlOn.xzof` | func | `(i32 i32) -> ()` |
| 95 | `tlOn.Mj0w` | func | `(i32 i32) -> ()` |
| 96 | `tlOn.p2PG` | func | `(i32) -> (i32)` |
| 97 | `tlOn.FGMv` | func | `(i32 i32 i32) -> ()` |
| 98 | `tlOn.TfaY` | func | `(i32 i32 i32) -> ()` |
| 99 | `tlOn.IrVz` | func | `(i32) -> (i32)` |
| 100 | `tlOn.EAhC` | func | `(i32) -> (i32)` |
| 101 | `tlOn.CbF6` | func | `(i32 i32) -> ()` |
| 102 | `tlOn.zysa` | func | `(i32 i32) -> ()` |
| 103 | `tlOn.sviA` | func | `(i32 i32) -> ()` |
| 104 | `tlOn.DZKe` | func | `(i32 i32) -> ()` |
| 105 | `tlOn.jISx` | func | `(i32 i32 i32) -> ()` |
| 106 | `tlOn.hOva` | func | `(i32 i32 i32) -> ()` |
| 107 | `tlOn.tjfj` | func | `(i32 i32 f32) -> ()` |
| 108 | `tlOn.bg1q` | func | `(i32 i32 f32) -> ()` |
| 109 | `tlOn.zSrL` | func | `(i32 i32 i32) -> ()` |
| 110 | `tlOn.jgul` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `tlOn.z5An` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `tlOn.Ae5E` | func | `(i32 i32) -> ()` |
| 113 | `tlOn.b5yM` | func | `(i32 i32) -> ()` |
| 114 | `tlOn.UlXB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `tlOn.fZkc` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `tlOn.PObh` | func | `(i32 i32 i32) -> ()` |
| 117 | `tlOn.PgBS` | func | `(i32 i32 i32) -> ()` |
| 118 | `tlOn.MD12` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `tlOn.bV3p` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `tlOn.gfSW` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `tlOn.t5Bc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `tlOn.YNZN` | func | `(i32 i32) -> ()` |
| 123 | `tlOn.NXMq` | func | `(i32 i32) -> ()` |
| 124 | `tlOn.oDB7` | func | `(i32 i32) -> (i32)` |
| 125 | `tlOn.QYFM` | func | `(i32 i32) -> (i32)` |
| 126 | `tlOn.sTPu` | func | `(i32) -> (i32)` |
| 127 | `tlOn.XtyD` | func | `(i32) -> (i32)` |
| 128 | `tlOn.vd31` | func | `(i32 i32) -> ()` |
| 129 | `tlOn.mEDo` | func | `(i32 i32) -> ()` |
| 130 | `tlOn.gKMQ` | func | `(i32) -> (i32)` |
| 131 | `tlOn.mfHo` | func | `(i32) -> (i32)` |
| 132 | `tlOn.A6oc` | func | `(i32) -> (i32)` |
| 133 | `tlOn.NRWQ` | func | `(i32 i32) -> ()` |
| 134 | `tlOn.tSnR` | func | `(i32 i32) -> ()` |
| 135 | `tlOn.cQZY` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `tlOn.dr69` | func | `(i32 i32 i32) -> ()` |
| 137 | `tlOn.fZt9` | func | `(i32 i32 i32) -> ()` |
| 138 | `tlOn.LvNK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `tlOn.wYLP` | func | `(i32 i32) -> ()` |
| 140 | `tlOn.m52q` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `tlOn.FRzQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `tlOn.AkWe` | func | `(i32) -> ()` |
| 143 | `tlOn.chSq` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `tlOn.XpYa` | func | `(i32 i32 i32) -> ()` |
| 145 | `tlOn.brWT` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `tlOn.tNJb` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `tlOn.MoXX` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `tlOn.uoQ9` | func | `(i32 i32) -> ()` |
| 149 | `tlOn.LAvG` | func | `(i32) -> (i32)` |
| 150 | `tlOn.OHRO` | func | `(i32 i32) -> ()` |
| 151 | `tlOn.e7N7` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `tlOn.Zmtn` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `tlOn.T0CT` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `tlOn.p6Jb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `tlOn.aRjy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `tlOn.pO3P` | func | `(i32 i32) -> ()` |
| 157 | `tlOn.sMff` | func | `(i32 i32) -> ()` |
| 158 | `tlOn.Ehoj` | func | `(i32 i32) -> ()` |
| 159 | `tlOn.WEMb` | func | `(i32 i32) -> ()` |
| 160 | `tlOn.FuLA` | func | `(i32) -> (i32)` |
| 161 | `tlOn.pJGE` | func | `(i32) -> (i32)` |
| 162 | `tlOn.BzM0` | func | `(i32) -> (i32)` |
| 163 | `tlOn.qGbe` | func | `(i32) -> (i32)` |
| 164 | `tlOn.s71p` | func | `(i32) -> (i32)` |
| 165 | `tlOn.y3P5` | func | `(i32) -> (i32)` |
| 166 | `tlOn.Afxw` | func | `() -> (i32)` |
| 167 | `tlOn.FuBe` | func | `() -> (i32)` |
| 168 | `tlOn.p8yw` | func | `() -> (i32)` |
| 169 | `tlOn.hgpb` | func | `() -> (i32)` |
| 170 | `tlOn.ZsWZ` | func | `(i32 i32) -> (i32)` |
| 171 | `tlOn.zu8Q` | func | `(i32) -> ()` |
| 172 | `tlOn.FkCY` | func | `(i32 i32) -> (i32)` |
| 173 | `tlOn.RWg3` | func | `(i32) -> (i32)` |
| 174 | `tlOn.nbyD` | func | `(i32) -> (i32)` |
| 175 | `tlOn.U6NN` | func | `(i32 i32) -> ()` |
| 176 | `tlOn.SYYU` | func | `(i32) -> (i32)` |
| 177 | `tlOn.OsTg` | func | `(i32 i32) -> ()` |
| 178 | `tlOn.AdAA` | func | `(i32) -> (i32)` |
| 179 | `tlOn.ChKC` | func | `(i32) -> (i32)` |
| 180 | `tlOn.uwfm` | func | `(i32) -> ()` |
| 181 | `tlOn.tvX6` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `tlOn.RaGP` | func | `(i32) -> (i32)` |
| 183 | `tlOn.K4gI` | func | `(i32) -> (i32)` |
| 184 | `tlOn.xLMf` | func | `(i32 i32) -> (i32)` |
| 185 | `tlOn.kzCh` | func | `(i32) -> ()` |
| 186 | `tlOn.xfi4` | func | `(i32) -> (i32)` |
| 187 | `tlOn.ttIN` | func | `(i32 i32) -> (i32)` |
| 188 | `tlOn.JgXv` | func | `() -> (i32)` |
| 189 | `tlOn.sEHy` | func | `(i32 i32) -> (i32)` |
| 190 | `tlOn.EIu2` | func | `(i32 i32) -> ()` |
| 191 | `tlOn.hz2I` | func | `(i32 i32) -> ()` |
| 192 | `tlOn.sA33` | func | `(i32 i32) -> ()` |
| 193 | `tlOn.DlAz` | func | `(i32 i32) -> ()` |
| 194 | `tlOn.fq7l` | func | `(i32 i32 i32) -> ()` |
| 195 | `tlOn.iJUC` | func | `(i32 i32 i32) -> ()` |
| 196 | `tlOn.iMGO` | func | `(i32 i32) -> ()` |
| 197 | `tlOn.JGG4` | func | `(i32 i32) -> ()` |
| 198 | `tlOn.NbRI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `tlOn.i9k5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `tlOn.fAPl` | func | `(i32 i32) -> ()` |
| 201 | `tlOn.u3cU` | func | `(i32 i32) -> ()` |
| 202 | `tlOn.baIo` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `tlOn.ROce` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `tlOn.c9o7` | func | `(i32 f32) -> ()` |
| 205 | `tlOn.yaNK` | func | `(i32 f32) -> ()` |
| 206 | `tlOn.B0Ig` | func | `(i32 i32) -> ()` |
| 207 | `tlOn.eoI6` | func | `(i32 i32) -> ()` |
| 208 | `tlOn.cZCV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `tlOn.z1Dn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `tlOn.vybe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `tlOn.qs9n` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `tlOn.janJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `tlOn.GpME` | func | `(i32) -> (i32)` |
| 214 | `tlOn.UPnR` | func | `(i32) -> (i32)` |
| 215 | `tlOn.fknf` | func | `(i32 i32 i32) -> ()` |
| 216 | `tlOn.YKh7` | func | `(i32 i32 i32) -> ()` |
| 217 | `tlOn.WVDO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `tlOn.puFU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `tlOn.fOj5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `tlOn.KaRs` | func | `(i32) -> (i32)` |
| 221 | `tlOn.r0iw` | func | `(i32) -> (i32)` |
| 222 | `tlOn.sy1v` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `tlOn.Oimv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `tlOn.ObYc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `tlOn.ZHev` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `tlOn.zf2m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `tlOn.V0xD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `tlOn.Bqss` | func | `(i32) -> (i32)` |
| 229 | `tlOn.WUka` | func | `(i32) -> (i32)` |
| 230 | `tlOn.vFFA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `tlOn.fa9Q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `tlOn.LnHw` | func | `(i32 i32 i32) -> ()` |
| 233 | `tlOn.exoi` | func | `(i32 i32 i32) -> ()` |
| 234 | `tlOn.oR9P` | func | `(i32 i32) -> ()` |
| 235 | `tlOn.MPHz` | func | `(i32 i32) -> ()` |
| 236 | `tlOn.c48k` | func | `(i32 i32) -> ()` |
| 237 | `tlOn.BFDF` | func | `(i32 i32) -> ()` |
| 238 | `tlOn.WFJv` | func | `(i32 i32) -> ()` |
| 239 | `tlOn.JCzl` | func | `(i32 i32) -> ()` |
| 240 | `tlOn.tsQP` | func | `(i32 f32 f32) -> ()` |
| 241 | `tlOn.I9fE` | func | `(i32 f32 f32) -> ()` |
| 242 | `tlOn.d51h` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `tlOn.nga8` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `tlOn.rWSe` | func | `(i32 i32 i32) -> ()` |
| 245 | `tlOn.t4ep` | func | `(i32 i32) -> ()` |
| 246 | `tlOn.XQDd` | func | `(i32 i32) -> ()` |
| 247 | `tlOn.XGZv` | func | `(i32 i32 i32) -> ()` |
| 248 | `tlOn.eAIj` | func | `(i32 i32 i32) -> ()` |
| 249 | `tlOn.BOIc` | func | `(i32 i32 i32) -> ()` |
| 250 | `tlOn.tzg4` | func | `(i32 i32 i32) -> ()` |
| 251 | `tlOn.JgAT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `tlOn.nOvj` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `tlOn.tcJe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `tlOn.M13F` | func | `(i32 i32 i32) -> ()` |
| 255 | `tlOn.vhRK` | func | `(i32 i32 i32) -> ()` |
| 256 | `tlOn.LFaz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `tlOn.MyM1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `tlOn.vTtx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `tlOn.wcJM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `tlOn.E4LL` | func | `(i32) -> (i32)` |
| 261 | `tlOn.xKXr` | func | `(i32) -> (i32)` |
| 262 | `tlOn.YGC5` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `tlOn.Xj1Z` | func | `(i32 i32) -> ()` |
| 264 | `tlOn.UKGl` | func | `(i32 i32) -> ()` |
| 265 | `tlOn.XY1Q` | func | `(i32 i32) -> (i32)` |
| 266 | `tlOn.SdKP` | func | `(i32 i32) -> (i32)` |
| 267 | `tlOn.uJVF` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `tlOn.X3g9` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `tlOn.Ny1w` | func | `(i32 i32) -> ()` |
| 270 | `tlOn.WqSq` | func | `(i32 i32) -> ()` |
| 271 | `tlOn.Zam7` | func | `(i32) -> (i32)` |
| 272 | `tlOn.CoAE` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `tlOn.C4Uw` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `tlOn.Ad3I` | func | `(i32) -> ()` |
| 275 | `tlOn.ZVil` | func | `(i32 i32) -> ()` |
| 276 | `tlOn.RJA0` | func | `(i32 i32) -> ()` |
| 277 | `tlOn.tO8B` | func | `(i32 i32) -> ()` |
| 278 | `tlOn.NLeB` | func | `(i32 i32) -> ()` |
| 279 | `tlOn.Ti74` | func | `(i32 i32) -> ()` |
| 280 | `tlOn.du0J` | func | `(i32 i32) -> ()` |
| 281 | `tlOn.WHu2` | func | `(i32 i32) -> ()` |
| 282 | `tlOn.irfu` | func | `(i32 i32) -> ()` |
| 283 | `tlOn.uEtm` | func | `(i32) -> (i32)` |
| 284 | `tlOn.s1oQ` | func | `(i32) -> (i32)` |
| 285 | `tlOn.zME2` | func | `(i32) -> (i32)` |
| 286 | `tlOn.rAqb` | func | `(i32) -> (i32)` |
| 287 | `tlOn.jwOz` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `tlOn.hSoU` | func | `(i32) -> ()` |
| 289 | `tlOn.psPr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `tlOn.CY3Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `tlOn.VxXE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `tlOn.cKxh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `tlOn.izPF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `tlOn.yVQR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `tlOn.w4dq` | func | `(i32 i32) -> ()` |
| 296 | `tlOn.Spht` | func | `(i32) -> ()` |
| 297 | `tlOn.OU5P` | func | `(i32 i32) -> ()` |
| 298 | `tlOn.jWLi` | func | `(i32) -> (i32)` |
| 299 | `tlOn.Jqnm` | func | `(i32 i32) -> (i32)` |
| 300 | `tlOn.LwpU` | func | `(i32 i32) -> (i32)` |
| 301 | `tlOn.IBsO` | func | `(i32 i32) -> (i32)` |
| 302 | `tlOn.hR5q` | func | `(f64) -> (i32)` |
| 303 | `tlOn.A71c` | func | `(i32 i32) -> (i32)` |
| 304 | `tlOn.svAB` | func | `(i32 i32) -> (i32)` |
| 305 | `tlOn.g6re` | func | `(i32 i32) -> (i32)` |
| 306 | `tlOn.tWvm` | func | `(i32 i32) -> (i32)` |
| 307 | `tlOn.G662` | func | `(i32 i32) -> (i32)` |
| 308 | `tlOn.PWcT` | func | `(i32 i32) -> (i32)` |
| 309 | `tlOn.ufXC` | func | `(i32 i32) -> (i32)` |

## Exports

191 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `SJTI` | func | 2020 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nkmA` | func | 3621 | `() -> (i32)` |
| `KznF` | func | 2897 | `(i32) -> (i32)` |
| `He5b` | func | 1586 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JV2O` | func | 1020 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `sgHR` | func | 2784 | `(i32 i32 i32 i32) -> (i32)` |
| `yigY` | func | 2208 | `(i32) -> ()` |
| `LFmd` | func | 2791 | `(i32) -> (f64)` |
| `SKhG` | func | 3278 | `(i32) -> (i32)` |
| `aIlC` | func | 1045 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `r2ze` | func | 1416 | `(i32 i32 i32) -> ()` |
| `bFRb` | func | 2357 | `(i32 f64) -> (i32)` |
| `BUFJ` | func | 746 | `(i32 i32) -> (i32)` |
| `ZdZW` | func | 1974 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `zTI5` | func | 2681 | `(i32 i32) -> ()` |
| `mKwO` | func | 1651 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `apCP` | func | 1749 | `(i32 f64) -> (f64)` |
| `lkaY` | func | 2816 | `(i32 i32 f64) -> ()` |
| `dL4e` | func | 2840 | `(i32) -> (i32)` |
| `dliM` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `cjij` | func | 2913 | `(i32) -> ()` |
| `AjOg` | func | 3516 | `(i32 i32 i32) -> (i32 i32)` |
| `xnb6` | func | 2894 | `(i32) -> (f64)` |
| `GAsJ` | func | 3594 | `(i32 i32 i32) -> ()` |
| `nRah` | func | 2919 | `(i32) -> (i32)` |
| `k0HQ` | func | 3718 | `(i32) -> (i32)` |
| `ym9l` | func | 756 | `(i32 i32) -> (i32)` |
| `KPik` | func | 2902 | `(i32) -> (i32)` |
| `XQIb` | func | 2732 | `(i32 i32) -> (i32)` |
| `FFCO` | func | 1580 | `(i32 f64 f64) -> (i32)` |
| `H3go` | func | 3504 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `N0VB` | func | 1439 | `(i32 i32 i32) -> (i32)` |
| `SLBI` | global | 1 | `` |
| `Hwms` | func | 2375 | `(i32 f64 f64 f64) -> (i32)` |
| `QO61` | func | 3318 | `(i32) -> (i32)` |
| `r64t` | func | 2560 | `(i32 i32) -> (i32)` |
| `JHc3` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `XUrA` | func | 1786 | `(i32 i32 i32 i32) -> (i32)` |
| `OAqI` | func | 1378 | `(i32 i32 i32 i32) -> (i32)` |
| `ws6I` | func | 3745 | `() -> (i32)` |
| `yCbv` | func | 2889 | `() -> (i32)` |
| `BUwU` | func | 1747 | `(i32 i32) -> (i32)` |
| `sxt9` | func | 2288 | `(i32) -> (i32)` |
| `I5qQ` | func | 2192 | `(i32 i32) -> (i32)` |
| `oXDc` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AJdG` | func | 3746 | `() -> (i32)` |
| `HZqc` | func | 2930 | `(i32 i32) -> (i32)` |
| `tpHo` | func | 2938 | `(i32) -> (i32)` |
| `D8Ws` | func | 2903 | `(i32) -> (i32)` |
| `aojI` | func | 1377 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `BuQi` | func | 2586 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Celq` | func | 3125 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `eREV` | func | 3713 | `() -> (f64)` |
| `xt29` | func | 3517 | `(i32 i32 i32) -> (i32 i32)` |
| `FM7c` | func | 3480 | `(i32 i32) -> (i32)` |
| `KOuB` | func | 2895 | `(i32) -> (i32)` |
| `aoao` | func | 2730 | `(i32 i32) -> (i32)` |
| `i9UE` | func | 2172 | `(i32 i32 f64 f64 f64) -> ()` |
| `s0Va` | global | 2 | `` |
| `LbhS` | func | 1660 | `() -> (i32)` |
| `oKvd` | func | 2515 | `(i32 f64) -> (i32)` |
| `wJ0q` | func | 3540 | `(i32) -> (i32 i32)` |
| `CELc` | func | 1705 | `(i32 i32 i32 i32) -> (i32)` |
| `sMuX` | func | 969 | `(i32 i32) -> (i32)` |
| `X8rV` | func | 723 | `(i32) -> (i32)` |
| `CNaH` | func | 2486 | `(i32) -> (i32)` |
| `OKe2` | func | 3039 | `() -> (i32)` |
| `qsYj` | func | 2994 | `(i32) -> ()` |
| `Jo6n` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `H7tJ` | func | 2119 | `(i32 f64) -> (f64)` |
| `YZOn` | func | 3290 | `(i32) -> ()` |
| `ivIO` | func | 1871 | `(i32 i32 i32 i32 i32) -> ()` |
| `GOc9` | func | 3340 | `(i32) -> (f64)` |
| `LDOY` | func | 2901 | `(i32) -> (i32)` |
| `wbSB` | func | 3543 | `(i32) -> (i32 i32)` |
| `yoXG` | func | 3652 | `(i32 i32 i32) -> ()` |
| `WFQV` | func | 3584 | `(i32 i32 i32 i32) -> ()` |
| `vWKM` | func | 658 | `(i32 i32) -> (i32)` |
| `LVaE` | func | 1822 | `(i32 i32) -> (i32)` |
| `bgGf` | func | 3672 | `(i32) -> ()` |
| `ejys` | func | 1481 | `(i32) -> ()` |
| `V23U` | func | 2429 | `(i32 i32 f64) -> ()` |
| `uLuj` | func | 3557 | `() -> (i32 i32)` |
| `J8a5` | func | 2877 | `(i32) -> (i32)` |
| `lCLd` | func | 1888 | `(i32 i32 i32 i32) -> (i32)` |
| `MKTN` | func | 2928 | `(i32) -> (i32)` |
| `YorS` | func | 3539 | `(i32) -> (i32 i32)` |
| `oxhj` | func | 1467 | `(i32) -> (i32)` |
| `bwkx` | func | 799 | `(i32 i32) -> (i32)` |
| `dfmn` | func | 3537 | `(i32) -> (i32 i32)` |
| `JkhH` | func | 2731 | `(i32 i32) -> (i32)` |
| `aH4U` | func | 850 | `(i32 i32 i32) -> (i32)` |
| `LWyT` | func | 1486 | `(i32 i32) -> (i32)` |
| `Zl08` | func | 2830 | `(i32 i32) -> ()` |
| `sx4d` | func | 1264 | `(i32 i32) -> ()` |
| `iZtR` | func | 2917 | `(i32) -> (i32)` |
| `WiSu` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `y3xg` | func | 2201 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `IClH` | func | 2912 | `(i32 i32) -> ()` |
| `XJDM` | func | 3540 | `(i32) -> (i32 i32)` |
| `zmnC` | func | 3529 | `(i32 i32) -> (i32 i32)` |
| `sudF` | func | 3015 | `(i32) -> ()` |
| `n0eI` | func | 3670 | `(i32) -> ()` |
| `YfYL` | func | 2611 | `(i32 f64) -> (i32)` |
| `R3Ug` | func | 1683 | `(i32 i32 i32 i32) -> ()` |
| `DZFV` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T3k9` | func | 1000 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ts5D` | func | 2978 | `(i32 i32) -> ()` |
| `y2Uh` | func | 2118 | `() -> (i32)` |
| `GMbQ` | func | 1838 | `(i32 f64 f64 f64) -> (i32)` |
| `Kdik` | func | 2044 | `(i32 i32) -> (i32)` |
| `tN2J` | func | 2510 | `(i32 i32) -> ()` |
| `cH4Y` | func | 3556 | `() -> (i32 i32)` |
| `rFCB` | func | 2619 | `(i32) -> (i32)` |
| `G9J7` | func | 761 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WxCm` | func | 1494 | `(i32 i32 i32 i32) -> ()` |
| `Nq56` | func | 1606 | `(i32 i32) -> (i32)` |
| `CTgM` | func | 999 | `(i32 i32) -> (i32)` |
| `pR7Z` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `aEyI` | func | 2401 | `(i32 i32) -> (i32)` |
| `EIsN` | func | 1609 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lC2A` | func | 449 | `(i32 f64 i32) -> (i32)` |
| `D2NC` | func | 2941 | `(i32 i32) -> ()` |
| `QuYO` | func | 3538 | `(i32) -> (i32 i32)` |
| `TADa` | func | 3245 | `(i32) -> (i32)` |
| `YWYk` | func | 3497 | `(i32) -> (i32)` |
| `pmkk` | func | 2400 | `(i32 i32) -> ()` |
| `bYhm` | func | 1733 | `(i32 i32) -> (i32)` |
| `bn6N` | func | 2899 | `(i32) -> (i32)` |
| `k4MG` | func | 787 | `(f64) -> (f64)` |
| `qLp8` | func | 1513 | `(i32 i32) -> (i32)` |
| `FZcT` | func | 1757 | `(i32 i32 i32) -> (i32)` |
| `faCO` | func | 2289 | `(i32 i32 i32 i32) -> ()` |
| `XESY` | func | 3541 | `(i32) -> (i32 i32)` |
| `KoSV` | func | 1844 | `(i32) -> ()` |
| `WOPo` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `VQqS` | func | 3732 | `() -> (i32)` |
| `eW9A` | func | 3283 | `(i32 f32 f32) -> ()` |
| `mMcC` | func | 1746 | `(i32 i32) -> (i32)` |
| `J8jm` | func | 2939 | `(i32) -> (i32)` |
| `Vtz5` | func | 1700 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dms3` | func | 2729 | `(i32 i32) -> (i32)` |
| `UdA0` | func | 952 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qLe2` | func | 1714 | `(i32 i32) -> (i32)` |
| `eJdH` | func | 3595 | `(i32 i32) -> ()` |
| `sS8s` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `SNtA` | func | 3661 | `(i32) -> ()` |
| `I3wG` | func | 2769 | `(i32 i32) -> (i32)` |
| `RQy3` | func | 2829 | `(i32 i32) -> ()` |
| `ejZo` | func | 2266 | `(i32) -> (i32)` |
| `Tz8z` | func | 826 | `(i32 i32 i32 i32) -> (i32)` |
| `uZMN` | func | 3558 | `() -> (i32 i32)` |
| `yXDU` | func | 2145 | `(i32 i32 i32 i32) -> (i32)` |
| `yccm` | func | 2876 | `(i32 i32) -> ()` |
| `MNiT` | func | 2725 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `i2k2` | func | 3555 | `() -> (i32 i32)` |
| `YNzg` | func | 2525 | `(i32 i32) -> (i32)` |
| `yWHg` | func | 2649 | `(i32 i32 i32 i32 i32) -> ()` |
| `HwKH` | func | 2916 | `(i32) -> (i32)` |
| `zL8w` | func | 3487 | `(i32 i32 i32 i32) -> (i32)` |
| `V7KC` | func | 2126 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `aSGE` | func | 3253 | `(i32) -> (i32)` |
| `y1KV` | func | 2653 | `(i32 i32) -> ()` |
| `VTTN` | func | 2900 | `(i32) -> (i32)` |
| `f0wI` | func | 2815 | `(i32) -> (i32)` |
| `gVfl` | func | 2918 | `(i32 i32) -> ()` |
| `MBpf` | func | 2652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ImNR` | func | 2914 | `(i32 i32 i32) -> (i32)` |
| `HIpN` | func | 3267 | `(i32) -> (i32)` |
| `TRDq` | func | 3495 | `(i32 i32) -> ()` |
| `zONE` | func | 1459 | `(i32) -> (i32)` |
| `fZBi` | func | 2896 | `(i32) -> (i32)` |
| `s9Sk` | func | 2898 | `(i32) -> (i32)` |
| `frm8` | func | 2028 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nHJN` | func | 1834 | `(i32 i32) -> ()` |
| `OOEO` | func | 3730 | `() -> (i32)` |
| `yjCT` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pFrj` | func | 2929 | `(i32 i32) -> (i32)` |
| `nk4U` | func | 2180 | `(i32 i32) -> ()` |
| `uxkp` | func | 637 | `(i32 i32 i32) -> (i32)` |
| `HGiE` | func | 1528 | `(i32 i32 i32) -> (i32)` |
| `BBi6` | func | 3662 | `() -> ()` |
| `jwwK` | func | 2940 | `(i32) -> (i32)` |
| `i7HJ` | func | 3458 | `() -> ()` |
| `g4lH` | func | 2330 | `(i32 i32) -> ()` |
| `lhZs` | func | 3038 | `(i32 i32) -> ()` |
| `MCAg` | func | 3719 | `(i32) -> ()` |
| `rTSd` | func | 1440 | `(i32) -> (i32)` |
| `HIJ8` | func | 2107 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oTCP` | func | 3542 | `(i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 856 · max 856
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3391952, `i32` = i32.const 3392796

## Functions

- 3,446 bodies · 4,791,885 code bytes · avg 1.4 KB
- instruction scan: 3,446 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 134 |
| <= 128 bytes | 290 |
| <= 256 bytes | 447 |
| <= 512 bytes | 818 |
| <= 1024 bytes | 692 |
| <= 2048 bytes | 490 |
| <= 4096 bytes | 212 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 201,027 | 90,995 | local.get×26767, i32.const×9970, i32.load×5735, local.set×4983, local.tee×4716 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 140 | 82,804 | 37,562 | local.get×10861, i32.const×4608, local.set×2083, i32.add×1839, local.tee×1769 |
| 3 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 4 | `(i32 i32) -> ()` | 95 | 30,245 | 14,604 | local.get×4278, i32.const×1634, local.set×906, i32.load×855, local.tee×817 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 78 | 28,697 | 13,533 | local.get×3834, i32.const×1557, i32.load×1019, local.set×680, br_if×596 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,396 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32 i32 i32) -> ()` | 52 | 21,709 | 9,721 | local.get×2716, i32.const×1189, i32.load×583, local.tee×440, i32.add×440 |
| 12 | `(i32 i32 i32 i32) -> ()` | 96 | 20,896 | 9,097 | local.get×2565, i32.const×1495, local.set×506, i64.store×407, end×389 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 44,531 | 20,223 | local.get×5609, i32.const×2270, br_if×1122, local.set×1085, i32.load×1009 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 104 | 20,471 | 7,612 | local.get×2602, i32.const×968, i64.store×816, i64.const×637, i32.store×520 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 249 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 838 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1882 | `(i32 i32) -> (i32)` | 180 | 66,064 | 23,452 | local.get×8057, i32.const×2838, i64.store×2622, i64.load×1551, i64.const×1284 |
| 2359 | `(i32 i32) -> ()` | 108 | 43,008 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2846 | `(i32 i32) -> ()` | 403 | 150,644 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3389 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3390 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3412 | `(i32 i32) -> ()` | 157 | 35,405 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 638,436 |
| `i32.const` | 269,877 |
| `local.tee` | 115,538 |
| `local.set` | 112,067 |
| `i32.load` | 109,107 |
| `i32.add` | 103,133 |
| `end` | 93,709 |
| `br_if` | 77,556 |
| `i32.store` | 54,774 |
| `block` | 44,112 |
| `i64.store` | 39,321 |
| `i64.const` | 37,868 |
| `if` | 35,743 |
| `call` | 35,274 |
| `i64.load` | 29,130 |
| `i32.sub` | 28,219 |
| `br` | 27,332 |
| `i32.eqz` | 23,890 |
| `i32.and` | 20,512 |
| `select` | 19,870 |
| `i32.load8_u` | 19,819 |
| `i32.ne` | 19,183 |
| `i32.shl` | 18,903 |
| `i32.eq` | 16,979 |
| `i32.store8` | 15,393 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,446/3,446 (degraded: 0)
