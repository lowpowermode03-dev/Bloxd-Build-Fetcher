export const id = 222;
export const ids = [222];
export const modules = {
  11386: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdMsnAccountSdk: () => nU,
      MsnSdkAdaptor: () => bU
    });
    var EU = aU(1840),
      cU = aU(1531),
      XU = aU(2448),
      dU = aU(7283),
      HU = aU(455),
      sU = aU(2441),
      hU = aU(1888);
    let DU = null;

    function vU() {
      return DU ??= AU(), DU
    }
    async function AU() {
      await (0, cU.d)("https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js", {}, !1);
      for (let UU = 0; UU < 50 && !window.$msstart; UU++) await (0, HU.N)(100)
    }
    class nU {
      constructor() {}
      static async setup() {
        if (null !== (0, sU.c)()) return new nU;
        try {
          await Promise.race([vU(), (0, HU.N)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (UU) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", UU), null
        }
        return window.$msstart ? new nU : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const UU = (0, sU.c)();
        if (null !== UU) return UU;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, HU.N)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (pU) {
          return (null === pU || void 0 === pU ? void 0 : pU.code) !== hU.F && console.error("Failed to get the signed-in MSN Play player:", pU), null
        }
      }
      async signIn() {
        var UU;
        return null !== (UU = (0, sU.c)()) && void 0 !== UU ? UU : await window.$msstart.signInAsync()
      }
      async iap() {
        var UU;
        await vU();
        const pU = null === (UU = window.$msstart) || void 0 === UU ? void 0 : UU.iap;
        if (void 0 === pU) throw new Error("MSN Play's SDK has no in-app purchases");
        return pU
      }
    }
    const MU = 20,
      KU = {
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
      VU = {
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
    class bU extends EU.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await vU(), new bU
      }
      playVideoAd(UU, pU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, pU) {
        this.playVideoOrRewarded("rewarded", UU, pU)
      }
      canShowBloxdAd(UU) {
        for (const pU in VU)
          if (UU.adId in VU[pU]) return !1;
        return !0
      }
      async renderBanner(UU) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,dU.c)(UU)}: msn placement is already showing so not requesting`);
        const pU = VU[UU.adType][UU.adId];
        if ((0, HU.I)(pU)) return void console.warn(`AD ${(0,dU.c)(UU)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const aU = [];
        for (const EU of pU)
          for (const UU of KU[EU])
            if (UU.width <= window.innerWidth - 40 && UU.height <= window.innerHeight - 40) {
              const pU = {
                placement: EU,
                width: UU.width,
                height: UU.height
              };
              if (!aU.some((UU => rU(pU, UU)))) {
                aU.push(pU);
                break
              }
            } if (aU.length > 0) {
          console.log(`AD ${(0,dU.c)(UU)}: Attempting to show msn units: `, aU);
          const pU = aU.map((UU => `${UU.placement}:${UU.width}x${UU.height}`));
          for (const cU of aU)(0, XU.d)(UU, "asked", cU);
          const EU = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, dU.c)(UU),
            request: EU,
            renderPromise: window.$msstart.showDisplayAdsAsync(pU).then((() => {
              if (console.log(`AD ${(0,dU.c)(UU)}: Successfully request msn banner ad`), !EU.isBeingCleared)
                for (const pU of aU)(0, XU.d)(UU, "shown", pU)
            })).catch((pU => {
              console.log(`AD ${(0,dU.c)(UU)}: Error while requesting msn banner ad`, pU)
            }))
          }
        } else console.warn(`AD ${(0,dU.c)(UU)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(UU) {
        null !== this.currentlyShowingBannerPlacement && (0, dU.c)(UU) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,dU.c)(UU)}: Attempting to clear msn banner ads for banner`, UU), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (UU) {
          console.log("AD: Error while clearing all msn banner ads", UU)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(UU, pU, aU) {
        const EU = pU => {
          console.error(`AD: Error while playing MSN ${UU} ad: `, pU), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), aU()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const aU = async () => {
            try {
              const aU = await window.$msstart.loadAdsAsync("rewarded" === UU),
                EU = await window.$msstart.showAdsAsync(aU.instanceId);
              this.clearAllBannerAds(), await EU.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), pU()
            } catch (aU) {
              EU(aU)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), aU()
        } else EU(`AD: Can't play MSN ${UU} ad because sdk is not loaded`)
      }
    }

    function CU(UU) {
      let pU, aU;
      switch (UU.placement) {
        case "top":
          pU = (window.innerWidth - UU.width) / 2, aU = MU;
          break;
        case "right":
          pU = window.innerWidth - UU.width - MU, aU = window.innerHeight / 2 - UU.height / 2 - 10;
          break;
        case "left":
          pU = MU, aU = window.innerHeight / 2 - UU.height / 2 - 10
      }
      return {
        x1: pU,
        y1: aU,
        x2: pU + UU.width,
        y2: aU + UU.height
      }
    }

    function rU(UU, pU) {
      const aU = CU(UU),
        EU = CU(pU);
      return !(aU.x2 <= EU.x1 || EU.x2 <= aU.x1 || aU.y2 <= EU.y1 || EU.y2 <= aU.y1)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);