export const id = 225;
export const ids = [225];
export const modules = {
  11393: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AditudeSdkAdaptor: () => XK
    });
    var pK = iK(1785),
      aK = iK(1465);
    const AK = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class XK extends pK.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, aK.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new XK
      }
      playVideoAd(KK, wK) {
        this.playVideoOrRewarded("video", KK, KK)
      }
      playRewarded(KK, wK) {
        this.playVideoOrRewarded("rewarded", KK, wK)
      }
      renderBanner(KK) {
        const wK = this.getBaseDivId(KK.adId, KK.width, KK.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: KK.divId,
            baseDivId: wK
          }])
        }))
      }
      getBaseDivId(KK, wK, iK) {
        return `pb-slot-bloxdio-${wK}-${iK}${KK>1?`-${KK}`:""}`
      }
      playVideoOrRewarded(KK, wK, iK) {
        var pK;
        let aK = !1;
        const XK = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", aK = !0
          },
          VK = (KK, wK) => {
            console.error(`AD: Error while playing Aditude video ad: ${KK}:`, wK), XK(), iK()
          };
        if (console.log(`AD: Requesting Aditude ${KK} ad`), void 0 === (null === (pK = window.tude) || void 0 === pK ? void 0 : pK.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${KK} ad playing`), void VK("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: AK[KK],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((iK => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), iK.on("playerClose", ((iK, pK) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${KK} ad`), XK(), wK()
              })).on("adPrefetchError", ((KK, wK) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), VK("Prefetch error", wK)
              })).on("adError", ((KK, wK) => {
                console.log("AD: Inside Aditude player.on adError"), VK("Generic error", wK)
              }));
              const pK = KK => {
                setTimeout((() => {
                  aK || iK.setVideoVolume(.5)
                }), KK)
              };
              pK(500), pK(1e3), pK(1500), pK(2e3)
            })).catch((KK => {
              VK("Error occurred while requesting instream player", KK)
            }))
          } catch (iK) {
            VK("Failed to request instream player", iK)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);