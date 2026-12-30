export const id = 224;
export const ids = [224];
export const modules = {
  11391: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AdsenseForGamesSdkAdaptor: () => AK
    });
    var pK = iK(1785),
      aK = iK(1465);
    class AK extends pK.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(KK) {
          window.adsbygoogle.push(KK)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, aK.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new AK
      }
      playVideoAd(KK, wK) {
        console.log("playPreroll requested");
        let iK = !1;
        const pK = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), iK = !0, KK()
        }), 3e3);
        window.adBreak({
          type: "video_start" === wK ? "start" : "next",
          name: wK,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(pK), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: wK => {
            console.log("adBreakDone called", wK), clearTimeout(pK), iK || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), KK())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);