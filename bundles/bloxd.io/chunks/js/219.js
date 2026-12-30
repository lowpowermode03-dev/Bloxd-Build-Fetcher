export const id = 219;
export const ids = [219];
export const modules = {
  11219: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdMsnAccountSdk: () => bm,
      MsnSdkAdaptor: () => lm
    });
    var dm = Um(1754),
      xm = Um(1436),
      Am = Um(2413),
      Dm = Um(7100),
      Bm = Um(469),
      Pm = Um(2409);
    const Lm = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Fm = null;

    function hm() {
      return Fm ??= async function() {
        await (0, xm.e)(Lm, {}, !1);
        for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, Bm.P)(100)
      }(), Fm
    }
    class bm {
      constructor() {}
      static async setup() {
        if (null !== (0, Pm.c)()) return new bm;
        try {
          await Promise.race([hm(), (0, Bm.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (mm) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", mm), null
        }
        return window.$msstart ? new bm : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const mm = (0, Pm.c)();
        if (null !== mm) return mm;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Bm.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Hm) {
          return "USER_NOT_CONSENTED" !== (null === Hm || void 0 === Hm ? void 0 : Hm.code) && console.error("Failed to get the signed-in MSN Play player:", Hm), null
        }
      }
      async signIn() {
        var mm;
        return null !== (mm = (0, Pm.c)()) && void 0 !== mm ? mm : await window.$msstart.signInAsync()
      }
      async iap() {
        var mm;
        await hm();
        const Hm = null === (mm = window.$msstart) || void 0 === mm ? void 0 : mm.iap;
        if (void 0 === Hm) throw new Error("MSN Play's SDK has no in-app purchases");
        return Hm
      }
    }
    const am = 20,
      km = {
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
      Rm = {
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
    class lm extends dm.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await hm(), new lm
      }
      playVideoAd(mm, Hm) {
        this.playVideoOrRewarded("video", mm, mm)
      }
      playRewarded(mm, Hm) {
        this.playVideoOrRewarded("rewarded", mm, Hm)
      }
      canShowBloxdAd(mm) {
        for (const Hm in Rm)
          if (mm.adId in Rm[Hm]) return !1;
        return !0
      }
      async renderBanner(mm) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Dm.d)(mm)}: msn placement is already showing so not requesting`);
        const Hm = Rm[mm.adType][mm.adId];
        if ((0, Bm.L)(Hm)) return void console.warn(`AD ${(0,Dm.d)(mm)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Um = [];
        for (const dm of Hm)
          for (const mm of km[dm])
            if (mm.width <= window.innerWidth - 40 && mm.height <= window.innerHeight - 40) {
              const Hm = {
                placement: dm,
                width: mm.width,
                height: mm.height
              };
              if (!Um.some((mm => Nm(Hm, mm)))) {
                Um.push(Hm);
                break
              }
            } if (Um.length > 0) {
          console.log(`AD ${(0,Dm.d)(mm)}: Attempting to show msn units: `, Um);
          const Hm = Um.map((mm => `${mm.placement}:${mm.width}x${mm.height}`));
          for (const xm of Um)(0, Am.e)(mm, "asked", xm);
          const dm = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Dm.d)(mm),
            request: dm,
            renderPromise: window.$msstart.showDisplayAdsAsync(Hm).then((() => {
              if (console.log(`AD ${(0,Dm.d)(mm)}: Successfully request msn banner ad`), !dm.isBeingCleared)
                for (const Hm of Um)(0, Am.e)(mm, "shown", Hm)
            })).catch((Hm => {
              console.log(`AD ${(0,Dm.d)(mm)}: Error while requesting msn banner ad`, Hm)
            }))
          }
        } else console.warn(`AD ${(0,Dm.d)(mm)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(mm) {
        null !== this.currentlyShowingBannerPlacement && (0, Dm.d)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Dm.d)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (mm) {
          console.log("AD: Error while clearing all msn banner ads", mm)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(mm, Hm, Um) {
        const dm = Hm => {
          console.error(`AD: Error while playing MSN ${mm} ad: `, Hm), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Um()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Um = async () => {
            try {
              const Um = await window.$msstart.loadAdsAsync("rewarded" === mm),
                dm = await window.$msstart.showAdsAsync(Um.instanceId);
              this.clearAllBannerAds(), await dm.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Hm()
            } catch (Um) {
              dm(Um)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Um()
        } else dm(`AD: Can't play MSN ${mm} ad because sdk is not loaded`)
      }
    }

    function Im(mm) {
      let Hm, Um;
      switch (mm.placement) {
        case "top":
          Hm = (window.innerWidth - mm.width) / 2, Um = am;
          break;
        case "right":
          Hm = window.innerWidth - mm.width - am, Um = window.innerHeight / 2 - mm.height / 2 - 10;
          break;
        case "left":
          Hm = am, Um = window.innerHeight / 2 - mm.height / 2 - 10
      }
      return {
        x1: Hm,
        y1: Um,
        x2: Hm + mm.width,
        y2: Um + mm.height
      }
    }

    function Nm(mm, Hm) {
      const Um = Im(mm),
        dm = Im(Hm);
      return !(Um.x2 <= dm.x1 || dm.x2 <= Um.x1 || Um.y2 <= dm.y1 || dm.y2 <= Um.y1)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);