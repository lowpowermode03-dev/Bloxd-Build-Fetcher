export const id = 217;
export const ids = [217];
export const modules = {
  10787: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdMsnAccountSdk: () => Si,
      MsnSdkAdaptor: () => Xi
    });
    var ei = Ui(1764),
      Ri = Ui(1442),
      Wi = Ui(6790),
      mi = Ui(458),
      li = Ui(2356);
    const Gi = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Ii = null;

    function vi() {
      return Ii ??= async function() {
        await (0, Ri.b)(Gi, {}, !1);
        for (let ii = 0; ii < 50 && !window.$msstart; ii++) await (0, mi.I)(100)
      }(), Ii
    }
    class Si {
      constructor() {}
      static async setup() {
        if (null !== (0, li.d)()) return new Si;
        try {
          await Promise.race([vi(), (0, mi.I)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ii) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ii), null
        }
        return window.$msstart ? new Si : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ii = (0, li.d)();
        if (null !== ii) return ii;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, mi.I)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ui) {
          return "USER_NOT_CONSENTED" !== (null === ui || void 0 === ui ? void 0 : ui.code) && console.error("Failed to get the signed-in MSN Play player:", ui), null
        }
      }
      async signIn() {
        var ii;
        return null !== (ii = (0, li.d)()) && void 0 !== ii ? ii : await window.$msstart.signInAsync()
      }
      async iap() {
        var ii;
        await vi();
        const ui = null === (ii = window.$msstart) || void 0 === ii ? void 0 : ii.iap;
        if (void 0 === ui) throw new Error("MSN Play's SDK has no in-app purchases");
        return ui
      }
    }
    const Pi = 20,
      Di = {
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
      Zi = {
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
    class Xi extends ei.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await vi(), new Xi
      }
      playVideoAd(ii, ui) {
        this.playVideoOrRewarded("video", ii, ii)
      }
      playRewarded(ii, ui) {
        this.playVideoOrRewarded("rewarded", ii, ui)
      }
      canShowBloxdAd(ii) {
        for (const ui in Zi)
          if (ii.adId in Zi[ui]) return !1;
        return !0
      }
      async renderBanner(ii) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Wi.e)(ii)}: msn placement is already showing so not requesting`);
        const ui = Zi[ii.adType][ii.adId];
        if ((0, mi.C)(ui)) return void console.warn(`AD ${(0,Wi.e)(ii)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Ui = [];
        for (const ei of ui)
          for (const ii of Di[ei])
            if (ii.width <= window.innerWidth - 40 && ii.height <= window.innerHeight - 40) {
              const ui = {
                placement: ei,
                width: ii.width,
                height: ii.height
              };
              if (!Ui.some((ii => zi(ui, ii)))) {
                Ui.push(ui);
                break
              }
            } if (Ui.length > 0) {
          console.log(`AD ${(0,Wi.e)(ii)}: Attempting to show msn units: `, Ui);
          const ui = Ui.map((ii => `${ii.placement}:${ii.width}x${ii.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Wi.e)(ii),
            renderPromise: window.$msstart.showDisplayAdsAsync(ui).then((() => {
              console.log(`AD ${(0,Wi.e)(ii)}: Successfully request msn banner ad`)
            })).catch((ui => {
              console.log(`AD ${(0,Wi.e)(ii)}: Error while requesting msn banner ad`, ui)
            }))
          }
        } else console.warn(`AD ${(0,Wi.e)(ii)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ii) {
        null !== this.currentlyShowingBannerPlacement && (0, Wi.e)(ii) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Wi.e)(ii)}: Attempting to clear msn banner ads for banner`, ii), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ii) {
          console.log("AD: Error while clearing all msn banner ads", ii)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ii, ui, Ui) {
        const ei = ui => {
          console.error(`AD: Error while playing MSN ${ii} ad: `, ui), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ui()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ii} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Ui = async () => {
            try {
              const Ui = await window.$msstart.loadAdsAsync("rewarded" === ii),
                ei = await window.$msstart.showAdsAsync(Ui.instanceId);
              this.clearAllBannerAds(), await ei.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ii} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ui()
            } catch (Ui) {
              ei(Ui)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Ui()
        } else ei(`AD: Can't play MSN ${ii} ad because sdk is not loaded`)
      }
    }

    function Qi(ii) {
      let ui, Ui;
      switch (ii.placement) {
        case "top":
          ui = (window.innerWidth - ii.width) / 2, Ui = Pi;
          break;
        case "right":
          ui = window.innerWidth - ii.width - Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10;
          break;
        case "left":
          ui = Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10
      }
      return {
        x1: ui,
        y1: Ui,
        x2: ui + ii.width,
        y2: Ui + ii.height
      }
    }

    function zi(ii, ui) {
      const Ui = Qi(ii),
        ei = Qi(ui);
      return !(Ui.x2 <= ei.x1 || ei.x2 <= Ui.x1 || Ui.y2 <= ei.y1 || ei.y2 <= Ui.y1)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);