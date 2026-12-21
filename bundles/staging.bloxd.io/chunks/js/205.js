export const id = 205;
export const ids = [205];
export const modules = {
  10288: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AdsenseForGamesSdkAdaptor: () => pE
    });
    var uE = XE(1810),
      OE = XE(1502);
    class pE extends uE.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(EE) {
          window.adsbygoogle.push(EE)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, OE.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new pE
      }
      playVideoAd(EE, mE) {
        console.log("playPreroll requested");
        let XE = !1;
        const uE = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), XE = !0, EE()
        }), 3e3);
        window.adBreak({
          type: "video_start" === mE ? "start" : "next",
          name: mE,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(uE), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: mE => {
            console.log("adBreakDone called", mE), clearTimeout(uE), XE || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), EE())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);