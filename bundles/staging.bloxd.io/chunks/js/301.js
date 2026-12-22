export const id = 301;
export const ids = [301];
export const modules = {
  41551: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CAPPED_COUNTS_VISIT_CAP: () => UF,
      reportCappedWasmFailure: () => uF,
      reportUncappedWasmFailure: () => pF,
      reportWasmCrash: () => VF,
      reportWasmFailure: () => ZF
    });
    var EF = yF(2426);

    function VF(FF) {
      (0, EF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const UF = EF.MAX_ERRORS_PER_VISIT - 4;

    function ZF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, EF.MAX_ERRORS_PER_VISIT, {
        context: VF
      })
    }

    function pF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, 1 / 0, {
        context: VF
      })
    }

    function uF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, UF, {
        context: VF
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);