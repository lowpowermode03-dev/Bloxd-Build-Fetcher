export const id = 69;
export const ids = [69];
export const modules = {
  56326: (DD, ED, aD) => {
    aD.d(ED, {
      startRenderProbe: () => uD
    });
    var cD = aD(436),
      mD = aD(7577),
      kD = aD(2381),
      TD = aD(7659);
    const vD = 1e3,
      nD = 36e5,
      sD = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function ID(DD, ED, aD) {
      var mD, kD;
      return `${DD}; ${aD?`os ${aD.os}, gpu ${null!==(mD=aD.gpuFamily)&&void 0!==mD?mD:"unknown"} ${null!==(kD=aD.gpuModel)&&void 0!==kD?kD:"unknown"}`:"device unknown"}, version ${cD.d}; ${ED}`
    }

    function uD(DD) {
      var ED;
      const aD = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== ED ? ED : "none";
      if ("webgl" !== aD) {
        const DD = (0, TD.i)();
        for (const {
            field: ED
          }
          of sD) delete DD[ED];
        return void(0, kD.k)("renderprobe", `decode and particle probes not run: the renderer is ${aD}, and they read WebGL2's draws`)
      }
      const cD = (0, TD.i)();
      for (const {
          field: uD,
          name: yD
        }
        of sD)(0, TD.m)(cD, uD, ["1", "pending"], nD, vD).then((DD => {
        void 0 !== DD && (0, kD.k)("renderprobe", ID(yD, DD, (0, mD.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);