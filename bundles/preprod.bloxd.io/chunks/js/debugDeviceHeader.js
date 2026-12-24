export const id = 38;
export const ids = [38];
export const modules = {
  10739: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      clientHintsRead: () => Si,
      debugDeviceLines: () => Di
    });
    var ei = Ui(2456),
      Ri = Ui(121),
      Wi = Ui(829),
      mi = Ui(806),
      li = Ui(10748),
      Gi = Ui(1070),
      Ii = Ui(10753);
    let vi = "pending";
    const Si = (0, li.b)().then((ii => {
      vi = ii
    }));

    function Pi() {
      const ii = (0, mi.t)(),
        ui = null !== ii && void 0 !== ii ? ii : (0, mi.k)(),
        Ui = (0, mi.j)();
      return [ui ? `webgl ${ui.vendor} / ${ui.renderer} (${ii?"the renderer's context":"a probe"})` : "webgl ?", Ui ? `webgpu adapter ${Ui.vendor||"?"}/${Ui.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Di() {
      var ii, ui, Ui, mi, li, Si;
      const Di = (0, Ri.getUserAgentDetails)(),
        Zi = (0, Ri.getOperatingSystem)(),
        Xi = (0, Ii.k)({
          os: Zi,
          userAgent: navigator.userAgent,
          agent: Di,
          appIosVersion: Gi.p,
          hintsPlatformVersion: "string" === typeof vi ? void 0 : vi.platformVersion
        }),
        Qi = (0, ei.s)(navigator.platform, navigator.maxTouchPoints, Wi.siteUsed, (0, Ri.getWebGpuSupported)());
      return [`os ${Zi} ${Xi}; user agent's ${null!==(ii=Di.os.name)&&void 0!==ii?ii:"?"} ${null!==(ui=Di.os.version)&&void 0!==ui?ui:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Ri.getPlatformType)()}`, `browser ${null!==(Ui=Di.browser.name)&&void 0!==Ui?Ui:"?"} ${null!==(mi=Di.browser.version)&&void 0!==mi?mi:"?"}, engine ${null!==(li=Di.engine.name)&&void 0!==li?li:"?"} ${null!==(Si=Di.engine.version)&&void 0!==Si?Si:"?"}`, `client hints ${"string"===typeof vi?vi:(0,Ii.g)(vi)}`, `gpu ${Pi()}`, `client ${ei.r.client} (${ei.r.reason})`, `surface site ${Wi.siteUsed}, subsite ${Wi.subsiteUsed}${Wi.isIframed?", iframed":""}, device surface ${null!==Qi&&void 0!==Qi?Qi:"none"}`]
    }
  },
  10753: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      g: () => Si,
      k: () => li,
      l: () => mi,
      n: () => Gi
    });
    var ei = Ui(1058);
    const Ri = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Wi = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function mi(ii) {
      if ("ios" === ii.os) return function(ii) {
        if (null !== ii.appIosVersion) return {
          version: ii.appIosVersion,
          source: "ios_app"
        };
        const ui = (0, ei.c)(ii.userAgent);
        if (null !== ui) return {
          version: ui,
          source: "in_app_browser"
        };
        const {
          browser: Ui,
          os: Ri
        } = ii.agent;
        if ("Safari" === Ui.name && Ui.version) return {
          version: Ui.version,
          source: "safari"
        };
        const Wi = Ri.version;
        if ("iOS" !== Ri.name || !Wi) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [mi, li = 0] = Wi.split(".").map(Number);
        return mi < 18 || 18 === mi && li < 6 ? {
          version: Wi,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Wi}, frozen from iOS 26`
        }
      }(ii);
      const ui = ii.hintsPlatformVersion;
      if (ui) return {
        version: ui,
        source: "client_hints"
      };
      const Ui = ii.agent.os.version;
      return Ui ? {
        version: Ui,
        source: Ri.has(Ui) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function li(ii) {
      const ui = mi(ii);
      if ("none" === ui.source) return ui.why ? `? (${ui.why})` : "?";
      const Ui = "client_hints" === ui.source && "windows" === ii.os ? `${Gi(ui.version)}, ` : "";
      return `${ui.version} (${Ui}${Wi[ui.source]})`
    }

    function Gi(ii) {
      const ui = parseInt(ii, 10);
      return ui >= 13 ? "Windows 11" : ui >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Ii(ii) {
      var ui;
      return (null !== (ui = ii.fullVersionList) && void 0 !== ui ? ui : []).filter((ii => {
        let {
          brand: ui
        } = ii;
        return !/not.a.brand/i.test(ui)
      }))
    }

    function vi(ii) {
      var ui;
      const Ui = Ii(ii),
        ei = null !== (ui = Ui.find((ii => {
          let {
            brand: ui
          } = ii;
          return "Chromium" !== ui
        }))) && void 0 !== ui ? ui : Ui[0];
      return null !== ei && void 0 !== ei ? ei : null
    }

    function Si(ii) {
      const ui = Ii(ii).map((ii => {
        let {
          brand: ui,
          version: Ui
        } = ii;
        return `${ui} ${Ui}`
      }));
      return `${ii.platform} ${ii.platformVersion||"?"}, ${ui.join(", ")||"?"}, ${ii.architecture||"?"} ${ii.bitness||"?"}-bit, model ${ii.model||"?"}, mobile ${ii.mobile}`
    }
  },
  10748: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    let ei = null;

    function Ri() {
      return ei ??= (async () => {
        try {
          const ii = navigator.userAgentData;
          return void 0 === ii ? "none (the browser has none)" : await ii.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ii) {
          return `failed (${String(ii)})`
        }
      })(), ei
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);