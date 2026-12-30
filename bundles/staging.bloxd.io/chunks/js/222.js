export const id = 222;
export const ids = [222];
export const modules = {
  11253: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      GameDistributionSdkAdaptor: () => kD
    });
    var cD = aD(1809),
      mD = aD(1497);
    class kD extends cD.b {
      constructor(DD) {
        super(), this.setOnEndCb = DD, this.name = "gamedistribution"
      }
      static async setup() {
        let DD;
        let ED;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: aD => {
            const cD = () => {
              ED && (window.adCompleteSoResume(), ED = !1), DD && (DD(), DD = null)
            };
            switch (aD.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), ED = !1, DD ? (DD(), DD = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), ED = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), cD();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), cD();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), cD();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(aD)
            }
          }
        }, await (0, mD.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new kD((ED => {
          DD = ED
        }))
      }
      playVideoAd(DD, ED) {
        this.setOnEndCb(DD), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(DD) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(DD.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, DD.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: DD.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((DD => console.info(DD)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);