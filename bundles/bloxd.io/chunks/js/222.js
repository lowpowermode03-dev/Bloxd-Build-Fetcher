export const id = 222;
export const ids = [222];
export const modules = {
  11233: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      GameDistributionSdkAdaptor: () => Om
    });
    var am = Qm(1741),
      Xm = Qm(1438);
    class Om extends am.e {
      constructor(mm) {
        super(), this.setOnEndCb = mm, this.name = "gamedistribution"
      }
      static async setup() {
        let mm;
        let xm;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Qm => {
            const am = () => {
              xm && (window.adCompleteSoResume(), xm = !1), mm && (mm(), mm = null)
            };
            switch (Qm.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), xm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), xm = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), am();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), am();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), am();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Qm)
            }
          }
        }, await (0, Xm.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Om((xm => {
          mm = xm
        }))
      }
      playVideoAd(mm, xm) {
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