export const id = 38;
export const ids = [38];
export const modules = {
  14175: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      clientHintsRead: () => oh,
      debugDeviceLines: () => Th
    });
    var xh = Bh(2510),
      Vh = Bh(87),
      kh = Bh(810),
      Oh = Bh(777),
      vh = Bh(14179),
      Zh = Bh(1043),
      Rh = Bh(14184);
    let nh = "pending";
    const oh = (0, vh.b)().then((hh => {
      nh = hh
    }));

    function Wh() {
      const hh = (0, Oh.C)(),
        bh = null !== hh && void 0 !== hh ? hh : (0, Oh.o)(),
        Bh = (0, Oh.k)();
      return [bh ? `webgl ${bh.vendor} / ${bh.renderer} (${hh?"the renderer's context":"a probe"})` : "webgl ?", Bh ? `webgpu adapter ${Bh.vendor||"?"}/${Bh.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Th() {
      var hh, bh, Bh, Oh, vh, oh;
      const Th = (0, Vh.getUserAgentDetails)(),
        Hh = (0, Vh.getOperatingSystem)(),
        th = (0, Rh.i)({
          os: Hh,
          userAgent: navigator.userAgent,
          agent: Th,
          appIosVersion: Zh.p,
          hintsPlatformVersion: "string" === typeof nh ? void 0 : nh.platformVersion
        }),
        fh = (0, xh.o)(navigator.platform, navigator.maxTouchPoints, kh.siteUsed, (0, Vh.getWebGpuSupported)());
      return [`os ${Hh} ${th}; user agent's ${null!==(hh=Th.os.name)&&void 0!==hh?hh:"?"} ${null!==(bh=Th.os.version)&&void 0!==bh?bh:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Vh.getPlatformType)()}`, `browser ${null!==(Bh=Th.browser.name)&&void 0!==Bh?Bh:"?"} ${null!==(Oh=Th.browser.version)&&void 0!==Oh?Oh:"?"}, engine ${null!==(vh=Th.engine.name)&&void 0!==vh?vh:"?"} ${null!==(oh=Th.engine.version)&&void 0!==oh?oh:"?"}`, `client hints ${"string"===typeof nh?nh:(0,Rh.e)(nh)}`, `gpu ${Wh()}`, `client ${xh.m.client} (${xh.m.reason})`, `surface site ${kh.siteUsed}, subsite ${kh.subsiteUsed}${kh.isIframed?", iframed":""}, device surface ${null!==fh&&void 0!==fh?fh:"none"}`]
    }
  },
  14184: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      e: () => oh,
      i: () => vh,
      m: () => Oh,
      p: () => Zh
    });
    var xh = Bh(1032);
    const Vh = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      kh = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Oh(hh) {
      if ("ios" === hh.os) return function(hh) {
        if (null !== hh.appIosVersion) return {
          version: hh.appIosVersion,
          source: "ios_app"
        };
        const bh = (0, xh.f)(hh.userAgent);
        if (null !== bh) return {
          version: bh,
          source: "in_app_browser"
        };
        const {
          browser: Bh,
          os: Vh
        } = hh.agent;
        if ("Safari" === Bh.name && Bh.version) return {
          version: Bh.version,
          source: "safari"
        };
        const kh = Vh.version;
        if ("iOS" !== Vh.name || !kh) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Oh, vh = 0] = kh.split(".").map(Number);
        return Oh < 18 || 18 === Oh && vh < 6 ? {
          version: kh,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${kh}, frozen from iOS 26`
        }
      }(hh);
      const bh = hh.hintsPlatformVersion;
      if (bh) return {
        version: bh,
        source: "client_hints"
      };
      const Bh = hh.agent.os.version;
      return Bh ? {
        version: Bh,
        source: Vh.has(Bh) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function vh(hh) {
      const bh = Oh(hh);
      if ("none" === bh.source) return bh.why ? `? (${bh.why})` : "?";
      const Bh = "client_hints" === bh.source && "windows" === hh.os ? `${Zh(bh.version)}, ` : "";
      return `${bh.version} (${Bh}${kh[bh.source]})`
    }

    function Zh(hh) {
      const bh = parseInt(hh, 10);
      return bh >= 13 ? "Windows 11" : bh >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Rh(hh) {
      var bh;
      return (null !== (bh = hh.fullVersionList) && void 0 !== bh ? bh : []).filter((hh => {
        let {
          brand: bh
        } = hh;
        return !/not.a.brand/i.test(bh)
      }))
    }

    function nh(hh) {
      var bh;
      const Bh = Rh(hh),
        xh = null !== (bh = Bh.find((hh => {
          let {
            brand: bh
          } = hh;
          return "Chromium" !== bh
        }))) && void 0 !== bh ? bh : Bh[0];
      return null !== xh && void 0 !== xh ? xh : null
    }

    function oh(hh) {
      const bh = Rh(hh).map((hh => {
        let {
          brand: bh,
          version: Bh
        } = hh;
        return `${bh} ${Bh}`
      }));
      return `${hh.platform} ${hh.platformVersion||"?"}, ${bh.join(", ")||"?"}, ${hh.architecture||"?"} ${hh.bitness||"?"}-bit, model ${hh.model||"?"}, mobile ${hh.mobile}`
    }
  },
  14179: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    let xh = null;

    function Vh() {
      return xh ??= (async () => {
        try {
          const hh = navigator.userAgentData;
          return void 0 === hh ? "none (the browser has none)" : await hh.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (hh) {
          return `failed (${String(hh)})`
        }
      })(), xh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);