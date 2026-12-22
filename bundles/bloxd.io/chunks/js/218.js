export const id = 218;
export const ids = [218];
export const modules = {
  10542: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AdsenseForGamesSdkAdaptor: () => ck
    });
    var Qk = Gk(1715),
      hk = Gk(1403);
    class ck extends Qk.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(kk) {
          window.adsbygoogle.push(kk)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, hk.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new ck
      }
      playVideoAd(kk, mk) {
        console.log("playPreroll requested");
        let Gk = !1;
        const Qk = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Gk = !0, kk()
        }), 3e3);
        window.adBreak({
          type: "video_start" === mk ? "start" : "next",
          name: mk,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Qk), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: mk => {
            console.log("adBreakDone called", mk), clearTimeout(Qk), Gk || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), kk())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);