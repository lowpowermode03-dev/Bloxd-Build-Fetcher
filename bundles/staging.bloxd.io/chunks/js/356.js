export const id = 356;
export const ids = [356];
export const modules = {
  45727: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      RESET_AFTER_PICK_MS: () => IK,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => RK,
      chromiumMajorOf: () => uK,
      pageGpuClass: () => YK,
      resetStaleWebGpuOff: () => gK,
      scheduleWebGpuOffReset: () => HK,
      webGpuOffResetSkip: () => PK
    });
    var pK = iK(438),
      aK = iK(2305),
      AK = iK(900),
      XK = iK(96),
      VK = iK(775),
      rK = iK(746),
      QK = iK(750),
      WK = iK(36),
      UK = iK(739),
      vK = iK(6655),
      sK = iK(1018),
      jK = iK(1009),
      tK = iK(42202);
    const RK = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        kW: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      cK = 134;

    function PK(KK) {
      if (KK.override()) return "override";
      if (KK.heldBack()) return "webgl_holdback";
      const wK = KK.os();
      if ("ios" === wK) return "ios";
      if ("windows" === wK) {
        const wK = KK.chromiumMajor();
        if (null !== wK && wK <= cK) return "win_old_chromium"
      }
      if (!0 === KK.stored(UK.J)) return "intel_gen9";
      const iK = KK.stored(UK.L);
      if (!0 === iK || KK.oldIntelSeen()) return "old_intel";
      const pK = KK.stored(UK.F);
      if ("string" === typeof pK || !0 === pK) return "gpu_class_verdict";
      if (!0 === KK.stored(UK.Q)) return "webgl_family";
      const aK = KK.gpuClass();
      if (null === aK) return "unknown";
      if (tK.i.has(aK) || "android_qualcomm" === aK && KK.androidApp()) return "kW";
      if ("windows_intel_unknown" === aK && !1 !== iK) return "windows_intel_unprobed";
      if ("windows" === wK && ("other" === aK || "windows_amd" === aK)) {
        const wK = KK.gpuNames();
        if (null === wK) return "unknown";
        if ("other" === aK && "qualcomm" === (0, XK.normaliseGpuVendor)(wK.vendor)) return "windows_qualcomm";
        const iK = (0, AK.m)(wK.renderer);
        if ("windows_amd" === aK && void 0 !== iK && vK.d.has(iK)) return "vega_igpu"
      }
      return null
    }

    function uK(KK, wK) {
      const iK = null === wK || void 0 === wK ? void 0 : wK.find((KK => {
        let {
          brand: wK
        } = KK;
        return "Chromium" === wK
      }));
      if (void 0 !== iK) {
        const KK = Number.parseInt(iK.version, 10);
        return Number.isFinite(KK) ? KK : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(KK)) return null;
      const pK = /\bChrome\/(\d+)/.exec(KK);
      return null === pK ? null : Number.parseInt(pK[1], 10)
    }

    function YK() {
      var KK;
      const wK = (0, rK.j)();
      return "windows" === (0, XK.getOperatingSystem)() ? null === wK ? null : (0, AK.s)(wK) : (0, AK.p)(null !== (KK = null === wK || void 0 === wK ? void 0 : wK.vendor) && void 0 !== KK ? KK : "")
    }
    const qK = 2592e6;

    function gK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, tK.Y)(),
          heldBack: () => sK.e,
          os: XK.getOperatingSystem,
          chromiumMajor: () => {
            var KK;
            const wK = null === (KK = navigator.userAgentData) || void 0 === KK ? void 0 : KK.brands;
            return uK(navigator.userAgent, wK)
          },
          stored: KK => WK.f.getItem(KK),
          oldIntelSeen: QK.s,
          gpuClass: YK,
          androidApp: () => "mobileAndroid" === VK.siteUsed,
          gpuNames: rK.j
        },
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const iK = WK.f.getItem(pK.ad);
      if (null !== iK) return function(KK, wK) {
        if ("object" !== typeof KK || null === KK) return null;
        const {
          at: iK,
          reset: pK
        } = KK;
        if (!0 !== pK || "number" !== typeof iK || !Number.isFinite(iK) || wK - iK >= qK) return null;
        return `after:${(0,jK.g)(wK-iK)}`
      }(iK, wK);
      const aK = !1 === WK.f.getItem(pK.Xc) && "nostamp" === (0, jK.j)(!1, wK);
      if (aK) {
        let wK;
        try {
          wK = PK(KK)
        } catch {
          wK = "unread"
        }
        if ("unknown" === wK) return wK;
        if (null !== wK) return RK[wK];
        WK.f.removeItem(pK.Xc), (0, jK.b)()
      }
      const AK = {
        at: wK,
        reset: aK
      };
      return WK.f.setItem(pK.ad, AK), aK ? "reset" : null
    }
    const IK = 2e4;
    let LK = !1;

    function HK() {
      LK || (LK = !0, setTimeout((() => {
        try {
          const KK = gK();
          null !== KK && (0, aK.d)({
            id: "device.webgpu_off_reset",
            value: KK
          })
        } catch (KK) {
          console.error("The WebGPU setting's off reset failed", KK)
        }
      }), IK))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);