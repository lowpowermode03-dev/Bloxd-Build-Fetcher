export const id = 354;
export const ids = [354];
export const modules = {
  45857: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      reportOffGameLoss: () => KZ
    });
    var aZ = QZ(2409),
      sZ = QZ(7333),
      GZ = QZ(7320),
      pZ = QZ(34),
      yZ = QZ(1230),
      rZ = QZ(2379),
      NZ = QZ(965);
    const gZ = 5,
      IZ = "offGameLosses";
    const CZ = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function KZ(ZZ) {
      var fZ;
      const QZ = (0, yZ.peekVisitSessionId)(),
        GZ = function() {
          const ZZ = pZ.m.getItem(IZ);
          return "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.visit) && "number" === typeof ZZ.losses ? {
            visit: ZZ.visit,
            losses: ZZ.losses
          } : null
        }(),
        KZ = "lost" === ZZ.what,
        uZ = KZ ? QZ : null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.visit) && void 0 !== fZ ? fZ : null;
      if (null === uZ) return;
      const qZ = ((null === GZ || void 0 === GZ ? void 0 : GZ.visit) === uZ ? GZ.losses : 0) + (KZ ? 1 : 0);
      if (KZ && pZ.m.setItem(IZ, {
          visit: uZ,
          losses: qZ
        }), qZ > gZ) return;
      const zZ = uZ === QZ ? null : uZ,
        hZ = fZ => {
          var QZ;
          const aZ = {
            gpuFamily: null !== (QZ = (0, NZ.g)()) && void 0 !== QZ ? QZ : "",
            lossCause: vZ(ZZ)
          };
          (0, rZ.reportClientError)("render_lost", function(ZZ) {
            const fZ = null === ZZ.backend ? "3D graphics" : CZ[ZZ.backend],
              QZ = "lost" === ZZ.what && "hidden" === ZZ.page ? ", page hidden" : "";
            return `${fZ} ${ZZ.what} ${"home"===ZZ.place?"at home":"on the loading screen"}${QZ}${!0===ZZ.idle?", tab idle":""}`
          }(ZZ), `offgame_${ZZ.place}_${fZ}_n${qZ}`, !1, 1 / 0, {
            context: aZ
          }, zZ)
        };
      KZ ? hZ("lost") : (0, aZ.b)((() => {
        hZ(`restored_${(0,sZ.o)(ZZ.afterMs)}`)
      }))
    }

    function vZ(ZZ) {
      return "lost" === ZZ.what && void 0 !== ZZ.browserMessage ? (0, GZ.o)(!1, ZZ.browserMessage, "destroyed" === ZZ.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);