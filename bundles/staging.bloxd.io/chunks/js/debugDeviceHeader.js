export const id = 38;
export const ids = [38];
export const modules = {
  10458: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      clientHintsRead: () => jk,
      debugDeviceLines: () => nk
    });
    var Qk = Gk(2418),
      hk = Gk(110),
      ck = Gk(822),
      xk = Gk(799),
      Hk = Gk(10465),
      Jk = Gk(1048),
      dk = Gk(10469);
    let Zk = "pending";
    const jk = (0, Hk.b)().then((kk => {
      Zk = kk
    }));

    function Mk() {
      const kk = (0, xk.D)(),
        mk = null !== kk && void 0 !== kk ? kk : (0, xk.r)(),
        Gk = (0, xk.p)();
      return [mk ? `webgl ${mk.vendor} / ${mk.renderer} (${kk?"the renderer's context":"a probe"})` : "webgl ?", Gk ? `webgpu adapter ${Gk.vendor||"?"}/${Gk.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function nk() {
      var kk, mk, Gk, xk, Hk, jk;
      const nk = (0, hk.getUserAgentDetails)(),
        ek = (0, hk.getOperatingSystem)(),
        Xk = (0, dk.h)({
          os: ek,
          userAgent: navigator.userAgent,
          agent: nk,
          appIosVersion: Jk.p,
          hintsPlatformVersion: "string" === typeof Zk ? void 0 : Zk.platformVersion
        }),
        Uk = (0, Qk.s)(navigator.platform, navigator.maxTouchPoints, ck.siteUsed, (0, hk.getWebGpuSupported)());
      return [`os ${ek} ${Xk}; user agent's ${null!==(kk=nk.os.name)&&void 0!==kk?kk:"?"} ${null!==(mk=nk.os.version)&&void 0!==mk?mk:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,hk.getPlatformType)()}`, `browser ${null!==(Gk=nk.browser.name)&&void 0!==Gk?Gk:"?"} ${null!==(xk=nk.browser.version)&&void 0!==xk?xk:"?"}, engine ${null!==(Hk=nk.engine.name)&&void 0!==Hk?Hk:"?"} ${null!==(jk=nk.engine.version)&&void 0!==jk?jk:"?"}`, `client hints ${"string"===typeof Zk?Zk:(0,dk.f)(Zk)}`, `gpu ${Mk()}`, `client ${Qk.p.client} (${Qk.p.reason})`, `surface site ${ck.siteUsed}, subsite ${ck.subsiteUsed}${ck.isIframed?", iframed":""}, device surface ${null!==Uk&&void 0!==Uk?Uk:"none"}`]
    }
  },
  10469: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      f: () => jk,
      h: () => Hk,
      i: () => xk,
      m: () => Jk
    });
    var Qk = Gk(1034);
    const hk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ck = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xk(kk) {
      if ("ios" === kk.os) return function(kk) {
        if (null !== kk.appIosVersion) return {
          version: kk.appIosVersion,
          source: "ios_app"
        };
        const mk = (0, Qk.h)(kk.userAgent);
        if (null !== mk) return {
          version: mk,
          source: "in_app_browser"
        };
        const {
          browser: Gk,
          os: hk
        } = kk.agent;
        if ("Safari" === Gk.name && Gk.version) return {
          version: Gk.version,
          source: "safari"
        };
        const ck = hk.version;
        if ("iOS" !== hk.name || !ck) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xk, Hk = 0] = ck.split(".").map(Number);
        return xk < 18 || 18 === xk && Hk < 6 ? {
          version: ck,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ck}, frozen from iOS 26`
        }
      }(kk);
      const mk = kk.hintsPlatformVersion;
      if (mk) return {
        version: mk,
        source: "client_hints"
      };
      const Gk = kk.agent.os.version;
      return Gk ? {
        version: Gk,
        source: hk.has(Gk) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Hk(kk) {
      const mk = xk(kk);
      if ("none" === mk.source) return mk.why ? `? (${mk.why})` : "?";
      const Gk = "client_hints" === mk.source && "windows" === kk.os ? `${Jk(mk.version)}, ` : "";
      return `${mk.version} (${Gk}${ck[mk.source]})`
    }

    function Jk(kk) {
      const mk = parseInt(kk, 10);
      return mk >= 13 ? "Windows 11" : mk >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function dk(kk) {
      var mk;
      return (null !== (mk = kk.fullVersionList) && void 0 !== mk ? mk : []).filter((kk => {
        let {
          brand: mk
        } = kk;
        return !/not.a.brand/i.test(mk)
      }))
    }

    function Zk(kk) {
      var mk;
      const Gk = dk(kk),
        Qk = null !== (mk = Gk.find((kk => {
          let {
            brand: mk
          } = kk;
          return "Chromium" !== mk
        }))) && void 0 !== mk ? mk : Gk[0];
      return null !== Qk && void 0 !== Qk ? Qk : null
    }

    function jk(kk) {
      const mk = dk(kk).map((kk => {
        let {
          brand: mk,
          version: Gk
        } = kk;
        return `${mk} ${Gk}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${mk.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  10465: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    let Qk = null;

    function hk() {
      return Qk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);