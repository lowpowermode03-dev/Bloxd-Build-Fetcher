export const id = 302;
export const ids = [302];
export const modules = {
  42041: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CAPPED_COUNTS_VISIT_CAP: () => GZ,
      reportCappedWasmFailure: () => rZ,
      reportUncappedWasmFailure: () => yZ,
      reportWasmCrash: () => sZ,
      reportWasmFailure: () => pZ
    });
    var aZ = QZ(2379);

    function sZ(ZZ) {
      (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
    }
    const GZ = aZ.MAX_ERRORS_PER_VISIT - 4;

    function pZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
        context: sZ
      })
    }

    function yZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
        context: sZ
      })
    }

    function rZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
        context: sZ
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);