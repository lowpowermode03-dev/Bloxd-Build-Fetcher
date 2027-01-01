export const id = 222;
export const ids = [222];
export const modules = {
  11506: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdMsnAccountSdk: () => MC,
      MsnSdkAdaptor: () => JC
    });
    var IC = zC(1814),
      wC = zC(1519),
      cC = zC(2442),
      gC = zC(7287),
      yC = zC(467),
      kC = zC(2434),
      GC = zC(1865);
    let vC = null;

    function pC() {
      return vC ??= nC(), vC
    }
    async function nC() {
      await (0, wC.c)("https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js", {}, !1);
      for (let CC = 0; CC < 50 && !window.$msstart; CC++) await (0, yC.I)(100)
    }
    class MC {
      constructor() {}
      static async setup() {
        if (null !== (0, kC.e)()) return new MC;
        try {
          await Promise.race([pC(), (0, yC.I)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (CC) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", CC), null
        }
        return window.$msstart ? new MC : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const CC = (0, kC.e)();
        if (null !== CC) return CC;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, yC.I)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (FC) {
          return (null === FC || void 0 === FC ? void 0 : FC.code) !== GC.Q && console.error("Failed to get the signed-in MSN Play player:", FC), null
        }
      }
      async signIn() {
        var CC;
        return null !== (CC = (0, kC.e)()) && void 0 !== CC ? CC : await window.$msstart.signInAsync()
      }
      async iap() {
        var CC;
        await pC();
        const FC = null === (CC = window.$msstart) || void 0 === CC ? void 0 : CC.iap;
        if (void 0 === FC) throw new Error("MSN Play's SDK has no in-app purchases");
        return FC
      }
    }
    const NC = 20,
      iC = {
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
      tC = {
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
    class JC extends IC.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await pC(), new JC
      }
      playVideoAd(CC, FC) {
        this.playVideoOrRewarded("video", CC, CC)
      }
      playRewarded(CC, FC) {
        this.playVideoOrRewarded("rewarded", CC, FC)
      }
      canShowBloxdAd(CC) {
        for (const FC in tC)
          if (CC.adId in tC[FC]) return !1;
        return !0
      }
      async renderBanner(CC) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,gC.c)(CC)}: msn placement is already showing so not requesting`);
        const FC = tC[CC.adType][CC.adId];
        if ((0, yC.C)(FC)) return void console.warn(`AD ${(0,gC.c)(CC)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const zC = [];
        for (const IC of FC)
          for (const CC of iC[IC])
            if (CC.width <= window.innerWidth - 40 && CC.height <= window.innerHeight - 40) {
              const FC = {
                placement: IC,
                width: CC.width,
                height: CC.height
              };
              if (!zC.some((CC => UC(FC, CC)))) {
                zC.push(FC);
                break
              }
            } if (zC.length > 0) {
          console.log(`AD ${(0,gC.c)(CC)}: Attempting to show msn units: `, zC);
          const FC = zC.map((CC => `${CC.placement}:${CC.width}x${CC.height}`));
          for (const wC of zC)(0, cC.c)(CC, "asked", wC);
          const IC = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, gC.c)(CC),
            request: IC,
            renderPromise: window.$msstart.showDisplayAdsAsync(FC).then((() => {
              if (console.log(`AD ${(0,gC.c)(CC)}: Successfully request msn banner ad`), !IC.isBeingCleared)
                for (const FC of zC)(0, cC.c)(CC, "shown", FC)
            })).catch((FC => {
              console.log(`AD ${(0,gC.c)(CC)}: Error while requesting msn banner ad`, FC)
            }))
          }
        } else console.warn(`AD ${(0,gC.c)(CC)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(CC) {
        null !== this.currentlyShowingBannerPlacement && (0, gC.c)(CC) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,gC.c)(CC)}: Attempting to clear msn banner ads for banner`, CC), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (CC) {
          console.log("AD: Error while clearing all msn banner ads", CC)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(CC, FC, zC) {
        const IC = FC => {
          console.error(`AD: Error while playing MSN ${CC} ad: `, FC), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), zC()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const zC = async () => {
            try {
              const zC = await window.$msstart.loadAdsAsync("rewarded" === CC),
                IC = await window.$msstart.showAdsAsync(zC.instanceId);
              this.clearAllBannerAds(), await IC.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FC()
            } catch (zC) {
              IC(zC)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), zC()
        } else IC(`AD: Can't play MSN ${CC} ad because sdk is not loaded`)
      }
    }

    function fC(CC) {
      let FC, zC;
      switch (CC.placement) {
        case "top":
          FC = (window.innerWidth - CC.width) / 2, zC = NC;
          break;
        case "right":
          FC = window.innerWidth - CC.width - NC, zC = window.innerHeight / 2 - CC.height / 2 - 10;
          break;
        case "left":
          FC = NC, zC = window.innerHeight / 2 - CC.height / 2 - 10
      }
      return {
        x1: FC,
        y1: zC,
        x2: FC + CC.width,
        y2: zC + CC.height
      }
    }

    function UC(CC, FC) {
      const zC = fC(CC),
        IC = fC(FC);
      return !(zC.x2 <= IC.x1 || IC.x2 <= zC.x1 || zC.y2 <= IC.y1 || IC.y2 <= zC.y1)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);