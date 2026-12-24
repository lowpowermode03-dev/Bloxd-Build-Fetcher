export const id = 221;
export const ids = [221];
export const modules = {
  10817: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AdsenseForGamesSdkAdaptor: () => Wi
    });
    var ei = Ui(1764),
      Ri = Ui(1442);
    class Wi extends ei.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ii) {
          window.adsbygoogle.push(ii)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Ri.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Wi
      }
      playVideoAd(ii, ui) {
        console.log("playPreroll requested");
        let Ui = !1;
        const ei = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ui = !0, ii()
        }), 3e3);
        window.adBreak({
          type: "video_start" === ui ? "start" : "next",
          name: ui,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(ei), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: ui => {
            console.log("adBreakDone called", ui), clearTimeout(ei), Ui || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ii())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);