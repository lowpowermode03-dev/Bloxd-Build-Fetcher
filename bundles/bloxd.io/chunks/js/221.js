export const id = 221;
export const ids = [221];
export const modules = {
  11230: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      GameDistributionSdkAdaptor: () => Am
    });
    var dm = Um(1754),
      xm = Um(1436);
    class Am extends dm.c {
      constructor(mm) {
        super(), this.setOnEndCb = mm, this.name = "gamedistribution"
      }
      static async setup() {
        let mm;
        let Hm;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Um => {
            const dm = () => {
              Hm && (window.adCompleteSoResume(), Hm = !1), mm && (mm(), mm = null)
            };
            switch (Um.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Hm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Hm = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), dm();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), dm();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), dm();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Um)
            }
          }
        }, await (0, xm.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Am((Hm => {
          mm = Hm
        }))
      }
      playVideoAd(mm, Hm) {
        this.setOnEndCb(mm), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(mm) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(mm.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, mm.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: mm.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((mm => console.info(mm)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);