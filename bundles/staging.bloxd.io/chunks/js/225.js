export const id = 225;
export const ids = [225];
export const modules = {
  11282: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AdsenseForGamesSdkAdaptor: () => kD
    });
    var cD = aD(1809),
      mD = aD(1497);
    class kD extends cD.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(DD) {
          window.adsbygoogle.push(DD)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, mD.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new kD
      }
      playVideoAd(DD, ED) {
        console.log("playPreroll requested");
        let aD = !1;
        const cD = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), aD = !0, DD()
        }), 3e3);
        window.adBreak({
          type: "video_start" === ED ? "start" : "next",
          name: ED,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(cD), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: ED => {
            console.log("adBreakDone called", ED), clearTimeout(cD), aD || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), DD())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);