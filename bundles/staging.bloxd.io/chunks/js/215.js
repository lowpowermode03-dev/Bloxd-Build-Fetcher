export const id = 215;
export const ids = [215];
export const modules = {
  10278: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      GameDistributionSdkAdaptor: () => aI
    });
    var AI = eI(1704),
      XI = eI(1420);
    class aI extends AI.d {
      constructor(II) {
        super(), this.setOnEndCb = II, this.name = "gamedistribution"
      }
      static async setup() {
        let II;
        let LI;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: eI => {
            const AI = () => {
              LI && (window.adCompleteSoResume(), LI = !1), II && (II(), II = null)
            };
            switch (eI.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), LI = !1, II ? (II(), II = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), LI = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), AI();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), AI();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), AI();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(eI)
            }
          }
        }, await (0, XI.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new aI((LI => {
          II = LI
        }))
      }
      playVideoAd(II, LI) {
        this.setOnEndCb(II), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(II) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(II.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, II.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: II.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((II => console.info(II)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);