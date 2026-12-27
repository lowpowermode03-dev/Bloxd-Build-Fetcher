export const id = 219;
export const ids = [219];
export const modules = {
  11019: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      GameDistributionSdkAdaptor: () => GZ
    });
    var aZ = QZ(1752),
      sZ = QZ(1482);
    class GZ extends aZ.d {
      constructor(ZZ) {
        super(), this.setOnEndCb = ZZ, this.name = "gamedistribution"
      }
      static async setup() {
        let ZZ;
        let fZ;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: QZ => {
            const aZ = () => {
              fZ && (window.adCompleteSoResume(), fZ = !1), ZZ && (ZZ(), ZZ = null)
            };
            switch (QZ.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), fZ = !1, ZZ ? (ZZ(), ZZ = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), fZ = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), aZ();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), aZ();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), aZ();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(QZ)
            }
          }
        }, await (0, sZ.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new GZ((fZ => {
          ZZ = fZ
        }))
      }
      playVideoAd(ZZ, fZ) {
        this.setOnEndCb(ZZ), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ZZ) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ZZ.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ZZ.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ZZ.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ZZ => console.info(ZZ)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);