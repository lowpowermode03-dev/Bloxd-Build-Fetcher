export const id = 349;
export const ids = [349];
export const modules = {
  44737: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      f: () => PK,
      g: () => cK,
      k: () => RK,
      l: () => tK,
      m: () => sK
    });
    const pK = 4,
      aK = 1e4;
    let AK = 0,
      XK = 0,
      VK = 0,
      rK = 0,
      QK = 0,
      WK = 0,
      UK = !1;
    const vK = [];

    function sK(KK) {
      vK.push(KK), jK()
    }

    function jK() {
      if (!UK) {
        UK = !0;
        try {
          for (; WK < pK && vK.length > 0;) {
            const KK = vK.shift();
            WK++;
            let wK = !1;
            const iK = () => {
                wK || (wK = !0, clearTimeout(pK), WK--, jK())
              },
              pK = setTimeout(iK, aK);
            KK(iK)
          }
        } finally {
          UK = !1
        }
      }
    }

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      AK += iK, XK += iK * KK, VK += iK * wK
    }

    function RK() {
      rK++
    }

    function cK() {
      QK++
    }

    function PK() {
      return {
        keptImages: AK,
        keptImageKiB: Math.round(XK / 1024),
        keptDecodedKiB: Math.round(VK / 1024),
        imageRedecodes: rK,
        imageRedecodeFailures: QK
      }
    }
  },
  44638: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => gK,
      f: () => vK,
      h: () => uK,
      k: () => qK,
      n: () => YK,
      o: () => IK
    });
    var pK = iK(833),
      aK = iK(26),
      AK = iK(29),
      XK = iK(6633),
      VK = iK(1616),
      rK = iK(39691),
      QK = iK(929),
      WK = iK(96),
      UK = iK(831);

    function vK() {
      var KK;
      const wK = (0, XK.H)(),
        iK = function(KK, wK) {
          return {
            sampleCount: KK.antiAliasing ? 4 : 1,
            n: (0, XK.u)(KK.pixelScale, wK),
            pixelated: (0, XK.t)(KK.pixelSmoothing)
          }
        }(aK.e.get("clientEscMenuOptions"), wK);
      return iK.sampleCount > 1 && (0, rK.b)() && (iK.sampleCount = 1), iK.n = null !== (KK = (0, rK.F)()) && void 0 !== KK ? KK : iK.n, pK.h.includes((0, WK.getSoftwareRenderer)()) && (iK.sampleCount = 1, iK.n = Math.max(iK.n, (0, XK.u)(UK.o.pixelScale, wK))), iK
    }
    let sK = null,
      jK = null;
    const tK = new Set;
    let RK = null;

    function cK() {
      for (const KK of tK) KK()
    }

    function PK() {
      if (null === sK) {
        const KK = document.createElement("div");
        KK.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", KK.setAttribute("aria-hidden", "true"), document.body.append(KK), jK = KK, sK = new XK.e(KK, cK)
      }
      return sK
    }

    function uK(KK) {
      const wK = (0, XK.l)(),
        [iK, pK] = PK().size(wK);
      return (0, XK.j)(iK, pK, wK, KK.n)
    }

    function YK(KK) {
      var wK, iK, pK, aK;
      const AK = (0, XK.l)(),
        [rK, QK] = PK().size(AK);
      if (rK <= 0 || QK <= 0) return null;
      const WK = (0, XK.j)(rK, QK, AK, vK().n);
      return (0, XK.f)(KK, WK), KK.style.left = `${null!==(wK=null===(iK=RK)||void 0===iK?void 0:iK.rect.left)&&void 0!==wK?wK:0}px`, KK.style.top = `${null!==(pK=null===(aK=RK)||void 0===aK?void 0:aK.rect.top)&&void 0!==pK?pK:0}px`, (0, VK.Bb)(KK.style, RK), WK
    }

    function qK(KK) {
      RK = KK, PK(), (0, VK.wb)(jK.style, KK, ""), cK()
    }

    function gK(KK, wK) {
      KK.style.imageRendering = (0, XK.L)(wK.pixelated)
    }

    function IK(KK, wK) {
      const iK = (0, AK.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          gK(KK, vK()), wK()
        })),
        pK = (0, rK.V)(wK),
        aK = (0, QK.u)(wK);
      return PK(), tK.add(wK), () => {
        iK(), pK(), aK(), tK.delete(wK)
      }
    }
  },
  44704: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => uK,
      f: () => qK,
      g: () => yK,
      j: () => gK,
      k: () => lK,
      m: () => HK,
      o: () => eK,
      r: () => kK,
      t: () => EK,
      u: () => BK,
      y: () => Kw,
      z: () => GK
    });
    var pK = iK(4155),
      aK = iK(1625),
      AK = iK(44706),
      XK = iK(1208),
      VK = iK(775),
      rK = iK(44713),
      QK = iK(6520),
      WK = iK(6528),
      UK = iK(44737),
      vK = iK(39700);
    const sK = 8388608,
      jK = 65536;
    const tK = 1e3,
      RK = 3e4,
      cK = UK.e,
      PK = 2,
      uK = 6e4,
      YK = 2;
    class qK extends Error {
      constructor(KK, wK, iK) {
        super(`${"fetch"===KK?"fetching":"decoding"} ${wK} failed`, iK), this.stage = KK, this.source = wK, this.name = "ShellImageError"
      }
    }
    async function gK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pK.G,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return hK(await IK(KK, wK), "string" === typeof KK ? KK : null, iK)
    }
    async function IK(KK, wK) {
      if ("string" !== typeof KK) return KK;
      try {
        return await wK(KK)
      } catch (iK) {
        throw new qK("fetch", KK, {
          cause: iK
        })
      }
    }
    let LK = null;

    function HK(KK) {
      LK = KK
    }
    async function hK(KK, wK, iK) {
      const pK = LK,
        aK = null === pK ? 0 : performance.now();
      let AK, XK = 0;
      try {
        const wK = new Blob([KK.slice()], {
            type: "image/png"
          }),
          aK = createImageBitmap(wK, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: iK
          });
        XK = null === pK ? 0 : performance.now(), AK = await aK
      } catch (VK) {
        throw new qK("decode", null !== wK && void 0 !== wK ? wK : `${KK.byteLength} bytes`, {
          cause: VK
        })
      }
      if (null !== pK) try {
        pK({
          url: wK,
          bytes: KK.byteLength,
          width: AK.width,
          height: AK.height,
          startMs: aK,
          returnedMs: XK,
          resolvedMs: performance.now()
        })
      } catch (rK) {
        console.warn("an image decode listener threw", rK)
      }
      return AK
    }
    async function NK(KK, wK, iK) {
      const pK = URL.createObjectURL(new Blob([KK.slice()], {
        type: "image/png"
      }));
      try {
        const KK = new Image;
        return KK.src = pK, await KK.decode(), await createImageBitmap(KK, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: iK
        })
      } catch (aK) {
        throw new qK("decode", null !== wK && void 0 !== wK ? wK : `${KK.byteLength} bytes`, {
          cause: aK
        })
      } finally {
        URL.revokeObjectURL(pK)
      }
    }
    let bK = null;
    const CK = new Map;
    let DK = 1;
    const JK = new Map;

    function MK(KK) {
      if ("undefined" === typeof window) return null;
      const wK = new URLSearchParams(window.location.search).get(KK);
      if (null !== wK) return wK;
      try {
        return window.localStorage.getItem(KK)
      } catch {
        return null
      }
    }

    function OK() {
      var KK;
      if (void 0 === (null === (KK = bK) || void 0 === KK ? void 0 : KK.pwK) || (0, WK.l)()) return !1;
      const wK = MK("labImageLevels");
      return "on" === wK || "off" === wK ? "on" === wK : (0, vK.f)()
    }
    let dK = !1;
    async function fK(KK, wK, iK) {
      if (!OK()) return null;
      const pK = dK ? null : new rK.d,
        QK = await (0, AK.m)(KK, "flipY" === wK, iK.bleed, pK).catch((KK => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", KK), "not_sent")));
      return "string" === typeof QK ? (function(KK, wK) {
        dK || null === wK || (dK = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${KK} (said once a page)`), (0, aK.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, XK.e)(),
          why: KK,
          site: VK.siteUsed,
          ...wK.report((0, AK.h)())
        }))
      }(QK, pK), null) : (null === pK || void 0 === pK || pK.end(), oK(QK))
    }

    function eK(KK) {
      return OK() ? oK(KK()) : null
    }

    function oK(KK) {
      var wK;
      let {
        width: iK,
        height: pK,
        texels: aK
      } = KK;
      if (void 0 === (null === (wK = bK) || void 0 === wK ? void 0 : wK.pwK)) return null;
      const AK = DK++;
      return bK.pwK(AK, iK, pK, aK), {
        id: AK,
        width: iK,
        height: pK
      }
    }
    const FK = new Map,
      ZK = new Map;
    let xK = null;

    function yK(KK) {
      var wK;
      if (bK = KK, null !== KK) {
        null === (wK = KK.nG) || void 0 === wK || wK.call(KK, mK), OK() && (0, AK.t)();
        for (const [wK, iK] of CK) zK(KK, wK, iK);
        CK.clear()
      }
    }

    function zK(KK, wK, iK) {
      JK.has(wK) && void 0 !== KK.OE ? KK.OE(wK, iK) : KK.WE(wK, iK)
    }

    function SK(KK, wK) {
      bK ? zK(bK, KK, wK) : CK.set(KK, wK)
    }

    function mK(KK) {
      const wK = JK.get(KK);
      void 0 !== wK && (wK.wanted = !0, TK(KK, wK))
    }

    function TK(KK, wK) {
      if (wK.trying || !wK.wanted || JK.get(KK) !== wK) return;
      const iK = function(KK) {
        const wK = null === KK.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          iK = wK && KK.failures >= YK && KK.failures % 2 === 0 ? "image" : "blob";
        if (KK.unsettled[iK] < PK) return iK;
        const pK = "image" === iK ? "blob" : "image";
        return ("blob" === pK || wK) && KK.unsettled[pK] < PK ? pK : null
      }(wK);
      null !== iK ? (wK.trying = !0, (0, UK.m)((pK => {
        JK.get(KK) === wK && wK.wanted ? function(KK, wK, iK, pK) {
          wK.unsettled[iK]++;
          let aK = !1;
          const AK = setTimeout((() => {
              VK(new Error(`unsettled after ${cK} ms`))
            }), cK),
            XK = () => !aK && (aK = !0, clearTimeout(AK), wK.trying = !1, pK(), !0),
            VK = iK => {
              XK() && JK.get(KK) === wK && wK.wanted && (wK.failures++, (0, UK.g)(), 1 === wK.failures && console.warn(`shellImages: decoding image ${KK} again failed; trying again until it decodes`, iK), setTimeout((() => {
                TK(KK, wK)
              }), Math.min(tK * 2 ** (wK.failures - 1), RK)))
            };
          let rK = !0;
          const QK = () => {
              rK && (rK = !1, wK.unsettled[iK]--, wK.blocked && (wK.blocked = !1, TK(KK, wK)))
            },
            WK = setTimeout(QK, uK),
            vK = () => {
              clearTimeout(WK), QK()
            };
          (async function(KK, wK) {
            if (null !== KK.rederive) return KK.rederive();
            return ("image" === wK ? NK : hK)(KK.bytes, KK.url, KK.orientation)
          })(wK, iK).then((iK => {
            XK(), JK.get(KK) === wK && wK.wanted ? (wK.wanted = !1, wK.failures = 0, (0, UK.k)(), SK(KK, iK)) : iK.close(), vK()
          }), (KK => {
            VK(KK), vK()
          }))
        }(KK, wK, iK, pK) : (wK.trying = !1, pK())
      }))) : wK.blocked = !0
    }

    function GK() {
      var KK;
      return "function" === typeof(null === (KK = bK) || void 0 === KK ? void 0 : KK.awK)
    }

    function EK(KK, wK, iK) {
      const pK = bK;
      if (void 0 === (null === pK || void 0 === pK ? void 0 : pK.awK)) return null;
      const aK = DK++;
      return pK.awK(aK, wK, iK, KK), aK
    }

    function kK(KK, wK, iK, pK) {
      const aK = DK++;
      if ((0, WK.l)()) {
        const AK = KK.width * KK.height * 4;
        JK.set(aK, {
          bytes: wK,
          rederive: iK,
          decodedBytes: AK,
          url: pK,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, UK.l)(wK.byteLength, AK)
      }
      return SK(aK, KK), aK
    }
    async function lK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK.G,
        aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        AK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (AK && "string" === typeof wK && function() {
          if (null === xK) {
            if ("undefined" === typeof window) return !1;
            xK = "off" !== MK("labAtlasReuse")
          }
          return xK
        }()) {
        const pK = function(KK, wK, iK, pK) {
          const aK = `${iK} ${KK}`,
            AK = FK.get(aK);
          if (void 0 === AK) {
            const AK = {
              key: aK,
              holders: new Set([pK]),
              loaded: nK(KK, wK, iK, !0)
            };
            return FK.set(aK, AK), AK.loaded.then((KK => {
              ZK.set(KK.id, AK)
            }), (() => {
              FK.get(aK) === AK && FK.delete(aK)
            })), AK.loaded
          }
          if (AK.holders.has(pK)) return null;
          return AK.holders.add(pK), AK.loaded.catch((() => nK(KK, wK, iK, !0)))
        }(wK, iK, aK, KK);
        if (null !== pK) return pK
      }
      return nK(wK, iK, aK, AK, XK)
    }
    async function nK(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const AK = "string" === typeof KK ? KK : null,
        XK = await IK(KK, wK),
        VK = null === aK ? null : await fK(XK, iK, aK);
      if (null !== VK) return VK;
      const rK = await hK(XK, AK, iK),
        {
          width: vK,
          height: tK
        } = rK,
        RK = DK++,
        cK = vK * tK * 4;
      if (pK && cK >= ((0, QK.h)() ? jK : sK) || (0, WK.l)()) {
        const KK = 0 === XK.byteOffset && XK.byteLength === XK.buffer.byteLength ? XK : XK.slice();
        JK.set(RK, {
          bytes: KK,
          rederive: null,
          decodedBytes: cK,
          url: AK,
          orientation: iK,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, UK.l)(KK.byteLength, cK)
      }
      return SK(RK, rK), {
        id: RK,
        width: vK,
        height: tK
      }
    }

    function BK(KK, wK) {
      const iK = ZK.get(wK);
      void 0 !== iK && (!iK.holders.delete(KK) || iK.holders.size > 0) || ww(wK)
    }

    function Kw(KK) {
      const wK = ZK.get(KK);
      void 0 !== wK && wK.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${KK} is shared: releaseHeldImage releases it once its last holder does`) : ww(KK)
    }

    function ww(KK) {
      var wK;
      const iK = ZK.get(KK);
      void 0 !== iK && (ZK.delete(KK), FK.get(iK.key) === iK && FK.delete(iK.key)),
        function(KK) {
          const wK = JK.get(KK);
          void 0 !== wK && (JK.delete(KK), (0, UK.l)(wK.bytes.byteLength, wK.decodedBytes, -1))
        }(KK);
      const pK = CK.get(KK);
      if (pK) return pK.close(), void CK.delete(KK);
      null === (wK = bK) || void 0 === wK || wK.yE(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);