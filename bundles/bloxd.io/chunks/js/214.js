export const id = 214;
export const ids = [214];
export const modules = {
  10455: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdMsnAccountSdk: () => rF,
      MsnSdkAdaptor: () => GF
    });
    var EF = yF(1758),
      VF = yF(1437),
      UF = yF(6452),
      ZF = yF(698),
      pF = yF(2357);
    const uF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let HF = null;

    function NF() {
      return HF ??= async function() {
        await (0, VF.c)(uF, {}, !1);
        for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, ZF.M)(100)
      }(), HF
    }
    class rF {
      constructor() {}
      static async setup() {
        if (null !== (0, pF.c)()) return new rF;
        try {
          await Promise.race([NF(), (0, ZF.M)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (FF) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", FF), null
        }
        return window.$msstart ? new rF : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const FF = (0, pF.c)();
        if (null !== FF) return FF;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, ZF.M)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (LF) {
          return "USER_NOT_CONSENTED" !== (null === LF || void 0 === LF ? void 0 : LF.code) && console.error("Failed to get the signed-in MSN Play player:", LF), null
        }
      }
      async signIn() {
        var FF;
        return null !== (FF = (0, pF.c)()) && void 0 !== FF ? FF : await window.$msstart.signInAsync()
      }
      async iap() {
        var FF;
        await NF();
        const LF = null === (FF = window.$msstart) || void 0 === FF ? void 0 : FF.iap;
        if (void 0 === LF) throw new Error("MSN Play's SDK has no in-app purchases");
        return LF
      }
    }
    const AF = 20,
      CF = {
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
      JF = {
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
    class GF extends EF.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await NF(), new GF
      }
      playVideoAd(FF, LF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, LF) {
        this.playVideoOrRewarded("rewarded", FF, LF)
      }
      canShowBloxdAd(FF) {
        for (const LF in JF)
          if (FF.adId in JF[LF]) return !1;
        return !0
      }
      async renderBanner(FF) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,UF.b)(FF)}: msn placement is already showing so not requesting`);
        const LF = JF[FF.adType][FF.adId];
        if ((0, ZF.J)(LF)) return void console.warn(`AD ${(0,UF.b)(FF)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const yF = [];
        for (const EF of LF)
          for (const FF of CF[EF])
            if (FF.width <= window.innerWidth - 40 && FF.height <= window.innerHeight - 40) {
              const LF = {
                placement: EF,
                width: FF.width,
                height: FF.height
              };
              if (!yF.some((FF => bF(LF, FF)))) {
                yF.push(LF);
                break
              }
            } if (yF.length > 0) {
          console.log(`AD ${(0,UF.b)(FF)}: Attempting to show msn units: `, yF);
          const LF = yF.map((FF => `${FF.placement}:${FF.width}x${FF.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, UF.b)(FF),
            renderPromise: window.$msstart.showDisplayAdsAsync(LF).then((() => {
              console.log(`AD ${(0,UF.b)(FF)}: Successfully request msn banner ad`)
            })).catch((LF => {
              console.log(`AD ${(0,UF.b)(FF)}: Error while requesting msn banner ad`, LF)
            }))
          }
        } else console.warn(`AD ${(0,UF.b)(FF)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(FF) {
        null !== this.currentlyShowingBannerPlacement && (0, UF.b)(FF) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,UF.b)(FF)}: Attempting to clear msn banner ads for banner`, FF), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (FF) {
          console.log("AD: Error while clearing all msn banner ads", FF)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(FF, LF, yF) {
        const EF = LF => {
          console.error(`AD: Error while playing MSN ${FF} ad: `, LF), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), yF()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const yF = async () => {
            try {
              const yF = await window.$msstart.loadAdsAsync("rewarded" === FF),
                EF = await window.$msstart.showAdsAsync(yF.instanceId);
              this.clearAllBannerAds(), await EF.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), LF()
            } catch (yF) {
              EF(yF)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), yF()
        } else EF(`AD: Can't play MSN ${FF} ad because sdk is not loaded`)
      }
    }

    function eF(FF) {
      let LF, yF;
      switch (FF.placement) {
        case "top":
          LF = (window.innerWidth - FF.width) / 2, yF = AF;
          break;
        case "right":
          LF = window.innerWidth - FF.width - AF, yF = window.innerHeight / 2 - FF.height / 2 - 10;
          break;
        case "left":
          LF = AF, yF = window.innerHeight / 2 - FF.height / 2 - 10
      }
      return {
        x1: LF,
        y1: yF,
        x2: LF + FF.width,
        y2: yF + FF.height
      }
    }

    function bF(FF, LF) {
      const yF = eF(FF),
        EF = eF(LF);
      return !(yF.x2 <= EF.x1 || EF.x2 <= yF.x1 || yF.y2 <= EF.y1 || EF.y2 <= yF.y1)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);