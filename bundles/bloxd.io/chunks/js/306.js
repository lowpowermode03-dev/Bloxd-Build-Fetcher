export const id = 306;
export const ids = [306];
export const modules = {
  42304: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CAPPED_COUNTS_VISIT_CAP: () => kD,
      reportCappedWasmFailure: () => nD,
      reportUncappedWasmFailure: () => vD,
      reportWasmCrash: () => mD,
      reportWasmFailure: () => TD
    });
    var cD = aD(2536);

    function mD(DD) {
      (0, cD.reportClientError)("wasm_load", DD.message, DD.code)
    }
    const kD = cD.MAX_ERRORS_PER_VISIT - 4;

    function TD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, cD.MAX_ERRORS_PER_VISIT, {
        context: mD
      })
    }

    function vD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, 1 / 0, {
        context: mD
      })
    }

    function nD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, kD, {
        context: mD
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);