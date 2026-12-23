export const id = 300;
export const ids = [300];
export const modules = {
  41451: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CAPPED_COUNTS_VISIT_CAP: () => lV,
      reportCappedWasmFailure: () => yV,
      reportUncappedWasmFailure: () => KV,
      reportWasmCrash: () => iV,
      reportWasmFailure: () => fV
    });
    var kV = FV(2461);

    function iV(VV) {
      (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
    }
    const lV = kV.MAX_ERRORS_PER_VISIT - 4;

    function fV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
        context: iV
      })
    }

    function KV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
        context: iV
      })
    }

    function yV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
        context: iV
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);