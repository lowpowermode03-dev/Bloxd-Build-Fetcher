export const id = 201;
export const ids = [201];
export const modules = {
  10260: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdMsnAccountSdk: () => IE,
      MsnSdkAdaptor: () => eE
    });
    var uE = XE(1810),
      OE = XE(1502),
      pE = XE(6513),
      lE = XE(756),
      UE = XE(2364);
    const DE = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let qE = null;

    function CE() {
      return qE ??= async function() {
        await (0, OE.e)(DE, {}, !1);
        for (let EE = 0; EE < 50 && !window.$msstart; EE++) await (0, lE.N)(100)
      }(), qE
    }
    class IE {
      constructor() {}
      static async setup() {
        if (null !== (0, UE.d)()) return new IE;
        try {
          await Promise.race([CE(), (0, lE.N)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (EE) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", EE), null
        }
        return window.$msstart ? new IE : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const EE = (0, UE.d)();
        if (null !== EE) return EE;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, lE.N)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (mE) {
          return "USER_NOT_CONSENTED" !== (null === mE || void 0 === mE ? void 0 : mE.code) && console.error("Failed to get the signed-in MSN Play player:", mE), null
        }
      }
      async signIn() {
        var EE;
        return null !== (EE = (0, UE.d)()) && void 0 !== EE ? EE : await window.$msstart.signInAsync()
      }
      async iap() {
        var EE;
        await CE();
        const mE = null === (EE = window.$msstart) || void 0 === EE ? void 0 : EE.iap;
        if (void 0 === mE) throw new Error("MSN Play's SDK has no in-app purchases");
        return mE
      }
    }
    const cE = 20,
      LE = {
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
      ME = {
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
    class eE extends uE.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await CE(), new eE
      }
      playVideoAd(EE, mE) {
        this.playVideoOrRewarded("video", EE, EE)
      }
      playRewarded(EE, mE) {
        this.playVideoOrRewarded("rewarded", EE, mE)
      }
      canShowBloxdAd(EE) {
        for (const mE in ME)
          if (EE.adId in ME[mE]) return !1;
        return !0
      }
      async renderBanner(EE) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,pE.e)(EE)}: msn placement is already showing so not requesting`);
        const mE = ME[EE.adType][EE.adId];
        if ((0, lE.H)(mE)) return void console.warn(`AD ${(0,pE.e)(EE)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const XE = [];
        for (const uE of mE)
          for (const EE of LE[uE])
            if (EE.width <= window.innerWidth - 40 && EE.height <= window.innerHeight - 40) {
              const mE = {
                placement: uE,
                width: EE.width,
                height: EE.height
              };
              if (!XE.some((EE => PE(mE, EE)))) {
                XE.push(mE);
                break
              }
            } if (XE.length > 0) {
          console.log(`AD ${(0,pE.e)(EE)}: Attempting to show msn units: `, XE);
          const mE = XE.map((EE => `${EE.placement}:${EE.width}x${EE.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, pE.e)(EE),
            renderPromise: window.$msstart.showDisplayAdsAsync(mE).then((() => {
              console.log(`AD ${(0,pE.e)(EE)}: Successfully request msn banner ad`)
            })).catch((mE => {
              console.log(`AD ${(0,pE.e)(EE)}: Error while requesting msn banner ad`, mE)
            }))
          }
        } else console.warn(`AD ${(0,pE.e)(EE)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(EE) {
        null !== this.currentlyShowingBannerPlacement && (0, pE.e)(EE) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,pE.e)(EE)}: Attempting to clear msn banner ads for banner`, EE), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (EE) {
          console.log("AD: Error while clearing all msn banner ads", EE)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(EE, mE, XE) {
        const uE = mE => {
          console.error(`AD: Error while playing MSN ${EE} ad: `, mE), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), XE()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${EE} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const XE = async () => {
            try {
              const XE = await window.$msstart.loadAdsAsync("rewarded" === EE),
                uE = await window.$msstart.showAdsAsync(XE.instanceId);
              this.clearAllBannerAds(), await uE.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${EE} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), mE()
            } catch (XE) {
              uE(XE)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), XE()
        } else uE(`AD: Can't play MSN ${EE} ad because sdk is not loaded`)
      }
    }

    function AE(EE) {
      let mE, XE;
      switch (EE.placement) {
        case "top":
          mE = (window.innerWidth - EE.width) / 2, XE = cE;
          break;
        case "right":
          mE = window.innerWidth - EE.width - cE, XE = window.innerHeight / 2 - EE.height / 2 - 10;
          break;
        case "left":
          mE = cE, XE = window.innerHeight / 2 - EE.height / 2 - 10
      }
      return {
        x1: mE,
        y1: XE,
        x2: mE + EE.width,
        y2: XE + EE.height
      }
    }

    function PE(EE, mE) {
      const XE = AE(EE),
        uE = AE(mE);
      return !(XE.x2 <= uE.x1 || uE.x2 <= XE.x1 || XE.y2 <= uE.y1 || uE.y2 <= XE.y1)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);