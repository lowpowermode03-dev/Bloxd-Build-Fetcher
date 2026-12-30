export const id = 38;
export const ids = [38];
export const modules = {
  14247: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      clientHintsRead: () => hm,
      debugDeviceLines: () => am
    });
    var dm = Um(2544),
      xm = Um(92),
      Am = Um(843),
      Dm = Um(812),
      Bm = Um(14249),
      Pm = Um(1052),
      Lm = Um(14252);
    let Fm = "pending";
    const hm = (0, Bm.b)().then((mm => {
      Fm = mm
    }));

    function bm() {
      const mm = (0, Dm.B)(),
        Hm = null !== mm && void 0 !== mm ? mm : (0, Dm.o)(),
        Um = (0, Dm.k)();
      return [Hm ? `webgl ${Hm.vendor} / ${Hm.renderer} (${mm?"the renderer's context":"a probe"})` : "webgl ?", Um ? `webgpu adapter ${Um.vendor||"?"}/${Um.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function am() {
      var mm, Hm, Um, Dm, Bm, hm;
      const am = (0, xm.getUserAgentDetails)(),
        km = (0, xm.getOperatingSystem)(),
        Rm = (0, Lm.g)({
          os: km,
          userAgent: navigator.userAgent,
          agent: am,
          appIosVersion: Pm.k,
          hintsPlatformVersion: "string" === typeof Fm ? void 0 : Fm.platformVersion
        }),
        lm = (0, dm.s)(navigator.platform, navigator.maxTouchPoints, Am.siteUsed, (0, xm.getWebGpuSupported)());
      return [`os ${km} ${Rm}; user agent's ${null!==(mm=am.os.name)&&void 0!==mm?mm:"?"} ${null!==(Hm=am.os.version)&&void 0!==Hm?Hm:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,xm.getPlatformType)()}`, `browser ${null!==(Um=am.browser.name)&&void 0!==Um?Um:"?"} ${null!==(Dm=am.browser.version)&&void 0!==Dm?Dm:"?"}, engine ${null!==(Bm=am.engine.name)&&void 0!==Bm?Bm:"?"} ${null!==(hm=am.engine.version)&&void 0!==hm?hm:"?"}`, `client hints ${"string"===typeof Fm?Fm:(0,Lm.e)(Fm)}`, `gpu ${bm()}`, `client ${dm.p.client} (${dm.p.reason})`, `surface site ${Am.siteUsed}, subsite ${Am.subsiteUsed}${Am.isIframed?", iframed":""}, device surface ${null!==lm&&void 0!==lm?lm:"none"}`]
    }
  },
  14252: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      e: () => hm,
      g: () => Bm,
      i: () => Dm,
      l: () => Pm
    });
    var dm = Um(1042);
    const xm = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Am = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Dm(mm) {
      if ("ios" === mm.os) return function(mm) {
        if (null !== mm.appIosVersion) return {
          version: mm.appIosVersion,
          source: "ios_app"
        };
        const Hm = (0, dm.g)(mm.userAgent);
        if (null !== Hm) return {
          version: Hm,
          source: "in_app_browser"
        };
        const {
          browser: Um,
          os: xm
        } = mm.agent;
        if ("Safari" === Um.name && Um.version) return {
          version: Um.version,
          source: "safari"
        };
        const Am = xm.version;
        if ("iOS" !== xm.name || !Am) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Dm, Bm = 0] = Am.split(".").map(Number);
        return Dm < 18 || 18 === Dm && Bm < 6 ? {
          version: Am,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Am}, frozen from iOS 26`
        }
      }(mm);
      const Hm = mm.hintsPlatformVersion;
      if (Hm) return {
        version: Hm,
        source: "client_hints"
      };
      const Um = mm.agent.os.version;
      return Um ? {
        version: Um,
        source: xm.has(Um) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Bm(mm) {
      const Hm = Dm(mm);
      if ("none" === Hm.source) return Hm.why ? `? (${Hm.why})` : "?";
      const Um = "client_hints" === Hm.source && "windows" === mm.os ? `${Pm(Hm.version)}, ` : "";
      return `${Hm.version} (${Um}${Am[Hm.source]})`
    }

    function Pm(mm) {
      const Hm = parseInt(mm, 10);
      return Hm >= 13 ? "Windows 11" : Hm >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Lm(mm) {
      var Hm;
      return (null !== (Hm = mm.fullVersionList) && void 0 !== Hm ? Hm : []).filter((mm => {
        let {
          brand: Hm
        } = mm;
        return !/not.a.brand/i.test(Hm)
      }))
    }

    function Fm(mm) {
      var Hm;
      const Um = Lm(mm),
        dm = null !== (Hm = Um.find((mm => {
          let {
            brand: Hm
          } = mm;
          return "Chromium" !== Hm
        }))) && void 0 !== Hm ? Hm : Um[0];
      return null !== dm && void 0 !== dm ? dm : null
    }

    function hm(mm) {
      const Hm = Lm(mm).map((mm => {
        let {
          brand: Hm,
          version: Um
        } = mm;
        return `${Hm} ${Um}`
      }));
      return `${mm.platform} ${mm.platformVersion||"?"}, ${Hm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
    }
  },
  14249: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    let dm = null;

    function xm() {
      return dm ??= (async () => {
        try {
          const mm = navigator.userAgentData;
          return void 0 === mm ? "none (the browser has none)" : await mm.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (mm) {
          return `failed (${String(mm)})`
        }
      })(), dm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);