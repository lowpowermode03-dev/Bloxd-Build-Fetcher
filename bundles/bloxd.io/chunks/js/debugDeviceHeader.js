export const id = 38;
export const ids = [38];
export const modules = {
  14486: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      clientHintsRead: () => pC,
      debugDeviceLines: () => MC
    });
    var IC = zC(2593),
      wC = zC(119),
      cC = zC(921),
      gC = zC(884),
      yC = zC(14495),
      kC = zC(1156),
      GC = zC(14500);
    let vC = "pending";
    const pC = (0, yC.d)().then((CC => {
      vC = CC
    }));

    function nC() {
      const CC = (0, gC.x)(),
        FC = null !== CC && void 0 !== CC ? CC : (0, gC.l)(),
        zC = (0, gC.i)();
      return [FC ? `webgl ${FC.vendor} / ${FC.renderer} (${CC?"the renderer's context":"a probe"})` : "webgl ?", zC ? `webgpu adapter ${zC.vendor||"?"}/${zC.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function MC() {
      var CC, FC, zC, gC, yC, pC;
      const MC = (0, wC.getUserAgentDetails)(),
        NC = (0, wC.getOperatingSystem)(),
        iC = (0, GC.i)({
          os: NC,
          userAgent: navigator.userAgent,
          agent: MC,
          appIosVersion: kC.o,
          hintsPlatformVersion: "string" === typeof vC ? void 0 : vC.platformVersion
        }),
        tC = (0, IC.q)(navigator.platform, navigator.maxTouchPoints, cC.siteUsed, (0, wC.getWebGpuSupported)());
      return [`os ${NC} ${iC}; user agent's ${null!==(CC=MC.os.name)&&void 0!==CC?CC:"?"} ${null!==(FC=MC.os.version)&&void 0!==FC?FC:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,wC.getPlatformType)()}`, `browser ${null!==(zC=MC.browser.name)&&void 0!==zC?zC:"?"} ${null!==(gC=MC.browser.version)&&void 0!==gC?gC:"?"}, engine ${null!==(yC=MC.engine.name)&&void 0!==yC?yC:"?"} ${null!==(pC=MC.engine.version)&&void 0!==pC?pC:"?"}`, `client hints ${"string"===typeof vC?vC:(0,GC.g)(vC)}`, `gpu ${nC()}`, `client ${IC.n.client} (${IC.n.reason})`, `surface site ${cC.siteUsed}, subsite ${cC.subsiteUsed}${cC.isIframed?", iframed":""}, device surface ${null!==tC&&void 0!==tC?tC:"none"}`]
    }
  },
  14500: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => nC,
      i: () => yC,
      m: () => gC,
      q: () => GC
    });
    var IC = zC(1150);
    const wC = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      cC = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function gC(CC) {
      if ("ios" === CC.os) return kC(CC);
      const FC = CC.hintsPlatformVersion;
      if (FC) return {
        version: FC,
        source: "client_hints"
      };
      const zC = CC.agent.os.version;
      return zC ? {
        version: zC,
        source: wC.has(zC) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function yC(CC) {
      const FC = gC(CC);
      if ("none" === FC.source) return FC.why ? `? (${FC.why})` : "?";
      const zC = "client_hints" === FC.source && "windows" === CC.os ? `${GC(FC.version)}, ` : "";
      return `${FC.version} (${zC}${cC[FC.source]})`
    }

    function kC(CC) {
      if (null !== CC.appIosVersion) return {
        version: CC.appIosVersion,
        source: "ios_app"
      };
      const FC = (0, IC.h)(CC.userAgent);
      if (null !== FC) return {
        version: FC,
        source: "in_app_browser"
      };
      const {
        browser: zC,
        os: wC
      } = CC.agent;
      if ("Safari" === zC.name && zC.version) return {
        version: zC.version,
        source: "safari"
      };
      const cC = wC.version;
      if ("iOS" !== wC.name || !cC) return {
        source: "none",
        why: "a desktop user agent"
      };
      const [gC, yC = 0] = cC.split(".").map(Number);
      return gC < 18 || 18 === gC && yC < 6 ? {
        version: cC,
        source: "user_agent"
      } : {
        source: "none",
        why: `the user agent says ${cC}, frozen from iOS 26`
      }
    }

    function GC(CC) {
      const FC = parseInt(CC, 10);
      return FC >= 13 ? "Windows 11" : FC >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function vC(CC) {
      var FC;
      return (null !== (FC = CC.fullVersionList) && void 0 !== FC ? FC : []).filter((CC => {
        let {
          brand: FC
        } = CC;
        return !/not.a.brand/i.test(FC)
      }))
    }

    function pC(CC) {
      var FC;
      const zC = vC(CC),
        IC = null !== (FC = zC.find((CC => {
          let {
            brand: FC
          } = CC;
          return "Chromium" !== FC
        }))) && void 0 !== FC ? FC : zC[0];
      return null !== IC && void 0 !== IC ? IC : null
    }

    function nC(CC) {
      const FC = vC(CC).map((CC => {
        let {
          brand: FC,
          version: zC
        } = CC;
        return `${FC} ${zC}`
      }));
      return `${CC.platform} ${CC.platformVersion||"?"}, ${FC.join(", ")||"?"}, ${CC.architecture||"?"} ${CC.bitness||"?"}-bit, model ${CC.model||"?"}, mobile ${CC.mobile}`
    }
  },
  14495: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    let IC = null;

    function wC() {
      return IC ??= (async () => {
        try {
          const CC = navigator.userAgentData;
          return void 0 === CC ? "none (the browser has none)" : await CC.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (CC) {
          return `failed (${String(CC)})`
        }
      })(), IC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);