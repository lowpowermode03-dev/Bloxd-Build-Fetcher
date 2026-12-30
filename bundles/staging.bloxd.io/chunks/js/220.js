export const id = 220;
export const ids = [220];
export const modules = {
  11239: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdMsnAccountSdk: () => SD,
      MsnSdkAdaptor: () => VD
    });
    var cD = aD(1809),
      mD = aD(1497),
      kD = aD(2450),
      TD = aD(7200),
      vD = aD(433),
      nD = aD(2445),
      sD = aD(1862);
    const ID = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let uD = null;

    function yD() {
      return uD ??= async function() {
        await (0, mD.e)(ID, {}, !1);
        for (let DD = 0; DD < 50 && !window.$msstart; DD++) await (0, vD.S)(100)
      }(), uD
    }
    class SD {
      constructor() {}
      static async setup() {
        if (null !== (0, nD.e)()) return new SD;
        try {
          await Promise.race([yD(), (0, vD.S)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (DD) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", DD), null
        }
        return window.$msstart ? new SD : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const DD = (0, nD.e)();
        if (null !== DD) return DD;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, vD.S)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ED) {
          return (null === ED || void 0 === ED ? void 0 : ED.code) !== sD.M && console.error("Failed to get the signed-in MSN Play player:", ED), null
        }
      }
      async signIn() {
        var DD;
        return null !== (DD = (0, nD.e)()) && void 0 !== DD ? DD : await window.$msstart.signInAsync()
      }
      async iap() {
        var DD;
        await yD();
        const ED = null === (DD = window.$msstart) || void 0 === DD ? void 0 : DD.iap;
        if (void 0 === ED) throw new Error("MSN Play's SDK has no in-app purchases");
        return ED
      }
    }
    const CD = 20,
      FD = {
        top: [{
          width: 970,
          height: 250
        }, {
          width: 728,
          height: 90
        }, {
          width: 320,
          height: 50
        }],
        right: [{
          width: 300,
          height: 600
        }, {
          width: 160,
          height: 600
        }, {
          width: 300,
          height: 250
        }, {
          width: 320,
          height: 50
        }],
        left: [{
          width: 300,
          height: 600
        }, {
          width: 160,
          height: 600
        }, {
          width: 300,
          height: 250
        }, {
          width: 320,
          height: 50
        }]
      },
      jD = {
        leaderboard: {
          1: ["right", "left"],
          5: ["top", "left"]
        },
        square: {
          1: []
        },
        skyscraper: {
          2: []
        }
      };
    class VD extends cD.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await yD(), new VD
      }
      playVideoAd(DD, ED) {
        this.playVideoOrRewarded("video", DD, DD)
      }
      playRewarded(DD, ED) {
        this.playVideoOrRewarded("rewarded", DD, ED)
      }
      canShowBloxdAd(DD) {
        for (const ED in jD)
          if (DD.adId in jD[ED]) return !1;
        return !0
      }
      async renderBanner(DD) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,TD.c)(DD)}: msn placement is already showing so not requesting`);
        const ED = jD[DD.adType][DD.adId];
        if ((0, vD.L)(ED)) return void console.warn(`AD ${(0,TD.c)(DD)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const aD = [];
        for (const cD of ED)
          for (const DD of FD[cD])
            if (DD.width <= window.innerWidth - 40 && DD.height <= window.innerHeight - 40) {
              const ED = {
                placement: cD,
                width: DD.width,
                height: DD.height
              };
              if (!aD.some((DD => bD(ED, DD)))) {
                aD.push(ED);
                break
              }
            } if (aD.length > 0) {
          console.log(`AD ${(0,TD.c)(DD)}: Attempting to show msn units: `, aD);
          const ED = aD.map((DD => `${DD.placement}:${DD.width}x${DD.height}`));
          for (const mD of aD)(0, kD.c)(DD, "asked", mD);
          const cD = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, TD.c)(DD),
            request: cD,
            renderPromise: window.$msstart.showDisplayAdsAsync(ED).then((() => {
              if (console.log(`AD ${(0,TD.c)(DD)}: Successfully request msn banner ad`), !cD.isBeingCleared)
                for (const ED of aD)(0, kD.c)(DD, "shown", ED)
            })).catch((ED => {
              console.log(`AD ${(0,TD.c)(DD)}: Error while requesting msn banner ad`, ED)
            }))
          }
        } else console.warn(`AD ${(0,TD.c)(DD)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(DD) {
        null !== this.currentlyShowingBannerPlacement && (0, TD.c)(DD) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,TD.c)(DD)}: Attempting to clear msn banner ads for banner`, DD), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (DD) {
          console.log("AD: Error while clearing all msn banner ads", DD)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(DD, ED, aD) {
        const cD = ED => {
          console.error(`AD: Error while playing MSN ${DD} ad: `, ED), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), aD()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${DD} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const aD = async () => {
            try {
              const aD = await window.$msstart.loadAdsAsync("rewarded" === DD),
                cD = await window.$msstart.showAdsAsync(aD.instanceId);
              this.clearAllBannerAds(), await cD.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${DD} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ED()
            } catch (aD) {
              cD(aD)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), aD()
        } else cD(`AD: Can't play MSN ${DD} ad because sdk is not loaded`)
      }
    }

    function eD(DD) {
      let ED, aD;
      switch (DD.placement) {
        case "top":
          ED = (window.innerWidth - DD.width) / 2, aD = CD;
          break;
        case "right":
          ED = window.innerWidth - DD.width - CD, aD = window.innerHeight / 2 - DD.height / 2 - 10;
          break;
        case "left":
          ED = CD, aD = window.innerHeight / 2 - DD.height / 2 - 10
      }
      return {
        x1: ED,
        y1: aD,
        x2: ED + DD.width,
        y2: aD + DD.height
      }
    }

    function bD(DD, ED) {
      const aD = eD(DD),
        cD = eD(ED);
      return !(aD.x2 <= cD.x1 || cD.x2 <= aD.x1 || aD.y2 <= cD.y1 || cD.y2 <= aD.y1)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);