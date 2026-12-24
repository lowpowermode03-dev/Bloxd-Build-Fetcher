export const id = 222;
export const ids = [222];
export const modules = {
  10826: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AditudeSdkAdaptor: () => mi
    });
    var ei = Ui(1764),
      Ri = Ui(1442);
    const Wi = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class mi extends ei.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Ri.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new mi
      }
      playVideoAd(ii, ui) {
        this.playVideoOrRewarded("video", ii, ii)
      }
      playRewarded(ii, ui) {
        this.playVideoOrRewarded("rewarded", ii, ui)
      }
      renderBanner(ii) {
        const ui = this.getBaseDivId(ii.adId, ii.width, ii.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ii.divId,
            baseDivId: ui
          }])
        }))
      }
      getBaseDivId(ii, ui, Ui) {
        return `pb-slot-bloxdio-${ui}-${Ui}${ii>1?`-${ii}`:""}`
      }
      playVideoOrRewarded(ii, ui, Ui) {
        var ei;
        let Ri = !1;
        const mi = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Ri = !0
          },
          li = (ii, ui) => {
            console.error(`AD: Error while playing Aditude video ad: ${ii}:`, ui), mi(), Ui()
          };
        if (console.log(`AD: Requesting Aditude ${ii} ad`), void 0 === (null === (ei = window.tude) || void 0 === ei ? void 0 : ei.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ii} ad playing`), void li("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Wi[ii],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Ui => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Ui.on("playerClose", ((Ui, ei) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ii} ad`), mi(), ui()
              })).on("adPrefetchError", ((ii, ui) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), li("Prefetch error", ui)
              })).on("adError", ((ii, ui) => {
                console.log("AD: Inside Aditude player.on adError"), li("Generic error", ui)
              }));
              const ei = ii => {
                setTimeout((() => {
                  Ri || Ui.setVideoVolume(.5)
                }), ii)
              };
              ei(500), ei(1e3), ei(1500), ei(2e3)
            })).catch((ii => {
              li("Error occurred while requesting instream player", ii)
            }))
          } catch (Ui) {
            li("Failed to request instream player", Ui)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);