export const id = 228;
export const ids = [228];
export const modules = {
  11430: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AditudeSdkAdaptor: () => dU
    });
    var EU = aU(1840),
      cU = aU(1531);
    const XU = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class dU extends EU.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, cU.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new dU
      }
      playVideoAd(UU, pU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, pU) {
        this.playVideoOrRewarded("rewarded", UU, pU)
      }
      renderBanner(UU) {
        const pU = this.getBaseDivId(UU.adId, UU.width, UU.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: UU.divId,
            baseDivId: pU
          }])
        }))
      }
      getBaseDivId(UU, pU, aU) {
        return `pb-slot-bloxdio-${pU}-${aU}${UU>1?`-${UU}`:""}`
      }
      playVideoOrRewarded(UU, pU, aU) {
        var EU;
        let cU = !1;
        const dU = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", cU = !0
          },
          HU = (UU, pU) => {
            console.error(`AD: Error while playing Aditude video ad: ${UU}:`, pU), dU(), aU()
          };
        if (console.log(`AD: Requesting Aditude ${UU} ad`), void 0 === (null === (EU = window.tude) || void 0 === EU ? void 0 : EU.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${UU} ad playing`), void HU("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: XU[UU],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((aU => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), aU.on("playerClose", ((aU, EU) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${UU} ad`), dU(), pU()
              })).on("adPrefetchError", ((UU, pU) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), HU("Prefetch error", pU)
              })).on("adError", ((UU, pU) => {
                console.log("AD: Inside Aditude player.on adError"), HU("Generic error", pU)
              }));
              const EU = UU => {
                setTimeout((() => {
                  cU || aU.setVideoVolume(.5)
                }), UU)
              };
              EU(500), EU(1e3), EU(1500), EU(2e3)
            })).catch((UU => {
              HU("Error occurred while requesting instream player", UU)
            }))
          } catch (aU) {
            HU("Failed to request instream player", aU)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);