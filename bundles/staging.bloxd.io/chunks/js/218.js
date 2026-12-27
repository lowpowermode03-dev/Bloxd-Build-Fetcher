export const id = 218;
export const ids = [218];
export const modules = {
  11014: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdMsnAccountSdk: () => IZ,
      MsnSdkAdaptor: () => uZ
    });
    var aZ = QZ(1752),
      sZ = QZ(1482),
      GZ = QZ(6900),
      pZ = QZ(472),
      yZ = QZ(2321);
    const rZ = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let NZ = null;

    function gZ() {
      return NZ ??= async function() {
        await (0, sZ.b)(rZ, {}, !1);
        for (let ZZ = 0; ZZ < 50 && !window.$msstart; ZZ++) await (0, pZ.N)(100)
      }(), NZ
    }
    class IZ {
      constructor() {}
      static async setup() {
        if (null !== (0, yZ.d)()) return new IZ;
        try {
          await Promise.race([gZ(), (0, pZ.N)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ZZ) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ZZ), null
        }
        return window.$msstart ? new IZ : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ZZ = (0, yZ.d)();
        if (null !== ZZ) return ZZ;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pZ.N)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (fZ) {
          return "USER_NOT_CONSENTED" !== (null === fZ || void 0 === fZ ? void 0 : fZ.code) && console.error("Failed to get the signed-in MSN Play player:", fZ), null
        }
      }
      async signIn() {
        var ZZ;
        return null !== (ZZ = (0, yZ.d)()) && void 0 !== ZZ ? ZZ : await window.$msstart.signInAsync()
      }
      async iap() {
        var ZZ;
        await gZ();
        const fZ = null === (ZZ = window.$msstart) || void 0 === ZZ ? void 0 : ZZ.iap;
        if (void 0 === fZ) throw new Error("MSN Play's SDK has no in-app purchases");
        return fZ
      }
    }
    const CZ = 20,
      KZ = {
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
      vZ = {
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
    class uZ extends aZ.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await gZ(), new uZ
      }
      playVideoAd(ZZ, fZ) {
        this.playVideoOrRewarded("video", ZZ, ZZ)
      }
      playRewarded(ZZ, fZ) {
        this.playVideoOrRewarded("rewarded", ZZ, fZ)
      }
      canShowBloxdAd(ZZ) {
        for (const fZ in vZ)
          if (ZZ.adId in vZ[fZ]) return !1;
        return !0
      }
      async renderBanner(ZZ) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,GZ.b)(ZZ)}: msn placement is already showing so not requesting`);
        const fZ = vZ[ZZ.adType][ZZ.adId];
        if ((0, pZ.I)(fZ)) return void console.warn(`AD ${(0,GZ.b)(ZZ)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const QZ = [];
        for (const aZ of fZ)
          for (const ZZ of KZ[aZ])
            if (ZZ.width <= window.innerWidth - 40 && ZZ.height <= window.innerHeight - 40) {
              const fZ = {
                placement: aZ,
                width: ZZ.width,
                height: ZZ.height
              };
              if (!QZ.some((ZZ => zZ(fZ, ZZ)))) {
                QZ.push(fZ);
                break
              }
            } if (QZ.length > 0) {
          console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to show msn units: `, QZ);
          const fZ = QZ.map((ZZ => `${ZZ.placement}:${ZZ.width}x${ZZ.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, GZ.b)(ZZ),
            renderPromise: window.$msstart.showDisplayAdsAsync(fZ).then((() => {
              console.log(`AD ${(0,GZ.b)(ZZ)}: Successfully request msn banner ad`)
            })).catch((fZ => {
              console.log(`AD ${(0,GZ.b)(ZZ)}: Error while requesting msn banner ad`, fZ)
            }))
          }
        } else console.warn(`AD ${(0,GZ.b)(ZZ)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ZZ) {
        null !== this.currentlyShowingBannerPlacement && (0, GZ.b)(ZZ) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to clear msn banner ads for banner`, ZZ), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ZZ) {
          console.log("AD: Error while clearing all msn banner ads", ZZ)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ZZ, fZ, QZ) {
        const aZ = fZ => {
          console.error(`AD: Error while playing MSN ${ZZ} ad: `, fZ), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), QZ()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const QZ = async () => {
            try {
              const QZ = await window.$msstart.loadAdsAsync("rewarded" === ZZ),
                aZ = await window.$msstart.showAdsAsync(QZ.instanceId);
              this.clearAllBannerAds(), await aZ.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), fZ()
            } catch (QZ) {
              aZ(QZ)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), QZ()
        } else aZ(`AD: Can't play MSN ${ZZ} ad because sdk is not loaded`)
      }
    }

    function qZ(ZZ) {
      let fZ, QZ;
      switch (ZZ.placement) {
        case "top":
          fZ = (window.innerWidth - ZZ.width) / 2, QZ = CZ;
          break;
        case "right":
          fZ = window.innerWidth - ZZ.width - CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10;
          break;
        case "left":
          fZ = CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10
      }
      return {
        x1: fZ,
        y1: QZ,
        x2: fZ + ZZ.width,
        y2: QZ + ZZ.height
      }
    }

    function zZ(ZZ, fZ) {
      const QZ = qZ(ZZ),
        aZ = qZ(fZ);
      return !(QZ.x2 <= aZ.x1 || aZ.x2 <= QZ.x1 || QZ.y2 <= aZ.y1 || aZ.y2 <= QZ.y1)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);