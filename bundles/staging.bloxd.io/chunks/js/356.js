export const id = 356;
export const ids = [356];
export const modules = {
  46038: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      RESET_AFTER_PICK_MS: () => Qm,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => lm,
      chromiumMajorOf: () => sm,
      pageGpuClass: () => pm,
      resetStaleWebGpuOff: () => Km,
      scheduleWebGpuOffReset: () => cm,
      webGpuOffResetSkip: () => Nm
    });
    var dm = Um(483),
      xm = Um(2291),
      Am = Um(934),
      Dm = Um(92),
      Bm = Um(843),
      Pm = Um(812),
      Lm = Um(816),
      Fm = Um(25),
      hm = Um(807),
      bm = Um(6637),
      am = Um(1031),
      km = Um(1022),
      Rm = Um(42528);
    const lm = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        xh: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Im = 134;

    function Nm(mm) {
      if (mm.override()) return "override";
      if (mm.heldBack()) return "webgl_holdback";
      const Hm = mm.os();
      if ("ios" === Hm) return "ios";
      if ("windows" === Hm) {
        const Hm = mm.chromiumMajor();
        if (null !== Hm && Hm <= Im) return "win_old_chromium"
      }
      if (!0 === mm.stored(hm.F)) return "intel_gen9";
      const Um = mm.stored(hm.H);
      if (!0 === Um || mm.oldIntelSeen()) return "old_intel";
      const dm = mm.stored(hm.C);
      if ("string" === typeof dm || !0 === dm) return "gpu_class_verdict";
      if (!0 === mm.stored(hm.O)) return "webgl_family";
      const xm = mm.gpuClass();
      if (null === xm) return "unknown";
      if (Rm.h.has(xm) || "android_qualcomm" === xm && mm.androidApp()) return "xh";
      if ("windows_intel_unknown" === xm && !1 !== Um) return "windows_intel_unprobed";
      if ("windows" === Hm && ("other" === xm || "windows_amd" === xm)) {
        const Hm = mm.gpuNames();
        if (null === Hm) return "unknown";
        if ("other" === xm && "qualcomm" === (0, Dm.normaliseGpuVendor)(Hm.vendor)) return "windows_qualcomm";
        const Um = (0, Am.l)(Hm.renderer);
        if ("windows_amd" === xm && void 0 !== Um && bm.d.has(Um)) return "vega_igpu"
      }
      return null
    }

    function sm(mm, Hm) {
      const Um = null === Hm || void 0 === Hm ? void 0 : Hm.find((mm => {
        let {
          brand: Hm
        } = mm;
        return "Chromium" === Hm
      }));
      if (void 0 !== Um) {
        const mm = Number.parseInt(Um.version, 10);
        return Number.isFinite(mm) ? mm : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(mm)) return null;
      const dm = /\bChrome\/(\d+)/.exec(mm);
      return null === dm ? null : Number.parseInt(dm[1], 10)
    }

    function pm() {
      var mm;
      const Hm = (0, Pm.o)();
      return "windows" === (0, Dm.getOperatingSystem)() ? null === Hm ? null : (0, Am.n)(Hm) : (0, Am.m)(null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.vendor) && void 0 !== mm ? mm : "")
    }
    const Mm = 2592e6;

    function Km() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Rm.X)(),
          heldBack: () => am.g,
          os: Dm.getOperatingSystem,
          chromiumMajor: () => {
            var mm;
            const Hm = null === (mm = navigator.userAgentData) || void 0 === mm ? void 0 : mm.brands;
            return sm(navigator.userAgent, Hm)
          },
          stored: mm => Fm.f.getItem(mm),
          oldIntelSeen: Lm.u,
          gpuClass: pm,
          androidApp: () => "mobileAndroid" === Bm.siteUsed,
          gpuNames: Pm.o
        },
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Um = Fm.f.getItem(dm.Zc);
      if (null !== Um) return function(mm, Hm) {
        if ("object" !== typeof mm || null === mm) return null;
        const {
          at: Um,
          reset: dm
        } = mm;
        if (!0 !== dm || "number" !== typeof Um || !Number.isFinite(Um) || Hm - Um >= Mm) return null;
        return `after:${(0,km.g)(Hm-Um)}`
      }(Um, Hm);
      const xm = !1 === Fm.f.getItem(dm.Uc) && "nostamp" === (0, km.j)(!1, Hm);
      if (xm) {
        let Hm;
        try {
          Hm = Nm(mm)
        } catch {
          Hm = "unread"
        }
        if ("unknown" === Hm) return Hm;
        if (null !== Hm) return lm[Hm];
        Fm.f.removeItem(dm.Uc), (0, km.b)()
      }
      const Am = {
        at: Hm,
        reset: xm
      };
      return Fm.f.setItem(dm.Zc, Am), xm ? "reset" : null
    }
    const Qm = 2e4;
    let qm = !1;

    function cm() {
      qm || (qm = !0, setTimeout((() => {
        try {
          const mm = Km();
          null !== mm && (0, xm.e)({
            id: "device.webgpu_off_reset",
            value: mm
          })
        } catch (mm) {
          console.error("The WebGPU setting's off reset failed", mm)
        }
      }), Qm))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);