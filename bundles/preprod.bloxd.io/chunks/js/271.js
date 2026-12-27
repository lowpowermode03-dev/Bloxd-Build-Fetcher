export const id = 271;
export const ids = [271];
export const modules = {
  39482: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      deviceLogFields: () => pZ
    });
    var aZ = QZ(3174),
      sZ = QZ(965);

    function GZ(ZZ) {
      return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? String(ZZ) : "unknown"
    }

    function pZ() {
      var ZZ;
      return {
        gpu: null !== (ZZ = (0, sZ.y)()) && void 0 !== ZZ ? ZZ : "unknown",
        deviceMemory: GZ((0, aZ.y)()),
        cores: GZ(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);