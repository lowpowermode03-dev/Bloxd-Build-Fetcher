export const id = 219;
export const ids = [219];
export const modules = {
  11040: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdMsnAccountSdk: () => Wh,
      MsnSdkAdaptor: () => fh
    });
    var xh = Bh(1746),
      Vh = Bh(1436),
      kh = Bh(2347),
      Oh = Bh(6967),
      vh = Bh(419),
      Zh = Bh(2341);
    const Rh = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let nh = null;

    function oh() {
      return nh ??= async function() {
        await (0, Vh.c)(Rh, {}, !1);
        for (let hh = 0; hh < 50 && !window.$msstart; hh++) await (0, vh.P)(100)
      }(), nh
    }
    class Wh {
      constructor() {}
      static async setup() {
        if (null !== (0, Zh.b)()) return new Wh;
        try {
          await Promise.race([oh(), (0, vh.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (hh) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", hh), null
        }
        return window.$msstart ? new Wh : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const hh = (0, Zh.b)();
        if (null !== hh) return hh;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, vh.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (bh) {
          return "USER_NOT_CONSENTED" !== (null === bh || void 0 === bh ? void 0 : bh.code) && console.error("Failed to get the signed-in MSN Play player:", bh), null
        }
      }
      async signIn() {
        var hh;
        return null !== (hh = (0, Zh.b)()) && void 0 !== hh ? hh : await window.$msstart.signInAsync()
      }
      async iap() {
        var hh;
        await oh();
        const bh = null === (hh = window.$msstart) || void 0 === hh ? void 0 : hh.iap;
        if (void 0 === bh) throw new Error("MSN Play's SDK has no in-app purchases");
        return bh
      }
    }
    const Th = 20,
      Hh = {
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
      th = {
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
    class fh extends xh.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await oh(), new fh
      }
      playVideoAd(hh, bh) {
        this.playVideoOrRewarded("video", hh, hh)
      }
      playRewarded(hh, bh) {
        this.playVideoOrRewarded("rewarded", hh, bh)
      }
      canShowBloxdAd(hh) {
        for (const bh in th)
          if (hh.adId in th[bh]) return !1;
        return !0
      }
      async renderBanner(hh) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Oh.d)(hh)}: msn placement is already showing so not requesting`);
        const bh = th[hh.adType][hh.adId];
        if ((0, vh.K)(bh)) return void console.warn(`AD ${(0,Oh.d)(hh)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Bh = [];
        for (const xh of bh)
          for (const hh of Hh[xh])
            if (hh.width <= window.innerWidth - 40 && hh.height <= window.innerHeight - 40) {
              const bh = {
                placement: xh,
                width: hh.width,
                height: hh.height
              };
              if (!Bh.some((hh => Kh(bh, hh)))) {
                Bh.push(bh);
                break
              }
            } if (Bh.length > 0) {
          console.log(`AD ${(0,Oh.d)(hh)}: Attempting to show msn units: `, Bh);
          const bh = Bh.map((hh => `${hh.placement}:${hh.width}x${hh.height}`));
          for (const Vh of Bh)(0, kh.d)(hh, "asked", Vh);
          const xh = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Oh.d)(hh),
            request: xh,
            renderPromise: window.$msstart.showDisplayAdsAsync(bh).then((() => {
              if (console.log(`AD ${(0,Oh.d)(hh)}: Successfully request msn banner ad`), !xh.isBeingCleared)
                for (const bh of Bh)(0, kh.d)(hh, "shown", bh)
            })).catch((bh => {
              console.log(`AD ${(0,Oh.d)(hh)}: Error while requesting msn banner ad`, bh)
            }))
          }
        } else console.warn(`AD ${(0,Oh.d)(hh)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(hh) {
        null !== this.currentlyShowingBannerPlacement && (0, Oh.d)(hh) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Oh.d)(hh)}: Attempting to clear msn banner ads for banner`, hh), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (hh) {
          console.log("AD: Error while clearing all msn banner ads", hh)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(hh, bh, Bh) {
        const xh = bh => {
          console.error(`AD: Error while playing MSN ${hh} ad: `, bh), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Bh()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${hh} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Bh = async () => {
            try {
              const Bh = await window.$msstart.loadAdsAsync("rewarded" === hh),
                xh = await window.$msstart.showAdsAsync(Bh.instanceId);
              this.clearAllBannerAds(), await xh.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${hh} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), bh()
            } catch (Bh) {
              xh(Bh)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Bh()
        } else xh(`AD: Can't play MSN ${hh} ad because sdk is not loaded`)
      }
    }

    function Xh(hh) {
      let bh, Bh;
      switch (hh.placement) {
        case "top":
          bh = (window.innerWidth - hh.width) / 2, Bh = Th;
          break;
        case "right":
          bh = window.innerWidth - hh.width - Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10;
          break;
        case "left":
          bh = Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10
      }
      return {
        x1: bh,
        y1: Bh,
        x2: bh + hh.width,
        y2: Bh + hh.height
      }
    }

    function Kh(hh, bh) {
      const Bh = Xh(hh),
        xh = Xh(bh);
      return !(Bh.x2 <= xh.x1 || xh.x2 <= Bh.x1 || Bh.y2 <= xh.y1 || xh.y2 <= Bh.y1)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);