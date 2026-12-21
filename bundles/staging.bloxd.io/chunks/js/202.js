export const id = 202;
export const ids = [202];
export const modules = {
  10266: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      GameDistributionSdkAdaptor: () => pE
    });
    var uE = XE(1810),
      OE = XE(1502);
    class pE extends uE.b {
      constructor(EE) {
        super(), this.setOnEndCb = EE, this.name = "gamedistribution"
      }
      static async setup() {
        let EE;
        let mE;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: XE => {
            const uE = () => {
              mE && (window.adCompleteSoResume(), mE = !1), EE && (EE(), EE = null)
            };
            switch (XE.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), mE = !1, EE ? (EE(), EE = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), mE = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), uE();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), uE();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), uE();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(XE)
            }
          }
        }, await (0, OE.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new pE((mE => {
          EE = mE
        }))
      }
      playVideoAd(EE, mE) {
        this.setOnEndCb(EE), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(EE) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(EE.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, EE.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: EE.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((EE => console.info(EE)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);