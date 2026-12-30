export const id = 304;
export const ids = [304];
export const modules = {
  42086: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CAPPED_COUNTS_VISIT_CAP: () => ow,
      reportCappedWasmFailure: () => Ww,
      reportUncappedWasmFailure: () => Ow,
      reportWasmCrash: () => Kw,
      reportWasmFailure: () => vw
    });
    var sw = xw(2606);

    function Kw(ww) {
      (0, sw.reportClientError)("wasm_load", ww.message, ww.code)
    }
    const ow = sw.MAX_ERRORS_PER_VISIT - 4;

    function vw(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, sw.MAX_ERRORS_PER_VISIT, {
        context: Kw
      })
    }

    function Ow(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, 1 / 0, {
        context: Kw
      })
    }

    function Ww(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, ow, {
        context: Kw
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);