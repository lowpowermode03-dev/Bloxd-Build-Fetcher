export const id = 356;
export const ids = [356];
export const modules = {
  45694: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      RESET_AFTER_PICK_MS: () => ih,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => fh,
      chromiumMajorOf: () => mh,
      pageGpuClass: () => wh,
      resetStaleWebGpuOff: () => Ch,
      scheduleWebGpuOffReset: () => Qh,
      webGpuOffResetSkip: () => Kh
    });
    var xh = Bh(429),
      Vh = Bh(2218),
      kh = Bh(925),
      Oh = Bh(87),
      vh = Bh(810),
      Zh = Bh(777),
      Rh = Bh(785),
      nh = Bh(34),
      oh = Bh(765),
      Wh = Bh(6528),
      Th = Bh(1020),
      Hh = Bh(1018),
      th = Bh(42209);
    const fh = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        Ro: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Xh = 134;

    function Kh(hh) {
      if (hh.override()) return "override";
      if (hh.heldBack()) return "webgl_holdback";
      const bh = hh.os();
      if ("ios" === bh) return "ios";
      if ("windows" === bh) {
        const bh = hh.chromiumMajor();
        if (null !== bh && bh <= Xh) return "win_old_chromium"
      }
      if (!0 === hh.stored(oh.S)) return "intel_gen9";
      const Bh = hh.stored(oh.U);
      if (!0 === Bh || hh.oldIntelSeen()) return "old_intel";
      const xh = hh.stored(oh.P);
      if ("string" === typeof xh || !0 === xh) return "gpu_class_verdict";
      if (!0 === hh.stored(oh._)) return "webgl_family";
      const Vh = hh.gpuClass();
      if (null === Vh) return "unknown";
      if (th.f.has(Vh) || "android_qualcomm" === Vh && hh.androidApp()) return "Ro";
      if ("windows_intel_unknown" === Vh && !1 !== Bh) return "windows_intel_unprobed";
      if ("windows" === bh && ("other" === Vh || "windows_amd" === Vh)) {
        const bh = hh.gpuNames();
        if (null === bh) return "unknown";
        if ("other" === Vh && "qualcomm" === (0, Oh.normaliseGpuVendor)(bh.vendor)) return "windows_qualcomm";
        const Bh = (0, kh.m)(bh.renderer);
        if ("windows_amd" === Vh && void 0 !== Bh && Wh.e.has(Bh)) return "vega_igpu"
      }
      return null
    }

    function mh(hh, bh) {
      const Bh = null === bh || void 0 === bh ? void 0 : bh.find((hh => {
        let {
          brand: bh
        } = hh;
        return "Chromium" === bh
      }));
      if (void 0 !== Bh) {
        const hh = Number.parseInt(Bh.version, 10);
        return Number.isFinite(hh) ? hh : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(hh)) return null;
      const xh = /\bChrome\/(\d+)/.exec(hh);
      return null === xh ? null : Number.parseInt(xh[1], 10)
    }

    function wh() {
      var hh;
      const bh = (0, Zh.o)();
      return "windows" === (0, Oh.getOperatingSystem)() ? null === bh ? null : (0, kh.q)(bh) : (0, kh.p)(null !== (hh = null === bh || void 0 === bh ? void 0 : bh.vendor) && void 0 !== hh ? hh : "")
    }
    const lh = 2592e6;

    function Ch() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, th.N)(),
          heldBack: () => Th.e,
          os: Oh.getOperatingSystem,
          chromiumMajor: () => {
            var hh;
            const bh = null === (hh = navigator.userAgentData) || void 0 === hh ? void 0 : hh.brands;
            return mh(navigator.userAgent, bh)
          },
          stored: hh => nh.e.getItem(hh),
          oldIntelSeen: Rh.v,
          gpuClass: wh,
          androidApp: () => "mobileAndroid" === vh.siteUsed,
          gpuNames: Zh.o
        },
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Bh = nh.e.getItem(xh.Vc);
      if (null !== Bh) return function(hh, bh) {
        if ("object" !== typeof hh || null === hh) return null;
        const {
          at: Bh,
          reset: xh
        } = hh;
        if (!0 !== xh || "number" !== typeof Bh || !Number.isFinite(Bh) || bh - Bh >= lh) return null;
        return `after:${(0,Hh.h)(bh-Bh)}`
      }(Bh, bh);
      const Vh = !1 === nh.e.getItem(xh.Nc) && "nostamp" === (0, Hh.i)(!1, bh);
      if (Vh) {
        let bh;
        try {
          bh = Kh(hh)
        } catch {
          bh = "unread"
        }
        if ("unknown" === bh) return bh;
        if (null !== bh) return fh[bh];
        nh.e.removeItem(xh.Nc), (0, Hh.d)()
      }
      const kh = {
        at: bh,
        reset: Vh
      };
      return nh.e.setItem(xh.Vc, kh), Vh ? "reset" : null
    }
    const ih = 2e4;
    let Yh = !1;

    function Qh() {
      Yh || (Yh = !0, setTimeout((() => {
        try {
          const hh = Ch();
          null !== hh && (0, Vh.h)({
            id: "device.webgpu_off_reset",
            value: hh
          })
        } catch (hh) {
          console.error("The WebGPU setting's off reset failed", hh)
        }
      }), ih))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);