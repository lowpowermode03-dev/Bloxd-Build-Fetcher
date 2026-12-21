export const id = 273;
export const ids = [273, 274];
export const modules = {
  38512: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      reportJsMainStall: () => UE,
      resetJsMainStallReport: () => DE
    });
    var uE = XE(38517),
      OE = XE(2433),
      pE = XE(38522);
    let lE = !1;

    function UE(EE, mE, XE, UE) {
      lE || (lE = !0, (0, OE.reportClientError)("wasm_load", (0, pE.b)(EE, mE, XE, UE, (0, pE.c)()), "JS-mainStall", !0, uE.CAPPED_COUNTS_VISIT_CAP))
    }

    function DE() {
      lE = !1
    }
  },
  38522: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => pE
    });
    var uE = XE(981),
      OE = XE(38527);

    function pE() {
      var EE;
      return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
    }

    function lE(EE, mE, XE, uE, pE) {
      const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
      return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
    }
  },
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
  },
  38527: (EE, mE, XE) => {
    function uE(EE) {
      return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
    }
    XE.d(mE, {
      d: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);