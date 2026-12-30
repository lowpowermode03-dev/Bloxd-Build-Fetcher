export const id = 226;
export const ids = [226];
export const modules = {
  11291: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AditudeSdkAdaptor: () => TD
    });
    var cD = aD(1809),
      mD = aD(1497);
    const kD = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class TD extends cD.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, mD.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new TD
      }
      playVideoAd(DD, ED) {
        this.playVideoOrRewarded("video", DD, DD)
      }
      playRewarded(DD, ED) {
        this.playVideoOrRewarded("rewarded", DD, ED)
      }
      renderBanner(DD) {
        const ED = this.getBaseDivId(DD.adId, DD.width, DD.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: DD.divId,
            baseDivId: ED
          }])
        }))
      }
      getBaseDivId(DD, ED, aD) {
        return `pb-slot-bloxdio-${ED}-${aD}${DD>1?`-${DD}`:""}`
      }
      playVideoOrRewarded(DD, ED, aD) {
        var cD;
        let mD = !1;
        const TD = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", mD = !0
          },
          vD = (DD, ED) => {
            console.error(`AD: Error while playing Aditude video ad: ${DD}:`, ED), TD(), aD()
          };
        if (console.log(`AD: Requesting Aditude ${DD} ad`), void 0 === (null === (cD = window.tude) || void 0 === cD ? void 0 : cD.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${DD} ad playing`), void vD("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: kD[DD],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((aD => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), aD.on("playerClose", ((aD, cD) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${DD} ad`), TD(), ED()
              })).on("adPrefetchError", ((DD, ED) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), vD("Prefetch error", ED)
              })).on("adError", ((DD, ED) => {
                console.log("AD: Inside Aditude player.on adError"), vD("Generic error", ED)
              }));
              const cD = DD => {
                setTimeout((() => {
                  mD || aD.setVideoVolume(.5)
                }), DD)
              };
              cD(500), cD(1e3), cD(1500), cD(2e3)
            })).catch((DD => {
              vD("Error occurred while requesting instream player", DD)
            }))
          } catch (aD) {
            vD("Failed to request instream player", aD)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);