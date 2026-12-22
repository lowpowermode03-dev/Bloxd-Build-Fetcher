export const id = 301;
export const ids = [301];
export const modules = {
  41403: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CAPPED_COUNTS_VISIT_CAP: () => ck,
      reportCappedWasmFailure: () => Jk,
      reportUncappedWasmFailure: () => Hk,
      reportWasmCrash: () => hk,
      reportWasmFailure: () => xk
    });
    var Qk = Gk(2349);

    function hk(kk) {
      (0, Qk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const ck = Qk.MAX_ERRORS_PER_VISIT - 4;

    function xk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, Qk.MAX_ERRORS_PER_VISIT, {
        context: hk
      })
    }

    function Hk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, 1 / 0, {
        context: hk
      })
    }

    function Jk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, ck, {
        context: hk
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);