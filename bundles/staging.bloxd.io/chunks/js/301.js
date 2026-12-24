export const id = 301;
export const ids = [301];
export const modules = {
  41544: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CAPPED_COUNTS_VISIT_CAP: () => Wi,
      reportCappedWasmFailure: () => Gi,
      reportUncappedWasmFailure: () => li,
      reportWasmCrash: () => Ri,
      reportWasmFailure: () => mi
    });
    var ei = Ui(2396);

    function Ri(ii) {
      (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
    }
    const Wi = ei.MAX_ERRORS_PER_VISIT - 4;

    function mi(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
        context: Ri
      })
    }

    function li(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
        context: Ri
      })
    }

    function Gi(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
        context: Ri
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);