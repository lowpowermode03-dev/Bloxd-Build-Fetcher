export const id = 222;
export const ids = [222];
export const modules = {
  10808: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AditudeSdkAdaptor: () => gt
    });
    var kt = Bt(1751),
      St = Bt(1427);
    const Nt = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class gt extends kt.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, St.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new gt
      }
      playVideoAd(tt, rt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, rt) {
        this.playVideoOrRewarded("rewarded", tt, rt)
      }
      renderBanner(tt) {
        const rt = this.getBaseDivId(tt.adId, tt.width, tt.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: tt.divId,
            baseDivId: rt
          }])
        }))
      }
      getBaseDivId(tt, rt, Bt) {
        return `pb-slot-bloxdio-${rt}-${Bt}${tt>1?`-${tt}`:""}`
      }
      playVideoOrRewarded(tt, rt, Bt) {
        var kt;
        let St = !1;
        const gt = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", St = !0
          },
          Lt = (tt, rt) => {
            console.error(`AD: Error while playing Aditude video ad: ${tt}:`, rt), gt(), Bt()
          };
        if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (kt = window.tude) || void 0 === kt ? void 0 : kt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Lt("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Nt[tt],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Bt => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Bt.on("playerClose", ((Bt, kt) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), gt(), rt()
              })).on("adPrefetchError", ((tt, rt) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Lt("Prefetch error", rt)
              })).on("adError", ((tt, rt) => {
                console.log("AD: Inside Aditude player.on adError"), Lt("Generic error", rt)
              }));
              const kt = tt => {
                setTimeout((() => {
                  St || Bt.setVideoVolume(.5)
                }), tt)
              };
              kt(500), kt(1e3), kt(1500), kt(2e3)
            })).catch((tt => {
              Lt("Error occurred while requesting instream player", tt)
            }))
          } catch (Bt) {
            Lt("Failed to request instream player", Bt)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);