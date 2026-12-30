export const id = 219;
export const ids = [219];
export const modules = {
  11113: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdMsnAccountSdk: () => bw,
      MsnSdkAdaptor: () => tw
    });
    var sw = xw(1842),
      Kw = xw(1529),
      ow = xw(2551),
      vw = xw(7071),
      Ow = xw(476),
      Ww = xw(2549);
    const Sw = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Cw = null;

    function Hw() {
      return Cw ??= async function() {
        await (0, Kw.c)(Sw, {}, !1);
        for (let ww = 0; ww < 50 && !window.$msstart; ww++) await (0, Ow.O)(100)
      }(), Cw
    }
    class bw {
      constructor() {}
      static async setup() {
        if (null !== (0, Ww.b)()) return new bw;
        try {
          await Promise.race([Hw(), (0, Ow.O)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ww) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ww), null
        }
        return window.$msstart ? new bw : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ww = (0, Ww.b)();
        if (null !== ww) return ww;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ow.O)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (dw) {
          return "USER_NOT_CONSENTED" !== (null === dw || void 0 === dw ? void 0 : dw.code) && console.error("Failed to get the signed-in MSN Play player:", dw), null
        }
      }
      async signIn() {
        var ww;
        return null !== (ww = (0, Ww.b)()) && void 0 !== ww ? ww : await window.$msstart.signInAsync()
      }
      async iap() {
        var ww;
        await Hw();
        const dw = null === (ww = window.$msstart) || void 0 === ww ? void 0 : ww.iap;
        if (void 0 === dw) throw new Error("MSN Play's SDK has no in-app purchases");
        return dw
      }
    }
    const mw = 20,
      Dw = {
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
      Yw = {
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
    class tw extends sw.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Hw(), new tw
      }
      playVideoAd(ww, dw) {
        this.playVideoOrRewarded("video", ww, ww)
      }
      playRewarded(ww, dw) {
        this.playVideoOrRewarded("rewarded", ww, dw)
      }
      canShowBloxdAd(ww) {
        for (const dw in Yw)
          if (ww.adId in Yw[dw]) return !1;
        return !0
      }
      async renderBanner(ww) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,vw.b)(ww)}: msn placement is already showing so not requesting`);
        const dw = Yw[ww.adType][ww.adId];
        if ((0, Ow.J)(dw)) return void console.warn(`AD ${(0,vw.b)(ww)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const xw = [];
        for (const sw of dw)
          for (const ww of Dw[sw])
            if (ww.width <= window.innerWidth - 40 && ww.height <= window.innerHeight - 40) {
              const dw = {
                placement: sw,
                width: ww.width,
                height: ww.height
              };
              if (!xw.some((ww => nw(dw, ww)))) {
                xw.push(dw);
                break
              }
            } if (xw.length > 0) {
          console.log(`AD ${(0,vw.b)(ww)}: Attempting to show msn units: `, xw);
          const dw = xw.map((ww => `${ww.placement}:${ww.width}x${ww.height}`));
          for (const Kw of xw)(0, ow.e)(ww, "asked", Kw);
          const sw = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, vw.b)(ww),
            request: sw,
            renderPromise: window.$msstart.showDisplayAdsAsync(dw).then((() => {
              if (console.log(`AD ${(0,vw.b)(ww)}: Successfully request msn banner ad`), !sw.isBeingCleared)
                for (const dw of xw)(0, ow.e)(ww, "shown", dw)
            })).catch((dw => {
              console.log(`AD ${(0,vw.b)(ww)}: Error while requesting msn banner ad`, dw)
            }))
          }
        } else console.warn(`AD ${(0,vw.b)(ww)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ww) {
        null !== this.currentlyShowingBannerPlacement && (0, vw.b)(ww) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,vw.b)(ww)}: Attempting to clear msn banner ads for banner`, ww), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ww) {
          console.log("AD: Error while clearing all msn banner ads", ww)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ww, dw, xw) {
        const sw = dw => {
          console.error(`AD: Error while playing MSN ${ww} ad: `, dw), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), xw()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ww} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const xw = async () => {
            try {
              const xw = await window.$msstart.loadAdsAsync("rewarded" === ww),
                sw = await window.$msstart.showAdsAsync(xw.instanceId);
              this.clearAllBannerAds(), await sw.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ww} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), dw()
            } catch (xw) {
              sw(xw)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), xw()
        } else sw(`AD: Can't play MSN ${ww} ad because sdk is not loaded`)
      }
    }

    function Mw(ww) {
      let dw, xw;
      switch (ww.placement) {
        case "top":
          dw = (window.innerWidth - ww.width) / 2, xw = mw;
          break;
        case "right":
          dw = window.innerWidth - ww.width - mw, xw = window.innerHeight / 2 - ww.height / 2 - 10;
          break;
        case "left":
          dw = mw, xw = window.innerHeight / 2 - ww.height / 2 - 10
      }
      return {
        x1: dw,
        y1: xw,
        x2: dw + ww.width,
        y2: xw + ww.height
      }
    }

    function nw(ww, dw) {
      const xw = Mw(ww),
        sw = Mw(dw);
      return !(xw.x2 <= sw.x1 || sw.x2 <= xw.x1 || xw.y2 <= sw.y1 || sw.y2 <= xw.y1)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);