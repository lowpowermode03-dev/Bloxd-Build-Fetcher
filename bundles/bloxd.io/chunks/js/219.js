export const id = 219;
export const ids = [219];
export const modules = {
  10313: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AditudeSdkAdaptor: () => KI
    });
    var AI = eI(1704),
      XI = eI(1420);
    const aI = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class KI extends AI.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, XI.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new KI
      }
      playVideoAd(II, LI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, LI) {
        this.playVideoOrRewarded("rewarded", II, LI)
      }
      renderBanner(II) {
        const LI = this.getBaseDivId(II.adId, II.width, II.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: II.divId,
            baseDivId: LI
          }])
        }))
      }
      getBaseDivId(II, LI, eI) {
        return `pb-slot-bloxdio-${LI}-${eI}${II>1?`-${II}`:""}`
      }
      playVideoOrRewarded(II, LI, eI) {
        var AI;
        let XI = !1;
        const KI = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", XI = !0
          },
          SI = (II, LI) => {
            console.error(`AD: Error while playing Aditude video ad: ${II}:`, LI), KI(), eI()
          };
        if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (AI = window.tude) || void 0 === AI ? void 0 : AI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void SI("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: aI[II],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((eI => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), eI.on("playerClose", ((eI, AI) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), KI(), LI()
              })).on("adPrefetchError", ((II, LI) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), SI("Prefetch error", LI)
              })).on("adError", ((II, LI) => {
                console.log("AD: Inside Aditude player.on adError"), SI("Generic error", LI)
              }));
              const AI = II => {
                setTimeout((() => {
                  XI || eI.setVideoVolume(.5)
                }), II)
              };
              AI(500), AI(1e3), AI(1500), AI(2e3)
            })).catch((II => {
              SI("Error occurred while requesting instream player", II)
            }))
          } catch (eI) {
            SI("Failed to request instream player", eI)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);