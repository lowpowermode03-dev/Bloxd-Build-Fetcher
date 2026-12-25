export const id = 301;
export const ids = [301];
export const modules = {
  41603: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CAPPED_COUNTS_VISIT_CAP: () => Nt,
      reportCappedWasmFailure: () => Yt,
      reportUncappedWasmFailure: () => Lt,
      reportWasmCrash: () => St,
      reportWasmFailure: () => gt
    });
    var kt = Bt(2362);

    function St(tt) {
      (0, kt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const Nt = kt.MAX_ERRORS_PER_VISIT - 4;

    function gt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, kt.MAX_ERRORS_PER_VISIT, {
        context: St
      })
    }

    function Lt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, 1 / 0, {
        context: St
      })
    }

    function Yt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, Nt, {
        context: St
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);