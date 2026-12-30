# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `49qi7v.a32b8f7a` · analyzed 2026-12-30T13:01:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.faf25a5eb35db189c557.wasm
> 6,450,142 bytes (6.2 MB) · sha256 `48dcee633dd5c948…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,449,215 → 6,450,142 bytes (+927)
- data bytes 1,500,717 → 1,501,644
- name-section module id `62969e18aefc4446.13490` → `b7a2e4fd4fe8cd49.13490` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,481 / 403 |
| Exports / imports | 188 / 404 |
| Code bytes (function bodies) | 4,893,054 (4.7 MB) |
| Total local variables | 37,143 |
| Instructions (scanable bodies) | 2,286,131 |
| Data segments / bytes | 4,391 / 1,501,644 |
| Element segments / entries | 1 / 927 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `b7a2e4fd4fe8cd49.13490` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,656 | 191 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,546 | 3481 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,505 | 188 |
| 9 | element | 1,861 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,899,437 | 3481 |
| 11 | data | 1,537,179 | 4391 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `RLNZ.ulZs` | memory | `[128..14648]` |
| 0 | `RLNZ.d8jB` | func | `(i32) -> (i32)` |
| 1 | `RLNZ.ou3b` | func | `(i32) -> (f64)` |
| 2 | `RLNZ.dgtJ` | func | `(i32 i32) -> (i32)` |
| 3 | `RLNZ.YfID` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `RLNZ.hnui` | func | `(i32) -> ()` |
| 5 | `RLNZ.uLv3` | func | `(i32) -> (i32)` |
| 6 | `RLNZ.Phoe` | func | `(i32 i32 i32) -> ()` |
| 7 | `RLNZ.NGl8` | func | `(i32) -> (i32)` |
| 8 | `RLNZ.oVpY` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `RLNZ.rLik` | func | `(i32) -> (i32)` |
| 10 | `RLNZ.ky2y` | func | `(i32 i32) -> ()` |
| 11 | `RLNZ.MuWd` | func | `(i32 i32) -> ()` |
| 12 | `RLNZ.SgOr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `RLNZ.jAFb` | func | `(i32 i32) -> (i32)` |
| 14 | `RLNZ.kdK9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `RLNZ.TfGb` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `RLNZ.QKfP` | func | `(i32) -> (i32)` |
| 17 | `RLNZ.YYNq` | func | `(i32 i32) -> (i32)` |
| 18 | `RLNZ.Mk6K` | func | `(i32 i32) -> (i32)` |
| 19 | `RLNZ.IVmN` | func | `(i32 i32) -> ()` |
| 20 | `RLNZ.bTAc` | func | `(i32) -> (i32)` |
| 21 | `RLNZ.ujq3` | func | `(i32) -> (i32)` |
| 22 | `RLNZ.UFI3` | func | `(i32) -> (i32)` |
| 23 | `RLNZ.nfU2` | func | `(i32 i32 i32) -> ()` |
| 24 | `RLNZ.ovNS` | func | `(i32) -> (i32)` |
| 25 | `RLNZ.vajr` | func | `(i32 i32) -> (i32)` |
| 26 | `RLNZ.cSkY` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `RLNZ.A7YC` | func | `(i32 i32) -> (i32)` |
| 28 | `RLNZ.mHHG` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `RLNZ.Er2M` | func | `(i32) -> (i32)` |
| 30 | `RLNZ.CAm0` | func | `(i32) -> (i32)` |
| 31 | `RLNZ.R9Vc` | func | `(i32) -> (i32)` |
| 32 | `RLNZ.T0xt` | func | `(i32) -> (i32)` |
| 33 | `RLNZ.tCkx` | func | `(i32) -> (i32)` |
| 34 | `RLNZ.svOa` | func | `(i32) -> (i32)` |
| 35 | `RLNZ.TXkD` | func | `() -> (i32)` |
| 36 | `RLNZ.UQRA` | func | `(i32 i32 i32) -> ()` |
| 37 | `RLNZ.IH6s` | func | `(i32 i32) -> (i32)` |
| 38 | `RLNZ.PP4X` | func | `(i32) -> (i32)` |
| 39 | `RLNZ.xc99` | func | `(i32) -> (i32)` |
| 40 | `RLNZ.Jgyx` | func | `(i32) -> ()` |
| 41 | `RLNZ.Rmv6` | func | `(i32) -> (i32)` |
| 42 | `RLNZ.i3bB` | func | `(i32) -> (i32)` |
| 43 | `RLNZ.izcF` | func | `(i32) -> ()` |
| 44 | `RLNZ.IuDr` | func | `(i32) -> ()` |
| 45 | `RLNZ.xAVT` | func | `(i32 i32) -> ()` |
| 46 | `RLNZ.nGuV` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `RLNZ.CNMf` | func | `(i32) -> ()` |
| 48 | `RLNZ.XeOG` | func | `(i32) -> ()` |
| 49 | `RLNZ.zdgz` | func | `() -> (i32)` |
| 50 | `RLNZ.njOr` | func | `(i32 i32) -> (i32)` |
| 51 | `RLNZ.EAF7` | func | `(i32 i32) -> (i32)` |
| 52 | `RLNZ.zsUe` | func | `(i32) -> (i32)` |
| 53 | `RLNZ.v71p` | func | `(i32) -> (i32)` |
| 54 | `RLNZ.MIht` | func | `(i32) -> (i32)` |
| 55 | `RLNZ.ScBL` | func | `(i32 i32) -> ()` |
| 56 | `RLNZ.mlTL` | func | `(i32) -> (i32)` |
| 57 | `RLNZ.FMGG` | func | `(i32) -> ()` |
| 58 | `RLNZ.cxxC` | func | `(i32 i32) -> (i32)` |
| 59 | `RLNZ.sNe5` | func | `(i32) -> (i32)` |
| 60 | `RLNZ.uvrx` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `RLNZ.twpP` | func | `(i32) -> (i32)` |
| 62 | `RLNZ.vze8` | func | `(i32 i32) -> ()` |
| 63 | `RLNZ.uYtk` | func | `(i32 i32) -> (i32)` |
| 64 | `RLNZ.DooN` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `RLNZ.oG27` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `RLNZ.Siq0` | func | `(i32) -> (i32)` |
| 67 | `RLNZ.ZuPb` | func | `(i32 i32) -> (i32)` |
| 68 | `RLNZ.YR3f` | func | `(i32 i32 i32) -> ()` |
| 69 | `RLNZ.aIpD` | func | `(i32 i32) -> ()` |
| 70 | `RLNZ.tQvZ` | func | `(i32) -> (i32)` |
| 71 | `RLNZ.CGEd` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `RLNZ.tXG5` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `RLNZ.FaVj` | func | `(i32) -> ()` |
| 74 | `RLNZ.n3rq` | func | `(i32 i32 i32) -> ()` |
| 75 | `RLNZ.cIY6` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `RLNZ.kv25` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `RLNZ.FWyx` | func | `(i32 i32 f64) -> ()` |
| 78 | `RLNZ.S2CR` | func | `(i32) -> (i32)` |
| 79 | `RLNZ.kQeT` | func | `(i32 i32) -> ()` |
| 80 | `RLNZ.U8PP` | func | `(i32 i32 i32) -> ()` |
| 81 | `RLNZ.DGLA` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `RLNZ.ORHJ` | func | `(i32 i32) -> ()` |
| 83 | `RLNZ.yVse` | func | `(i32 i32 i32) -> ()` |
| 84 | `RLNZ.eYGz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `RLNZ.F4NM` | func | `(i32) -> ()` |
| 86 | `RLNZ.yyMf` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `RLNZ.yOwy` | func | `(i32 i32 i32) -> ()` |
| 88 | `RLNZ.Cfl4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `RLNZ.l0uE` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `RLNZ.sqD5` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `RLNZ.DpB2` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `RLNZ.WJyK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `RLNZ.hTSw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `RLNZ.WslB` | func | `(i32 i32 i32) -> ()` |
| 95 | `RLNZ.ZA6e` | func | `(i32) -> ()` |
| 96 | `RLNZ.JWad` | func | `(i32) -> (i32)` |
| 97 | `RLNZ.Knrn` | func | `(i32 i32) -> (i32)` |
| 98 | `RLNZ.FJWm` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `RLNZ.uUSO` | func | `(i32 i32 i32) -> ()` |
| 100 | `RLNZ.wiAP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `RLNZ.Groy` | func | `() -> (f64)` |
| 102 | `RLNZ.ReU5` | func | `() -> (f64)` |
| 103 | `RLNZ.J6PF` | func | `(i32 i32) -> ()` |
| 104 | `RLNZ.OeFV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `RLNZ.ZACr` | func | `(i32) -> (i32)` |
| 106 | `RLNZ.H0L0` | func | `(i32) -> (i32)` |
| 107 | `RLNZ.gezU` | func | `(i32) -> (i32)` |
| 108 | `RLNZ.Er4H` | func | `() -> (i32)` |
| 109 | `RLNZ.JXnt` | func | `() -> (i32)` |
| 110 | `RLNZ.P3e4` | func | `() -> (i32)` |
| 111 | `RLNZ.FvOg` | func | `() -> (i32)` |
| 112 | `RLNZ.VBQS` | func | `(i32 i32) -> (i32)` |
| 113 | `RLNZ.iYno` | func | `(i32) -> ()` |
| 114 | `RLNZ.GyVM` | func | `(i32 i32) -> (i32)` |
| 115 | `RLNZ.K4zn` | func | `(i32) -> (i32)` |
| 116 | `RLNZ.xc0l` | func | `() -> (f64)` |
| 117 | `RLNZ.bULj` | func | `(i32 i32) -> (i32)` |
| 118 | `RLNZ.PaDW` | func | `(i32) -> (i32)` |
| 119 | `RLNZ.TDxt` | func | `(i32 i32) -> ()` |
| 120 | `RLNZ.Whka` | func | `(i32 i32) -> ()` |
| 121 | `RLNZ.SdOE` | func | `(i32 i32) -> ()` |
| 122 | `RLNZ.h63I` | func | `(i32 f32) -> ()` |
| 123 | `RLNZ.WPdg` | func | `(i32 f32) -> ()` |
| 124 | `RLNZ.Kddk` | func | `(i32 i32) -> ()` |
| 125 | `RLNZ.LgpC` | func | `(i32 i32) -> ()` |
| 126 | `RLNZ.fx4f` | func | `(i32 i32) -> ()` |
| 127 | `RLNZ.JYmu` | func | `(i32 i32) -> ()` |
| 128 | `RLNZ.QB5z` | func | `(i32 i32 i32) -> ()` |
| 129 | `RLNZ.siMc` | func | `(i32 i32) -> (i32)` |
| 130 | `RLNZ.W3vJ` | func | `(i32 i32) -> (i32)` |
| 131 | `RLNZ.V4CA` | func | `(i32 i32) -> ()` |
| 132 | `RLNZ.BqDJ` | func | `(i32 i32) -> ()` |
| 133 | `RLNZ.VNoj` | func | `(i32 i32) -> ()` |
| 134 | `RLNZ.JxjF` | func | `(i32 i32) -> ()` |
| 135 | `RLNZ.y58V` | func | `(i32 f64) -> ()` |
| 136 | `RLNZ.X0ii` | func | `(i32 f64) -> ()` |
| 137 | `RLNZ.NIQV` | func | `(i32 i32) -> ()` |
| 138 | `RLNZ.ZQjI` | func | `(i32 i32 i32) -> ()` |
| 139 | `RLNZ.O2gQ` | func | `(i32 i32) -> ()` |
| 140 | `RLNZ.zyGF` | func | `(i32 i32) -> (i32)` |
| 141 | `RLNZ.hwDG` | func | `(i32 i32 i32) -> ()` |
| 142 | `RLNZ.cHbd` | func | `(i32 i32 i32) -> ()` |
| 143 | `RLNZ.f5Cl` | func | `(i32 i32) -> (i32)` |
| 144 | `RLNZ.xKRJ` | func | `(i32 i32) -> (i32)` |
| 145 | `RLNZ.Zr3W` | func | `(i32 i32 i32) -> ()` |
| 146 | `RLNZ.cJhz` | func | `(i32 i32 i32) -> ()` |
| 147 | `RLNZ.Axyp` | func | `(i32 i32) -> (i32)` |
| 148 | `RLNZ.rFj3` | func | `(i32 i32) -> (i32)` |
| 149 | `RLNZ.HOMN` | func | `(i32) -> (i32)` |
| 150 | `RLNZ.gXdF` | func | `(i32) -> (i32)` |
| 151 | `RLNZ.q0rL` | func | `(i32 i32) -> ()` |
| 152 | `RLNZ.MhsW` | func | `(i32 i32) -> ()` |
| 153 | `RLNZ.CHQT` | func | `(i32 i32) -> ()` |
| 154 | `RLNZ.sS0b` | func | `(i32 i32) -> ()` |
| 155 | `RLNZ.NeE2` | func | `(i32 i32) -> ()` |
| 156 | `RLNZ.UVnu` | func | `(i32 i32) -> ()` |
| 157 | `RLNZ.Kw5G` | func | `(i32 i32) -> ()` |
| 158 | `RLNZ.qELk` | func | `(i32 f64) -> ()` |
| 159 | `RLNZ.Bhpu` | func | `(i32 i32) -> ()` |
| 160 | `RLNZ.t0NG` | func | `(i32 i32) -> ()` |
| 161 | `RLNZ.azPs` | func | `(i32 i32) -> ()` |
| 162 | `RLNZ.euE3` | func | `(i32 i32) -> ()` |
| 163 | `RLNZ.pOnG` | func | `(i32 i32) -> ()` |
| 164 | `RLNZ.cGoq` | func | `(i32 i32) -> ()` |
| 165 | `RLNZ.pZpA` | func | `(i32 i32) -> ()` |
| 166 | `RLNZ.q1am` | func | `(i32 i32) -> ()` |
| 167 | `RLNZ.nOEu` | func | `(i32 i32) -> ()` |
| 168 | `RLNZ.EehT` | func | `(i32 i32 i32) -> ()` |
| 169 | `RLNZ.rDCw` | func | `(i32 i32 i32) -> ()` |
| 170 | `RLNZ.w5vE` | func | `(i32 i32) -> (i32)` |
| 171 | `RLNZ.OrbP` | func | `(i32 i32) -> ()` |
| 172 | `RLNZ.RisS` | func | `(i32 i32) -> ()` |
| 173 | `RLNZ.BfX0` | func | `(i32 f64) -> ()` |
| 174 | `RLNZ.zhKh` | func | `(i32 i32) -> ()` |
| 175 | `RLNZ.x4R1` | func | `(i32 i32) -> ()` |
| 176 | `RLNZ.xnqB` | func | `(i32 i32) -> ()` |
| 177 | `RLNZ.kwsI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `RLNZ.hRpP` | func | `(i32 i32) -> ()` |
| 179 | `RLNZ.U1gk` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `RLNZ.wbcT` | func | `(i32 f64) -> ()` |
| 181 | `RLNZ.s3Vi` | func | `(i32 f64) -> ()` |
| 182 | `RLNZ.Mnyp` | func | `(i32 f64) -> ()` |
| 183 | `RLNZ.OM9x` | func | `(i32 f64) -> ()` |
| 184 | `RLNZ.E5GA` | func | `(i32 i32) -> ()` |
| 185 | `RLNZ.ONHy` | func | `(i32 i32) -> ()` |
| 186 | `RLNZ.tsDk` | func | `(i32 i32) -> ()` |
| 187 | `RLNZ.HmJb` | func | `(i32 i32) -> ()` |
| 188 | `RLNZ.PQZ6` | func | `(i32 i32) -> ()` |
| 189 | `RLNZ.nLYC` | func | `(i32 i32 i32) -> ()` |
| 190 | `RLNZ.s40C` | func | `(i32 i32) -> ()` |
| 191 | `RLNZ.GLTr` | func | `(i32 f32) -> ()` |
| 192 | `RLNZ.aMRc` | func | `(i32 i32) -> ()` |
| 193 | `RLNZ.LgZY` | func | `(i32 i32) -> ()` |
| 194 | `RLNZ.OhXR` | func | `(i32 i32) -> ()` |
| 195 | `RLNZ.SCKd` | func | `(i32 i32) -> ()` |
| 196 | `RLNZ.cqp9` | func | `(i32 i32) -> ()` |
| 197 | `RLNZ.ytUV` | func | `(i32 i32) -> ()` |
| 198 | `RLNZ.kR2l` | func | `(i32 i32) -> ()` |
| 199 | `RLNZ.Kbap` | func | `(i32 i32) -> ()` |
| 200 | `RLNZ.HDBB` | func | `(i32 i32) -> ()` |
| 201 | `RLNZ.Vh7b` | func | `(i32 i32) -> ()` |
| 202 | `RLNZ.VbG9` | func | `(i32 i32) -> ()` |
| 203 | `RLNZ.PwBK` | func | `(i32 i32) -> ()` |
| 204 | `RLNZ.a7u2` | func | `(i32 i32) -> (i32)` |
| 205 | `RLNZ.vD9v` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `RLNZ.ekjn` | func | `(i32 i32) -> ()` |
| 207 | `RLNZ.I3ci` | func | `(i32 i32 i32) -> ()` |
| 208 | `RLNZ.P3Al` | func | `(i32 i32) -> (i32)` |
| 209 | `RLNZ.bctk` | func | `(i32) -> (i32)` |
| 210 | `RLNZ.i7WH` | func | `(i32 i32) -> ()` |
| 211 | `RLNZ.MKFu` | func | `(i32 i32) -> ()` |
| 212 | `RLNZ.AjXL` | func | `(i32 i32) -> ()` |
| 213 | `RLNZ.JIMS` | func | `(i32 i32) -> ()` |
| 214 | `RLNZ.Xlm2` | func | `(i32 i32) -> ()` |
| 215 | `RLNZ.spnB` | func | `(i32 i32) -> ()` |
| 216 | `RLNZ.qWmR` | func | `(i32 i32) -> ()` |
| 217 | `RLNZ.xTRM` | func | `(i32 i32) -> ()` |
| 218 | `RLNZ.c6xi` | func | `(i32) -> (i32)` |
| 219 | `RLNZ.QNk2` | func | `(i32 i32 i32) -> ()` |
| 220 | `RLNZ.GsYf` | func | `(i32 i32) -> ()` |
| 221 | `RLNZ.Lxos` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `RLNZ.KrDs` | func | `(i32 i32) -> ()` |
| 223 | `RLNZ.s1Zq` | func | `(i32) -> ()` |
| 224 | `RLNZ.JZId` | func | `(i32 i32) -> ()` |
| 225 | `RLNZ.QCZh` | func | `(i32) -> (i32)` |
| 226 | `RLNZ.x1ti` | func | `(i32 i32 i32) -> ()` |
| 227 | `RLNZ.o4rv` | func | `(i32 i32) -> ()` |
| 228 | `RLNZ.Vr77` | func | `(i32 i32) -> ()` |
| 229 | `RLNZ.nJzV` | func | `(i32 i32) -> ()` |
| 230 | `RLNZ.UNLU` | func | `(i32 i32) -> ()` |
| 231 | `RLNZ.altw` | func | `(i32 i32) -> (i32)` |
| 232 | `RLNZ.XS5y` | func | `(i32 i32) -> ()` |
| 233 | `RLNZ.WJKn` | func | `(i32 i32) -> ()` |
| 234 | `RLNZ.HUo4` | func | `(i32 i32) -> ()` |
| 235 | `RLNZ.qdx2` | func | `(i32 i32) -> ()` |
| 236 | `RLNZ.vM4R` | func | `(i32 i32) -> ()` |
| 237 | `RLNZ.VOQc` | func | `(i32 i32) -> ()` |
| 238 | `RLNZ.XPWD` | func | `(i32 i32) -> ()` |
| 239 | `RLNZ.DB7u` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `RLNZ.E85N` | func | `(i32) -> (i32)` |
| 241 | `RLNZ.cp2u` | func | `(i32) -> ()` |
| 242 | `RLNZ.eiCH` | func | `(i32 f64) -> ()` |
| 243 | `RLNZ.oVHc` | func | `(i32 i32) -> ()` |
| 244 | `RLNZ.j8dF` | func | `(i32 i32) -> ()` |
| 245 | `RLNZ.nQjK` | func | `(i32 i32 i32) -> ()` |
| 246 | `RLNZ.lT2V` | func | `(i32 i32) -> (i32)` |
| 247 | `RLNZ.wR1E` | func | `(i32 i32) -> ()` |
| 248 | `RLNZ.MPMo` | func | `(i32 i32) -> ()` |
| 249 | `RLNZ.lXaB` | func | `(i32 i32) -> ()` |
| 250 | `RLNZ.zbyq` | func | `(i32 i32 i32) -> ()` |
| 251 | `RLNZ.n8pi` | func | `(i32 i32) -> ()` |
| 252 | `RLNZ.jKUB` | func | `(i32 i32) -> ()` |
| 253 | `RLNZ.gFsu` | func | `(i32 i32) -> ()` |
| 254 | `RLNZ.tu9V` | func | `(i32 i32 i32) -> ()` |
| 255 | `RLNZ.PQqH` | func | `(i32 i32) -> ()` |
| 256 | `RLNZ.pqOq` | func | `(i32 i32) -> ()` |
| 257 | `RLNZ.fhqH` | func | `(i32 i32 i32) -> ()` |
| 258 | `RLNZ.sKhC` | func | `(i32 i32) -> (i32)` |
| 259 | `RLNZ.HGKh` | func | `(i32 i32) -> ()` |
| 260 | `RLNZ.tBDA` | func | `(i32 i32 i32) -> ()` |
| 261 | `RLNZ.C9u7` | func | `(i32 i32) -> ()` |
| 262 | `RLNZ.fhPL` | func | `(i32 f64) -> ()` |
| 263 | `RLNZ.iSsJ` | func | `(i32 i32) -> ()` |
| 264 | `RLNZ.dlrm` | func | `(i32 f64) -> ()` |
| 265 | `RLNZ.vhiB` | func | `(i32 i32 i32) -> ()` |
| 266 | `RLNZ.or2x` | func | `(i32 i32) -> ()` |
| 267 | `RLNZ.p8tO` | func | `(i32 i32 i32) -> ()` |
| 268 | `RLNZ.f4rx` | func | `(i32 i32) -> ()` |
| 269 | `RLNZ.eM8q` | func | `(i32 i32) -> ()` |
| 270 | `RLNZ.n2tx` | func | `(i32 i32) -> ()` |
| 271 | `RLNZ.FzgX` | func | `(i32 i32 i32) -> ()` |
| 272 | `RLNZ.W2KB` | func | `(i32 i32) -> ()` |
| 273 | `RLNZ.acyg` | func | `(i32 i32) -> ()` |
| 274 | `RLNZ.SNKC` | func | `(i32 i32) -> ()` |
| 275 | `RLNZ.rOsR` | func | `(i32 i32) -> ()` |
| 276 | `RLNZ.k2f2` | func | `(i32 f32) -> ()` |
| 277 | `RLNZ.Txb0` | func | `(i32 f32) -> ()` |
| 278 | `RLNZ.L7cy` | func | `(i32 i32) -> ()` |
| 279 | `RLNZ.jV3S` | func | `(i32 i32) -> ()` |
| 280 | `RLNZ.Vh0d` | func | `(i32 i32) -> ()` |
| 281 | `RLNZ.dBu8` | func | `(i32 i32) -> ()` |
| 282 | `RLNZ.ayk0` | func | `(i32 i32) -> ()` |
| 283 | `RLNZ.DBXo` | func | `(i32 i32) -> ()` |
| 284 | `RLNZ.zP5Q` | func | `(i32 i32) -> ()` |
| 285 | `RLNZ.PgfD` | func | `(i32 i32) -> ()` |
| 286 | `RLNZ.FAb4` | func | `(i32 i32) -> ()` |
| 287 | `RLNZ.UeOL` | func | `(i32 i32) -> ()` |
| 288 | `RLNZ.Pi1K` | func | `(i32 i32) -> ()` |
| 289 | `RLNZ.kdwQ` | func | `(i32 i32) -> ()` |
| 290 | `RLNZ.lanP` | func | `(i32 i32) -> ()` |
| 291 | `RLNZ.UZtK` | func | `(i32 i32) -> ()` |
| 292 | `RLNZ.FCiB` | func | `(i32 i32) -> ()` |
| 293 | `RLNZ.GcbB` | func | `(i32 i32) -> ()` |
| 294 | `RLNZ.Y2HE` | func | `(i32 i32) -> ()` |
| 295 | `RLNZ.ZHPx` | func | `(i32 i32) -> ()` |
| 296 | `RLNZ.Vzjk` | func | `(i32 i32 i32) -> ()` |
| 297 | `RLNZ.dKMG` | func | `(i32 i32 i32) -> ()` |
| 298 | `RLNZ.t4de` | func | `(i32 i32) -> ()` |
| 299 | `RLNZ.DNZh` | func | `(i32 i32) -> ()` |
| 300 | `RLNZ.EpGk` | func | `(i32 i32) -> ()` |
| 301 | `RLNZ.sRGO` | func | `(i32 i32) -> ()` |
| 302 | `RLNZ.d39P` | func | `(i32 i32) -> ()` |
| 303 | `RLNZ.YzaK` | func | `(i32 i32) -> ()` |
| 304 | `RLNZ.Qpj6` | func | `(i32 i32) -> ()` |
| 305 | `RLNZ.WoWR` | func | `(i32 i32) -> ()` |
| 306 | `RLNZ.ZEOK` | func | `(i32 i32) -> ()` |
| 307 | `RLNZ.r3A4` | func | `(i32 i32) -> ()` |
| 308 | `RLNZ.fVIP` | func | `(i32 i32) -> ()` |
| 309 | `RLNZ.PTwZ` | func | `(i32 i32) -> (i32)` |
| 310 | `RLNZ.enbE` | func | `(i32 i32) -> ()` |
| 311 | `RLNZ.VHNl` | func | `(i32 i32 i32) -> ()` |
| 312 | `RLNZ.zeDl` | func | `(i32 i32) -> ()` |
| 313 | `RLNZ.ahBd` | func | `(i32 i32) -> ()` |
| 314 | `RLNZ.myPa` | func | `(i32 i32) -> ()` |
| 315 | `RLNZ.IVyu` | func | `(i32 i32 i32) -> ()` |
| 316 | `RLNZ.tcnG` | func | `(i32 i32) -> (i32)` |
| 317 | `RLNZ.DL3q` | func | `(i32 i32 i32) -> ()` |
| 318 | `RLNZ.o4Dh` | func | `(i32 i32 i32) -> ()` |
| 319 | `RLNZ.Tvhr` | func | `(i32 i32) -> ()` |
| 320 | `RLNZ.t9J1` | func | `(i32 i32) -> ()` |
| 321 | `RLNZ.afGe` | func | `(i32 i32) -> ()` |
| 322 | `RLNZ.EAQZ` | func | `(i32 i32) -> ()` |
| 323 | `RLNZ.jqWc` | func | `(i32 i32) -> (i32)` |
| 324 | `RLNZ.Mqql` | func | `(i32) -> (i32)` |
| 325 | `RLNZ.XcOr` | func | `(i32) -> (i32)` |
| 326 | `RLNZ.KWjP` | func | `(i32) -> (i32)` |
| 327 | `RLNZ.PY6Z` | func | `(i32) -> (i32)` |
| 328 | `RLNZ.czvT` | func | `(i32) -> (i32)` |
| 329 | `RLNZ.C725` | func | `(i32) -> (i32)` |
| 330 | `RLNZ.mAz2` | func | `(i32) -> (i32)` |
| 331 | `RLNZ.gfnp` | func | `(i32) -> (i32)` |
| 332 | `RLNZ.LQHY` | func | `(i32) -> (i32)` |
| 333 | `RLNZ.gC6g` | func | `(i32) -> (i32)` |
| 334 | `RLNZ.HvJe` | func | `(i32) -> (i32)` |
| 335 | `RLNZ.VTO3` | func | `(i32) -> (i32)` |
| 336 | `RLNZ.Td1M` | func | `(i32) -> (i32)` |
| 337 | `RLNZ.xka5` | func | `(i32) -> (i32)` |
| 338 | `RLNZ.bwbC` | func | `(i32) -> (f64)` |
| 339 | `RLNZ.kcqM` | func | `(i32) -> (f64)` |
| 340 | `RLNZ.JALV` | func | `(i32) -> (i32)` |
| 341 | `RLNZ.wGkY` | func | `(i32) -> (f64)` |
| 342 | `RLNZ.h2hW` | func | `(i32) -> (i32)` |
| 343 | `RLNZ.RID0` | func | `(i32) -> (i32)` |
| 344 | `RLNZ.gn4O` | func | `(i32) -> (i32)` |
| 345 | `RLNZ.tQRC` | func | `(i32) -> (i32)` |
| 346 | `RLNZ.dWMB` | func | `(i32) -> (i32)` |
| 347 | `RLNZ.Moch` | func | `(i32) -> (i32)` |
| 348 | `RLNZ.jrtV` | func | `(i32) -> (i32)` |
| 349 | `RLNZ.sBD9` | func | `(i32) -> (i32)` |
| 350 | `RLNZ.KCU1` | func | `(i32) -> (i32)` |
| 351 | `RLNZ.te2C` | func | `(i32) -> (i32)` |
| 352 | `RLNZ.kvHZ` | func | `(i32) -> (i32)` |
| 353 | `RLNZ.TVqr` | func | `(i32) -> (i32)` |
| 354 | `RLNZ.UwGm` | func | `(i32) -> (i32)` |
| 355 | `RLNZ.PU8a` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `RLNZ.rMxY` | func | `() -> (i32)` |
| 357 | `RLNZ.cp41` | func | `(i32 i32) -> ()` |
| 358 | `RLNZ.KMVo` | func | `(i32 i32 i32) -> ()` |
| 359 | `RLNZ.k2gM` | func | `(i32 i32 i32) -> ()` |
| 360 | `RLNZ.AqlI` | func | `(i32 i32) -> (i32)` |
| 361 | `RLNZ.NOZN` | func | `(i32) -> (i32)` |
| 362 | `RLNZ.z9wh` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `RLNZ.Rxcg` | func | `(i32) -> ()` |
| 364 | `RLNZ.kLK5` | func | `(i32) -> (i32)` |
| 365 | `RLNZ.wHnP` | func | `(i32 i32) -> ()` |
| 366 | `RLNZ.GDBV` | func | `(i32) -> (i32)` |
| 367 | `RLNZ.pEDC` | func | `(i32) -> (i32)` |
| 368 | `RLNZ.sPrQ` | func | `(i32) -> (i32)` |
| 369 | `RLNZ.APL9` | func | `(i32) -> (i32)` |
| 370 | `RLNZ.TkV8` | func | `(i32 i32) -> ()` |
| 371 | `RLNZ.xDgn` | func | `(i32 i32) -> ()` |
| 372 | `RLNZ.rUwY` | func | `(i32 i32) -> ()` |
| 373 | `RLNZ.xZ4d` | func | `(i32 i32) -> ()` |
| 374 | `RLNZ.X9OD` | func | `(i32 i32) -> ()` |
| 375 | `RLNZ.fbLD` | func | `(i32 i32) -> ()` |
| 376 | `RLNZ.KfSH` | func | `(i32 i32) -> ()` |
| 377 | `RLNZ.Snma` | func | `(i32 i32 i32) -> ()` |
| 378 | `RLNZ.LIEG` | func | `(i32 i32) -> ()` |
| 379 | `RLNZ.Whsi` | func | `(i32 i32) -> (i32)` |
| 380 | `RLNZ.gmkK` | func | `(i32) -> (i32)` |
| 381 | `RLNZ.n2Zk` | func | `(i32) -> (i32)` |
| 382 | `RLNZ.WUfz` | func | `(i32 i32) -> ()` |
| 383 | `RLNZ.DXPa` | func | `(i32) -> (i32)` |
| 384 | `RLNZ.eJnY` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `RLNZ.vCTJ` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `RLNZ.lZsn` | func | `(i32 i32) -> ()` |
| 387 | `RLNZ.kCZC` | func | `(i32) -> (i32)` |
| 388 | `RLNZ.JeUM` | func | `(i32) -> (i32)` |
| 389 | `RLNZ.RzkK` | func | `(i32) -> (i32)` |
| 390 | `RLNZ.N4rR` | func | `(i32) -> (i32)` |
| 391 | `RLNZ.MBza` | func | `(i32) -> (i32)` |
| 392 | `RLNZ.I2jo` | func | `(i32) -> (i32)` |
| 393 | `RLNZ.cuQY` | func | `(i32 i32) -> ()` |
| 394 | `RLNZ.lNv9` | func | `(i32 i32) -> (i32)` |
| 395 | `RLNZ.pr8B` | func | `(i32 i32) -> (i32)` |
| 396 | `RLNZ.ieZ0` | func | `(i32 i32) -> (i32)` |
| 397 | `RLNZ.dn2Z` | func | `(i32 i32) -> (i32)` |
| 398 | `RLNZ.V0UG` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `arRn` | func | 1694 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tgqE` | func | 2955 | `(i32) -> (i32)` |
| `KuqF` | func | 3057 | `(i32) -> (i32)` |
| `Dm6p` | func | 1572 | `(i32) -> (i32)` |
| `d10I` | func | 3222 | `(i32 i32) -> ()` |
| `EXaf` | func | 3792 | `(i32) -> ()` |
| `bvD1` | func | 2784 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `Ce8O` | func | 3656 | `(i32) -> (i32 i32)` |
| `XWIQ` | func | 2788 | `(i32 i32) -> ()` |
| `N739` | func | 3640 | `(i32 i32) -> (i32 i32)` |
| `uz62` | func | 3240 | `(i32 i32 i32) -> (i32)` |
| `u2dg` | func | 2091 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `MLbS` | func | 3035 | `(i32) -> (i32)` |
| `GAXo` | func | 3014 | `(i32) -> (i32)` |
| `XQOk` | func | 2410 | `(i32) -> (i32)` |
| `iqiF` | func | 3028 | `(i32 i32) -> ()` |
| `bkAl` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `Ev7C` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `KttB` | func | 3865 | `() -> (i32)` |
| `oQiE` | func | 3087 | `(i32 i32) -> ()` |
| `n9YN` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Qp9h` | func | 3639 | `(i32 i32) -> (i32 i32)` |
| `NgCF` | func | 930 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WWHt` | func | 2298 | `(i32 i32) -> ()` |
| `VTfO` | func | 1942 | `(i32 i32) -> (i32)` |
| `ECpP` | func | 1586 | `(i32) -> ()` |
| `Z1yz` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `h0Fx` | func | 1545 | `(i32) -> (i32)` |
| `J1hM` | func | 3834 | `() -> (f64)` |
| `rndC` | func | 1790 | `(i32 i32 i32 i32) -> ()` |
| `SVi6` | func | 2934 | `(i32 i32 f64) -> ()` |
| `MDzf` | func | 3593 | `(i32 i32) -> (i32)` |
| `Db2l` | func | 1955 | `(i32 i32) -> ()` |
| `BoBC` | func | 1634 | `(i32 i32 i32) -> (i32)` |
| `egoH` | func | 3016 | `(i32) -> (i32)` |
| `zP9M` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `KIkS` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pPNZ` | func | 3029 | `(i32) -> ()` |
| `WZzJ` | func | 3145 | `() -> (i32)` |
| `amyh` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uwii` | func | 1989 | `(i32 i32 i32 i32 i32) -> ()` |
| `Qt9V` | func | 3653 | `(i32) -> (i32 i32)` |
| `X3wZ` | func | 1092 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YCai` | func | 3651 | `(i32) -> (i32 i32)` |
| `eE91` | func | 1590 | `(i32 i32) -> (i32)` |
| `mcSV` | func | 3698 | `(i32 i32 i32 i32) -> ()` |
| `Z41w` | func | 3600 | `(i32 i32 i32 i32) -> (i32)` |
| `kGv2` | func | 3654 | `(i32) -> (i32 i32)` |
| `du1M` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `GWNP` | func | 2613 | `(i32 i32) -> ()` |
| `vrO7` | func | 3353 | `(i32) -> (i32)` |
| `I7fv` | func | 2225 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `aBP8` | func | 3105 | `(i32) -> ()` |
| `n3HE` | func | 3056 | `(i32) -> (i32)` |
| `VAj8` | func | 3010 | `(i32) -> (f64)` |
| `KwJ6` | func | 1859 | `(i32 i32) -> (i32)` |
| `Hg5O` | func | 3427 | `(i32) -> (i32)` |
| `p5JI` | func | 3376 | `(i32) -> (i32)` |
| `PER2` | func | 3839 | `(i32) -> (i32)` |
| `NYpq` | func | 3866 | `(f64) -> (f64)` |
| `MBV3` | func | 2476 | `(i32 f64) -> (i32)` |
| `wBpu` | func | 2516 | `(i32 i32) -> (i32)` |
| `BP2D` | func | 2845 | `(i32 i32) -> (i32)` |
| `NKW5` | func | 2312 | `(i32 i32) -> (i32)` |
| `bhDI` | func | 1767 | `() -> (i32)` |
| `EVC6` | func | 3045 | `(i32) -> (i32)` |
| `ctBi` | func | 3448 | `(i32) -> (f64)` |
| `JkK5` | func | 943 | `(i32 i32 i32) -> (i32)` |
| `a7WT` | func | 3770 | `(i32 i32 i32) -> ()` |
| `TyPs` | func | 3570 | `() -> ()` |
| `Rb5f` | func | 3641 | `(i32 i32) -> (i32 i32)` |
| `QZeB` | func | 3781 | `(i32) -> ()` |
| `lHAW` | func | 3672 | `() -> (i32 i32)` |
| `haZz` | func | 3652 | `(i32) -> (i32 i32)` |
| `tfam` | func | 842 | `(i32 i32) -> (i32)` |
| `nbfo` | func | 2993 | `(i32 i32) -> ()` |
| `yY8b` | func | 2909 | `(i32) -> (f64)` |
| `FkDc` | global | 2 | `` |
| `HRcr` | func | 3144 | `(i32 i32) -> ()` |
| `Hx3K` | func | 1715 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `WrGr` | func | 2007 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WoVN` | func | 2933 | `(i32) -> (i32)` |
| `dNUP` | func | 2847 | `(i32 i32) -> (i32)` |
| `PGXB` | func | 3034 | `(i32 i32) -> ()` |
| `BXE0` | func | 2493 | `(i32 f64 f64 f64) -> (i32)` |
| `sf4S` | func | 2264 | `(i32 i32 i32 i32) -> (i32)` |
| `VfoO` | func | 1860 | `(i32 i32) -> (i32)` |
| `rSxn` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `Nig9` | func | 3650 | `(i32) -> (i32 i32)` |
| `EiNP` | func | 3736 | `() -> (i32)` |
| `Yv2x` | func | 2042 | `(i32) -> ()` |
| `dFt2` | func | 2994 | `(i32) -> (i32)` |
| `k8ot` | func | 883 | `(i32) -> (i32)` |
| `ntPF` | func | 1826 | `(i32 i32) -> (i32)` |
| `bSKc` | func | 3709 | `(i32 i32 i32) -> ()` |
| `VVc9` | func | 3018 | `(i32) -> (i32)` |
| `lGDF` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LlKA` | func | 3870 | `() -> (i32)` |
| `Z2D1` | func | 3783 | `() -> ()` |
| `gLy9` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fQ8k` | func | 1763 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `k0Yz` | func | 751 | `(i32 i32) -> (i32)` |
| `gzrw` | func | 2899 | `(i32 i32 i32 i32) -> (i32)` |
| `mdRP` | func | 1521 | `(i32 i32 i32) -> ()` |
| `KP4c` | func | 3638 | `(i32 i32) -> (i32 i32)` |
| `GHzd` | func | 3606 | `(i32 i32) -> ()` |
| `AYo1` | func | 3840 | `(i32) -> ()` |
| `k5db` | func | 3017 | `(i32) -> (i32)` |
| `zBML` | func | 3005 | `() -> (i32)` |
| `CrJN` | func | 3046 | `(i32 i32) -> (i32)` |
| `kjqg` | func | 3386 | `(i32) -> (i32)` |
| `D99a` | func | 3627 | `(i32 i32 i32) -> (i32 i32)` |
| `B8D1` | func | 925 | `(i32 i32 i32 i32) -> (i32)` |
| `YZBp` | func | 3637 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `WoKn` | func | 3032 | `(i32) -> (i32)` |
| `xRhb` | func | 3123 | `(i32) -> ()` |
| `CSrl` | func | 3856 | `() -> (i32)` |
| `XAjl` | func | 2321 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `bShz` | func | 2880 | `(i32 i32) -> (i32)` |
| `Z1Pp` | func | 3871 | `() -> (i32)` |
| `igeu` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SKni` | func | 1563 | `(i32) -> (i32)` |
| `bYE6` | func | 3360 | `(i32) -> (i32)` |
| `EHSN` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `g6Pn` | func | 1046 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `zZQP` | func | 2146 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dCRW` | func | 3795 | `(i32) -> ()` |
| `OQcI` | func | 3669 | `() -> (i32 i32)` |
| `gZZy` | func | 3011 | `(i32) -> (i32)` |
| `Sv0K` | func | 3033 | `(i32) -> (i32)` |
| `w365` | func | 3030 | `(i32 i32 i32) -> (i32)` |
| `iOgc` | func | 2540 | `(i32 i32 f64) -> ()` |
| `MSvQ` | func | 2411 | `(i32 i32 i32 i32) -> ()` |
| `N6Zo` | func | 3707 | `(i32 i32 i32) -> (i32)` |
| `WrpA` | func | 3670 | `() -> (i32 i32)` |
| `hNBh` | func | 2759 | `(i32 i32) -> ()` |
| `K2Vo` | func | 2515 | `(i32 i32) -> ()` |
| `wYIV` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `LDfE` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Ai8i` | func | 3655 | `(i32) -> (i32 i32)` |
| `Skwl` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `qpnJ` | func | 3058 | `(i32 i32) -> ()` |
| `fC5d` | func | 2589 | `(i32) -> (i32)` |
| `Wnls` | func | 2237 | `() -> (i32)` |
| `F4Sr` | func | 2245 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Idu4` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `c3bO` | func | 2718 | `(i32 f64) -> (i32)` |
| `ANpV` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `vGED` | func | 2387 | `(i32) -> (i32)` |
| `Fuum` | func | 3019 | `(i32) -> (i32)` |
| `oQgl` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `Wkj2` | func | 3013 | `(i32) -> (i32)` |
| `LtIN` | func | 1959 | `(i32 f64 f64 f64) -> (i32)` |
| `O4o3` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `qcVq` | func | 1846 | `(i32 i32) -> (i32)` |
| `TqPf` | func | 3047 | `(i32 i32) -> (i32)` |
| `yGTZ` | func | 3055 | `(i32) -> (i32)` |
| `XkNx` | func | 2328 | `(i32) -> ()` |
| `fZ85` | func | 2450 | `(i32 i32) -> ()` |
| `K3bu` | func | 1091 | `(i32 i32) -> (i32)` |
| `TzeY` | global | 1 | `` |
| `dyal` | func | 1712 | `(i32 i32) -> (i32)` |
| `IfKu` | func | 1863 | `(i32 f64) -> (f64)` |
| `Ow1F` | func | 1062 | `(i32 i32) -> (i32)` |
| `YOoZ` | func | 2665 | `(i32 i32) -> (i32)` |
| `IuIk` | func | 3015 | `(i32) -> (i32)` |
| `QwqA` | func | 1369 | `(i32 i32) -> ()` |
| `P9iX` | func | 1817 | `(i32 i32 i32 i32) -> (i32)` |
| `H7zO` | func | 2162 | `(i32 i32) -> (i32)` |
| `A3nf` | func | 1873 | `(i32 i32 i32) -> (i32)` |
| `BTIk` | func | 3671 | `() -> (i32 i32)` |
| `l29I` | func | 2135 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bjCR` | func | 2844 | `(i32 i32) -> (i32)` |
| `x5U3` | func | 2238 | `(i32 f64) -> (f64)` |
| `CLj0` | func | 2846 | `(i32 i32) -> (i32)` |
| `LEMQ` | func | 3657 | `(i32) -> (i32 i32)` |
| `TWNN` | func | 1620 | `(i32 i32) -> (i32)` |
| `KERl` | func | 3012 | `(i32) -> (i32)` |
| `tExY` | func | 1368 | `(i32 i32) -> (i32)` |
| `YUyg` | func | 3397 | `(i32) -> ()` |
| `MRyx` | func | 2291 | `(i32 i32 f64 f64 f64) -> ()` |
| `RqOI` | func | 894 | `(i32 i32) -> (i32)` |
| `XuQv` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LoHu` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `rxwT` | func | 2617 | `(i32 f64) -> (i32)` |
| `ptUv` | func | 2628 | `(i32 i32) -> (i32)` |
| `vsKW` | func | 3237 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 928 · max 928
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2737296, `i32` = i32.const 2738388

## Functions

- 3,481 bodies · 4,893,054 code bytes · avg 1.4 KB
- instruction scan: 3,481 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 132 |
| <= 128 bytes | 302 |
| <= 256 bytes | 441 |
| <= 512 bytes | 811 |
| <= 1024 bytes | 719 |
| <= 2048 bytes | 487 |
| <= 4096 bytes | 213 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,456 | 90,765 | local.get×26704, i32.const×9951, i32.load×5721, local.set×4980, local.tee×4702 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 107,023 | 47,734 | local.get×14435, i32.const×5741, local.set×2644, local.tee×2209, i32.load×2195 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,768 | 16,435 | local.get×4661, i32.const×2263, i32.load×1011, i32.add×768, local.set×743 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 77 | 30,271 | 14,577 | local.get×3892, i32.const×1978, local.set×754, br_if×671, i32.load×625 |
| 7 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,814 | 9,983 | local.get×3712, i32.const×1150, i64.store×1082, i32.store×706, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,052 | 20,746 | local.get×5822, i32.const×2424, local.set×1187, i32.load×1007, br_if×1001 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,918 | 10,096 | local.get×2996, i32.const×1328, i64.store×581, local.set×570, i32.load×460 |
| 227 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 256 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 843 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1909 | `(i32 i32) -> (i32)` | 180 | 64,299 | 22,822 | local.get×7897, i32.const×2721, i64.store×2610, i64.load×1550, i64.const×1280 |
| 2374 | `(i32 i32) -> ()` | 112 | 42,007 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2863 | `(i32 i32) -> ()` | 403 | 150,631 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3416 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3417 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3441 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b000053_packfs_mes
vs_mesh_0040b000053_packvs_mesh_0040b0b0073vs_mesh_0040d000053_l3vs_mesh_0040d000053_l7vs_mesh_0040d040073_l3vs_mesh_0040d040073_l7vs_mesh_0040d0b0053_l1vs_mesh_0040d0b0073_l1vs_mesh_0042b000053vs_mes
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
| `local.get` | 653,683 |
| `i32.const` | 275,664 |
| `local.tee` | 118,825 |
| `local.set` | 115,019 |
| `i32.load` | 110,016 |
| `i32.add` | 104,566 |
| `end` | 95,163 |
| `br_if` | 77,348 |
| `i32.store` | 55,461 |
| `block` | 44,510 |
| `i64.store` | 40,602 |
| `i64.const` | 38,341 |
| `call` | 36,664 |
| `if` | 36,582 |
| `i64.load` | 29,897 |
| `i32.sub` | 28,875 |
| `br` | 27,683 |
| `i32.eqz` | 23,485 |
| `select` | 21,140 |
| `i32.and` | 20,310 |
| `i32.load8_u` | 20,179 |
| `i32.ne` | 19,268 |
| `i32.shl` | 19,211 |
| `i32.eq` | 16,869 |
| `i32.store8` | 15,935 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,481/3,481 (degraded: 0)
