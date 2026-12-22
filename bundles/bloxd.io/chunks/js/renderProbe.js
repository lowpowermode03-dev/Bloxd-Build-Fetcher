export const id = 67;
export const ids = [67];
export const modules = {
  55494: (II, LI, eI) => {
    eI.d(LI, {
      startRenderProbe: () => yI
    });
    var AI = eI(728),
      XI = eI(6677),
      aI = eI(1615),
      KI = eI(6790);
    const SI = 1e3,
      fI = 36e5,
      GI = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function uI(II, LI, eI) {
      var XI, aI;
      return `${II}; ${eI?`os ${eI.os}, gpu ${null!==(XI=eI.gpuFamily)&&void 0!==XI?XI:"unknown"} ${null!==(aI=eI.gpuModel)&&void 0!==aI?aI:"unknown"}`:"device unknown"}, version ${AI.b}; ${LI}`
    }

    function yI(II) {
      var LI;
      const eI = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : "none";
      if ("webgl" !== eI) {
        const II = (0, KI.f)();
        for (const {
            field: LI
          }
          of GI) delete II[LI];
        return void(0, aI.l)("renderprobe", `decode and particle probes not run: the renderer is ${eI}, and they read WebGL2's draws`)
      }
      const AI = (0, KI.f)();
      for (const {
          field: yI,
          name: TI
        }
        of GI)(0, KI.h)(AI, yI, ["1", "pending"], fI, SI).then((II => {
        void 0 !== II && (0, aI.l)("renderprobe", uI(TI, II, (0, XI.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);