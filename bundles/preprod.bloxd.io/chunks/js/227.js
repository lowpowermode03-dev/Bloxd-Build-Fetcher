export const id = 227;
export const ids = [227];
export const modules = {
  11426: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AdsenseForGamesSdkAdaptor: () => XU
    });
    var EU = aU(1840),
      cU = aU(1531);
    class XU extends EU.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(UU) {
          window.adsbygoogle.push(UU)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, cU.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new XU
      }
      playVideoAd(UU, pU) {
        console.log("playPreroll requested");
        let aU = !1;
        const EU = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), aU = !0, UU()
        }), 3e3);
        window.adBreak({
          type: "video_start" === pU ? "start" : "next",
          name: pU,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(EU), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: pU => {
            console.log("adBreakDone called", pU), clearTimeout(EU), aU || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), UU())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);