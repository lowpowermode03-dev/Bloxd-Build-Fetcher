export const id = 226;
export const ids = [226];
export const modules = {
  11411: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AdMobSdkAdaptor: () => GU
    });
    var EU = aU(1840),
      cU = aU(28),
      XU = aU(8e3),
      dU = aU(2395),
      HU = aU(2426),
      sU = aU(945),
      hU = aU(11416),
      DU = aU(2042),
      vU = aU(2052),
      AU = aU(2044);

    function nU(UU, pU, aU) {
      try {
        (0, vU.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: UU,
          durationMs: (0, AU.d)(pU, sU.Bb),
          ...void 0 !== aU && {
            elementValue: aU
          },
          ...(0, DU.d)()
        })
      } catch (EU) {
        console.error("App ad milestones failed:", EU)
      }
    }
    const MU = new Set(["busy", "unsupported", "notInApp"]);

    function KU(UU) {
      return UU instanceof HU.e ? "timeout" === UU.code ? "timeout" : MU.has(UU.code) ? "refused" : "error" : "error"
    }
    const VU = [];
    let bU = !1;

    function CU(UU) {
      const pU = VU.find((pU => pU.requestName === UU));
      void 0 === pU || pU.opened || (pU.opened = !0, nU("app_ad_opened", performance.now() - pU.requestedAtMs))
    }

    function rU(UU, pU, aU, EU, cU) {
      const XU = performance.now();
      queueMicrotask((() => {
        TU(UU, pU, XU, aU, EU, cU)
      }))
    }

    function TU(UU, pU, aU, EU, cU, XU) {
      nU("app_ad_requested", aU, UU), bU || (bU = !0, (0, dU.observeAppRequestProgress)(CU));
      const HU = {
        requestName: pU,
        requestedAtMs: aU,
        opened: !1
      };
      VU.push(HU);
      let sU = !1;
      const hU = () => {
        !sU && document.hidden && (sU = !0, nU("app_ad_hidden_proxy", performance.now() - aU))
      };
      document.addEventListener("visibilitychange", hU);
      let DU = "error";
      EU.then((UU => {
        DU = XU(UU), fU(HU, hU)
      }), (UU => {
        DU = KU(UU), fU(HU, hU)
      })), cU.finally((() => {
        nU("app_ad_closed", performance.now() - aU, DU)
      }))
    }

    function fU(UU, pU) {
      document.removeEventListener("visibilitychange", pU), VU.splice(VU.indexOf(UU), 1)
    }(0, hU.e)((function(UU) {
      return VU.some((pU => pU.opened || UU - pU.requestedAtMs < 15e3))
    }));
    var WU = aU(871),
      qU = aU(7283),
      lU = aU(2459);
    const RU = Math.random() < .25,
      FU = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      PU = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      IU = new Set(sU.e);

    function ZU(UU, pU) {
      var aU, EU;
      if (UU) return "filled";
      if (null === pU) return "other";
      if (FU.has(pU)) return "kept_dropped";
      const cU = null === (aU = PU.exec(pU)) || void 0 === aU || null === (EU = aU[1]) || void 0 === EU ? void 0 : EU.replaceAll("-", "_");
      return void 0 !== cU && IU.has(cU) ? cU : "other"
    }
    class xU {
      constructor(UU) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [pU, aU] of Object.entries(UU)) void 0 !== aU && this.slotByPlacement.set(aU, pU)
      }
      requested(UU, pU) {
        pU ? this.report(UU, "load", "superseded", null) : this.lastEventAtMs.set(UU, performance.now())
      }
      closed(UU, pU) {
        pU && this.report(UU, "load", "closed", null)
      }
      answered(UU, pU, aU, EU) {
        let {
          answersLoad: cU,
          up: XU,
          pA: dU
        } = pU;
        if (!XU && !cU) return;
        let HU = "refresh";
        XU ? cU ? HU = "load" : dU && (HU = "hidden") : HU = "late";
        const sU = ZU(aU, EU);
        this.report(UU, HU, sU, EU), this.lastEventAtMs.set(UU, performance.now())
      }
      report(UU, pU, EU, cU) {
        const XU = this.slotByPlacement.get(UU);
        var dU, HU;
        if (RU && void 0 !== XU) try {
          var hU;
          const nU = performance.now();
          (0, vU.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, AU.d)(nU - (null !== (hU = this.lastEventAtMs.get(UU)) && void 0 !== hU ? hU : nU), sU.Bb),
            elementValue: `${XU}:${pU}:${EU}`,
            ...(0, DU.d)()
          }), null !== cU && "kept_dropped" !== EU && (dU = `${XU}_${EU}`, HU = cU, Promise.resolve().then((() => aU(2526))).then((UU => {
            let {
              reportClientError: pU
            } = UU;
            pU("app_banner", HU, dU, !1, 3)
          }), (UU => {
            console.warn("App banner answers: couldn't load the error reporter", UU)
          })))
        } catch (nU) {
          console.warn("App banner answers failed:", nU)
        }
      }
    }
    var zU = aU(6521),
      BU = aU(153),
      uU = aU(6880);

    function YU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const cU = NU(UU.left, UU.right, pU.width, aU.width),
        XU = NU(UU.top, UU.bottom, pU.height, aU.height),
        dU = {
          left: cU,
          top: XU,
          right: cU + pU.width,
          bottom: XU + pU.height
        };
      return dU.left >= -1 && dU.top >= -1 && dU.right <= aU.width + 1 && dU.bottom <= aU.height + 1 ? (0, uU.h)(dU, pU.width * EU / 2, pU.height * EU / 2) : {
        left: BU.e.clamp(UU.left, 0, aU.width),
        top: BU.e.clamp(UU.top, 0, aU.height),
        right: BU.e.clamp(UU.right, 0, aU.width),
        bottom: BU.e.clamp(UU.bottom, 0, aU.height)
      }
    }

    function NU(UU, pU, aU, EU) {
      const cU = (UU + pU - aU) / 2,
        XU = aU >= EU ? (EU - aU) / 2 : BU.e.clamp(cU, 0, EU - aU);
      return BU.e.clamp(XU, Math.min(UU, pU - aU), Math.max(UU, pU - aU))
    }
    const LU = {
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
    class GU extends EU.e {
      constructor(UU) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = LU[UU], this.answers = new xU(this.adUnitIds.banners), (0, dU.observeAppRequestProgress)((UU => {
          const pU = this.unsettledInterstitials[0];
          var aU;
          "ads.showInterstitial" !== UU || void 0 === pU || pU.opened || (pU.opened = !0, null === (aU = pU.onCovers) || void 0 === aU || aU.call(pU))
        })), dU.appBridge.on("ads.bannerStatus", (UU => {
          let {
            placementId: pU,
            shown: aU,
            error: EU
          } = UU;
          const cU = this.loadsAwaitingAnswer.delete(pU),
            XU = this.isPlacementUp(pU);
          if (this.answers.answered(pU, {
              answersLoad: cU,
              up: XU,
              pA: this.isPlacementKept(pU)
            }, aU, EU), !this.isPlacementUp(pU)) return cU && (0, lU.g)(aU), void console.debug(`AD ${pU}: AdMob banner report for a banner no longer up, ignored: shown=${aU} ${EU}`);
          const dU = !this.bannerFirstResponseSeen.has(pU);
          this.bannerFirstResponseSeen.add(pU), aU ? this.filledPlacements.add(pU) : (this.filledPlacements.delete(pU), this.dropKeptAdsOf(pU, EU)), dU ? ((0, lU.g)(aU), aU ? console.log(`AD ${pU}: AdMob banner loaded`) : console.warn(`AD ${pU}: AdMob banner failed to load: ${EU}`)) : aU || console.warn(`AD ${pU}: AdMob banner not shown after its first load: ${EU}`)
        }))
      }
      static async setup() {
        const UU = "mobileIos" === WU.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${UU}`), new GU(UU)
      }
      muteGameDuring(UU) {
        return this.fullScreenAdsInFlight++, cU.e.set({
          soundOnFromAd: !1
        }), UU.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (cU.e.set({
            soundOnFromAd: !0
          }), XU.b.recoverAudio())
        }))
      }
      playRewarded(UU, pU) {
        const aU = this.adUnitIds.rewarded,
          EU = dU.appBridge.request("ads.showRewarded", {
            placementId: aU
          });
        rU("rewarded", "ads.showRewarded", EU, this.muteGameDuring(EU).then((aU => {
          let {
            rewarded: EU
          } = aU;
          EU ? UU() : pU()
        }), (UU => {
          console.warn(`AD ${aU}: AdMob rewarded failed:`, UU), pU()
        })), (UU => {
          let {
            rewarded: pU
          } = UU;
          return pU ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(UU, pU, aU) {
        const EU = this.adUnitIds.interstitial,
          cU = {
            placementId: EU,
            onCovers: aU,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(cU);
        const XU = dU.appBridge.request("ads.showInterstitial", {
            placementId: EU
          }),
          HU = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(cU), 1)
          };
        XU.then(HU, HU);
        rU(pU, "ads.showInterstitial", XU, this.muteGameDuring(XU).then((() => {
          UU()
        }), (pU => {
          console.warn(`AD ${EU}: AdMob interstitial failed:`, pU), UU()
        })), (UU => {
          let {
            shown: pU
          } = UU;
          return pU ? "shown" : cU.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const UU = this.unsettledInterstitials.at(-1);
        if (void 0 === UU || UU.opened || !dU.appBridge.supports("ads", 3)) return;
        UU.skipped = !0;
        const {
          placementId: pU
        } = UU;
        dU.appBridge.request("ads.cancelFullScreenAd", {
          placementId: pU
        }).then((UU => {
          let {
            stopped: aU
          } = UU;
          console.log(`AD ${pU}: AdMob interstitial skipped, ${aU?"stopped loading":"already showing or settled"}`)
        }), (UU => {
          console.warn(`AD ${pU}: AdMob interstitial cancel failed:`, UU)
        }))
      }
      renderBanner(UU) {
        var pU;
        const aU = (0, qU.c)(UU),
          EU = this.adUnitIds.banners[aU];
        if (void 0 === EU) return;
        const cU = document.getElementById(UU.divId);
        if (!cU) return console.warn(`AD ${aU}: AdMob renderBanner called but div ${UU.divId} is not in DOM`), void this.clearKeptBanner(UU);
        const XU = cU.getBoundingClientRect(),
          HU = window.innerWidth,
          sU = window.innerHeight;
        if (0 === HU || 0 === sU) return console.warn(`AD ${aU}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(UU);
        const hU = (0, zU.f)(UU.alias, XU.width, XU.height);
        if (0 === hU.length) {
          console.log(`AD ${aU}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${XU.width}x${XU.height} slot`);
          const UU = this.bannerPlacementByBloxdId.get(aU);
          return void(void 0 !== UU && this.dropBanner(aU, UU))
        }
        const DU = this.bannerPlacementByBloxdId.get(aU) === EU,
          vU = this.keptBloxdIds.has(aU) && DU,
          AU = vU ? this.loadedUnitByBloxdId.get(aU) : void 0,
          nU = null !== (pU = hU.find((UU => UU.width === (null === AU || void 0 === AU ? void 0 : AU.width) && UU.height === AU.height))) && void 0 !== pU ? pU : hU[0],
          MU = YU(XU, nU, {
            width: HU,
            height: sU
          }, zU.d),
          KU = {
            x1: MU.left / HU * 100,
            y1: MU.top / sU * 100,
            x2: MU.right / HU * 100,
            y2: MU.bottom / sU * 100
          };
        this.keptBloxdIds.delete(aU), this.bannerPlacementByBloxdId.set(aU, EU), this.renderedDivByBloxdId.set(aU, UU.divId), this.loadedUnitByBloxdId.set(aU, nU), console.log(`AD ${aU}: AdMob renderBanner placementId=${EU}${vU?" (kept ad)":""} unit=${nU.width}x${nU.height} box=`, KU, "sizes=", hU), vU || (this.filledPlacements.delete(EU), this.answers.requested(EU, DU && this.loadsAwaitingAnswer.has(EU)), this.loadsAwaitingAnswer.add(EU), (0, lU.e)("site_sdk")), dU.appBridge.emit("ads.showBanner", {
          placementId: EU,
          ...KU,
          sizes: hU
        })
      }
      clearBanner(UU) {
        const pU = (0, qU.c)(UU),
          aU = this.bannerPlacementByBloxdId.get(pU);
        if (void 0 === aU) return;
        const EU = this.renderedDivByBloxdId.get(pU);
        EU === UU.divId ? (console.log(`AD ${pU}: AdMob clearBanner placementId=${aU}`), this.dropBanner(pU, aU)) : console.log(`AD ${pU}: AdMob clearBanner for ${UU.divId} ignored: the slot's banner is ${EU}'s`)
      }
      dropBanner(UU, pU) {
        this.answers.closed(pU, this.loadsAwaitingAnswer.has(pU)), this.bannerPlacementByBloxdId.delete(UU), this.renderedDivByBloxdId.delete(UU), this.loadedUnitByBloxdId.delete(UU), this.keptBloxdIds.delete(UU), this.bannerFirstResponseSeen.delete(pU), this.filledPlacements.delete(pU), dU.appBridge.emit("ads.hideBanner", {
          placementId: pU
        })
      }
      isBannerKept(UU) {
        return this.keptBloxdIds.has((0, qU.c)(UU))
      }
      hideKeepingBanner(UU) {
        const pU = (0, qU.c)(UU),
          aU = this.bannerPlacementByBloxdId.get(pU);
        return !(void 0 === aU || !this.filledPlacements.has(aU) || !dU.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(pU), console.log(`AD ${pU}: AdMob hides its banner, keeping the ad, placementId=${aU}`), dU.appBridge.emit("ads.hideBanner", {
          placementId: aU,
          keep: !0
        }), !0)
      }
      clearKeptBanner(UU) {
        const pU = (0, qU.c)(UU),
          aU = this.bannerPlacementByBloxdId.get(pU);
        this.keptBloxdIds.has(pU) && void 0 !== aU && (console.log(`AD ${pU}: AdMob drops its kept ad, placementId=${aU}`), this.dropBanner(pU, aU))
      }
      isPlacementKept(UU) {
        for (const pU of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(pU) === UU) return !0;
        return !1
      }
      isPlacementUp(UU) {
        for (const pU of this.bannerPlacementByBloxdId.values())
          if (pU === UU) return !0;
        return !1
      }
      dropKeptAdsOf(UU, pU) {
        for (const aU of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(aU) === UU && (console.log(`AD ${aU}: AdMob drops its kept ad (${pU}), placementId=${UU}`), this.dropBanner(aU, UU))
      }
      canShowBloxdAd(UU) {
        return !1
      }
    }
  },
  11416: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU) {
      return null !== EU && EU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);