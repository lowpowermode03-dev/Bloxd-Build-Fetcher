export const id = 67;
export const ids = [67];
export const modules = {
  55390: (FF, LF, yF) => {
    yF.d(LF, {
      startRenderProbe: () => rF
    });
    var EF = yF(705),
      VF = yF(6809),
      UF = yF(1669),
      ZF = yF(6935);
    const pF = 1e3,
      uF = 36e5,
      HF = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function NF(FF, LF, yF) {
      var VF, UF;
      return `${FF}; ${yF?`os ${yF.os}, gpu ${null!==(VF=yF.gpuFamily)&&void 0!==VF?VF:"unknown"} ${null!==(UF=yF.gpuModel)&&void 0!==UF?UF:"unknown"}`:"device unknown"}, version ${EF.d}; ${LF}`
    }

    function rF(FF) {
      var LF;
      const yF = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== LF ? LF : "none";
      if ("webgl" !== yF) {
        const FF = (0, ZF.g)();
        for (const {
            field: LF
          }
          of HF) delete FF[LF];
        return void(0, UF.i)("renderprobe", `decode and particle probes not run: the renderer is ${yF}, and they read WebGL2's draws`)
      }
      const EF = (0, ZF.g)();
      for (const {
          field: rF,
          name: AF
        }
        of HF)(0, ZF.h)(EF, rF, ["1", "pending"], uF, pF).then((FF => {
        void 0 !== FF && (0, UF.i)("renderprobe", NF(AF, FF, (0, VF.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);