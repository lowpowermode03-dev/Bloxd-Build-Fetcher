export const id = 69;
export const ids = [69];
export const modules = {
  56139: (CC, FC, zC) => {
    zC.d(FC, {
      startRenderProbe: () => pC
    });
    var IC = zC(474),
      wC = zC(7700),
      cC = zC(2370),
      gC = zC(7799);
    const yC = 1e3,
      kC = 36e5,
      GC = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function vC(CC, FC, zC) {
      var wC, cC;
      return `${CC}; ${zC?`os ${zC.os}, gpu ${null!==(wC=zC.gpuFamily)&&void 0!==wC?wC:"unknown"} ${null!==(cC=zC.gpuModel)&&void 0!==cC?cC:"unknown"}`:"device unknown"}, version ${IC.e}; ${FC}`
    }

    function pC(CC) {
      var FC;
      const zC = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.backend) && void 0 !== FC ? FC : "none";
      if ("webgl" !== zC) {
        const CC = (0, gC.f)();
        for (const {
            field: FC
          }
          of GC) delete CC[FC];
        return void(0, cC.l)("renderprobe", `decode and particle probes not run: the renderer is ${zC}, and they read WebGL2's draws`)
      }
      const IC = (0, gC.f)();
      for (const {
          field: pC,
          name: nC
        }
        of GC)(0, gC.h)(IC, pC, ["1", "pending"], kC, yC).then((CC => {
        void 0 !== CC && (0, cC.l)("renderprobe", vC(nC, CC, (0, wC.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);