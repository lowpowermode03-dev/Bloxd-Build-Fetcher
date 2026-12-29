export const id = 357;
export const ids = [357];
export const modules = {
  45762: (hh, bh, Bh) => {
    Bh.d(bh, {
      reportOffGameLoss: () => Hh
    });
    var xh = Bh(2450),
      Vh = Bh(7378),
      kh = Bh(7361),
      Oh = Bh(34),
      vh = Bh(1189),
      Zh = Bh(6785),
      Rh = Bh(2419),
      nh = Bh(933);
    const oh = 5,
      Wh = "offGameLosses";
    const Th = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function Hh(hh) {
      var bh;
      const Bh = (0, vh.B)(),
        kh = function() {
          const hh = Oh.g.getItem(Wh);
          return "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.visit) && "number" === typeof hh.losses ? {
            visit: hh.visit,
            losses: hh.losses
          } : null
        }(),
        Hh = "lost" === hh.what,
        fh = Hh ? Bh : null !== (bh = null === kh || void 0 === kh ? void 0 : kh.visit) && void 0 !== bh ? bh : null;
      if (null === fh) return;
      const Xh = ((null === kh || void 0 === kh ? void 0 : kh.visit) === fh ? kh.losses : 0) + (Hh ? 1 : 0);
      if (Hh && Oh.g.setItem(Wh, {
          visit: fh,
          losses: Xh
        }), Xh > oh) return;
      const Kh = fh === Bh ? null : fh,
        mh = bh => {
          var Bh;
          const xh = {
            gpuFamily: null !== (Bh = (0, nh.i)()) && void 0 !== Bh ? Bh : "",
            lossCause: th(hh)
          };
          (0, Rh.reportClientError)("render_lost", function(hh) {
            const bh = null === hh.backend ? "3D graphics" : Th[hh.backend],
              Bh = "lost" === hh.what && "hidden" === hh.page ? ", page hidden" : "";
            return `${bh} ${hh.what} ${"home"===hh.place?"at home":"on the loading screen"}${Bh}${!0===hh.idle?", tab idle":""}${(0,Zh.e)()}${(0,Zh.r)()}`
          }(hh), `offgame_${hh.place}_${bh}_n${Xh}`, !1, 1 / 0, {
            context: xh
          }, Kh)
        };
      Hh ? mh("lost") : (0, xh.d)((() => {
        mh(`restored_${(0,Vh.k)(hh.afterMs)}`)
      }))
    }

    function th(hh) {
      return "lost" === hh.what && void 0 !== hh.browserMessage ? (0, kh.q)(!1, hh.browserMessage, "destroyed" === hh.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);