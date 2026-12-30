export const id = 220;
export const ids = [220];
export const modules = {
  11219: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdMsnAccountSdk: () => Fm,
      MsnSdkAdaptor: () => um
    });
    var am = Qm(1741),
      Xm = Qm(1438),
      Om = Qm(2381),
      nm = Qm(7129),
      gm = Qm(447),
      Ym = Qm(2374),
      cm = Qm(1796);
    const Km = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let ym = null;

    function em() {
      return ym ??= async function() {
        await (0, Xm.d)(Km, {}, !1);
        for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, gm.J)(100)
      }(), ym
    }
    class Fm {
      constructor() {}
      static async setup() {
        if (null !== (0, Ym.c)()) return new Fm;
        try {
          await Promise.race([em(), (0, gm.J)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (mm) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", mm), null
        }
        return window.$msstart ? new Fm : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const mm = (0, Ym.c)();
        if (null !== mm) return mm;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, gm.J)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (xm) {
          return (null === xm || void 0 === xm ? void 0 : xm.code) !== cm.K && console.error("Failed to get the signed-in MSN Play player:", xm), null
        }
      }
      async signIn() {
        var mm;
        return null !== (mm = (0, Ym.c)()) && void 0 !== mm ? mm : await window.$msstart.signInAsync()
      }
      async iap() {
        var mm;
        await em();
        const xm = null === (mm = window.$msstart) || void 0 === mm ? void 0 : mm.iap;
        if (void 0 === xm) throw new Error("MSN Play's SDK has no in-app purchases");
        return xm
      }
    }
    const bm = 20,
      Vm = {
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
      Dm = {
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
    class um extends am.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await em(), new um
      }
      playVideoAd(mm, xm) {
        this.playVideoOrRewarded("video", mm, mm)
      }
      playRewarded(mm, xm) {
        this.playVideoOrRewarded("rewarded", mm, xm)
      }
      canShowBloxdAd(mm) {
        for (const xm in Dm)
          if (mm.adId in Dm[xm]) return !1;
        return !0
      }
      async renderBanner(mm) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,nm.e)(mm)}: msn placement is already showing so not requesting`);
        const xm = Dm[mm.adType][mm.adId];
        if ((0, gm.F)(xm)) return void console.warn(`AD ${(0,nm.e)(mm)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Qm = [];
        for (const am of xm)
          for (const mm of Vm[am])
            if (mm.width <= window.innerWidth - 40 && mm.height <= window.innerHeight - 40) {
              const xm = {
                placement: am,
                width: mm.width,
                height: mm.height
              };
              if (!Qm.some((mm => tm(xm, mm)))) {
                Qm.push(xm);
                break
              }
            } if (Qm.length > 0) {
          console.log(`AD ${(0,nm.e)(mm)}: Attempting to show msn units: `, Qm);
          const xm = Qm.map((mm => `${mm.placement}:${mm.width}x${mm.height}`));
          for (const Xm of Qm)(0, Om.b)(mm, "asked", Xm);
          const am = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, nm.e)(mm),
            request: am,
            renderPromise: window.$msstart.showDisplayAdsAsync(xm).then((() => {
              if (console.log(`AD ${(0,nm.e)(mm)}: Successfully request msn banner ad`), !am.isBeingCleared)
                for (const xm of Qm)(0, Om.b)(mm, "shown", xm)
            })).catch((xm => {
              console.log(`AD ${(0,nm.e)(mm)}: Error while requesting msn banner ad`, xm)
            }))
          }
        } else console.warn(`AD ${(0,nm.e)(mm)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(mm) {
        null !== this.currentlyShowingBannerPlacement && (0, nm.e)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nm.e)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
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
      playVideoOrRewarded(mm, xm, Qm) {
        const am = xm => {
          console.error(`AD: Error while playing MSN ${mm} ad: `, xm), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Qm()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Qm = async () => {
            try {
              const Qm = await window.$msstart.loadAdsAsync("rewarded" === mm),
                am = await window.$msstart.showAdsAsync(Qm.instanceId);
              this.clearAllBannerAds(), await am.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), xm()
            } catch (Qm) {
              am(Qm)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Qm()
        } else am(`AD: Can't play MSN ${mm} ad because sdk is not loaded`)
      }
    }

    function Pm(mm) {
      let xm, Qm;
      switch (mm.placement) {
        case "top":
          xm = (window.innerWidth - mm.width) / 2, Qm = bm;
          break;
        case "right":
          xm = window.innerWidth - mm.width - bm, Qm = window.innerHeight / 2 - mm.height / 2 - 10;
          break;
        case "left":
          xm = bm, Qm = window.innerHeight / 2 - mm.height / 2 - 10
      }
      return {
        x1: xm,
        y1: Qm,
        x2: xm + mm.width,
        y2: Qm + mm.height
      }
    }

    function tm(mm, xm) {
      const Qm = Pm(mm),
        am = Pm(xm);
      return !(Qm.x2 <= am.x1 || am.x2 <= Qm.x1 || Qm.y2 <= am.y1 || am.y2 <= Qm.y1)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);