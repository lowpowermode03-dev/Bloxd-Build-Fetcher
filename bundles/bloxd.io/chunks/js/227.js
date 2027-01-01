export const id = 227;
export const ids = [227];
export const modules = {
  11535: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AdsenseForGamesSdkAdaptor: () => cC
    });
    var IC = zC(1814),
      wC = zC(1519);
    class cC extends IC.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(CC) {
          window.adsbygoogle.push(CC)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, wC.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new cC
      }
      playVideoAd(CC, FC) {
        console.log("playPreroll requested");
        let zC = !1;
        const IC = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), zC = !0, CC()
        }), 3e3);
        window.adBreak({
          type: "video_start" === FC ? "start" : "next",
          name: FC,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(IC), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: FC => {
            console.log("adBreakDone called", FC), clearTimeout(IC), zC || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), CC())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);