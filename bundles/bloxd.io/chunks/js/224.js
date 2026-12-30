export const id = 224;
export const ids = [224];
export const modules = {
  11265: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AdMobSdkAdaptor: () => BD
    });
    var cD = aD(1809),
      mD = aD(25),
      kD = aD(7880),
      TD = aD(2388),
      vD = aD(2429),
      nD = aD(875),
      sD = aD(11270),
      ID = aD(2048),
      uD = aD(2057),
      yD = aD(2053);

    function SD(DD, ED, aD) {
      try {
        (0, uD.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: DD,
          durationMs: (0, yD.c)(ED, nD.Kb),
          ...void 0 !== aD && {
            elementValue: aD
          },
          ...(0, ID.c)()
        })
      } catch (cD) {
        console.error("App ad milestones failed:", cD)
      }
    }
    const CD = new Set(["busy", "unsupported", "notInApp"]);
    const FD = [];
    let jD = !1;

    function VD(DD) {
      const ED = FD.find((ED => ED.requestName === DD));
      void 0 === ED || ED.opened || (ED.opened = !0, SD("app_ad_opened", performance.now() - ED.requestedAtMs))
    }

    function eD(DD, ED, aD, cD, mD) {
      const kD = performance.now();
      queueMicrotask((() => {
        ! function(DD, ED, aD, cD, mD, kD) {
          SD("app_ad_requested", aD, DD), jD || (jD = !0, (0, TD.observeAppRequestProgress)(VD));
          const nD = {
            requestName: ED,
            requestedAtMs: aD,
            opened: !1
          };
          FD.push(nD);
          let sD = !1;
          const ID = () => {
            !sD && document.hidden && (sD = !0, SD("app_ad_hidden_proxy", performance.now() - aD))
          };
          document.addEventListener("visibilitychange", ID);
          let uD = "error";
          cD.then((DD => {
            uD = kD(DD), bD(nD, ID)
          }), (DD => {
            uD = function(DD) {
              return DD instanceof vD.e ? "timeout" === DD.code ? "timeout" : CD.has(DD.code) ? "refused" : "error" : "error"
            }(DD), bD(nD, ID)
          })), mD.finally((() => {
            SD("app_ad_closed", performance.now() - aD, uD)
          }))
        }(DD, ED, kD, aD, cD, mD)
      }))
    }

    function bD(DD, ED) {
      document.removeEventListener("visibilitychange", ED), FD.splice(FD.indexOf(DD), 1)
    }(0, sD.e)((function(DD) {
      return FD.some((ED => ED.opened || DD - ED.requestedAtMs < 15e3))
    }));
    var WD = aD(806),
      wD = aD(7200),
      MD = aD(2466);
    const AD = Math.random() < .25,
      PD = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      ND = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      GD = new Set(nD.e);
    class tD {
      constructor(DD) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [ED, aD] of Object.entries(DD)) void 0 !== aD && this.slotByPlacement.set(aD, ED)
      }
      requested(DD, ED) {
        ED ? this.report(DD, "load", "superseded", null) : this.lastEventAtMs.set(DD, performance.now())
      }
      closed(DD, ED) {
        ED && this.report(DD, "load", "closed", null)
      }
      answered(DD, ED, aD, cD) {
        let {
          answersLoad: mD,
          up: kD,
          Dy: TD
        } = ED;
        if (!kD && !mD) return;
        let vD = "refresh";
        kD ? mD ? vD = "load" : TD && (vD = "hidden") : vD = "late";
        const nD = function(DD, ED) {
          var aD, cD;
          if (DD) return "filled";
          if (null === ED) return "other";
          if (PD.has(ED)) return "kept_dropped";
          const mD = null === (aD = ND.exec(ED)) || void 0 === aD || null === (cD = aD[1]) || void 0 === cD ? void 0 : cD.replaceAll("-", "_");
          return void 0 !== mD && GD.has(mD) ? mD : "other"
        }(aD, cD);
        this.report(DD, vD, nD, cD), this.lastEventAtMs.set(DD, performance.now())
      }
      report(DD, ED, cD, mD) {
        const kD = this.slotByPlacement.get(DD);
        var TD, vD;
        if (AD && void 0 !== kD) try {
          var sD;
          const SD = performance.now();
          (0, uD.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, yD.c)(SD - (null !== (sD = this.lastEventAtMs.get(DD)) && void 0 !== sD ? sD : SD), nD.Kb),
            elementValue: `${kD}:${ED}:${cD}`,
            ...(0, ID.c)()
          }), null !== mD && "kept_dropped" !== cD && (TD = `${kD}_${cD}`, vD = mD, Promise.resolve().then((() => aD(2536))).then((DD => {
            let {
              reportClientError: ED
            } = DD;
            ED("app_banner", vD, TD, !1, 3)
          }), (DD => {
            console.warn("App banner answers: couldn't load the error reporter", DD)
          })))
        } catch (SD) {
          console.warn("App banner answers failed:", SD)
        }
      }
    }
    var KD = aD(6402),
      HD = aD(148),
      QD = aD(6746);

    function rD(DD, ED, aD, cD) {
      const mD = (DD + ED - aD) / 2,
        kD = aD >= cD ? (cD - aD) / 2 : HD.c.clamp(mD, 0, cD - aD);
      return HD.c.clamp(kD, Math.min(DD, ED - aD), Math.max(DD, ED - aD))
    }
    const qD = {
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
    class BD extends cD.b {
      constructor(DD) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = qD[DD], this.answers = new tD(this.adUnitIds.banners), (0, TD.observeAppRequestProgress)((DD => {
          const ED = this.unsettledInterstitials[0];
          var aD;
          "ads.showInterstitial" !== DD || void 0 === ED || ED.opened || (ED.opened = !0, null === (aD = ED.onCovers) || void 0 === aD || aD.call(ED))
        })), TD.appBridge.on("ads.bannerStatus", (DD => {
          let {
            placementId: ED,
            shown: aD,
            error: cD
          } = DD;
          const mD = this.loadsAwaitingAnswer.delete(ED),
            kD = this.isPlacementUp(ED);
          if (this.answers.answered(ED, {
              answersLoad: mD,
              up: kD,
              Dy: this.isPlacementKept(ED)
            }, aD, cD), !this.isPlacementUp(ED)) return mD && (0, MD.j)(aD), void console.debug(`AD ${ED}: AdMob banner report for a banner no longer up, ignored: shown=${aD} ${cD}`);
          const TD = !this.bannerFirstResponseSeen.has(ED);
          this.bannerFirstResponseSeen.add(ED), aD ? this.filledPlacements.add(ED) : (this.filledPlacements.delete(ED), this.dropKeptAdsOf(ED, cD)), TD ? ((0, MD.j)(aD), aD ? console.log(`AD ${ED}: AdMob banner loaded`) : console.warn(`AD ${ED}: AdMob banner failed to load: ${cD}`)) : aD || console.warn(`AD ${ED}: AdMob banner not shown after its first load: ${cD}`)
        }))
      }
      static async setup() {
        const DD = "mobileIos" === WD.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${DD}`), new BD(DD)
      }
      muteGameDuring(DD) {
        return this.fullScreenAdsInFlight++, mD.d.set({
          soundOnFromAd: !1
        }), DD.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (mD.d.set({
            soundOnFromAd: !0
          }), kD.c.recoverAudio())
        }))
      }
      playRewarded(DD, ED) {
        const aD = this.adUnitIds.rewarded,
          cD = TD.appBridge.request("ads.showRewarded", {
            placementId: aD
          });
        eD("rewarded", "ads.showRewarded", cD, this.muteGameDuring(cD).then((aD => {
          let {
            rewarded: cD
          } = aD;
          cD ? DD() : ED()
        }), (DD => {
          console.warn(`AD ${aD}: AdMob rewarded failed:`, DD), ED()
        })), (DD => {
          let {
            rewarded: ED
          } = DD;
          return ED ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(DD, ED, aD) {
        const cD = this.adUnitIds.interstitial,
          mD = {
            placementId: cD,
            onCovers: aD,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(mD);
        const kD = TD.appBridge.request("ads.showInterstitial", {
            placementId: cD
          }),
          vD = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(mD), 1)
          };
        kD.then(vD, vD);
        eD(ED, "ads.showInterstitial", kD, this.muteGameDuring(kD).then((() => {
          DD()
        }), (ED => {
          console.warn(`AD ${cD}: AdMob interstitial failed:`, ED), DD()
        })), (DD => {
          let {
            shown: ED
          } = DD;
          return ED ? "shown" : mD.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const DD = this.unsettledInterstitials.at(-1);
        if (void 0 === DD || DD.opened || !TD.appBridge.supports("ads", 3)) return;
        DD.skipped = !0;
        const {
          placementId: ED
        } = DD;
        TD.appBridge.request("ads.cancelFullScreenAd", {
          placementId: ED
        }).then((DD => {
          let {
            stopped: aD
          } = DD;
          console.log(`AD ${ED}: AdMob interstitial skipped, ${aD?"stopped loading":"already showing or settled"}`)
        }), (DD => {
          console.warn(`AD ${ED}: AdMob interstitial cancel failed:`, DD)
        }))
      }
      renderBanner(DD) {
        var ED;
        const aD = (0, wD.c)(DD),
          cD = this.adUnitIds.banners[aD];
        if (void 0 === cD) return;
        const mD = document.getElementById(DD.divId);
        if (!mD) return console.warn(`AD ${aD}: AdMob renderBanner called but div ${DD.divId} is not in DOM`), void this.clearKeptBanner(DD);
        const kD = mD.getBoundingClientRect(),
          vD = window.innerWidth,
          nD = window.innerHeight;
        if (0 === vD || 0 === nD) return console.warn(`AD ${aD}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(DD);
        const sD = (0, KD.f)(DD.alias, kD.width, kD.height);
        if (0 === sD.length) {
          console.log(`AD ${aD}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${kD.width}x${kD.height} slot`);
          const DD = this.bannerPlacementByBloxdId.get(aD);
          return void(void 0 !== DD && this.dropBanner(aD, DD))
        }
        const ID = this.bannerPlacementByBloxdId.get(aD) === cD,
          uD = this.keptBloxdIds.has(aD) && ID,
          yD = uD ? this.loadedUnitByBloxdId.get(aD) : void 0,
          SD = null !== (ED = sD.find((DD => DD.width === (null === yD || void 0 === yD ? void 0 : yD.width) && DD.height === yD.height))) && void 0 !== ED ? ED : sD[0],
          CD = function(DD, ED, aD) {
            let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const mD = rD(DD.left, DD.right, ED.width, aD.width),
              kD = rD(DD.top, DD.bottom, ED.height, aD.height),
              TD = {
                left: mD,
                top: kD,
                right: mD + ED.width,
                bottom: kD + ED.height
              };
            return TD.left >= -1 && TD.top >= -1 && TD.right <= aD.width + 1 && TD.bottom <= aD.height + 1 ? (0, QD.h)(TD, ED.width * cD / 2, ED.height * cD / 2) : {
              left: HD.c.clamp(DD.left, 0, aD.width),
              top: HD.c.clamp(DD.top, 0, aD.height),
              right: HD.c.clamp(DD.right, 0, aD.width),
              bottom: HD.c.clamp(DD.bottom, 0, aD.height)
            }
          }(kD, SD, {
            width: vD,
            height: nD
          }, KD.b),
          FD = {
            x1: CD.left / vD * 100,
            y1: CD.top / nD * 100,
            x2: CD.right / vD * 100,
            y2: CD.bottom / nD * 100
          };
        this.keptBloxdIds.delete(aD), this.bannerPlacementByBloxdId.set(aD, cD), this.renderedDivByBloxdId.set(aD, DD.divId), this.loadedUnitByBloxdId.set(aD, SD), console.log(`AD ${aD}: AdMob renderBanner placementId=${cD}${uD?" (kept ad)":""} unit=${SD.width}x${SD.height} box=`, FD, "sizes=", sD), uD || (this.filledPlacements.delete(cD), this.answers.requested(cD, ID && this.loadsAwaitingAnswer.has(cD)), this.loadsAwaitingAnswer.add(cD), (0, MD.f)("site_sdk")), TD.appBridge.emit("ads.showBanner", {
          placementId: cD,
          ...FD,
          sizes: sD
        })
      }
      clearBanner(DD) {
        const ED = (0, wD.c)(DD),
          aD = this.bannerPlacementByBloxdId.get(ED);
        if (void 0 === aD) return;
        const cD = this.renderedDivByBloxdId.get(ED);
        cD === DD.divId ? (console.log(`AD ${ED}: AdMob clearBanner placementId=${aD}`), this.dropBanner(ED, aD)) : console.log(`AD ${ED}: AdMob clearBanner for ${DD.divId} ignored: the slot's banner is ${cD}'s`)
      }
      dropBanner(DD, ED) {
        this.answers.closed(ED, this.loadsAwaitingAnswer.has(ED)), this.bannerPlacementByBloxdId.delete(DD), this.renderedDivByBloxdId.delete(DD), this.loadedUnitByBloxdId.delete(DD), this.keptBloxdIds.delete(DD), this.bannerFirstResponseSeen.delete(ED), this.filledPlacements.delete(ED), TD.appBridge.emit("ads.hideBanner", {
          placementId: ED
        })
      }
      isBannerKept(DD) {
        return this.keptBloxdIds.has((0, wD.c)(DD))
      }
      hideKeepingBanner(DD) {
        const ED = (0, wD.c)(DD),
          aD = this.bannerPlacementByBloxdId.get(ED);
        return !(void 0 === aD || !this.filledPlacements.has(aD) || !TD.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(ED), console.log(`AD ${ED}: AdMob hides its banner, keeping the ad, placementId=${aD}`), TD.appBridge.emit("ads.hideBanner", {
          placementId: aD,
          keep: !0
        }), !0)
      }
      clearKeptBanner(DD) {
        const ED = (0, wD.c)(DD),
          aD = this.bannerPlacementByBloxdId.get(ED);
        this.keptBloxdIds.has(ED) && void 0 !== aD && (console.log(`AD ${ED}: AdMob drops its kept ad, placementId=${aD}`), this.dropBanner(ED, aD))
      }
      isPlacementKept(DD) {
        for (const ED of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(ED) === DD) return !0;
        return !1
      }
      isPlacementUp(DD) {
        for (const ED of this.bannerPlacementByBloxdId.values())
          if (ED === DD) return !0;
        return !1
      }
      dropKeptAdsOf(DD, ED) {
        for (const aD of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(aD) === DD && (console.log(`AD ${aD}: AdMob drops its kept ad (${ED}), placementId=${DD}`), this.dropBanner(aD, DD))
      }
      canShowBloxdAd(DD) {
        return !1
      }
    }
  },
  11270: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD) {
      return null !== cD && cD(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);