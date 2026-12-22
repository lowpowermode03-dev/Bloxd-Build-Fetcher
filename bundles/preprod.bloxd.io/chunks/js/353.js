export const id = 353;
export const ids = [353];
export const modules = {
  45180: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      RESET_AFTER_PICK_MS: () => Rk,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => Xk,
      chromiumMajorOf: () => lk,
      pageGpuClass: () => pk,
      resetStaleWebGpuOff: () => Ck,
      scheduleWebGpuOffReset: () => Lk,
      webGpuOffResetSkip: () => gk
    });
    var Qk = Gk(439),
      hk = Gk(2194),
      ck = Gk(939),
      xk = Gk(110),
      Hk = Gk(822),
      Jk = Gk(799),
      dk = Gk(802),
      Zk = Gk(39),
      jk = Gk(787),
      Mk = Gk(1024),
      nk = Gk(1015),
      ek = Gk(41625);
    const Xk = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        CZ: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Uk = 134;

    function gk(kk) {
      if (kk.override()) return "override";
      if (kk.heldBack()) return "webgl_holdback";
      const mk = kk.os();
      if ("ios" === mk) return "ios";
      if ("windows" === mk) {
        const mk = kk.chromiumMajor();
        if (null !== mk && mk <= Uk) return "win_old_chromium"
      }
      if (!0 === kk.stored(jk.J)) return "intel_gen9";
      const Gk = kk.stored(jk.L);
      if (!0 === Gk || kk.oldIntelSeen()) return "old_intel";
      const Qk = kk.stored(jk.F);
      if ("string" === typeof Qk || !0 === Qk) return "gpu_class_verdict";
      if (!0 === kk.stored(jk.P)) return "webgl_family";
      const hk = kk.gpuClass();
      if (null === hk) return "unknown";
      if (ek.j.has(hk) || "android_qualcomm" === hk && kk.androidApp()) return "CZ";
      if ("windows_intel_unknown" === hk && !1 !== Gk) return "windows_intel_unprobed";
      if ("windows" === mk && ("other" === hk || "windows_amd" === hk)) {
        const mk = kk.gpuNames();
        if (null === mk) return "unknown";
        if ("other" === hk && "qualcomm" === (0, xk.normaliseGpuVendor)(mk.vendor)) return "windows_qualcomm";
        const Gk = (0, ck.m)(mk.renderer);
        if ("windows_amd" === hk && void 0 !== Gk && ek.h.has(Gk)) return "vega_igpu"
      }
      return null
    }

    function lk(kk, mk) {
      const Gk = null === mk || void 0 === mk ? void 0 : mk.find((kk => {
        let {
          brand: mk
        } = kk;
        return "Chromium" === mk
      }));
      if (void 0 !== Gk) {
        const kk = Number.parseInt(Gk.version, 10);
        return Number.isFinite(kk) ? kk : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(kk)) return null;
      const Qk = /\bChrome\/(\d+)/.exec(kk);
      return null === Qk ? null : Number.parseInt(Qk[1], 10)
    }

    function pk() {
      var kk;
      const mk = (0, Jk.r)();
      return "windows" === (0, xk.getOperatingSystem)() ? null === mk ? null : (0, ck.u)(mk) : (0, ck.q)(null !== (kk = null === mk || void 0 === mk ? void 0 : mk.vendor) && void 0 !== kk ? kk : "")
    }
    const qk = 2592e6;

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, ek.Y)(),
          heldBack: () => Mk.d,
          os: xk.getOperatingSystem,
          chromiumMajor: () => {
            var kk;
            const mk = null === (kk = navigator.userAgentData) || void 0 === kk ? void 0 : kk.brands;
            return lk(navigator.userAgent, mk)
          },
          stored: kk => Zk.j.getItem(kk),
          oldIntelSeen: dk.q,
          gpuClass: pk,
          androidApp: () => "mobileAndroid" === Hk.siteUsed,
          gpuNames: Jk.r
        },
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Gk = Zk.j.getItem(Qk.Jc);
      if (null !== Gk) return function(kk, mk) {
        if ("object" !== typeof kk || null === kk) return null;
        const {
          at: Gk,
          reset: Qk
        } = kk;
        if (!0 !== Qk || "number" !== typeof Gk || !Number.isFinite(Gk) || mk - Gk >= qk) return null;
        return `after:${(0,nk.h)(mk-Gk)}`
      }(Gk, mk);
      const hk = !1 === Zk.j.getItem(Qk.Gc) && "nostamp" === (0, nk.j)(!1, mk);
      if (hk) {
        let mk;
        try {
          mk = gk(kk)
        } catch {
          mk = "unread"
        }
        if ("unknown" === mk) return mk;
        if (null !== mk) return Xk[mk];
        Zk.j.removeItem(Qk.Gc), (0, nk.d)()
      }
      const ck = {
        at: mk,
        reset: hk
      };
      return Zk.j.setItem(Qk.Jc, ck), hk ? "reset" : null
    }
    const Rk = 2e4;
    let Pk = !1;

    function Lk() {
      Pk || (Pk = !0, setTimeout((() => {
        try {
          const kk = Ck();
          null !== kk && (0, hk.h)({
            id: "device.webgpu_off_reset",
            value: kk
          })
        } catch (kk) {
          console.error("The WebGPU setting's off reset failed", kk)
        }
      }), Rk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);