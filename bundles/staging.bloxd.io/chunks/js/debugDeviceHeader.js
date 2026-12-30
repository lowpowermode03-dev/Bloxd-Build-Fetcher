export const id = 38;
export const ids = [38];
export const modules = {
  14146: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      clientHintsRead: () => Hw,
      debugDeviceLines: () => mw
    });
    var sw = xw(2675),
      Kw = xw(106),
      ow = xw(879),
      vw = xw(850),
      Ow = xw(14150),
      Ww = xw(1120),
      Sw = xw(14154);
    let Cw = "pending";
    const Hw = (0, Ow.c)().then((ww => {
      Cw = ww
    }));

    function bw() {
      const ww = (0, vw.t)(),
        dw = null !== ww && void 0 !== ww ? ww : (0, vw.l)(),
        xw = (0, vw.k)();
      return [dw ? `webgl ${dw.vendor} / ${dw.renderer} (${ww?"the renderer's context":"a probe"})` : "webgl ?", xw ? `webgpu adapter ${xw.vendor||"?"}/${xw.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function mw() {
      var ww, dw, xw, vw, Ow, Hw;
      const mw = (0, Kw.getUserAgentDetails)(),
        Dw = (0, Kw.getOperatingSystem)(),
        Yw = (0, Sw.k)({
          os: Dw,
          userAgent: navigator.userAgent,
          agent: mw,
          appIosVersion: Ww.h,
          hintsPlatformVersion: "string" === typeof Cw ? void 0 : Cw.platformVersion
        }),
        tw = (0, sw.s)(navigator.platform, navigator.maxTouchPoints, ow.siteUsed, (0, Kw.getWebGpuSupported)());
      return [`os ${Dw} ${Yw}; user agent's ${null!==(ww=mw.os.name)&&void 0!==ww?ww:"?"} ${null!==(dw=mw.os.version)&&void 0!==dw?dw:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Kw.getPlatformType)()}`, `browser ${null!==(xw=mw.browser.name)&&void 0!==xw?xw:"?"} ${null!==(vw=mw.browser.version)&&void 0!==vw?vw:"?"}, engine ${null!==(Ow=mw.engine.name)&&void 0!==Ow?Ow:"?"} ${null!==(Hw=mw.engine.version)&&void 0!==Hw?Hw:"?"}`, `client hints ${"string"===typeof Cw?Cw:(0,Sw.h)(Cw)}`, `gpu ${bw()}`, `client ${sw.p.client} (${sw.p.reason})`, `surface site ${ow.siteUsed}, subsite ${ow.subsiteUsed}${ow.isIframed?", iframed":""}, device surface ${null!==tw&&void 0!==tw?tw:"none"}`]
    }
  },
  14154: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Hw,
      k: () => Ow,
      o: () => vw,
      s: () => Ww
    });
    var sw = xw(1113);
    const Kw = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ow = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function vw(ww) {
      if ("ios" === ww.os) return function(ww) {
        if (null !== ww.appIosVersion) return {
          version: ww.appIosVersion,
          source: "ios_app"
        };
        const dw = (0, sw.i)(ww.userAgent);
        if (null !== dw) return {
          version: dw,
          source: "in_app_browser"
        };
        const {
          browser: xw,
          os: Kw
        } = ww.agent;
        if ("Safari" === xw.name && xw.version) return {
          version: xw.version,
          source: "safari"
        };
        const ow = Kw.version;
        if ("iOS" !== Kw.name || !ow) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [vw, Ow = 0] = ow.split(".").map(Number);
        return vw < 18 || 18 === vw && Ow < 6 ? {
          version: ow,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ow}, frozen from iOS 26`
        }
      }(ww);
      const dw = ww.hintsPlatformVersion;
      if (dw) return {
        version: dw,
        source: "client_hints"
      };
      const xw = ww.agent.os.version;
      return xw ? {
        version: xw,
        source: Kw.has(xw) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Ow(ww) {
      const dw = vw(ww);
      if ("none" === dw.source) return dw.why ? `? (${dw.why})` : "?";
      const xw = "client_hints" === dw.source && "windows" === ww.os ? `${Ww(dw.version)}, ` : "";
      return `${dw.version} (${xw}${ow[dw.source]})`
    }

    function Ww(ww) {
      const dw = parseInt(ww, 10);
      return dw >= 13 ? "Windows 11" : dw >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Sw(ww) {
      var dw;
      return (null !== (dw = ww.fullVersionList) && void 0 !== dw ? dw : []).filter((ww => {
        let {
          brand: dw
        } = ww;
        return !/not.a.brand/i.test(dw)
      }))
    }

    function Cw(ww) {
      var dw;
      const xw = Sw(ww),
        sw = null !== (dw = xw.find((ww => {
          let {
            brand: dw
          } = ww;
          return "Chromium" !== dw
        }))) && void 0 !== dw ? dw : xw[0];
      return null !== sw && void 0 !== sw ? sw : null
    }

    function Hw(ww) {
      const dw = Sw(ww).map((ww => {
        let {
          brand: dw,
          version: xw
        } = ww;
        return `${dw} ${xw}`
      }));
      return `${ww.platform} ${ww.platformVersion||"?"}, ${dw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
    }
  },
  14150: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    let sw = null;

    function Kw() {
      return sw ??= (async () => {
        try {
          const ww = navigator.userAgentData;
          return void 0 === ww ? "none (the browser has none)" : await ww.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ww) {
          return `failed (${String(ww)})`
        }
      })(), sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);