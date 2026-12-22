export const id = 38;
export const ids = [38];
export const modules = {
  10413: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      clientHintsRead: () => rF,
      debugDeviceLines: () => CF
    });
    var EF = yF(2484),
      VF = yF(104),
      UF = yF(784),
      ZF = yF(747),
      pF = yF(10415),
      uF = yF(1003),
      HF = yF(10424);
    let NF = "pending";
    const rF = (0, pF.d)().then((FF => {
      NF = FF
    }));

    function AF() {
      const FF = (0, ZF.t)(),
        LF = null !== FF && void 0 !== FF ? FF : (0, ZF.h)(),
        yF = (0, ZF.g)();
      return [LF ? `webgl ${LF.vendor} / ${LF.renderer} (${FF?"the renderer's context":"a probe"})` : "webgl ?", yF ? `webgpu adapter ${yF.vendor||"?"}/${yF.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function CF() {
      var FF, LF, yF, ZF, pF, rF;
      const CF = (0, VF.getUserAgentDetails)(),
        JF = (0, VF.getOperatingSystem)(),
        GF = (0, HF.h)({
          os: JF,
          userAgent: navigator.userAgent,
          agent: CF,
          appIosVersion: uF.m,
          hintsPlatformVersion: "string" === typeof NF ? void 0 : NF.platformVersion
        }),
        eF = (0, EF.q)(navigator.platform, navigator.maxTouchPoints, UF.siteUsed, (0, VF.getWebGpuSupported)());
      return [`os ${JF} ${GF}; user agent's ${null!==(FF=CF.os.name)&&void 0!==FF?FF:"?"} ${null!==(LF=CF.os.version)&&void 0!==LF?LF:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,VF.getPlatformType)()}`, `browser ${null!==(yF=CF.browser.name)&&void 0!==yF?yF:"?"} ${null!==(ZF=CF.browser.version)&&void 0!==ZF?ZF:"?"}, engine ${null!==(pF=CF.engine.name)&&void 0!==pF?pF:"?"} ${null!==(rF=CF.engine.version)&&void 0!==rF?rF:"?"}`, `client hints ${"string"===typeof NF?NF:(0,HF.g)(NF)}`, `gpu ${AF()}`, `client ${EF.p.client} (${EF.p.reason})`, `surface site ${UF.siteUsed}, subsite ${UF.subsiteUsed}${UF.isIframed?", iframed":""}, device surface ${null!==eF&&void 0!==eF?eF:"none"}`]
    }
  },
  10424: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      g: () => rF,
      h: () => pF,
      l: () => ZF,
      n: () => uF
    });
    var EF = yF(994);
    const VF = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      UF = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function ZF(FF) {
      if ("ios" === FF.os) return function(FF) {
        if (null !== FF.appIosVersion) return {
          version: FF.appIosVersion,
          source: "ios_app"
        };
        const LF = (0, EF.d)(FF.userAgent);
        if (null !== LF) return {
          version: LF,
          source: "in_app_browser"
        };
        const {
          browser: yF,
          os: VF
        } = FF.agent;
        if ("Safari" === yF.name && yF.version) return {
          version: yF.version,
          source: "safari"
        };
        const UF = VF.version;
        if ("iOS" !== VF.name || !UF) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [ZF, pF = 0] = UF.split(".").map(Number);
        return ZF < 18 || 18 === ZF && pF < 6 ? {
          version: UF,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${UF}, frozen from iOS 26`
        }
      }(FF);
      const LF = FF.hintsPlatformVersion;
      if (LF) return {
        version: LF,
        source: "client_hints"
      };
      const yF = FF.agent.os.version;
      return yF ? {
        version: yF,
        source: VF.has(yF) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function pF(FF) {
      const LF = ZF(FF);
      if ("none" === LF.source) return LF.why ? `? (${LF.why})` : "?";
      const yF = "client_hints" === LF.source && "windows" === FF.os ? `${uF(LF.version)}, ` : "";
      return `${LF.version} (${yF}${UF[LF.source]})`
    }

    function uF(FF) {
      const LF = parseInt(FF, 10);
      return LF >= 13 ? "Windows 11" : LF >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function HF(FF) {
      var LF;
      return (null !== (LF = FF.fullVersionList) && void 0 !== LF ? LF : []).filter((FF => {
        let {
          brand: LF
        } = FF;
        return !/not.a.brand/i.test(LF)
      }))
    }

    function NF(FF) {
      var LF;
      const yF = HF(FF),
        EF = null !== (LF = yF.find((FF => {
          let {
            brand: LF
          } = FF;
          return "Chromium" !== LF
        }))) && void 0 !== LF ? LF : yF[0];
      return null !== EF && void 0 !== EF ? EF : null
    }

    function rF(FF) {
      const LF = HF(FF).map((FF => {
        let {
          brand: LF,
          version: yF
        } = FF;
        return `${LF} ${yF}`
      }));
      return `${FF.platform} ${FF.platformVersion||"?"}, ${LF.join(", ")||"?"}, ${FF.architecture||"?"} ${FF.bitness||"?"}-bit, model ${FF.model||"?"}, mobile ${FF.mobile}`
    }
  },
  10415: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    let EF = null;

    function VF() {
      return EF ??= (async () => {
        try {
          const FF = navigator.userAgentData;
          return void 0 === FF ? "none (the browser has none)" : await FF.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (FF) {
          return `failed (${String(FF)})`
        }
      })(), EF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);