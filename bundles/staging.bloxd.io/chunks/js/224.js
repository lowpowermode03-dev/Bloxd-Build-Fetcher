export const id = 224;
export const ids = [224];
export const modules = {
  11516: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      GameDistributionSdkAdaptor: () => cC
    });
    var IC = zC(1814),
      wC = zC(1519);
    class cC extends IC.b {
      constructor(CC) {
        super(), this.setOnEndCb = CC, this.name = "gamedistribution"
      }
      static async setup() {
        let CC;
        let FC;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: zC => {
            const IC = () => {
              FC && (window.adCompleteSoResume(), FC = !1), CC && (CC(), CC = null)
            };
            switch (zC.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), FC = !1, CC ? (CC(), CC = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), FC = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), IC();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), IC();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), IC();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(zC)
            }
          }
        }, await (0, wC.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new cC((FC => {
          CC = FC
        }))
      }
      playVideoAd(CC, FC) {
        this.setOnEndCb(CC), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(CC) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(CC.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, CC.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: CC.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((CC => console.info(CC)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);