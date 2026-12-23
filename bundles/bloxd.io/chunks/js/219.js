export const id = 219;
export const ids = [219];
export const modules = {
  10553: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AdsenseForGamesSdkAdaptor: () => lV
    });
    var kV = FV(1835),
      iV = FV(1526);
    class lV extends kV.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
          window.adsbygoogle.push(VV)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, iV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new lV
      }
      playVideoAd(VV, GV) {
        console.log("playPreroll requested");
        let FV = !1;
        const kV = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FV = !0, VV()
        }), 3e3);
        window.adBreak({
          type: "video_start" === GV ? "start" : "next",
          name: GV,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(kV), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: GV => {
            console.log("adBreakDone called", GV), clearTimeout(kV), FV || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), VV())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);