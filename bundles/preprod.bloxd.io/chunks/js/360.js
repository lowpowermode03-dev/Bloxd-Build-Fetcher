export const id = 360;
export const ids = [360];
export const modules = {
  46290: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      RESET_AFTER_PICK_MS: () => qU,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => VU,
      chromiumMajorOf: () => rU,
      pageGpuClass: () => TU,
      resetStaleWebGpuOff: () => fU,
      scheduleWebGpuOffReset: () => RU,
      webGpuOffResetSkip: () => CU
    });
    var EU = aU(467),
      cU = aU(2349),
      XU = aU(993),
      dU = aU(106),
      HU = aU(871),
      sU = aU(840),
      hU = aU(843),
      DU = aU(43),
      vU = aU(829),
      AU = aU(6844),
      nU = aU(1088),
      MU = aU(1082),
      KU = aU(42720);
    const VU = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        nv: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      bU = 134;

    function CU(UU) {
      if (UU.override()) return "override";
      if (UU.heldBack()) return "webgl_holdback";
      const pU = UU.os();
      if ("ios" === pU) return "ios";
      if ("windows" === pU) {
        const pU = UU.chromiumMajor();
        if (null !== pU && pU <= bU) return "win_old_chromium"
      }
      if (!0 === UU.stored(vU.O)) return "intel_gen9";
      const aU = UU.stored(vU.P);
      if (!0 === aU || UU.oldIntelSeen()) return "old_intel";
      const EU = UU.stored(vU.N);
      if ("string" === typeof EU || !0 === EU) return "gpu_class_verdict";
      if (!0 === UU.stored(vU.R)) return "webgl_family";
      const cU = UU.gpuClass();
      if (null === cU) return "unknown";
      if (KU.f.has(cU) || "android_qualcomm" === cU && UU.androidApp()) return "nv";
      if ("windows_intel_unknown" === cU && !1 !== aU) return "windows_intel_unprobed";
      if ("windows" === pU && ("other" === cU || "windows_amd" === cU)) {
        const pU = UU.gpuNames();
        if (null === pU) return "unknown";
        if ("other" === cU && "qualcomm" === (0, dU.normaliseGpuVendor)(pU.vendor)) return "windows_qualcomm";
        const aU = (0, XU.q)(pU.renderer);
        if ("windows_amd" === cU && void 0 !== aU && AU.d.has(aU)) return "vega_igpu"
      }
      return null
    }

    function rU(UU, pU) {
      const aU = null === pU || void 0 === pU ? void 0 : pU.find((UU => {
        let {
          brand: pU
        } = UU;
        return "Chromium" === pU
      }));
      if (void 0 !== aU) {
        const UU = Number.parseInt(aU.version, 10);
        return Number.isFinite(UU) ? UU : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(UU)) return null;
      const EU = /\bChrome\/(\d+)/.exec(UU);
      return null === EU ? null : Number.parseInt(EU[1], 10)
    }

    function TU() {
      var UU;
      const pU = (0, sU.l)();
      return "windows" === (0, dU.getOperatingSystem)() ? null === pU ? null : (0, XU.x)(pU) : (0, XU.t)(null !== (UU = null === pU || void 0 === pU ? void 0 : pU.vendor) && void 0 !== UU ? UU : "")
    }

    function fU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, KU.R)(),
          heldBack: () => nU.e,
          os: dU.getOperatingSystem,
          chromiumMajor: () => {
            var UU;
            const pU = null === (UU = navigator.userAgentData) || void 0 === UU ? void 0 : UU.brands;
            return rU(navigator.userAgent, pU)
          },
          stored: UU => DU.g.getItem(UU),
          oldIntelSeen: hU.s,
          gpuClass: TU,
          androidApp: () => "mobileAndroid" === HU.siteUsed,
          gpuNames: sU.l
        },
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const aU = DU.g.getItem(EU.Sc);
      if (null !== aU) return WU(aU, pU);
      const cU = !1 === DU.g.getItem(EU.Nc) && "nostamp" === (0, MU.t)(!1, pU);
      if (cU) {
        let pU;
        try {
          pU = CU(UU)
        } catch {
          pU = "unread"
        }
        if ("unknown" === pU) return pU;
        if (null !== pU) return VU[pU];
        DU.g.removeItem(EU.Nc), (0, MU.e)()
      }
      const XU = {
        at: pU,
        reset: cU
      };
      return DU.g.setItem(EU.Sc, XU), cU ? "reset" : null
    }

    function WU(UU, pU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        at: aU,
        reset: EU
      } = UU;
      return !0 !== EU || "number" !== typeof aU || !Number.isFinite(aU) || pU - aU >= MU.c ? null : `after:${(0,MU.p)(pU-aU)}`
    }
    const qU = 2e4;
    let lU = !1;

    function RU() {
      lU || (lU = !0, setTimeout((() => {
        try {
          const UU = fU();
          null !== UU && (0, cU.d)({
            id: "device.webgpu_off_reset",
            value: UU
          })
        } catch (UU) {
          console.error("The WebGPU setting's off reset failed", UU)
        }
      }), qU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);