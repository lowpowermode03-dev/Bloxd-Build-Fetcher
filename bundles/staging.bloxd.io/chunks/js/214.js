export const id = 214;
export const ids = [214];
export const modules = {
  10271: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdMsnAccountSdk: () => yI,
      MsnSdkAdaptor: () => cI
    });
    var AI = eI(1704),
      XI = eI(1420),
      aI = eI(6325),
      KI = eI(725),
      SI = eI(2271);
    const fI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let GI = null;

    function uI() {
      return GI ??= async function() {
        await (0, XI.b)(fI, {}, !1);
        for (let II = 0; II < 50 && !window.$msstart; II++) await (0, KI.L)(100)
      }(), GI
    }
    class yI {
      constructor() {}
      static async setup() {
        if (null !== (0, SI.b)()) return new yI;
        try {
          await Promise.race([uI(), (0, KI.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (II) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", II), null
        }
        return window.$msstart ? new yI : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const II = (0, SI.b)();
        if (null !== II) return II;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, KI.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (LI) {
          return "USER_NOT_CONSENTED" !== (null === LI || void 0 === LI ? void 0 : LI.code) && console.error("Failed to get the signed-in MSN Play player:", LI), null
        }
      }
      async signIn() {
        var II;
        return null !== (II = (0, SI.b)()) && void 0 !== II ? II : await window.$msstart.signInAsync()
      }
      async iap() {
        var II;
        await uI();
        const LI = null === (II = window.$msstart) || void 0 === II ? void 0 : II.iap;
        if (void 0 === LI) throw new Error("MSN Play's SDK has no in-app purchases");
        return LI
      }
    }
    const TI = 20,
      HI = {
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
      vI = {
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
    class cI extends AI.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await uI(), new cI
      }
      playVideoAd(II, LI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, LI) {
        this.playVideoOrRewarded("rewarded", II, LI)
      }
      canShowBloxdAd(II) {
        for (const LI in vI)
          if (II.adId in vI[LI]) return !1;
        return !0
      }
      async renderBanner(II) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,aI.b)(II)}: msn placement is already showing so not requesting`);
        const LI = vI[II.adType][II.adId];
        if ((0, KI.G)(LI)) return void console.warn(`AD ${(0,aI.b)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const eI = [];
        for (const AI of LI)
          for (const II of HI[AI])
            if (II.width <= window.innerWidth - 40 && II.height <= window.innerHeight - 40) {
              const LI = {
                placement: AI,
                width: II.width,
                height: II.height
              };
              if (!eI.some((II => BI(LI, II)))) {
                eI.push(LI);
                break
              }
            } if (eI.length > 0) {
          console.log(`AD ${(0,aI.b)(II)}: Attempting to show msn units: `, eI);
          const LI = eI.map((II => `${II.placement}:${II.width}x${II.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, aI.b)(II),
            renderPromise: window.$msstart.showDisplayAdsAsync(LI).then((() => {
              console.log(`AD ${(0,aI.b)(II)}: Successfully request msn banner ad`)
            })).catch((LI => {
              console.log(`AD ${(0,aI.b)(II)}: Error while requesting msn banner ad`, LI)
            }))
          }
        } else console.warn(`AD ${(0,aI.b)(II)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(II) {
        null !== this.currentlyShowingBannerPlacement && (0, aI.b)(II) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,aI.b)(II)}: Attempting to clear msn banner ads for banner`, II), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (II) {
          console.log("AD: Error while clearing all msn banner ads", II)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(II, LI, eI) {
        const AI = LI => {
          console.error(`AD: Error while playing MSN ${II} ad: `, LI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), eI()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const eI = async () => {
            try {
              const eI = await window.$msstart.loadAdsAsync("rewarded" === II),
                AI = await window.$msstart.showAdsAsync(eI.instanceId);
              this.clearAllBannerAds(), await AI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), LI()
            } catch (eI) {
              AI(eI)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), eI()
        } else AI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
      }
    }

    function JI(II) {
      let LI, eI;
      switch (II.placement) {
        case "top":
          LI = (window.innerWidth - II.width) / 2, eI = TI;
          break;
        case "right":
          LI = window.innerWidth - II.width - TI, eI = window.innerHeight / 2 - II.height / 2 - 10;
          break;
        case "left":
          LI = TI, eI = window.innerHeight / 2 - II.height / 2 - 10
      }
      return {
        x1: LI,
        y1: eI,
        x2: LI + II.width,
        y2: eI + II.height
      }
    }

    function BI(II, LI) {
      const eI = JI(II),
        AI = JI(LI);
      return !(eI.x2 <= AI.x1 || AI.x2 <= eI.x1 || eI.y2 <= AI.y1 || AI.y2 <= eI.y1)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);