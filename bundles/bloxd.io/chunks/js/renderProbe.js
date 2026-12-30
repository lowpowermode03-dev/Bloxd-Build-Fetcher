export const id = 69;
export const ids = [69];
export const modules = {
  56177: (mm, Hm, Um) => {
    Um.d(Hm, {
      startRenderProbe: () => hm
    });
    var dm = Um(478),
      xm = Um(7462),
      Am = Um(2342),
      Dm = Um(7604);
    const Bm = 1e3,
      Pm = 36e5,
      Lm = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Fm(mm, Hm, Um) {
      var xm, Am;
      return `${mm}; ${Um?`os ${Um.os}, gpu ${null!==(xm=Um.gpuFamily)&&void 0!==xm?xm:"unknown"} ${null!==(Am=Um.gpuModel)&&void 0!==Am?Am:"unknown"}`:"device unknown"}, version ${dm.d}; ${Hm}`
    }

    function hm(mm) {
      var Hm;
      const Um = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.backend) && void 0 !== Hm ? Hm : "none";
      if ("webgl" !== Um) {
        const mm = (0, Dm.c)();
        for (const {
            field: Hm
          }
          of Lm) delete mm[Hm];
        return void(0, Am.j)("renderprobe", `decode and particle probes not run: the renderer is ${Um}, and they read WebGL2's draws`)
      }
      const dm = (0, Dm.c)();
      for (const {
          field: hm,
          name: bm
        }
        of Lm)(0, Dm.g)(dm, hm, ["1", "pending"], Pm, Bm).then((mm => {
        void 0 !== mm && (0, Am.j)("renderprobe", Fm(bm, mm, (0, xm.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);