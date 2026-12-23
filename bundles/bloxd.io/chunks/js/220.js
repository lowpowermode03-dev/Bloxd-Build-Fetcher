export const id = 220;
export const ids = [220];
export const modules = {
  10556: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AditudeSdkAdaptor: () => fV
    });
    var kV = FV(1835),
      iV = FV(1526);
    const lV = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class fV extends kV.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, iV.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new fV
      }
      playVideoAd(VV, GV) {
        this.playVideoOrRewarded("video", VV, VV)
      }
      playRewarded(VV, GV) {
        this.playVideoOrRewarded("rewarded", VV, GV)
      }
      renderBanner(VV) {
        const GV = this.getBaseDivId(VV.adId, VV.width, VV.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: VV.divId,
            baseDivId: GV
          }])
        }))
      }
      getBaseDivId(VV, GV, FV) {
        return `pb-slot-bloxdio-${GV}-${FV}${VV>1?`-${VV}`:""}`
      }
      playVideoOrRewarded(VV, GV, FV) {
        var kV;
        let iV = !1;
        const fV = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", iV = !0
          },
          KV = (VV, GV) => {
            console.error(`AD: Error while playing Aditude video ad: ${VV}:`, GV), fV(), FV()
          };
        if (console.log(`AD: Requesting Aditude ${VV} ad`), void 0 === (null === (kV = window.tude) || void 0 === kV ? void 0 : kV.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${VV} ad playing`), void KV("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: lV[VV],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((FV => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), FV.on("playerClose", ((FV, kV) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${VV} ad`), fV(), GV()
              })).on("adPrefetchError", ((VV, GV) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), KV("Prefetch error", GV)
              })).on("adError", ((VV, GV) => {
                console.log("AD: Inside Aditude player.on adError"), KV("Generic error", GV)
              }));
              const kV = VV => {
                setTimeout((() => {
                  iV || FV.setVideoVolume(.5)
                }), VV)
              };
              kV(500), kV(1e3), kV(1500), kV(2e3)
            })).catch((VV => {
              KV("Error occurred while requesting instream player", VV)
            }))
          } catch (FV) {
            KV("Failed to request instream player", FV)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);