export const id = 218;
export const ids = [218];
export const modules = {
  10479: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AdsenseForGamesSdkAdaptor: () => UF
    });
    var EF = yF(1758),
      VF = yF(1437);
    class UF extends EF.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(FF) {
          window.adsbygoogle.push(FF)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, VF.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new UF
      }
      playVideoAd(FF, LF) {
        console.log("playPreroll requested");
        let yF = !1;
        const EF = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), yF = !0, FF()
        }), 3e3);
        window.adBreak({
          type: "video_start" === LF ? "start" : "next",
          name: LF,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(EF), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: LF => {
            console.log("adBreakDone called", LF), clearTimeout(EF), yF || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), FF())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);