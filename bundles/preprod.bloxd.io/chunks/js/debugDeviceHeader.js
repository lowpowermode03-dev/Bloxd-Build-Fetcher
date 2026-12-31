export const id = 38;
export const ids = [38];
export const modules = {
  14410: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      clientHintsRead: () => vU,
      debugDeviceLines: () => nU
    });
    var EU = aU(2597),
      cU = aU(106),
      XU = aU(871),
      dU = aU(840),
      HU = aU(14415),
      sU = aU(1120),
      hU = aU(14422);
    let DU = "pending";
    const vU = (0, HU.e)().then((UU => {
      DU = UU
    }));

    function AU() {
      const UU = (0, dU.u)(),
        pU = null !== UU && void 0 !== UU ? UU : (0, dU.l)(),
        aU = (0, dU.j)();
      return [pU ? `webgl ${pU.vendor} / ${pU.renderer} (${UU?"the renderer's context":"a probe"})` : "webgl ?", aU ? `webgpu adapter ${aU.vendor||"?"}/${aU.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function nU() {
      var UU, pU, aU, dU, HU, vU;
      const nU = (0, cU.getUserAgentDetails)(),
        MU = (0, cU.getOperatingSystem)(),
        KU = (0, hU.i)({
          os: MU,
          userAgent: navigator.userAgent,
          agent: nU,
          appIosVersion: sU.m,
          hintsPlatformVersion: "string" === typeof DU ? void 0 : DU.platformVersion
        }),
        VU = (0, EU.o)(navigator.platform, navigator.maxTouchPoints, XU.siteUsed, (0, cU.getWebGpuSupported)());
      return [`os ${MU} ${KU}; user agent's ${null!==(UU=nU.os.name)&&void 0!==UU?UU:"?"} ${null!==(pU=nU.os.version)&&void 0!==pU?pU:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,cU.getPlatformType)()}`, `browser ${null!==(aU=nU.browser.name)&&void 0!==aU?aU:"?"} ${null!==(dU=nU.browser.version)&&void 0!==dU?dU:"?"}, engine ${null!==(HU=nU.engine.name)&&void 0!==HU?HU:"?"} ${null!==(vU=nU.engine.version)&&void 0!==vU?vU:"?"}`, `client hints ${"string"===typeof DU?DU:(0,hU.f)(DU)}`, `gpu ${AU()}`, `client ${EU.n.client} (${EU.n.reason})`, `surface site ${XU.siteUsed}, subsite ${XU.subsiteUsed}${XU.isIframed?", iframed":""}, device surface ${null!==VU&&void 0!==VU?VU:"none"}`]
    }
  },
  14422: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      f: () => AU,
      i: () => HU,
      k: () => dU,
      l: () => hU
    });
    var EU = aU(1104);
    const cU = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      XU = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function dU(UU) {
      if ("ios" === UU.os) return sU(UU);
      const pU = UU.hintsPlatformVersion;
      if (pU) return {
        version: pU,
        source: "client_hints"
      };
      const aU = UU.agent.os.version;
      return aU ? {
        version: aU,
        source: cU.has(aU) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function HU(UU) {
      const pU = dU(UU);
      if ("none" === pU.source) return pU.why ? `? (${pU.why})` : "?";
      const aU = "client_hints" === pU.source && "windows" === UU.os ? `${hU(pU.version)}, ` : "";
      return `${pU.version} (${aU}${XU[pU.source]})`
    }

    function sU(UU) {
      if (null !== UU.appIosVersion) return {
        version: UU.appIosVersion,
        source: "ios_app"
      };
      const pU = (0, EU.g)(UU.userAgent);
      if (null !== pU) return {
        version: pU,
        source: "in_app_browser"
      };
      const {
        browser: aU,
        os: cU
      } = UU.agent;
      if ("Safari" === aU.name && aU.version) return {
        version: aU.version,
        source: "safari"
      };
      const XU = cU.version;
      if ("iOS" !== cU.name || !XU) return {
        source: "none",
        why: "a desktop user agent"
      };
      const [dU, HU = 0] = XU.split(".").map(Number);
      return dU < 18 || 18 === dU && HU < 6 ? {
        version: XU,
        source: "user_agent"
      } : {
        source: "none",
        why: `the user agent says ${XU}, frozen from iOS 26`
      }
    }

    function hU(UU) {
      const pU = parseInt(UU, 10);
      return pU >= 13 ? "Windows 11" : pU >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function DU(UU) {
      var pU;
      return (null !== (pU = UU.fullVersionList) && void 0 !== pU ? pU : []).filter((UU => {
        let {
          brand: pU
        } = UU;
        return !/not.a.brand/i.test(pU)
      }))
    }

    function vU(UU) {
      var pU;
      const aU = DU(UU),
        EU = null !== (pU = aU.find((UU => {
          let {
            brand: pU
          } = UU;
          return "Chromium" !== pU
        }))) && void 0 !== pU ? pU : aU[0];
      return null !== EU && void 0 !== EU ? EU : null
    }

    function AU(UU) {
      const pU = DU(UU).map((UU => {
        let {
          brand: pU,
          version: aU
        } = UU;
        return `${pU} ${aU}`
      }));
      return `${UU.platform} ${UU.platformVersion||"?"}, ${pU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
    }
  },
  14415: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    let EU = null;

    function cU() {
      return EU ??= (async () => {
        try {
          const UU = navigator.userAgentData;
          return void 0 === UU ? "none (the browser has none)" : await UU.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (UU) {
          return `failed (${String(UU)})`
        }
      })(), EU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);