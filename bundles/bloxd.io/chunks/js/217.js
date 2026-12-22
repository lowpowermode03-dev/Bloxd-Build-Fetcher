export const id = 217;
export const ids = [217];
export const modules = {
  10292: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AdMobSdkAdaptor: () => MI
    });
    var AI = eI(1704),
      XI = eI(26),
      aI = eI(7041),
      KI = eI(2225),
      SI = eI(2260),
      fI = eI(894),
      GI = eI(10297),
      uI = eI(1893),
      yI = eI(1897),
      TI = eI(1895);

    function HI(II, LI, eI) {
      try {
        (0, yI.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: II,
          durationMs: (0, TI.c)(LI, fI.hb),
          ...void 0 !== eI && {
            elementValue: eI
          },
          ...(0, uI.c)()
        })
      } catch (AI) {
        console.error("App ad milestones failed:", AI)
      }
    }
    const vI = new Set(["busy", "unsupported", "notInApp"]);
    const cI = [];
    let JI = !1;

    function BI(II) {
      const LI = cI.find((LI => LI.requestName === II));
      void 0 === LI || LI.opened || (LI.opened = !0, HI("app_ad_opened", performance.now() - LI.requestedAtMs))
    }

    function hI(II, LI, eI, AI, XI) {
      const aI = performance.now();
      queueMicrotask((() => {
        ! function(II, LI, eI, AI, XI, aI) {
          HI("app_ad_requested", eI, II), JI || (JI = !0, (0, KI.observeAppRequestProgress)(BI));
          const fI = {
            requestName: LI,
            requestedAtMs: eI,
            opened: !1
          };
          cI.push(fI);
          let GI = !1;
          const uI = () => {
            !GI && document.hidden && (GI = !0, HI("app_ad_hidden_proxy", performance.now() - eI))
          };
          document.addEventListener("visibilitychange", uI);
          let yI = "error";
          AI.then((II => {
            yI = aI(II), pI(fI, uI)
          }), (II => {
            yI = function(II) {
              return II instanceof SI.e ? "timeout" === II.code ? "timeout" : vI.has(II.code) ? "refused" : "error" : "error"
            }(II), pI(fI, uI)
          })), XI.finally((() => {
            HI("app_ad_closed", performance.now() - eI, yI)
          }))
        }(II, LI, aI, eI, AI, XI)
      }))
    }

    function pI(II, LI) {
      document.removeEventListener("visibilitychange", LI), cI.splice(cI.indexOf(II), 1)
    }(0, GI.e)((function(II) {
      return cI.some((LI => LI.opened || II - LI.requestedAtMs < 15e3))
    }));
    var zI = eI(813),
      dI = eI(6325),
      CI = eI(2277);
    const wI = Math.random() < .25,
      mI = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      UI = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      sI = new Set(fI.b);
    class WI {
      constructor(II) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [LI, eI] of Object.entries(II)) void 0 !== eI && this.slotByPlacement.set(eI, LI)
      }
      requested(II, LI) {
        LI ? this.report(II, "load", "superseded", null) : this.lastEventAtMs.set(II, performance.now())
      }
      closed(II, LI) {
        LI && this.report(II, "load", "closed", null)
      }
      answered(II, LI, eI, AI) {
        let {
          answersLoad: XI,
          up: aI,
          my: KI
        } = LI;
        if (!aI && !XI) return;
        let SI = "refresh";
        aI ? XI ? SI = "load" : KI && (SI = "hidden") : SI = "late";
        const fI = function(II, LI) {
          var eI, AI;
          if (II) return "filled";
          if (null === LI) return "other";
          if (mI.has(LI)) return "kept_dropped";
          const XI = null === (eI = UI.exec(LI)) || void 0 === eI || null === (AI = eI[1]) || void 0 === AI ? void 0 : AI.replaceAll("-", "_");
          return void 0 !== XI && sI.has(XI) ? XI : "other"
        }(eI, AI);
        this.report(II, SI, fI, AI), this.lastEventAtMs.set(II, performance.now())
      }
      report(II, LI, AI, XI) {
        const aI = this.slotByPlacement.get(II);
        var KI, SI;
        if (wI && void 0 !== aI) try {
          var GI;
          const HI = performance.now();
          (0, yI.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, TI.c)(HI - (null !== (GI = this.lastEventAtMs.get(II)) && void 0 !== GI ? GI : HI), fI.hb),
            elementValue: `${aI}:${LI}:${AI}`,
            ...(0, uI.c)()
          }), null !== XI && "kept_dropped" !== AI && (KI = `${aI}_${AI}`, SI = XI, Promise.resolve().then((() => eI(2337))).then((II => {
            let {
              reportClientError: LI
            } = II;
            LI("app_banner", SI, KI, !1, 3)
          }), (II => {
            console.warn("App banner answers: couldn't load the error reporter", II)
          })))
        } catch (HI) {
          console.warn("App banner answers failed:", HI)
        }
      }
    }
    var FI = eI(5609),
      lI = eI(441),
      nI = eI(5907);

    function DI(II, LI, eI, AI) {
      const XI = (II + LI - eI) / 2,
        aI = eI >= AI ? (AI - eI) / 2 : lI.d.clamp(XI, 0, AI - eI);
      return lI.d.clamp(aI, Math.min(II, LI - eI), Math.max(II, LI - eI))
    }
    const OI = {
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
    class MI extends AI.d {
      constructor(II) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = OI[II], this.answers = new WI(this.adUnitIds.banners), (0, KI.observeAppRequestProgress)((II => {
          const LI = this.unsettledInterstitials[0];
          var eI;
          "ads.showInterstitial" !== II || void 0 === LI || LI.opened || (LI.opened = !0, null === (eI = LI.onCovers) || void 0 === eI || eI.call(LI))
        })), KI.appBridge.on("ads.bannerStatus", (II => {
          let {
            placementId: LI,
            shown: eI,
            error: AI
          } = II;
          const XI = this.loadsAwaitingAnswer.delete(LI),
            aI = this.isPlacementUp(LI);
          if (this.answers.answered(LI, {
              answersLoad: XI,
              up: aI,
              my: this.isPlacementKept(LI)
            }, eI, AI), !this.isPlacementUp(LI)) return XI && (0, CI.n)(eI), void console.debug(`AD ${LI}: AdMob banner report for a banner no longer up, ignored: shown=${eI} ${AI}`);
          const KI = !this.bannerFirstResponseSeen.has(LI);
          this.bannerFirstResponseSeen.add(LI), eI ? this.filledPlacements.add(LI) : (this.filledPlacements.delete(LI), this.dropKeptAdsOf(LI, AI)), KI ? ((0, CI.n)(eI), eI ? console.log(`AD ${LI}: AdMob banner loaded`) : console.warn(`AD ${LI}: AdMob banner failed to load: ${AI}`)) : eI || console.warn(`AD ${LI}: AdMob banner not shown after its first load: ${AI}`)
        }))
      }
      static async setup() {
        const II = "mobileIos" === zI.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${II}`), new MI(II)
      }
      muteGameDuring(II) {
        return this.fullScreenAdsInFlight++, XI.e.set({
          soundOnFromAd: !1
        }), II.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (XI.e.set({
            soundOnFromAd: !0
          }), aI.d.recoverAudio())
        }))
      }
      playRewarded(II, LI) {
        const eI = this.adUnitIds.rewarded,
          AI = KI.appBridge.request("ads.showRewarded", {
            placementId: eI
          });
        hI("rewarded", "ads.showRewarded", AI, this.muteGameDuring(AI).then((eI => {
          let {
            rewarded: AI
          } = eI;
          AI ? II() : LI()
        }), (II => {
          console.warn(`AD ${eI}: AdMob rewarded failed:`, II), LI()
        })), (II => {
          let {
            rewarded: LI
          } = II;
          return LI ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(II, LI, eI) {
        const AI = this.adUnitIds.interstitial,
          XI = {
            placementId: AI,
            onCovers: eI,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(XI);
        const aI = KI.appBridge.request("ads.showInterstitial", {
            placementId: AI
          }),
          SI = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(XI), 1)
          };
        aI.then(SI, SI);
        hI(LI, "ads.showInterstitial", aI, this.muteGameDuring(aI).then((() => {
          II()
        }), (LI => {
          console.warn(`AD ${AI}: AdMob interstitial failed:`, LI), II()
        })), (II => {
          let {
            shown: LI
          } = II;
          return LI ? "shown" : XI.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const II = this.unsettledInterstitials.at(-1);
        if (void 0 === II || II.opened || !KI.appBridge.supports("ads", 3)) return;
        II.skipped = !0;
        const {
          placementId: LI
        } = II;
        KI.appBridge.request("ads.cancelFullScreenAd", {
          placementId: LI
        }).then((II => {
          let {
            stopped: eI
          } = II;
          console.log(`AD ${LI}: AdMob interstitial skipped, ${eI?"stopped loading":"already showing or settled"}`)
        }), (II => {
          console.warn(`AD ${LI}: AdMob interstitial cancel failed:`, II)
        }))
      }
      renderBanner(II) {
        var LI;
        const eI = (0, dI.b)(II),
          AI = this.adUnitIds.banners[eI];
        if (void 0 === AI) return;
        const XI = document.getElementById(II.divId);
        if (!XI) return console.warn(`AD ${eI}: AdMob renderBanner called but div ${II.divId} is not in DOM`), void this.clearKeptBanner(II);
        const aI = XI.getBoundingClientRect(),
          SI = window.innerWidth,
          fI = window.innerHeight;
        if (0 === SI || 0 === fI) return console.warn(`AD ${eI}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(II);
        const GI = (0, FI.g)(II.alias, aI.width, aI.height);
        if (0 === GI.length) {
          console.log(`AD ${eI}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${aI.width}x${aI.height} slot`);
          const II = this.bannerPlacementByBloxdId.get(eI);
          return void(void 0 !== II && this.dropBanner(eI, II))
        }
        const uI = this.bannerPlacementByBloxdId.get(eI) === AI,
          yI = this.keptBloxdIds.has(eI) && uI,
          TI = yI ? this.loadedUnitByBloxdId.get(eI) : void 0,
          HI = null !== (LI = GI.find((II => II.width === (null === TI || void 0 === TI ? void 0 : TI.width) && II.height === TI.height))) && void 0 !== LI ? LI : GI[0],
          vI = function(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const XI = DI(II.left, II.right, LI.width, eI.width),
              aI = DI(II.top, II.bottom, LI.height, eI.height),
              KI = {
                left: XI,
                top: aI,
                right: XI + LI.width,
                bottom: aI + LI.height
              };
            return KI.left >= -1 && KI.top >= -1 && KI.right <= eI.width + 1 && KI.bottom <= eI.height + 1 ? (0, nI.j)(KI, LI.width * AI / 2, LI.height * AI / 2) : {
              left: lI.d.clamp(II.left, 0, eI.width),
              top: lI.d.clamp(II.top, 0, eI.height),
              right: lI.d.clamp(II.right, 0, eI.width),
              bottom: lI.d.clamp(II.bottom, 0, eI.height)
            }
          }(aI, HI, {
            width: SI,
            height: fI
          }, FI.d),
          cI = {
            x1: vI.left / SI * 100,
            y1: vI.top / fI * 100,
            x2: vI.right / SI * 100,
            y2: vI.bottom / fI * 100
          };
        this.keptBloxdIds.delete(eI), this.bannerPlacementByBloxdId.set(eI, AI), this.renderedDivByBloxdId.set(eI, II.divId), this.loadedUnitByBloxdId.set(eI, HI), console.log(`AD ${eI}: AdMob renderBanner placementId=${AI}${yI?" (kept ad)":""} unit=${HI.width}x${HI.height} box=`, cI, "sizes=", GI), yI || (this.filledPlacements.delete(AI), this.answers.requested(AI, uI && this.loadsAwaitingAnswer.has(AI)), this.loadsAwaitingAnswer.add(AI), (0, CI.k)("site_sdk")), KI.appBridge.emit("ads.showBanner", {
          placementId: AI,
          ...cI,
          sizes: GI
        })
      }
      clearBanner(II) {
        const LI = (0, dI.b)(II),
          eI = this.bannerPlacementByBloxdId.get(LI);
        if (void 0 === eI) return;
        const AI = this.renderedDivByBloxdId.get(LI);
        AI === II.divId ? (console.log(`AD ${LI}: AdMob clearBanner placementId=${eI}`), this.dropBanner(LI, eI)) : console.log(`AD ${LI}: AdMob clearBanner for ${II.divId} ignored: the slot's banner is ${AI}'s`)
      }
      dropBanner(II, LI) {
        this.answers.closed(LI, this.loadsAwaitingAnswer.has(LI)), this.bannerPlacementByBloxdId.delete(II), this.renderedDivByBloxdId.delete(II), this.loadedUnitByBloxdId.delete(II), this.keptBloxdIds.delete(II), this.bannerFirstResponseSeen.delete(LI), this.filledPlacements.delete(LI), KI.appBridge.emit("ads.hideBanner", {
          placementId: LI
        })
      }
      isBannerKept(II) {
        return this.keptBloxdIds.has((0, dI.b)(II))
      }
      hideKeepingBanner(II) {
        const LI = (0, dI.b)(II),
          eI = this.bannerPlacementByBloxdId.get(LI);
        return !(void 0 === eI || !this.filledPlacements.has(eI) || !KI.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(LI), console.log(`AD ${LI}: AdMob hides its banner, keeping the ad, placementId=${eI}`), KI.appBridge.emit("ads.hideBanner", {
          placementId: eI,
          keep: !0
        }), !0)
      }
      clearKeptBanner(II) {
        const LI = (0, dI.b)(II),
          eI = this.bannerPlacementByBloxdId.get(LI);
        this.keptBloxdIds.has(LI) && void 0 !== eI && (console.log(`AD ${LI}: AdMob drops its kept ad, placementId=${eI}`), this.dropBanner(LI, eI))
      }
      isPlacementKept(II) {
        for (const LI of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(LI) === II) return !0;
        return !1
      }
      isPlacementUp(II) {
        for (const LI of this.bannerPlacementByBloxdId.values())
          if (LI === II) return !0;
        return !1
      }
      dropKeptAdsOf(II, LI) {
        for (const eI of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(eI) === II && (console.log(`AD ${eI}: AdMob drops its kept ad (${LI}), placementId=${II}`), this.dropBanner(eI, II))
      }
      canShowBloxdAd(II) {
        return !1
      }
    }
  },
  10297: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      e: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI(II) {
      return null !== AI && AI(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);