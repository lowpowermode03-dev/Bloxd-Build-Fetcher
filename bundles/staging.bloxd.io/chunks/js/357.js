export const id = 357;
export const ids = [357];
export const modules = {
  46107: (mm, Hm, Um) => {
    Um.d(Hm, {
      reportOffGameLoss: () => km
    });
    var dm = Um(2507),
      xm = Um(7516),
      Am = Um(7503),
      Dm = Um(25),
      Bm = Um(1197),
      Pm = Um(6878),
      Lm = Um(2483),
      Fm = Um(936);
    const hm = 5,
      bm = "offGameLosses";
    const am = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function km(mm) {
      var Hm;
      const Um = (0, Bm.t)(),
        Am = function() {
          const mm = Dm.i.getItem(bm);
          return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
            visit: mm.visit,
            losses: mm.losses
          } : null
        }(),
        km = "lost" === mm.what,
        lm = km ? Um : null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.visit) && void 0 !== Hm ? Hm : null;
      if (null === lm) return;
      const Im = ((null === Am || void 0 === Am ? void 0 : Am.visit) === lm ? Am.losses : 0) + (km ? 1 : 0);
      if (km && Dm.i.setItem(bm, {
          visit: lm,
          losses: Im
        }), Im > hm) return;
      const Nm = lm === Um ? null : lm,
        sm = Hm => {
          var Um;
          const dm = {
            gpuFamily: null !== (Um = (0, Fm.g)()) && void 0 !== Um ? Um : "",
            lossCause: Rm(mm)
          };
          (0, Lm.reportClientError)("render_lost", function(mm) {
            const Hm = null === mm.backend ? "3D graphics" : am[mm.backend],
              Um = "lost" === mm.what && "hidden" === mm.page ? ", page hidden" : "";
            return `${Hm} ${mm.what} ${"home"===mm.place?"at home":"on the loading screen"}${Um}${!0===mm.idle?", tab idle":""}${(0,Pm.d)()}${(0,Pm.o)()}`
          }(mm), `offgame_${mm.place}_${Hm}_n${Im}`, !1, 1 / 0, {
            context: dm
          }, Nm)
        };
      km ? sm("lost") : (0, dm.e)((() => {
        sm(`restored_${(0,xm.g)(mm.afterMs)}`)
      }))
    }

    function Rm(mm) {
      return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Am.r)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);