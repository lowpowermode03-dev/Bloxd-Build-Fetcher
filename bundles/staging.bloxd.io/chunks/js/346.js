export const id = 346;
export const ids = [346];
export const modules = {
  44208: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      e: () => Yi,
      g: () => zi,
      j: () => Qi,
      m: () => Xi,
      p: () => Di
    });
    const ei = 4,
      Ri = 1e4;
    let Wi = 0,
      mi = 0,
      li = 0,
      Gi = 0,
      Ii = 0,
      vi = 0,
      Si = !1;
    const Pi = [];

    function Di(ii) {
      Pi.push(ii), Zi()
    }

    function Zi() {
      if (!Si) {
        Si = !0;
        try {
          for (; vi < ei && Pi.length > 0;) {
            const ii = Pi.shift();
            vi++;
            let ui = !1;
            const Ui = () => {
                ui || (ui = !0, clearTimeout(ei), vi--, Zi())
              },
              ei = setTimeout(Ui, Ri);
            ii(Ui)
          }
        } finally {
          Si = !1
        }
      }
    }

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      Wi += Ui, mi += Ui * ii, li += Ui * ui
    }

    function Qi() {
      Gi++
    }

    function zi() {
      Ii++
    }

    function Yi() {
      return {
        keptImages: Wi,
        keptImageKiB: Math.round(mi / 1024),
        keptDecodedKiB: Math.round(li / 1024),
        imageRedecodes: Gi,
        imageRedecodeFailures: Ii
      }
    }
  },
  44107: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ti,
      f: () => Pi,
      j: () => di,
      k: () => Oi,
      o: () => si,
      r: () => Ti
    });
    var ei = Ui(891),
      Ri = Ui(22),
      Wi = Ui(31),
      mi = Ui(6343),
      li = Ui(1609),
      Gi = Ui(39203),
      Ii = Ui(983),
      vi = Ui(121),
      Si = Ui(885);

    function Pi() {
      var ii;
      const ui = (0, mi.B)(),
        Ui = function(ii, ui) {
          return {
            sampleCount: ii.antiAliasing ? 4 : 1,
            n: (0, mi.t)(ii.pixelScale, ui),
            pixelated: (0, mi.r)(ii.pixelSmoothing)
          }
        }(Ri.c.get("clientEscMenuOptions"), ui);
      return Ui.sampleCount > 1 && (0, Gi.e)() && (Ui.sampleCount = 1), Ui.n = null !== (ii = (0, Gi.C)()) && void 0 !== ii ? ii : Ui.n, ei.i.includes((0, vi.getSoftwareRenderer)()) && (Ui.sampleCount = 1, Ui.n = Math.max(Ui.n, (0, mi.t)(Si.n.pixelScale, ui))), Ui
    }
    let Di = null,
      Zi = null;
    const Xi = new Set;
    let Qi = null;

    function zi() {
      for (const ii of Xi) ii()
    }

    function Yi() {
      if (null === Di) {
        const ii = document.createElement("div");
        ii.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ii.setAttribute("aria-hidden", "true"), document.body.append(ii), Zi = ii, Di = new mi.b(ii, zi)
      }
      return Di
    }

    function di(ii) {
      const ui = (0, mi.h)(),
        [Ui, ei] = Yi().size(ui);
      return (0, mi.e)(Ui, ei, ui, ii.n)
    }

    function si(ii) {
      var ui, Ui, ei, Ri;
      const Wi = (0, mi.h)(),
        [Gi, Ii] = Yi().size(Wi);
      if (Gi <= 0 || Ii <= 0) return null;
      const vi = (0, mi.e)(Gi, Ii, Wi, Pi().n);
      return (0, mi.c)(ii, vi), ii.style.left = `${null!==(ui=null===(Ui=Qi)||void 0===Ui?void 0:Ui.rect.left)&&void 0!==ui?ui:0}px`, ii.style.top = `${null!==(ei=null===(Ri=Qi)||void 0===Ri?void 0:Ri.rect.top)&&void 0!==ei?ei:0}px`, (0, li.tb)(ii.style, Qi), vi
    }

    function Oi(ii) {
      Qi = ii, Yi(), (0, li.mb)(Zi.style, ii, ""), zi()
    }

    function ti(ii, ui) {
      ii.style.imageRendering = (0, mi.E)(ui.pixelated)
    }

    function Ti(ii, ui) {
      const Ui = (0, Wi.k)("appManagerUpdated|clientEscMenuOptions", (() => {
          ti(ii, Pi()), ui()
        })),
        ei = (0, Gi.M)(ui),
        Ri = (0, Ii.s)(ui);
      return Yi(), Xi.add(ui), () => {
        Ui(), ei(), Ri(), Xi.delete(ui)
      }
    }
  },
  44184: (ii, ui, Ui) => {
    Ui.d(ui, {
      D: () => iu,
      G: () => uu,
      I: () => Ji,
      e: () => Yi,
      g: () => si,
      k: () => xi,
      l: () => Oi,
      p: () => Li,
      s: () => qi,
      v: () => yi,
      x: () => Bi,
      z: () => wi
    });
    var ei = Ui(3395),
      Ri = Ui(1612),
      Wi = Ui(44188),
      mi = Ui(1208),
      li = Ui(829),
      Gi = Ui(6212),
      Ii = Ui(6228),
      vi = Ui(44208),
      Si = Ui(39216);
    const Pi = 8388608,
      Di = 65536;
    const Zi = 1e3,
      Xi = 3e4,
      Qi = vi.c,
      zi = 2,
      Yi = 6e4,
      di = 2;
    class si extends Error {
      constructor(ii, ui, Ui) {
        super(`${"fetch"===ii?"fetching":"decoding"} ${ui} failed`, Ui), this.stage = ii, this.source = ui, this.name = "ShellImageError"
      }
    }
    async function Oi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ei.I,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return gi(await ti(ii, ui), "string" === typeof ii ? ii : null, Ui)
    }
    async function ti(ii, ui) {
      if ("string" !== typeof ii) return ii;
      try {
        return await ui(ii)
      } catch (Ui) {
        throw new si("fetch", ii, {
          cause: Ui
        })
      }
    }
    let Ti = null;

    function qi(ii) {
      Ti = ii
    }
    async function gi(ii, ui, Ui) {
      const ei = Ti,
        Ri = null === ei ? 0 : performance.now();
      let Wi, mi = 0;
      try {
        const ui = new Blob([ii.slice()], {
            type: "image/png"
          }),
          Ri = createImageBitmap(ui, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Ui
          });
        mi = null === ei ? 0 : performance.now(), Wi = await Ri
      } catch (li) {
        throw new si("decode", null !== ui && void 0 !== ui ? ui : `${ii.byteLength} bytes`, {
          cause: li
        })
      }
      if (null !== ei) try {
        ei({
          url: ui,
          bytes: ii.byteLength,
          width: Wi.width,
          height: Wi.height,
          startMs: Ri,
          returnedMs: mi,
          resolvedMs: performance.now()
        })
      } catch (Gi) {
        console.warn("an image decode listener threw", Gi)
      }
      return Wi
    }
    async function ri(ii, ui, Ui) {
      const ei = URL.createObjectURL(new Blob([ii.slice()], {
        type: "image/png"
      }));
      try {
        const ii = new Image;
        return ii.src = ei, await ii.decode(), await createImageBitmap(ii, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ui
        })
      } catch (Ri) {
        throw new si("decode", null !== ui && void 0 !== ui ? ui : `${ii.byteLength} bytes`, {
          cause: Ri
        })
      } finally {
        URL.revokeObjectURL(ei)
      }
    }
    let ki = null;
    const ji = new Map;
    let ni = 1;
    const Vi = new Map;

    function Hi(ii) {
      if ("undefined" === typeof window) return null;
      const ui = new URLSearchParams(window.location.search).get(ii);
      if (null !== ui) return ui;
      try {
        return window.localStorage.getItem(ii)
      } catch {
        return null
      }
    }

    function Ei() {
      var ii;
      if (void 0 === (null === (ii = ki) || void 0 === ii ? void 0 : ii.yii) || (0, Ii.j)()) return !1;
      const ui = Hi("labImageLevels");
      return "on" === ui || "off" === ui ? "on" === ui : (0, Si.d)()
    }
    let fi = !1;
    async function Ni(ii, ui, Ui) {
      if (!Ei()) return null;
      const ei = await (0, Wi.l)(ii, "flipY" === ui, Ui.bleed).catch((ii => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ii), "not_sent")));
      return "string" === typeof ei ? (Gi = ei, fi || (fi = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${Gi} (said once a page)`), (0, Ri.logClientLineFromEveryPage)("image_levels_missing", {
        ...(0, mi.e)(),
        why: Gi,
        site: li.siteUsed
      })), null) : Ki(ei);
      var Gi
    }

    function yi(ii) {
      return Ei() ? Ki(ii()) : null
    }

    function Ki(ii) {
      var ui;
      let {
        width: Ui,
        height: ei,
        texels: Ri
      } = ii;
      if (void 0 === (null === (ui = ki) || void 0 === ui ? void 0 : ui.yii)) return null;
      const Wi = ni++;
      return ki.yii(Wi, Ui, ei, Ri), {
        id: Wi,
        width: Ui,
        height: ei
      }
    }
    const ci = new Map,
      oi = new Map;
    let Fi = null;

    function xi(ii) {
      var ui;
      if (ki = ii, null !== ii) {
        null === (ui = ii.gJ) || void 0 === ui || ui.call(ii, Mi), Ei() && (0, Wi.t)();
        for (const [ui, Ui] of ji) ai(ii, ui, Ui);
        ji.clear()
      }
    }

    function ai(ii, ui, Ui) {
      Vi.has(ui) && void 0 !== ii.xJ ? ii.xJ(ui, Ui) : ii.HJ(ui, Ui)
    }

    function Ai(ii, ui) {
      ki ? ai(ki, ii, ui) : ji.set(ii, ui)
    }

    function Mi(ii) {
      const ui = Vi.get(ii);
      void 0 !== ui && (ui.wanted = !0, bi(ii, ui))
    }

    function bi(ii, ui) {
      if (ui.trying || !ui.wanted || Vi.get(ii) !== ui) return;
      const Ui = function(ii) {
        const ui = null === ii.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Ui = ui && ii.failures >= di && ii.failures % 2 === 0 ? "image" : "blob";
        if (ii.unsettled[Ui] < zi) return Ui;
        const ei = "image" === Ui ? "blob" : "image";
        return ("blob" === ei || ui) && ii.unsettled[ei] < zi ? ei : null
      }(ui);
      null !== Ui ? (ui.trying = !0, (0, vi.p)((ei => {
        Vi.get(ii) === ui && ui.wanted ? function(ii, ui, Ui, ei) {
          ui.unsettled[Ui]++;
          let Ri = !1;
          const Wi = setTimeout((() => {
              li(new Error(`unsettled after ${Qi} ms`))
            }), Qi),
            mi = () => !Ri && (Ri = !0, clearTimeout(Wi), ui.trying = !1, ei(), !0),
            li = Ui => {
              mi() && Vi.get(ii) === ui && ui.wanted && (ui.failures++, (0, vi.g)(), 1 === ui.failures && console.warn(`shellImages: decoding image ${ii} again failed; trying again until it decodes`, Ui), setTimeout((() => {
                bi(ii, ui)
              }), Math.min(Zi * 2 ** (ui.failures - 1), Xi)))
            };
          let Gi = !0;
          const Ii = () => {
              Gi && (Gi = !1, ui.unsettled[Ui]--, ui.blocked && (ui.blocked = !1, bi(ii, ui)))
            },
            Si = setTimeout(Ii, Yi),
            Pi = () => {
              clearTimeout(Si), Ii()
            };
          (async function(ii, ui) {
            if (null !== ii.rederive) return ii.rederive();
            return ("image" === ui ? ri : gi)(ii.bytes, ii.url, ii.orientation)
          })(ui, Ui).then((Ui => {
            mi(), Vi.get(ii) === ui && ui.wanted ? (ui.wanted = !1, ui.failures = 0, (0, vi.j)(), Ai(ii, Ui)) : Ui.close(), Pi()
          }), (ii => {
            li(ii), Pi()
          }))
        }(ii, ui, Ui, ei) : (ui.trying = !1, ei())
      }))) : ui.blocked = !0
    }

    function Ji() {
      var ii;
      return "function" === typeof(null === (ii = ki) || void 0 === ii ? void 0 : ii.Kii)
    }

    function wi(ii, ui, Ui) {
      const ei = ki;
      if (void 0 === (null === ei || void 0 === ei ? void 0 : ei.Kii)) return null;
      const Ri = ni++;
      return ei.Kii(Ri, ui, Ui, ii), Ri
    }

    function Bi(ii, ui, Ui, ei) {
      const Ri = ni++;
      if ((0, Ii.j)()) {
        const Wi = ii.width * ii.height * 4;
        Vi.set(Ri, {
          bytes: ui,
          rederive: Ui,
          decodedBytes: Wi,
          url: ei,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, vi.m)(ui.byteLength, Wi)
      }
      return Ai(Ri, ii), Ri
    }
    async function Li(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.I,
        Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (Wi && "string" === typeof ui && function() {
          if (null === Fi) {
            if ("undefined" === typeof window) return !1;
            Fi = "off" !== Hi("labAtlasReuse")
          }
          return Fi
        }()) {
        const ei = function(ii, ui, Ui, ei) {
          const Ri = `${Ui} ${ii}`,
            Wi = ci.get(Ri);
          if (void 0 === Wi) {
            const Wi = {
              key: Ri,
              holders: new Set([ei]),
              loaded: Ci(ii, ui, Ui, !0)
            };
            return ci.set(Ri, Wi), Wi.loaded.then((ii => {
              oi.set(ii.id, Wi)
            }), (() => {
              ci.get(Ri) === Wi && ci.delete(Ri)
            })), Wi.loaded
          }
          if (Wi.holders.has(ei)) return null;
          return Wi.holders.add(ei), Wi.loaded.catch((() => Ci(ii, ui, Ui, !0)))
        }(ui, Ui, Ri, ii);
        if (null !== ei) return ei
      }
      return Ci(ui, Ui, Ri, Wi, mi)
    }
    async function Ci(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Wi = "string" === typeof ii ? ii : null,
        mi = await ti(ii, ui),
        li = null === Ri ? null : await Ni(mi, Ui, Ri);
      if (null !== li) return li;
      const Si = await gi(mi, Wi, Ui),
        {
          width: Zi,
          height: Xi
        } = Si,
        Qi = ni++,
        zi = Zi * Xi * 4;
      if (ei && zi >= ((0, Gi.j)() ? Di : Pi) || (0, Ii.j)()) {
        const ii = 0 === mi.byteOffset && mi.byteLength === mi.buffer.byteLength ? mi : mi.slice();
        Vi.set(Qi, {
          bytes: ii,
          rederive: null,
          decodedBytes: zi,
          url: Wi,
          orientation: Ui,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, vi.m)(ii.byteLength, zi)
      }
      return Ai(Qi, Si), {
        id: Qi,
        width: Zi,
        height: Xi
      }
    }

    function iu(ii, ui) {
      const Ui = oi.get(ui);
      void 0 !== Ui && (!Ui.holders.delete(ii) || Ui.holders.size > 0) || Uu(ui)
    }

    function uu(ii) {
      const ui = oi.get(ii);
      void 0 !== ui && ui.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ii} is shared: releaseHeldImage releases it once its last holder does`) : Uu(ii)
    }

    function Uu(ii) {
      var ui;
      const Ui = oi.get(ii);
      void 0 !== Ui && (oi.delete(ii), ci.get(Ui.key) === Ui && ci.delete(Ui.key)),
        function(ii) {
          const ui = Vi.get(ii);
          void 0 !== ui && (Vi.delete(ii), (0, vi.m)(ui.bytes.byteLength, ui.decodedBytes, -1))
        }(ii);
      const ei = ji.get(ii);
      if (ei) return ei.close(), void ji.delete(ii);
      null === (ui = ki) || void 0 === ui || ui.bJ(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);