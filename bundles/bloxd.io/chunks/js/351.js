export const id = 351;
export const ids = [351];
export const modules = {
  44659: (mm, xm, Qm) => {
    function am(mm) {
      return "string" === typeof mm ? mm : mm.key
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    });
    class Xm {
      constructor(mm, xm) {
        this.layout = xm, this.layers = new Map;
        const Qm = mm.split("\n"),
          am = xm.imagesPerAtlas.reduce(((mm, xm) => mm + xm), 0);
        Qm.length === am && xm.blockAtlasUrls.length === xm.imagesPerAtlas.length ? Qm.forEach(((mm, xm) => {
          this.layers.set(mm, xm)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Qm.length} texture names for the built atlas's ${am} layers`)
      }
      cell(mm, xm) {
        const Qm = this.layers.get(mm);
        if (void 0 === Qm) return null;
        const {
          blockAtlasUrls: am,
          imagesPerAtlas: Xm,
          blockAtlasWidth: Om
        } = this.layout;
        let nm = 0,
          gm = Qm;
        for (; gm >= Xm[nm];) gm -= Xm[nm], nm++;
        return {
          key: `atlas:${Qm}`,
          sheetUrl: am[nm],
          top: gm * Om,
          size: Om,
          fileUrl: xm
        }
      }
    }
  },
  44668: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => Pm,
      j: () => um,
      l: () => Dm,
      o: () => Vm,
      p: () => Fm
    });
    const am = 4,
      Xm = 1e4;
    let Om = 0,
      nm = 0,
      gm = 0,
      Ym = 0,
      cm = 0,
      Km = 0,
      ym = !1;
    const em = [];

    function Fm(mm) {
      em.push(mm), bm()
    }

    function bm() {
      if (!ym) {
        ym = !0;
        try {
          for (; Km < am && em.length > 0;) {
            const mm = em.shift();
            Km++;
            let xm = !1;
            const Qm = () => {
                xm || (xm = !0, clearTimeout(am), Km--, bm())
              },
              am = setTimeout(Qm, Xm);
            mm(Qm)
          }
        } finally {
          ym = !1
        }
      }
    }

    function Vm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      Om += Qm, nm += Qm * mm, gm += Qm * xm
    }

    function Dm() {
      Ym++
    }

    function um() {
      cm++
    }

    function Pm() {
      return {
        keptImages: Om,
        keptImageKiB: Math.round(nm / 1024),
        keptDecodedKiB: Math.round(gm / 1024),
        imageRedecodes: Ym,
        imageRedecodeFailures: cm
      }
    }
  },
  44563: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Zm,
      c: () => em,
      f: () => tm,
      h: () => Am,
      k: () => Jm,
      o: () => km
    });
    var am = Qm(882),
      Xm = Qm(16),
      Om = Qm(23),
      nm = Qm(6670),
      gm = Qm(1588),
      Ym = Qm(39637),
      cm = Qm(954),
      Km = Qm(89),
      ym = Qm(875);

    function em() {
      var mm;
      const xm = (0, nm.E)(),
        Qm = function(mm, xm) {
          return {
            sampleCount: mm.antiAliasing ? 4 : 1,
            n: (0, nm.v)(mm.pixelScale, xm),
            pixelated: (0, nm.t)(mm.pixelSmoothing)
          }
        }(Xm.e.get("clientEscMenuOptions"), xm);
      return Qm.sampleCount > 1 && (0, Ym.e)() && (Qm.sampleCount = 1), Qm.n = null !== (mm = (0, Ym.B)()) && void 0 !== mm ? mm : Qm.n, am.i.includes((0, Km.getSoftwareRenderer)()) && (Qm.sampleCount = 1, Qm.n = Math.max(Qm.n, (0, nm.v)(ym.s.pixelScale, xm))), Qm
    }
    let Fm = null,
      bm = null;
    const Vm = new Set;
    let Dm = null;

    function um() {
      for (const mm of Vm) mm()
    }

    function Pm() {
      if (null === Fm) {
        const mm = document.createElement("div");
        mm.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", mm.setAttribute("aria-hidden", "true"), document.body.append(mm), bm = mm, Fm = new nm.d(mm, um)
      }
      return Fm
    }

    function tm(mm) {
      const xm = (0, nm.j)(),
        [Qm, am] = Pm().size(xm);
      return (0, nm.h)(Qm, am, xm, mm.n)
    }

    function Jm(mm) {
      var xm, Qm, am, Xm;
      const Om = (0, nm.j)(),
        [Ym, cm] = Pm().size(Om);
      if (Ym <= 0 || cm <= 0) return null;
      const Km = (0, nm.h)(Ym, cm, Om, em().n);
      return (0, nm.f)(mm, Km), mm.style.left = `${null!==(xm=null===(Qm=Dm)||void 0===Qm?void 0:Qm.rect.left)&&void 0!==xm?xm:0}px`, mm.style.top = `${null!==(am=null===(Xm=Dm)||void 0===Xm?void 0:Xm.rect.top)&&void 0!==am?am:0}px`, (0, gm.Bb)(mm.style, Dm), Km
    }

    function Am(mm) {
      Dm = mm, Pm(), (0, gm.xb)(bm.style, mm, ""), um()
    }

    function Zm(mm, xm) {
      mm.style.imageRendering = (0, nm.G)(xm.pixelated)
    }

    function km(mm, xm) {
      const Qm = (0, Om.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          Zm(mm, em()), xm()
        })),
        am = (0, Ym.O)(xm),
        Xm = (0, cm.s)(xm);
      return Pm(), Vm.add(xm), () => {
        Qm(), am(), Xm(), Vm.delete(xm)
      }
    }
  },
  44638: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => xx,
      C: () => zm,
      e: () => tm,
      g: () => Am,
      h: () => Mm,
      i: () => Zm,
      k: () => Rm,
      n: () => Sm,
      q: () => Im,
      t: () => Cm,
      x: () => Lm,
      z: () => mx
    });
    var am = Qm(4176),
      Xm = Qm(1595),
      Om = Qm(44642),
      nm = Qm(1210),
      gm = Qm(822),
      Ym = Qm(44644),
      cm = Qm(6571),
      Km = Qm(6580),
      ym = Qm(44668),
      em = Qm(39642);
    const Fm = 8388608,
      bm = 65536;
    const Vm = 1e3,
      Dm = 3e4,
      um = ym.e,
      Pm = 2,
      tm = 6e4,
      Jm = 2;
    class Am extends Error {
      constructor(mm, xm, Qm) {
        super(`${"fetch"===mm?"fetching":"decoding"} ${xm} failed`, Qm), this.stage = mm, this.source = xm, this.name = "ShellImageError"
      }
    }
    async function Zm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am.C,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Tm(await km(mm, xm), "string" === typeof mm ? mm : null, Qm)
    }
    async function km(mm, xm) {
      if ("string" !== typeof mm) return mm;
      try {
        return await xm(mm)
      } catch (Qm) {
        throw new Am("fetch", mm, {
          cause: Qm
        })
      }
    }
    let om = null;

    function Sm(mm) {
      om = mm
    }
    async function Tm(mm, xm, Qm) {
      const am = om,
        Xm = null === am ? 0 : performance.now();
      let Om, nm = 0;
      try {
        const xm = new Blob([mm.slice()], {
            type: "image/png"
          }),
          Xm = createImageBitmap(xm, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Qm
          });
        nm = null === am ? 0 : performance.now(), Om = await Xm
      } catch (gm) {
        throw new Am("decode", null !== xm && void 0 !== xm ? xm : `${mm.byteLength} bytes`, {
          cause: gm
        })
      }
      if (null !== am) try {
        am({
          url: xm,
          bytes: mm.byteLength,
          width: Om.width,
          height: Om.height,
          startMs: Xm,
          returnedMs: nm,
          resolvedMs: performance.now()
        })
      } catch (Ym) {
        console.warn("an image decode listener threw", Ym)
      }
      return Om
    }
    async function rm(mm, xm, Qm) {
      const am = URL.createObjectURL(new Blob([mm.slice()], {
        type: "image/png"
      }));
      try {
        const mm = new Image;
        return mm.src = am, await mm.decode(), await createImageBitmap(mm, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Qm
        })
      } catch (Xm) {
        throw new Am("decode", null !== xm && void 0 !== xm ? xm : `${mm.byteLength} bytes`, {
          cause: Xm
        })
      } finally {
        URL.revokeObjectURL(am)
      }
    }
    let dm = null;
    const sm = new Map;
    let Gm = 1;
    const fm = new Map;

    function hm(mm) {
      if ("undefined" === typeof window) return null;
      const xm = new URLSearchParams(window.location.search).get(mm);
      if (null !== xm) return xm;
      try {
        return window.localStorage.getItem(mm)
      } catch {
        return null
      }
    }

    function Um() {
      var mm;
      if (void 0 === (null === (mm = dm) || void 0 === mm ? void 0 : mm.Fmm) || (0, Km.i)()) return !1;
      const xm = hm("labImageLevels");
      return "on" === xm || "off" === xm ? "on" === xm : (0, em.g)()
    }
    let Nm = !1;
    async function wm(mm, xm, Qm) {
      if (!Um()) return null;
      const am = Nm ? null : new Ym.d,
        cm = await (0, Om.q)(mm, "flipY" === xm, Qm.bleed, am).catch((mm => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", mm), "not_sent")));
      return "string" === typeof cm ? (function(mm, xm) {
        Nm || null === xm || (Nm = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${mm} (said once a page)`), (0, Xm.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, nm.b)(),
          why: mm,
          site: gm.siteUsed,
          ...xm.report((0, Om.l)())
        }))
      }(cm, am), null) : (null === am || void 0 === am || am.end(), Em(cm))
    }

    function Im(mm) {
      return Um() ? Em(mm()) : null
    }

    function Em(mm) {
      var xm;
      let {
        width: Qm,
        height: am,
        texels: Xm
      } = mm;
      if (void 0 === (null === (xm = dm) || void 0 === xm ? void 0 : xm.Fmm)) return null;
      const Om = Gm++;
      return dm.Fmm(Om, Qm, am, Xm), {
        id: Om,
        width: Qm,
        height: am
      }
    }
    const Bm = new Map,
      pm = new Map;
    let lm = null;

    function Mm(mm) {
      var xm;
      if (dm = mm, null !== mm) {
        null === (xm = mm.dW) || void 0 === xm || xm.call(mm, jm), Um() && (0, Om.A)();
        for (const [xm, Qm] of sm) im(mm, xm, Qm);
        sm.clear()
      }
    }

    function im(mm, xm, Qm) {
      fm.has(xm) && void 0 !== mm.iW ? mm.iW(xm, Qm) : mm.UW(xm, Qm)
    }

    function Wm(mm, xm) {
      dm ? im(dm, mm, xm) : sm.set(mm, xm)
    }

    function jm(mm) {
      const xm = fm.get(mm);
      void 0 !== xm && (xm.wanted = !0, qm(mm, xm))
    }

    function qm(mm, xm) {
      if (xm.trying || !xm.wanted || fm.get(mm) !== xm) return;
      const Qm = function(mm) {
        const xm = null === mm.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Qm = xm && mm.failures >= Jm && mm.failures % 2 === 0 ? "image" : "blob";
        if (mm.unsettled[Qm] < Pm) return Qm;
        const am = "image" === Qm ? "blob" : "image";
        return ("blob" === am || xm) && mm.unsettled[am] < Pm ? am : null
      }(xm);
      null !== Qm ? (xm.trying = !0, (0, ym.p)((am => {
        fm.get(mm) === xm && xm.wanted ? function(mm, xm, Qm, am) {
          xm.unsettled[Qm]++;
          let Xm = !1;
          const Om = setTimeout((() => {
              gm(new Error(`unsettled after ${um} ms`))
            }), um),
            nm = () => !Xm && (Xm = !0, clearTimeout(Om), xm.trying = !1, am(), !0),
            gm = Qm => {
              nm() && fm.get(mm) === xm && xm.wanted && (xm.failures++, (0, ym.j)(), 1 === xm.failures && console.warn(`shellImages: decoding image ${mm} again failed; trying again until it decodes`, Qm), setTimeout((() => {
                qm(mm, xm)
              }), Math.min(Vm * 2 ** (xm.failures - 1), Dm)))
            };
          let Ym = !0;
          const cm = () => {
              Ym && (Ym = !1, xm.unsettled[Qm]--, xm.blocked && (xm.blocked = !1, qm(mm, xm)))
            },
            Km = setTimeout(cm, tm),
            em = () => {
              clearTimeout(Km), cm()
            };
          (async function(mm, xm) {
            if (null !== mm.rederive) return mm.rederive();
            return ("image" === xm ? rm : Tm)(mm.bytes, mm.url, mm.orientation)
          })(xm, Qm).then((Qm => {
            nm(), fm.get(mm) === xm && xm.wanted ? (xm.wanted = !1, xm.failures = 0, (0, ym.l)(), Wm(mm, Qm)) : Qm.close(), em()
          }), (mm => {
            gm(mm), em()
          }))
        }(mm, xm, Qm, am) : (xm.trying = !1, am())
      }))) : xm.blocked = !0
    }

    function zm() {
      var mm;
      return "function" === typeof(null === (mm = dm) || void 0 === mm ? void 0 : mm.bmm)
    }

    function Lm(mm, xm, Qm) {
      const am = dm;
      if (void 0 === (null === am || void 0 === am ? void 0 : am.bmm)) return null;
      const Xm = Gm++;
      return am.bmm(Xm, xm, Qm, mm), Xm
    }

    function Cm(mm, xm, Qm, am) {
      const Xm = Gm++;
      if ((0, Km.i)()) {
        const Om = mm.width * mm.height * 4;
        fm.set(Xm, {
          bytes: xm,
          rederive: Qm,
          decodedBytes: Om,
          url: am,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, ym.o)(xm.byteLength, Om)
      }
      return Wm(Xm, mm), Xm
    }
    async function Rm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.C,
        Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (Om && "string" === typeof xm && function() {
          if (null === lm) {
            if ("undefined" === typeof window) return !1;
            lm = "off" !== hm("labAtlasReuse")
          }
          return lm
        }()) {
        const am = function(mm, xm, Qm, am) {
          const Xm = `${Qm} ${mm}`,
            Om = Bm.get(Xm);
          if (void 0 === Om) {
            const Om = {
              key: Xm,
              holders: new Set([am]),
              loaded: Hm(mm, xm, Qm, !0)
            };
            return Bm.set(Xm, Om), Om.loaded.then((mm => {
              pm.set(mm.id, Om)
            }), (() => {
              Bm.get(Xm) === Om && Bm.delete(Xm)
            })), Om.loaded
          }
          if (Om.holders.has(am)) return null;
          return Om.holders.add(am), Om.loaded.catch((() => Hm(mm, xm, Qm, !0)))
        }(xm, Qm, Xm, mm);
        if (null !== am) return am
      }
      return Hm(xm, Qm, Xm, Om, nm)
    }
    async function Hm(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Om = "string" === typeof mm ? mm : null,
        nm = await km(mm, xm),
        gm = null === Xm ? null : await wm(nm, Qm, Xm);
      if (null !== gm) return gm;
      const Ym = await Tm(nm, Om, Qm),
        {
          width: em,
          height: Vm
        } = Ym,
        Dm = Gm++,
        um = em * Vm * 4;
      if (am && um >= ((0, cm.h)() ? bm : Fm) || (0, Km.i)()) {
        const mm = 0 === nm.byteOffset && nm.byteLength === nm.buffer.byteLength ? nm : nm.slice();
        fm.set(Dm, {
          bytes: mm,
          rederive: null,
          decodedBytes: um,
          url: Om,
          orientation: Qm,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, ym.o)(mm.byteLength, um)
      }
      return Wm(Dm, Ym), {
        id: Dm,
        width: em,
        height: Vm
      }
    }

    function mx(mm, xm) {
      const Qm = pm.get(xm);
      void 0 !== Qm && (!Qm.holders.delete(mm) || Qm.holders.size > 0) || Qx(xm)
    }

    function xx(mm) {
      const xm = pm.get(mm);
      void 0 !== xm && xm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : Qx(mm)
    }

    function Qx(mm) {
      var xm;
      const Qm = pm.get(mm);
      void 0 !== Qm && (pm.delete(mm), Bm.get(Qm.key) === Qm && Bm.delete(Qm.key)),
        function(mm) {
          const xm = fm.get(mm);
          void 0 !== xm && (fm.delete(mm), (0, ym.o)(xm.bytes.byteLength, xm.decodedBytes, -1))
        }(mm);
      const am = sm.get(mm);
      if (am) return am.close(), void sm.delete(mm);
      null === (xm = dm) || void 0 === xm || xm.jW(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);