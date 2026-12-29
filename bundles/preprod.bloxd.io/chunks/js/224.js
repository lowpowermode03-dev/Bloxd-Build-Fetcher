export const id = 224;
export const ids = [224];
export const modules = {
  11083: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AdsenseForGamesSdkAdaptor: () => kh
    });
    var xh = Bh(1746),
      Vh = Bh(1436);
    class kh extends xh.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(hh) {
          window.adsbygoogle.push(hh)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Vh.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new kh
      }
      playVideoAd(hh, bh) {
        console.log("playPreroll requested");
        let Bh = !1;
        const xh = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Bh = !0, hh()
        }), 3e3);
        window.adBreak({
          type: "video_start" === bh ? "start" : "next",
          name: bh,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(xh), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: bh => {
            console.log("adBreakDone called", bh), clearTimeout(xh), Bh || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), hh())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);