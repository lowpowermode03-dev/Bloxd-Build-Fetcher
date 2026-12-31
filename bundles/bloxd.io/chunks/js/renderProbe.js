export const id = 69;
export const ids = [69];
export const modules = {
  56610: (UU, pU, aU) => {
    aU.d(pU, {
      startRenderProbe: () => vU
    });
    var EU = aU(463),
      cU = aU(7648),
      XU = aU(2387),
      dU = aU(7771);
    const HU = 1e3,
      sU = 36e5,
      hU = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function DU(UU, pU, aU) {
      var cU, XU;
      return `${UU}; ${aU?`os ${aU.os}, gpu ${null!==(cU=aU.gpuFamily)&&void 0!==cU?cU:"unknown"} ${null!==(XU=aU.gpuModel)&&void 0!==XU?XU:"unknown"}`:"device unknown"}, version ${EU.b}; ${pU}`
    }

    function vU(UU) {
      var pU;
      const aU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== pU ? pU : "none";
      if ("webgl" !== aU) {
        const UU = (0, dU.e)();
        for (const {
            field: pU
          }
          of hU) delete UU[pU];
        return void(0, XU.h)("renderprobe", `decode and particle probes not run: the renderer is ${aU}, and they read WebGL2's draws`)
      }
      const EU = (0, dU.e)();
      for (const {
          field: vU,
          name: AU
        }
        of hU)(0, dU.f)(EU, vU, ["1", "pending"], sU, HU).then((UU => {
        void 0 !== UU && (0, XU.h)("renderprobe", DU(AU, UU, (0, cU.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);