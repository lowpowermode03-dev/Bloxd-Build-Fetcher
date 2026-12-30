export const id = 224;
export const ids = [224];
export const modules = {
  11151: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AdsenseForGamesSdkAdaptor: () => ow
    });
    var sw = xw(1842),
      Kw = xw(1529);
    class ow extends sw.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ww) {
          window.adsbygoogle.push(ww)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Kw.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new ow
      }
      playVideoAd(ww, dw) {
        console.log("playPreroll requested");
        let xw = !1;
        const sw = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), xw = !0, ww()
        }), 3e3);
        window.adBreak({
          type: "video_start" === dw ? "start" : "next",
          name: dw,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(sw), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: dw => {
            console.log("adBreakDone called", dw), clearTimeout(sw), xw || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ww())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);