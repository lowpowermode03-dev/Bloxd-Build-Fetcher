export const id = 38;
export const ids = [38];
export const modules = {
  10725: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      clientHintsRead: () => xt,
      debugDeviceLines: () => Ut
    });
    var kt = Bt(2421),
      St = Bt(112),
      Nt = Bt(855),
      gt = Bt(824),
      Lt = Bt(10731),
      Yt = Bt(1049),
      Dt = Bt(10735);
    let dt = "pending";
    const xt = (0, Lt.d)().then((tt => {
      dt = tt
    }));

    function nt() {
      const tt = (0, gt.A)(),
        rt = null !== tt && void 0 !== tt ? tt : (0, gt.s)(),
        Bt = (0, gt.p)();
      return [rt ? `webgl ${rt.vendor} / ${rt.renderer} (${tt?"the renderer's context":"a probe"})` : "webgl ?", Bt ? `webgpu adapter ${Bt.vendor||"?"}/${Bt.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ut() {
      var tt, rt, Bt, gt, Lt, xt;
      const Ut = (0, St.getUserAgentDetails)(),
        Mt = (0, St.getOperatingSystem)(),
        it = (0, Dt.f)({
          os: Mt,
          userAgent: navigator.userAgent,
          agent: Ut,
          appIosVersion: Yt.o,
          hintsPlatformVersion: "string" === typeof dt ? void 0 : dt.platformVersion
        }),
        Wt = (0, kt.n)(navigator.platform, navigator.maxTouchPoints, Nt.siteUsed, (0, St.getWebGpuSupported)());
      return [`os ${Mt} ${it}; user agent's ${null!==(tt=Ut.os.name)&&void 0!==tt?tt:"?"} ${null!==(rt=Ut.os.version)&&void 0!==rt?rt:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,St.getPlatformType)()}`, `browser ${null!==(Bt=Ut.browser.name)&&void 0!==Bt?Bt:"?"} ${null!==(gt=Ut.browser.version)&&void 0!==gt?gt:"?"}, engine ${null!==(Lt=Ut.engine.name)&&void 0!==Lt?Lt:"?"} ${null!==(xt=Ut.engine.version)&&void 0!==xt?xt:"?"}`, `client hints ${"string"===typeof dt?dt:(0,Dt.e)(dt)}`, `gpu ${nt()}`, `client ${kt.m.client} (${kt.m.reason})`, `surface site ${Nt.siteUsed}, subsite ${Nt.subsiteUsed}${Nt.isIframed?", iframed":""}, device surface ${null!==Wt&&void 0!==Wt?Wt:"none"}`]
    }
  },
  10735: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => xt,
      f: () => Lt,
      h: () => gt,
      l: () => Yt
    });
    var kt = Bt(1037);
    const St = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Nt = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function gt(tt) {
      if ("ios" === tt.os) return function(tt) {
        if (null !== tt.appIosVersion) return {
          version: tt.appIosVersion,
          source: "ios_app"
        };
        const rt = (0, kt.i)(tt.userAgent);
        if (null !== rt) return {
          version: rt,
          source: "in_app_browser"
        };
        const {
          browser: Bt,
          os: St
        } = tt.agent;
        if ("Safari" === Bt.name && Bt.version) return {
          version: Bt.version,
          source: "safari"
        };
        const Nt = St.version;
        if ("iOS" !== St.name || !Nt) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [gt, Lt = 0] = Nt.split(".").map(Number);
        return gt < 18 || 18 === gt && Lt < 6 ? {
          version: Nt,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Nt}, frozen from iOS 26`
        }
      }(tt);
      const rt = tt.hintsPlatformVersion;
      if (rt) return {
        version: rt,
        source: "client_hints"
      };
      const Bt = tt.agent.os.version;
      return Bt ? {
        version: Bt,
        source: St.has(Bt) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Lt(tt) {
      const rt = gt(tt);
      if ("none" === rt.source) return rt.why ? `? (${rt.why})` : "?";
      const Bt = "client_hints" === rt.source && "windows" === tt.os ? `${Yt(rt.version)}, ` : "";
      return `${rt.version} (${Bt}${Nt[rt.source]})`
    }

    function Yt(tt) {
      const rt = parseInt(tt, 10);
      return rt >= 13 ? "Windows 11" : rt >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Dt(tt) {
      var rt;
      return (null !== (rt = tt.fullVersionList) && void 0 !== rt ? rt : []).filter((tt => {
        let {
          brand: rt
        } = tt;
        return !/not.a.brand/i.test(rt)
      }))
    }

    function dt(tt) {
      var rt;
      const Bt = Dt(tt),
        kt = null !== (rt = Bt.find((tt => {
          let {
            brand: rt
          } = tt;
          return "Chromium" !== rt
        }))) && void 0 !== rt ? rt : Bt[0];
      return null !== kt && void 0 !== kt ? kt : null
    }

    function xt(tt) {
      const rt = Dt(tt).map((tt => {
        let {
          brand: rt,
          version: Bt
        } = tt;
        return `${rt} ${Bt}`
      }));
      return `${tt.platform} ${tt.platformVersion||"?"}, ${rt.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
    }
  },
  10731: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    let kt = null;

    function St() {
      return kt ??= (async () => {
        try {
          const tt = navigator.userAgentData;
          return void 0 === tt ? "none (the browser has none)" : await tt.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (tt) {
          return `failed (${String(tt)})`
        }
      })(), kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);