export const id = 221;
export const ids = [221];
export const modules = {
  11127: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      GameDistributionSdkAdaptor: () => ow
    });
    var sw = xw(1842),
      Kw = xw(1529);
    class ow extends sw.b {
      constructor(ww) {
        super(), this.setOnEndCb = ww, this.name = "gamedistribution"
      }
      static async setup() {
        let ww;
        let dw;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: xw => {
            const sw = () => {
              dw && (window.adCompleteSoResume(), dw = !1), ww && (ww(), ww = null)
            };
            switch (xw.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), dw = !1, ww ? (ww(), ww = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), dw = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), sw();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), sw();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), sw();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(xw)
            }
          }
        }, await (0, Kw.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new ow((dw => {
          ww = dw
        }))
      }
      playVideoAd(ww, dw) {
        this.setOnEndCb(ww), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ww) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ww.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ww.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ww.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ww => console.info(ww)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);