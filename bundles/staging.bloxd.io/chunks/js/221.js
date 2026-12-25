export const id = 221;
export const ids = [221];
export const modules = {
  10799: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AdsenseForGamesSdkAdaptor: () => Nt
    });
    var kt = Bt(1751),
      St = Bt(1427);
    class Nt extends kt.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
          window.adsbygoogle.push(tt)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, St.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Nt
      }
      playVideoAd(tt, rt) {
        console.log("playPreroll requested");
        let Bt = !1;
        const kt = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Bt = !0, tt()
        }), 3e3);
        window.adBreak({
          type: "video_start" === rt ? "start" : "next",
          name: rt,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(kt), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: rt => {
            console.log("adBreakDone called", rt), clearTimeout(kt), Bt || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), tt())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);