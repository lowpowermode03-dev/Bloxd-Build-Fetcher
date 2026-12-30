export const id = 69;
export const ids = [69];
export const modules = {
  55923: (mm, xm, Qm) => {
    Qm.d(xm, {
      startRenderProbe: () => ym
    });
    var am = Qm(451),
      Xm = Qm(7517),
      Om = Qm(2338),
      nm = Qm(7614);
    const gm = 1e3,
      Ym = 36e5,
      cm = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Km(mm, xm, Qm) {
      var Xm, Om;
      return `${mm}; ${Qm?`os ${Qm.os}, gpu ${null!==(Xm=Qm.gpuFamily)&&void 0!==Xm?Xm:"unknown"} ${null!==(Om=Qm.gpuModel)&&void 0!==Om?Om:"unknown"}`:"device unknown"}, version ${am.c}; ${xm}`
    }

    function ym(mm) {
      var xm;
      const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.backend) && void 0 !== xm ? xm : "none";
      if ("webgl" !== Qm) {
        const mm = (0, nm.f)();
        for (const {
            field: xm
          }
          of cm) delete mm[xm];
        return void(0, Om.j)("renderprobe", `decode and particle probes not run: the renderer is ${Qm}, and they read WebGL2's draws`)
      }
      const am = (0, nm.f)();
      for (const {
          field: ym,
          name: em
        }
        of cm)(0, nm.h)(am, ym, ["1", "pending"], Ym, gm).then((mm => {
        void 0 !== mm && (0, Om.j)("renderprobe", Km(em, mm, (0, Xm.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);