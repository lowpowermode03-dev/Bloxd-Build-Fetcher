export const id = 304;
export const ids = [304];
export const modules = {
  42018: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CAPPED_COUNTS_VISIT_CAP: () => AK,
      reportCappedWasmFailure: () => rK,
      reportUncappedWasmFailure: () => VK,
      reportWasmCrash: () => aK,
      reportWasmFailure: () => XK
    });
    var pK = iK(2512);

    function aK(KK) {
      (0, pK.reportClientError)("wasm_load", KK.message, KK.code)
    }
    const AK = pK.MAX_ERRORS_PER_VISIT - 4;

    function XK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, pK.MAX_ERRORS_PER_VISIT, {
        context: aK
      })
    }

    function VK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, 1 / 0, {
        context: aK
      })
    }

    function rK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, AK, {
        context: aK
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);