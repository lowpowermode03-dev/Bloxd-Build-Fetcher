export const id = 68;
export const ids = [68];
export const modules = {
  55942: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      startRenderProbe: () => IZ
    });
    var aZ = QZ(475),
      sZ = QZ(7283),
      GZ = QZ(2275),
      pZ = QZ(7422);
    const yZ = 1e3,
      rZ = 36e5,
      NZ = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function gZ(ZZ, fZ, QZ) {
      var sZ, GZ;
      return `${ZZ}; ${QZ?`os ${QZ.os}, gpu ${null!==(sZ=QZ.gpuFamily)&&void 0!==sZ?sZ:"unknown"} ${null!==(GZ=QZ.gpuModel)&&void 0!==GZ?GZ:"unknown"}`:"device unknown"}, version ${aZ.d}; ${fZ}`
    }

    function IZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend) && void 0 !== fZ ? fZ : "none";
      if ("webgl" !== QZ) {
        const ZZ = (0, pZ.d)();
        for (const {
            field: fZ
          }
          of NZ) delete ZZ[fZ];
        return void(0, GZ.i)("renderprobe", `decode and particle probes not run: the renderer is ${QZ}, and they read WebGL2's draws`)
      }
      const aZ = (0, pZ.d)();
      for (const {
          field: IZ,
          name: CZ
        }
        of NZ)(0, pZ.g)(aZ, IZ, ["1", "pending"], rZ, yZ).then((ZZ => {
        void 0 !== ZZ && (0, GZ.i)("renderprobe", gZ(CZ, ZZ, (0, sZ.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);