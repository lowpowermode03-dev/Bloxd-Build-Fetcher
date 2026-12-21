export const id = 340;
export const ids = [340];
export const modules = {
  43801: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => AE,
      e: () => eE,
      g: () => ME,
      k: () => cE
    });
    const uE = 4,
      OE = 1e4;
    let pE = 0,
      lE = 0,
      UE = 0,
      DE = 0,
      qE = 0,
      CE = !1;
    const IE = [];

    function cE(EE) {
      IE.push(EE), LE()
    }

    function LE() {
      if (!CE) {
        CE = !0;
        try {
          for (; qE < uE && IE.length > 0;) {
            const EE = IE.shift();
            qE++;
            let mE = !1;
            const XE = () => {
                mE || (mE = !0, clearTimeout(uE), qE--, LE())
              },
              uE = setTimeout(XE, OE);
            EE(XE)
          }
        } finally {
          CE = !1
        }
      }
    }

    function ME(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      pE += XE, lE += XE * EE, UE += XE * mE
    }

    function eE() {
      DE++
    }

    function AE() {
      return {
        keptImages: pE,
        keptImageKiB: Math.round(lE / 1024),
        keptDecodedKiB: Math.round(UE / 1024),
        imageRedecodes: DE
      }
    }
  },
  43713: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => bE,
      f: () => cE,
      h: () => JE,
      k: () => yE,
      o: () => TE,
      s: () => HE
    });
    var uE = XE(917),
      OE = XE(25),
      pE = XE(33),
      lE = XE(5862),
      UE = XE(1661),
      DE = XE(38731),
      qE = XE(1001),
      CE = XE(129),
      IE = XE(911);

    function cE() {
      var EE;
      const mE = (0, lE.E)(),
        XE = function(EE, mE) {
          return {
            sampleCount: EE.antiAliasing ? 4 : 1,
            n: (0, lE.v)(EE.pixelScale, mE),
            pixelated: (0, lE.r)(EE.pixelSmoothing)
          }
        }(OE.e.get("clientEscMenuOptions"), mE);
      return XE.sampleCount > 1 && (0, DE.c)() && (XE.sampleCount = 1), XE.n = null !== (EE = (0, DE.s)()) && void 0 !== EE ? EE : XE.n, uE.g.includes((0, CE.getSoftwareRenderer)()) && (XE.sampleCount = 1, XE.n = Math.max(XE.n, (0, lE.v)(IE.p.pixelScale, mE))), XE
    }
    let LE = null,
      ME = null;
    const eE = new Set;
    let AE = null;

    function PE() {
      for (const EE of eE) EE()
    }

    function oE() {
      if (null === LE) {
        const EE = document.createElement("div");
        EE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", EE.setAttribute("aria-hidden", "true"), document.body.append(EE), ME = EE, LE = new lE.e(EE, PE)
      }
      return LE
    }

    function JE(EE) {
      const mE = (0, lE.m)(),
        [XE, uE] = oE().size(mE);
      return (0, lE.j)(XE, uE, mE, EE.n)
    }

    function TE(EE) {
      var mE, XE, uE, OE;
      const pE = (0, lE.m)(),
        [DE, qE] = oE().size(pE);
      if (DE <= 0 || qE <= 0) return null;
      const CE = (0, lE.j)(DE, qE, pE, cE().n);
      return (0, lE.h)(EE, CE), EE.style.left = `${null!==(mE=null===(XE=AE)||void 0===XE?void 0:XE.rect.left)&&void 0!==mE?mE:0}px`, EE.style.top = `${null!==(uE=null===(OE=AE)||void 0===OE?void 0:OE.rect.top)&&void 0!==uE?uE:0}px`, (0, UE.mb)(EE.style, AE), CE
    }

    function yE(EE) {
      AE = EE, oE(), (0, UE.hb)(ME.style, EE, ""), PE()
    }

    function bE(EE, mE) {
      EE.style.imageRendering = (0, lE.H)(mE.pixelated)
    }

    function HE(EE, mE) {
      const XE = (0, pE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
          bE(EE, cE()), mE()
        })),
        uE = (0, DE.B)(mE),
        OE = (0, qE.u)(mE);
      return oE(), eE.add(mE), () => {
        XE(), uE(), OE(), eE.delete(mE)
      }
    }
  },
  43797: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      g: () => hE,
      i: () => cE,
      k: () => RE,
      l: () => eE,
      n: () => sE,
      q: () => iE,
      r: () => fE,
      s: () => KE,
      w: () => SE
    });
    var uE = XE(3375),
      OE = XE(5828),
      pE = XE(5938),
      lE = XE(43801);
    const UE = 8388608,
      DE = 65536;
    const qE = 1e3,
      CE = 3e4;
    class IE extends Error {
      constructor(EE, mE, XE) {
        super(`${"fetch"===EE?"fetching":"decoding"} ${mE} failed`, XE), this.stage = EE, this.source = mE, this.name = "ShellImageError"
      }
    }
    async function cE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.F,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return AE(await LE(EE, mE), "string" === typeof EE ? EE : null, XE)
    }
    async function LE(EE, mE) {
      if ("string" !== typeof EE) return EE;
      try {
        return await mE(EE)
      } catch (XE) {
        throw new IE("fetch", EE, {
          cause: XE
        })
      }
    }
    let ME = null;

    function eE(EE) {
      ME = EE
    }
    async function AE(EE, mE, XE) {
      const uE = ME,
        OE = null === uE ? 0 : performance.now();
      let pE, lE = 0;
      try {
        const mE = new Blob([EE.slice()], {
            type: "image/png"
          }),
          OE = createImageBitmap(mE, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: XE
          });
        lE = null === uE ? 0 : performance.now(), pE = await OE
      } catch (UE) {
        throw new IE("decode", null !== mE && void 0 !== mE ? mE : `${EE.byteLength} bytes`, {
          cause: UE
        })
      }
      if (null !== uE) try {
        uE({
          url: mE,
          bytes: EE.byteLength,
          width: pE.width,
          height: pE.height,
          startMs: OE,
          returnedMs: lE,
          resolvedMs: performance.now()
        })
      } catch (DE) {
        console.warn("an image decode listener threw", DE)
      }
      return pE
    }
    let PE = null;
    const oE = new Map;
    let JE = 1;
    const TE = new Map;
    const yE = new Map,
      bE = new Map;
    let HE = null;

    function hE(EE) {
      var mE;
      if (PE = EE, null !== EE) {
        null === (mE = EE.L_) || void 0 === mE || mE.call(EE, QE);
        for (const [mE, XE] of oE) jE(EE, mE, XE);
        oE.clear()
      }
    }

    function jE(EE, mE, XE) {
      TE.has(mE) && void 0 !== EE.o_ ? EE.o_(mE, XE) : EE.M_(mE, XE)
    }

    function zE(EE, mE) {
      PE ? jE(PE, EE, mE) : oE.set(EE, mE)
    }

    function QE(EE) {
      const mE = TE.get(EE);
      void 0 === mE || mE.decoding || (mE.decoding = !0, (0, lE.k)((XE => {
        TE.get(EE) === mE ? function(EE, mE, XE) {
          AE(mE.bytes, mE.url, mE.orientation).then((uE => {
            mE.decoding = !1, XE(), TE.get(EE) === mE ? (mE.failures = 0, (0, lE.e)(), zE(EE, uE)) : uE.close()
          }), (uE => {
            mE.decoding = !1, XE(), mE.failures++, 1 === mE.failures && console.warn(`shellImages: decoding image ${EE} again failed; trying again until it decodes`, uE), setTimeout((() => {
              QE(EE)
            }), Math.min(qE * 2 ** (mE.failures - 1), CE))
          }))
        }(EE, mE, XE) : XE()
      })))
    }

    function SE() {
      var EE;
      return "function" === typeof(null === (EE = PE) || void 0 === EE ? void 0 : EE.SmE)
    }

    function iE(EE, mE, XE) {
      const uE = PE;
      if (void 0 === (null === uE || void 0 === uE ? void 0 : uE.SmE)) return null;
      const OE = JE++;
      return uE.SmE(OE, mE, XE, EE), OE
    }

    function sE(EE) {
      const mE = JE++;
      return zE(mE, EE), mE
    }
    async function RE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.F,
        OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (pE && "string" === typeof mE && function() {
          if (null === HE) {
            if ("undefined" === typeof window) return !1;
            let EE = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === EE) try {
              EE = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            HE = "off" !== EE
          }
          return HE
        }()) {
        const uE = function(EE, mE, XE, uE) {
          const OE = `${XE} ${EE}`,
            pE = yE.get(OE);
          if (void 0 === pE) {
            const pE = {
              key: OE,
              holders: new Set([uE]),
              loaded: BE(EE, mE, XE, !0)
            };
            return yE.set(OE, pE), pE.loaded.then((EE => {
              bE.set(EE.id, pE)
            }), (() => {
              yE.get(OE) === pE && yE.delete(OE)
            })), pE.loaded
          }
          if (pE.holders.has(uE)) return null;
          return pE.holders.add(uE), pE.loaded.catch((() => BE(EE, mE, XE, !0)))
        }(mE, XE, OE, EE);
        if (null !== uE) return uE
      }
      return BE(mE, XE, OE, pE)
    }
    async function BE(EE, mE, XE, uE) {
      const qE = "string" === typeof EE ? EE : null,
        CE = await LE(EE, mE),
        IE = await AE(CE, qE, XE),
        {
          width: cE,
          height: ME
        } = IE,
        eE = JE++,
        PE = cE * ME * 4;
      if (uE && PE >= ((0, OE.h)() ? DE : UE) || (0, pE.k)()) {
        const EE = 0 === CE.byteOffset && CE.byteLength === CE.buffer.byteLength ? CE : CE.slice();
        TE.set(eE, {
          bytes: EE,
          decodedBytes: PE,
          url: qE,
          orientation: XE,
          decoding: !1,
          failures: 0
        }), (0, lE.g)(EE.byteLength, PE)
      }
      return zE(eE, IE), {
        id: eE,
        width: cE,
        height: ME
      }
    }

    function fE(EE, mE) {
      const XE = bE.get(mE);
      void 0 !== XE && (!XE.holders.delete(EE) || XE.holders.size > 0) || gE(mE)
    }

    function KE(EE) {
      const mE = bE.get(EE);
      void 0 !== mE && mE.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${EE} is shared: releaseHeldImage releases it once its last holder does`) : gE(EE)
    }

    function gE(EE) {
      var mE;
      const XE = bE.get(EE);
      void 0 !== XE && (bE.delete(EE), yE.get(XE.key) === XE && yE.delete(XE.key)),
        function(EE) {
          const mE = TE.get(EE);
          void 0 !== mE && (TE.delete(EE), (0, lE.g)(mE.bytes.byteLength, mE.decodedBytes, -1))
        }(EE);
      const uE = oE.get(EE);
      if (uE) return uE.close(), void oE.delete(EE);
      null === (mE = PE) || void 0 === mE || mE.J_(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);