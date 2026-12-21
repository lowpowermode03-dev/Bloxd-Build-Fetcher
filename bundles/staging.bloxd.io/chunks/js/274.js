export const id = 274;
export const ids = [274];
export const modules = {
  38517: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CAPPED_COUNTS_VISIT_CAP: () => pE,
      reportCappedWasmFailure: () => DE,
      reportUncappedWasmFailure: () => UE,
      reportWasmCrash: () => OE,
      reportWasmFailure: () => lE
    });
    var uE = XE(2433);

    function OE(EE) {
      (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
    }
    const pE = uE.MAX_ERRORS_PER_VISIT - 4;

    function lE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
        context: OE
      })
    }

    function UE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
        context: OE
      })
    }

    function DE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
        context: OE
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);