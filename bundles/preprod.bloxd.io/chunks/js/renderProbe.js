export const id = 68;
export const ids = [68];
export const modules = {
  55542: (ii, ui, Ui) => {
    Ui.d(ui, {
      startRenderProbe: () => Si
    });
    var ei = Ui(467),
      Ri = Ui(7136),
      Wi = Ui(1653),
      mi = Ui(7254);
    const li = 1e3,
      Gi = 36e5,
      Ii = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function vi(ii, ui, Ui) {
      var Ri, Wi;
      return `${ii}; ${Ui?`os ${Ui.os}, gpu ${null!==(Ri=Ui.gpuFamily)&&void 0!==Ri?Ri:"unknown"} ${null!==(Wi=Ui.gpuModel)&&void 0!==Wi?Wi:"unknown"}`:"device unknown"}, version ${ei.b}; ${ui}`
    }

    function Si(ii) {
      var ui;
      const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.backend) && void 0 !== ui ? ui : "none";
      if ("webgl" !== Ui) {
        const ii = (0, mi.g)();
        for (const {
            field: ui
          }
          of Ii) delete ii[ui];
        return void(0, Wi.m)("renderprobe", `decode and particle probes not run: the renderer is ${Ui}, and they read WebGL2's draws`)
      }
      const ei = (0, mi.g)();
      for (const {
          field: Si,
          name: Pi
        }
        of Ii)(0, mi.h)(ei, Si, ["1", "pending"], Gi, li).then((ii => {
        void 0 !== ii && (0, Wi.m)("renderprobe", vi(Pi, ii, (0, Ri.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);