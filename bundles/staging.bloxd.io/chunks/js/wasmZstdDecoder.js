(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var KK = __webpack_require__.u,
        wK = __webpack_require__.e,
        iK = {},
        pK = {};
      __webpack_require__.u = function(wK) {
        return KK(wK) + (iK.hasOwnProperty(wK) ? "?" + iK[wK] : "")
      }, __webpack_require__.e = function(aK) {
        return wK(aK).catch((function(wK) {
          var AK = pK.hasOwnProperty(aK) ? pK[aK] : 4;
          if (AK < 1) {
            var XK = KK(aK);
            if (wK.message = "Loading chunk " + aK + " failed after 4 retries.\n(" + XK + ")", wK.request = XK, iK[aK] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pK[aK]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wK.code) {
              var VK = __webpack_require__.miniCssF(aK);
              wK.message = wK.message.replace("Loading chunk", "Loading CSS chunk").replace(XK, VK), wK.request = VK, "function" === typeof reportError ? reportError(wK) : console.error(wK);
              var rK = [];
              return __webpack_require__.f.j(aK, rK), Promise.all(rK)
            }
            throw wK
          }
          return new Promise((function(KK) {
            var wK = 4 - AK + 1;
            setTimeout((function() {
              var wK = "cache-bust=" + Date.now();
              iK[aK] = wK, pK[aK] = AK - 1, KK(__webpack_require__.e(aK))
            }), function(KK) {
              return 500 * Math.pow(2, KK)
            }(wK))
          }))
        }))
      }
    }
  })();

  function KK(KK) {
    return KK instanceof Error ? KK.message : String(KK)
  }
  const wK = ArrayBuffer,
    iK = Uint8Array,
    pK = Uint16Array,
    aK = Int16Array,
    AK = Int32Array,
    XK = (KK, wK, pK) => {
      if (iK.prototype.slice) return iK.prototype.slice.call(KK, wK, pK);
      (null == wK || wK < 0) && (wK = 0), (null == pK || pK > KK.length) && (pK = KK.length);
      const aK = new iK(pK - wK);
      return aK.set(KK.subarray(wK, pK)), aK
    },
    VK = (KK, wK, pK, aK) => {
      if (iK.prototype.fill) return iK.prototype.fill.call(KK, wK, pK, aK);
      for ((null == pK || pK < 0) && (pK = 0), (null == aK || aK > KK.length) && (aK = KK.length); pK < aK; ++pK) KK[pK] = wK;
      return KK
    },
    rK = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    QK = (KK, wK, iK) => {
      const pK = new Error(wK || rK[KK]);
      if (pK.code = KK, Error.captureStackTrace && Error.captureStackTrace(pK, QK), !iK) throw pK;
      return pK
    },
    WK = (KK, wK, iK) => {
      let pK = 0,
        aK = 0;
      for (; pK < iK; ++pK) aK |= KK[wK++] << (pK << 3);
      return aK
    },
    UK = (KK, wK) => {
      const pK = KK[0] | KK[1] << 8 | KK[2] << 16;
      if (3126568 == pK && 253 == KK[3]) {
        const pK = KK[4],
          aK = pK >> 5 & 1,
          XK = pK >> 2 & 1,
          VK = 3 & pK,
          rK = pK >> 6;
        8 & pK && QK(0);
        let UK = 6 - aK;
        const vK = 3 == VK ? 4 : VK,
          sK = WK(KK, UK, vK);
        UK += vK;
        const jK = rK ? 1 << rK : aK,
          tK = WK(KK, UK, jK) + (1 == rK && 256);
        let RK = tK;
        if (!aK) {
          const wK = 1 << 10 + (KK[5] >> 3);
          RK = wK + (wK >> 3) * (7 & KK[5])
        }
        RK > 2145386496 && QK(1);
        const cK = new iK((1 == wK ? tK || RK : wK ? 0 : RK) + 12);
        return cK[0] = 1, cK[4] = 4, cK[8] = 8, {
          b: UK + jK,
          y: 0,
          l: 0,
          d: sK,
          w: wK && 1 != wK ? wK : cK.subarray(12),
          e: RK,
          o: new AK(cK.buffer, 0, 3),
          u: tK,
          c: XK,
          m: Math.min(131072, RK)
        }
      }
      if (25481893 == (pK >> 4 | KK[3] << 20)) return 8 + (((aK = KK)[XK = 4] | aK[XK + 1] << 8 | aK[XK + 2] << 16 | aK[XK + 3] << 24) >>> 0);
      var aK, XK;
      QK(0)
    },
    vK = KK => {
      let wK = 0;
      for (; 1 << wK <= KK; ++wK);
      return wK - 1
    },
    sK = (KK, AK, XK) => {
      let VK = 4 + (AK << 3);
      const rK = 5 + (15 & KK[AK]);
      rK > XK && QK(3);
      const WK = 1 << rK;
      let UK = WK,
        sK = -1,
        jK = -1,
        tK = -1,
        RK = WK;
      const cK = new wK(512 + (WK << 2)),
        PK = new aK(cK, 0, 256),
        uK = new pK(cK, 0, 256),
        YK = new pK(cK, 512, WK),
        qK = 512 + (WK << 1),
        gK = new iK(cK, qK, WK),
        IK = new iK(cK, qK + WK);
      for (; sK < 255 && UK > 0;) {
        const wK = vK(UK + 1),
          iK = VK >> 3,
          pK = (1 << wK + 1) - 1;
        let aK = (KK[iK] | KK[iK + 1] << 8 | KK[iK + 2] << 16) >> (7 & VK) & pK;
        const AK = (1 << wK) - 1,
          XK = pK - UK - 1,
          rK = aK & AK;
        if (rK < XK ? (VK += wK, aK = rK) : (VK += wK + 1, aK > AK && (aK -= XK)), PK[++sK] = --aK, -1 == aK ? (UK += aK, gK[--RK] = sK) : UK -= aK, !aK)
          do {
            const wK = VK >> 3;
            jK = (KK[wK] | KK[wK + 1] << 8) >> (7 & VK) & 3, VK += 2, sK += jK
          } while (3 == jK)
      }(sK > 255 || UK) && QK(0);
      let LK = 0;
      const HK = (WK >> 1) + (WK >> 3) + 3,
        hK = WK - 1;
      for (let wK = 0; wK <= sK; ++wK) {
        const KK = PK[wK];
        if (KK < 1) uK[wK] = -KK;
        else
          for (tK = 0; tK < KK; ++tK) {
            gK[LK] = wK;
            do {
              LK = LK + HK & hK
            } while (LK >= RK)
          }
      }
      for (LK && QK(0), tK = 0; tK < WK; ++tK) {
        const KK = uK[gK[tK]]++,
          wK = IK[tK] = rK - vK(KK);
        YK[tK] = (KK << wK) - WK
      }
      return [VK + 7 >> 3, {
        b: rK,
        s: gK,
        n: IK,
        t: YK
      }]
    },
    jK = sK(new iK([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    tK = sK(new iK([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    RK = sK(new iK([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    cK = (KK, wK) => {
      const iK = KK.length,
        pK = new AK(iK);
      for (let aK = 0; aK < iK; ++aK) pK[aK] = wK, wK += 1 << KK[aK];
      return pK
    },
    PK = new iK(new AK([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    uK = cK(PK, 0),
    YK = new iK(new AK([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    qK = cK(YK, 3),
    gK = (KK, wK, iK) => {
      const pK = KK.length,
        aK = wK.length,
        AK = KK[pK - 1],
        XK = (1 << iK.b) - 1,
        VK = -iK.b;
      AK || QK(0);
      let rK = 0,
        WK = iK.b,
        UK = (pK << 3) - 8 + vK(AK) - WK,
        sK = -1;
      for (; UK > VK && sK < aK;) {
        const pK = UK >> 3;
        rK = (rK << WK | (KK[pK] | KK[pK + 1] << 8 | KK[pK + 2] << 16) >> (7 & UK)) & XK, wK[++sK] = iK.s[rK], UK -= WK = iK.n[rK]
      }
      UK == VK && sK + 1 == aK || QK(0)
    },
    IK = (KK, wK, iK) => {
      let pK = 6;
      const aK = wK.length + 3 >> 2,
        AK = aK << 1,
        XK = aK + AK;
      gK(KK.subarray(pK, pK += KK[0] | KK[1] << 8), wK.subarray(0, aK), iK), gK(KK.subarray(pK, pK += KK[2] | KK[3] << 8), wK.subarray(aK, AK), iK), gK(KK.subarray(pK, pK += KK[4] | KK[5] << 8), wK.subarray(AK, XK), iK), gK(KK.subarray(pK), wK.subarray(XK), iK)
    },
    LK = (KK, wK, aK) => {
      let AK = wK.b;
      const rK = KK[AK],
        WK = rK >> 1 & 3;
      wK.l = 1 & rK;
      const UK = rK >> 3 | KK[AK + 1] << 5 | KK[AK + 2] << 13,
        cK = (AK += 3) + UK;
      if (1 == WK) {
        if (AK >= KK.length) return;
        return wK.b = AK + 1, aK ? (VK(aK, KK[AK], wK.y, wK.y += UK), aK) : VK(new iK(UK), KK[AK])
      }
      if (!(cK > KK.length)) {
        if (0 == WK) return wK.b = cK, aK ? (aK.set(KK.subarray(AK, cK), wK.y), wK.y += UK, aK) : XK(KK, AK, cK);
        if (2 == WK) {
          const rK = KK[AK],
            WK = 3 & rK,
            UK = rK >> 2 & 3;
          let LK = rK >> 4,
            HK = 0,
            hK = 0;
          WK < 2 ? 1 & UK ? LK |= KK[++AK] << 4 | (2 & UK && KK[++AK] << 12) : LK = rK >> 3 : (hK = UK, UK < 2 ? (LK |= (63 & KK[++AK]) << 4, HK = KK[AK] >> 6 | KK[++AK] << 2) : 2 == UK ? (LK |= KK[++AK] << 4 | (3 & KK[++AK]) << 12, HK = KK[AK] >> 2 | KK[++AK] << 6) : (LK |= KK[++AK] << 4 | (63 & KK[++AK]) << 12, HK = KK[AK] >> 6 | KK[++AK] << 2 | KK[++AK] << 10)), ++AK;
          let NK = aK ? aK.subarray(wK.y, wK.y + wK.m) : new iK(wK.m),
            bK = NK.length - LK;
          if (bK < 0 && QK(0), 0 == WK) NK.set(KK.subarray(AK, AK += LK), bK);
          else if (1 == WK) VK(NK, KK[AK++], bK);
          else {
            let aK = wK.h;
            if (2 == WK) {
              const XK = ((KK, wK) => {
                let aK = 0,
                  AK = -1;
                const XK = new iK(292),
                  rK = KK[wK],
                  WK = XK.subarray(0, 256),
                  UK = XK.subarray(256, 268),
                  jK = new pK(XK.buffer, 268);
                if (rK < 128) {
                  const [iK, pK] = sK(KK, wK + 1, 6), aK = iK << 3, XK = KK[wK += rK];
                  XK || QK(0);
                  let VK = 0,
                    UK = 0,
                    jK = pK.b,
                    tK = jK,
                    RK = (++wK << 3) - 8 + vK(XK);
                  for (; AK > 254 && QK(0), RK -= jK, !(RK < aK);) {
                    let wK = RK >> 3;
                    if (VK += (KK[wK] | KK[wK + 1] << 8) >> (7 & RK) & (1 << jK) - 1, WK[++AK] = pK.s[VK], RK -= tK, RK < aK) break;
                    wK = RK >> 3, UK += (KK[wK] | KK[wK + 1] << 8) >> (7 & RK) & (1 << tK) - 1, WK[++AK] = pK.s[UK], jK = pK.n[VK], VK = pK.t[VK], tK = pK.n[UK], UK = pK.t[UK]
                  }++AK > 255 && QK(0)
                } else {
                  for (AK = rK - 127; aK < AK; aK += 2) {
                    const iK = KK[++wK];
                    WK[aK] = iK >> 4, WK[aK + 1] = 15 & iK
                  }++wK
                }
                let tK = 0;
                for (aK = 0; aK < AK; ++aK) {
                  const KK = WK[aK];
                  KK > 11 && QK(0), tK += KK && 1 << KK - 1
                }
                const RK = vK(tK) + 1,
                  cK = 1 << RK,
                  PK = cK - tK;
                for (PK & PK - 1 && QK(0), WK[AK++] = vK(PK) + 1, aK = 0; aK < AK; ++aK) {
                  const KK = WK[aK];
                  ++UK[WK[aK] = KK && RK + 1 - KK]
                }
                const uK = new iK(cK << 1),
                  YK = uK.subarray(0, cK),
                  qK = uK.subarray(cK);
                for (jK[RK] = 0, aK = RK; aK > 0; --aK) {
                  const KK = jK[aK];
                  VK(qK, aK, KK, jK[aK - 1] = KK + UK[aK] * (1 << RK - aK))
                }
                for (jK[0] != cK && QK(0), aK = 0; aK < AK; ++aK) {
                  const KK = WK[aK];
                  if (KK) {
                    const wK = jK[KK];
                    VK(YK, aK, wK, jK[KK] = wK + (1 << RK - KK))
                  }
                }
                return [wK, {
                  n: qK,
                  b: RK,
                  s: YK
                }]
              })(KK, AK);
              HK += AK - (AK = XK[0]), wK.h = aK = XK[1]
            } else aK || QK(0);
            (hK ? IK : gK)(KK.subarray(AK, AK += HK), NK.subarray(bK), aK)
          }
          let CK = KK[AK++];
          if (CK) {
            255 == CK ? CK = 32512 + (KK[AK++] | KK[AK++] << 8) : CK > 127 && (CK = CK - 128 << 8 | KK[AK++]);
            const VK = KK[AK++];
            3 & VK && QK(0);
            const rK = [tK, RK, jK];
            for (let aK = 2; aK > -1; --aK) {
              const XK = VK >> 2 + (aK << 1) & 3;
              if (1 == XK) {
                const wK = new iK([0, 0, KK[AK++]]);
                rK[aK] = {
                  s: wK.subarray(2, 3),
                  n: wK.subarray(0, 1),
                  t: new pK(wK.buffer, 0, 1),
                  b: 0
                }
              } else 2 == XK ? [AK, rK[aK]] = sK(KK, AK, 9 - (1 & aK)) : 3 == XK && (wK.t || QK(0), rK[aK] = wK.t[aK])
            }
            const [WK, UK, gK] = wK.t = rK, IK = KK[cK - 1];
            IK || QK(0);
            let LK = (cK << 3) - 8 + vK(IK) - gK.b,
              HK = LK >> 3,
              hK = 0,
              DK = (KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << gK.b) - 1;
            HK = (LK -= UK.b) >> 3;
            let JK = (KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << UK.b) - 1;
            HK = (LK -= WK.b) >> 3;
            let MK = (KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << WK.b) - 1;
            for (++CK; --CK;) {
              const iK = gK.s[DK],
                pK = gK.n[DK],
                aK = WK.s[MK],
                AK = WK.n[MK],
                XK = UK.s[JK],
                VK = UK.n[JK];
              HK = (LK -= XK) >> 3;
              const rK = 1 << XK;
              let vK = rK + ((KK[HK] | KK[HK + 1] << 8 | KK[HK + 2] << 16 | KK[HK + 3] << 24) >>> (7 & LK) & rK - 1);
              HK = (LK -= YK[aK]) >> 3;
              let sK = qK[aK] + ((KK[HK] | KK[HK + 1] << 8 | KK[HK + 2] << 16) >> (7 & LK) & (1 << YK[aK]) - 1);
              HK = (LK -= PK[iK]) >> 3;
              const jK = uK[iK] + ((KK[HK] | KK[HK + 1] << 8 | KK[HK + 2] << 16) >> (7 & LK) & (1 << PK[iK]) - 1);
              if ((LK < 0 || bK + jK > NK.length || hK + jK + sK > NK.length) && QK(0), HK = (LK -= pK) >> 3, DK = gK.t[DK] + ((KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << pK) - 1), HK = (LK -= AK) >> 3, MK = WK.t[MK] + ((KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << AK) - 1), HK = (LK -= VK) >> 3, JK = UK.t[JK] + ((KK[HK] | KK[HK + 1] << 8) >> (7 & LK) & (1 << VK) - 1), vK > 3) wK.o[2] = wK.o[1], wK.o[1] = wK.o[0], wK.o[0] = vK -= 3;
              else {
                const KK = vK - (0 != jK);
                KK ? (vK = 3 == KK ? wK.o[0] - 1 : wK.o[KK], KK > 1 && (wK.o[2] = wK.o[1]), wK.o[1] = wK.o[0], wK.o[0] = vK) : vK = wK.o[0]
              }
              for (let KK = 0; KK < jK; ++KK) NK[hK + KK] = NK[bK + KK];
              hK += jK, bK += jK;
              let tK = hK - vK;
              if (tK < 0) {
                let KK = -tK;
                const iK = wK.e + tK;
                iK < 0 && QK(4), KK > sK && (KK = sK);
                for (let pK = 0; pK < KK; ++pK) NK[hK + pK] = wK.w[iK + pK];
                hK += KK, sK -= KK, tK = 0
              }
              for (let KK = 0; KK < sK; ++KK) NK[hK + KK] = NK[tK + KK];
              hK += sK
            }
            if (hK != bK)
              for (; bK < NK.length;) NK[hK++] = NK[bK++];
            else hK = NK.length;
            aK ? wK.y += hK : NK = XK(NK, 0, hK)
          } else if (aK) {
            if (wK.y += LK, bK)
              for (let KK = 0; KK < LK; ++KK) NK[KK] = NK[bK + KK]
          } else bK && (NK = XK(NK, bK));
          return wK.b = cK, NK
        }
        QK(2)
      }
    };
  class HK {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(KK) {
      this.size = KK
    }
    push(KK) {
      if (this.done) return;
      if (this.parts.push(KK), this.held += KK.length, this.held < this.needed) return;
      const wK = ((KK, wK) => {
        if (1 == KK.length) return KK[0];
        const pK = new iK(wK);
        for (let iK = 0, aK = 0; iK < KK.length; ++iK) {
          const wK = KK[iK];
          pK.set(wK, aK), aK += wK.length
        }
        return pK
      })(this.parts, this.held);
      let pK = this.st;
      if (!pK) {
        const KK = UK(wK, new iK(0));
        "number" != typeof KK && KK.u === this.size || QK(0, `not a zstd frame of ${this.size} bytes`), pK = this.st = UK(wK, 1), pK.e = 0, this.output = pK.w
      }
      for (;;) {
        const KK = wK.length - pK.b;
        if (KK < 3) {
          this.needed = 3;
          break
        }
        const iK = wK[pK.b],
          aK = iK >> 1 & 3;
        3 == aK && QK(2);
        const AK = iK >> 3 | wK[pK.b + 1] << 5 | wK[pK.b + 2] << 13;
        AK > pK.m && QK(0), 0 == aK && pK.y + AK > pK.u && QK(0);
        const XK = 1 == aK ? 4 : 3 + AK;
        if (KK < XK) {
          this.needed = XK;
          break
        }
        if (LK(wK, pK, pK.w) || QK(5), pK.e = pK.y, (pK.y > pK.u || pK.l && pK.y != pK.u) && QK(0), pK.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = pK.y;
      const aK = wK.subarray(pK.b);
      this.parts = aK.length ? [aK] : [], this.held = aK.length, pK.b = 0
    }
  }
  class hK {
    post;
    href = "";
    ZU = null;
    given = 0;
    stopped = !1;
    constructor(KK) {
      this.post = KK
    }
    take(wK) {
      if (!this.stopped) try {
        this.answer(wK)
      } catch (iK) {
        this.stop(iK instanceof RangeError ? `out of memory decoding ${this.href}: ${KK(iK)}` : `${this.href} did not decode: ${KK(iK)}`)
      }
    }
    answer(KK) {
      if (null === this.ZU) {
        const [wK, iK] = KK;
        return this.href = wK, void(this.ZU = new HK(iK))
      }
      if (null === KK) return void this.stop(`${this.href} ended before its module did`);
      const wK = this.ZU;
      wK.push(KK);
      const {
        output: iK,
        decoded: pK
      } = wK;
      if (null !== iK && pK > this.given) {
        const KK = iK.slice(this.given, pK).buffer;
        this.given = pK, this.post(KK, [KK])
      }
      wK.done && this.stop(!0)
    }
    stop(KK) {
      this.stopped = !0, this.post(KK)
    }
  }
  const NK = globalThis.WorkerGlobalScope;
  if (void 0 !== NK && globalThis instanceof NK) {
    const KK = globalThis,
      wK = new hK((function(wK) {
        let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        KK.postMessage(wK, iK)
      }));
    KK.addEventListener("message", (KK => {
      let {
        data: iK
      } = KK;
      wK.take(iK)
    }))
  }
})();