export const id = 223;
export const ids = [223];
export const modules = {
  11374: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AdMobSdkAdaptor: () => OK
    });
    var pK = iK(1785),
      aK = iK(26),
      AK = iK(7898),
      XK = iK(2380),
      VK = iK(2423),
      rK = iK(857),
      QK = iK(11378),
      WK = iK(2009),
      UK = iK(2014),
      vK = iK(2011);

    function sK(KK, wK, iK) {
      try {
        (0, UK.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: KK,
          durationMs: (0, vK.c)(wK, rK.Db),
          ...void 0 !== iK && {
            elementValue: iK
          },
          ...(0, WK.b)()
        })
      } catch (pK) {
        console.error("App ad milestones failed:", pK)
      }
    }
    const jK = new Set(["busy", "unsupported", "notInApp"]);
    const tK = [];
    let RK = !1;

    function cK(KK) {
      const wK = tK.find((wK => wK.requestName === KK));
      void 0 === wK || wK.opened || (wK.opened = !0, sK("app_ad_opened", performance.now() - wK.requestedAtMs))
    }

    function PK(KK, wK, iK, pK, aK) {
      const AK = performance.now();
      queueMicrotask((() => {
        ! function(KK, wK, iK, pK, aK, AK) {
          sK("app_ad_requested", iK, KK), RK || (RK = !0, (0, XK.observeAppRequestProgress)(cK));
          const rK = {
            requestName: wK,
            requestedAtMs: iK,
            opened: !1
          };
          tK.push(rK);
          let QK = !1;
          const WK = () => {
            !QK && document.hidden && (QK = !0, sK("app_ad_hidden_proxy", performance.now() - iK))
          };
          document.addEventListener("visibilitychange", WK);
          let UK = "error";
          pK.then((KK => {
            UK = AK(KK), uK(rK, WK)
          }), (KK => {
            UK = function(KK) {
              return KK instanceof VK.c ? "timeout" === KK.code ? "timeout" : jK.has(KK.code) ? "refused" : "error" : "error"
            }(KK), uK(rK, WK)
          })), aK.finally((() => {
            sK("app_ad_closed", performance.now() - iK, UK)
          }))
        }(KK, wK, AK, iK, pK, aK)
      }))
    }

    function uK(KK, wK) {
      document.removeEventListener("visibilitychange", wK), tK.splice(tK.indexOf(KK), 1)
    }(0, QK.g)((function(KK) {
      return tK.some((wK => wK.opened || KK - wK.requestedAtMs < 15e3))
    }));
    var YK = iK(775),
      qK = iK(7126),
      gK = iK(2467);
    const IK = Math.random() < .25,
      LK = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      HK = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      hK = new Set(rK.d);
    class NK {
      constructor(KK) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [wK, iK] of Object.entries(KK)) void 0 !== iK && this.slotByPlacement.set(iK, wK)
      }
      requested(KK, wK) {
        wK ? this.report(KK, "load", "superseded", null) : this.lastEventAtMs.set(KK, performance.now())
      }
      closed(KK, wK) {
        wK && this.report(KK, "load", "closed", null)
      }
      answered(KK, wK, iK, pK) {
        let {
          answersLoad: aK,
          up: AK,
          fU: XK
        } = wK;
        if (!AK && !aK) return;
        let VK = "refresh";
        AK ? aK ? VK = "load" : XK && (VK = "hidden") : VK = "late";
        const rK = function(KK, wK) {
          var iK, pK;
          if (KK) return "filled";
          if (null === wK) return "other";
          if (LK.has(wK)) return "kept_dropped";
          const aK = null === (iK = HK.exec(wK)) || void 0 === iK || null === (pK = iK[1]) || void 0 === pK ? void 0 : pK.replaceAll("-", "_");
          return void 0 !== aK && hK.has(aK) ? aK : "other"
        }(iK, pK);
        this.report(KK, VK, rK, pK), this.lastEventAtMs.set(KK, performance.now())
      }
      report(KK, wK, pK, aK) {
        const AK = this.slotByPlacement.get(KK);
        var XK, VK;
        if (IK && void 0 !== AK) try {
          var QK;
          const sK = performance.now();
          (0, UK.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, vK.c)(sK - (null !== (QK = this.lastEventAtMs.get(KK)) && void 0 !== QK ? QK : sK), rK.Db),
            elementValue: `${AK}:${wK}:${pK}`,
            ...(0, WK.b)()
          }), null !== aK && "kept_dropped" !== pK && (XK = `${AK}_${pK}`, VK = aK, Promise.resolve().then((() => iK(2512))).then((KK => {
            let {
              reportClientError: wK
            } = KK;
            wK("app_banner", VK, XK, !1, 3)
          }), (KK => {
            console.warn("App banner answers: couldn't load the error reporter", KK)
          })))
        } catch (sK) {
          console.warn("App banner answers failed:", sK)
        }
      }
    }
    var bK = iK(6369),
      CK = iK(146),
      DK = iK(6695);

    function JK(KK, wK, iK, pK) {
      const aK = (KK + wK - iK) / 2,
        AK = iK >= pK ? (pK - iK) / 2 : CK.b.clamp(aK, 0, pK - iK);
      return CK.b.clamp(AK, Math.min(KK, wK - iK), Math.max(KK, wK - iK))
    }
    const MK = {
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
    class OK extends pK.c {
      constructor(KK) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = MK[KK], this.answers = new NK(this.adUnitIds.banners), (0, XK.observeAppRequestProgress)((KK => {
          const wK = this.unsettledInterstitials[0];
          var iK;
          "ads.showInterstitial" !== KK || void 0 === wK || wK.opened || (wK.opened = !0, null === (iK = wK.onCovers) || void 0 === iK || iK.call(wK))
        })), XK.appBridge.on("ads.bannerStatus", (KK => {
          let {
            placementId: wK,
            shown: iK,
            error: pK
          } = KK;
          const aK = this.loadsAwaitingAnswer.delete(wK),
            AK = this.isPlacementUp(wK);
          if (this.answers.answered(wK, {
              answersLoad: aK,
              up: AK,
              fU: this.isPlacementKept(wK)
            }, iK, pK), !this.isPlacementUp(wK)) return aK && (0, gK.h)(iK), void console.debug(`AD ${wK}: AdMob banner report for a banner no longer up, ignored: shown=${iK} ${pK}`);
          const XK = !this.bannerFirstResponseSeen.has(wK);
          this.bannerFirstResponseSeen.add(wK), iK ? this.filledPlacements.add(wK) : (this.filledPlacements.delete(wK), this.dropKeptAdsOf(wK, pK)), XK ? ((0, gK.h)(iK), iK ? console.log(`AD ${wK}: AdMob banner loaded`) : console.warn(`AD ${wK}: AdMob banner failed to load: ${pK}`)) : iK || console.warn(`AD ${wK}: AdMob banner not shown after its first load: ${pK}`)
        }))
      }
      static async setup() {
        const KK = "mobileIos" === YK.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${KK}`), new OK(KK)
      }
      muteGameDuring(KK) {
        return this.fullScreenAdsInFlight++, aK.e.set({
          soundOnFromAd: !1
        }), KK.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (aK.e.set({
            soundOnFromAd: !0
          }), AK.c.recoverAudio())
        }))
      }
      playRewarded(KK, wK) {
        const iK = this.adUnitIds.rewarded,
          pK = XK.appBridge.request("ads.showRewarded", {
            placementId: iK
          });
        PK("rewarded", "ads.showRewarded", pK, this.muteGameDuring(pK).then((iK => {
          let {
            rewarded: pK
          } = iK;
          pK ? KK() : wK()
        }), (KK => {
          console.warn(`AD ${iK}: AdMob rewarded failed:`, KK), wK()
        })), (KK => {
          let {
            rewarded: wK
          } = KK;
          return wK ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(KK, wK, iK) {
        const pK = this.adUnitIds.interstitial,
          aK = {
            placementId: pK,
            onCovers: iK,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(aK);
        const AK = XK.appBridge.request("ads.showInterstitial", {
            placementId: pK
          }),
          VK = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(aK), 1)
          };
        AK.then(VK, VK);
        PK(wK, "ads.showInterstitial", AK, this.muteGameDuring(AK).then((() => {
          KK()
        }), (wK => {
          console.warn(`AD ${pK}: AdMob interstitial failed:`, wK), KK()
        })), (KK => {
          let {
            shown: wK
          } = KK;
          return wK ? "shown" : aK.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const KK = this.unsettledInterstitials.at(-1);
        if (void 0 === KK || KK.opened || !XK.appBridge.supports("ads", 3)) return;
        KK.skipped = !0;
        const {
          placementId: wK
        } = KK;
        XK.appBridge.request("ads.cancelFullScreenAd", {
          placementId: wK
        }).then((KK => {
          let {
            stopped: iK
          } = KK;
          console.log(`AD ${wK}: AdMob interstitial skipped, ${iK?"stopped loading":"already showing or settled"}`)
        }), (KK => {
          console.warn(`AD ${wK}: AdMob interstitial cancel failed:`, KK)
        }))
      }
      renderBanner(KK) {
        var wK;
        const iK = (0, qK.e)(KK),
          pK = this.adUnitIds.banners[iK];
        if (void 0 === pK) return;
        const aK = document.getElementById(KK.divId);
        if (!aK) return console.warn(`AD ${iK}: AdMob renderBanner called but div ${KK.divId} is not in DOM`), void this.clearKeptBanner(KK);
        const AK = aK.getBoundingClientRect(),
          VK = window.innerWidth,
          rK = window.innerHeight;
        if (0 === VK || 0 === rK) return console.warn(`AD ${iK}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(KK);
        const QK = (0, bK.f)(KK.alias, AK.width, AK.height);
        if (0 === QK.length) {
          console.log(`AD ${iK}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${AK.width}x${AK.height} slot`);
          const KK = this.bannerPlacementByBloxdId.get(iK);
          return void(void 0 !== KK && this.dropBanner(iK, KK))
        }
        const WK = this.bannerPlacementByBloxdId.get(iK) === pK,
          UK = this.keptBloxdIds.has(iK) && WK,
          vK = UK ? this.loadedUnitByBloxdId.get(iK) : void 0,
          sK = null !== (wK = QK.find((KK => KK.width === (null === vK || void 0 === vK ? void 0 : vK.width) && KK.height === vK.height))) && void 0 !== wK ? wK : QK[0],
          jK = function(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const aK = JK(KK.left, KK.right, wK.width, iK.width),
              AK = JK(KK.top, KK.bottom, wK.height, iK.height),
              XK = {
                left: aK,
                top: AK,
                right: aK + wK.width,
                bottom: AK + wK.height
              };
            return XK.left >= -1 && XK.top >= -1 && XK.right <= iK.width + 1 && XK.bottom <= iK.height + 1 ? (0, DK.i)(XK, wK.width * pK / 2, wK.height * pK / 2) : {
              left: CK.b.clamp(KK.left, 0, iK.width),
              top: CK.b.clamp(KK.top, 0, iK.height),
              right: CK.b.clamp(KK.right, 0, iK.width),
              bottom: CK.b.clamp(KK.bottom, 0, iK.height)
            }
          }(AK, sK, {
            width: VK,
            height: rK
          }, bK.c),
          tK = {
            x1: jK.left / VK * 100,
            y1: jK.top / rK * 100,
            x2: jK.right / VK * 100,
            y2: jK.bottom / rK * 100
          };
        this.keptBloxdIds.delete(iK), this.bannerPlacementByBloxdId.set(iK, pK), this.renderedDivByBloxdId.set(iK, KK.divId), this.loadedUnitByBloxdId.set(iK, sK), console.log(`AD ${iK}: AdMob renderBanner placementId=${pK}${UK?" (kept ad)":""} unit=${sK.width}x${sK.height} box=`, tK, "sizes=", QK), UK || (this.filledPlacements.delete(pK), this.answers.requested(pK, WK && this.loadsAwaitingAnswer.has(pK)), this.loadsAwaitingAnswer.add(pK), (0, gK.g)("site_sdk")), XK.appBridge.emit("ads.showBanner", {
          placementId: pK,
          ...tK,
          sizes: QK
        })
      }
      clearBanner(KK) {
        const wK = (0, qK.e)(KK),
          iK = this.bannerPlacementByBloxdId.get(wK);
        if (void 0 === iK) return;
        const pK = this.renderedDivByBloxdId.get(wK);
        pK === KK.divId ? (console.log(`AD ${wK}: AdMob clearBanner placementId=${iK}`), this.dropBanner(wK, iK)) : console.log(`AD ${wK}: AdMob clearBanner for ${KK.divId} ignored: the slot's banner is ${pK}'s`)
      }
      dropBanner(KK, wK) {
        this.answers.closed(wK, this.loadsAwaitingAnswer.has(wK)), this.bannerPlacementByBloxdId.delete(KK), this.renderedDivByBloxdId.delete(KK), this.loadedUnitByBloxdId.delete(KK), this.keptBloxdIds.delete(KK), this.bannerFirstResponseSeen.delete(wK), this.filledPlacements.delete(wK), XK.appBridge.emit("ads.hideBanner", {
          placementId: wK
        })
      }
      isBannerKept(KK) {
        return this.keptBloxdIds.has((0, qK.e)(KK))
      }
      hideKeepingBanner(KK) {
        const wK = (0, qK.e)(KK),
          iK = this.bannerPlacementByBloxdId.get(wK);
        return !(void 0 === iK || !this.filledPlacements.has(iK) || !XK.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(wK), console.log(`AD ${wK}: AdMob hides its banner, keeping the ad, placementId=${iK}`), XK.appBridge.emit("ads.hideBanner", {
          placementId: iK,
          keep: !0
        }), !0)
      }
      clearKeptBanner(KK) {
        const wK = (0, qK.e)(KK),
          iK = this.bannerPlacementByBloxdId.get(wK);
        this.keptBloxdIds.has(wK) && void 0 !== iK && (console.log(`AD ${wK}: AdMob drops its kept ad, placementId=${iK}`), this.dropBanner(wK, iK))
      }
      isPlacementKept(KK) {
        for (const wK of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(wK) === KK) return !0;
        return !1
      }
      isPlacementUp(KK) {
        for (const wK of this.bannerPlacementByBloxdId.values())
          if (wK === KK) return !0;
        return !1
      }
      dropKeptAdsOf(KK, wK) {
        for (const iK of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(iK) === KK && (console.log(`AD ${iK}: AdMob drops its kept ad (${wK}), placementId=${KK}`), this.dropBanner(iK, KK))
      }
      canShowBloxdAd(KK) {
        return !1
      }
    }
  },
  11378: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      g: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK) {
      return null !== pK && pK(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);