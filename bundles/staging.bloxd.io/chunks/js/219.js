export const id = 219;
export const ids = [219];
export const modules = {
  10484: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AditudeSdkAdaptor: () => ZF
    });
    var EF = yF(1758),
      VF = yF(1437);
    const UF = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class ZF extends EF.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, VF.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new ZF
      }
      playVideoAd(FF, LF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, LF) {
        this.playVideoOrRewarded("rewarded", FF, LF)
      }
      renderBanner(FF) {
        const LF = this.getBaseDivId(FF.adId, FF.width, FF.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: FF.divId,
            baseDivId: LF
          }])
        }))
      }
      getBaseDivId(FF, LF, yF) {
        return `pb-slot-bloxdio-${LF}-${yF}${FF>1?`-${FF}`:""}`
      }
      playVideoOrRewarded(FF, LF, yF) {
        var EF;
        let VF = !1;
        const ZF = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", VF = !0
          },
          pF = (FF, LF) => {
            console.error(`AD: Error while playing Aditude video ad: ${FF}:`, LF), ZF(), yF()
          };
        if (console.log(`AD: Requesting Aditude ${FF} ad`), void 0 === (null === (EF = window.tude) || void 0 === EF ? void 0 : EF.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${FF} ad playing`), void pF("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: UF[FF],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((yF => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), yF.on("playerClose", ((yF, EF) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${FF} ad`), ZF(), LF()
              })).on("adPrefetchError", ((FF, LF) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), pF("Prefetch error", LF)
              })).on("adError", ((FF, LF) => {
                console.log("AD: Inside Aditude player.on adError"), pF("Generic error", LF)
              }));
              const EF = FF => {
                setTimeout((() => {
                  VF || yF.setVideoVolume(.5)
                }), FF)
              };
              EF(500), EF(1e3), EF(1500), EF(2e3)
            })).catch((FF => {
              pF("Error occurred while requesting instream player", FF)
            }))
          } catch (yF) {
            pF("Failed to request instream player", yF)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);