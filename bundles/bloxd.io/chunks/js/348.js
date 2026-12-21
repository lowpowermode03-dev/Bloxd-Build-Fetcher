export const id = 348;
export const ids = [348];
export const modules = {
  44749: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      RESET_AFTER_PICK_MS: () => bE,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => eE,
      chromiumMajorOf: () => oE,
      pageGpuClass: () => JE,
      resetStaleWebGpuOff: () => yE,
      scheduleWebGpuOffReset: () => hE,
      webGpuOffResetSkip: () => PE
    });
    var uE = XE(452),
      OE = XE(2280),
      pE = XE(974),
      lE = XE(129),
      UE = XE(848),
      DE = XE(817),
      qE = XE(826),
      CE = XE(51),
      IE = XE(803),
      cE = XE(1081),
      LE = XE(1074),
      ME = XE(41268);
    const eE = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        xU: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      AE = 134;

    function PE(EE) {
      if (EE.override()) return "override";
      if (EE.heldBack()) return "webgl_holdback";
      const mE = EE.os();
      if ("ios" === mE) return "ios";
      if ("windows" === mE) {
        const mE = EE.chromiumMajor();
        if (null !== mE && mE <= AE) return "win_old_chromium"
      }
      if (!0 === EE.stored(IE.J)) return "intel_gen9";
      const XE = EE.stored(IE.K);
      if (!0 === XE || EE.oldIntelSeen()) return "old_intel";
      const uE = EE.stored(IE.F);
      if ("string" === typeof uE || !0 === uE) return "gpu_class_verdict";
      if (!0 === EE.stored(IE.Q)) return "webgl_family";
      const OE = EE.gpuClass();
      if (null === OE) return "unknown";
      if (ME.i.has(OE) || "android_qualcomm" === OE && EE.androidApp()) return "xU";
      if ("windows_intel_unknown" === OE && !1 !== XE) return "windows_intel_unprobed";
      if ("windows" === mE && ("other" === OE || "windows_amd" === OE)) {
        const mE = EE.gpuNames();
        if (null === mE) return "unknown";
        if ("other" === OE && "qualcomm" === (0, lE.normaliseGpuVendor)(mE.vendor)) return "windows_qualcomm";
        const XE = (0, pE.o)(mE.renderer);
        if ("windows_amd" === OE && void 0 !== XE && ME.f.has(XE)) return "vega_igpu"
      }
      return null
    }

    function oE(EE, mE) {
      const XE = null === mE || void 0 === mE ? void 0 : mE.find((EE => {
        let {
          brand: mE
        } = EE;
        return "Chromium" === mE
      }));
      if (void 0 !== XE) {
        const EE = Number.parseInt(XE.version, 10);
        return Number.isFinite(EE) ? EE : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(EE)) return null;
      const uE = /\bChrome\/(\d+)/.exec(EE);
      return null === uE ? null : Number.parseInt(uE[1], 10)
    }

    function JE() {
      var EE;
      const mE = (0, DE.j)();
      return "windows" === (0, lE.getOperatingSystem)() ? null === mE ? null : (0, pE.s)(mE) : (0, pE.p)(null !== (EE = null === mE || void 0 === mE ? void 0 : mE.vendor) && void 0 !== EE ? EE : "")
    }
    const TE = 2592e6;

    function yE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, ME.Q)(),
          heldBack: () => cE.f,
          os: lE.getOperatingSystem,
          chromiumMajor: () => {
            var EE;
            const mE = null === (EE = navigator.userAgentData) || void 0 === EE ? void 0 : EE.brands;
            return oE(navigator.userAgent, mE)
          },
          stored: EE => CE.f.getItem(EE),
          oldIntelSeen: qE.q,
          gpuClass: JE,
          androidApp: () => "mobileAndroid" === UE.siteUsed,
          gpuNames: DE.j
        },
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const XE = CE.f.getItem(uE.Wc);
      if (null !== XE) return function(EE, mE) {
        if ("object" !== typeof EE || null === EE) return null;
        const {
          at: XE,
          reset: uE
        } = EE;
        if (!0 !== uE || "number" !== typeof XE || !Number.isFinite(XE) || mE - XE >= TE) return null;
        return `after:${(0,LE.f)(mE-XE)}`
      }(XE, mE);
      const OE = !1 === CE.f.getItem(uE.Sc) && "nostamp" === (0, LE.g)(!1, mE);
      if (OE) {
        let mE;
        try {
          mE = PE(EE)
        } catch {
          mE = "unread"
        }
        if ("unknown" === mE) return mE;
        if (null !== mE) return eE[mE];
        CE.f.removeItem(uE.Sc), (0, LE.c)()
      }
      const pE = {
        at: mE,
        reset: OE
      };
      return CE.f.setItem(uE.Wc, pE), OE ? "reset" : null
    }
    const bE = 2e4;
    let HE = !1;

    function hE() {
      HE || (HE = !0, setTimeout((() => {
        try {
          const EE = yE();
          null !== EE && (0, OE.g)({
            id: "device.webgpu_off_reset",
            value: EE
          })
        } catch (EE) {
          console.error("The WebGPU setting's off reset failed", EE)
        }
      }), bE))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);