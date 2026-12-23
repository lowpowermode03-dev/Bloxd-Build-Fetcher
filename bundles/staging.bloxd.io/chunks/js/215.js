export const id = 215;
export const ids = [215];
export const modules = {
  10519: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdMsnAccountSdk: () => XV,
      MsnSdkAdaptor: () => RV
    });
    var kV = FV(1835),
      iV = FV(1526),
      lV = FV(6499),
      fV = FV(472),
      KV = FV(2404);
    const yV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let IV = null;

    function dV() {
      return IV ??= async function() {
        await (0, iV.e)(yV, {}, !1);
        for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, fV.J)(100)
      }(), IV
    }
    class XV {
      constructor() {}
      static async setup() {
        if (null !== (0, KV.d)()) return new XV;
        try {
          await Promise.race([dV(), (0, fV.J)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (VV) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", VV), null
        }
        return window.$msstart ? new XV : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const VV = (0, KV.d)();
        if (null !== VV) return VV;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, fV.J)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (GV) {
          return "USER_NOT_CONSENTED" !== (null === GV || void 0 === GV ? void 0 : GV.code) && console.error("Failed to get the signed-in MSN Play player:", GV), null
        }
      }
      async signIn() {
        var VV;
        return null !== (VV = (0, KV.d)()) && void 0 !== VV ? VV : await window.$msstart.signInAsync()
      }
      async iap() {
        var VV;
        await dV();
        const GV = null === (VV = window.$msstart) || void 0 === VV ? void 0 : VV.iap;
        if (void 0 === GV) throw new Error("MSN Play's SDK has no in-app purchases");
        return GV
      }
    }
    const MV = 20,
      LV = {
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
      jV = {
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
    class RV extends kV.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await dV(), new RV
      }
      playVideoAd(VV, GV) {
        this.playVideoOrRewarded("video", VV, VV)
      }
      playRewarded(VV, GV) {
        this.playVideoOrRewarded("rewarded", VV, GV)
      }
      canShowBloxdAd(VV) {
        for (const GV in jV)
          if (VV.adId in jV[GV]) return !1;
        return !0
      }
      async renderBanner(VV) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,lV.b)(VV)}: msn placement is already showing so not requesting`);
        const GV = jV[VV.adType][VV.adId];
        if ((0, fV.E)(GV)) return void console.warn(`AD ${(0,lV.b)(VV)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const FV = [];
        for (const kV of GV)
          for (const VV of LV[kV])
            if (VV.width <= window.innerWidth - 40 && VV.height <= window.innerHeight - 40) {
              const GV = {
                placement: kV,
                width: VV.width,
                height: VV.height
              };
              if (!FV.some((VV => gV(GV, VV)))) {
                FV.push(GV);
                break
              }
            } if (FV.length > 0) {
          console.log(`AD ${(0,lV.b)(VV)}: Attempting to show msn units: `, FV);
          const GV = FV.map((VV => `${VV.placement}:${VV.width}x${VV.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, lV.b)(VV),
            renderPromise: window.$msstart.showDisplayAdsAsync(GV).then((() => {
              console.log(`AD ${(0,lV.b)(VV)}: Successfully request msn banner ad`)
            })).catch((GV => {
              console.log(`AD ${(0,lV.b)(VV)}: Error while requesting msn banner ad`, GV)
            }))
          }
        } else console.warn(`AD ${(0,lV.b)(VV)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(VV) {
        null !== this.currentlyShowingBannerPlacement && (0, lV.b)(VV) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,lV.b)(VV)}: Attempting to clear msn banner ads for banner`, VV), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (VV) {
          console.log("AD: Error while clearing all msn banner ads", VV)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(VV, GV, FV) {
        const kV = GV => {
          console.error(`AD: Error while playing MSN ${VV} ad: `, GV), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FV()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const FV = async () => {
            try {
              const FV = await window.$msstart.loadAdsAsync("rewarded" === VV),
                kV = await window.$msstart.showAdsAsync(FV.instanceId);
              this.clearAllBannerAds(), await kV.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), GV()
            } catch (FV) {
              kV(FV)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), FV()
        } else kV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
      }
    }

    function eV(VV) {
      let GV, FV;
      switch (VV.placement) {
        case "top":
          GV = (window.innerWidth - VV.width) / 2, FV = MV;
          break;
        case "right":
          GV = window.innerWidth - VV.width - MV, FV = window.innerHeight / 2 - VV.height / 2 - 10;
          break;
        case "left":
          GV = MV, FV = window.innerHeight / 2 - VV.height / 2 - 10
      }
      return {
        x1: GV,
        y1: FV,
        x2: GV + VV.width,
        y2: FV + VV.height
      }
    }

    function gV(VV, GV) {
      const FV = eV(VV),
        kV = eV(GV);
      return !(FV.x2 <= kV.x1 || kV.x2 <= FV.x1 || FV.y2 <= kV.y1 || kV.y2 <= FV.y1)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);