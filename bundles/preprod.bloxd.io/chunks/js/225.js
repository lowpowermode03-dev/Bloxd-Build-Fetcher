export const id = 225;
export const ids = [225];
export const modules = {
  11257: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AdsenseForGamesSdkAdaptor: () => Om
    });
    var am = Qm(1741),
      Xm = Qm(1438);
    class Om extends am.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(mm) {
          window.adsbygoogle.push(mm)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Xm.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Om
      }
      playVideoAd(mm, xm) {
        console.log("playPreroll requested");
        let Qm = !1;
        const am = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Qm = !0, mm()
        }), 3e3);
        window.adBreak({
          type: "video_start" === xm ? "start" : "next",
          name: xm,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(am), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: xm => {
            console.log("adBreakDone called", xm), clearTimeout(am), Qm || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), mm())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);