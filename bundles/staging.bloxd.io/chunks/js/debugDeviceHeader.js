export const id = 38;
export const ids = [38];
export const modules = {
  10224: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      clientHintsRead: () => yI,
      debugDeviceLines: () => HI
    });
    var AI = eI(2383),
      XI = eI(121),
      aI = eI(813),
      KI = eI(784),
      SI = eI(10230),
      fI = eI(1042),
      GI = eI(10234);
    let uI = "pending";
    const yI = (0, SI.c)().then((II => {
      uI = II
    }));

    function TI() {
      const II = (0, KI.A)(),
        LI = null !== II && void 0 !== II ? II : (0, KI.o)(),
        eI = (0, KI.m)();
      return [LI ? `webgl ${LI.vendor} / ${LI.renderer} (${II?"the renderer's context":"a probe"})` : "webgl ?", eI ? `webgpu adapter ${eI.vendor||"?"}/${eI.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function HI() {
      var II, LI, eI, KI, SI, yI;
      const HI = (0, XI.getUserAgentDetails)(),
        vI = (0, XI.getOperatingSystem)(),
        cI = (0, GI.e)({
          os: vI,
          userAgent: navigator.userAgent,
          agent: HI,
          appIosVersion: fI.n,
          hintsPlatformVersion: "string" === typeof uI ? void 0 : uI.platformVersion
        }),
        JI = (0, AI.q)(navigator.platform, navigator.maxTouchPoints, aI.siteUsed, (0, XI.getWebGpuSupported)());
      return [`os ${vI} ${cI}; user agent's ${null!==(II=HI.os.name)&&void 0!==II?II:"?"} ${null!==(LI=HI.os.version)&&void 0!==LI?LI:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,XI.getPlatformType)()}`, `browser ${null!==(eI=HI.browser.name)&&void 0!==eI?eI:"?"} ${null!==(KI=HI.browser.version)&&void 0!==KI?KI:"?"}, engine ${null!==(SI=HI.engine.name)&&void 0!==SI?SI:"?"} ${null!==(yI=HI.engine.version)&&void 0!==yI?yI:"?"}`, `client hints ${"string"===typeof uI?uI:(0,GI.c)(uI)}`, `gpu ${TI()}`, `client ${AI.p.client} (${AI.p.reason})`, `surface site ${aI.siteUsed}, subsite ${aI.subsiteUsed}${aI.isIframed?", iframed":""}, device surface ${null!==JI&&void 0!==JI?JI:"none"}`]
    }
  },
  10234: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      c: () => yI,
      e: () => SI,
      i: () => KI,
      l: () => fI
    });
    var AI = eI(1029);
    const XI = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      aI = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function KI(II) {
      if ("ios" === II.os) return function(II) {
        if (null !== II.appIosVersion) return {
          version: II.appIosVersion,
          source: "ios_app"
        };
        const LI = (0, AI.g)(II.userAgent);
        if (null !== LI) return {
          version: LI,
          source: "in_app_browser"
        };
        const {
          browser: eI,
          os: XI
        } = II.agent;
        if ("Safari" === eI.name && eI.version) return {
          version: eI.version,
          source: "safari"
        };
        const aI = XI.version;
        if ("iOS" !== XI.name || !aI) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [KI, SI = 0] = aI.split(".").map(Number);
        return KI < 18 || 18 === KI && SI < 6 ? {
          version: aI,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${aI}, frozen from iOS 26`
        }
      }(II);
      const LI = II.hintsPlatformVersion;
      if (LI) return {
        version: LI,
        source: "client_hints"
      };
      const eI = II.agent.os.version;
      return eI ? {
        version: eI,
        source: XI.has(eI) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function SI(II) {
      const LI = KI(II);
      if ("none" === LI.source) return LI.why ? `? (${LI.why})` : "?";
      const eI = "client_hints" === LI.source && "windows" === II.os ? `${fI(LI.version)}, ` : "";
      return `${LI.version} (${eI}${aI[LI.source]})`
    }

    function fI(II) {
      const LI = parseInt(II, 10);
      return LI >= 13 ? "Windows 11" : LI >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function GI(II) {
      var LI;
      return (null !== (LI = II.fullVersionList) && void 0 !== LI ? LI : []).filter((II => {
        let {
          brand: LI
        } = II;
        return !/not.a.brand/i.test(LI)
      }))
    }

    function uI(II) {
      var LI;
      const eI = GI(II),
        AI = null !== (LI = eI.find((II => {
          let {
            brand: LI
          } = II;
          return "Chromium" !== LI
        }))) && void 0 !== LI ? LI : eI[0];
      return null !== AI && void 0 !== AI ? AI : null
    }

    function yI(II) {
      const LI = GI(II).map((II => {
        let {
          brand: LI,
          version: eI
        } = II;
        return `${LI} ${eI}`
      }));
      return `${II.platform} ${II.platformVersion||"?"}, ${LI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
    }
  },
  10230: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    let AI = null;

    function XI() {
      return AI ??= (async () => {
        try {
          const II = navigator.userAgentData;
          return void 0 === II ? "none (the browser has none)" : await II.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (II) {
          return `failed (${String(II)})`
        }
      })(), AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);