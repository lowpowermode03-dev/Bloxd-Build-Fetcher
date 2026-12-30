export const id = 38;
export const ids = [38];
export const modules = {
  14139: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      clientHintsRead: () => ym,
      debugDeviceLines: () => Fm
    });
    var am = Qm(2552),
      Xm = Qm(89),
      Om = Qm(822),
      nm = Qm(785),
      gm = Qm(14148),
      Ym = Qm(1055),
      cm = Qm(14150);
    let Km = "pending";
    const ym = (0, gm.d)().then((mm => {
      Km = mm
    }));

    function em() {
      const mm = (0, nm.v)(),
        xm = null !== mm && void 0 !== mm ? mm : (0, nm.m)(),
        Qm = (0, nm.i)();
      return [xm ? `webgl ${xm.vendor} / ${xm.renderer} (${mm?"the renderer's context":"a probe"})` : "webgl ?", Qm ? `webgpu adapter ${Qm.vendor||"?"}/${Qm.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Fm() {
      var mm, xm, Qm, nm, gm, ym;
      const Fm = (0, Xm.getUserAgentDetails)(),
        bm = (0, Xm.getOperatingSystem)(),
        Vm = (0, cm.d)({
          os: bm,
          userAgent: navigator.userAgent,
          agent: Fm,
          appIosVersion: Ym.n,
          hintsPlatformVersion: "string" === typeof Km ? void 0 : Km.platformVersion
        }),
        Dm = (0, am.r)(navigator.platform, navigator.maxTouchPoints, Om.siteUsed, (0, Xm.getWebGpuSupported)());
      return [`os ${bm} ${Vm}; user agent's ${null!==(mm=Fm.os.name)&&void 0!==mm?mm:"?"} ${null!==(xm=Fm.os.version)&&void 0!==xm?xm:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Xm.getPlatformType)()}`, `browser ${null!==(Qm=Fm.browser.name)&&void 0!==Qm?Qm:"?"} ${null!==(nm=Fm.browser.version)&&void 0!==nm?nm:"?"}, engine ${null!==(gm=Fm.engine.name)&&void 0!==gm?gm:"?"} ${null!==(ym=Fm.engine.version)&&void 0!==ym?ym:"?"}`, `client hints ${"string"===typeof Km?Km:(0,cm.c)(Km)}`, `gpu ${em()}`, `client ${am.o.client} (${am.o.reason})`, `surface site ${Om.siteUsed}, subsite ${Om.subsiteUsed}${Om.isIframed?", iframed":""}, device surface ${null!==Dm&&void 0!==Dm?Dm:"none"}`]
    }
  },
  14150: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => ym,
      d: () => gm,
      f: () => nm,
      h: () => Ym
    });
    var am = Qm(1048);
    const Xm = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Om = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function nm(mm) {
      if ("ios" === mm.os) return function(mm) {
        if (null !== mm.appIosVersion) return {
          version: mm.appIosVersion,
          source: "ios_app"
        };
        const xm = (0, am.f)(mm.userAgent);
        if (null !== xm) return {
          version: xm,
          source: "in_app_browser"
        };
        const {
          browser: Qm,
          os: Xm
        } = mm.agent;
        if ("Safari" === Qm.name && Qm.version) return {
          version: Qm.version,
          source: "safari"
        };
        const Om = Xm.version;
        if ("iOS" !== Xm.name || !Om) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [nm, gm = 0] = Om.split(".").map(Number);
        return nm < 18 || 18 === nm && gm < 6 ? {
          version: Om,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Om}, frozen from iOS 26`
        }
      }(mm);
      const xm = mm.hintsPlatformVersion;
      if (xm) return {
        version: xm,
        source: "client_hints"
      };
      const Qm = mm.agent.os.version;
      return Qm ? {
        version: Qm,
        source: Xm.has(Qm) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function gm(mm) {
      const xm = nm(mm);
      if ("none" === xm.source) return xm.why ? `? (${xm.why})` : "?";
      const Qm = "client_hints" === xm.source && "windows" === mm.os ? `${Ym(xm.version)}, ` : "";
      return `${xm.version} (${Qm}${Om[xm.source]})`
    }

    function Ym(mm) {
      const xm = parseInt(mm, 10);
      return xm >= 13 ? "Windows 11" : xm >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function cm(mm) {
      var xm;
      return (null !== (xm = mm.fullVersionList) && void 0 !== xm ? xm : []).filter((mm => {
        let {
          brand: xm
        } = mm;
        return !/not.a.brand/i.test(xm)
      }))
    }

    function Km(mm) {
      var xm;
      const Qm = cm(mm),
        am = null !== (xm = Qm.find((mm => {
          let {
            brand: xm
          } = mm;
          return "Chromium" !== xm
        }))) && void 0 !== xm ? xm : Qm[0];
      return null !== am && void 0 !== am ? am : null
    }

    function ym(mm) {
      const xm = cm(mm).map((mm => {
        let {
          brand: xm,
          version: Qm
        } = mm;
        return `${xm} ${Qm}`
      }));
      return `${mm.platform} ${mm.platformVersion||"?"}, ${xm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
    }
  },
  14148: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    let am = null;

    function Xm() {
      return am ??= (async () => {
        try {
          const mm = navigator.userAgentData;
          return void 0 === mm ? "none (the browser has none)" : await mm.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (mm) {
          return `failed (${String(mm)})`
        }
      })(), am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);