export const id = 206;
export const ids = [206];
export const modules = {
  10291: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AditudeSdkAdaptor: () => lE
    });
    var uE = XE(1810),
      OE = XE(1502);
    const pE = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class lE extends uE.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, OE.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new lE
      }
      playVideoAd(EE, mE) {
        this.playVideoOrRewarded("video", EE, EE)
      }
      playRewarded(EE, mE) {
        this.playVideoOrRewarded("rewarded", EE, mE)
      }
      renderBanner(EE) {
        const mE = this.getBaseDivId(EE.adId, EE.width, EE.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: EE.divId,
            baseDivId: mE
          }])
        }))
      }
      getBaseDivId(EE, mE, XE) {
        return `pb-slot-bloxdio-${mE}-${XE}${EE>1?`-${EE}`:""}`
      }
      playVideoOrRewarded(EE, mE, XE) {
        var uE;
        let OE = !1;
        const lE = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", OE = !0
          },
          UE = (EE, mE) => {
            console.error(`AD: Error while playing Aditude video ad: ${EE}:`, mE), lE(), XE()
          };
        if (console.log(`AD: Requesting Aditude ${EE} ad`), void 0 === (null === (uE = window.tude) || void 0 === uE ? void 0 : uE.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${EE} ad playing`), void UE("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: pE[EE],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((XE => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), XE.on("playerClose", ((XE, uE) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${EE} ad`), lE(), mE()
              })).on("adPrefetchError", ((EE, mE) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), UE("Prefetch error", mE)
              })).on("adError", ((EE, mE) => {
                console.log("AD: Inside Aditude player.on adError"), UE("Generic error", mE)
              }));
              const uE = EE => {
                setTimeout((() => {
                  OE || XE.setVideoVolume(.5)
                }), EE)
              };
              uE(500), uE(1e3), uE(1500), uE(2e3)
            })).catch((EE => {
              UE("Error occurred while requesting instream player", EE)
            }))
          } catch (XE) {
            UE("Failed to request instream player", XE)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);