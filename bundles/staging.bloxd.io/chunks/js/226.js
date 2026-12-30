export const id = 226;
export const ids = [226];
export const modules = {
  11262: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AditudeSdkAdaptor: () => nm
    });
    var am = Qm(1741),
      Xm = Qm(1438);
    const Om = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class nm extends am.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Xm.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nm
      }
      playVideoAd(mm, xm) {
        this.playVideoOrRewarded("video", mm, mm)
      }
      playRewarded(mm, xm) {
        this.playVideoOrRewarded("rewarded", mm, xm)
      }
      renderBanner(mm) {
        const xm = this.getBaseDivId(mm.adId, mm.width, mm.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: mm.divId,
            baseDivId: xm
          }])
        }))
      }
      getBaseDivId(mm, xm, Qm) {
        return `pb-slot-bloxdio-${xm}-${Qm}${mm>1?`-${mm}`:""}`
      }
      playVideoOrRewarded(mm, xm, Qm) {
        var am;
        let Xm = !1;
        const nm = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Xm = !0
          },
          gm = (mm, xm) => {
            console.error(`AD: Error while playing Aditude video ad: ${mm}:`, xm), nm(), Qm()
          };
        if (console.log(`AD: Requesting Aditude ${mm} ad`), void 0 === (null === (am = window.tude) || void 0 === am ? void 0 : am.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${mm} ad playing`), void gm("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Om[mm],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Qm => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Qm.on("playerClose", ((Qm, am) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${mm} ad`), nm(), xm()
              })).on("adPrefetchError", ((mm, xm) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), gm("Prefetch error", xm)
              })).on("adError", ((mm, xm) => {
                console.log("AD: Inside Aditude player.on adError"), gm("Generic error", xm)
              }));
              const am = mm => {
                setTimeout((() => {
                  Xm || Qm.setVideoVolume(.5)
                }), mm)
              };
              am(500), am(1e3), am(1500), am(2e3)
            })).catch((mm => {
              gm("Error occurred while requesting instream player", mm)
            }))
          } catch (Qm) {
            gm("Failed to request instream player", Qm)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);