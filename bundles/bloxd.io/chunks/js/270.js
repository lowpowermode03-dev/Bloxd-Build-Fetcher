export const id = 270;
export const ids = [270, 271];
export const modules = {
  39477: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      logProfilePictureLayerFailure: () => GZ
    });
    var aZ = QZ(1621),
      sZ = QZ(39482);

    function GZ(ZZ, fZ, QZ, GZ) {
      (0, aZ.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: ZZ,
        src: fZ,
        outcome: QZ,
        failures: String(GZ),
        ...(0, sZ.deviceLogFields)()
      })
    }
  },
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