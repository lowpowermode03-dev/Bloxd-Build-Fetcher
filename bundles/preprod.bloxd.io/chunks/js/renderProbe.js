export const id = 67;
export const ids = [67];
export const modules = {
  55253: (VV, GV, FV) => {
    FV.d(GV, {
      startRenderProbe: () => XV
    });
    var kV = FV(479),
      iV = FV(6860),
      lV = FV(1754),
      fV = FV(6982);
    const KV = 1e3,
      yV = 36e5,
      IV = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function dV(VV, GV, FV) {
      var iV, lV;
      return `${VV}; ${FV?`os ${FV.os}, gpu ${null!==(iV=FV.gpuFamily)&&void 0!==iV?iV:"unknown"} ${null!==(lV=FV.gpuModel)&&void 0!==lV?lV:"unknown"}`:"device unknown"}, version ${kV.e}; ${GV}`
    }

    function XV(VV) {
      var GV;
      const FV = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== GV ? GV : "none";
      if ("webgl" !== FV) {
        const VV = (0, fV.g)();
        for (const {
            field: GV
          }
          of IV) delete VV[GV];
        return void(0, lV.l)("renderprobe", `decode and particle probes not run: the renderer is ${FV}, and they read WebGL2's draws`)
      }
      const kV = (0, fV.g)();
      for (const {
          field: XV,
          name: MV
        }
        of IV)(0, fV.j)(kV, XV, ["1", "pending"], yV, KV).then((VV => {
        void 0 !== VV && (0, lV.l)("renderprobe", dV(MV, VV, (0, iV.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);