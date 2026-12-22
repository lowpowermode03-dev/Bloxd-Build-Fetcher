export const id = 218;
export const ids = [218];
export const modules = {
  10307: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AdsenseForGamesSdkAdaptor: () => aI
    });
    var AI = eI(1704),
      XI = eI(1420);
    class aI extends AI.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
          window.adsbygoogle.push(II)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, XI.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new aI
      }
      playVideoAd(II, LI) {
        console.log("playPreroll requested");
        let eI = !1;
        const AI = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), eI = !0, II()
        }), 3e3);
        window.adBreak({
          type: "video_start" === LI ? "start" : "next",
          name: LI,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(AI), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: LI => {
            console.log("adBreakDone called", LI), clearTimeout(AI), eI || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), II())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);