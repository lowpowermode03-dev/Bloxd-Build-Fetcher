export const id = 307;
export const ids = [307];
export const modules = {
  42512: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CAPPED_COUNTS_VISIT_CAP: () => XU,
      reportCappedWasmFailure: () => sU,
      reportUncappedWasmFailure: () => HU,
      reportWasmCrash: () => cU,
      reportWasmFailure: () => dU
    });
    var EU = aU(2526);

    function cU(UU) {
      (0, EU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const XU = EU.MAX_ERRORS_PER_VISIT - 4;

    function dU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, EU.MAX_ERRORS_PER_VISIT, {
        context: cU
      })
    }

    function HU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, 1 / 0, {
        context: cU
      })
    }

    function sU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, XU, {
        context: cU
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);