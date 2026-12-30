export const id = 306;
export const ids = [306];
export const modules = {
  41923: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CAPPED_COUNTS_VISIT_CAP: () => Om,
      reportCappedWasmFailure: () => Ym,
      reportUncappedWasmFailure: () => gm,
      reportWasmCrash: () => Xm,
      reportWasmFailure: () => nm
    });
    var am = Qm(2469);

    function Xm(mm) {
      (0, am.reportClientError)("wasm_load", mm.message, mm.code)
    }
    const Om = am.MAX_ERRORS_PER_VISIT - 4;

    function nm(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
        context: Xm
      })
    }

    function gm(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
        context: Xm
      })
    }

    function Ym(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
        context: Xm
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);