export const id = 218;
export const ids = [218];
export const modules = {
  10793: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      GameDistributionSdkAdaptor: () => Wi
    });
    var ei = Ui(1764),
      Ri = Ui(1442);
    class Wi extends ei.b {
      constructor(ii) {
        super(), this.setOnEndCb = ii, this.name = "gamedistribution"
      }
      static async setup() {
        let ii;
        let ui;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Ui => {
            const ei = () => {
              ui && (window.adCompleteSoResume(), ui = !1), ii && (ii(), ii = null)
            };
            switch (Ui.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), ui = !1, ii ? (ii(), ii = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), ui = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), ei();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), ei();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), ei();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Ui)
            }
          }
        }, await (0, Ri.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Wi((ui => {
          ii = ui
        }))
      }
      playVideoAd(ii, ui) {
        this.setOnEndCb(ii), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ii) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ii.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ii.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ii.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ii => console.info(ii)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);