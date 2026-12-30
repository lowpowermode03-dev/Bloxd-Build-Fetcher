export const id = 38;
export const ids = [38];
export const modules = {
  14413: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      clientHintsRead: () => UK,
      debugDeviceLines: () => sK
    });
    var pK = iK(2578),
      aK = iK(96),
      AK = iK(775),
      XK = iK(746),
      VK = iK(14420),
      rK = iK(1036),
      QK = iK(14429);
    let WK = "pending";
    const UK = (0, VK.b)().then((KK => {
      WK = KK
    }));

    function vK() {
      const KK = (0, XK.p)(),
        wK = null !== KK && void 0 !== KK ? KK : (0, XK.j)(),
        iK = (0, XK.i)();
      return [wK ? `webgl ${wK.vendor} / ${wK.renderer} (${KK?"the renderer's context":"a probe"})` : "webgl ?", iK ? `webgpu adapter ${iK.vendor||"?"}/${iK.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function sK() {
      var KK, wK, iK, XK, VK, UK;
      const sK = (0, aK.getUserAgentDetails)(),
        jK = (0, aK.getOperatingSystem)(),
        tK = (0, QK.l)({
          os: jK,
          userAgent: navigator.userAgent,
          agent: sK,
          appIosVersion: rK.l,
          hintsPlatformVersion: "string" === typeof WK ? void 0 : WK.platformVersion
        }),
        RK = (0, pK.s)(navigator.platform, navigator.maxTouchPoints, AK.siteUsed, (0, aK.getWebGpuSupported)());
      return [`os ${jK} ${tK}; user agent's ${null!==(KK=sK.os.name)&&void 0!==KK?KK:"?"} ${null!==(wK=sK.os.version)&&void 0!==wK?wK:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aK.getPlatformType)()}`, `browser ${null!==(iK=sK.browser.name)&&void 0!==iK?iK:"?"} ${null!==(XK=sK.browser.version)&&void 0!==XK?XK:"?"}, engine ${null!==(VK=sK.engine.name)&&void 0!==VK?VK:"?"} ${null!==(UK=sK.engine.version)&&void 0!==UK?UK:"?"}`, `client hints ${"string"===typeof WK?WK:(0,QK.h)(WK)}`, `gpu ${vK()}`, `client ${pK.p.client} (${pK.p.reason})`, `surface site ${AK.siteUsed}, subsite ${AK.subsiteUsed}${AK.isIframed?", iframed":""}, device surface ${null!==RK&&void 0!==RK?RK:"none"}`]
    }
  },
  14429: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => UK,
      l: () => VK,
      n: () => XK,
      p: () => rK
    });
    var pK = iK(1026);
    const aK = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      AK = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function XK(KK) {
      if ("ios" === KK.os) return function(KK) {
        if (null !== KK.appIosVersion) return {
          version: KK.appIosVersion,
          source: "ios_app"
        };
        const wK = (0, pK.f)(KK.userAgent);
        if (null !== wK) return {
          version: wK,
          source: "in_app_browser"
        };
        const {
          browser: iK,
          os: aK
        } = KK.agent;
        if ("Safari" === iK.name && iK.version) return {
          version: iK.version,
          source: "safari"
        };
        const AK = aK.version;
        if ("iOS" !== aK.name || !AK) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [XK, VK = 0] = AK.split(".").map(Number);
        return XK < 18 || 18 === XK && VK < 6 ? {
          version: AK,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${AK}, frozen from iOS 26`
        }
      }(KK);
      const wK = KK.hintsPlatformVersion;
      if (wK) return {
        version: wK,
        source: "client_hints"
      };
      const iK = KK.agent.os.version;
      return iK ? {
        version: iK,
        source: aK.has(iK) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function VK(KK) {
      const wK = XK(KK);
      if ("none" === wK.source) return wK.why ? `? (${wK.why})` : "?";
      const iK = "client_hints" === wK.source && "windows" === KK.os ? `${rK(wK.version)}, ` : "";
      return `${wK.version} (${iK}${AK[wK.source]})`
    }

    function rK(KK) {
      const wK = parseInt(KK, 10);
      return wK >= 13 ? "Windows 11" : wK >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function QK(KK) {
      var wK;
      return (null !== (wK = KK.fullVersionList) && void 0 !== wK ? wK : []).filter((KK => {
        let {
          brand: wK
        } = KK;
        return !/not.a.brand/i.test(wK)
      }))
    }

    function WK(KK) {
      var wK;
      const iK = QK(KK),
        pK = null !== (wK = iK.find((KK => {
          let {
            brand: wK
          } = KK;
          return "Chromium" !== wK
        }))) && void 0 !== wK ? wK : iK[0];
      return null !== pK && void 0 !== pK ? pK : null
    }

    function UK(KK) {
      const wK = QK(KK).map((KK => {
        let {
          brand: wK,
          version: iK
        } = KK;
        return `${wK} ${iK}`
      }));
      return `${KK.platform} ${KK.platformVersion||"?"}, ${wK.join(", ")||"?"}, ${KK.architecture||"?"} ${KK.bitness||"?"}-bit, model ${KK.model||"?"}, mobile ${KK.mobile}`
    }
  },
  14420: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    let pK = null;

    function aK() {
      return pK ??= (async () => {
        try {
          const KK = navigator.userAgentData;
          return void 0 === KK ? "none (the browser has none)" : await KK.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (KK) {
          return `failed (${String(KK)})`
        }
      })(), pK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);