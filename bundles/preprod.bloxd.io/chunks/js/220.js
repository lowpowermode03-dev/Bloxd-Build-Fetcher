export const id = 220;
export const ids = [220];
export const modules = {
  10802: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AdMobSdkAdaptor: () => fi
    });
    var ei = Ui(1764),
      Ri = Ui(22),
      Wi = Ui(7473),
      mi = Ui(2319),
      li = Ui(2345),
      Gi = Ui(910),
      Ii = Ui(10804),
      vi = Ui(1978),
      Si = Ui(1991),
      Pi = Ui(1982);

    function Di(ii, ui, Ui) {
      try {
        (0, Si.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ii,
          durationMs: (0, Pi.b)(ui, Gi.rb),
          ...void 0 !== Ui && {
            elementValue: Ui
          },
          ...(0, vi.e)()
        })
      } catch (ei) {
        console.error("App ad milestones failed:", ei)
      }
    }
    const Zi = new Set(["busy", "unsupported", "notInApp"]);
    const Xi = [];
    let Qi = !1;

    function zi(ii) {
      const ui = Xi.find((ui => ui.requestName === ii));
      void 0 === ui || ui.opened || (ui.opened = !0, Di("app_ad_opened", performance.now() - ui.requestedAtMs))
    }

    function Yi(ii, ui, Ui, ei, Ri) {
      const Wi = performance.now();
      queueMicrotask((() => {
        ! function(ii, ui, Ui, ei, Ri, Wi) {
          Di("app_ad_requested", Ui, ii), Qi || (Qi = !0, (0, mi.observeAppRequestProgress)(zi));
          const Gi = {
            requestName: ui,
            requestedAtMs: Ui,
            opened: !1
          };
          Xi.push(Gi);
          let Ii = !1;
          const vi = () => {
            !Ii && document.hidden && (Ii = !0, Di("app_ad_hidden_proxy", performance.now() - Ui))
          };
          document.addEventListener("visibilitychange", vi);
          let Si = "error";
          ei.then((ii => {
            Si = Wi(ii), di(Gi, vi)
          }), (ii => {
            Si = function(ii) {
              return ii instanceof li.d ? "timeout" === ii.code ? "timeout" : Zi.has(ii.code) ? "refused" : "error" : "error"
            }(ii), di(Gi, vi)
          })), Ri.finally((() => {
            Di("app_ad_closed", performance.now() - Ui, Si)
          }))
        }(ii, ui, Wi, Ui, ei, Ri)
      }))
    }

    function di(ii, ui) {
      document.removeEventListener("visibilitychange", ui), Xi.splice(Xi.indexOf(ii), 1)
    }(0, Ii.e)((function(ii) {
      return Xi.some((ui => ui.opened || ii - ui.requestedAtMs < 15e3))
    }));
    var si = Ui(829),
      Oi = Ui(6790),
      ti = Ui(2360);
    const Ti = Math.random() < .25,
      qi = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      gi = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      ri = new Set(Gi.b);
    class ki {
      constructor(ii) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [ui, Ui] of Object.entries(ii)) void 0 !== Ui && this.slotByPlacement.set(Ui, ui)
      }
      requested(ii, ui) {
        ui ? this.report(ii, "load", "superseded", null) : this.lastEventAtMs.set(ii, performance.now())
      }
      closed(ii, ui) {
        ui && this.report(ii, "load", "closed", null)
      }
      answered(ii, ui, Ui, ei) {
        let {
          answersLoad: Ri,
          up: Wi,
          OS: mi
        } = ui;
        if (!Wi && !Ri) return;
        let li = "refresh";
        Wi ? Ri ? li = "load" : mi && (li = "hidden") : li = "late";
        const Gi = function(ii, ui) {
          var Ui, ei;
          if (ii) return "filled";
          if (null === ui) return "other";
          if (qi.has(ui)) return "kept_dropped";
          const Ri = null === (Ui = gi.exec(ui)) || void 0 === Ui || null === (ei = Ui[1]) || void 0 === ei ? void 0 : ei.replaceAll("-", "_");
          return void 0 !== Ri && ri.has(Ri) ? Ri : "other"
        }(Ui, ei);
        this.report(ii, li, Gi, ei), this.lastEventAtMs.set(ii, performance.now())
      }
      report(ii, ui, ei, Ri) {
        const Wi = this.slotByPlacement.get(ii);
        var mi, li;
        if (Ti && void 0 !== Wi) try {
          var Ii;
          const Di = performance.now();
          (0, Si.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, Pi.b)(Di - (null !== (Ii = this.lastEventAtMs.get(ii)) && void 0 !== Ii ? Ii : Di), Gi.rb),
            elementValue: `${Wi}:${ui}:${ei}`,
            ...(0, vi.e)()
          }), null !== Ri && "kept_dropped" !== ei && (mi = `${Wi}_${ei}`, li = Ri, Promise.resolve().then((() => Ui(2396))).then((ii => {
            let {
              reportClientError: ui
            } = ii;
            ui("app_banner", li, mi, !1, 3)
          }), (ii => {
            console.warn("App banner answers: couldn't load the error reporter", ii)
          })))
        } catch (Di) {
          console.warn("App banner answers failed:", Di)
        }
      }
    }
    var ji = Ui(6061),
      ni = Ui(171),
      Vi = Ui(6392);

    function Hi(ii, ui, Ui, ei) {
      const Ri = (ii + ui - Ui) / 2,
        Wi = Ui >= ei ? (ei - Ui) / 2 : ni.c.clamp(Ri, 0, ei - Ui);
      return ni.c.clamp(Wi, Math.min(ii, ui - Ui), Math.max(ii, ui - Ui))
    }
    const Ei = {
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
    class fi extends ei.b {
      constructor(ii) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = Ei[ii], this.answers = new ki(this.adUnitIds.banners), (0, mi.observeAppRequestProgress)((ii => {
          const ui = this.unsettledInterstitials[0];
          var Ui;
          "ads.showInterstitial" !== ii || void 0 === ui || ui.opened || (ui.opened = !0, null === (Ui = ui.onCovers) || void 0 === Ui || Ui.call(ui))
        })), mi.appBridge.on("ads.bannerStatus", (ii => {
          let {
            placementId: ui,
            shown: Ui,
            error: ei
          } = ii;
          const Ri = this.loadsAwaitingAnswer.delete(ui),
            Wi = this.isPlacementUp(ui);
          if (this.answers.answered(ui, {
              answersLoad: Ri,
              up: Wi,
              OS: this.isPlacementKept(ui)
            }, Ui, ei), !this.isPlacementUp(ui)) return Ri && (0, ti.m)(Ui), void console.debug(`AD ${ui}: AdMob banner report for a banner no longer up, ignored: shown=${Ui} ${ei}`);
          const mi = !this.bannerFirstResponseSeen.has(ui);
          this.bannerFirstResponseSeen.add(ui), Ui ? this.filledPlacements.add(ui) : (this.filledPlacements.delete(ui), this.dropKeptAdsOf(ui, ei)), mi ? ((0, ti.m)(Ui), Ui ? console.log(`AD ${ui}: AdMob banner loaded`) : console.warn(`AD ${ui}: AdMob banner failed to load: ${ei}`)) : Ui || console.warn(`AD ${ui}: AdMob banner not shown after its first load: ${ei}`)
        }))
      }
      static async setup() {
        const ii = "mobileIos" === si.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ii}`), new fi(ii)
      }
      muteGameDuring(ii) {
        return this.fullScreenAdsInFlight++, Ri.c.set({
          soundOnFromAd: !1
        }), ii.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Ri.c.set({
            soundOnFromAd: !0
          }), Wi.c.recoverAudio())
        }))
      }
      playRewarded(ii, ui) {
        const Ui = this.adUnitIds.rewarded,
          ei = mi.appBridge.request("ads.showRewarded", {
            placementId: Ui
          });
        Yi("rewarded", "ads.showRewarded", ei, this.muteGameDuring(ei).then((Ui => {
          let {
            rewarded: ei
          } = Ui;
          ei ? ii() : ui()
        }), (ii => {
          console.warn(`AD ${Ui}: AdMob rewarded failed:`, ii), ui()
        })), (ii => {
          let {
            rewarded: ui
          } = ii;
          return ui ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ii, ui, Ui) {
        const ei = this.adUnitIds.interstitial,
          Ri = {
            placementId: ei,
            onCovers: Ui,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(Ri);
        const Wi = mi.appBridge.request("ads.showInterstitial", {
            placementId: ei
          }),
          li = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Ri), 1)
          };
        Wi.then(li, li);
        Yi(ui, "ads.showInterstitial", Wi, this.muteGameDuring(Wi).then((() => {
          ii()
        }), (ui => {
          console.warn(`AD ${ei}: AdMob interstitial failed:`, ui), ii()
        })), (ii => {
          let {
            shown: ui
          } = ii;
          return ui ? "shown" : Ri.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const ii = this.unsettledInterstitials.at(-1);
        if (void 0 === ii || ii.opened || !mi.appBridge.supports("ads", 3)) return;
        ii.skipped = !0;
        const {
          placementId: ui
        } = ii;
        mi.appBridge.request("ads.cancelFullScreenAd", {
          placementId: ui
        }).then((ii => {
          let {
            stopped: Ui
          } = ii;
          console.log(`AD ${ui}: AdMob interstitial skipped, ${Ui?"stopped loading":"already showing or settled"}`)
        }), (ii => {
          console.warn(`AD ${ui}: AdMob interstitial cancel failed:`, ii)
        }))
      }
      renderBanner(ii) {
        var ui;
        const Ui = (0, Oi.e)(ii),
          ei = this.adUnitIds.banners[Ui];
        if (void 0 === ei) return;
        const Ri = document.getElementById(ii.divId);
        if (!Ri) return console.warn(`AD ${Ui}: AdMob renderBanner called but div ${ii.divId} is not in DOM`), void this.clearKeptBanner(ii);
        const Wi = Ri.getBoundingClientRect(),
          li = window.innerWidth,
          Gi = window.innerHeight;
        if (0 === li || 0 === Gi) return console.warn(`AD ${Ui}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ii);
        const Ii = (0, ji.i)(ii.alias, Wi.width, Wi.height);
        if (0 === Ii.length) {
          console.log(`AD ${Ui}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Wi.width}x${Wi.height} slot`);
          const ii = this.bannerPlacementByBloxdId.get(Ui);
          return void(void 0 !== ii && this.dropBanner(Ui, ii))
        }
        const vi = this.bannerPlacementByBloxdId.get(Ui) === ei,
          Si = this.keptBloxdIds.has(Ui) && vi,
          Pi = Si ? this.loadedUnitByBloxdId.get(Ui) : void 0,
          Di = null !== (ui = Ii.find((ii => ii.width === (null === Pi || void 0 === Pi ? void 0 : Pi.width) && ii.height === Pi.height))) && void 0 !== ui ? ui : Ii[0],
          Zi = function(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Ri = Hi(ii.left, ii.right, ui.width, Ui.width),
              Wi = Hi(ii.top, ii.bottom, ui.height, Ui.height),
              mi = {
                left: Ri,
                top: Wi,
                right: Ri + ui.width,
                bottom: Wi + ui.height
              };
            return mi.left >= -1 && mi.top >= -1 && mi.right <= Ui.width + 1 && mi.bottom <= Ui.height + 1 ? (0, Vi.h)(mi, ui.width * ei / 2, ui.height * ei / 2) : {
              left: ni.c.clamp(ii.left, 0, Ui.width),
              top: ni.c.clamp(ii.top, 0, Ui.height),
              right: ni.c.clamp(ii.right, 0, Ui.width),
              bottom: ni.c.clamp(ii.bottom, 0, Ui.height)
            }
          }(Wi, Di, {
            width: li,
            height: Gi
          }, ji.e),
          Xi = {
            x1: Zi.left / li * 100,
            y1: Zi.top / Gi * 100,
            x2: Zi.right / li * 100,
            y2: Zi.bottom / Gi * 100
          };
        this.keptBloxdIds.delete(Ui), this.bannerPlacementByBloxdId.set(Ui, ei), this.renderedDivByBloxdId.set(Ui, ii.divId), this.loadedUnitByBloxdId.set(Ui, Di), console.log(`AD ${Ui}: AdMob renderBanner placementId=${ei}${Si?" (kept ad)":""} unit=${Di.width}x${Di.height} box=`, Xi, "sizes=", Ii), Si || (this.filledPlacements.delete(ei), this.answers.requested(ei, vi && this.loadsAwaitingAnswer.has(ei)), this.loadsAwaitingAnswer.add(ei), (0, ti.j)("site_sdk")), mi.appBridge.emit("ads.showBanner", {
          placementId: ei,
          ...Xi,
          sizes: Ii
        })
      }
      clearBanner(ii) {
        const ui = (0, Oi.e)(ii),
          Ui = this.bannerPlacementByBloxdId.get(ui);
        if (void 0 === Ui) return;
        const ei = this.renderedDivByBloxdId.get(ui);
        ei === ii.divId ? (console.log(`AD ${ui}: AdMob clearBanner placementId=${Ui}`), this.dropBanner(ui, Ui)) : console.log(`AD ${ui}: AdMob clearBanner for ${ii.divId} ignored: the slot's banner is ${ei}'s`)
      }
      dropBanner(ii, ui) {
        this.answers.closed(ui, this.loadsAwaitingAnswer.has(ui)), this.bannerPlacementByBloxdId.delete(ii), this.renderedDivByBloxdId.delete(ii), this.loadedUnitByBloxdId.delete(ii), this.keptBloxdIds.delete(ii), this.bannerFirstResponseSeen.delete(ui), this.filledPlacements.delete(ui), mi.appBridge.emit("ads.hideBanner", {
          placementId: ui
        })
      }
      isBannerKept(ii) {
        return this.keptBloxdIds.has((0, Oi.e)(ii))
      }
      hideKeepingBanner(ii) {
        const ui = (0, Oi.e)(ii),
          Ui = this.bannerPlacementByBloxdId.get(ui);
        return !(void 0 === Ui || !this.filledPlacements.has(Ui) || !mi.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(ui), console.log(`AD ${ui}: AdMob hides its banner, keeping the ad, placementId=${Ui}`), mi.appBridge.emit("ads.hideBanner", {
          placementId: Ui,
          keep: !0
        }), !0)
      }
      clearKeptBanner(ii) {
        const ui = (0, Oi.e)(ii),
          Ui = this.bannerPlacementByBloxdId.get(ui);
        this.keptBloxdIds.has(ui) && void 0 !== Ui && (console.log(`AD ${ui}: AdMob drops its kept ad, placementId=${Ui}`), this.dropBanner(ui, Ui))
      }
      isPlacementKept(ii) {
        for (const ui of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(ui) === ii) return !0;
        return !1
      }
      isPlacementUp(ii) {
        for (const ui of this.bannerPlacementByBloxdId.values())
          if (ui === ii) return !0;
        return !1
      }
      dropKeptAdsOf(ii, ui) {
        for (const Ui of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Ui) === ii && (console.log(`AD ${Ui}: AdMob drops its kept ad (${ui}), placementId=${ii}`), this.dropBanner(Ui, ii))
      }
      canShowBloxdAd(ii) {
        return !1
      }
    }
  },
  10804: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      e: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii) {
      return null !== ei && ei(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);