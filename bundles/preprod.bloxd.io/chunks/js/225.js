export const id = 225;
export const ids = [225];
export const modules = {
  11091: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AditudeSdkAdaptor: () => Oh
    });
    var xh = Bh(1746),
      Vh = Bh(1436);
    const kh = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Oh extends xh.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Vh.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Oh
      }
      playVideoAd(hh, bh) {
        this.playVideoOrRewarded("video", hh, hh)
      }
      playRewarded(hh, bh) {
        this.playVideoOrRewarded("rewarded", hh, bh)
      }
      renderBanner(hh) {
        const bh = this.getBaseDivId(hh.adId, hh.width, hh.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: hh.divId,
            baseDivId: bh
          }])
        }))
      }
      getBaseDivId(hh, bh, Bh) {
        return `pb-slot-bloxdio-${bh}-${Bh}${hh>1?`-${hh}`:""}`
      }
      playVideoOrRewarded(hh, bh, Bh) {
        var xh;
        let Vh = !1;
        const Oh = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Vh = !0
          },
          vh = (hh, bh) => {
            console.error(`AD: Error while playing Aditude video ad: ${hh}:`, bh), Oh(), Bh()
          };
        if (console.log(`AD: Requesting Aditude ${hh} ad`), void 0 === (null === (xh = window.tude) || void 0 === xh ? void 0 : xh.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${hh} ad playing`), void vh("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: kh[hh],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Bh => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Bh.on("playerClose", ((Bh, xh) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${hh} ad`), Oh(), bh()
              })).on("adPrefetchError", ((hh, bh) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), vh("Prefetch error", bh)
              })).on("adError", ((hh, bh) => {
                console.log("AD: Inside Aditude player.on adError"), vh("Generic error", bh)
              }));
              const xh = hh => {
                setTimeout((() => {
                  Vh || Bh.setVideoVolume(.5)
                }), hh)
              };
              xh(500), xh(1e3), xh(1500), xh(2e3)
            })).catch((hh => {
              vh("Error occurred while requesting instream player", hh)
            }))
          } catch (Bh) {
            vh("Failed to request instream player", Bh)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);