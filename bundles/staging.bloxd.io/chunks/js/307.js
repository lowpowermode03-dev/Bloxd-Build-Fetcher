export const id = 307;
export const ids = [307];
export const modules = {
  42275: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CAPPED_COUNTS_VISIT_CAP: () => cC,
      reportCappedWasmFailure: () => kC,
      reportUncappedWasmFailure: () => yC,
      reportWasmCrash: () => wC,
      reportWasmFailure: () => gC
    });
    var IC = zC(2511);

    function wC(CC) {
      (0, IC.reportClientError)("wasm_load", CC.message, CC.code)
    }
    const cC = IC.MAX_ERRORS_PER_VISIT - 4;

    function gC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, IC.MAX_ERRORS_PER_VISIT, {
        context: wC
      })
    }

    function yC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, 1 / 0, {
        context: wC
      })
    }

    function kC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, cC, {
        context: wC
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);