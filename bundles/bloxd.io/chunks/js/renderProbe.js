export const id = 69;
export const ids = [69];
export const modules = {
  55948: (ww, dw, xw) => {
    xw.d(dw, {
      startRenderProbe: () => Hw
    });
    var sw = xw(483),
      Kw = xw(7462),
      ow = xw(2482),
      vw = xw(7586);
    const Ow = 1e3,
      Ww = 36e5,
      Sw = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Cw(ww, dw, xw) {
      var Kw, ow;
      return `${ww}; ${xw?`os ${xw.os}, gpu ${null!==(Kw=xw.gpuFamily)&&void 0!==Kw?Kw:"unknown"} ${null!==(ow=xw.gpuModel)&&void 0!==ow?ow:"unknown"}`:"device unknown"}, version ${sw.e}; ${dw}`
    }

    function Hw(ww) {
      var dw;
      const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== dw ? dw : "none";
      if ("webgl" !== xw) {
        const ww = (0, vw.f)();
        for (const {
            field: dw
          }
          of Sw) delete ww[dw];
        return void(0, ow.h)("renderprobe", `decode and particle probes not run: the renderer is ${xw}, and they read WebGL2's draws`)
      }
      const sw = (0, vw.f)();
      for (const {
          field: Hw,
          name: bw
        }
        of Sw)(0, vw.h)(sw, Hw, ["1", "pending"], Ww, Ow).then((ww => {
        void 0 !== ww && (0, ow.h)("renderprobe", Cw(bw, ww, (0, Kw.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);