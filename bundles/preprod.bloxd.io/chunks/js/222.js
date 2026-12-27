export const id = 222;
export const ids = [222];
export const modules = {
  11044: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AdsenseForGamesSdkAdaptor: () => GZ
    });
    var aZ = QZ(1752),
      sZ = QZ(1482);
    class GZ extends aZ.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ZZ) {
          window.adsbygoogle.push(ZZ)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, sZ.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new GZ
      }
      playVideoAd(ZZ, fZ) {
        console.log("playPreroll requested");
        let QZ = !1;
        const aZ = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), QZ = !0, ZZ()
        }), 3e3);
        window.adBreak({
          type: "video_start" === fZ ? "start" : "next",
          name: fZ,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(aZ), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: fZ => {
            console.log("adBreakDone called", fZ), clearTimeout(aZ), QZ || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ZZ())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);