export const id = 38;
export const ids = [38];
export const modules = {
  10209: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      clientHintsRead: () => IE,
      debugDeviceLines: () => LE
    });
    var uE = XE(2501),
      OE = XE(129),
      pE = XE(848),
      lE = XE(817),
      UE = XE(10217),
      DE = XE(1101),
      qE = XE(10222);
    let CE = "pending";
    const IE = (0, UE.b)().then((EE => {
      CE = EE
    }));

    function cE() {
      const EE = (0, lE.q)(),
        mE = null !== EE && void 0 !== EE ? EE : (0, lE.j)(),
        XE = (0, lE.g)();
      return [mE ? `webgl ${mE.vendor} / ${mE.renderer} (${EE?"the renderer's context":"a probe"})` : "webgl ?", XE ? `webgpu adapter ${XE.vendor||"?"}/${XE.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function LE() {
      var EE, mE, XE, lE, UE, IE;
      const LE = (0, OE.getUserAgentDetails)(),
        ME = (0, OE.getOperatingSystem)(),
        eE = (0, qE.i)({
          os: ME,
          userAgent: navigator.userAgent,
          agent: LE,
          appIosVersion: DE.i,
          hintsPlatformVersion: "string" === typeof CE ? void 0 : CE.platformVersion
        }),
        AE = (0, uE.n)(navigator.platform, navigator.maxTouchPoints, pE.siteUsed, (0, OE.getWebGpuSupported)());
      return [`os ${ME} ${eE}; user agent's ${null!==(EE=LE.os.name)&&void 0!==EE?EE:"?"} ${null!==(mE=LE.os.version)&&void 0!==mE?mE:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,OE.getPlatformType)()}`, `browser ${null!==(XE=LE.browser.name)&&void 0!==XE?XE:"?"} ${null!==(lE=LE.browser.version)&&void 0!==lE?lE:"?"}, engine ${null!==(UE=LE.engine.name)&&void 0!==UE?UE:"?"} ${null!==(IE=LE.engine.version)&&void 0!==IE?IE:"?"}`, `client hints ${"string"===typeof CE?CE:(0,qE.e)(CE)}`, `gpu ${cE()}`, `client ${uE.m.client} (${uE.m.reason})`, `surface site ${pE.siteUsed}, subsite ${pE.subsiteUsed}${pE.isIframed?", iframed":""}, device surface ${null!==AE&&void 0!==AE?AE:"none"}`]
    }
  },
  10222: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      e: () => IE,
      i: () => UE,
      j: () => lE,
      k: () => DE
    });
    var uE = XE(1091);
    const OE = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      pE = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function lE(EE) {
      if ("ios" === EE.os) return function(EE) {
        if (null !== EE.appIosVersion) return {
          version: EE.appIosVersion,
          source: "ios_app"
        };
        const mE = (0, uE.d)(EE.userAgent);
        if (null !== mE) return {
          version: mE,
          source: "in_app_browser"
        };
        const {
          browser: XE,
          os: OE
        } = EE.agent;
        if ("Safari" === XE.name && XE.version) return {
          version: XE.version,
          source: "safari"
        };
        const pE = OE.version;
        if ("iOS" !== OE.name || !pE) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [lE, UE = 0] = pE.split(".").map(Number);
        return lE < 18 || 18 === lE && UE < 6 ? {
          version: pE,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${pE}, frozen from iOS 26`
        }
      }(EE);
      const mE = EE.hintsPlatformVersion;
      if (mE) return {
        version: mE,
        source: "client_hints"
      };
      const XE = EE.agent.os.version;
      return XE ? {
        version: XE,
        source: OE.has(XE) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function UE(EE) {
      const mE = lE(EE);
      if ("none" === mE.source) return mE.why ? `? (${mE.why})` : "?";
      const XE = "client_hints" === mE.source && "windows" === EE.os ? `${DE(mE.version)}, ` : "";
      return `${mE.version} (${XE}${pE[mE.source]})`
    }

    function DE(EE) {
      const mE = parseInt(EE, 10);
      return mE >= 13 ? "Windows 11" : mE >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function qE(EE) {
      var mE;
      return (null !== (mE = EE.fullVersionList) && void 0 !== mE ? mE : []).filter((EE => {
        let {
          brand: mE
        } = EE;
        return !/not.a.brand/i.test(mE)
      }))
    }

    function CE(EE) {
      var mE;
      const XE = qE(EE),
        uE = null !== (mE = XE.find((EE => {
          let {
            brand: mE
          } = EE;
          return "Chromium" !== mE
        }))) && void 0 !== mE ? mE : XE[0];
      return null !== uE && void 0 !== uE ? uE : null
    }

    function IE(EE) {
      const mE = qE(EE).map((EE => {
        let {
          brand: mE,
          version: XE
        } = EE;
        return `${mE} ${XE}`
      }));
      return `${EE.platform} ${EE.platformVersion||"?"}, ${mE.join(", ")||"?"}, ${EE.architecture||"?"} ${EE.bitness||"?"}-bit, model ${EE.model||"?"}, mobile ${EE.mobile}`
    }
  },
  10217: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    let uE = null;

    function OE() {
      return uE ??= (async () => {
        try {
          const EE = navigator.userAgentData;
          return void 0 === EE ? "none (the browser has none)" : await EE.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (EE) {
          return `failed (${String(EE)})`
        }
      })(), uE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);