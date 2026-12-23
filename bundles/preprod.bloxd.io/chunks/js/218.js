export const id = 218;
export const ids = [218];
export const modules = {
  10536: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AdMobSdkAdaptor: () => UV
    });
    var kV = FV(1835),
      iV = FV(21),
      lV = FV(7234),
      fV = FV(2366),
      KV = FV(2394),
      yV = FV(940),
      IV = FV(10541),
      dV = FV(2005),
      XV = FV(2013),
      MV = FV(2008);

    function LV(VV, GV, FV) {
      try {
        (0, XV.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: VV,
          durationMs: (0, MV.e)(GV, yV.fb),
          ...void 0 !== FV && {
            elementValue: FV
          },
          ...(0, dV.e)()
        })
      } catch (kV) {
        console.error("App ad milestones failed:", kV)
      }
    }
    const jV = new Set(["busy", "unsupported", "notInApp"]);
    const RV = [];
    let eV = !1;

    function gV(VV) {
      const GV = RV.find((GV => GV.requestName === VV));
      void 0 === GV || GV.opened || (GV.opened = !0, LV("app_ad_opened", performance.now() - GV.requestedAtMs))
    }

    function YV(VV, GV, FV, kV, iV) {
      const lV = performance.now();
      queueMicrotask((() => {
        ! function(VV, GV, FV, kV, iV, lV) {
          LV("app_ad_requested", FV, VV), eV || (eV = !0, (0, fV.observeAppRequestProgress)(gV));
          const yV = {
            requestName: GV,
            requestedAtMs: FV,
            opened: !1
          };
          RV.push(yV);
          let IV = !1;
          const dV = () => {
            !IV && document.hidden && (IV = !0, LV("app_ad_hidden_proxy", performance.now() - FV))
          };
          document.addEventListener("visibilitychange", dV);
          let XV = "error";
          kV.then((VV => {
            XV = lV(VV), wV(yV, dV)
          }), (VV => {
            XV = function(VV) {
              return VV instanceof KV.b ? "timeout" === VV.code ? "timeout" : jV.has(VV.code) ? "refused" : "error" : "error"
            }(VV), wV(yV, dV)
          })), iV.finally((() => {
            LV("app_ad_closed", performance.now() - FV, XV)
          }))
        }(VV, GV, lV, FV, kV, iV)
      }))
    }

    function wV(VV, GV) {
      document.removeEventListener("visibilitychange", GV), RV.splice(RV.indexOf(VV), 1)
    }(0, IV.g)((function(VV) {
      return RV.some((GV => GV.opened || VV - GV.requestedAtMs < 15e3))
    }));
    var oV = FV(862),
      OV = FV(6499),
      tV = FV(2408);
    const qV = Math.random() < .25,
      AV = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      TV = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      cV = new Set(yV.c);
    class pV {
      constructor(VV) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [GV, FV] of Object.entries(VV)) void 0 !== FV && this.slotByPlacement.set(FV, GV)
      }
      requested(VV, GV) {
        GV ? this.report(VV, "load", "superseded", null) : this.lastEventAtMs.set(VV, performance.now())
      }
      closed(VV, GV) {
        GV && this.report(VV, "load", "closed", null)
      }
      answered(VV, GV, FV, kV) {
        let {
          answersLoad: iV,
          up: lV,
          tX: fV
        } = GV;
        if (!lV && !iV) return;
        let KV = "refresh";
        lV ? iV ? KV = "load" : fV && (KV = "hidden") : KV = "late";
        const yV = function(VV, GV) {
          var FV, kV;
          if (VV) return "filled";
          if (null === GV) return "other";
          if (AV.has(GV)) return "kept_dropped";
          const iV = null === (FV = TV.exec(GV)) || void 0 === FV || null === (kV = FV[1]) || void 0 === kV ? void 0 : kV.replaceAll("-", "_");
          return void 0 !== iV && cV.has(iV) ? iV : "other"
        }(FV, kV);
        this.report(VV, KV, yV, kV), this.lastEventAtMs.set(VV, performance.now())
      }
      report(VV, GV, kV, iV) {
        const lV = this.slotByPlacement.get(VV);
        var fV, KV;
        if (qV && void 0 !== lV) try {
          var IV;
          const LV = performance.now();
          (0, XV.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, MV.e)(LV - (null !== (IV = this.lastEventAtMs.get(VV)) && void 0 !== IV ? IV : LV), yV.fb),
            elementValue: `${lV}:${GV}:${kV}`,
            ...(0, dV.e)()
          }), null !== iV && "kept_dropped" !== kV && (fV = `${lV}_${kV}`, KV = iV, Promise.resolve().then((() => FV(2461))).then((VV => {
            let {
              reportClientError: GV
            } = VV;
            GV("app_banner", KV, fV, !1, 3)
          }), (VV => {
            console.warn("App banner answers: couldn't load the error reporter", VV)
          })))
        } catch (LV) {
          console.warn("App banner answers failed:", LV)
        }
      }
    }
    var aV = FV(5762),
      BV = FV(169),
      mV = FV(6077);

    function DV(VV, GV, FV, kV) {
      const iV = (VV + GV - FV) / 2,
        lV = FV >= kV ? (kV - FV) / 2 : BV.b.clamp(iV, 0, kV - FV);
      return BV.b.clamp(lV, Math.min(VV, GV - FV), Math.max(VV, GV - FV))
    }
    const CV = {
      mobileAndroid: {
        banners: {
          leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
          leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
          leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
          skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
          skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
          square_1: "ca-app-pub-5991928098122027/6381115670"
        },
        rewarded: "ca-app-pub-5991928098122027/5726886857",
        interstitial: "ca-app-pub-5991928098122027/1979213537"
      },
      mobileIos: {
        banners: {
          leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
          leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
          leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
          skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
          skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
          square_1: "ca-app-pub-5991928098122027/2468119924"
        },
        rewarded: "ca-app-pub-5991928098122027/5014392212",
        interstitial: "ca-app-pub-5991928098122027/4405533493"
      }
    };
    class UV extends kV.c {
      constructor(VV) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = CV[VV], this.answers = new pV(this.adUnitIds.banners), (0, fV.observeAppRequestProgress)((VV => {
          const GV = this.unsettledInterstitials[0];
          var FV;
          "ads.showInterstitial" !== VV || void 0 === GV || GV.opened || (GV.opened = !0, null === (FV = GV.onCovers) || void 0 === FV || FV.call(GV))
        })), fV.appBridge.on("ads.bannerStatus", (VV => {
          let {
            placementId: GV,
            shown: FV,
            error: kV
          } = VV;
          const iV = this.loadsAwaitingAnswer.delete(GV),
            lV = this.isPlacementUp(GV);
          if (this.answers.answered(GV, {
              answersLoad: iV,
              up: lV,
              tX: this.isPlacementKept(GV)
            }, FV, kV), !this.isPlacementUp(GV)) return iV && (0, tV.n)(FV), void console.debug(`AD ${GV}: AdMob banner report for a banner no longer up, ignored: shown=${FV} ${kV}`);
          const fV = !this.bannerFirstResponseSeen.has(GV);
          this.bannerFirstResponseSeen.add(GV), FV ? this.filledPlacements.add(GV) : (this.filledPlacements.delete(GV), this.dropKeptAdsOf(GV, kV)), fV ? ((0, tV.n)(FV), FV ? console.log(`AD ${GV}: AdMob banner loaded`) : console.warn(`AD ${GV}: AdMob banner failed to load: ${kV}`)) : FV || console.warn(`AD ${GV}: AdMob banner not shown after its first load: ${kV}`)
        }))
      }
      static async setup() {
        const VV = "mobileIos" === oV.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${VV}`), new UV(VV)
      }
      muteGameDuring(VV) {
        return this.fullScreenAdsInFlight++, iV.e.set({
          soundOnFromAd: !1
        }), VV.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (iV.e.set({
            soundOnFromAd: !0
          }), lV.b.recoverAudio())
        }))
      }
      playRewarded(VV, GV) {
        const FV = this.adUnitIds.rewarded,
          kV = fV.appBridge.request("ads.showRewarded", {
            placementId: FV
          });
        YV("rewarded", "ads.showRewarded", kV, this.muteGameDuring(kV).then((FV => {
          let {
            rewarded: kV
          } = FV;
          kV ? VV() : GV()
        }), (VV => {
          console.warn(`AD ${FV}: AdMob rewarded failed:`, VV), GV()
        })), (VV => {
          let {
            rewarded: GV
          } = VV;
          return GV ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(VV, GV, FV) {
        const kV = this.adUnitIds.interstitial,
          iV = {
            placementId: kV,
            onCovers: FV,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(iV);
        const lV = fV.appBridge.request("ads.showInterstitial", {
            placementId: kV
          }),
          KV = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(iV), 1)
          };
        lV.then(KV, KV);
        YV(GV, "ads.showInterstitial", lV, this.muteGameDuring(lV).then((() => {
          VV()
        }), (GV => {
          console.warn(`AD ${kV}: AdMob interstitial failed:`, GV), VV()
        })), (VV => {
          let {
            shown: GV
          } = VV;
          return GV ? "shown" : iV.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const VV = this.unsettledInterstitials.at(-1);
        if (void 0 === VV || VV.opened || !fV.appBridge.supports("ads", 3)) return;
        VV.skipped = !0;
        const {
          placementId: GV
        } = VV;
        fV.appBridge.request("ads.cancelFullScreenAd", {
          placementId: GV
        }).then((VV => {
          let {
            stopped: FV
          } = VV;
          console.log(`AD ${GV}: AdMob interstitial skipped, ${FV?"stopped loading":"already showing or settled"}`)
        }), (VV => {
          console.warn(`AD ${GV}: AdMob interstitial cancel failed:`, VV)
        }))
      }
      renderBanner(VV) {
        var GV;
        const FV = (0, OV.b)(VV),
          kV = this.adUnitIds.banners[FV];
        if (void 0 === kV) return;
        const iV = document.getElementById(VV.divId);
        if (!iV) return console.warn(`AD ${FV}: AdMob renderBanner called but div ${VV.divId} is not in DOM`), void this.clearKeptBanner(VV);
        const lV = iV.getBoundingClientRect(),
          KV = window.innerWidth,
          yV = window.innerHeight;
        if (0 === KV || 0 === yV) return console.warn(`AD ${FV}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(VV);
        const IV = (0, aV.f)(VV.alias, lV.width, lV.height);
        if (0 === IV.length) {
          console.log(`AD ${FV}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${lV.width}x${lV.height} slot`);
          const VV = this.bannerPlacementByBloxdId.get(FV);
          return void(void 0 !== VV && this.dropBanner(FV, VV))
        }
        const dV = this.bannerPlacementByBloxdId.get(FV) === kV,
          XV = this.keptBloxdIds.has(FV) && dV,
          MV = XV ? this.loadedUnitByBloxdId.get(FV) : void 0,
          LV = null !== (GV = IV.find((VV => VV.width === (null === MV || void 0 === MV ? void 0 : MV.width) && VV.height === MV.height))) && void 0 !== GV ? GV : IV[0],
          jV = function(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const iV = DV(VV.left, VV.right, GV.width, FV.width),
              lV = DV(VV.top, VV.bottom, GV.height, FV.height),
              fV = {
                left: iV,
                top: lV,
                right: iV + GV.width,
                bottom: lV + GV.height
              };
            return fV.left >= -1 && fV.top >= -1 && fV.right <= FV.width + 1 && fV.bottom <= FV.height + 1 ? (0, mV.g)(fV, GV.width * kV / 2, GV.height * kV / 2) : {
              left: BV.b.clamp(VV.left, 0, FV.width),
              top: BV.b.clamp(VV.top, 0, FV.height),
              right: BV.b.clamp(VV.right, 0, FV.width),
              bottom: BV.b.clamp(VV.bottom, 0, FV.height)
            }
          }(lV, LV, {
            width: KV,
            height: yV
          }, aV.b),
          RV = {
            x1: jV.left / KV * 100,
            y1: jV.top / yV * 100,
            x2: jV.right / KV * 100,
            y2: jV.bottom / yV * 100
          };
        this.keptBloxdIds.delete(FV), this.bannerPlacementByBloxdId.set(FV, kV), this.renderedDivByBloxdId.set(FV, VV.divId), this.loadedUnitByBloxdId.set(FV, LV), console.log(`AD ${FV}: AdMob renderBanner placementId=${kV}${XV?" (kept ad)":""} unit=${LV.width}x${LV.height} box=`, RV, "sizes=", IV), XV || (this.filledPlacements.delete(kV), this.answers.requested(kV, dV && this.loadsAwaitingAnswer.has(kV)), this.loadsAwaitingAnswer.add(kV), (0, tV.j)("site_sdk")), fV.appBridge.emit("ads.showBanner", {
          placementId: kV,
          ...RV,
          sizes: IV
        })
      }
      clearBanner(VV) {
        const GV = (0, OV.b)(VV),
          FV = this.bannerPlacementByBloxdId.get(GV);
        if (void 0 === FV) return;
        const kV = this.renderedDivByBloxdId.get(GV);
        kV === VV.divId ? (console.log(`AD ${GV}: AdMob clearBanner placementId=${FV}`), this.dropBanner(GV, FV)) : console.log(`AD ${GV}: AdMob clearBanner for ${VV.divId} ignored: the slot's banner is ${kV}'s`)
      }
      dropBanner(VV, GV) {
        this.answers.closed(GV, this.loadsAwaitingAnswer.has(GV)), this.bannerPlacementByBloxdId.delete(VV), this.renderedDivByBloxdId.delete(VV), this.loadedUnitByBloxdId.delete(VV), this.keptBloxdIds.delete(VV), this.bannerFirstResponseSeen.delete(GV), this.filledPlacements.delete(GV), fV.appBridge.emit("ads.hideBanner", {
          placementId: GV
        })
      }
      isBannerKept(VV) {
        return this.keptBloxdIds.has((0, OV.b)(VV))
      }
      hideKeepingBanner(VV) {
        const GV = (0, OV.b)(VV),
          FV = this.bannerPlacementByBloxdId.get(GV);
        return !(void 0 === FV || !this.filledPlacements.has(FV) || !fV.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(GV), console.log(`AD ${GV}: AdMob hides its banner, keeping the ad, placementId=${FV}`), fV.appBridge.emit("ads.hideBanner", {
          placementId: FV,
          keep: !0
        }), !0)
      }
      clearKeptBanner(VV) {
        const GV = (0, OV.b)(VV),
          FV = this.bannerPlacementByBloxdId.get(GV);
        this.keptBloxdIds.has(GV) && void 0 !== FV && (console.log(`AD ${GV}: AdMob drops its kept ad, placementId=${FV}`), this.dropBanner(GV, FV))
      }
      isPlacementKept(VV) {
        for (const GV of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(GV) === VV) return !0;
        return !1
      }
      isPlacementUp(VV) {
        for (const GV of this.bannerPlacementByBloxdId.values())
          if (GV === VV) return !0;
        return !1
      }
      dropKeptAdsOf(VV, GV) {
        for (const FV of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(FV) === VV && (console.log(`AD ${FV}: AdMob drops its kept ad (${GV}), placementId=${VV}`), this.dropBanner(FV, VV))
      }
      canShowBloxdAd(VV) {
        return !1
      }
    }
  },
  10541: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      g: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV) {
      return null !== kV && kV(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);