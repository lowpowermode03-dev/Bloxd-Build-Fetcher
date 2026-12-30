export const id = 38;
export const ids = [38];
export const modules = {
  14281: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      clientHintsRead: () => uD,
      debugDeviceLines: () => SD
    });
    var cD = aD(2606),
      mD = aD(104),
      kD = aD(806),
      TD = aD(771),
      vD = aD(14287),
      nD = aD(1062),
      sD = aD(14290);
    let ID = "pending";
    const uD = (0, vD.e)().then((DD => {
      ID = DD
    }));

    function yD() {
      const DD = (0, TD.q)(),
        ED = null !== DD && void 0 !== DD ? DD : (0, TD.h)(),
        aD = (0, TD.f)();
      return [ED ? `webgl ${ED.vendor} / ${ED.renderer} (${DD?"the renderer's context":"a probe"})` : "webgl ?", aD ? `webgpu adapter ${aD.vendor||"?"}/${aD.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function SD() {
      var DD, ED, aD, TD, vD, uD;
      const SD = (0, mD.getUserAgentDetails)(),
        CD = (0, mD.getOperatingSystem)(),
        FD = (0, sD.e)({
          os: CD,
          userAgent: navigator.userAgent,
          agent: SD,
          appIosVersion: nD.o,
          hintsPlatformVersion: "string" === typeof ID ? void 0 : ID.platformVersion
        }),
        jD = (0, cD.q)(navigator.platform, navigator.maxTouchPoints, kD.siteUsed, (0, mD.getWebGpuSupported)());
      return [`os ${CD} ${FD}; user agent's ${null!==(DD=SD.os.name)&&void 0!==DD?DD:"?"} ${null!==(ED=SD.os.version)&&void 0!==ED?ED:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,mD.getPlatformType)()}`, `browser ${null!==(aD=SD.browser.name)&&void 0!==aD?aD:"?"} ${null!==(TD=SD.browser.version)&&void 0!==TD?TD:"?"}, engine ${null!==(vD=SD.engine.name)&&void 0!==vD?vD:"?"} ${null!==(uD=SD.engine.version)&&void 0!==uD?uD:"?"}`, `client hints ${"string"===typeof ID?ID:(0,sD.d)(ID)}`, `gpu ${yD()}`, `client ${cD.o.client} (${cD.o.reason})`, `surface site ${kD.siteUsed}, subsite ${kD.subsiteUsed}${kD.isIframed?", iframed":""}, device surface ${null!==jD&&void 0!==jD?jD:"none"}`]
    }
  },
  14290: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      d: () => uD,
      e: () => vD,
      f: () => TD,
      h: () => nD
    });
    var cD = aD(1053);
    const mD = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      kD = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function TD(DD) {
      if ("ios" === DD.os) return function(DD) {
        if (null !== DD.appIosVersion) return {
          version: DD.appIosVersion,
          source: "ios_app"
        };
        const ED = (0, cD.e)(DD.userAgent);
        if (null !== ED) return {
          version: ED,
          source: "in_app_browser"
        };
        const {
          browser: aD,
          os: mD
        } = DD.agent;
        if ("Safari" === aD.name && aD.version) return {
          version: aD.version,
          source: "safari"
        };
        const kD = mD.version;
        if ("iOS" !== mD.name || !kD) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [TD, vD = 0] = kD.split(".").map(Number);
        return TD < 18 || 18 === TD && vD < 6 ? {
          version: kD,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${kD}, frozen from iOS 26`
        }
      }(DD);
      const ED = DD.hintsPlatformVersion;
      if (ED) return {
        version: ED,
        source: "client_hints"
      };
      const aD = DD.agent.os.version;
      return aD ? {
        version: aD,
        source: mD.has(aD) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function vD(DD) {
      const ED = TD(DD);
      if ("none" === ED.source) return ED.why ? `? (${ED.why})` : "?";
      const aD = "client_hints" === ED.source && "windows" === DD.os ? `${nD(ED.version)}, ` : "";
      return `${ED.version} (${aD}${kD[ED.source]})`
    }

    function nD(DD) {
      const ED = parseInt(DD, 10);
      return ED >= 13 ? "Windows 11" : ED >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function sD(DD) {
      var ED;
      return (null !== (ED = DD.fullVersionList) && void 0 !== ED ? ED : []).filter((DD => {
        let {
          brand: ED
        } = DD;
        return !/not.a.brand/i.test(ED)
      }))
    }

    function ID(DD) {
      var ED;
      const aD = sD(DD),
        cD = null !== (ED = aD.find((DD => {
          let {
            brand: ED
          } = DD;
          return "Chromium" !== ED
        }))) && void 0 !== ED ? ED : aD[0];
      return null !== cD && void 0 !== cD ? cD : null
    }

    function uD(DD) {
      const ED = sD(DD).map((DD => {
        let {
          brand: ED,
          version: aD
        } = DD;
        return `${ED} ${aD}`
      }));
      return `${DD.platform} ${DD.platformVersion||"?"}, ${ED.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
    }
  },
  14287: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    let cD = null;

    function mD() {
      return cD ??= (async () => {
        try {
          const DD = navigator.userAgentData;
          return void 0 === DD ? "none (the browser has none)" : await DD.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (DD) {
          return `failed (${String(DD)})`
        }
      })(), cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);