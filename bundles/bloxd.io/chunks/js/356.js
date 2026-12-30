export const id = 356;
export const ids = [356];
export const modules = {
  45777: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      RESET_AFTER_PICK_MS: () => yw,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => tw,
      chromiumMajorOf: () => Vw,
      pageGpuClass: () => Iw,
      resetStaleWebGpuOff: () => Pw,
      scheduleWebGpuOffReset: () => fw,
      webGpuOffResetSkip: () => nw
    });
    var sw = xw(486),
      Kw = xw(2424),
      ow = xw(997),
      vw = xw(106),
      Ow = xw(879),
      Ww = xw(850),
      Sw = xw(855),
      Cw = xw(30),
      Hw = xw(842),
      bw = xw(6582),
      mw = xw(1107),
      Dw = xw(1101),
      Yw = xw(42294);
    const tw = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        UH: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Mw = 134;

    function nw(ww) {
      if (ww.override()) return "override";
      if (ww.heldBack()) return "webgl_holdback";
      const dw = ww.os();
      if ("ios" === dw) return "ios";
      if ("windows" === dw) {
        const dw = ww.chromiumMajor();
        if (null !== dw && dw <= Mw) return "win_old_chromium"
      }
      if (!0 === ww.stored(Hw.F)) return "intel_gen9";
      const xw = ww.stored(Hw.I);
      if (!0 === xw || ww.oldIntelSeen()) return "old_intel";
      const sw = ww.stored(Hw.E);
      if ("string" === typeof sw || !0 === sw) return "gpu_class_verdict";
      if (!0 === ww.stored(Hw.P)) return "webgl_family";
      const Kw = ww.gpuClass();
      if (null === Kw) return "unknown";
      if (Yw.c.has(Kw) || "android_qualcomm" === Kw && ww.androidApp()) return "UH";
      if ("windows_intel_unknown" === Kw && !1 !== xw) return "windows_intel_unprobed";
      if ("windows" === dw && ("other" === Kw || "windows_amd" === Kw)) {
        const dw = ww.gpuNames();
        if (null === dw) return "unknown";
        if ("other" === Kw && "qualcomm" === (0, vw.normaliseGpuVendor)(dw.vendor)) return "windows_qualcomm";
        const xw = (0, ow.q)(dw.renderer);
        if ("windows_amd" === Kw && void 0 !== xw && bw.e.has(xw)) return "vega_igpu"
      }
      return null
    }

    function Vw(ww, dw) {
      const xw = null === dw || void 0 === dw ? void 0 : dw.find((ww => {
        let {
          brand: dw
        } = ww;
        return "Chromium" === dw
      }));
      if (void 0 !== xw) {
        const ww = Number.parseInt(xw.version, 10);
        return Number.isFinite(ww) ? ww : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(ww)) return null;
      const sw = /\bChrome\/(\d+)/.exec(ww);
      return null === sw ? null : Number.parseInt(sw[1], 10)
    }

    function Iw() {
      var ww;
      const dw = (0, Ww.l)();
      return "windows" === (0, vw.getOperatingSystem)() ? null === dw ? null : (0, ow.s)(dw) : (0, ow.r)(null !== (ww = null === dw || void 0 === dw ? void 0 : dw.vendor) && void 0 !== ww ? ww : "")
    }
    const Nw = 2592e6;

    function Pw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Yw.I)(),
          heldBack: () => mw.h,
          os: vw.getOperatingSystem,
          chromiumMajor: () => {
            var ww;
            const dw = null === (ww = navigator.userAgentData) || void 0 === ww ? void 0 : ww.brands;
            return Vw(navigator.userAgent, dw)
          },
          stored: ww => Cw.k.getItem(ww),
          oldIntelSeen: Sw.n,
          gpuClass: Iw,
          androidApp: () => "mobileAndroid" === Ow.siteUsed,
          gpuNames: Ww.l
        },
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const xw = Cw.k.getItem(sw.ld);
      if (null !== xw) return function(ww, dw) {
        if ("object" !== typeof ww || null === ww) return null;
        const {
          at: xw,
          reset: sw
        } = ww;
        if (!0 !== sw || "number" !== typeof xw || !Number.isFinite(xw) || dw - xw >= Nw) return null;
        return `after:${(0,Dw.i)(dw-xw)}`
      }(xw, dw);
      const Kw = !1 === Cw.k.getItem(sw.gd) && "nostamp" === (0, Dw.l)(!1, dw);
      if (Kw) {
        let dw;
        try {
          dw = nw(ww)
        } catch {
          dw = "unread"
        }
        if ("unknown" === dw) return dw;
        if (null !== dw) return tw[dw];
        Cw.k.removeItem(sw.gd), (0, Dw.d)()
      }
      const ow = {
        at: dw,
        reset: Kw
      };
      return Cw.k.setItem(sw.ld, ow), Kw ? "reset" : null
    }
    const yw = 2e4;
    let Ew = !1;

    function fw() {
      Ew || (Ew = !0, setTimeout((() => {
        try {
          const ww = Pw();
          null !== ww && (0, Kw.h)({
            id: "device.webgpu_off_reset",
            value: ww
          })
        } catch (ww) {
          console.error("The WebGPU setting's off reset failed", ww)
        }
      }), yw))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);