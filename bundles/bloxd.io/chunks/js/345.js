export const id = 345;
export const ids = [345];
export const modules = {
  44174: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => hI,
      g: () => BI,
      k: () => JI,
      l: () => cI,
      n: () => HI
    });
    const AI = 4,
      XI = 1e4;
    let aI = 0,
      KI = 0,
      SI = 0,
      fI = 0,
      GI = 0,
      uI = 0,
      yI = !1;
    const TI = [];

    function HI(II) {
      TI.push(II), vI()
    }

    function vI() {
      if (!yI) {
        yI = !0;
        try {
          for (; uI < AI && TI.length > 0;) {
            const II = TI.shift();
            uI++;
            let LI = !1;
            const eI = () => {
                LI || (LI = !0, clearTimeout(AI), uI--, vI())
              },
              AI = setTimeout(eI, XI);
            II(eI)
          }
        } finally {
          yI = !1
        }
      }
    }

    function cI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      aI += eI, KI += eI * II, SI += eI * LI
    }

    function JI() {
      fI++
    }

    function BI() {
      GI++
    }

    function hI() {
      return {
        keptImages: aI,
        keptImageKiB: Math.round(KI / 1024),
        keptDecodedKiB: Math.round(SI / 1024),
        imageRedecodes: fI,
        imageRedecodeFailures: GI
      }
    }
  },
  44096: (II, LI, eI) => {
    eI.d(LI, {
      e: () => CI,
      i: () => TI,
      l: () => pI,
      m: () => dI,
      o: () => zI,
      r: () => wI
    });
    var AI = eI(876),
      XI = eI(26),
      aI = eI(29),
      KI = eI(5873),
      SI = eI(1576),
      fI = eI(39097),
      GI = eI(954),
      uI = eI(121),
      yI = eI(870);

    function TI() {
      var II;
      const LI = (0, KI.E)(),
        eI = function(II, LI) {
          return {
            sampleCount: II.antiAliasing ? 4 : 1,
            n: (0, KI.v)(II.pixelScale, LI),
            pixelated: (0, KI.u)(II.pixelSmoothing)
          }
        }(XI.e.get("clientEscMenuOptions"), LI);
      return eI.sampleCount > 1 && (0, fI.e)() && (eI.sampleCount = 1), eI.n = null !== (II = (0, fI.p)()) && void 0 !== II ? II : eI.n, AI.h.includes((0, uI.getSoftwareRenderer)()) && (eI.sampleCount = 1, eI.n = Math.max(eI.n, (0, KI.v)(yI.t.pixelScale, LI))), eI
    }
    let HI = null,
      vI = null;
    const cI = new Set;
    let JI = null;

    function BI() {
      for (const II of cI) II()
    }

    function hI() {
      if (null === HI) {
        const II = document.createElement("div");
        II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), vI = II, HI = new KI.c(II, BI)
      }
      return HI
    }

    function pI(II) {
      const LI = (0, KI.i)(),
        [eI, AI] = hI().size(LI);
      return (0, KI.g)(eI, AI, LI, II.n)
    }

    function zI(II) {
      var LI, eI, AI, XI;
      const aI = (0, KI.i)(),
        [fI, GI] = hI().size(aI);
      if (fI <= 0 || GI <= 0) return null;
      const uI = (0, KI.g)(fI, GI, aI, TI().n);
      return (0, KI.d)(II, uI), II.style.left = `${null!==(LI=null===(eI=JI)||void 0===eI?void 0:eI.rect.left)&&void 0!==LI?LI:0}px`, II.style.top = `${null!==(AI=null===(XI=JI)||void 0===XI?void 0:XI.rect.top)&&void 0!==AI?AI:0}px`, (0, SI.wb)(II.style, JI), uI
    }

    function dI(II) {
      JI = II, hI(), (0, SI.ob)(vI.style, II, ""), BI()
    }

    function CI(II, LI) {
      II.style.imageRendering = (0, KI.F)(LI.pixelated)
    }

    function wI(II, LI) {
      const eI = (0, aI.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          CI(II, TI()), LI()
        })),
        AI = (0, fI.B)(LI),
        XI = (0, GI.r)(LI);
      return hI(), cI.add(LI), () => {
        eI(), AI(), XI(), cI.delete(LI)
      }
    }
  },
  44169: (II, LI, eI) => {
    eI.d(LI, {
      A: () => NI,
      b: () => HI,
      f: () => cI,
      g: () => lI,
      h: () => JI,
      i: () => QI,
      l: () => pI,
      p: () => jI,
      t: () => ZI,
      u: () => VI,
      x: () => EI
    });
    var AI = eI(3263),
      XI = eI(5763),
      aI = eI(5780),
      KI = eI(44174);
    const SI = 8388608,
      fI = 65536;
    const GI = 1e3,
      uI = 3e4,
      yI = KI.c,
      TI = 2,
      HI = 6e4,
      vI = 2;
    class cI extends Error {
      constructor(II, LI, eI) {
        super(`${"fetch"===II?"fetching":"decoding"} ${LI} failed`, eI), this.stage = II, this.source = LI, this.name = "ShellImageError"
      }
    }
    async function JI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AI.A,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return zI(await BI(II, LI), "string" === typeof II ? II : null, eI)
    }
    async function BI(II, LI) {
      if ("string" !== typeof II) return II;
      try {
        return await LI(II)
      } catch (eI) {
        throw new cI("fetch", II, {
          cause: eI
        })
      }
    }
    let hI = null;

    function pI(II) {
      hI = II
    }
    async function zI(II, LI, eI) {
      const AI = hI,
        XI = null === AI ? 0 : performance.now();
      let aI, KI = 0;
      try {
        const LI = new Blob([II.slice()], {
            type: "image/png"
          }),
          XI = createImageBitmap(LI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: eI
          });
        KI = null === AI ? 0 : performance.now(), aI = await XI
      } catch (SI) {
        throw new cI("decode", null !== LI && void 0 !== LI ? LI : `${II.byteLength} bytes`, {
          cause: SI
        })
      }
      if (null !== AI) try {
        AI({
          url: LI,
          bytes: II.byteLength,
          width: aI.width,
          height: aI.height,
          startMs: XI,
          returnedMs: KI,
          resolvedMs: performance.now()
        })
      } catch (fI) {
        console.warn("an image decode listener threw", fI)
      }
      return aI
    }
    async function dI(II, LI, eI) {
      const AI = URL.createObjectURL(new Blob([II.slice()], {
        type: "image/png"
      }));
      try {
        const II = new Image;
        return II.src = AI, await II.decode(), await createImageBitmap(II, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: eI
        })
      } catch (XI) {
        throw new cI("decode", null !== LI && void 0 !== LI ? LI : `${II.byteLength} bytes`, {
          cause: XI
        })
      } finally {
        URL.revokeObjectURL(AI)
      }
    }
    let CI = null;
    const wI = new Map;
    let mI = 1;
    const UI = new Map;
    const sI = new Map,
      WI = new Map;
    let FI = null;

    function lI(II) {
      var LI;
      if (CI = II, null !== II) {
        null === (LI = II.rR) || void 0 === LI || LI.call(II, OI);
        for (const [LI, eI] of wI) nI(II, LI, eI);
        wI.clear()
      }
    }

    function nI(II, LI, eI) {
      UI.has(LI) && void 0 !== II.kR ? II.kR(LI, eI) : II.gR(LI, eI)
    }

    function DI(II, LI) {
      CI ? nI(CI, II, LI) : wI.set(II, LI)
    }

    function OI(II) {
      const LI = UI.get(II);
      void 0 !== LI && (LI.wanted = !0, MI(II, LI))
    }

    function MI(II, LI) {
      if (LI.trying || !LI.wanted || UI.get(II) !== LI) return;
      const eI = function(II) {
        const LI = null === II.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          eI = LI && II.failures >= vI && II.failures % 2 === 0 ? "image" : "blob";
        if (II.unsettled[eI] < TI) return eI;
        const AI = "image" === eI ? "blob" : "image";
        return ("blob" === AI || LI) && II.unsettled[AI] < TI ? AI : null
      }(LI);
      null !== eI ? (LI.trying = !0, (0, KI.n)((AI => {
        UI.get(II) === LI && LI.wanted ? function(II, LI, eI, AI) {
          LI.unsettled[eI]++;
          let XI = !1;
          const aI = setTimeout((() => {
              fI(new Error(`unsettled after ${yI} ms`))
            }), yI),
            SI = () => !XI && (XI = !0, clearTimeout(aI), LI.trying = !1, AI(), !0),
            fI = eI => {
              SI() && UI.get(II) === LI && LI.wanted && (LI.failures++, (0, KI.g)(), 1 === LI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, eI), setTimeout((() => {
                MI(II, LI)
              }), Math.min(GI * 2 ** (LI.failures - 1), uI)))
            };
          let TI = !0;
          const vI = () => {
              TI && (TI = !1, LI.unsettled[eI]--, LI.blocked && (LI.blocked = !1, MI(II, LI)))
            },
            cI = setTimeout(vI, HI),
            JI = () => {
              clearTimeout(cI), vI()
            };
          (async function(II, LI) {
            if (null !== II.rederive) return II.rederive();
            return ("image" === LI ? dI : zI)(II.bytes, II.url, II.orientation)
          })(LI, eI).then((eI => {
            SI(), UI.get(II) === LI && LI.wanted ? (LI.wanted = !1, LI.failures = 0, (0, KI.k)(), DI(II, eI)) : eI.close(), JI()
          }), (II => {
            fI(II), JI()
          }))
        }(II, LI, eI, AI) : (LI.trying = !1, AI())
      }))) : LI.blocked = !0
    }

    function NI() {
      var II;
      return "function" === typeof(null === (II = CI) || void 0 === II ? void 0 : II.gII)
    }

    function ZI(II, LI, eI) {
      const AI = CI;
      if (void 0 === (null === AI || void 0 === AI ? void 0 : AI.gII)) return null;
      const XI = mI++;
      return AI.gII(XI, LI, eI, II), XI
    }

    function jI(II, LI, eI, AI) {
      const XI = mI++;
      if ((0, aI.o)()) {
        const aI = II.width * II.height * 4;
        UI.set(XI, {
          bytes: LI,
          rederive: eI,
          decodedBytes: aI,
          url: AI,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, KI.l)(LI.byteLength, aI)
      }
      return DI(XI, II), XI
    }
    async function QI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI.A,
        XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (aI && "string" === typeof LI && function() {
          if (null === FI) {
            if ("undefined" === typeof window) return !1;
            let II = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === II) try {
              II = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            FI = "off" !== II
          }
          return FI
        }()) {
        const AI = function(II, LI, eI, AI) {
          const XI = `${eI} ${II}`,
            aI = sI.get(XI);
          if (void 0 === aI) {
            const aI = {
              key: XI,
              holders: new Set([AI]),
              loaded: iI(II, LI, eI, !0)
            };
            return sI.set(XI, aI), aI.loaded.then((II => {
              WI.set(II.id, aI)
            }), (() => {
              sI.get(XI) === aI && sI.delete(XI)
            })), aI.loaded
          }
          if (aI.holders.has(AI)) return null;
          return aI.holders.add(AI), aI.loaded.catch((() => iI(II, LI, eI, !0)))
        }(LI, eI, XI, II);
        if (null !== AI) return AI
      }
      return iI(LI, eI, XI, aI)
    }
    async function iI(II, LI, eI, AI) {
      const GI = "string" === typeof II ? II : null,
        uI = await BI(II, LI),
        yI = await zI(uI, GI, eI),
        {
          width: TI,
          height: HI
        } = yI,
        vI = mI++,
        cI = TI * HI * 4;
      if (AI && cI >= ((0, XI.j)() ? fI : SI) || (0, aI.o)()) {
        const II = 0 === uI.byteOffset && uI.byteLength === uI.buffer.byteLength ? uI : uI.slice();
        UI.set(vI, {
          bytes: II,
          rederive: null,
          decodedBytes: cI,
          url: GI,
          orientation: eI,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, KI.l)(II.byteLength, cI)
      }
      return DI(vI, yI), {
        id: vI,
        width: TI,
        height: HI
      }
    }

    function VI(II, LI) {
      const eI = WI.get(LI);
      void 0 !== eI && (!eI.holders.delete(II) || eI.holders.size > 0) || xI(LI)
    }

    function EI(II) {
      const LI = WI.get(II);
      void 0 !== LI && LI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : xI(II)
    }

    function xI(II) {
      var LI;
      const eI = WI.get(II);
      void 0 !== eI && (WI.delete(II), sI.get(eI.key) === eI && sI.delete(eI.key)),
        function(II) {
          const LI = UI.get(II);
          void 0 !== LI && (UI.delete(II), (0, KI.l)(LI.bytes.byteLength, LI.decodedBytes, -1))
        }(II);
      const AI = wI.get(II);
      if (AI) return AI.close(), void wI.delete(II);
      null === (LI = CI) || void 0 === LI || LI.oR(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);