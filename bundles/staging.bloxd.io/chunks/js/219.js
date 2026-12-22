export const id = 219;
export const ids = [219];
export const modules = {
  10548: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AditudeSdkAdaptor: () => xk
    });
    var Qk = Gk(1715),
      hk = Gk(1403);
    const ck = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class xk extends Qk.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, hk.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xk
      }
      playVideoAd(kk, mk) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, mk) {
        this.playVideoOrRewarded("rewarded", kk, mk)
      }
      renderBanner(kk) {
        const mk = this.getBaseDivId(kk.adId, kk.width, kk.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: kk.divId,
            baseDivId: mk
          }])
        }))
      }
      getBaseDivId(kk, mk, Gk) {
        return `pb-slot-bloxdio-${mk}-${Gk}${kk>1?`-${kk}`:""}`
      }
      playVideoOrRewarded(kk, mk, Gk) {
        var Qk;
        let hk = !1;
        const xk = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", hk = !0
          },
          Hk = (kk, mk) => {
            console.error(`AD: Error while playing Aditude video ad: ${kk}:`, mk), xk(), Gk()
          };
        if (console.log(`AD: Requesting Aditude ${kk} ad`), void 0 === (null === (Qk = window.tude) || void 0 === Qk ? void 0 : Qk.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${kk} ad playing`), void Hk("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: ck[kk],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Gk => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Gk.on("playerClose", ((Gk, Qk) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${kk} ad`), xk(), mk()
              })).on("adPrefetchError", ((kk, mk) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Hk("Prefetch error", mk)
              })).on("adError", ((kk, mk) => {
                console.log("AD: Inside Aditude player.on adError"), Hk("Generic error", mk)
              }));
              const Qk = kk => {
                setTimeout((() => {
                  hk || Gk.setVideoVolume(.5)
                }), kk)
              };
              Qk(500), Qk(1e3), Qk(1500), Qk(2e3)
            })).catch((kk => {
              Hk("Error occurred while requesting instream player", kk)
            }))
          } catch (Gk) {
            Hk("Failed to request instream player", Gk)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);