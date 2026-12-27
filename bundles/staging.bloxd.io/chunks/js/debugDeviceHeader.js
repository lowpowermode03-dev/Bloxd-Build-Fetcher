export const id = 38;
export const ids = [38];
export const modules = {
  13972: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      clientHintsRead: () => IZ,
      debugDeviceLines: () => KZ
    });
    var aZ = QZ(2464),
      sZ = QZ(116),
      GZ = QZ(826),
      pZ = QZ(796),
      yZ = QZ(13979),
      rZ = QZ(1078),
      NZ = QZ(13985);
    let gZ = "pending";
    const IZ = (0, yZ.c)().then((ZZ => {
      gZ = ZZ
    }));

    function CZ() {
      const ZZ = (0, pZ.B)(),
        fZ = null !== ZZ && void 0 !== ZZ ? ZZ : (0, pZ.n)(),
        QZ = (0, pZ.m)();
      return [fZ ? `webgl ${fZ.vendor} / ${fZ.renderer} (${ZZ?"the renderer's context":"a probe"})` : "webgl ?", QZ ? `webgpu adapter ${QZ.vendor||"?"}/${QZ.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function KZ() {
      var ZZ, fZ, QZ, pZ, yZ, IZ;
      const KZ = (0, sZ.getUserAgentDetails)(),
        vZ = (0, sZ.getOperatingSystem)(),
        uZ = (0, NZ.j)({
          os: vZ,
          userAgent: navigator.userAgent,
          agent: KZ,
          appIosVersion: rZ.l,
          hintsPlatformVersion: "string" === typeof gZ ? void 0 : gZ.platformVersion
        }),
        qZ = (0, aZ.r)(navigator.platform, navigator.maxTouchPoints, GZ.siteUsed, (0, sZ.getWebGpuSupported)());
      return [`os ${vZ} ${uZ}; user agent's ${null!==(ZZ=KZ.os.name)&&void 0!==ZZ?ZZ:"?"} ${null!==(fZ=KZ.os.version)&&void 0!==fZ?fZ:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,sZ.getPlatformType)()}`, `browser ${null!==(QZ=KZ.browser.name)&&void 0!==QZ?QZ:"?"} ${null!==(pZ=KZ.browser.version)&&void 0!==pZ?pZ:"?"}, engine ${null!==(yZ=KZ.engine.name)&&void 0!==yZ?yZ:"?"} ${null!==(IZ=KZ.engine.version)&&void 0!==IZ?IZ:"?"}`, `client hints ${"string"===typeof gZ?gZ:(0,NZ.f)(gZ)}`, `gpu ${CZ()}`, `client ${aZ.q.client} (${aZ.q.reason})`, `surface site ${GZ.siteUsed}, subsite ${GZ.subsiteUsed}${GZ.isIframed?", iframed":""}, device surface ${null!==qZ&&void 0!==qZ?qZ:"none"}`]
    }
  },
  13985: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      f: () => IZ,
      j: () => yZ,
      l: () => pZ,
      m: () => rZ
    });
    var aZ = QZ(1065);
    const sZ = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      GZ = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function pZ(ZZ) {
      if ("ios" === ZZ.os) return function(ZZ) {
        if (null !== ZZ.appIosVersion) return {
          version: ZZ.appIosVersion,
          source: "ios_app"
        };
        const fZ = (0, aZ.h)(ZZ.userAgent);
        if (null !== fZ) return {
          version: fZ,
          source: "in_app_browser"
        };
        const {
          browser: QZ,
          os: sZ
        } = ZZ.agent;
        if ("Safari" === QZ.name && QZ.version) return {
          version: QZ.version,
          source: "safari"
        };
        const GZ = sZ.version;
        if ("iOS" !== sZ.name || !GZ) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [pZ, yZ = 0] = GZ.split(".").map(Number);
        return pZ < 18 || 18 === pZ && yZ < 6 ? {
          version: GZ,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${GZ}, frozen from iOS 26`
        }
      }(ZZ);
      const fZ = ZZ.hintsPlatformVersion;
      if (fZ) return {
        version: fZ,
        source: "client_hints"
      };
      const QZ = ZZ.agent.os.version;
      return QZ ? {
        version: QZ,
        source: sZ.has(QZ) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function yZ(ZZ) {
      const fZ = pZ(ZZ);
      if ("none" === fZ.source) return fZ.why ? `? (${fZ.why})` : "?";
      const QZ = "client_hints" === fZ.source && "windows" === ZZ.os ? `${rZ(fZ.version)}, ` : "";
      return `${fZ.version} (${QZ}${GZ[fZ.source]})`
    }

    function rZ(ZZ) {
      const fZ = parseInt(ZZ, 10);
      return fZ >= 13 ? "Windows 11" : fZ >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function NZ(ZZ) {
      var fZ;
      return (null !== (fZ = ZZ.fullVersionList) && void 0 !== fZ ? fZ : []).filter((ZZ => {
        let {
          brand: fZ
        } = ZZ;
        return !/not.a.brand/i.test(fZ)
      }))
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = NZ(ZZ),
        aZ = null !== (fZ = QZ.find((ZZ => {
          let {
            brand: fZ
          } = ZZ;
          return "Chromium" !== fZ
        }))) && void 0 !== fZ ? fZ : QZ[0];
      return null !== aZ && void 0 !== aZ ? aZ : null
    }

    function IZ(ZZ) {
      const fZ = NZ(ZZ).map((ZZ => {
        let {
          brand: fZ,
          version: QZ
        } = ZZ;
        return `${fZ} ${QZ}`
      }));
      return `${ZZ.platform} ${ZZ.platformVersion||"?"}, ${fZ.join(", ")||"?"}, ${ZZ.architecture||"?"} ${ZZ.bitness||"?"}-bit, model ${ZZ.model||"?"}, mobile ${ZZ.mobile}`
    }
  },
  13979: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    let aZ = null;

    function sZ() {
      return aZ ??= (async () => {
        try {
          const ZZ = navigator.userAgentData;
          return void 0 === ZZ ? "none (the browser has none)" : await ZZ.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ZZ) {
          return `failed (${String(ZZ)})`
        }
      })(), aZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);