export const id = 353;
export const ids = [353];
export const modules = {
  45324: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      RESET_AFTER_PICK_MS: () => aF,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => GF,
      chromiumMajorOf: () => vF,
      pageGpuClass: () => QF,
      resetStaleWebGpuOff: () => wF,
      scheduleWebGpuOffReset: () => qF,
      webGpuOffResetSkip: () => bF
    });
    var EF = yF(430),
      VF = yF(2266),
      UF = yF(905),
      ZF = yF(104),
      pF = yF(784),
      uF = yF(747),
      HF = yF(752),
      NF = yF(36),
      rF = yF(740),
      AF = yF(986),
      CF = yF(979),
      JF = yF(41748);
    const GF = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        LN: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      eF = 134;

    function bF(FF) {
      if (FF.override()) return "override";
      if (FF.heldBack()) return "webgl_holdback";
      const LF = FF.os();
      if ("ios" === LF) return "ios";
      if ("windows" === LF) {
        const LF = FF.chromiumMajor();
        if (null !== LF && LF <= eF) return "win_old_chromium"
      }
      if (!0 === FF.stored(rF.G)) return "intel_gen9";
      const yF = FF.stored(rF.H);
      if (!0 === yF || FF.oldIntelSeen()) return "old_intel";
      const EF = FF.stored(rF.F);
      if ("string" === typeof EF || !0 === EF) return "gpu_class_verdict";
      if (!0 === FF.stored(rF.N)) return "webgl_family";
      const VF = FF.gpuClass();
      if (null === VF) return "unknown";
      if (JF.g.has(VF) || "android_qualcomm" === VF && FF.androidApp()) return "LN";
      if ("windows_intel_unknown" === VF && !1 !== yF) return "windows_intel_unprobed";
      if ("windows" === LF && ("other" === VF || "windows_amd" === VF)) {
        const LF = FF.gpuNames();
        if (null === LF) return "unknown";
        if ("other" === VF && "qualcomm" === (0, ZF.normaliseGpuVendor)(LF.vendor)) return "windows_qualcomm";
        const yF = (0, UF.j)(LF.renderer);
        if ("windows_amd" === VF && void 0 !== yF && JF.c.has(yF)) return "vega_igpu"
      }
      return null
    }

    function vF(FF, LF) {
      const yF = null === LF || void 0 === LF ? void 0 : LF.find((FF => {
        let {
          brand: LF
        } = FF;
        return "Chromium" === LF
      }));
      if (void 0 !== yF) {
        const FF = Number.parseInt(yF.version, 10);
        return Number.isFinite(FF) ? FF : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(FF)) return null;
      const EF = /\bChrome\/(\d+)/.exec(FF);
      return null === EF ? null : Number.parseInt(EF[1], 10)
    }

    function QF() {
      var FF;
      const LF = (0, uF.h)();
      return "windows" === (0, ZF.getOperatingSystem)() ? null === LF ? null : (0, UF.q)(LF) : (0, UF.n)(null !== (FF = null === LF || void 0 === LF ? void 0 : LF.vendor) && void 0 !== FF ? FF : "")
    }
    const MF = 2592e6;

    function wF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, JF.Z)(),
          heldBack: () => AF.e,
          os: ZF.getOperatingSystem,
          chromiumMajor: () => {
            var FF;
            const LF = null === (FF = navigator.userAgentData) || void 0 === FF ? void 0 : FF.brands;
            return vF(navigator.userAgent, LF)
          },
          stored: FF => NF.g.getItem(FF),
          oldIntelSeen: HF.p,
          gpuClass: QF,
          androidApp: () => "mobileAndroid" === pF.siteUsed,
          gpuNames: uF.h
        },
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const yF = NF.g.getItem(EF.Pc);
      if (null !== yF) return function(FF, LF) {
        if ("object" !== typeof FF || null === FF) return null;
        const {
          at: yF,
          reset: EF
        } = FF;
        if (!0 !== EF || "number" !== typeof yF || !Number.isFinite(yF) || LF - yF >= MF) return null;
        return `after:${(0,CF.g)(LF-yF)}`
      }(yF, LF);
      const VF = !1 === NF.g.getItem(EF.Lc) && "nostamp" === (0, CF.k)(!1, LF);
      if (VF) {
        let LF;
        try {
          LF = bF(FF)
        } catch {
          LF = "unread"
        }
        if ("unknown" === LF) return LF;
        if (null !== LF) return GF[LF];
        NF.g.removeItem(EF.Lc), (0, CF.e)()
      }
      const UF = {
        at: LF,
        reset: VF
      };
      return NF.g.setItem(EF.Pc, UF), VF ? "reset" : null
    }
    const aF = 2e4;
    let RF = !1;

    function qF() {
      RF || (RF = !0, setTimeout((() => {
        try {
          const FF = wF();
          null !== FF && (0, VF.d)({
            id: "device.webgpu_off_reset",
            value: FF
          })
        } catch (FF) {
          console.error("The WebGPU setting's off reset failed", FF)
        }
      }), aF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);