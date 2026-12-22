export const id = 353;
export const ids = [353];
export const modules = {
  45149: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      RESET_AFTER_PICK_MS: () => CI,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => cI,
      chromiumMajorOf: () => hI,
      pageGpuClass: () => pI,
      resetStaleWebGpuOff: () => dI,
      scheduleWebGpuOffReset: () => mI,
      webGpuOffResetSkip: () => BI
    });
    var AI = eI(435),
      XI = eI(2183),
      aI = eI(929),
      KI = eI(121),
      SI = eI(813),
      fI = eI(784),
      GI = eI(787),
      uI = eI(42),
      yI = eI(769),
      TI = eI(1018),
      HI = eI(1010),
      vI = eI(41652);
    const cI = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        uu: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      JI = 134;

    function BI(II) {
      if (II.override()) return "override";
      if (II.heldBack()) return "webgl_holdback";
      const LI = II.os();
      if ("ios" === LI) return "ios";
      if ("windows" === LI) {
        const LI = II.chromiumMajor();
        if (null !== LI && LI <= JI) return "win_old_chromium"
      }
      if (!0 === II.stored(yI.F)) return "intel_gen9";
      const eI = II.stored(yI.I);
      if (!0 === eI || II.oldIntelSeen()) return "old_intel";
      const AI = II.stored(yI.C);
      if ("string" === typeof AI || !0 === AI) return "gpu_class_verdict";
      if (!0 === II.stored(yI.Q)) return "webgl_family";
      const XI = II.gpuClass();
      if (null === XI) return "unknown";
      if (vI.h.has(XI) || "android_qualcomm" === XI && II.androidApp()) return "uu";
      if ("windows_intel_unknown" === XI && !1 !== eI) return "windows_intel_unprobed";
      if ("windows" === LI && ("other" === XI || "windows_amd" === XI)) {
        const LI = II.gpuNames();
        if (null === LI) return "unknown";
        if ("other" === XI && "qualcomm" === (0, KI.normaliseGpuVendor)(LI.vendor)) return "windows_qualcomm";
        const eI = (0, aI.n)(LI.renderer);
        if ("windows_amd" === XI && void 0 !== eI && vI.f.has(eI)) return "vega_igpu"
      }
      return null
    }

    function hI(II, LI) {
      const eI = null === LI || void 0 === LI ? void 0 : LI.find((II => {
        let {
          brand: LI
        } = II;
        return "Chromium" === LI
      }));
      if (void 0 !== eI) {
        const II = Number.parseInt(eI.version, 10);
        return Number.isFinite(II) ? II : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(II)) return null;
      const AI = /\bChrome\/(\d+)/.exec(II);
      return null === AI ? null : Number.parseInt(AI[1], 10)
    }

    function pI() {
      var II;
      const LI = (0, fI.o)();
      return "windows" === (0, KI.getOperatingSystem)() ? null === LI ? null : (0, aI.t)(LI) : (0, aI.p)(null !== (II = null === LI || void 0 === LI ? void 0 : LI.vendor) && void 0 !== II ? II : "")
    }
    const zI = 2592e6;

    function dI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, vI.Q)(),
          heldBack: () => TI.e,
          os: KI.getOperatingSystem,
          chromiumMajor: () => {
            var II;
            const LI = null === (II = navigator.userAgentData) || void 0 === II ? void 0 : II.brands;
            return hI(navigator.userAgent, LI)
          },
          stored: II => uI.g.getItem(II),
          oldIntelSeen: GI.t,
          gpuClass: pI,
          androidApp: () => "mobileAndroid" === SI.siteUsed,
          gpuNames: fI.o
        },
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const eI = uI.g.getItem(AI.cd);
      if (null !== eI) return function(II, LI) {
        if ("object" !== typeof II || null === II) return null;
        const {
          at: eI,
          reset: AI
        } = II;
        if (!0 !== AI || "number" !== typeof eI || !Number.isFinite(eI) || LI - eI >= zI) return null;
        return `after:${(0,HI.i)(LI-eI)}`
      }(eI, LI);
      const XI = !1 === uI.g.getItem(AI.Yc) && "nostamp" === (0, HI.m)(!1, LI);
      if (XI) {
        let LI;
        try {
          LI = BI(II)
        } catch {
          LI = "unread"
        }
        if ("unknown" === LI) return LI;
        if (null !== LI) return cI[LI];
        uI.g.removeItem(AI.Yc), (0, HI.b)()
      }
      const aI = {
        at: LI,
        reset: XI
      };
      return uI.g.setItem(AI.cd, aI), XI ? "reset" : null
    }
    const CI = 2e4;
    let wI = !1;

    function mI() {
      wI || (wI = !0, setTimeout((() => {
        try {
          const II = dI();
          null !== II && (0, XI.f)({
            id: "device.webgpu_off_reset",
            value: II
          })
        } catch (II) {
          console.error("The WebGPU setting's off reset failed", II)
        }
      }), CI))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);