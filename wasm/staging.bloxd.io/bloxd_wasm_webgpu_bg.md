# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `1snwdh.321deb68` · analyzed 2026-12-31T04:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.8d701572bfcf0a2e953d.wasm
> 6,460,947 bytes (6.2 MB) · sha256 `6f5a16d000d186a1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `0f7406669aa0b324.13512` → `8b065f4187324a6f.13512` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,486 / 403 |
| Exports / imports | 189 / 404 |
| Code bytes (function bodies) | 4,901,417 (4.7 MB) |
| Total local variables | 37,167 |
| Instructions (scanable bodies) | 2,289,885 |
| Data segments / bytes | 4,393 / 1,504,041 |
| Element segments / entries | 1 / 928 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8b065f4187324a6f.13512` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,662 | 192 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,552 | 3486 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,863 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,907,806 | 3486 |
| 11 | data | 1,539,593 | 4393 |
| 0 | custom:name | 30 | — |

## Types

192 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `yRJT.yFbX` | memory | `[128..14648]` |
| 0 | `yRJT.gQkb` | func | `(i32) -> (i32)` |
| 1 | `yRJT.BJgE` | func | `(i32) -> (f64)` |
| 2 | `yRJT.gd8B` | func | `(i32 i32) -> (i32)` |
| 3 | `yRJT.xZwm` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `yRJT.Fooj` | func | `(i32) -> ()` |
| 5 | `yRJT.GI5f` | func | `(i32) -> (i32)` |
| 6 | `yRJT.OzHu` | func | `(i32 i32 i32) -> ()` |
| 7 | `yRJT.W3tX` | func | `(i32) -> (i32)` |
| 8 | `yRJT.hIMb` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `yRJT.GYnZ` | func | `(i32) -> (i32)` |
| 10 | `yRJT.qbUC` | func | `(i32 i32) -> ()` |
| 11 | `yRJT.x9eW` | func | `(i32 i32) -> ()` |
| 12 | `yRJT.G1Pc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `yRJT.eYvd` | func | `(i32 i32) -> (i32)` |
| 14 | `yRJT.t3er` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `yRJT.NNSR` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `yRJT.uxsf` | func | `(i32) -> (i32)` |
| 17 | `yRJT.ETss` | func | `(i32 i32) -> (i32)` |
| 18 | `yRJT.iSqG` | func | `(i32 i32) -> (i32)` |
| 19 | `yRJT.F4mc` | func | `(i32 i32) -> ()` |
| 20 | `yRJT.JE5A` | func | `(i32) -> (i32)` |
| 21 | `yRJT.GOzQ` | func | `(i32) -> (i32)` |
| 22 | `yRJT.Soy1` | func | `(i32) -> (i32)` |
| 23 | `yRJT.ViYP` | func | `(i32 i32 i32) -> ()` |
| 24 | `yRJT.yJZT` | func | `(i32) -> (i32)` |
| 25 | `yRJT.szol` | func | `(i32 i32) -> (i32)` |
| 26 | `yRJT.kMZL` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `yRJT.K43n` | func | `(i32 i32) -> (i32)` |
| 28 | `yRJT.oAsC` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `yRJT.bm4W` | func | `(i32) -> (i32)` |
| 30 | `yRJT.qx2d` | func | `(i32) -> (i32)` |
| 31 | `yRJT.sIvO` | func | `(i32) -> (i32)` |
| 32 | `yRJT.VbSm` | func | `(i32) -> (i32)` |
| 33 | `yRJT.NvEN` | func | `(i32) -> (i32)` |
| 34 | `yRJT.WGYd` | func | `(i32) -> (i32)` |
| 35 | `yRJT.khD0` | func | `() -> (i32)` |
| 36 | `yRJT.HZuK` | func | `(i32 i32 i32) -> ()` |
| 37 | `yRJT.ViCv` | func | `(i32 i32) -> (i32)` |
| 38 | `yRJT.x5R7` | func | `(i32) -> (i32)` |
| 39 | `yRJT.O6j4` | func | `(i32) -> (i32)` |
| 40 | `yRJT.EXkU` | func | `(i32) -> ()` |
| 41 | `yRJT.kBFg` | func | `(i32) -> (i32)` |
| 42 | `yRJT.hoyl` | func | `(i32) -> (i32)` |
| 43 | `yRJT.VjwN` | func | `(i32) -> ()` |
| 44 | `yRJT.ZcQO` | func | `(i32) -> ()` |
| 45 | `yRJT.zQRZ` | func | `(i32 i32) -> ()` |
| 46 | `yRJT.XwJO` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `yRJT.YOjo` | func | `(i32) -> ()` |
| 48 | `yRJT.jkli` | func | `(i32) -> ()` |
| 49 | `yRJT.yVRH` | func | `() -> (i32)` |
| 50 | `yRJT.PLni` | func | `(i32 i32) -> (i32)` |
| 51 | `yRJT.Vx2Z` | func | `(i32 i32) -> (i32)` |
| 52 | `yRJT.eq1m` | func | `(i32) -> (i32)` |
| 53 | `yRJT.Clg1` | func | `(i32) -> (i32)` |
| 54 | `yRJT.i2Cg` | func | `(i32) -> (i32)` |
| 55 | `yRJT.JDRh` | func | `(i32 i32) -> ()` |
| 56 | `yRJT.aNcO` | func | `(i32) -> (i32)` |
| 57 | `yRJT.zspv` | func | `(i32) -> ()` |
| 58 | `yRJT.pCJE` | func | `(i32 i32) -> (i32)` |
| 59 | `yRJT.zRiL` | func | `(i32) -> (i32)` |
| 60 | `yRJT.vIpE` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `yRJT.DGW6` | func | `(i32) -> (i32)` |
| 62 | `yRJT.Jgg7` | func | `(i32 i32) -> ()` |
| 63 | `yRJT.YIYr` | func | `(i32 i32) -> (i32)` |
| 64 | `yRJT.Zia7` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `yRJT.tw3Z` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `yRJT.SGjH` | func | `(i32) -> (i32)` |
| 67 | `yRJT.H3hJ` | func | `(i32 i32) -> (i32)` |
| 68 | `yRJT.XmVb` | func | `(i32 i32 i32) -> ()` |
| 69 | `yRJT.OaZb` | func | `(i32 i32) -> ()` |
| 70 | `yRJT.evcS` | func | `(i32) -> (i32)` |
| 71 | `yRJT.kShx` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `yRJT.LLMN` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `yRJT.j0NG` | func | `(i32) -> ()` |
| 74 | `yRJT.cWC2` | func | `(i32 i32 i32) -> ()` |
| 75 | `yRJT.BXzv` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `yRJT.yFe4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `yRJT.BNZK` | func | `(i32 i32 f64) -> ()` |
| 78 | `yRJT.I6oi` | func | `(i32) -> (i32)` |
| 79 | `yRJT.V91w` | func | `(i32 i32) -> ()` |
| 80 | `yRJT.TpZm` | func | `(i32 i32 i32) -> ()` |
| 81 | `yRJT.qC3r` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `yRJT.ThkR` | func | `(i32 i32) -> ()` |
| 83 | `yRJT.rPTe` | func | `(i32 i32 i32) -> ()` |
| 84 | `yRJT.TAFo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `yRJT.rQo1` | func | `(i32) -> ()` |
| 86 | `yRJT.smbB` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `yRJT.sNaI` | func | `(i32 i32 i32) -> ()` |
| 88 | `yRJT.M1c8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `yRJT.QzDs` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `yRJT.tAsu` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `yRJT.bqyg` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `yRJT.Cglf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `yRJT.xVOs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `yRJT.oppk` | func | `(i32 i32 i32) -> ()` |
| 95 | `yRJT.MpDl` | func | `(i32) -> ()` |
| 96 | `yRJT.v7rj` | func | `(i32) -> (i32)` |
| 97 | `yRJT.zgid` | func | `(i32 i32) -> (i32)` |
| 98 | `yRJT.k8qM` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `yRJT.unzg` | func | `(i32 i32 i32) -> ()` |
| 100 | `yRJT.HjPN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `yRJT.Iqyv` | func | `() -> (f64)` |
| 102 | `yRJT.oYum` | func | `() -> (f64)` |
| 103 | `yRJT.IrmS` | func | `(i32 i32) -> ()` |
| 104 | `yRJT.DE3G` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `yRJT.fG86` | func | `(i32) -> (i32)` |
| 106 | `yRJT.KfJr` | func | `(i32) -> (i32)` |
| 107 | `yRJT.p8SG` | func | `(i32) -> (i32)` |
| 108 | `yRJT.jsko` | func | `() -> (i32)` |
| 109 | `yRJT.Ui3G` | func | `() -> (i32)` |
| 110 | `yRJT.i0XK` | func | `() -> (i32)` |
| 111 | `yRJT.TAo6` | func | `() -> (i32)` |
| 112 | `yRJT.Kxqc` | func | `(i32 i32) -> (i32)` |
| 113 | `yRJT.NuyT` | func | `(i32) -> ()` |
| 114 | `yRJT.cxey` | func | `(i32 i32) -> (i32)` |
| 115 | `yRJT.lgXs` | func | `(i32) -> (i32)` |
| 116 | `yRJT.xGFl` | func | `() -> (f64)` |
| 117 | `yRJT.pnXr` | func | `(i32 i32) -> (i32)` |
| 118 | `yRJT.X7wZ` | func | `(i32) -> (i32)` |
| 119 | `yRJT.klnb` | func | `(i32 i32) -> ()` |
| 120 | `yRJT.jhVr` | func | `(i32 i32) -> ()` |
| 121 | `yRJT.REVm` | func | `(i32 i32) -> ()` |
| 122 | `yRJT.Ucbk` | func | `(i32 f32) -> ()` |
| 123 | `yRJT.vbv5` | func | `(i32 f32) -> ()` |
| 124 | `yRJT.KuEM` | func | `(i32 i32) -> ()` |
| 125 | `yRJT.ViTM` | func | `(i32 i32) -> ()` |
| 126 | `yRJT.XtmO` | func | `(i32 i32) -> ()` |
| 127 | `yRJT.jAEg` | func | `(i32 i32) -> ()` |
| 128 | `yRJT.NHCr` | func | `(i32 i32 i32) -> ()` |
| 129 | `yRJT.Djpn` | func | `(i32 i32) -> (i32)` |
| 130 | `yRJT.li7W` | func | `(i32 i32) -> (i32)` |
| 131 | `yRJT.rt1r` | func | `(i32 i32) -> ()` |
| 132 | `yRJT.aWo3` | func | `(i32 i32) -> ()` |
| 133 | `yRJT.iK4b` | func | `(i32 i32) -> ()` |
| 134 | `yRJT.dRgv` | func | `(i32 i32) -> ()` |
| 135 | `yRJT.bSN4` | func | `(i32 f64) -> ()` |
| 136 | `yRJT.MDMC` | func | `(i32 f64) -> ()` |
| 137 | `yRJT.PMRT` | func | `(i32 i32) -> ()` |
| 138 | `yRJT.vgpv` | func | `(i32 i32 i32) -> ()` |
| 139 | `yRJT.pyEv` | func | `(i32 i32) -> ()` |
| 140 | `yRJT.OExn` | func | `(i32 i32) -> (i32)` |
| 141 | `yRJT.i1BZ` | func | `(i32 i32 i32) -> ()` |
| 142 | `yRJT.yc0P` | func | `(i32 i32 i32) -> ()` |
| 143 | `yRJT.iStM` | func | `(i32 i32) -> (i32)` |
| 144 | `yRJT.whcK` | func | `(i32 i32) -> (i32)` |
| 145 | `yRJT.tmDO` | func | `(i32 i32 i32) -> ()` |
| 146 | `yRJT.so2u` | func | `(i32 i32 i32) -> ()` |
| 147 | `yRJT.NnSY` | func | `(i32 i32) -> (i32)` |
| 148 | `yRJT.rUTM` | func | `(i32 i32) -> (i32)` |
| 149 | `yRJT.UVs8` | func | `(i32) -> (i32)` |
| 150 | `yRJT.WNfC` | func | `(i32) -> (i32)` |
| 151 | `yRJT.xT5x` | func | `(i32 i32) -> ()` |
| 152 | `yRJT.ppXS` | func | `(i32 i32) -> ()` |
| 153 | `yRJT.xQAH` | func | `(i32 i32) -> ()` |
| 154 | `yRJT.DrLI` | func | `(i32 i32) -> ()` |
| 155 | `yRJT.DFLB` | func | `(i32 i32) -> ()` |
| 156 | `yRJT.Rjyz` | func | `(i32 i32) -> ()` |
| 157 | `yRJT.cF9d` | func | `(i32 i32) -> ()` |
| 158 | `yRJT.u3gi` | func | `(i32 f64) -> ()` |
| 159 | `yRJT.dBvn` | func | `(i32 i32) -> ()` |
| 160 | `yRJT.xcpT` | func | `(i32 i32) -> ()` |
| 161 | `yRJT.QnU5` | func | `(i32 i32) -> ()` |
| 162 | `yRJT.s0Ri` | func | `(i32 i32) -> ()` |
| 163 | `yRJT.MnzW` | func | `(i32 i32) -> ()` |
| 164 | `yRJT.O7dl` | func | `(i32 i32) -> ()` |
| 165 | `yRJT.jCAc` | func | `(i32 i32) -> ()` |
| 166 | `yRJT.iI3z` | func | `(i32 i32) -> ()` |
| 167 | `yRJT.pWTJ` | func | `(i32 i32) -> ()` |
| 168 | `yRJT.cv77` | func | `(i32 i32 i32) -> ()` |
| 169 | `yRJT.UJOh` | func | `(i32 i32 i32) -> ()` |
| 170 | `yRJT.FebK` | func | `(i32 i32) -> (i32)` |
| 171 | `yRJT.zWzr` | func | `(i32 i32) -> ()` |
| 172 | `yRJT.OH8B` | func | `(i32 i32) -> ()` |
| 173 | `yRJT.QR87` | func | `(i32 f64) -> ()` |
| 174 | `yRJT.ePOv` | func | `(i32 i32) -> ()` |
| 175 | `yRJT.blh4` | func | `(i32 i32) -> ()` |
| 176 | `yRJT.ze1S` | func | `(i32 i32) -> ()` |
| 177 | `yRJT.CSDx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `yRJT.wfRC` | func | `(i32 i32) -> ()` |
| 179 | `yRJT.L6Vz` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `yRJT.jlUX` | func | `(i32 f64) -> ()` |
| 181 | `yRJT.Gau8` | func | `(i32 f64) -> ()` |
| 182 | `yRJT.E8yF` | func | `(i32 f64) -> ()` |
| 183 | `yRJT.X381` | func | `(i32 f64) -> ()` |
| 184 | `yRJT.lMJp` | func | `(i32 i32) -> ()` |
| 185 | `yRJT.HNUV` | func | `(i32 i32) -> ()` |
| 186 | `yRJT.LXJQ` | func | `(i32 i32) -> ()` |
| 187 | `yRJT.KjKS` | func | `(i32 i32) -> ()` |
| 188 | `yRJT.fGkH` | func | `(i32 i32) -> ()` |
| 189 | `yRJT.z2tw` | func | `(i32 i32 i32) -> ()` |
| 190 | `yRJT.Tgnb` | func | `(i32 i32) -> ()` |
| 191 | `yRJT.vfE2` | func | `(i32 f32) -> ()` |
| 192 | `yRJT.bbGW` | func | `(i32 i32) -> ()` |
| 193 | `yRJT.IBWX` | func | `(i32 i32) -> ()` |
| 194 | `yRJT.p7T1` | func | `(i32 i32) -> ()` |
| 195 | `yRJT.N7YU` | func | `(i32 i32) -> ()` |
| 196 | `yRJT.h8Iy` | func | `(i32 i32) -> ()` |
| 197 | `yRJT.ldGi` | func | `(i32 i32) -> ()` |
| 198 | `yRJT.vzaS` | func | `(i32 i32) -> ()` |
| 199 | `yRJT.ZUs8` | func | `(i32 i32) -> ()` |
| 200 | `yRJT.FVLN` | func | `(i32 i32) -> ()` |
| 201 | `yRJT.dAZ2` | func | `(i32 i32) -> ()` |
| 202 | `yRJT.vFDA` | func | `(i32 i32) -> ()` |
| 203 | `yRJT.JqjW` | func | `(i32 i32) -> ()` |
| 204 | `yRJT.nalh` | func | `(i32 i32) -> (i32)` |
| 205 | `yRJT.VwNT` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `yRJT.T56W` | func | `(i32 i32) -> ()` |
| 207 | `yRJT.hX5m` | func | `(i32 i32 i32) -> ()` |
| 208 | `yRJT.x1Kw` | func | `(i32 i32) -> (i32)` |
| 209 | `yRJT.qa8q` | func | `(i32) -> (i32)` |
| 210 | `yRJT.hs2G` | func | `(i32 i32) -> ()` |
| 211 | `yRJT.DVDb` | func | `(i32 i32) -> ()` |
| 212 | `yRJT.b7UO` | func | `(i32 i32) -> ()` |
| 213 | `yRJT.WpHG` | func | `(i32 i32) -> ()` |
| 214 | `yRJT.EtPb` | func | `(i32 i32) -> ()` |
| 215 | `yRJT.gpqE` | func | `(i32 i32) -> ()` |
| 216 | `yRJT.Yib3` | func | `(i32 i32) -> ()` |
| 217 | `yRJT.iWe3` | func | `(i32 i32) -> ()` |
| 218 | `yRJT.uNV3` | func | `(i32) -> (i32)` |
| 219 | `yRJT.JALV` | func | `(i32 i32 i32) -> ()` |
| 220 | `yRJT.ctfw` | func | `(i32 i32) -> ()` |
| 221 | `yRJT.leKS` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `yRJT.sXWG` | func | `(i32 i32) -> ()` |
| 223 | `yRJT.q1sJ` | func | `(i32) -> ()` |
| 224 | `yRJT.y7j1` | func | `(i32 i32) -> ()` |
| 225 | `yRJT.cBD1` | func | `(i32) -> (i32)` |
| 226 | `yRJT.AH0T` | func | `(i32 i32 i32) -> ()` |
| 227 | `yRJT.OovK` | func | `(i32 i32) -> ()` |
| 228 | `yRJT.Eb6X` | func | `(i32 i32) -> ()` |
| 229 | `yRJT.bpkM` | func | `(i32 i32) -> ()` |
| 230 | `yRJT.X4Dq` | func | `(i32 i32) -> ()` |
| 231 | `yRJT.s8aC` | func | `(i32 i32) -> (i32)` |
| 232 | `yRJT.IiaF` | func | `(i32 i32) -> ()` |
| 233 | `yRJT.hhe7` | func | `(i32 i32) -> ()` |
| 234 | `yRJT.yTtW` | func | `(i32 i32) -> ()` |
| 235 | `yRJT.q6td` | func | `(i32 i32) -> ()` |
| 236 | `yRJT.Y8LG` | func | `(i32 i32) -> ()` |
| 237 | `yRJT.iEc4` | func | `(i32 i32) -> ()` |
| 238 | `yRJT.o46Q` | func | `(i32 i32) -> ()` |
| 239 | `yRJT.tRHs` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `yRJT.HgSY` | func | `(i32) -> (i32)` |
| 241 | `yRJT.kn1z` | func | `(i32) -> ()` |
| 242 | `yRJT.U1hX` | func | `(i32 f64) -> ()` |
| 243 | `yRJT.CKZ3` | func | `(i32 i32) -> ()` |
| 244 | `yRJT.V3Ti` | func | `(i32 i32) -> ()` |
| 245 | `yRJT.jzwr` | func | `(i32 i32 i32) -> ()` |
| 246 | `yRJT.HLiZ` | func | `(i32 i32) -> (i32)` |
| 247 | `yRJT.MCFA` | func | `(i32 i32) -> ()` |
| 248 | `yRJT.Ep6K` | func | `(i32 i32) -> ()` |
| 249 | `yRJT.n3MS` | func | `(i32 i32) -> ()` |
| 250 | `yRJT.BoIh` | func | `(i32 i32 i32) -> ()` |
| 251 | `yRJT.r1it` | func | `(i32 i32) -> ()` |
| 252 | `yRJT.OpoE` | func | `(i32 i32) -> ()` |
| 253 | `yRJT.nVzi` | func | `(i32 i32) -> ()` |
| 254 | `yRJT.meGi` | func | `(i32 i32 i32) -> ()` |
| 255 | `yRJT.nhPF` | func | `(i32 i32) -> ()` |
| 256 | `yRJT.CCsk` | func | `(i32 i32) -> ()` |
| 257 | `yRJT.upY5` | func | `(i32 i32 i32) -> ()` |
| 258 | `yRJT.IBsS` | func | `(i32 i32) -> (i32)` |
| 259 | `yRJT.ZzRz` | func | `(i32 i32) -> ()` |
| 260 | `yRJT.spwg` | func | `(i32 i32 i32) -> ()` |
| 261 | `yRJT.X07b` | func | `(i32 i32) -> ()` |
| 262 | `yRJT.V6CK` | func | `(i32 f64) -> ()` |
| 263 | `yRJT.w8qW` | func | `(i32 i32) -> ()` |
| 264 | `yRJT.Xgva` | func | `(i32 f64) -> ()` |
| 265 | `yRJT.vomY` | func | `(i32 i32 i32) -> ()` |
| 266 | `yRJT.NrLD` | func | `(i32 i32) -> ()` |
| 267 | `yRJT.BUZH` | func | `(i32 i32 i32) -> ()` |
| 268 | `yRJT.Y3M0` | func | `(i32 i32) -> ()` |
| 269 | `yRJT.C6zq` | func | `(i32 i32) -> ()` |
| 270 | `yRJT.SDIB` | func | `(i32 i32) -> ()` |
| 271 | `yRJT.PuVE` | func | `(i32 i32 i32) -> ()` |
| 272 | `yRJT.s8wZ` | func | `(i32 i32) -> ()` |
| 273 | `yRJT.TRxc` | func | `(i32 i32) -> ()` |
| 274 | `yRJT.o4by` | func | `(i32 i32) -> ()` |
| 275 | `yRJT.eAsJ` | func | `(i32 i32) -> ()` |
| 276 | `yRJT.aRrG` | func | `(i32 f32) -> ()` |
| 277 | `yRJT.dMJC` | func | `(i32 f32) -> ()` |
| 278 | `yRJT.jCkL` | func | `(i32 i32) -> ()` |
| 279 | `yRJT.m7CW` | func | `(i32 i32) -> ()` |
| 280 | `yRJT.JgJ1` | func | `(i32 i32) -> ()` |
| 281 | `yRJT.rKGg` | func | `(i32 i32) -> ()` |
| 282 | `yRJT.SbXy` | func | `(i32 i32) -> ()` |
| 283 | `yRJT.YuSl` | func | `(i32 i32) -> ()` |
| 284 | `yRJT.Fh2j` | func | `(i32 i32) -> ()` |
| 285 | `yRJT.qSrB` | func | `(i32 i32) -> ()` |
| 286 | `yRJT.fhoi` | func | `(i32 i32) -> ()` |
| 287 | `yRJT.pcQS` | func | `(i32 i32) -> ()` |
| 288 | `yRJT.xjho` | func | `(i32 i32) -> ()` |
| 289 | `yRJT.iVHC` | func | `(i32 i32) -> ()` |
| 290 | `yRJT.u8SA` | func | `(i32 i32) -> ()` |
| 291 | `yRJT.HcAB` | func | `(i32 i32) -> ()` |
| 292 | `yRJT.s6YH` | func | `(i32 i32) -> ()` |
| 293 | `yRJT.uDnK` | func | `(i32 i32) -> ()` |
| 294 | `yRJT.E79p` | func | `(i32 i32) -> ()` |
| 295 | `yRJT.GqUr` | func | `(i32 i32) -> ()` |
| 296 | `yRJT.WXan` | func | `(i32 i32 i32) -> ()` |
| 297 | `yRJT.Hc1t` | func | `(i32 i32 i32) -> ()` |
| 298 | `yRJT.rG9l` | func | `(i32 i32) -> ()` |
| 299 | `yRJT.zPp1` | func | `(i32 i32) -> ()` |
| 300 | `yRJT.s5WN` | func | `(i32 i32) -> ()` |
| 301 | `yRJT.Mixg` | func | `(i32 i32) -> ()` |
| 302 | `yRJT.BWnB` | func | `(i32 i32) -> ()` |
| 303 | `yRJT.HvCY` | func | `(i32 i32) -> ()` |
| 304 | `yRJT.sKeh` | func | `(i32 i32) -> ()` |
| 305 | `yRJT.QBR1` | func | `(i32 i32) -> ()` |
| 306 | `yRJT.pJ76` | func | `(i32 i32) -> ()` |
| 307 | `yRJT.nZSk` | func | `(i32 i32) -> ()` |
| 308 | `yRJT.srQu` | func | `(i32 i32) -> ()` |
| 309 | `yRJT.IMGz` | func | `(i32 i32) -> (i32)` |
| 310 | `yRJT.KTV2` | func | `(i32 i32) -> ()` |
| 311 | `yRJT.Pf6E` | func | `(i32 i32 i32) -> ()` |
| 312 | `yRJT.gGz2` | func | `(i32 i32) -> ()` |
| 313 | `yRJT.E0aO` | func | `(i32 i32) -> ()` |
| 314 | `yRJT.OuBH` | func | `(i32 i32) -> ()` |
| 315 | `yRJT.TnPk` | func | `(i32 i32 i32) -> ()` |
| 316 | `yRJT.qCEB` | func | `(i32 i32) -> (i32)` |
| 317 | `yRJT.u1Sn` | func | `(i32 i32 i32) -> ()` |
| 318 | `yRJT.y6ut` | func | `(i32 i32 i32) -> ()` |
| 319 | `yRJT.q0Ya` | func | `(i32 i32) -> ()` |
| 320 | `yRJT.a3aM` | func | `(i32 i32) -> ()` |
| 321 | `yRJT.Ah2P` | func | `(i32 i32) -> ()` |
| 322 | `yRJT.bchb` | func | `(i32 i32) -> ()` |
| 323 | `yRJT.j7wH` | func | `(i32 i32) -> (i32)` |
| 324 | `yRJT.vpvk` | func | `(i32) -> (i32)` |
| 325 | `yRJT.qbA6` | func | `(i32) -> (i32)` |
| 326 | `yRJT.Wn7W` | func | `(i32) -> (i32)` |
| 327 | `yRJT.fj14` | func | `(i32) -> (i32)` |
| 328 | `yRJT.vTEJ` | func | `(i32) -> (i32)` |
| 329 | `yRJT.cNM0` | func | `(i32) -> (i32)` |
| 330 | `yRJT.xtjs` | func | `(i32) -> (i32)` |
| 331 | `yRJT.p0G8` | func | `(i32) -> (i32)` |
| 332 | `yRJT.zGqg` | func | `(i32) -> (i32)` |
| 333 | `yRJT.PxJM` | func | `(i32) -> (i32)` |
| 334 | `yRJT.Pu9I` | func | `(i32) -> (i32)` |
| 335 | `yRJT.jTb7` | func | `(i32) -> (i32)` |
| 336 | `yRJT.moUt` | func | `(i32) -> (i32)` |
| 337 | `yRJT.Ruo9` | func | `(i32) -> (i32)` |
| 338 | `yRJT.u0lJ` | func | `(i32) -> (f64)` |
| 339 | `yRJT.LZii` | func | `(i32) -> (f64)` |
| 340 | `yRJT.RBbD` | func | `(i32) -> (i32)` |
| 341 | `yRJT.cqHi` | func | `(i32) -> (f64)` |
| 342 | `yRJT.wq0C` | func | `(i32) -> (i32)` |
| 343 | `yRJT.kh4Y` | func | `(i32) -> (i32)` |
| 344 | `yRJT.Smkl` | func | `(i32) -> (i32)` |
| 345 | `yRJT.x7YR` | func | `(i32) -> (i32)` |
| 346 | `yRJT.CMoW` | func | `(i32) -> (i32)` |
| 347 | `yRJT.cloz` | func | `(i32) -> (i32)` |
| 348 | `yRJT.LAaH` | func | `(i32) -> (i32)` |
| 349 | `yRJT.uysM` | func | `(i32) -> (i32)` |
| 350 | `yRJT.tQrZ` | func | `(i32) -> (i32)` |
| 351 | `yRJT.sKQW` | func | `(i32) -> (i32)` |
| 352 | `yRJT.cNcb` | func | `(i32) -> (i32)` |
| 353 | `yRJT.YO4s` | func | `(i32) -> (i32)` |
| 354 | `yRJT.psXl` | func | `(i32) -> (i32)` |
| 355 | `yRJT.K5tX` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `yRJT.Srie` | func | `() -> (i32)` |
| 357 | `yRJT.l4ZS` | func | `(i32 i32) -> ()` |
| 358 | `yRJT.hNLF` | func | `(i32 i32 i32) -> ()` |
| 359 | `yRJT.O2OG` | func | `(i32 i32 i32) -> ()` |
| 360 | `yRJT.pbT3` | func | `(i32 i32) -> (i32)` |
| 361 | `yRJT.QfSv` | func | `(i32) -> (i32)` |
| 362 | `yRJT.Yppg` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `yRJT.dh1g` | func | `(i32) -> ()` |
| 364 | `yRJT.IBSv` | func | `(i32) -> (i32)` |
| 365 | `yRJT.zgcy` | func | `(i32 i32) -> ()` |
| 366 | `yRJT.o3KU` | func | `(i32) -> (i32)` |
| 367 | `yRJT.BQhR` | func | `(i32) -> (i32)` |
| 368 | `yRJT.rVaP` | func | `(i32) -> (i32)` |
| 369 | `yRJT.YQ4V` | func | `(i32) -> (i32)` |
| 370 | `yRJT.I2kD` | func | `(i32 i32) -> ()` |
| 371 | `yRJT.ZLJr` | func | `(i32 i32) -> ()` |
| 372 | `yRJT.ykCZ` | func | `(i32 i32) -> ()` |
| 373 | `yRJT.R6fk` | func | `(i32 i32) -> ()` |
| 374 | `yRJT.zxhR` | func | `(i32 i32) -> ()` |
| 375 | `yRJT.NeOW` | func | `(i32 i32) -> ()` |
| 376 | `yRJT.XTsD` | func | `(i32 i32) -> ()` |
| 377 | `yRJT.ilsD` | func | `(i32 i32 i32) -> ()` |
| 378 | `yRJT.mPoT` | func | `(i32 i32) -> ()` |
| 379 | `yRJT.Yoa3` | func | `(i32 i32) -> (i32)` |
| 380 | `yRJT.oKo3` | func | `(i32) -> (i32)` |
| 381 | `yRJT.AUuk` | func | `(i32) -> (i32)` |
| 382 | `yRJT.eTVL` | func | `(i32 i32) -> ()` |
| 383 | `yRJT.Wg4s` | func | `(i32) -> (i32)` |
| 384 | `yRJT.IIAI` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `yRJT.GqHw` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `yRJT.GA87` | func | `(i32 i32) -> ()` |
| 387 | `yRJT.ghvi` | func | `(i32) -> (i32)` |
| 388 | `yRJT.G3c5` | func | `(i32) -> (i32)` |
| 389 | `yRJT.tje5` | func | `(i32) -> (i32)` |
| 390 | `yRJT.cdfk` | func | `(i32) -> (i32)` |
| 391 | `yRJT.D8YG` | func | `(i32) -> (i32)` |
| 392 | `yRJT.mwXN` | func | `(i32) -> (i32)` |
| 393 | `yRJT.q5lq` | func | `(i32 i32) -> ()` |
| 394 | `yRJT.FYYf` | func | `(i32 i32) -> (i32)` |
| 395 | `yRJT.HpWC` | func | `(i32 i32) -> (i32)` |
| 396 | `yRJT.ksME` | func | `(i32 i32) -> (i32)` |
| 397 | `yRJT.H3a7` | func | `(i32 i32) -> (i32)` |
| 398 | `yRJT.ln5e` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `FBdb` | func | 3597 | `(i32 i32) -> (i32)` |
| `TlQk` | func | 2234 | `() -> (i32)` |
| `H0Q0` | func | 3047 | `(i32) -> (i32)` |
| `rC9I` | func | 927 | `(i32 i32 i32 i32) -> (i32)` |
| `tJPS` | func | 3016 | `(i32) -> (i32)` |
| `fJyE` | func | 3839 | `() -> (f64)` |
| `vjzI` | func | 1368 | `(i32 i32) -> ()` |
| `DiaB` | func | 3786 | `(i32) -> ()` |
| `H3XL` | func | 1112 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `THZY` | global | 2 | `` |
| `w7HD` | func | 1986 | `(i32 i32 i32 i32 i32) -> ()` |
| `LTyh` | func | 2235 | `(i32 f64) -> (f64)` |
| `As1f` | func | 2143 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `thyU` | func | 2664 | `(i32 i32) -> (i32)` |
| `OYZf` | func | 3014 | `(i32) -> (i32)` |
| `oe70` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `c7Js` | func | 3013 | `(i32) -> (i32)` |
| `VVUH` | func | 2615 | `(i32 f64) -> (i32)` |
| `f0g9` | func | 3048 | `(i32 i32) -> (i32)` |
| `gnC2` | func | 3355 | `(i32) -> (i32)` |
| `jRcx` | func | 2783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `XW5x` | func | 3646 | `(i32 i32) -> (i32 i32)` |
| `GcsQ` | func | 1633 | `(i32 i32 i32) -> (i32)` |
| `GUVU` | func | 2512 | `(i32 i32) -> ()` |
| `idkb` | func | 2611 | `(i32 i32) -> ()` |
| `h2Bo` | func | 3675 | `() -> (i32 i32)` |
| `c2E9` | func | 3648 | `(i32 i32) -> (i32 i32)` |
| `owNS` | func | 3430 | `(i32) -> (i32)` |
| `o9xr` | func | 3658 | `(i32) -> (i32 i32)` |
| `NQTw` | func | 3662 | `(i32) -> (i32 i32)` |
| `S3ZC` | func | 2898 | `(i32 i32 i32 i32) -> (i32)` |
| `BztA` | func | 1952 | `(i32 i32) -> ()` |
| `EoiF` | func | 1093 | `(i32 i32) -> (i32)` |
| `u9iP` | func | 1857 | `(i32 i32) -> (i32)` |
| `grrG` | func | 3011 | `(i32) -> (f64)` |
| `y3tu` | func | 3876 | `() -> (i32)` |
| `oaEk` | func | 3611 | `(i32 i32) -> ()` |
| `elac` | func | 3655 | `(i32) -> (i32 i32)` |
| `lYn2` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `uDs5` | func | 3394 | `(i32 f32 f32) -> ()` |
| `u2Yq` | func | 1824 | `(i32 i32) -> (i32)` |
| `J6Ay` | global | 1 | `` |
| `LN1A` | func | 3107 | `(i32) -> ()` |
| `Cw1K` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `baT3` | func | 3632 | `(i32 i32 i32) -> (i32 i32)` |
| `Ejs8` | func | 3388 | `(i32) -> (i32)` |
| `Ab3u` | func | 3036 | `(i32 i32) -> ()` |
| `HYJK` | func | 932 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `x23w` | func | 1858 | `(i32 i32) -> (i32)` |
| `ETmI` | func | 3657 | `(i32) -> (i32 i32)` |
| `tPG6` | func | 3400 | `(i32) -> ()` |
| `ZhHg` | func | 2537 | `(i32 i32 f64) -> ()` |
| `Ug4Z` | func | 3645 | `(i32 i32) -> (i32 i32)` |
| `Ki0o` | func | 3362 | `(i32) -> (i32)` |
| `jBj1` | func | 2039 | `(i32) -> ()` |
| `oGJF` | func | 1051 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Qzaq` | func | 1094 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jJTe` | func | 3741 | `() -> (i32)` |
| `RMmy` | func | 1871 | `(i32 i32 i32) -> (i32)` |
| `IT7d` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `wFcE` | func | 3870 | `() -> (i32)` |
| `LxYg` | func | 2383 | `(i32) -> (i32)` |
| `UsPL` | func | 2406 | `(i32) -> (i32)` |
| `zdGX` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `V9ZZ` | func | 3030 | `(i32) -> ()` |
| `juKE` | func | 3020 | `(i32) -> (i32)` |
| `kOiS` | func | 1713 | `(i32 i32) -> (i32)` |
| `hgwX` | func | 3844 | `(i32) -> (i32)` |
| `u4Xk` | func | 734 | `(i32 i32 i32) -> (i32)` |
| `di1l` | func | 2261 | `(i32 i32 i32 i32) -> (i32)` |
| `GEPJ` | func | 883 | `(i32) -> (i32)` |
| `c5dR` | func | 3037 | `(i32) -> (i32)` |
| `EHAR` | func | 3018 | `(i32) -> (i32)` |
| `mWU0` | func | 3845 | `(i32) -> ()` |
| `RUZq` | func | 2446 | `(i32 i32) -> ()` |
| `mTEJ` | func | 3015 | `(i32) -> (i32)` |
| `ycwd` | func | 3147 | `(i32 i32) -> ()` |
| `GZKY` | func | 3019 | `(i32) -> (i32)` |
| `w5go` | func | 1066 | `(i32 i32) -> (i32)` |
| `Z804` | func | 2843 | `(i32 i32) -> (i32)` |
| `i8E3` | func | 3126 | `(i32) -> ()` |
| `okZz` | func | 2132 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JD7T` | func | 3797 | `(i32) -> ()` |
| `n7B6` | func | 3660 | `(i32) -> (i32 i32)` |
| `mfui` | func | 3574 | `() -> ()` |
| `OOMj` | func | 3060 | `(i32 i32) -> ()` |
| `OVVJ` | func | 3005 | `() -> (i32)` |
| `eDHh` | func | 3871 | `(f64) -> (f64)` |
| `dGQq` | func | 2159 | `(i32 i32) -> (i32)` |
| `Pl4b` | func | 3378 | `(i32) -> (i32)` |
| `FBmU` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `Gf1I` | func | 843 | `(i32 i32) -> (i32)` |
| `jsdi` | func | 1716 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ltTq` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `rM6B` | func | 3239 | `(i32 i32) -> ()` |
| `skU6` | func | 2309 | `(i32 i32) -> (i32)` |
| `omOx` | func | 3057 | `(i32) -> (i32)` |
| `Upxi` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `ek3J` | func | 2626 | `(i32 i32) -> (i32)` |
| `zBjA` | func | 3452 | `(i32) -> (f64)` |
| `sOZn` | func | 2690 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uhbc` | func | 3035 | `(i32) -> (i32)` |
| `ahsm` | func | 3800 | `(i32) -> ()` |
| `mtdi` | func | 2993 | `(i32 i32) -> ()` |
| `aq6E` | func | 3861 | `() -> (i32)` |
| `h652` | func | 1896 | `(i32 i32 i32 i32) -> (i32)` |
| `NxOm` | func | 3058 | `(i32) -> (i32)` |
| `ekdd` | func | 1939 | `(i32 i32) -> (i32)` |
| `NNmJ` | func | 945 | `(i32 i32 i32) -> (i32)` |
| `PkXf` | func | 3224 | `(i32 i32) -> ()` |
| `khgB` | func | 2845 | `(i32 i32) -> (i32)` |
| `mPn1` | func | 536 | `(i32 f64 i32) -> (i32)` |
| `E1rD` | func | 1762 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NjRi` | func | 1815 | `(i32 i32 i32 i32) -> (i32)` |
| `oaeD` | func | 2994 | `(i32) -> (i32)` |
| `cYRG` | func | 2222 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qPGg` | func | 1788 | `(i32 i32 i32 i32) -> ()` |
| `g9yU` | func | 3242 | `(i32 i32 i32) -> (i32)` |
| `NTzg` | func | 2472 | `(i32 f64) -> (i32)` |
| `zjQZ` | func | 2407 | `(i32 i32 i32 i32) -> ()` |
| `GU6l` | func | 851 | `(i32 i32) -> (i32)` |
| `CLFL` | func | 3677 | `() -> (i32 i32)` |
| `QcAK` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Dfjz` | func | 2759 | `(i32 i32) -> ()` |
| `B1HB` | func | 2318 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `mOzi` | func | 854 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eZTp` | func | 1563 | `(i32) -> (i32)` |
| `RUI1` | func | 1572 | `(i32) -> (i32)` |
| `Ycx6` | func | 752 | `(i32 i32) -> (i32)` |
| `BLXn` | func | 2288 | `(i32 i32 f64 f64 f64) -> ()` |
| `M04W` | func | 3674 | `() -> (i32 i32)` |
| `I5im` | func | 3605 | `(i32 i32 i32 i32) -> (i32)` |
| `gUop` | func | 2004 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hpVd` | func | 3712 | `(i32 i32 i32) -> (i32)` |
| `fcf1` | func | 2089 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `N6NY` | func | 1925 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `I619` | func | 2933 | `(i32) -> (i32)` |
| `F5yU` | func | 2787 | `(i32 i32) -> ()` |
| `JHRq` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `R8QZ` | func | 2513 | `(i32 i32) -> (i32)` |
| `Vo1r` | func | 3676 | `() -> (i32 i32)` |
| `yxZv` | func | 1618 | `(i32 i32) -> (i32)` |
| `IIVI` | func | 1808 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aF5m` | func | 1766 | `() -> (i32)` |
| `Cgax` | func | 3031 | `(i32 i32 i32) -> (i32)` |
| `m89p` | func | 3059 | `(i32) -> (i32)` |
| `Dei2` | func | 3714 | `(i32 i32 i32) -> ()` |
| `amjD` | func | 3659 | `(i32) -> (i32 i32)` |
| `mYfa` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `VmyZ` | func | 1521 | `(i32 i32 i32) -> ()` |
| `wqgh` | func | 2716 | `(i32 f64) -> (i32)` |
| `FMWJ` | func | 2842 | `(i32 i32) -> (i32)` |
| `Bz0L` | func | 1861 | `(i32 f64) -> (f64)` |
| `yeRV` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `HOt3` | func | 2490 | `(i32 f64 f64 f64) -> (i32)` |
| `sFIw` | func | 3089 | `(i32 i32) -> ()` |
| `cXdI` | func | 1844 | `(i32 i32) -> (i32)` |
| `K6KQ` | func | 2586 | `(i32) -> (i32)` |
| `YYeQ` | func | 1695 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `j7on` | func | 2325 | `(i32) -> ()` |
| `SOl9` | func | 3029 | `(i32 i32) -> ()` |
| `h8Qz` | func | 3703 | `(i32 i32 i32 i32) -> ()` |
| `VKlG` | func | 2878 | `(i32 i32) -> (i32)` |
| `gNKc` | func | 3656 | `(i32) -> (i32 i32)` |
| `R9Dc` | func | 2295 | `(i32 i32) -> ()` |
| `H1Sd` | func | 3049 | `(i32 i32) -> (i32)` |
| `WzUL` | func | 2003 | `(i32 i32 i32 i32) -> (i32)` |
| `UB2j` | func | 3012 | `(i32) -> (i32)` |
| `UpPM` | func | 3017 | `(i32) -> (i32)` |
| `V91Q` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YM1M` | func | 2955 | `(i32) -> (i32)` |
| `D8Ot` | func | 3148 | `() -> (i32)` |
| `lysy` | func | 3788 | `() -> ()` |
| `BC8E` | func | 1545 | `(i32) -> (i32)` |
| `JNTS` | func | 2908 | `(i32) -> (f64)` |
| `N5Ar` | func | 3647 | `(i32 i32) -> (i32 i32)` |
| `I1ZU` | func | 3034 | `(i32) -> (i32)` |
| `aTjc` | func | 1587 | `(i32) -> ()` |
| `BohW` | func | 3875 | `() -> (i32)` |
| `x11r` | func | 894 | `(i32 i32) -> (i32)` |
| `U7pf` | func | 3775 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `hQyh` | func | 1956 | `(i32 f64 f64 f64) -> (i32)` |
| `ttZ3` | func | 1591 | `(i32 i32) -> (i32)` |
| `sMda` | func | 3644 | `(i32 i32) -> (i32 i32)` |
| `Kl5P` | func | 2844 | `(i32 i32) -> (i32)` |
| `lek1` | func | 2242 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `lwpn` | func | 3661 | `(i32) -> (i32 i32)` |
| `LDbZ` | func | 2934 | `(i32 i32 f64) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 929 · max 929
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2739728, `i32` = i32.const 2740832

## Functions

- 3,486 bodies · 4,901,417 code bytes · avg 1.4 KB
- instruction scan: 3,486 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 133 |
| <= 128 bytes | 305 |
| <= 256 bytes | 445 |
| <= 512 bytes | 811 |
| <= 1024 bytes | 713 |
| <= 2048 bytes | 489 |
| <= 4096 bytes | 214 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,545 | 90,810 | local.get×26715, i32.const×9956, i32.load×5725, local.set×4980, local.tee×4704 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 107,353 | 47,863 | local.get×14474, i32.const×5751, local.set×2656, local.tee×2212, i32.load×2204 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32 i32) -> ()` | 72 | 39,002 | 17,455 | local.get×4958, i32.const×2400, i32.load×1052, i32.add×829, local.set×799 |
| 5 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 82 | 30,042 | 14,388 | local.get×3895, i32.const×1894, local.set×740, br_if×659, i32.load×644 |
| 7 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,894 | 10,011 | local.get×3724, i32.const×1154, i64.store×1082, i32.store×710, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,981 | 21,268 | local.get×5923, i32.const×2496, local.set×1233, br_if×1101, i32.load×1050 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,790 | 10,028 | local.get×2981, i32.const×1314, i64.store×581, local.set×569, i32.load×456 |
| 228 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 257 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 845 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1906 | `(i32 i32) -> (i32)` | 180 | 65,102 | 23,081 | local.get×7954, i32.const×2778, i64.store×2610, i64.load×1550, i64.const×1280 |
| 2373 | `(i32 i32) -> ()` | 112 | 42,690 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2865 | `(i32 i32) -> ()` | 403 | 150,642 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3421 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3422 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3446 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 654,764 |
| `i32.const` | 275,920 |
| `local.tee` | 119,118 |
| `local.set` | 115,358 |
| `i32.load` | 110,249 |
| `i32.add` | 104,694 |
| `end` | 95,333 |
| `br_if` | 77,695 |
| `i32.store` | 55,522 |
| `block` | 44,619 |
| `i64.store` | 40,722 |
| `i64.const` | 38,495 |
| `call` | 36,784 |
| `if` | 36,587 |
| `i64.load` | 29,975 |
| `i32.sub` | 29,043 |
| `br` | 27,678 |
| `i32.eqz` | 23,666 |
| `select` | 21,177 |
| `i32.and` | 20,388 |
| `i32.load8_u` | 20,032 |
| `i32.shl` | 19,248 |
| `i32.ne` | 19,209 |
| `i32.eq` | 16,857 |
| `i32.store8` | 16,078 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,486/3,486 (degraded: 0)
