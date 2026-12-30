export const id = 357;
export const ids = [357];
export const modules = {
  45821: (ww, dw, xw) => {
    xw.d(dw, {
      reportOffGameLoss: () => Dw
    });
    var sw = xw(2629),
      Kw = xw(7507),
      ow = xw(7494),
      vw = xw(30),
      Ow = xw(1263),
      Ww = xw(6838),
      Sw = xw(2606),
      Cw = xw(1005);
    const Hw = 5,
      bw = "offGameLosses";
    const mw = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function Dw(ww) {
      var dw;
      const xw = (0, Ow.v)(),
        ow = function() {
          const ww = vw.n.getItem(bw);
          return "string" === typeof(null === ww || void 0 === ww ? void 0 : ww.visit) && "number" === typeof ww.losses ? {
            visit: ww.visit,
            losses: ww.losses
          } : null
        }(),
        Dw = "lost" === ww.what,
        tw = Dw ? xw : null !== (dw = null === ow || void 0 === ow ? void 0 : ow.visit) && void 0 !== dw ? dw : null;
      if (null === tw) return;
      const Mw = ((null === ow || void 0 === ow ? void 0 : ow.visit) === tw ? ow.losses : 0) + (Dw ? 1 : 0);
      if (Dw && vw.n.setItem(bw, {
          visit: tw,
          losses: Mw
        }), Mw > Hw) return;
      const nw = tw === xw ? null : tw,
        Vw = dw => {
          var xw;
          const sw = {
            gpuFamily: null !== (xw = (0, Cw.i)()) && void 0 !== xw ? xw : "",
            lossCause: Yw(ww)
          };
          (0, Sw.reportClientError)("render_lost", function(ww) {
            const dw = null === ww.backend ? "3D graphics" : mw[ww.backend],
              xw = "lost" === ww.what && "hidden" === ww.page ? ", page hidden" : "";
            return `${dw} ${ww.what} ${"home"===ww.place?"at home":"on the loading screen"}${xw}${!0===ww.idle?", tab idle":""}${(0,Ww.b)()}${(0,Ww.q)()}`
          }(ww), `offgame_${ww.place}_${dw}_n${Mw}`, !1, 1 / 0, {
            context: sw
          }, nw)
        };
      Dw ? Vw("lost") : (0, sw.b)((() => {
        Vw(`restored_${(0,Kw.i)(ww.afterMs)}`)
      }))
    }

    function Yw(ww) {
      return "lost" === ww.what && void 0 !== ww.browserMessage ? (0, ow.n)(!1, ww.browserMessage, "destroyed" === ww.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);