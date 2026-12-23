export const id = 352;
export const ids = [352];
export const modules = {
  45202: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      RESET_AFTER_PICK_MS: () => tV,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => RV,
      chromiumMajorOf: () => YV,
      pageGpuClass: () => wV,
      resetStaleWebGpuOff: () => OV,
      scheduleWebGpuOffReset: () => AV,
      webGpuOffResetSkip: () => gV
    });
    var kV = FV(481),
      iV = FV(2316),
      lV = FV(983),
      fV = FV(116),
      KV = FV(862),
      yV = FV(829),
      IV = FV(831),
      dV = FV(36),
      XV = FV(817),
      MV = FV(1072),
      LV = FV(1066),
      jV = FV(41648);
    const RV = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        ld: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      eV = 134;

    function gV(VV) {
      if (VV.override()) return "override";
      if (VV.heldBack()) return "webgl_holdback";
      const GV = VV.os();
      if ("ios" === GV) return "ios";
      if ("windows" === GV) {
        const GV = VV.chromiumMajor();
        if (null !== GV && GV <= eV) return "win_old_chromium"
      }
      if (!0 === VV.stored(XV.Q)) return "intel_gen9";
      const FV = VV.stored(XV.R);
      if (!0 === FV || VV.oldIntelSeen()) return "old_intel";
      const kV = VV.stored(XV.N);
      if ("string" === typeof kV || !0 === kV) return "gpu_class_verdict";
      if (!0 === VV.stored(XV.U)) return "webgl_family";
      const iV = VV.gpuClass();
      if (null === iV) return "unknown";
      if (jV.e.has(iV) || "android_qualcomm" === iV && VV.androidApp()) return "ld";
      if ("windows_intel_unknown" === iV && !1 !== FV) return "windows_intel_unprobed";
      if ("windows" === GV && ("other" === iV || "windows_amd" === iV)) {
        const GV = VV.gpuNames();
        if (null === GV) return "unknown";
        if ("other" === iV && "qualcomm" === (0, fV.normaliseGpuVendor)(GV.vendor)) return "windows_qualcomm";
        const FV = (0, lV.l)(GV.renderer);
        if ("windows_amd" === iV && void 0 !== FV && jV.d.has(FV)) return "vega_igpu"
      }
      return null
    }

    function YV(VV, GV) {
      const FV = null === GV || void 0 === GV ? void 0 : GV.find((VV => {
        let {
          brand: GV
        } = VV;
        return "Chromium" === GV
      }));
      if (void 0 !== FV) {
        const VV = Number.parseInt(FV.version, 10);
        return Number.isFinite(VV) ? VV : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(VV)) return null;
      const kV = /\bChrome\/(\d+)/.exec(VV);
      return null === kV ? null : Number.parseInt(kV[1], 10)
    }

    function wV() {
      var VV;
      const GV = (0, yV.q)();
      return "windows" === (0, fV.getOperatingSystem)() ? null === GV ? null : (0, lV.q)(GV) : (0, lV.m)(null !== (VV = null === GV || void 0 === GV ? void 0 : GV.vendor) && void 0 !== VV ? VV : "")
    }
    const oV = 2592e6;

    function OV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, jV.O)(),
          heldBack: () => MV.h,
          os: fV.getOperatingSystem,
          chromiumMajor: () => {
            var VV;
            const GV = null === (VV = navigator.userAgentData) || void 0 === VV ? void 0 : VV.brands;
            return YV(navigator.userAgent, GV)
          },
          stored: VV => dV.j.getItem(VV),
          oldIntelSeen: IV.p,
          gpuClass: wV,
          androidApp: () => "mobileAndroid" === KV.siteUsed,
          gpuNames: yV.q
        },
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const FV = dV.j.getItem(kV.ad);
      if (null !== FV) return function(VV, GV) {
        if ("object" !== typeof VV || null === VV) return null;
        const {
          at: FV,
          reset: kV
        } = VV;
        if (!0 !== kV || "number" !== typeof FV || !Number.isFinite(FV) || GV - FV >= oV) return null;
        return `after:${(0,LV.e)(GV-FV)}`
      }(FV, GV);
      const iV = !1 === dV.j.getItem(kV._c) && "nostamp" === (0, LV.g)(!1, GV);
      if (iV) {
        let GV;
        try {
          GV = gV(VV)
        } catch {
          GV = "unread"
        }
        if ("unknown" === GV) return GV;
        if (null !== GV) return RV[GV];
        dV.j.removeItem(kV._c), (0, LV.b)()
      }
      const lV = {
        at: GV,
        reset: iV
      };
      return dV.j.setItem(kV.ad, lV), iV ? "reset" : null
    }
    const tV = 2e4;
    let qV = !1;

    function AV() {
      qV || (qV = !0, setTimeout((() => {
        try {
          const VV = OV();
          null !== VV && (0, iV.f)({
            id: "device.webgpu_off_reset",
            value: VV
          })
        } catch (VV) {
          console.error("The WebGPU setting's off reset failed", VV)
        }
      }), tV))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);