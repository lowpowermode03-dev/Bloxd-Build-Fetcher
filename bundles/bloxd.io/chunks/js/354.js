export const id = 354;
export const ids = [354];
export const modules = {
  45242: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      RESET_AFTER_PICK_MS: () => ti,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => Xi,
      chromiumMajorOf: () => Yi,
      pageGpuClass: () => di,
      resetStaleWebGpuOff: () => Oi,
      scheduleWebGpuOffReset: () => qi,
      webGpuOffResetSkip: () => zi
    });
    var ei = Ui(476),
      Ri = Ui(2277),
      Wi = Ui(962),
      mi = Ui(121),
      li = Ui(829),
      Gi = Ui(806),
      Ii = Ui(810),
      vi = Ui(45),
      Si = Ui(792),
      Pi = Ui(1047),
      Di = Ui(1043),
      Zi = Ui(41759);
    const Xi = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        Kl: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Qi = 134;

    function zi(ii) {
      if (ii.override()) return "override";
      if (ii.heldBack()) return "webgl_holdback";
      const ui = ii.os();
      if ("ios" === ui) return "ios";
      if ("windows" === ui) {
        const ui = ii.chromiumMajor();
        if (null !== ui && ui <= Qi) return "win_old_chromium"
      }
      if (!0 === ii.stored(Si.K)) return "intel_gen9";
      const Ui = ii.stored(Si.M);
      if (!0 === Ui || ii.oldIntelSeen()) return "old_intel";
      const ei = ii.stored(Si.H);
      if ("string" === typeof ei || !0 === ei) return "gpu_class_verdict";
      if (!0 === ii.stored(Si.P)) return "webgl_family";
      const Ri = ii.gpuClass();
      if (null === Ri) return "unknown";
      if (Zi.f.has(Ri) || "android_qualcomm" === Ri && ii.androidApp()) return "Kl";
      if ("windows_intel_unknown" === Ri && !1 !== Ui) return "windows_intel_unprobed";
      if ("windows" === ui && ("other" === Ri || "windows_amd" === Ri)) {
        const ui = ii.gpuNames();
        if (null === ui) return "unknown";
        if ("other" === Ri && "qualcomm" === (0, mi.normaliseGpuVendor)(ui.vendor)) return "windows_qualcomm";
        const Ui = (0, Wi.l)(ui.renderer);
        if ("windows_amd" === Ri && void 0 !== Ui && Zi.e.has(Ui)) return "vega_igpu"
      }
      return null
    }

    function Yi(ii, ui) {
      const Ui = null === ui || void 0 === ui ? void 0 : ui.find((ii => {
        let {
          brand: ui
        } = ii;
        return "Chromium" === ui
      }));
      if (void 0 !== Ui) {
        const ii = Number.parseInt(Ui.version, 10);
        return Number.isFinite(ii) ? ii : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(ii)) return null;
      const ei = /\bChrome\/(\d+)/.exec(ii);
      return null === ei ? null : Number.parseInt(ei[1], 10)
    }

    function di() {
      var ii;
      const ui = (0, Gi.k)();
      return "windows" === (0, mi.getOperatingSystem)() ? null === ui ? null : (0, Wi.t)(ui) : (0, Wi.p)(null !== (ii = null === ui || void 0 === ui ? void 0 : ui.vendor) && void 0 !== ii ? ii : "")
    }
    const si = 2592e6;

    function Oi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Zi.W)(),
          heldBack: () => Pi.f,
          os: mi.getOperatingSystem,
          chromiumMajor: () => {
            var ii;
            const ui = null === (ii = navigator.userAgentData) || void 0 === ii ? void 0 : ii.brands;
            return Yi(navigator.userAgent, ui)
          },
          stored: ii => vi.i.getItem(ii),
          oldIntelSeen: Ii.s,
          gpuClass: di,
          androidApp: () => "mobileAndroid" === li.siteUsed,
          gpuNames: Gi.k
        },
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ui = vi.i.getItem(ei.ed);
      if (null !== Ui) return function(ii, ui) {
        if ("object" !== typeof ii || null === ii) return null;
        const {
          at: Ui,
          reset: ei
        } = ii;
        if (!0 !== ei || "number" !== typeof Ui || !Number.isFinite(Ui) || ui - Ui >= si) return null;
        return `after:${(0,Di.h)(ui-Ui)}`
      }(Ui, ui);
      const Ri = !1 === vi.i.getItem(ei._c) && "nostamp" === (0, Di.l)(!1, ui);
      if (Ri) {
        let ui;
        try {
          ui = zi(ii)
        } catch {
          ui = "unread"
        }
        if ("unknown" === ui) return ui;
        if (null !== ui) return Xi[ui];
        vi.i.removeItem(ei._c), (0, Di.c)()
      }
      const Wi = {
        at: ui,
        reset: Ri
      };
      return vi.i.setItem(ei.ed, Wi), Ri ? "reset" : null
    }
    const ti = 2e4;
    let Ti = !1;

    function qi() {
      Ti || (Ti = !0, setTimeout((() => {
        try {
          const ii = Oi();
          null !== ii && (0, Ri.g)({
            id: "device.webgpu_off_reset",
            value: ii
          })
        } catch (ii) {
          console.error("The WebGPU setting's off reset failed", ii)
        }
      }), ti))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);