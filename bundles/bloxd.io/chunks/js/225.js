export const id = 225;
export const ids = [225];
export const modules = {
  11157: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AditudeSdkAdaptor: () => vw
    });
    var sw = xw(1842),
      Kw = xw(1529);
    const ow = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class vw extends sw.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Kw.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new vw
      }
      playVideoAd(ww, dw) {
        this.playVideoOrRewarded("video", ww, ww)
      }
      playRewarded(ww, dw) {
        this.playVideoOrRewarded("rewarded", ww, dw)
      }
      renderBanner(ww) {
        const dw = this.getBaseDivId(ww.adId, ww.width, ww.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ww.divId,
            baseDivId: dw
          }])
        }))
      }
      getBaseDivId(ww, dw, xw) {
        return `pb-slot-bloxdio-${dw}-${xw}${ww>1?`-${ww}`:""}`
      }
      playVideoOrRewarded(ww, dw, xw) {
        var sw;
        let Kw = !1;
        const vw = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Kw = !0
          },
          Ow = (ww, dw) => {
            console.error(`AD: Error while playing Aditude video ad: ${ww}:`, dw), vw(), xw()
          };
        if (console.log(`AD: Requesting Aditude ${ww} ad`), void 0 === (null === (sw = window.tude) || void 0 === sw ? void 0 : sw.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ww} ad playing`), void Ow("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: ow[ww],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((xw => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), xw.on("playerClose", ((xw, sw) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ww} ad`), vw(), dw()
              })).on("adPrefetchError", ((ww, dw) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Ow("Prefetch error", dw)
              })).on("adError", ((ww, dw) => {
                console.log("AD: Inside Aditude player.on adError"), Ow("Generic error", dw)
              }));
              const sw = ww => {
                setTimeout((() => {
                  Kw || xw.setVideoVolume(.5)
                }), ww)
              };
              sw(500), sw(1e3), sw(1500), sw(2e3)
            })).catch((ww => {
              Ow("Error occurred while requesting instream player", ww)
            }))
          } catch (xw) {
            Ow("Failed to request instream player", xw)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);