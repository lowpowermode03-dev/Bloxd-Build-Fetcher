export const id = 304;
export const ids = [304];
export const modules = {
  41994: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CAPPED_COUNTS_VISIT_CAP: () => kh,
      reportCappedWasmFailure: () => Zh,
      reportUncappedWasmFailure: () => vh,
      reportWasmCrash: () => Vh,
      reportWasmFailure: () => Oh
    });
    var xh = Bh(2419);

    function Vh(hh) {
      (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
    }
    const kh = xh.MAX_ERRORS_PER_VISIT - 4;

    function Oh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
        context: Vh
      })
    }

    function vh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
        context: Vh
      })
    }

    function Zh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
        context: Vh
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);