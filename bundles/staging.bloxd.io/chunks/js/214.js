export const id = 214;
export const ids = [214];
export const modules = {
  10505: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdMsnAccountSdk: () => jk,
      MsnSdkAdaptor: () => Xk
    });
    var Qk = Gk(1715),
      hk = Gk(1403),
      ck = Gk(6464),
      xk = Gk(745),
      Hk = Gk(2277);
    const Jk = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let dk = null;

    function Zk() {
      return dk ??= async function() {
        await (0, hk.d)(Jk, {}, !1);
        for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, xk.L)(100)
      }(), dk
    }
    class jk {
      constructor() {}
      static async setup() {
        if (null !== (0, Hk.d)()) return new jk;
        try {
          await Promise.race([Zk(), (0, xk.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (kk) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", kk), null
        }
        return window.$msstart ? new jk : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const kk = (0, Hk.d)();
        if (null !== kk) return kk;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xk.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (mk) {
          return "USER_NOT_CONSENTED" !== (null === mk || void 0 === mk ? void 0 : mk.code) && console.error("Failed to get the signed-in MSN Play player:", mk), null
        }
      }
      async signIn() {
        var kk;
        return null !== (kk = (0, Hk.d)()) && void 0 !== kk ? kk : await window.$msstart.signInAsync()
      }
      async iap() {
        var kk;
        await Zk();
        const mk = null === (kk = window.$msstart) || void 0 === kk ? void 0 : kk.iap;
        if (void 0 === mk) throw new Error("MSN Play's SDK has no in-app purchases");
        return mk
      }
    }
    const Mk = 20,
      nk = {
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
      ek = {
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
    class Xk extends Qk.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Zk(), new Xk
      }
      playVideoAd(kk, mk) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, mk) {
        this.playVideoOrRewarded("rewarded", kk, mk)
      }
      canShowBloxdAd(kk) {
        for (const mk in ek)
          if (kk.adId in ek[mk]) return !1;
        return !0
      }
      async renderBanner(kk) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,ck.c)(kk)}: msn placement is already showing so not requesting`);
        const mk = ek[kk.adType][kk.adId];
        if ((0, xk.F)(mk)) return void console.warn(`AD ${(0,ck.c)(kk)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Gk = [];
        for (const Qk of mk)
          for (const kk of nk[Qk])
            if (kk.width <= window.innerWidth - 40 && kk.height <= window.innerHeight - 40) {
              const mk = {
                placement: Qk,
                width: kk.width,
                height: kk.height
              };
              if (!Gk.some((kk => gk(mk, kk)))) {
                Gk.push(mk);
                break
              }
            } if (Gk.length > 0) {
          console.log(`AD ${(0,ck.c)(kk)}: Attempting to show msn units: `, Gk);
          const mk = Gk.map((kk => `${kk.placement}:${kk.width}x${kk.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, ck.c)(kk),
            renderPromise: window.$msstart.showDisplayAdsAsync(mk).then((() => {
              console.log(`AD ${(0,ck.c)(kk)}: Successfully request msn banner ad`)
            })).catch((mk => {
              console.log(`AD ${(0,ck.c)(kk)}: Error while requesting msn banner ad`, mk)
            }))
          }
        } else console.warn(`AD ${(0,ck.c)(kk)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(kk) {
        null !== this.currentlyShowingBannerPlacement && (0, ck.c)(kk) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,ck.c)(kk)}: Attempting to clear msn banner ads for banner`, kk), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (kk) {
          console.log("AD: Error while clearing all msn banner ads", kk)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(kk, mk, Gk) {
        const Qk = mk => {
          console.error(`AD: Error while playing MSN ${kk} ad: `, mk), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Gk()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Gk = async () => {
            try {
              const Gk = await window.$msstart.loadAdsAsync("rewarded" === kk),
                Qk = await window.$msstart.showAdsAsync(Gk.instanceId);
              this.clearAllBannerAds(), await Qk.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), mk()
            } catch (Gk) {
              Qk(Gk)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Gk()
        } else Qk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
      }
    }

    function Uk(kk) {
      let mk, Gk;
      switch (kk.placement) {
        case "top":
          mk = (window.innerWidth - kk.width) / 2, Gk = Mk;
          break;
        case "right":
          mk = window.innerWidth - kk.width - Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10;
          break;
        case "left":
          mk = Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10
      }
      return {
        x1: mk,
        y1: Gk,
        x2: mk + kk.width,
        y2: Gk + kk.height
      }
    }

    function gk(kk, mk) {
      const Gk = Uk(kk),
        Qk = Uk(mk);
      return !(Gk.x2 <= Qk.x1 || Qk.x2 <= Gk.x1 || Gk.y2 <= Qk.y1 || Qk.y2 <= Gk.y1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);