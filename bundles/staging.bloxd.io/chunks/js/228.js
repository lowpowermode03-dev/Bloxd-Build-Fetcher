export const id = 228;
export const ids = [228];
export const modules = {
  11540: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AditudeSdkAdaptor: () => gC
    });
    var IC = zC(1814),
      wC = zC(1519);
    const cC = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class gC extends IC.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, wC.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new gC
      }
      playVideoAd(CC, FC) {
        this.playVideoOrRewarded("video", CC, CC)
      }
      playRewarded(CC, FC) {
        this.playVideoOrRewarded("rewarded", CC, FC)
      }
      renderBanner(CC) {
        const FC = this.getBaseDivId(CC.adId, CC.width, CC.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: CC.divId,
            baseDivId: FC
          }])
        }))
      }
      getBaseDivId(CC, FC, zC) {
        return `pb-slot-bloxdio-${FC}-${zC}${CC>1?`-${CC}`:""}`
      }
      playVideoOrRewarded(CC, FC, zC) {
        var IC;
        let wC = !1;
        const gC = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", wC = !0
          },
          yC = (CC, FC) => {
            console.error(`AD: Error while playing Aditude video ad: ${CC}:`, FC), gC(), zC()
          };
        if (console.log(`AD: Requesting Aditude ${CC} ad`), void 0 === (null === (IC = window.tude) || void 0 === IC ? void 0 : IC.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${CC} ad playing`), void yC("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: cC[CC],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((zC => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), zC.on("playerClose", ((zC, IC) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${CC} ad`), gC(), FC()
              })).on("adPrefetchError", ((CC, FC) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), yC("Prefetch error", FC)
              })).on("adError", ((CC, FC) => {
                console.log("AD: Inside Aditude player.on adError"), yC("Generic error", FC)
              }));
              const IC = CC => {
                setTimeout((() => {
                  wC || zC.setVideoVolume(.5)
                }), CC)
              };
              IC(500), IC(1e3), IC(1500), IC(2e3)
            })).catch((CC => {
              yC("Error occurred while requesting instream player", CC)
            }))
          } catch (zC) {
            yC("Failed to request instream player", zC)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);