export const id = 358;
export const ids = [358];
export const modules = {
  46075: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      RESET_AFTER_PICK_MS: () => AD,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => jD,
      chromiumMajorOf: () => bD,
      pageGpuClass: () => WD,
      resetStaleWebGpuOff: () => MD,
      scheduleWebGpuOffReset: () => ND,
      webGpuOffResetSkip: () => eD
    });
    var cD = aD(442),
      mD = aD(2338),
      kD = aD(918),
      TD = aD(104),
      vD = aD(806),
      nD = aD(771),
      sD = aD(779),
      ID = aD(44),
      uD = aD(765),
      yD = aD(6718),
      SD = aD(1036),
      CD = aD(1032),
      FD = aD(42506);
    const jD = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        tI: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      VD = 134;

    function eD(DD) {
      if (DD.override()) return "override";
      if (DD.heldBack()) return "webgl_holdback";
      const ED = DD.os();
      if ("ios" === ED) return "ios";
      if ("windows" === ED) {
        const ED = DD.chromiumMajor();
        if (null !== ED && ED <= VD) return "win_old_chromium"
      }
      if (!0 === DD.stored(uD.D)) return "intel_gen9";
      const aD = DD.stored(uD.H);
      if (!0 === aD || DD.oldIntelSeen()) return "old_intel";
      const cD = DD.stored(uD.C);
      if ("string" === typeof cD || !0 === cD) return "gpu_class_verdict";
      if (!0 === DD.stored(uD.M)) return "webgl_family";
      const mD = DD.gpuClass();
      if (null === mD) return "unknown";
      if (FD.c.has(mD) || "android_qualcomm" === mD && DD.androidApp()) return "tI";
      if ("windows_intel_unknown" === mD && !1 !== aD) return "windows_intel_unprobed";
      if ("windows" === ED && ("other" === mD || "windows_amd" === mD)) {
        const ED = DD.gpuNames();
        if (null === ED) return "unknown";
        if ("other" === mD && "qualcomm" === (0, TD.normaliseGpuVendor)(ED.vendor)) return "windows_qualcomm";
        const aD = (0, kD.n)(ED.renderer);
        if ("windows_amd" === mD && void 0 !== aD && yD.e.has(aD)) return "vega_igpu"
      }
      return null
    }

    function bD(DD, ED) {
      const aD = null === ED || void 0 === ED ? void 0 : ED.find((DD => {
        let {
          brand: ED
        } = DD;
        return "Chromium" === ED
      }));
      if (void 0 !== aD) {
        const DD = Number.parseInt(aD.version, 10);
        return Number.isFinite(DD) ? DD : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(DD)) return null;
      const cD = /\bChrome\/(\d+)/.exec(DD);
      return null === cD ? null : Number.parseInt(cD[1], 10)
    }

    function WD() {
      var DD;
      const ED = (0, nD.h)();
      return "windows" === (0, TD.getOperatingSystem)() ? null === ED ? null : (0, kD.s)(ED) : (0, kD.r)(null !== (DD = null === ED || void 0 === ED ? void 0 : ED.vendor) && void 0 !== DD ? DD : "")
    }
    const wD = 2592e6;

    function MD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, FD.V)(),
          heldBack: () => SD.d,
          os: TD.getOperatingSystem,
          chromiumMajor: () => {
            var DD;
            const ED = null === (DD = navigator.userAgentData) || void 0 === DD ? void 0 : DD.brands;
            return bD(navigator.userAgent, ED)
          },
          stored: DD => ID.h.getItem(DD),
          oldIntelSeen: sD.o,
          gpuClass: WD,
          androidApp: () => "mobileAndroid" === vD.siteUsed,
          gpuNames: nD.h
        },
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const aD = ID.h.getItem(cD.Kc);
      if (null !== aD) return function(DD, ED) {
        if ("object" !== typeof DD || null === DD) return null;
        const {
          at: aD,
          reset: cD
        } = DD;
        if (!0 !== cD || "number" !== typeof aD || !Number.isFinite(aD) || ED - aD >= wD) return null;
        return `after:${(0,CD.e)(ED-aD)}`
      }(aD, ED);
      const mD = !1 === ID.h.getItem(cD.Fc) && "nostamp" === (0, CD.f)(!1, ED);
      if (mD) {
        let ED;
        try {
          ED = eD(DD)
        } catch {
          ED = "unread"
        }
        if ("unknown" === ED) return ED;
        if (null !== ED) return jD[ED];
        ID.h.removeItem(cD.Fc), (0, CD.c)()
      }
      const kD = {
        at: ED,
        reset: mD
      };
      return ID.h.setItem(cD.Kc, kD), mD ? "reset" : null
    }
    const AD = 2e4;
    let PD = !1;

    function ND() {
      PD || (PD = !0, setTimeout((() => {
        try {
          const DD = MD();
          null !== DD && (0, mD.f)({
            id: "device.webgpu_off_reset",
            value: DD
          })
        } catch (DD) {
          console.error("The WebGPU setting's off reset failed", DD)
        }
      }), AD))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);