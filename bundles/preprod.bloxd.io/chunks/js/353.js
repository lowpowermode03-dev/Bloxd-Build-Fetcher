export const id = 353;
export const ids = [353];
export const modules = {
  45787: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      RESET_AFTER_PICK_MS: () => cZ,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => uZ,
      chromiumMajorOf: () => hZ,
      pageGpuClass: () => oZ,
      resetStaleWebGpuOff: () => JZ,
      scheduleWebGpuOffReset: () => AZ,
      webGpuOffResetSkip: () => zZ
    });
    var aZ = QZ(481),
      sZ = QZ(2232),
      GZ = QZ(957),
      pZ = QZ(116),
      yZ = QZ(826),
      rZ = QZ(796),
      NZ = QZ(801),
      gZ = QZ(34),
      IZ = QZ(781),
      CZ = QZ(1053),
      KZ = QZ(1045),
      vZ = QZ(42254);
    const uZ = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        vN: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      qZ = 134;

    function zZ(ZZ) {
      if (ZZ.override()) return "override";
      if (ZZ.heldBack()) return "webgl_holdback";
      const fZ = ZZ.os();
      if ("ios" === fZ) return "ios";
      if ("windows" === fZ) {
        const fZ = ZZ.chromiumMajor();
        if (null !== fZ && fZ <= qZ) return "win_old_chromium"
      }
      if (!0 === ZZ.stored(IZ.K)) return "intel_gen9";
      const QZ = ZZ.stored(IZ.N);
      if (!0 === QZ || ZZ.oldIntelSeen()) return "old_intel";
      const aZ = ZZ.stored(IZ.I);
      if ("string" === typeof aZ || !0 === aZ) return "gpu_class_verdict";
      if (!0 === ZZ.stored(IZ.Q)) return "webgl_family";
      const sZ = ZZ.gpuClass();
      if (null === sZ) return "unknown";
      if (vZ.h.has(sZ) || "android_qualcomm" === sZ && ZZ.androidApp()) return "vN";
      if ("windows_intel_unknown" === sZ && !1 !== QZ) return "windows_intel_unprobed";
      if ("windows" === fZ && ("other" === sZ || "windows_amd" === sZ)) {
        const fZ = ZZ.gpuNames();
        if (null === fZ) return "unknown";
        if ("other" === sZ && "qualcomm" === (0, pZ.normaliseGpuVendor)(fZ.vendor)) return "windows_qualcomm";
        const QZ = (0, GZ.j)(fZ.renderer);
        if ("windows_amd" === sZ && void 0 !== QZ && vZ.f.has(QZ)) return "vega_igpu"
      }
      return null
    }

    function hZ(ZZ, fZ) {
      const QZ = null === fZ || void 0 === fZ ? void 0 : fZ.find((ZZ => {
        let {
          brand: fZ
        } = ZZ;
        return "Chromium" === fZ
      }));
      if (void 0 !== QZ) {
        const ZZ = Number.parseInt(QZ.version, 10);
        return Number.isFinite(ZZ) ? ZZ : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(ZZ)) return null;
      const aZ = /\bChrome\/(\d+)/.exec(ZZ);
      return null === aZ ? null : Number.parseInt(aZ[1], 10)
    }

    function oZ() {
      var ZZ;
      const fZ = (0, rZ.n)();
      return "windows" === (0, pZ.getOperatingSystem)() ? null === fZ ? null : (0, GZ.m)(fZ) : (0, GZ.k)(null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.vendor) && void 0 !== ZZ ? ZZ : "")
    }
    const nZ = 2592e6;

    function JZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, vZ.X)(),
          heldBack: () => CZ.g,
          os: pZ.getOperatingSystem,
          chromiumMajor: () => {
            var ZZ;
            const fZ = null === (ZZ = navigator.userAgentData) || void 0 === ZZ ? void 0 : ZZ.brands;
            return hZ(navigator.userAgent, fZ)
          },
          stored: ZZ => gZ.j.getItem(ZZ),
          oldIntelSeen: NZ.n,
          gpuClass: oZ,
          androidApp: () => "mobileAndroid" === yZ.siteUsed,
          gpuNames: rZ.n
        },
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const QZ = gZ.j.getItem(aZ.Pc);
      if (null !== QZ) return function(ZZ, fZ) {
        if ("object" !== typeof ZZ || null === ZZ) return null;
        const {
          at: QZ,
          reset: aZ
        } = ZZ;
        if (!0 !== aZ || "number" !== typeof QZ || !Number.isFinite(QZ) || fZ - QZ >= nZ) return null;
        return `after:${(0,KZ.i)(fZ-QZ)}`
      }(QZ, fZ);
      const sZ = !1 === gZ.j.getItem(aZ.Kc) && "nostamp" === (0, KZ.l)(!1, fZ);
      if (sZ) {
        let fZ;
        try {
          fZ = zZ(ZZ)
        } catch {
          fZ = "unread"
        }
        if ("unknown" === fZ) return fZ;
        if (null !== fZ) return uZ[fZ];
        gZ.j.removeItem(aZ.Kc), (0, KZ.c)()
      }
      const GZ = {
        at: fZ,
        reset: sZ
      };
      return gZ.j.setItem(aZ.Pc, GZ), sZ ? "reset" : null
    }
    const cZ = 2e4;
    let bZ = !1;

    function AZ() {
      bZ || (bZ = !0, setTimeout((() => {
        try {
          const ZZ = JZ();
          null !== ZZ && (0, sZ.g)({
            id: "device.webgpu_off_reset",
            value: ZZ
          })
        } catch (ZZ) {
          console.error("The WebGPU setting's off reset failed", ZZ)
        }
      }), cZ))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);