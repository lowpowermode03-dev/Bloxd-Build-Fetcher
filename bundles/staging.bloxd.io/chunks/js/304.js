export const id = 304;
export const ids = [304];
export const modules = {
  42327: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CAPPED_COUNTS_VISIT_CAP: () => Am,
      reportCappedWasmFailure: () => Pm,
      reportUncappedWasmFailure: () => Bm,
      reportWasmCrash: () => xm,
      reportWasmFailure: () => Dm
    });
    var dm = Um(2483);

    function xm(mm) {
      (0, dm.reportClientError)("wasm_load", mm.message, mm.code)
    }
    const Am = dm.MAX_ERRORS_PER_VISIT - 4;

    function Dm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, dm.MAX_ERRORS_PER_VISIT, {
        context: xm
      })
    }

    function Bm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, 1 / 0, {
        context: xm
      })
    }

    function Pm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, Am, {
        context: xm
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);