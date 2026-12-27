export const id = 113;
export const ids = [113];
export const modules = {
  8287: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      reportCarriedGlLossWait: () => sZ
    });
    var aZ = QZ(7329);

    function sZ(ZZ) {
      try {
        (0, aZ.b)(ZZ.message, ZZ.code, void 0, {}, {})
      } catch (fZ) {
        console.warn("Couldn't report the last page's WebGL context wait", fZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);