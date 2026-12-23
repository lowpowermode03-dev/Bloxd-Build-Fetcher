(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        GV = __webpack_require__.e,
        FV = {},
        kV = {};
      __webpack_require__.u = function(GV) {
        return VV(GV) + (FV.hasOwnProperty(GV) ? "?" + FV[GV] : "")
      }, __webpack_require__.e = function(iV) {
        return GV(iV).catch((function(GV) {
          var lV = kV.hasOwnProperty(iV) ? kV[iV] : 4;
          if (lV < 1) {
            var fV = VV(iV);
            if (GV.message = "Loading chunk " + iV + " failed after 4 retries.\n(" + fV + ")", GV.request = fV, FV[iV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kV[iV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === GV.code) {
              var KV = __webpack_require__.miniCssF(iV);
              GV.message = GV.message.replace("Loading chunk", "Loading CSS chunk").replace(fV, KV), GV.request = KV, "function" === typeof reportError ? reportError(GV) : console.error(GV);
              var yV = [];
              return __webpack_require__.f.j(iV, yV), Promise.all(yV)
            }
            throw GV
          }
          return new Promise((function(VV) {
            var GV = 4 - lV + 1;
            setTimeout((function() {
              var GV = "cache-bust=" + Date.now();
              FV[iV] = GV, kV[iV] = lV - 1, VV(__webpack_require__.e(iV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(GV))
          }))
        }))
      }
    }
  })();

  function VV(VV) {
    return VV instanceof Error ? VV.message : String(VV)
  }
  const GV = ArrayBuffer,
    FV = Uint8Array,
    kV = Uint16Array,
    iV = Int16Array,
    lV = Int32Array,
    fV = (VV, GV, kV) => {
      if (FV.prototype.slice) return FV.prototype.slice.call(VV, GV, kV);
      (null == GV || GV < 0) && (GV = 0), (null == kV || kV > VV.length) && (kV = VV.length);
      const iV = new FV(kV - GV);
      return iV.set(VV.subarray(GV, kV)), iV
    },
    KV = (VV, GV, kV, iV) => {
      if (FV.prototype.fill) return FV.prototype.fill.call(VV, GV, kV, iV);
      for ((null == kV || kV < 0) && (kV = 0), (null == iV || iV > VV.length) && (iV = VV.length); kV < iV; ++kV) VV[kV] = GV;
      return VV
    },
    yV = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    IV = (VV, GV, FV) => {
      const kV = new Error(GV || yV[VV]);
      if (kV.code = VV, Error.captureStackTrace && Error.captureStackTrace(kV, IV), !FV) throw kV;
      return kV
    },
    dV = (VV, GV, FV) => {
      let kV = 0,
        iV = 0;
      for (; kV < FV; ++kV) iV |= VV[GV++] << (kV << 3);
      return iV
    },
    XV = (VV, GV) => {
      const kV = VV[0] | VV[1] << 8 | VV[2] << 16;
      if (3126568 == kV && 253 == VV[3]) {
        const kV = VV[4],
          iV = kV >> 5 & 1,
          fV = kV >> 2 & 1,
          KV = 3 & kV,
          yV = kV >> 6;
        8 & kV && IV(0);
        let XV = 6 - iV;
        const MV = 3 == KV ? 4 : KV,
          LV = dV(VV, XV, MV);
        XV += MV;
        const jV = yV ? 1 << yV : iV,
          RV = dV(VV, XV, jV) + (1 == yV && 256);
        let eV = RV;
        if (!iV) {
          const GV = 1 << 10 + (VV[5] >> 3);
          eV = GV + (GV >> 3) * (7 & VV[5])
        }
        eV > 2145386496 && IV(1);
        const gV = new FV((1 == GV ? RV || eV : GV ? 0 : eV) + 12);
        return gV[0] = 1, gV[4] = 4, gV[8] = 8, {
          b: XV + jV,
          y: 0,
          l: 0,
          d: LV,
          w: GV && 1 != GV ? GV : gV.subarray(12),
          e: eV,
          o: new lV(gV.buffer, 0, 3),
          u: RV,
          c: fV,
          m: Math.min(131072, eV)
        }
      }
      if (25481893 == (kV >> 4 | VV[3] << 20)) return 8 + (((iV = VV)[fV = 4] | iV[fV + 1] << 8 | iV[fV + 2] << 16 | iV[fV + 3] << 24) >>> 0);
      var iV, fV;
      IV(0)
    },
    MV = VV => {
      let GV = 0;
      for (; 1 << GV <= VV; ++GV);
      return GV - 1
    },
    LV = (VV, lV, fV) => {
      let KV = 4 + (lV << 3);
      const yV = 5 + (15 & VV[lV]);
      yV > fV && IV(3);
      const dV = 1 << yV;
      let XV = dV,
        LV = -1,
        jV = -1,
        RV = -1,
        eV = dV;
      const gV = new GV(512 + (dV << 2)),
        YV = new iV(gV, 0, 256),
        wV = new kV(gV, 0, 256),
        oV = new kV(gV, 512, dV),
        OV = 512 + (dV << 1),
        tV = new FV(gV, OV, dV),
        qV = new FV(gV, OV + dV);
      for (; LV < 255 && XV > 0;) {
        const GV = MV(XV + 1),
          FV = KV >> 3,
          kV = (1 << GV + 1) - 1;
        let iV = (VV[FV] | VV[FV + 1] << 8 | VV[FV + 2] << 16) >> (7 & KV) & kV;
        const lV = (1 << GV) - 1,
          fV = kV - XV - 1,
          yV = iV & lV;
        if (yV < fV ? (KV += GV, iV = yV) : (KV += GV + 1, iV > lV && (iV -= fV)), YV[++LV] = --iV, -1 == iV ? (XV += iV, tV[--eV] = LV) : XV -= iV, !iV)
          do {
            const GV = KV >> 3;
            jV = (VV[GV] | VV[GV + 1] << 8) >> (7 & KV) & 3, KV += 2, LV += jV
          } while (3 == jV)
      }(LV > 255 || XV) && IV(0);
      let AV = 0;
      const TV = (dV >> 1) + (dV >> 3) + 3,
        cV = dV - 1;
      for (let GV = 0; GV <= LV; ++GV) {
        const VV = YV[GV];
        if (VV < 1) wV[GV] = -VV;
        else
          for (RV = 0; RV < VV; ++RV) {
            tV[AV] = GV;
            do {
              AV = AV + TV & cV
            } while (AV >= eV)
          }
      }
      for (AV && IV(0), RV = 0; RV < dV; ++RV) {
        const VV = wV[tV[RV]]++,
          GV = qV[RV] = yV - MV(VV);
        oV[RV] = (VV << GV) - dV
      }
      return [KV + 7 >> 3, {
        b: yV,
        s: tV,
        n: qV,
        t: oV
      }]
    },
    jV = LV(new FV([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    RV = LV(new FV([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    eV = LV(new FV([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    gV = (VV, GV) => {
      const FV = VV.length,
        kV = new lV(FV);
      for (let iV = 0; iV < FV; ++iV) kV[iV] = GV, GV += 1 << VV[iV];
      return kV
    },
    YV = new FV(new lV([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    wV = gV(YV, 0),
    oV = new FV(new lV([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    OV = gV(oV, 3),
    tV = (VV, GV, FV) => {
      const kV = VV.length,
        iV = GV.length,
        lV = VV[kV - 1],
        fV = (1 << FV.b) - 1,
        KV = -FV.b;
      lV || IV(0);
      let yV = 0,
        dV = FV.b,
        XV = (kV << 3) - 8 + MV(lV) - dV,
        LV = -1;
      for (; XV > KV && LV < iV;) {
        const kV = XV >> 3;
        yV = (yV << dV | (VV[kV] | VV[kV + 1] << 8 | VV[kV + 2] << 16) >> (7 & XV)) & fV, GV[++LV] = FV.s[yV], XV -= dV = FV.n[yV]
      }
      XV == KV && LV + 1 == iV || IV(0)
    },
    qV = (VV, GV, FV) => {
      let kV = 6;
      const iV = GV.length + 3 >> 2,
        lV = iV << 1,
        fV = iV + lV;
      tV(VV.subarray(kV, kV += VV[0] | VV[1] << 8), GV.subarray(0, iV), FV), tV(VV.subarray(kV, kV += VV[2] | VV[3] << 8), GV.subarray(iV, lV), FV), tV(VV.subarray(kV, kV += VV[4] | VV[5] << 8), GV.subarray(lV, fV), FV), tV(VV.subarray(kV), GV.subarray(fV), FV)
    },
    AV = (VV, GV, iV) => {
      let lV = GV.b;
      const yV = VV[lV],
        dV = yV >> 1 & 3;
      GV.l = 1 & yV;
      const XV = yV >> 3 | VV[lV + 1] << 5 | VV[lV + 2] << 13,
        gV = (lV += 3) + XV;
      if (1 == dV) {
        if (lV >= VV.length) return;
        return GV.b = lV + 1, iV ? (KV(iV, VV[lV], GV.y, GV.y += XV), iV) : KV(new FV(XV), VV[lV])
      }
      if (!(gV > VV.length)) {
        if (0 == dV) return GV.b = gV, iV ? (iV.set(VV.subarray(lV, gV), GV.y), GV.y += XV, iV) : fV(VV, lV, gV);
        if (2 == dV) {
          const yV = VV[lV],
            dV = 3 & yV,
            XV = yV >> 2 & 3;
          let AV = yV >> 4,
            TV = 0,
            cV = 0;
          dV < 2 ? 1 & XV ? AV |= VV[++lV] << 4 | (2 & XV && VV[++lV] << 12) : AV = yV >> 3 : (cV = XV, XV < 2 ? (AV |= (63 & VV[++lV]) << 4, TV = VV[lV] >> 6 | VV[++lV] << 2) : 2 == XV ? (AV |= VV[++lV] << 4 | (3 & VV[++lV]) << 12, TV = VV[lV] >> 2 | VV[++lV] << 6) : (AV |= VV[++lV] << 4 | (63 & VV[++lV]) << 12, TV = VV[lV] >> 6 | VV[++lV] << 2 | VV[++lV] << 10)), ++lV;
          let pV = iV ? iV.subarray(GV.y, GV.y + GV.m) : new FV(GV.m),
            aV = pV.length - AV;
          if (aV < 0 && IV(0), 0 == dV) pV.set(VV.subarray(lV, lV += AV), aV);
          else if (1 == dV) KV(pV, VV[lV++], aV);
          else {
            let iV = GV.h;
            if (2 == dV) {
              const fV = ((VV, GV) => {
                let iV = 0,
                  lV = -1;
                const fV = new FV(292),
                  yV = VV[GV],
                  dV = fV.subarray(0, 256),
                  XV = fV.subarray(256, 268),
                  jV = new kV(fV.buffer, 268);
                if (yV < 128) {
                  const [FV, kV] = LV(VV, GV + 1, 6), iV = FV << 3, fV = VV[GV += yV];
                  fV || IV(0);
                  let KV = 0,
                    XV = 0,
                    jV = kV.b,
                    RV = jV,
                    eV = (++GV << 3) - 8 + MV(fV);
                  for (; lV > 254 && IV(0), eV -= jV, !(eV < iV);) {
                    let GV = eV >> 3;
                    if (KV += (VV[GV] | VV[GV + 1] << 8) >> (7 & eV) & (1 << jV) - 1, dV[++lV] = kV.s[KV], eV -= RV, eV < iV) break;
                    GV = eV >> 3, XV += (VV[GV] | VV[GV + 1] << 8) >> (7 & eV) & (1 << RV) - 1, dV[++lV] = kV.s[XV], jV = kV.n[KV], KV = kV.t[KV], RV = kV.n[XV], XV = kV.t[XV]
                  }++lV > 255 && IV(0)
                } else {
                  for (lV = yV - 127; iV < lV; iV += 2) {
                    const FV = VV[++GV];
                    dV[iV] = FV >> 4, dV[iV + 1] = 15 & FV
                  }++GV
                }
                let RV = 0;
                for (iV = 0; iV < lV; ++iV) {
                  const VV = dV[iV];
                  VV > 11 && IV(0), RV += VV && 1 << VV - 1
                }
                const eV = MV(RV) + 1,
                  gV = 1 << eV,
                  YV = gV - RV;
                for (YV & YV - 1 && IV(0), dV[lV++] = MV(YV) + 1, iV = 0; iV < lV; ++iV) {
                  const VV = dV[iV];
                  ++XV[dV[iV] = VV && eV + 1 - VV]
                }
                const wV = new FV(gV << 1),
                  oV = wV.subarray(0, gV),
                  OV = wV.subarray(gV);
                for (jV[eV] = 0, iV = eV; iV > 0; --iV) {
                  const VV = jV[iV];
                  KV(OV, iV, VV, jV[iV - 1] = VV + XV[iV] * (1 << eV - iV))
                }
                for (jV[0] != gV && IV(0), iV = 0; iV < lV; ++iV) {
                  const VV = dV[iV];
                  if (VV) {
                    const GV = jV[VV];
                    KV(oV, iV, GV, jV[VV] = GV + (1 << eV - VV))
                  }
                }
                return [GV, {
                  n: OV,
                  b: eV,
                  s: oV
                }]
              })(VV, lV);
              TV += lV - (lV = fV[0]), GV.h = iV = fV[1]
            } else iV || IV(0);
            (cV ? qV : tV)(VV.subarray(lV, lV += TV), pV.subarray(aV), iV)
          }
          let BV = VV[lV++];
          if (BV) {
            255 == BV ? BV = 32512 + (VV[lV++] | VV[lV++] << 8) : BV > 127 && (BV = BV - 128 << 8 | VV[lV++]);
            const KV = VV[lV++];
            3 & KV && IV(0);
            const yV = [RV, eV, jV];
            for (let iV = 2; iV > -1; --iV) {
              const fV = KV >> 2 + (iV << 1) & 3;
              if (1 == fV) {
                const GV = new FV([0, 0, VV[lV++]]);
                yV[iV] = {
                  s: GV.subarray(2, 3),
                  n: GV.subarray(0, 1),
                  t: new kV(GV.buffer, 0, 1),
                  b: 0
                }
              } else 2 == fV ? [lV, yV[iV]] = LV(VV, lV, 9 - (1 & iV)) : 3 == fV && (GV.t || IV(0), yV[iV] = GV.t[iV])
            }
            const [dV, XV, tV] = GV.t = yV, qV = VV[gV - 1];
            qV || IV(0);
            let AV = (gV << 3) - 8 + MV(qV) - tV.b,
              TV = AV >> 3,
              cV = 0,
              mV = (VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << tV.b) - 1;
            TV = (AV -= XV.b) >> 3;
            let DV = (VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << XV.b) - 1;
            TV = (AV -= dV.b) >> 3;
            let CV = (VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << dV.b) - 1;
            for (++BV; --BV;) {
              const FV = tV.s[mV],
                kV = tV.n[mV],
                iV = dV.s[CV],
                lV = dV.n[CV],
                fV = XV.s[DV],
                KV = XV.n[DV];
              TV = (AV -= fV) >> 3;
              const yV = 1 << fV;
              let MV = yV + ((VV[TV] | VV[TV + 1] << 8 | VV[TV + 2] << 16 | VV[TV + 3] << 24) >>> (7 & AV) & yV - 1);
              TV = (AV -= oV[iV]) >> 3;
              let LV = OV[iV] + ((VV[TV] | VV[TV + 1] << 8 | VV[TV + 2] << 16) >> (7 & AV) & (1 << oV[iV]) - 1);
              TV = (AV -= YV[FV]) >> 3;
              const jV = wV[FV] + ((VV[TV] | VV[TV + 1] << 8 | VV[TV + 2] << 16) >> (7 & AV) & (1 << YV[FV]) - 1);
              if ((AV < 0 || aV + jV > pV.length || cV + jV + LV > pV.length) && IV(0), TV = (AV -= kV) >> 3, mV = tV.t[mV] + ((VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << kV) - 1), TV = (AV -= lV) >> 3, CV = dV.t[CV] + ((VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << lV) - 1), TV = (AV -= KV) >> 3, DV = XV.t[DV] + ((VV[TV] | VV[TV + 1] << 8) >> (7 & AV) & (1 << KV) - 1), MV > 3) GV.o[2] = GV.o[1], GV.o[1] = GV.o[0], GV.o[0] = MV -= 3;
              else {
                const VV = MV - (0 != jV);
                VV ? (MV = 3 == VV ? GV.o[0] - 1 : GV.o[VV], VV > 1 && (GV.o[2] = GV.o[1]), GV.o[1] = GV.o[0], GV.o[0] = MV) : MV = GV.o[0]
              }
              for (let VV = 0; VV < jV; ++VV) pV[cV + VV] = pV[aV + VV];
              cV += jV, aV += jV;
              let RV = cV - MV;
              if (RV < 0) {
                let VV = -RV;
                const FV = GV.e + RV;
                FV < 0 && IV(4), VV > LV && (VV = LV);
                for (let kV = 0; kV < VV; ++kV) pV[cV + kV] = GV.w[FV + kV];
                cV += VV, LV -= VV, RV = 0
              }
              for (let VV = 0; VV < LV; ++VV) pV[cV + VV] = pV[RV + VV];
              cV += LV
            }
            if (cV != aV)
              for (; aV < pV.length;) pV[cV++] = pV[aV++];
            else cV = pV.length;
            iV ? GV.y += cV : pV = fV(pV, 0, cV)
          } else if (iV) {
            if (GV.y += AV, aV)
              for (let VV = 0; VV < AV; ++VV) pV[VV] = pV[aV + VV]
          } else aV && (pV = fV(pV, aV));
          return GV.b = gV, pV
        }
        IV(2)
      }
    };
  class TV {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(VV) {
      this.size = VV
    }
    push(VV) {
      if (this.done) return;
      if (this.parts.push(VV), this.held += VV.length, this.held < this.needed) return;
      const GV = ((VV, GV) => {
        if (1 == VV.length) return VV[0];
        const kV = new FV(GV);
        for (let FV = 0, iV = 0; FV < VV.length; ++FV) {
          const GV = VV[FV];
          kV.set(GV, iV), iV += GV.length
        }
        return kV
      })(this.parts, this.held);
      let kV = this.st;
      if (!kV) {
        const VV = XV(GV, new FV(0));
        "number" != typeof VV && VV.u === this.size || IV(0, `not a zstd frame of ${this.size} bytes`), kV = this.st = XV(GV, 1), kV.e = 0, this.output = kV.w
      }
      for (;;) {
        const VV = GV.length - kV.b;
        if (VV < 3) {
          this.needed = 3;
          break
        }
        const FV = GV[kV.b],
          iV = FV >> 1 & 3;
        3 == iV && IV(2);
        const lV = FV >> 3 | GV[kV.b + 1] << 5 | GV[kV.b + 2] << 13;
        lV > kV.m && IV(0), 0 == iV && kV.y + lV > kV.u && IV(0);
        const fV = 1 == iV ? 4 : 3 + lV;
        if (VV < fV) {
          this.needed = fV;
          break
        }
        if (AV(GV, kV, kV.w) || IV(5), kV.e = kV.y, (kV.y > kV.u || kV.l && kV.y != kV.u) && IV(0), kV.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = kV.y;
      const iV = GV.subarray(kV.b);
      this.parts = iV.length ? [iV] : [], this.held = iV.length, kV.b = 0
    }
  }
  class cV {
    post;
    href = "";
    pX = null;
    given = 0;
    stopped = !1;
    constructor(VV) {
      this.post = VV
    }
    take(GV) {
      if (!this.stopped) try {
        this.answer(GV)
      } catch (FV) {
        this.stop(FV instanceof RangeError ? `out of memory decoding ${this.href}: ${VV(FV)}` : `${this.href} did not decode: ${VV(FV)}`)
      }
    }
    answer(VV) {
      if (null === this.pX) {
        const [GV, FV] = VV;
        return this.href = GV, void(this.pX = new TV(FV))
      }
      if (null === VV) return void this.stop(`${this.href} ended before its module did`);
      const GV = this.pX;
      GV.push(VV);
      const {
        output: FV,
        decoded: kV
      } = GV;
      if (null !== FV && kV > this.given) {
        const VV = FV.slice(this.given, kV).buffer;
        this.given = kV, this.post(VV, [VV])
      }
      GV.done && this.stop(!0)
    }
    stop(VV) {
      this.stopped = !0, this.post(VV)
    }
  }
  const pV = globalThis.WorkerGlobalScope;
  if (void 0 !== pV && globalThis instanceof pV) {
    const VV = globalThis,
      GV = new cV((function(GV) {
        let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        VV.postMessage(GV, FV)
      }));
    VV.addEventListener("message", (VV => {
      let {
        data: FV
      } = VV;
      GV.take(FV)
    }))
  }
})();