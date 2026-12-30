export const id = 221;
export const ids = [221];
export const modules = {
  11357: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      GameDistributionSdkAdaptor: () => AK
    });
    var pK = iK(1785),
      aK = iK(1465);
    class AK extends pK.c {
      constructor(KK) {
        super(), this.setOnEndCb = KK, this.name = "gamedistribution"
      }
      static async setup() {
        let KK;
        let wK;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: iK => {
            const pK = () => {
              wK && (window.adCompleteSoResume(), wK = !1), KK && (KK(), KK = null)
            };
            switch (iK.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), wK = !1, KK ? (KK(), KK = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), wK = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), pK();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), pK();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), pK();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(iK)
            }
          }
        }, await (0, aK.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new AK((wK => {
          KK = wK
        }))
      }
      playVideoAd(KK, wK) {
        this.setOnEndCb(KK), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(KK) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(KK.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, KK.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: KK.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((KK => console.info(KK)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);