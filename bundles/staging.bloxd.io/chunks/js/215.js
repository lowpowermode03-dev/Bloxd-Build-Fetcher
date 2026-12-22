export const id = 215;
export const ids = [215];
export const modules = {
  10457: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      GameDistributionSdkAdaptor: () => UF
    });
    var EF = yF(1758),
      VF = yF(1437);
    class UF extends EF.b {
      constructor(FF) {
        super(), this.setOnEndCb = FF, this.name = "gamedistribution"
      }
      static async setup() {
        let FF;
        let LF;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: yF => {
            const EF = () => {
              LF && (window.adCompleteSoResume(), LF = !1), FF && (FF(), FF = null)
            };
            switch (yF.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), LF = !1, FF ? (FF(), FF = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), LF = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), EF();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), EF();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), EF();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(yF)
            }
          }
        }, await (0, VF.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new UF((LF => {
          FF = LF
        }))
      }
      playVideoAd(FF, LF) {
        this.setOnEndCb(FF), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(FF) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(FF.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, FF.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: FF.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((FF => console.info(FF)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);