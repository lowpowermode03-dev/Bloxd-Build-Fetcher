export const id = 217;
export const ids = [217];
export const modules = {
  10766: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdMsnAccountSdk: () => xt,
      MsnSdkAdaptor: () => it
    });
    var kt = Bt(1751),
      St = Bt(1427),
      Nt = Bt(6602),
      gt = Bt(467),
      Lt = Bt(2306);
    const Yt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Dt = null;

    function dt() {
      return Dt ??= async function() {
        await (0, St.d)(Yt, {}, !1);
        for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, gt.I)(100)
      }(), Dt
    }
    class xt {
      constructor() {}
      static async setup() {
        if (null !== (0, Lt.d)()) return new xt;
        try {
          await Promise.race([dt(), (0, gt.I)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (tt) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
        }
        return window.$msstart ? new xt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const tt = (0, Lt.d)();
        if (null !== tt) return tt;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, gt.I)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (rt) {
          return "USER_NOT_CONSENTED" !== (null === rt || void 0 === rt ? void 0 : rt.code) && console.error("Failed to get the signed-in MSN Play player:", rt), null
        }
      }
      async signIn() {
        var tt;
        return null !== (tt = (0, Lt.d)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
      }
      async iap() {
        var tt;
        await dt();
        const rt = null === (tt = window.$msstart) || void 0 === tt ? void 0 : tt.iap;
        if (void 0 === rt) throw new Error("MSN Play's SDK has no in-app purchases");
        return rt
      }
    }
    const nt = 20,
      Ut = {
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
      Mt = {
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
    class it extends kt.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await dt(), new it
      }
      playVideoAd(tt, rt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, rt) {
        this.playVideoOrRewarded("rewarded", tt, rt)
      }
      canShowBloxdAd(tt) {
        for (const rt in Mt)
          if (tt.adId in Mt[rt]) return !1;
        return !0
      }
      async renderBanner(tt) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Nt.b)(tt)}: msn placement is already showing so not requesting`);
        const rt = Mt[tt.adType][tt.adId];
        if ((0, gt.D)(rt)) return void console.warn(`AD ${(0,Nt.b)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Bt = [];
        for (const kt of rt)
          for (const tt of Ut[kt])
            if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
              const rt = {
                placement: kt,
                width: tt.width,
                height: tt.height
              };
              if (!Bt.some((tt => ft(rt, tt)))) {
                Bt.push(rt);
                break
              }
            } if (Bt.length > 0) {
          console.log(`AD ${(0,Nt.b)(tt)}: Attempting to show msn units: `, Bt);
          const rt = Bt.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Nt.b)(tt),
            renderPromise: window.$msstart.showDisplayAdsAsync(rt).then((() => {
              console.log(`AD ${(0,Nt.b)(tt)}: Successfully request msn banner ad`)
            })).catch((rt => {
              console.log(`AD ${(0,Nt.b)(tt)}: Error while requesting msn banner ad`, rt)
            }))
          }
        } else console.warn(`AD ${(0,Nt.b)(tt)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(tt) {
        null !== this.currentlyShowingBannerPlacement && (0, Nt.b)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Nt.b)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (tt) {
          console.log("AD: Error while clearing all msn banner ads", tt)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(tt, rt, Bt) {
        const kt = rt => {
          console.error(`AD: Error while playing MSN ${tt} ad: `, rt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Bt()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Bt = async () => {
            try {
              const Bt = await window.$msstart.loadAdsAsync("rewarded" === tt),
                kt = await window.$msstart.showAdsAsync(Bt.instanceId);
              this.clearAllBannerAds(), await kt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), rt()
            } catch (Bt) {
              kt(Bt)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Bt()
        } else kt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
      }
    }

    function Wt(tt) {
      let rt, Bt;
      switch (tt.placement) {
        case "top":
          rt = (window.innerWidth - tt.width) / 2, Bt = nt;
          break;
        case "right":
          rt = window.innerWidth - tt.width - nt, Bt = window.innerHeight / 2 - tt.height / 2 - 10;
          break;
        case "left":
          rt = nt, Bt = window.innerHeight / 2 - tt.height / 2 - 10
      }
      return {
        x1: rt,
        y1: Bt,
        x2: rt + tt.width,
        y2: Bt + tt.height
      }
    }

    function ft(tt, rt) {
      const Bt = Wt(tt),
        kt = Wt(rt);
      return !(Bt.x2 <= kt.x1 || kt.x2 <= Bt.x1 || Bt.y2 <= kt.y1 || kt.y2 <= Bt.y1)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);