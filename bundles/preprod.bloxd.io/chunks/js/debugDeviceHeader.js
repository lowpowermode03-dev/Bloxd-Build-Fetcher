export const id = 38;
export const ids = [38];
export const modules = {
  10476: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      clientHintsRead: () => XV,
      debugDeviceLines: () => LV
    });
    var kV = FV(2517),
      iV = FV(116),
      lV = FV(862),
      fV = FV(829),
      KV = FV(10484),
      yV = FV(1098),
      IV = FV(10489);
    let dV = "pending";
    const XV = (0, KV.e)().then((VV => {
      dV = VV
    }));

    function MV() {
      const VV = (0, fV.B)(),
        GV = null !== VV && void 0 !== VV ? VV : (0, fV.q)(),
        FV = (0, fV.m)();
      return [GV ? `webgl ${GV.vendor} / ${GV.renderer} (${VV?"the renderer's context":"a probe"})` : "webgl ?", FV ? `webgpu adapter ${FV.vendor||"?"}/${FV.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function LV() {
      var VV, GV, FV, fV, KV, XV;
      const LV = (0, iV.getUserAgentDetails)(),
        jV = (0, iV.getOperatingSystem)(),
        RV = (0, IV.e)({
          os: jV,
          userAgent: navigator.userAgent,
          agent: LV,
          appIosVersion: yV.k,
          hintsPlatformVersion: "string" === typeof dV ? void 0 : dV.platformVersion
        }),
        eV = (0, kV.q)(navigator.platform, navigator.maxTouchPoints, lV.siteUsed, (0, iV.getWebGpuSupported)());
      return [`os ${jV} ${RV}; user agent's ${null!==(VV=LV.os.name)&&void 0!==VV?VV:"?"} ${null!==(GV=LV.os.version)&&void 0!==GV?GV:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,iV.getPlatformType)()}`, `browser ${null!==(FV=LV.browser.name)&&void 0!==FV?FV:"?"} ${null!==(fV=LV.browser.version)&&void 0!==fV?fV:"?"}, engine ${null!==(KV=LV.engine.name)&&void 0!==KV?KV:"?"} ${null!==(XV=LV.engine.version)&&void 0!==XV?XV:"?"}`, `client hints ${"string"===typeof dV?dV:(0,IV.c)(dV)}`, `gpu ${MV()}`, `client ${kV.p.client} (${kV.p.reason})`, `surface site ${lV.siteUsed}, subsite ${lV.subsiteUsed}${lV.isIframed?", iframed":""}, device surface ${null!==eV&&void 0!==eV?eV:"none"}`]
    }
  },
  10489: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => XV,
      e: () => KV,
      i: () => fV,
      l: () => yV
    });
    var kV = FV(1087);
    const iV = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      lV = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function fV(VV) {
      if ("ios" === VV.os) return function(VV) {
        if (null !== VV.appIosVersion) return {
          version: VV.appIosVersion,
          source: "ios_app"
        };
        const GV = (0, kV.i)(VV.userAgent);
        if (null !== GV) return {
          version: GV,
          source: "in_app_browser"
        };
        const {
          browser: FV,
          os: iV
        } = VV.agent;
        if ("Safari" === FV.name && FV.version) return {
          version: FV.version,
          source: "safari"
        };
        const lV = iV.version;
        if ("iOS" !== iV.name || !lV) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [fV, KV = 0] = lV.split(".").map(Number);
        return fV < 18 || 18 === fV && KV < 6 ? {
          version: lV,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${lV}, frozen from iOS 26`
        }
      }(VV);
      const GV = VV.hintsPlatformVersion;
      if (GV) return {
        version: GV,
        source: "client_hints"
      };
      const FV = VV.agent.os.version;
      return FV ? {
        version: FV,
        source: iV.has(FV) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function KV(VV) {
      const GV = fV(VV);
      if ("none" === GV.source) return GV.why ? `? (${GV.why})` : "?";
      const FV = "client_hints" === GV.source && "windows" === VV.os ? `${yV(GV.version)}, ` : "";
      return `${GV.version} (${FV}${lV[GV.source]})`
    }

    function yV(VV) {
      const GV = parseInt(VV, 10);
      return GV >= 13 ? "Windows 11" : GV >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function IV(VV) {
      var GV;
      return (null !== (GV = VV.fullVersionList) && void 0 !== GV ? GV : []).filter((VV => {
        let {
          brand: GV
        } = VV;
        return !/not.a.brand/i.test(GV)
      }))
    }

    function dV(VV) {
      var GV;
      const FV = IV(VV),
        kV = null !== (GV = FV.find((VV => {
          let {
            brand: GV
          } = VV;
          return "Chromium" !== GV
        }))) && void 0 !== GV ? GV : FV[0];
      return null !== kV && void 0 !== kV ? kV : null
    }

    function XV(VV) {
      const GV = IV(VV).map((VV => {
        let {
          brand: GV,
          version: FV
        } = VV;
        return `${GV} ${FV}`
      }));
      return `${VV.platform} ${VV.platformVersion||"?"}, ${GV.join(", ")||"?"}, ${VV.architecture||"?"} ${VV.bitness||"?"}-bit, model ${VV.model||"?"}, mobile ${VV.mobile}`
    }
  },
  10484: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    let kV = null;

    function iV() {
      return kV ??= (async () => {
        try {
          const VV = navigator.userAgentData;
          return void 0 === VV ? "none (the browser has none)" : await VV.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (VV) {
          return `failed (${String(VV)})`
        }
      })(), kV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);