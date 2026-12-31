export const id = 224;
export const ids = [224];
export const modules = {
  11399: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      GameDistributionSdkAdaptor: () => XU
    });
    var EU = aU(1840),
      cU = aU(1531);
    class XU extends EU.e {
      constructor(UU) {
        super(), this.setOnEndCb = UU, this.name = "gamedistribution"
      }
      static async setup() {
        let UU;
        let pU;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: aU => {
            const EU = () => {
              pU && (window.adCompleteSoResume(), pU = !1), UU && (UU(), UU = null)
            };
            switch (aU.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), pU = !1, UU ? (UU(), UU = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), pU = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), EU();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), EU();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), EU();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(aU)
            }
          }
        }, await (0, cU.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new XU((pU => {
          UU = pU
        }))
      }
      playVideoAd(UU, pU) {
        this.setOnEndCb(UU), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(UU) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(UU.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, UU.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: UU.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((UU => console.info(UU)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);