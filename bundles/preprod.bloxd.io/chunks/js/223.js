export const id = 223;
export const ids = [223];
export const modules = {
  11050: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AditudeSdkAdaptor: () => pZ
    });
    var aZ = QZ(1752),
      sZ = QZ(1482);
    const GZ = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class pZ extends aZ.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, sZ.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new pZ
      }
      playVideoAd(ZZ, fZ) {
        this.playVideoOrRewarded("video", ZZ, ZZ)
      }
      playRewarded(ZZ, fZ) {
        this.playVideoOrRewarded("rewarded", ZZ, fZ)
      }
      renderBanner(ZZ) {
        const fZ = this.getBaseDivId(ZZ.adId, ZZ.width, ZZ.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ZZ.divId,
            baseDivId: fZ
          }])
        }))
      }
      getBaseDivId(ZZ, fZ, QZ) {
        return `pb-slot-bloxdio-${fZ}-${QZ}${ZZ>1?`-${ZZ}`:""}`
      }
      playVideoOrRewarded(ZZ, fZ, QZ) {
        var aZ;
        let sZ = !1;
        const pZ = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", sZ = !0
          },
          yZ = (ZZ, fZ) => {
            console.error(`AD: Error while playing Aditude video ad: ${ZZ}:`, fZ), pZ(), QZ()
          };
        if (console.log(`AD: Requesting Aditude ${ZZ} ad`), void 0 === (null === (aZ = window.tude) || void 0 === aZ ? void 0 : aZ.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ZZ} ad playing`), void yZ("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: GZ[ZZ],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((QZ => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), QZ.on("playerClose", ((QZ, aZ) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ZZ} ad`), pZ(), fZ()
              })).on("adPrefetchError", ((ZZ, fZ) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), yZ("Prefetch error", fZ)
              })).on("adError", ((ZZ, fZ) => {
                console.log("AD: Inside Aditude player.on adError"), yZ("Generic error", fZ)
              }));
              const aZ = ZZ => {
                setTimeout((() => {
                  sZ || QZ.setVideoVolume(.5)
                }), ZZ)
              };
              aZ(500), aZ(1e3), aZ(1500), aZ(2e3)
            })).catch((ZZ => {
              yZ("Error occurred while requesting instream player", ZZ)
            }))
          } catch (QZ) {
            yZ("Failed to request instream player", QZ)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);