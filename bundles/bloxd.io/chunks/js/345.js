export const id = 345;
export const ids = [345];
export const modules = {
  44317: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      g: () => vF,
      j: () => bF,
      l: () => eF,
      m: () => GF,
      q: () => CF
    });
    const EF = 4,
      VF = 1e4;
    let UF = 0,
      ZF = 0,
      pF = 0,
      uF = 0,
      HF = 0,
      NF = 0,
      rF = !1;
    const AF = [];

    function CF(FF) {
      AF.push(FF), JF()
    }

    function JF() {
      if (!rF) {
        rF = !0;
        try {
          for (; NF < EF && AF.length > 0;) {
            const FF = AF.shift();
            NF++;
            let LF = !1;
            const yF = () => {
                LF || (LF = !0, clearTimeout(EF), NF--, JF())
              },
              EF = setTimeout(yF, VF);
            FF(yF)
          }
        } finally {
          rF = !1
        }
      }
    }

    function GF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      UF += yF, ZF += yF * FF, pF += yF * LF
    }

    function eF() {
      uF++
    }

    function bF() {
      HF++
    }

    function vF() {
      return {
        keptImages: UF,
        keptImageKiB: Math.round(ZF / 1024),
        keptDecodedKiB: Math.round(pF / 1024),
        imageRedecodes: uF,
        imageRedecodeFailures: HF
      }
    }
  },
  44230: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => aF,
      e: () => AF,
      g: () => QF,
      i: () => wF,
      l: () => MF,
      o: () => RF
    });
    var EF = yF(844),
      VF = yF(15),
      UF = yF(22),
      ZF = yF(6028),
      pF = yF(1609),
      uF = yF(39197),
      HF = yF(930),
      NF = yF(104),
      rF = yF(838);

    function AF() {
      var FF;
      const LF = (0, ZF.F)(),
        yF = function(FF, LF) {
          return {
            sampleCount: FF.antiAliasing ? 4 : 1,
            n: (0, ZF.w)(FF.pixelScale, LF),
            pixelated: (0, ZF.s)(FF.pixelSmoothing)
          }
        }(VF.b.get("clientEscMenuOptions"), LF);
      return yF.sampleCount > 1 && (0, uF.d)() && (yF.sampleCount = 1), yF.n = null !== (FF = (0, uF.m)()) && void 0 !== FF ? FF : yF.n, EF.h.includes((0, NF.getSoftwareRenderer)()) && (yF.sampleCount = 1, yF.n = Math.max(yF.n, (0, ZF.w)(rF.l.pixelScale, LF))), yF
    }
    let CF = null,
      JF = null;
    const GF = new Set;
    let eF = null;

    function bF() {
      for (const FF of GF) FF()
    }

    function vF() {
      if (null === CF) {
        const FF = document.createElement("div");
        FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), JF = FF, CF = new ZF.c(FF, bF)
      }
      return CF
    }

    function QF(FF) {
      const LF = (0, ZF.k)(),
        [yF, EF] = vF().size(LF);
      return (0, ZF.i)(yF, EF, LF, FF.n)
    }

    function MF(FF) {
      var LF, yF, EF, VF;
      const UF = (0, ZF.k)(),
        [uF, HF] = vF().size(UF);
      if (uF <= 0 || HF <= 0) return null;
      const NF = (0, ZF.i)(uF, HF, UF, AF().n);
      return (0, ZF.g)(FF, NF), FF.style.left = `${null!==(LF=null===(yF=eF)||void 0===yF?void 0:yF.rect.left)&&void 0!==LF?LF:0}px`, FF.style.top = `${null!==(EF=null===(VF=eF)||void 0===VF?void 0:VF.rect.top)&&void 0!==EF?EF:0}px`, (0, pF.wb)(FF.style, eF), NF
    }

    function wF(FF) {
      eF = FF, vF(), (0, pF.nb)(JF.style, FF, ""), bF()
    }

    function aF(FF, LF) {
      FF.style.imageRendering = (0, ZF.J)(LF.pixelated)
    }

    function RF(FF, LF) {
      const yF = (0, UF.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          aF(FF, AF()), LF()
        })),
        EF = (0, uF.y)(LF),
        VF = (0, HF.x)(LF);
      return vF(), GF.add(LF), () => {
        yF(), EF(), VF(), GF.delete(LF)
      }
    }
  },
  44311: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => WF,
      e: () => CF,
      g: () => GF,
      k: () => kF,
      l: () => eF,
      p: () => mF,
      q: () => QF,
      s: () => cF,
      u: () => KF,
      x: () => zF,
      z: () => BF
    });
    var EF = yF(3371),
      VF = yF(5899),
      UF = yF(5922),
      ZF = yF(44317);
    const pF = 8388608,
      uF = 65536;
    const HF = 1e3,
      NF = 3e4,
      rF = ZF.c,
      AF = 2,
      CF = 6e4,
      JF = 2;
    class GF extends Error {
      constructor(FF, LF, yF) {
        super(`${"fetch"===FF?"fetching":"decoding"} ${LF} failed`, yF), this.stage = FF, this.source = LF, this.name = "ShellImageError"
      }
    }
    async function eF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF.A,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return MF(await bF(FF, LF), "string" === typeof FF ? FF : null, yF)
    }
    async function bF(FF, LF) {
      if ("string" !== typeof FF) return FF;
      try {
        return await LF(FF)
      } catch (yF) {
        throw new GF("fetch", FF, {
          cause: yF
        })
      }
    }
    let vF = null;

    function QF(FF) {
      vF = FF
    }
    async function MF(FF, LF, yF) {
      const EF = vF,
        VF = null === EF ? 0 : performance.now();
      let UF, ZF = 0;
      try {
        const LF = new Blob([FF.slice()], {
            type: "image/png"
          }),
          VF = createImageBitmap(LF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: yF
          });
        ZF = null === EF ? 0 : performance.now(), UF = await VF
      } catch (pF) {
        throw new GF("decode", null !== LF && void 0 !== LF ? LF : `${FF.byteLength} bytes`, {
          cause: pF
        })
      }
      if (null !== EF) try {
        EF({
          url: LF,
          bytes: FF.byteLength,
          width: UF.width,
          height: UF.height,
          startMs: VF,
          returnedMs: ZF,
          resolvedMs: performance.now()
        })
      } catch (uF) {
        console.warn("an image decode listener threw", uF)
      }
      return UF
    }
    async function wF(FF, LF, yF) {
      const EF = URL.createObjectURL(new Blob([FF.slice()], {
        type: "image/png"
      }));
      try {
        const FF = new Image;
        return FF.src = EF, await FF.decode(), await createImageBitmap(FF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: yF
        })
      } catch (VF) {
        throw new GF("decode", null !== LF && void 0 !== LF ? LF : `${FF.byteLength} bytes`, {
          cause: VF
        })
      } finally {
        URL.revokeObjectURL(EF)
      }
    }
    let aF = null;
    const RF = new Map;
    let qF = 1;
    const gF = new Map;
    const fF = new Map,
      tF = new Map;
    let XF = null;

    function kF(FF) {
      var LF;
      if (aF = FF, null !== FF) {
        null === (LF = FF.p_) || void 0 === LF || LF.call(FF, IF);
        for (const [LF, yF] of RF) PF(FF, LF, yF);
        RF.clear()
      }
    }

    function PF(FF, LF, yF) {
      gF.has(LF) && void 0 !== FF.A_ ? FF.A_(LF, yF) : FF.N_(LF, yF)
    }

    function nF(FF, LF) {
      aF ? PF(aF, FF, LF) : RF.set(FF, LF)
    }

    function IF(FF) {
      const LF = gF.get(FF);
      void 0 !== LF && (LF.wanted = !0, DF(FF, LF))
    }

    function DF(FF, LF) {
      if (LF.trying || !LF.wanted || gF.get(FF) !== LF) return;
      const yF = function(FF) {
        const LF = null === FF.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          yF = LF && FF.failures >= JF && FF.failures % 2 === 0 ? "image" : "blob";
        if (FF.unsettled[yF] < AF) return yF;
        const EF = "image" === yF ? "blob" : "image";
        return ("blob" === EF || LF) && FF.unsettled[EF] < AF ? EF : null
      }(LF);
      null !== yF ? (LF.trying = !0, (0, ZF.q)((EF => {
        gF.get(FF) === LF && LF.wanted ? function(FF, LF, yF, EF) {
          LF.unsettled[yF]++;
          let VF = !1;
          const UF = setTimeout((() => {
              uF(new Error(`unsettled after ${rF} ms`))
            }), rF),
            pF = () => !VF && (VF = !0, clearTimeout(UF), LF.trying = !1, EF(), !0),
            uF = yF => {
              pF() && gF.get(FF) === LF && LF.wanted && (LF.failures++, (0, ZF.j)(), 1 === LF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, yF), setTimeout((() => {
                DF(FF, LF)
              }), Math.min(HF * 2 ** (LF.failures - 1), NF)))
            };
          let AF = !0;
          const JF = () => {
              AF && (AF = !1, LF.unsettled[yF]--, LF.blocked && (LF.blocked = !1, DF(FF, LF)))
            },
            GF = setTimeout(JF, CF),
            eF = () => {
              clearTimeout(GF), JF()
            };
          (async function(FF, LF) {
            if (null !== FF.rederive) return FF.rederive();
            return ("image" === LF ? wF : MF)(FF.bytes, FF.url, FF.orientation)
          })(LF, yF).then((yF => {
            pF(), gF.get(FF) === LF && LF.wanted ? (LF.wanted = !1, LF.failures = 0, (0, ZF.l)(), nF(FF, yF)) : yF.close(), eF()
          }), (FF => {
            uF(FF), eF()
          }))
        }(FF, LF, yF, EF) : (LF.trying = !1, EF())
      }))) : LF.blocked = !0
    }

    function WF() {
      var FF;
      return "function" === typeof(null === (FF = aF) || void 0 === FF ? void 0 : FF.XLF)
    }

    function KF(FF, LF, yF) {
      const EF = aF;
      if (void 0 === (null === EF || void 0 === EF ? void 0 : EF.XLF)) return null;
      const VF = qF++;
      return EF.XLF(VF, LF, yF, FF), VF
    }

    function cF(FF, LF, yF, EF) {
      const VF = qF++;
      if ((0, UF.h)()) {
        const UF = FF.width * FF.height * 4;
        gF.set(VF, {
          bytes: LF,
          rederive: yF,
          decodedBytes: UF,
          url: EF,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, ZF.m)(LF.byteLength, UF)
      }
      return nF(VF, FF), VF
    }
    async function mF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF.A,
        VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        UF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (UF && "string" === typeof LF && function() {
          if (null === XF) {
            if ("undefined" === typeof window) return !1;
            let FF = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === FF) try {
              FF = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            XF = "off" !== FF
          }
          return XF
        }()) {
        const EF = function(FF, LF, yF, EF) {
          const VF = `${yF} ${FF}`,
            UF = fF.get(VF);
          if (void 0 === UF) {
            const UF = {
              key: VF,
              holders: new Set([EF]),
              loaded: hF(FF, LF, yF, !0)
            };
            return fF.set(VF, UF), UF.loaded.then((FF => {
              tF.set(FF.id, UF)
            }), (() => {
              fF.get(VF) === UF && fF.delete(VF)
            })), UF.loaded
          }
          if (UF.holders.has(EF)) return null;
          return UF.holders.add(EF), UF.loaded.catch((() => hF(FF, LF, yF, !0)))
        }(LF, yF, VF, FF);
        if (null !== EF) return EF
      }
      return hF(LF, yF, VF, UF)
    }
    async function hF(FF, LF, yF, EF) {
      const HF = "string" === typeof FF ? FF : null,
        NF = await bF(FF, LF),
        rF = await MF(NF, HF, yF),
        {
          width: AF,
          height: CF
        } = rF,
        JF = qF++,
        GF = AF * CF * 4;
      if (EF && GF >= ((0, VF.f)() ? uF : pF) || (0, UF.h)()) {
        const FF = 0 === NF.byteOffset && NF.byteLength === NF.buffer.byteLength ? NF : NF.slice();
        gF.set(JF, {
          bytes: FF,
          rederive: null,
          decodedBytes: GF,
          url: HF,
          orientation: yF,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, ZF.m)(FF.byteLength, GF)
      }
      return nF(JF, rF), {
        id: JF,
        width: AF,
        height: CF
      }
    }

    function zF(FF, LF) {
      const yF = tF.get(LF);
      void 0 !== yF && (!yF.holders.delete(FF) || yF.holders.size > 0) || oF(LF)
    }

    function BF(FF) {
      const LF = tF.get(FF);
      void 0 !== LF && LF.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${FF} is shared: releaseHeldImage releases it once its last holder does`) : oF(FF)
    }

    function oF(FF) {
      var LF;
      const yF = tF.get(FF);
      void 0 !== yF && (tF.delete(FF), fF.get(yF.key) === yF && fF.delete(yF.key)),
        function(FF) {
          const LF = gF.get(FF);
          void 0 !== LF && (gF.delete(FF), (0, ZF.m)(LF.bytes.byteLength, LF.decodedBytes, -1))
        }(FF);
      const EF = RF.get(FF);
      if (EF) return EF.close(), void RF.delete(FF);
      null === (LF = aF) || void 0 === LF || LF.J_(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);