export const id = 349;
export const ids = [349];
export const modules = {
  45044: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Nm,
      l: () => Im,
      o: () => lm,
      r: () => Rm,
      s: () => am
    });
    const dm = 4,
      xm = 1e4;
    let Am = 0,
      Dm = 0,
      Bm = 0,
      Pm = 0,
      Lm = 0,
      Fm = 0,
      hm = !1;
    const bm = [];

    function am(mm) {
      bm.push(mm), km()
    }

    function km() {
      if (!hm) {
        hm = !0;
        try {
          for (; Fm < dm && bm.length > 0;) {
            const mm = bm.shift();
            Fm++;
            let Hm = !1;
            const Um = () => {
                Hm || (Hm = !0, clearTimeout(dm), Fm--, km())
              },
              dm = setTimeout(Um, xm);
            mm(Um)
          }
        } finally {
          hm = !1
        }
      }
    }

    function Rm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      Am += Um, Dm += Um * mm, Bm += Um * Hm
    }

    function lm() {
      Pm++
    }

    function Im() {
      Lm++
    }

    function Nm() {
      return {
        keptImages: Am,
        keptImageKiB: Math.round(Dm / 1024),
        keptDecodedKiB: Math.round(Bm / 1024),
        imageRedecodes: Pm,
        imageRedecodeFailures: Lm
      }
    }
  },
  44935: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Km,
      f: () => bm,
      h: () => sm,
      k: () => Mm,
      l: () => pm,
      p: () => Qm
    });
    var dm = Um(891),
      xm = Um(14),
      Am = Um(17),
      Dm = Um(6606),
      Bm = Um(1603),
      Pm = Um(39925),
      Lm = Um(950),
      Fm = Um(92),
      hm = Um(888);

    function bm() {
      var mm;
      const Hm = (0, Dm.P)(),
        Um = function(mm, Hm) {
          return {
            sampleCount: mm.antiAliasing ? 4 : 1,
            n: (0, Dm.F)(mm.pixelScale, Hm),
            pixelated: (0, Dm.B)(mm.pixelSmoothing)
          }
        }(xm.d.get("clientEscMenuOptions"), Hm);
      return Um.sampleCount > 1 && (0, Pm.c)() && (Um.sampleCount = 1), Um.n = null !== (mm = (0, Pm.z)()) && void 0 !== mm ? mm : Um.n, dm.g.includes((0, Fm.getSoftwareRenderer)()) && (Um.sampleCount = 1, Um.n = Math.max(Um.n, (0, Dm.F)(hm.l.pixelScale, Hm))), Um
    }
    let am = null,
      km = null;
    const Rm = new Set;
    let lm = null;

    function Im() {
      for (const mm of Rm) mm()
    }

    function Nm() {
      if (null === am) {
        const mm = document.createElement("div");
        mm.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", mm.setAttribute("aria-hidden", "true"), document.body.append(mm), km = mm, am = new Dm.c(mm, Im)
      }
      return am
    }

    function sm(mm) {
      const Hm = (0, Dm.m)(),
        [Um, dm] = Nm().size(Hm);
      return (0, Dm.i)(Um, dm, Hm, mm.n)
    }

    function pm(mm) {
      var Hm, Um, dm, xm;
      const Am = (0, Dm.m)(),
        [Pm, Lm] = Nm().size(Am);
      if (Pm <= 0 || Lm <= 0) return null;
      const Fm = (0, Dm.i)(Pm, Lm, Am, bm().n);
      return (0, Dm.g)(mm, Fm), mm.style.left = `${null!==(Hm=null===(Um=lm)||void 0===Um?void 0:Um.rect.left)&&void 0!==Hm?Hm:0}px`, mm.style.top = `${null!==(dm=null===(xm=lm)||void 0===xm?void 0:xm.rect.top)&&void 0!==dm?dm:0}px`, (0, Bm.Gb)(mm.style, lm), Fm
    }

    function Mm(mm) {
      lm = mm, Nm(), (0, Bm.xb)(km.style, mm, ""), Im()
    }

    function Km(mm, Hm) {
      mm.style.imageRendering = (0, Dm.R)(Hm.pixelated)
    }

    function Qm(mm, Hm) {
      const Um = (0, Am.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          Km(mm, bm()), Hm()
        })),
        dm = (0, Pm.J)(Hm),
        xm = (0, Lm.n)(Hm);
      return Nm(), Rm.add(Hm), () => {
        Um(), dm(), xm(), Rm.delete(Hm)
      }
    }
  },
  45013: (mm, Hm, Um) => {
    Um.d(Hm, {
      D: () => HH,
      H: () => fm,
      b: () => sm,
      e: () => Mm,
      i: () => ym,
      l: () => Km,
      o: () => Ym,
      p: () => cm,
      q: () => Tm,
      u: () => wm,
      x: () => Gm,
      z: () => mH
    });
    var dm = Um(4164),
      xm = Um(1607),
      Am = Um(45022),
      Dm = Um(1207),
      Bm = Um(843),
      Pm = Um(45029),
      Lm = Um(6484),
      Fm = Um(6489),
      hm = Um(45044),
      bm = Um(39933);
    const am = 8388608,
      km = 65536;
    const Rm = 1e3,
      lm = 3e4,
      Im = hm.e,
      Nm = 2,
      sm = 6e4,
      pm = 2;
    class Mm extends Error {
      constructor(mm, Hm, Um) {
        super(`${"fetch"===mm?"fetching":"decoding"} ${Hm} failed`, Um), this.stage = mm, this.source = Hm, this.name = "ShellImageError"
      }
    }
    async function Km(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dm.J,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Xm(await Qm(mm, Hm), "string" === typeof mm ? mm : null, Um)
    }
    async function Qm(mm, Hm) {
      if ("string" !== typeof mm) return mm;
      try {
        return await Hm(mm)
      } catch (Um) {
        throw new Mm("fetch", mm, {
          cause: Um
        })
      }
    }
    let qm = null;

    function cm(mm) {
      qm = mm
    }
    async function Xm(mm, Hm, Um) {
      const dm = qm,
        xm = null === dm ? 0 : performance.now();
      let Am, Dm = 0;
      try {
        const Hm = new Blob([mm.slice()], {
            type: "image/png"
          }),
          xm = createImageBitmap(Hm, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Um
          });
        Dm = null === dm ? 0 : performance.now(), Am = await xm
      } catch (Bm) {
        throw new Mm("decode", null !== Hm && void 0 !== Hm ? Hm : `${mm.byteLength} bytes`, {
          cause: Bm
        })
      }
      if (null !== dm) try {
        dm({
          url: Hm,
          bytes: mm.byteLength,
          width: Am.width,
          height: Am.height,
          startMs: xm,
          returnedMs: Dm,
          resolvedMs: performance.now()
        })
      } catch (Pm) {
        console.warn("an image decode listener threw", Pm)
      }
      return Am
    }
    async function tm(mm, Hm, Um) {
      const dm = URL.createObjectURL(new Blob([mm.slice()], {
        type: "image/png"
      }));
      try {
        const mm = new Image;
        return mm.src = dm, await mm.decode(), await createImageBitmap(mm, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Um
        })
      } catch (xm) {
        throw new Mm("decode", null !== Hm && void 0 !== Hm ? Hm : `${mm.byteLength} bytes`, {
          cause: xm
        })
      } finally {
        URL.revokeObjectURL(dm)
      }
    }
    let jm = null;
    const Zm = new Map;
    let Cm = 1;
    const nm = new Map;

    function om(mm) {
      if ("undefined" === typeof window) return null;
      const Hm = new URLSearchParams(window.location.search).get(mm);
      if (null !== Hm) return Hm;
      try {
        return window.localStorage.getItem(mm)
      } catch {
        return null
      }
    }

    function zm() {
      var mm;
      if (void 0 === (null === (mm = jm) || void 0 === mm ? void 0 : mm.AHm) || (0, Fm.j)()) return !1;
      const Hm = om("labImageLevels");
      return "on" === Hm || "off" === Hm ? "on" === Hm : (0, bm.e)()
    }
    let Jm = !1;
    async function um(mm, Hm, Um) {
      if (!zm()) return null;
      const dm = Jm ? null : new Pm.c,
        Lm = await (0, Am.m)(mm, "flipY" === Hm, Um.bleed, dm).catch((mm => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", mm), "not_sent")));
      return "string" === typeof Lm ? (function(mm, Hm) {
        Jm || null === Hm || (Jm = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${mm} (said once a page)`), (0, xm.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, Dm.d)(),
          why: mm,
          site: Bm.siteUsed,
          ...Hm.report((0, Am.g)())
        }))
      }(Lm, dm), null) : (null === dm || void 0 === dm || dm.end(), em(Lm))
    }

    function Tm(mm) {
      return zm() ? em(mm()) : null
    }

    function em(mm) {
      var Hm;
      let {
        width: Um,
        height: dm,
        texels: xm
      } = mm;
      if (void 0 === (null === (Hm = jm) || void 0 === Hm ? void 0 : Hm.AHm)) return null;
      const Am = Cm++;
      return jm.AHm(Am, Um, dm, xm), {
        id: Am,
        width: Um,
        height: dm
      }
    }
    const Sm = new Map,
      rm = new Map;
    let gm = null;

    function ym(mm) {
      var Hm;
      if (jm = mm, null !== mm) {
        null === (Hm = mm.QG) || void 0 === Hm || Hm.call(mm, Wm), zm() && (0, Am.t)();
        for (const [Hm, Um] of Zm) Em(mm, Hm, Um);
        Zm.clear()
      }
    }

    function Em(mm, Hm, Um) {
      nm.has(Hm) && void 0 !== mm.rG ? mm.rG(Hm, Um) : mm.vG(Hm, Um)
    }

    function Vm(mm, Hm) {
      jm ? Em(jm, mm, Hm) : Zm.set(mm, Hm)
    }

    function Wm(mm) {
      const Hm = nm.get(mm);
      void 0 !== Hm && (Hm.wanted = !0, Om(mm, Hm))
    }

    function Om(mm, Hm) {
      if (Hm.trying || !Hm.wanted || nm.get(mm) !== Hm) return;
      const Um = function(mm) {
        const Hm = null === mm.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Um = Hm && mm.failures >= pm && mm.failures % 2 === 0 ? "image" : "blob";
        if (mm.unsettled[Um] < Nm) return Um;
        const dm = "image" === Um ? "blob" : "image";
        return ("blob" === dm || Hm) && mm.unsettled[dm] < Nm ? dm : null
      }(Hm);
      null !== Um ? (Hm.trying = !0, (0, hm.s)((dm => {
        nm.get(mm) === Hm && Hm.wanted ? function(mm, Hm, Um, dm) {
          Hm.unsettled[Um]++;
          let xm = !1;
          const Am = setTimeout((() => {
              Bm(new Error(`unsettled after ${Im} ms`))
            }), Im),
            Dm = () => !xm && (xm = !0, clearTimeout(Am), Hm.trying = !1, dm(), !0),
            Bm = Um => {
              Dm() && nm.get(mm) === Hm && Hm.wanted && (Hm.failures++, (0, hm.l)(), 1 === Hm.failures && console.warn(`shellImages: decoding image ${mm} again failed; trying again until it decodes`, Um), setTimeout((() => {
                Om(mm, Hm)
              }), Math.min(Rm * 2 ** (Hm.failures - 1), lm)))
            };
          let Pm = !0;
          const Lm = () => {
              Pm && (Pm = !1, Hm.unsettled[Um]--, Hm.blocked && (Hm.blocked = !1, Om(mm, Hm)))
            },
            Fm = setTimeout(Lm, sm),
            bm = () => {
              clearTimeout(Fm), Lm()
            };
          (async function(mm, Hm) {
            if (null !== mm.rederive) return mm.rederive();
            return ("image" === Hm ? tm : Xm)(mm.bytes, mm.url, mm.orientation)
          })(Hm, Um).then((Um => {
            Dm(), nm.get(mm) === Hm && Hm.wanted ? (Hm.wanted = !1, Hm.failures = 0, (0, hm.o)(), Vm(mm, Um)) : Um.close(), bm()
          }), (mm => {
            Bm(mm), bm()
          }))
        }(mm, Hm, Um, dm) : (Hm.trying = !1, dm())
      }))) : Hm.blocked = !0
    }

    function fm() {
      var mm;
      return "function" === typeof(null === (mm = jm) || void 0 === mm ? void 0 : mm.DHm)
    }

    function Gm(mm, Hm, Um) {
      const dm = jm;
      if (void 0 === (null === dm || void 0 === dm ? void 0 : dm.DHm)) return null;
      const xm = Cm++;
      return dm.DHm(xm, Hm, Um, mm), xm
    }

    function wm(mm, Hm, Um, dm) {
      const xm = Cm++;
      if ((0, Fm.j)()) {
        const Am = mm.width * mm.height * 4;
        nm.set(xm, {
          bytes: Hm,
          rederive: Um,
          decodedBytes: Am,
          url: dm,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, hm.r)(Hm.byteLength, Am)
      }
      return Vm(xm, mm), xm
    }
    async function Ym(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm.J,
        xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (Am && "string" === typeof Hm && function() {
          if (null === gm) {
            if ("undefined" === typeof window) return !1;
            gm = "off" !== om("labAtlasReuse")
          }
          return gm
        }()) {
        const dm = function(mm, Hm, Um, dm) {
          const xm = `${Um} ${mm}`,
            Am = Sm.get(xm);
          if (void 0 === Am) {
            const Am = {
              key: xm,
              holders: new Set([dm]),
              loaded: im(mm, Hm, Um, !0)
            };
            return Sm.set(xm, Am), Am.loaded.then((mm => {
              rm.set(mm.id, Am)
            }), (() => {
              Sm.get(xm) === Am && Sm.delete(xm)
            })), Am.loaded
          }
          if (Am.holders.has(dm)) return null;
          return Am.holders.add(dm), Am.loaded.catch((() => im(mm, Hm, Um, !0)))
        }(Hm, Um, xm, mm);
        if (null !== dm) return dm
      }
      return im(Hm, Um, xm, Am, Dm)
    }
    async function im(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Am = "string" === typeof mm ? mm : null,
        Dm = await Qm(mm, Hm),
        Bm = null === xm ? null : await um(Dm, Um, xm);
      if (null !== Bm) return Bm;
      const Pm = await Xm(Dm, Am, Um),
        {
          width: bm,
          height: Rm
        } = Pm,
        lm = Cm++,
        Im = bm * Rm * 4;
      if (dm && Im >= ((0, Lm.k)() ? km : am) || (0, Fm.j)()) {
        const mm = 0 === Dm.byteOffset && Dm.byteLength === Dm.buffer.byteLength ? Dm : Dm.slice();
        nm.set(lm, {
          bytes: mm,
          rederive: null,
          decodedBytes: Im,
          url: Am,
          orientation: Um,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, hm.r)(mm.byteLength, Im)
      }
      return Vm(lm, Pm), {
        id: lm,
        width: bm,
        height: Rm
      }
    }

    function mH(mm, Hm) {
      const Um = rm.get(Hm);
      void 0 !== Um && (!Um.holders.delete(mm) || Um.holders.size > 0) || UH(Hm)
    }

    function HH(mm) {
      const Hm = rm.get(mm);
      void 0 !== Hm && Hm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : UH(mm)
    }

    function UH(mm) {
      var Hm;
      const Um = rm.get(mm);
      void 0 !== Um && (rm.delete(mm), Sm.get(Um.key) === Um && Sm.delete(Um.key)),
        function(mm) {
          const Hm = nm.get(mm);
          void 0 !== Hm && (nm.delete(mm), (0, hm.r)(Hm.bytes.byteLength, Hm.decodedBytes, -1))
        }(mm);
      const dm = Zm.get(mm);
      if (dm) return dm.close(), void Zm.delete(mm);
      null === (Hm = jm) || void 0 === Hm || Hm.WG(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);