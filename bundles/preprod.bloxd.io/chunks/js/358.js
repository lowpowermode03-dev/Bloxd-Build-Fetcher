export const id = 358;
export const ids = [358];
export const modules = {
  45620: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      RESET_AFTER_PICK_MS: () => km,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => Dm,
      chromiumMajorOf: () => tm,
      pageGpuClass: () => Jm,
      resetStaleWebGpuOff: () => Zm,
      scheduleWebGpuOffReset: () => Sm,
      webGpuOffResetSkip: () => Pm
    });
    var am = Qm(454),
      Xm = Qm(2278),
      Om = Qm(936),
      nm = Qm(89),
      gm = Qm(822),
      Ym = Qm(785),
      cm = Qm(790),
      Km = Qm(32),
      ym = Qm(774),
      em = Qm(6702),
      Fm = Qm(1036),
      bm = Qm(1027),
      Vm = Qm(42137);
    const Dm = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        Zc: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      um = 134;

    function Pm(mm) {
      if (mm.override()) return "override";
      if (mm.heldBack()) return "webgl_holdback";
      const xm = mm.os();
      if ("ios" === xm) return "ios";
      if ("windows" === xm) {
        const xm = mm.chromiumMajor();
        if (null !== xm && xm <= um) return "win_old_chromium"
      }
      if (!0 === mm.stored(ym.V)) return "intel_gen9";
      const Qm = mm.stored(ym.W);
      if (!0 === Qm || mm.oldIntelSeen()) return "old_intel";
      const am = mm.stored(ym.U);
      if ("string" === typeof am || !0 === am) return "gpu_class_verdict";
      if (!0 === mm.stored(ym.Z)) return "webgl_family";
      const Xm = mm.gpuClass();
      if (null === Xm) return "unknown";
      if (Vm.c.has(Xm) || "android_qualcomm" === Xm && mm.androidApp()) return "Zc";
      if ("windows_intel_unknown" === Xm && !1 !== Qm) return "windows_intel_unprobed";
      if ("windows" === xm && ("other" === Xm || "windows_amd" === Xm)) {
        const xm = mm.gpuNames();
        if (null === xm) return "unknown";
        if ("other" === Xm && "qualcomm" === (0, nm.normaliseGpuVendor)(xm.vendor)) return "windows_qualcomm";
        const Qm = (0, Om.r)(xm.renderer);
        if ("windows_amd" === Xm && void 0 !== Qm && em.b.has(Qm)) return "vega_igpu"
      }
      return null
    }

    function tm(mm, xm) {
      const Qm = null === xm || void 0 === xm ? void 0 : xm.find((mm => {
        let {
          brand: xm
        } = mm;
        return "Chromium" === xm
      }));
      if (void 0 !== Qm) {
        const mm = Number.parseInt(Qm.version, 10);
        return Number.isFinite(mm) ? mm : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(mm)) return null;
      const am = /\bChrome\/(\d+)/.exec(mm);
      return null === am ? null : Number.parseInt(am[1], 10)
    }

    function Jm() {
      var mm;
      const xm = (0, Ym.m)();
      return "windows" === (0, nm.getOperatingSystem)() ? null === xm ? null : (0, Om.w)(xm) : (0, Om.u)(null !== (mm = null === xm || void 0 === xm ? void 0 : xm.vendor) && void 0 !== mm ? mm : "")
    }
    const Am = 2592e6;

    function Zm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Vm.R)(),
          heldBack: () => Fm.e,
          os: nm.getOperatingSystem,
          chromiumMajor: () => {
            var mm;
            const xm = null === (mm = navigator.userAgentData) || void 0 === mm ? void 0 : mm.brands;
            return tm(navigator.userAgent, xm)
          },
          stored: mm => Km.f.getItem(mm),
          oldIntelSeen: cm.r,
          gpuClass: Jm,
          androidApp: () => "mobileAndroid" === gm.siteUsed,
          gpuNames: Ym.m
        },
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Qm = Km.f.getItem(am._c);
      if (null !== Qm) return function(mm, xm) {
        if ("object" !== typeof mm || null === mm) return null;
        const {
          at: Qm,
          reset: am
        } = mm;
        if (!0 !== am || "number" !== typeof Qm || !Number.isFinite(Qm) || xm - Qm >= Am) return null;
        return `after:${(0,bm.g)(xm-Qm)}`
      }(Qm, xm);
      const Xm = !1 === Km.f.getItem(am.Uc) && "nostamp" === (0, bm.i)(!1, xm);
      if (Xm) {
        let xm;
        try {
          xm = Pm(mm)
        } catch {
          xm = "unread"
        }
        if ("unknown" === xm) return xm;
        if (null !== xm) return Dm[xm];
        Km.f.removeItem(am.Uc), (0, bm.b)()
      }
      const Om = {
        at: xm,
        reset: Xm
      };
      return Km.f.setItem(am._c, Om), Xm ? "reset" : null
    }
    const km = 2e4;
    let om = !1;

    function Sm() {
      om || (om = !0, setTimeout((() => {
        try {
          const mm = Zm();
          null !== mm && (0, Xm.d)({
            id: "device.webgpu_off_reset",
            value: mm
          })
        } catch (mm) {
          console.error("The WebGPU setting's off reset failed", mm)
        }
      }), km))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);