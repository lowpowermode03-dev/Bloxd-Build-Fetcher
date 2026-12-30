export const id = 225;
export const ids = [225];
export const modules = {
  11272: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      AditudeSdkAdaptor: () => Dm
    });
    var dm = Um(1754),
      xm = Um(1436);
    const Am = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Dm extends dm.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, xm.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Dm
      }
      playVideoAd(mm, Hm) {
        this.playVideoOrRewarded("video", mm, mm)
      }
      playRewarded(mm, Hm) {
        this.playVideoOrRewarded("rewarded", mm, Hm)
      }
      renderBanner(mm) {
        const Hm = this.getBaseDivId(mm.adId, mm.width, mm.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: mm.divId,
            baseDivId: Hm
          }])
        }))
      }
      getBaseDivId(mm, Hm, Um) {
        return `pb-slot-bloxdio-${Hm}-${Um}${mm>1?`-${mm}`:""}`
      }
      playVideoOrRewarded(mm, Hm, Um) {
        var dm;
        let xm = !1;
        const Dm = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", xm = !0
          },
          Bm = (mm, Hm) => {
            console.error(`AD: Error while playing Aditude video ad: ${mm}:`, Hm), Dm(), Um()
          };
        if (console.log(`AD: Requesting Aditude ${mm} ad`), void 0 === (null === (dm = window.tude) || void 0 === dm ? void 0 : dm.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${mm} ad playing`), void Bm("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Am[mm],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Um => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Um.on("playerClose", ((Um, dm) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${mm} ad`), Dm(), Hm()
              })).on("adPrefetchError", ((mm, Hm) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Bm("Prefetch error", Hm)
              })).on("adError", ((mm, Hm) => {
                console.log("AD: Inside Aditude player.on adError"), Bm("Generic error", Hm)
              }));
              const dm = mm => {
                setTimeout((() => {
                  xm || Um.setVideoVolume(.5)
                }), mm)
              };
              dm(500), dm(1e3), dm(1500), dm(2e3)
            })).catch((mm => {
              Bm("Error occurred while requesting instream player", mm)
            }))
          } catch (Um) {
            Bm("Failed to request instream player", Um)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);