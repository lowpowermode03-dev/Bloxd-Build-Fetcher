export const id = 354;
export const ids = [354];
export const modules = {
  45251: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      RESET_AFTER_PICK_MS: () => wt,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => it,
      chromiumMajorOf: () => Kt,
      pageGpuClass: () => Zt,
      resetStaleWebGpuOff: () => Qt,
      scheduleWebGpuOffReset: () => Ot,
      webGpuOffResetSkip: () => ft
    });
    var kt = Bt(471),
      St = Bt(2227),
      Nt = Bt(967),
      gt = Bt(112),
      Lt = Bt(855),
      Yt = Bt(824),
      Dt = Bt(827),
      dt = Bt(31),
      xt = Bt(814),
      nt = Bt(1025),
      Ut = Bt(1021),
      Mt = Bt(41808);
    const it = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        zL: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Wt = 134;

    function ft(tt) {
      if (tt.override()) return "override";
      if (tt.heldBack()) return "webgl_holdback";
      const rt = tt.os();
      if ("ios" === rt) return "ios";
      if ("windows" === rt) {
        const rt = tt.chromiumMajor();
        if (null !== rt && rt <= Wt) return "win_old_chromium"
      }
      if (!0 === tt.stored(xt.I)) return "intel_gen9";
      const Bt = tt.stored(xt.J);
      if (!0 === Bt || tt.oldIntelSeen()) return "old_intel";
      const kt = tt.stored(xt.G);
      if ("string" === typeof kt || !0 === kt) return "gpu_class_verdict";
      if (!0 === tt.stored(xt.L)) return "webgl_family";
      const St = tt.gpuClass();
      if (null === St) return "unknown";
      if (Mt.m.has(St) || "android_qualcomm" === St && tt.androidApp()) return "zL";
      if ("windows_intel_unknown" === St && !1 !== Bt) return "windows_intel_unprobed";
      if ("windows" === rt && ("other" === St || "windows_amd" === St)) {
        const rt = tt.gpuNames();
        if (null === rt) return "unknown";
        if ("other" === St && "qualcomm" === (0, gt.normaliseGpuVendor)(rt.vendor)) return "windows_qualcomm";
        const Bt = (0, Nt.l)(rt.renderer);
        if ("windows_amd" === St && void 0 !== Bt && Mt.i.has(Bt)) return "vega_igpu"
      }
      return null
    }

    function Kt(tt, rt) {
      const Bt = null === rt || void 0 === rt ? void 0 : rt.find((tt => {
        let {
          brand: rt
        } = tt;
        return "Chromium" === rt
      }));
      if (void 0 !== Bt) {
        const tt = Number.parseInt(Bt.version, 10);
        return Number.isFinite(tt) ? tt : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(tt)) return null;
      const kt = /\bChrome\/(\d+)/.exec(tt);
      return null === kt ? null : Number.parseInt(kt[1], 10)
    }

    function Zt() {
      var tt;
      const rt = (0, Yt.s)();
      return "windows" === (0, gt.getOperatingSystem)() ? null === rt ? null : (0, Nt.p)(rt) : (0, Nt.m)(null !== (tt = null === rt || void 0 === rt ? void 0 : rt.vendor) && void 0 !== tt ? tt : "")
    }
    const Xt = 2592e6;

    function Qt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Mt.V)(),
          heldBack: () => nt.i,
          os: gt.getOperatingSystem,
          chromiumMajor: () => {
            var tt;
            const rt = null === (tt = navigator.userAgentData) || void 0 === tt ? void 0 : tt.brands;
            return Kt(navigator.userAgent, rt)
          },
          stored: tt => dt.i.getItem(tt),
          oldIntelSeen: Dt.u,
          gpuClass: Zt,
          androidApp: () => "mobileAndroid" === Lt.siteUsed,
          gpuNames: Yt.s
        },
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Bt = dt.i.getItem(kt.ad);
      if (null !== Bt) return function(tt, rt) {
        if ("object" !== typeof tt || null === tt) return null;
        const {
          at: Bt,
          reset: kt
        } = tt;
        if (!0 !== kt || "number" !== typeof Bt || !Number.isFinite(Bt) || rt - Bt >= Xt) return null;
        return `after:${(0,Ut.j)(rt-Bt)}`
      }(Bt, rt);
      const St = !1 === dt.i.getItem(kt.Vc) && "nostamp" === (0, Ut.n)(!1, rt);
      if (St) {
        let rt;
        try {
          rt = ft(tt)
        } catch {
          rt = "unread"
        }
        if ("unknown" === rt) return rt;
        if (null !== rt) return it[rt];
        dt.i.removeItem(kt.Vc), (0, Ut.d)()
      }
      const Nt = {
        at: rt,
        reset: St
      };
      return dt.i.setItem(kt.ad, Nt), St ? "reset" : null
    }
    const wt = 2e4;
    let ht = !1;

    function Ot() {
      ht || (ht = !0, setTimeout((() => {
        try {
          const tt = Qt();
          null !== tt && (0, St.g)({
            id: "device.webgpu_off_reset",
            value: tt
          })
        } catch (tt) {
          console.error("The WebGPU setting's off reset failed", tt)
        }
      }), wt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);