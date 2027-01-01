export const id = 360;
export const ids = [360];
export const modules = {
  45942: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      RESET_AFTER_PICK_MS: () => VC,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => tC,
      chromiumMajorOf: () => UC,
      pageGpuClass: () => SC,
      resetStaleWebGpuOff: () => PC,
      scheduleWebGpuOffReset: () => HC,
      webGpuOffResetSkip: () => fC
    });
    var IC = zC(481),
      wC = zC(2318),
      cC = zC(1028),
      gC = zC(119),
      yC = zC(921),
      kC = zC(884),
      GC = zC(886),
      vC = zC(53),
      pC = zC(871),
      nC = zC(6839),
      MC = zC(1137),
      NC = zC(1135),
      iC = zC(42475);
    const tC = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        cp: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      JC = 134;

    function fC(CC) {
      if (CC.override()) return "override";
      if (CC.heldBack()) return "webgl_holdback";
      const FC = CC.os();
      if ("ios" === FC) return "ios";
      if ("windows" === FC) {
        const FC = CC.chromiumMajor();
        if (null !== FC && FC <= JC) return "win_old_chromium"
      }
      if (!0 === CC.stored(pC.bb)) return "intel_gen9";
      const zC = CC.stored(pC.fb);
      if (!0 === zC || CC.oldIntelSeen()) return "old_intel";
      const IC = CC.stored(pC._);
      if ("string" === typeof IC || !0 === IC) return "gpu_class_verdict";
      if (!0 === CC.stored(pC.nb)) return "webgl_family";
      const wC = CC.gpuClass();
      if (null === wC) return "unknown";
      if (iC.e.has(wC) || "android_qualcomm" === wC && CC.androidApp()) return "cp";
      if ("windows_intel_unknown" === wC && !1 !== zC) return "windows_intel_unprobed";
      if ("windows" === FC && ("other" === wC || "windows_amd" === wC)) {
        const FC = CC.gpuNames();
        if (null === FC) return "unknown";
        if ("other" === wC && "qualcomm" === (0, gC.normaliseGpuVendor)(FC.vendor)) return "windows_qualcomm";
        const zC = (0, cC.p)(FC.renderer);
        if ("windows_amd" === wC && void 0 !== zC && nC.d.has(zC)) return "vega_igpu"
      }
      return null
    }

    function UC(CC, FC) {
      const zC = null === FC || void 0 === FC ? void 0 : FC.find((CC => {
        let {
          brand: FC
        } = CC;
        return "Chromium" === FC
      }));
      if (void 0 !== zC) {
        const CC = Number.parseInt(zC.version, 10);
        return Number.isFinite(CC) ? CC : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(CC)) return null;
      const IC = /\bChrome\/(\d+)/.exec(CC);
      return null === IC ? null : Number.parseInt(IC[1], 10)
    }

    function SC() {
      var CC;
      const FC = (0, kC.l)();
      return "windows" === (0, gC.getOperatingSystem)() ? null === FC ? null : (0, cC.v)(FC) : (0, cC.r)(null !== (CC = null === FC || void 0 === FC ? void 0 : FC.vendor) && void 0 !== CC ? CC : "")
    }

    function PC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, iC.U)(),
          heldBack: () => MC.g,
          os: gC.getOperatingSystem,
          chromiumMajor: () => {
            var CC;
            const FC = null === (CC = navigator.userAgentData) || void 0 === CC ? void 0 : CC.brands;
            return UC(navigator.userAgent, FC)
          },
          stored: CC => vC.k.getItem(CC),
          oldIntelSeen: GC.r,
          gpuClass: SC,
          androidApp: () => "mobileAndroid" === yC.siteUsed,
          gpuNames: kC.l
        },
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const zC = vC.k.getItem(IC.Nc);
      if (null !== zC) return WC(zC, FC);
      const wC = !1 === vC.k.getItem(IC.Lc) && "nostamp" === (0, NC.o)(!1, FC);
      if (wC) {
        let FC;
        try {
          FC = fC(CC)
        } catch {
          FC = "unread"
        }
        if ("unknown" === FC) return FC;
        if (null !== FC) return tC[FC];
        vC.k.removeItem(IC.Lc), (0, NC.h)()
      }
      const cC = {
        at: FC,
        reset: wC
      };
      return vC.k.setItem(IC.Nc, cC), wC ? "reset" : null
    }

    function WC(CC, FC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        at: zC,
        reset: IC
      } = CC;
      return !0 !== IC || "number" !== typeof zC || !Number.isFinite(zC) || FC - zC >= NC.e ? null : `after:${(0,NC.n)(FC-zC)}`
    }
    const VC = 2e4;
    let aC = !1;

    function HC() {
      aC || (aC = !0, setTimeout((() => {
        try {
          const CC = PC();
          null !== CC && (0, wC.f)({
            id: "device.webgpu_off_reset",
            value: CC
          })
        } catch (CC) {
          console.error("The WebGPU setting's off reset failed", CC)
        }
      }), VC))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);