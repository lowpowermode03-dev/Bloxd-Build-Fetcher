export const id = 219;
export const ids = [219];
export const modules = {
  11345: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdMsnAccountSdk: () => vK,
      MsnSdkAdaptor: () => RK
    });
    var pK = iK(1785),
      aK = iK(1465),
      AK = iK(2455),
      XK = iK(7126),
      VK = iK(430),
      rK = iK(2448);
    const QK = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let WK = null;

    function UK() {
      return WK ??= async function() {
        await (0, aK.b)(QK, {}, !1);
        for (let KK = 0; KK < 50 && !window.$msstart; KK++) await (0, VK.Q)(100)
      }(), WK
    }
    class vK {
      constructor() {}
      static async setup() {
        if (null !== (0, rK.e)()) return new vK;
        try {
          await Promise.race([UK(), (0, VK.Q)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (KK) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", KK), null
        }
        return window.$msstart ? new vK : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const KK = (0, rK.e)();
        if (null !== KK) return KK;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, VK.Q)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (wK) {
          return "USER_NOT_CONSENTED" !== (null === wK || void 0 === wK ? void 0 : wK.code) && console.error("Failed to get the signed-in MSN Play player:", wK), null
        }
      }
      async signIn() {
        var KK;
        return null !== (KK = (0, rK.e)()) && void 0 !== KK ? KK : await window.$msstart.signInAsync()
      }
      async iap() {
        var KK;
        await UK();
        const wK = null === (KK = window.$msstart) || void 0 === KK ? void 0 : KK.iap;
        if (void 0 === wK) throw new Error("MSN Play's SDK has no in-app purchases");
        return wK
      }
    }
    const sK = 20,
      jK = {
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
      tK = {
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
    class RK extends pK.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await UK(), new RK
      }
      playVideoAd(KK, wK) {
        this.playVideoOrRewarded("video", KK, KK)
      }
      playRewarded(KK, wK) {
        this.playVideoOrRewarded("rewarded", KK, wK)
      }
      canShowBloxdAd(KK) {
        for (const wK in tK)
          if (KK.adId in tK[wK]) return !1;
        return !0
      }
      async renderBanner(KK) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,XK.e)(KK)}: msn placement is already showing so not requesting`);
        const wK = tK[KK.adType][KK.adId];
        if ((0, VK.K)(wK)) return void console.warn(`AD ${(0,XK.e)(KK)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const iK = [];
        for (const pK of wK)
          for (const KK of jK[pK])
            if (KK.width <= window.innerWidth - 40 && KK.height <= window.innerHeight - 40) {
              const wK = {
                placement: pK,
                width: KK.width,
                height: KK.height
              };
              if (!iK.some((KK => PK(wK, KK)))) {
                iK.push(wK);
                break
              }
            } if (iK.length > 0) {
          console.log(`AD ${(0,XK.e)(KK)}: Attempting to show msn units: `, iK);
          const wK = iK.map((KK => `${KK.placement}:${KK.width}x${KK.height}`));
          for (const aK of iK)(0, AK.b)(KK, "asked", aK);
          const pK = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, XK.e)(KK),
            request: pK,
            renderPromise: window.$msstart.showDisplayAdsAsync(wK).then((() => {
              if (console.log(`AD ${(0,XK.e)(KK)}: Successfully request msn banner ad`), !pK.isBeingCleared)
                for (const wK of iK)(0, AK.b)(KK, "shown", wK)
            })).catch((wK => {
              console.log(`AD ${(0,XK.e)(KK)}: Error while requesting msn banner ad`, wK)
            }))
          }
        } else console.warn(`AD ${(0,XK.e)(KK)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(KK) {
        null !== this.currentlyShowingBannerPlacement && (0, XK.e)(KK) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,XK.e)(KK)}: Attempting to clear msn banner ads for banner`, KK), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (KK) {
          console.log("AD: Error while clearing all msn banner ads", KK)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(KK, wK, iK) {
        const pK = wK => {
          console.error(`AD: Error while playing MSN ${KK} ad: `, wK), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), iK()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${KK} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const iK = async () => {
            try {
              const iK = await window.$msstart.loadAdsAsync("rewarded" === KK),
                pK = await window.$msstart.showAdsAsync(iK.instanceId);
              this.clearAllBannerAds(), await pK.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${KK} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), wK()
            } catch (iK) {
              pK(iK)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), iK()
        } else pK(`AD: Can't play MSN ${KK} ad because sdk is not loaded`)
      }
    }

    function cK(KK) {
      let wK, iK;
      switch (KK.placement) {
        case "top":
          wK = (window.innerWidth - KK.width) / 2, iK = sK;
          break;
        case "right":
          wK = window.innerWidth - KK.width - sK, iK = window.innerHeight / 2 - KK.height / 2 - 10;
          break;
        case "left":
          wK = sK, iK = window.innerHeight / 2 - KK.height / 2 - 10
      }
      return {
        x1: wK,
        y1: iK,
        x2: wK + KK.width,
        y2: iK + KK.height
      }
    }

    function PK(KK, wK) {
      const iK = cK(KK),
        pK = cK(wK);
      return !(iK.x2 <= pK.x1 || pK.x2 <= iK.x1 || iK.y2 <= pK.y1 || pK.y2 <= iK.y1)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);