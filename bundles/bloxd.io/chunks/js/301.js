export const id = 301;
export const ids = [301];
export const modules = {
  41434: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CAPPED_COUNTS_VISIT_CAP: () => aI,
      reportCappedWasmFailure: () => fI,
      reportUncappedWasmFailure: () => SI,
      reportWasmCrash: () => XI,
      reportWasmFailure: () => KI
    });
    var AI = eI(2337);

    function XI(II) {
      (0, AI.reportClientError)("wasm_load", II.message, II.code)
    }
    const aI = AI.MAX_ERRORS_PER_VISIT - 4;

    function KI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, AI.MAX_ERRORS_PER_VISIT, {
        context: XI
      })
    }

    function SI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, 1 / 0, {
        context: XI
      })
    }

    function fI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, aI, {
        context: XI
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);