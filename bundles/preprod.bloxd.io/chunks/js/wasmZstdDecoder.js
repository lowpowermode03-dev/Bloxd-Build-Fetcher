(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        pU = __webpack_require__.e,
        aU = {},
        EU = {},
        cU = function(UU) {
          return 500 * Math.pow(2, UU) * (.75 + .5 * Math.random())
        },
        XU = function(UU) {
          return (403 === UU.status || 429 === UU.status || UU.status >= 500) && UU.headers.has("cf-ray")
        },
        dU = __webpack_require__.miniCssF;
      dU && (__webpack_require__.miniCssF = function(UU) {
        return dU(UU) + (aU.hasOwnProperty(UU) ? "?" + aU[UU] : "")
      });
      var HU = {},
        sU = [],
        hU = null,
        DU = 0;

      function AU() {
        return "cache-bust=" + (DU = Math.max(Date.now(), DU + 1))
      }
      var vU = {};

      function nU(UU) {
        var pU = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return vU[UU] === pU ? AU() : (vU[UU] = pU, pU)
      }

      function MU(UU) {
        return new Promise((function(pU) {
          setTimeout(pU, UU)
        }))
      }

      function KU(UU) {
        var pU = fetch(__webpack_require__.p + UU + "?" + AU(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(UU) {
          return XU(UU) ? "refused" : UU.ok ? "served" : 404 === UU.status ? "gone" : "answered " + UU.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([pU, MU(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function VU(UU) {
        if (sU.push(UU), !hU) {
          var pU = Date.now(),
            aU = 0,
            EU = 0,
            cU = function() {
              var UU = Date.now() - pU;
              return MU(Math.min(Math.max(UU / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return KU(sU[aU++ % sU.length])
              })).then((function(UU) {
                return EU = "unanswered" === UU ? EU + 1 : 0, ("refused" === UU || 1 === EU) && Date.now() - pU < 3e5 ? cU() : (sU = [], hU = null, UU)
              }))
            };
          hU = cU()
        }
        return hU
      }

      function bU(UU, pU) {
        var aU = [];
        return __webpack_require__.f[UU] && __webpack_require__.f[UU](pU, aU), Promise.all(aU)
      }

      function CU(pU, EU, cU) {
        var XU = pU + EU;
        if (HU[XU]) return HU[XU];
        var sU = "miniCss" === pU,
          hU = Date.now(),
          DU = 0,
          vU = !1,
          CU = function(cU) {
            var HU = sU ? dU(EU) : UU(EU);
            return KU(HU).then((function(UU) {
              var dU = ("refused" === UU || vU && "unanswered" === UU) && Date.now() - hU < 3e5;
              if (!dU && !("served" === UU && DU++ < 2)) throw cU.message = "Loading " + (sU ? "CSS " : "") + "chunk " + EU + " failed after 4 retries.\n(" + HU + ") " + UU, cU.request = HU, aU[EU] = AU(), cU;
              dU && (DU = 0, self.refusedChunks = (self.refusedChunks || 0) + (sU ? 0 : 1));
              var KU = hU + 3e5 - Date.now();
              return (dU ? Promise.race([VU(HU), MU(KU)]) : Promise.resolve()).then((function(UU) {
                return dU && (vU = "unanswered" !== UU), MU(1e3 + 2e3 * Math.random())
              })).then((function() {
                return dU && !sU && self.refusedChunks--, aU[EU] = nU(XU), bU(pU, EU).catch(CU)
              }))
            }))
          },
          rU = function() {
            delete HU[XU]
          };
        return HU[XU] = (cU ? Promise.reject(cU) : bU(pU, EU)).catch(CU), HU[XU].then(rU, rU), HU[XU]
      }

      function rU(UU, pU) {
        aU[UU] = AU(), setTimeout((function() {
          delete EU[UU]
        }), 0);
        var cU = "CSS_CHUNK_LOAD_FAILED" === pU.code,
          XU = CU("j", UU, cU ? void 0 : pU);
        return CU("miniCss", UU, cU ? pU : void 0).catch((function(UU) {
          XU.then((function() {
            "function" === typeof reportError ? reportError(UU) : console.error(UU)
          }), (function() {}))
        })), XU
      }
      __webpack_require__.u = function(pU) {
        return UU(pU) + (aU.hasOwnProperty(pU) ? "?" + aU[pU] : "")
      }, __webpack_require__.e = function(XU) {
        return pU(XU).catch((function(pU) {
          var dU = EU.hasOwnProperty(XU) ? EU[XU] : 4;
          if (dU < 1) {
            var HU = UU(XU);
            return pU.message = "Loading chunk " + XU + " failed after 4 retries.\n(" + HU + ")", pU.request = HU, rU(XU, pU)
          }
          return new Promise((function(UU) {
            var pU = 4 - dU + 1;
            setTimeout((function() {
              var pU = AU();
              aU[XU] = pU, EU[XU] = dU - 1, UU(__webpack_require__.e(XU))
            }), cU(pU))
          }))
        }))
      }
    }
  })();

  function UU(UU) {
    return UU instanceof Error ? UU.message : String(UU)
  }
  const pU = ArrayBuffer,
    aU = Uint8Array,
    EU = Uint16Array,
    cU = Int16Array,
    XU = Int32Array,
    dU = (UU, pU, EU) => {
      if (aU.prototype.slice) return aU.prototype.slice.call(UU, pU, EU);
      (null == pU || pU < 0) && (pU = 0), (null == EU || EU > UU.length) && (EU = UU.length);
      const cU = new aU(EU - pU);
      return cU.set(UU.subarray(pU, EU)), cU
    },
    HU = (UU, pU, EU, cU) => {
      if (aU.prototype.fill) return aU.prototype.fill.call(UU, pU, EU, cU);
      for ((null == EU || EU < 0) && (EU = 0), (null == cU || cU > UU.length) && (cU = UU.length); EU < cU; ++EU) UU[EU] = pU;
      return UU
    },
    sU = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    hU = (UU, pU, aU) => {
      const EU = new Error(pU || sU[UU]);
      if (EU.code = UU, Error.captureStackTrace && Error.captureStackTrace(EU, hU), !aU) throw EU;
      return EU
    },
    DU = (UU, pU, aU) => {
      let EU = 0,
        cU = 0;
      for (; EU < aU; ++EU) cU |= UU[pU++] << (EU << 3);
      return cU
    },
    vU = (UU, pU) => {
      const EU = UU[0] | UU[1] << 8 | UU[2] << 16;
      if (3126568 == EU && 253 == UU[3]) {
        const EU = UU[4],
          cU = EU >> 5 & 1,
          dU = EU >> 2 & 1,
          HU = 3 & EU,
          sU = EU >> 6;
        8 & EU && hU(0);
        let vU = 6 - cU;
        const AU = 3 == HU ? 4 : HU,
          nU = DU(UU, vU, AU);
        vU += AU;
        const MU = sU ? 1 << sU : cU,
          KU = DU(UU, vU, MU) + (1 == sU && 256);
        let VU = KU;
        if (!cU) {
          const pU = 1 << 10 + (UU[5] >> 3);
          VU = pU + (pU >> 3) * (7 & UU[5])
        }
        VU > 2145386496 && hU(1);
        const bU = new aU((1 == pU ? KU || VU : pU ? 0 : VU) + 12);
        return bU[0] = 1, bU[4] = 4, bU[8] = 8, {
          b: vU + MU,
          y: 0,
          l: 0,
          d: nU,
          w: pU && 1 != pU ? pU : bU.subarray(12),
          e: VU,
          o: new XU(bU.buffer, 0, 3),
          u: KU,
          c: dU,
          m: Math.min(131072, VU)
        }
      }
      if (25481893 == (EU >> 4 | UU[3] << 20)) return 8 + (((cU = UU)[dU = 4] | cU[dU + 1] << 8 | cU[dU + 2] << 16 | cU[dU + 3] << 24) >>> 0);
      var cU, dU;
      hU(0)
    },
    AU = UU => {
      let pU = 0;
      for (; 1 << pU <= UU; ++pU);
      return pU - 1
    },
    nU = (UU, XU, dU) => {
      let HU = 4 + (XU << 3);
      const sU = 5 + (15 & UU[XU]);
      sU > dU && hU(3);
      const DU = 1 << sU;
      let vU = DU,
        nU = -1,
        MU = -1,
        KU = -1,
        VU = DU;
      const bU = new pU(512 + (DU << 2)),
        CU = new cU(bU, 0, 256),
        rU = new EU(bU, 0, 256),
        TU = new EU(bU, 512, DU),
        fU = 512 + (DU << 1),
        WU = new aU(bU, fU, DU),
        qU = new aU(bU, fU + DU);
      for (; nU < 255 && vU > 0;) {
        const pU = AU(vU + 1),
          aU = HU >> 3,
          EU = (1 << pU + 1) - 1;
        let cU = (UU[aU] | UU[aU + 1] << 8 | UU[aU + 2] << 16) >> (7 & HU) & EU;
        const XU = (1 << pU) - 1,
          dU = EU - vU - 1,
          sU = cU & XU;
        if (sU < dU ? (HU += pU, cU = sU) : (HU += pU + 1, cU > XU && (cU -= dU)), CU[++nU] = --cU, -1 == cU ? (vU += cU, WU[--VU] = nU) : vU -= cU, !cU)
          do {
            const pU = HU >> 3;
            MU = (UU[pU] | UU[pU + 1] << 8) >> (7 & HU) & 3, HU += 2, nU += MU
          } while (3 == MU)
      }(nU > 255 || vU) && hU(0);
      let lU = 0;
      const RU = (DU >> 1) + (DU >> 3) + 3,
        FU = DU - 1;
      for (let pU = 0; pU <= nU; ++pU) {
        const UU = CU[pU];
        if (UU < 1) rU[pU] = -UU;
        else
          for (KU = 0; KU < UU; ++KU) {
            WU[lU] = pU;
            do {
              lU = lU + RU & FU
            } while (lU >= VU)
          }
      }
      for (lU && hU(0), KU = 0; KU < DU; ++KU) {
        const UU = rU[WU[KU]]++,
          pU = qU[KU] = sU - AU(UU);
        TU[KU] = (UU << pU) - DU
      }
      return [HU + 7 >> 3, {
        b: sU,
        s: WU,
        n: qU,
        t: TU
      }]
    },
    MU = (UU, pU) => {
      let cU = 0,
        XU = -1;
      const dU = new aU(292),
        sU = UU[pU],
        DU = dU.subarray(0, 256),
        vU = dU.subarray(256, 268),
        MU = new EU(dU.buffer, 268);
      if (sU < 128) {
        const [aU, EU] = nU(UU, pU + 1, 6), cU = aU << 3, dU = UU[pU += sU];
        dU || hU(0);
        let HU = 0,
          vU = 0,
          MU = EU.b,
          KU = MU,
          VU = (++pU << 3) - 8 + AU(dU);
        for (; XU > 254 && hU(0), VU -= MU, !(VU < cU);) {
          let pU = VU >> 3;
          if (HU += (UU[pU] | UU[pU + 1] << 8) >> (7 & VU) & (1 << MU) - 1, DU[++XU] = EU.s[HU], VU -= KU, VU < cU) break;
          pU = VU >> 3, vU += (UU[pU] | UU[pU + 1] << 8) >> (7 & VU) & (1 << KU) - 1, DU[++XU] = EU.s[vU], MU = EU.n[HU], HU = EU.t[HU], KU = EU.n[vU], vU = EU.t[vU]
        }++XU > 255 && hU(0)
      } else {
        for (XU = sU - 127; cU < XU; cU += 2) {
          const aU = UU[++pU];
          DU[cU] = aU >> 4, DU[cU + 1] = 15 & aU
        }++pU
      }
      let KU = 0;
      for (cU = 0; cU < XU; ++cU) {
        const UU = DU[cU];
        UU > 11 && hU(0), KU += UU && 1 << UU - 1
      }
      const VU = AU(KU) + 1,
        bU = 1 << VU,
        CU = bU - KU;
      for (CU & CU - 1 && hU(0), DU[XU++] = AU(CU) + 1, cU = 0; cU < XU; ++cU) {
        const UU = DU[cU];
        ++vU[DU[cU] = UU && VU + 1 - UU]
      }
      const rU = new aU(bU << 1),
        TU = rU.subarray(0, bU),
        fU = rU.subarray(bU);
      for (MU[VU] = 0, cU = VU; cU > 0; --cU) {
        const UU = MU[cU];
        HU(fU, cU, UU, MU[cU - 1] = UU + vU[cU] * (1 << VU - cU))
      }
      for (MU[0] != bU && hU(0), cU = 0; cU < XU; ++cU) {
        const UU = DU[cU];
        if (UU) {
          const pU = MU[UU];
          HU(TU, cU, pU, MU[UU] = pU + (1 << VU - UU))
        }
      }
      return [pU, {
        n: fU,
        b: VU,
        s: TU
      }]
    },
    KU = nU(new aU([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    VU = nU(new aU([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    bU = nU(new aU([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    CU = (UU, pU) => {
      const aU = UU.length,
        EU = new XU(aU);
      for (let cU = 0; cU < aU; ++cU) EU[cU] = pU, pU += 1 << UU[cU];
      return EU
    },
    rU = new aU(new XU([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    TU = CU(rU, 0),
    fU = new aU(new XU([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    WU = CU(fU, 3),
    qU = (UU, pU, aU) => {
      const EU = UU.length,
        cU = pU.length,
        XU = UU[EU - 1],
        dU = (1 << aU.b) - 1,
        HU = -aU.b;
      XU || hU(0);
      let sU = 0,
        DU = aU.b,
        vU = (EU << 3) - 8 + AU(XU) - DU,
        nU = -1;
      for (; vU > HU && nU < cU;) {
        const EU = vU >> 3;
        sU = (sU << DU | (UU[EU] | UU[EU + 1] << 8 | UU[EU + 2] << 16) >> (7 & vU)) & dU, pU[++nU] = aU.s[sU], vU -= DU = aU.n[sU]
      }
      vU == HU && nU + 1 == cU || hU(0)
    },
    lU = (UU, pU, aU) => {
      let EU = 6;
      const cU = pU.length + 3 >> 2,
        XU = cU << 1,
        dU = cU + XU;
      qU(UU.subarray(EU, EU += UU[0] | UU[1] << 8), pU.subarray(0, cU), aU), qU(UU.subarray(EU, EU += UU[2] | UU[3] << 8), pU.subarray(cU, XU), aU), qU(UU.subarray(EU, EU += UU[4] | UU[5] << 8), pU.subarray(XU, dU), aU), qU(UU.subarray(EU), pU.subarray(dU), aU)
    },
    RU = (UU, pU, cU) => {
      let XU = pU.b;
      const sU = UU[XU],
        DU = sU >> 1 & 3;
      pU.l = 1 & sU;
      const vU = sU >> 3 | UU[XU + 1] << 5 | UU[XU + 2] << 13,
        CU = (XU += 3) + vU;
      if (1 == DU) {
        if (XU >= UU.length) return;
        return pU.b = XU + 1, cU ? (HU(cU, UU[XU], pU.y, pU.y += vU), cU) : HU(new aU(vU), UU[XU])
      }
      if (!(CU > UU.length)) {
        if (0 == DU) return pU.b = CU, cU ? (cU.set(UU.subarray(XU, CU), pU.y), pU.y += vU, cU) : dU(UU, XU, CU);
        if (2 == DU) {
          const sU = UU[XU],
            DU = 3 & sU,
            vU = sU >> 2 & 3;
          let RU = sU >> 4,
            FU = 0,
            PU = 0;
          DU < 2 ? 1 & vU ? RU |= UU[++XU] << 4 | (2 & vU && UU[++XU] << 12) : RU = sU >> 3 : (PU = vU, vU < 2 ? (RU |= (63 & UU[++XU]) << 4, FU = UU[XU] >> 6 | UU[++XU] << 2) : 2 == vU ? (RU |= UU[++XU] << 4 | (3 & UU[++XU]) << 12, FU = UU[XU] >> 2 | UU[++XU] << 6) : (RU |= UU[++XU] << 4 | (63 & UU[++XU]) << 12, FU = UU[XU] >> 6 | UU[++XU] << 2 | UU[++XU] << 10)), ++XU;
          let IU = cU ? cU.subarray(pU.y, pU.y + pU.m) : new aU(pU.m),
            ZU = IU.length - RU;
          if (ZU < 0 && hU(0), 0 == DU) IU.set(UU.subarray(XU, XU += RU), ZU);
          else if (1 == DU) HU(IU, UU[XU++], ZU);
          else {
            let aU = pU.h;
            if (2 == DU) {
              const EU = MU(UU, XU);
              FU += XU - (XU = EU[0]), pU.h = aU = EU[1]
            } else aU || hU(0);
            (PU ? lU : qU)(UU.subarray(XU, XU += FU), IU.subarray(ZU), aU)
          }
          let xU = UU[XU++];
          if (xU) {
            255 == xU ? xU = 32512 + (UU[XU++] | UU[XU++] << 8) : xU > 127 && (xU = xU - 128 << 8 | UU[XU++]);
            const HU = UU[XU++];
            3 & HU && hU(0);
            const sU = [VU, bU, KU];
            for (let cU = 2; cU > -1; --cU) {
              const dU = HU >> 2 + (cU << 1) & 3;
              if (1 == dU) {
                const pU = new aU([0, 0, UU[XU++]]);
                sU[cU] = {
                  s: pU.subarray(2, 3),
                  n: pU.subarray(0, 1),
                  t: new EU(pU.buffer, 0, 1),
                  b: 0
                }
              } else 2 == dU ? [XU, sU[cU]] = nU(UU, XU, 9 - (1 & cU)) : 3 == dU && (pU.t || hU(0), sU[cU] = pU.t[cU])
            }
            const [DU, vU, MU] = pU.t = sU, qU = UU[CU - 1];
            qU || hU(0);
            let lU = (CU << 3) - 8 + AU(qU) - MU.b,
              RU = lU >> 3,
              FU = 0,
              PU = (UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << MU.b) - 1;
            RU = (lU -= vU.b) >> 3;
            let zU = (UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << vU.b) - 1;
            RU = (lU -= DU.b) >> 3;
            let BU = (UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << DU.b) - 1;
            for (++xU; --xU;) {
              const aU = MU.s[PU],
                EU = MU.n[PU],
                cU = DU.s[BU],
                XU = DU.n[BU],
                dU = vU.s[zU],
                HU = vU.n[zU];
              RU = (lU -= dU) >> 3;
              const sU = 1 << dU;
              let AU = sU + ((UU[RU] | UU[RU + 1] << 8 | UU[RU + 2] << 16 | UU[RU + 3] << 24) >>> (7 & lU) & sU - 1);
              RU = (lU -= fU[cU]) >> 3;
              let nU = WU[cU] + ((UU[RU] | UU[RU + 1] << 8 | UU[RU + 2] << 16) >> (7 & lU) & (1 << fU[cU]) - 1);
              RU = (lU -= rU[aU]) >> 3;
              const KU = TU[aU] + ((UU[RU] | UU[RU + 1] << 8 | UU[RU + 2] << 16) >> (7 & lU) & (1 << rU[aU]) - 1);
              if ((lU < 0 || ZU + KU > IU.length || FU + KU + nU > IU.length) && hU(0), RU = (lU -= EU) >> 3, PU = MU.t[PU] + ((UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << EU) - 1), RU = (lU -= XU) >> 3, BU = DU.t[BU] + ((UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << XU) - 1), RU = (lU -= HU) >> 3, zU = vU.t[zU] + ((UU[RU] | UU[RU + 1] << 8) >> (7 & lU) & (1 << HU) - 1), AU > 3) pU.o[2] = pU.o[1], pU.o[1] = pU.o[0], pU.o[0] = AU -= 3;
              else {
                const UU = AU - (0 != KU);
                UU ? (AU = 3 == UU ? pU.o[0] - 1 : pU.o[UU], UU > 1 && (pU.o[2] = pU.o[1]), pU.o[1] = pU.o[0], pU.o[0] = AU) : AU = pU.o[0]
              }
              for (let UU = 0; UU < KU; ++UU) IU[FU + UU] = IU[ZU + UU];
              FU += KU, ZU += KU;
              let VU = FU - AU;
              if (VU < 0) {
                let UU = -VU;
                const aU = pU.e + VU;
                aU < 0 && hU(4), UU > nU && (UU = nU);
                for (let EU = 0; EU < UU; ++EU) IU[FU + EU] = pU.w[aU + EU];
                FU += UU, nU -= UU, VU = 0
              }
              for (let UU = 0; UU < nU; ++UU) IU[FU + UU] = IU[VU + UU];
              FU += nU
            }
            if (FU != ZU)
              for (; ZU < IU.length;) IU[FU++] = IU[ZU++];
            else FU = IU.length;
            cU ? pU.y += FU : IU = dU(IU, 0, FU)
          } else if (cU) {
            if (pU.y += RU, ZU)
              for (let UU = 0; UU < RU; ++UU) IU[UU] = IU[ZU + UU]
          } else ZU && (IU = dU(IU, ZU));
          return pU.b = CU, IU
        }
        hU(2)
      }
    },
    FU = (UU, pU) => {
      if (1 == UU.length) return UU[0];
      const EU = new aU(pU);
      for (let aU = 0, cU = 0; aU < UU.length; ++aU) {
        const pU = UU[aU];
        EU.set(pU, cU), cU += pU.length
      }
      return EU
    };
  class PU {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(UU) {
      this.size = UU
    }
    push(UU) {
      if (this.done) return;
      if (this.parts.push(UU), this.held += UU.length, this.held < this.needed) return;
      const pU = FU(this.parts, this.held);
      let EU = this.st;
      if (!EU) {
        const UU = vU(pU, new aU(0));
        "number" != typeof UU && UU.u === this.size || hU(0, `not a zstd frame of ${this.size} bytes`), EU = this.st = vU(pU, 1), EU.e = 0, this.output = EU.w
      }
      for (;;) {
        const UU = pU.length - EU.b;
        if (UU < 3) {
          this.needed = 3;
          break
        }
        const aU = pU[EU.b],
          cU = aU >> 1 & 3;
        3 == cU && hU(2);
        const XU = aU >> 3 | pU[EU.b + 1] << 5 | pU[EU.b + 2] << 13;
        XU > EU.m && hU(0), 0 == cU && EU.y + XU > EU.u && hU(0);
        const dU = 1 == cU ? 4 : 3 + XU;
        if (UU < dU) {
          this.needed = dU;
          break
        }
        if (RU(pU, EU, EU.w) || hU(5), EU.e = EU.y, (EU.y > EU.u || EU.l && EU.y != EU.u) && hU(0), EU.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = EU.y;
      const cU = pU.subarray(EU.b);
      this.parts = cU.length ? [cU] : [], this.held = cU.length, EU.b = 0
    }
  }
  class IU {
    post;
    href = "";
    XA = null;
    given = 0;
    stopped = !1;
    constructor(UU) {
      this.post = UU
    }
    take(pU) {
      if (!this.stopped) try {
        this.answer(pU)
      } catch (aU) {
        this.stop(aU instanceof RangeError ? `out of memory decoding ${this.href}: ${UU(aU)}` : `${this.href} did not decode: ${UU(aU)}`)
      }
    }
    answer(UU) {
      if (null === this.XA) {
        const [pU, aU] = UU;
        return this.href = pU, void(this.XA = new PU(aU))
      }
      if (null === UU) return void this.stop(`${this.href} ended before its module did`);
      const pU = this.XA;
      pU.push(UU);
      const {
        output: aU,
        decoded: EU
      } = pU;
      if (null !== aU && EU > this.given) {
        const UU = aU.slice(this.given, EU).buffer;
        this.given = EU, this.post(UU, [UU])
      }
      pU.done && this.stop(!0)
    }
    stop(UU) {
      this.stopped = !0, this.post(UU)
    }
  }
  const ZU = globalThis.WorkerGlobalScope;
  if (void 0 !== ZU && globalThis instanceof ZU) {
    const UU = globalThis,
      pU = new IU((function(pU) {
        let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        UU.postMessage(pU, aU)
      }));
    UU.addEventListener("message", (UU => {
      let {
        data: aU
      } = UU;
      pU.take(aU)
    }))
  }
})();