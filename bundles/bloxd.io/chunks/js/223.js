export const id = 223;
export const ids = [223];
export const modules = {
  11242: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      AdMobSdkAdaptor: () => zm
    });
    var dm = Um(1754),
      xm = Um(14),
      Am = Um(7843),
      Dm = Um(2347),
      Bm = Um(2388),
      Pm = Um(906),
      Lm = Um(11249),
      Fm = Um(1974),
      hm = Um(1984),
      bm = Um(1976);

    function am(mm, Hm, Um) {
      try {
        (0, hm.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: mm,
          durationMs: (0, bm.e)(Hm, Pm.yb),
          ...void 0 !== Um && {
            elementValue: Um
          },
          ...(0, Fm.c)()
        })
      } catch (dm) {
        console.error("App ad milestones failed:", dm)
      }
    }
    const km = new Set(["busy", "unsupported", "notInApp"]);
    const Rm = [];
    let lm = !1;

    function Im(mm) {
      const Hm = Rm.find((Hm => Hm.requestName === mm));
      void 0 === Hm || Hm.opened || (Hm.opened = !0, am("app_ad_opened", performance.now() - Hm.requestedAtMs))
    }

    function Nm(mm, Hm, Um, dm, xm) {
      const Am = performance.now();
      queueMicrotask((() => {
        ! function(mm, Hm, Um, dm, xm, Am) {
          am("app_ad_requested", Um, mm), lm || (lm = !0, (0, Dm.observeAppRequestProgress)(Im));
          const Pm = {
            requestName: Hm,
            requestedAtMs: Um,
            opened: !1
          };
          Rm.push(Pm);
          let Lm = !1;
          const Fm = () => {
            !Lm && document.hidden && (Lm = !0, am("app_ad_hidden_proxy", performance.now() - Um))
          };
          document.addEventListener("visibilitychange", Fm);
          let hm = "error";
          dm.then((mm => {
            hm = Am(mm), sm(Pm, Fm)
          }), (mm => {
            hm = function(mm) {
              return mm instanceof Bm.c ? "timeout" === mm.code ? "timeout" : km.has(mm.code) ? "refused" : "error" : "error"
            }(mm), sm(Pm, Fm)
          })), xm.finally((() => {
            am("app_ad_closed", performance.now() - Um, hm)
          }))
        }(mm, Hm, Am, Um, dm, xm)
      }))
    }

    function sm(mm, Hm) {
      document.removeEventListener("visibilitychange", Hm), Rm.splice(Rm.indexOf(mm), 1)
    }(0, Lm.d)((function(mm) {
      return Rm.some((Hm => Hm.opened || mm - Hm.requestedAtMs < 15e3))
    }));
    var pm = Um(843),
      Mm = Um(7100),
      Km = Um(2426);
    const Qm = Math.random() < .25,
      qm = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      cm = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Xm = new Set(Pm.e);
    class tm {
      constructor(mm) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [Hm, Um] of Object.entries(mm)) void 0 !== Um && this.slotByPlacement.set(Um, Hm)
      }
      requested(mm, Hm) {
        Hm ? this.report(mm, "load", "superseded", null) : this.lastEventAtMs.set(mm, performance.now())
      }
      closed(mm, Hm) {
        Hm && this.report(mm, "load", "closed", null)
      }
      answered(mm, Hm, Um, dm) {
        let {
          answersLoad: xm,
          up: Am,
          Gh: Dm
        } = Hm;
        if (!Am && !xm) return;
        let Bm = "refresh";
        Am ? xm ? Bm = "load" : Dm && (Bm = "hidden") : Bm = "late";
        const Pm = function(mm, Hm) {
          var Um, dm;
          if (mm) return "filled";
          if (null === Hm) return "other";
          if (qm.has(Hm)) return "kept_dropped";
          const xm = null === (Um = cm.exec(Hm)) || void 0 === Um || null === (dm = Um[1]) || void 0 === dm ? void 0 : dm.replaceAll("-", "_");
          return void 0 !== xm && Xm.has(xm) ? xm : "other"
        }(Um, dm);
        this.report(mm, Bm, Pm, dm), this.lastEventAtMs.set(mm, performance.now())
      }
      report(mm, Hm, dm, xm) {
        const Am = this.slotByPlacement.get(mm);
        var Dm, Bm;
        if (Qm && void 0 !== Am) try {
          var Lm;
          const am = performance.now();
          (0, hm.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, bm.e)(am - (null !== (Lm = this.lastEventAtMs.get(mm)) && void 0 !== Lm ? Lm : am), Pm.yb),
            elementValue: `${Am}:${Hm}:${dm}`,
            ...(0, Fm.c)()
          }), null !== xm && "kept_dropped" !== dm && (Dm = `${Am}_${dm}`, Bm = xm, Promise.resolve().then((() => Um(2483))).then((mm => {
            let {
              reportClientError: Hm
            } = mm;
            Hm("app_banner", Bm, Dm, !1, 3)
          }), (mm => {
            console.warn("App banner answers: couldn't load the error reporter", mm)
          })))
        } catch (am) {
          console.warn("App banner answers failed:", am)
        }
      }
    }
    var jm = Um(6320),
      Zm = Um(151),
      Cm = Um(6675);

    function nm(mm, Hm, Um, dm) {
      const xm = (mm + Hm - Um) / 2,
        Am = Um >= dm ? (dm - Um) / 2 : Zm.d.clamp(xm, 0, dm - Um);
      return Zm.d.clamp(Am, Math.min(mm, Hm - Um), Math.max(mm, Hm - Um))
    }
    const om = {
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
    class zm extends dm.c {
      constructor(mm) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = om[mm], this.answers = new tm(this.adUnitIds.banners), (0, Dm.observeAppRequestProgress)((mm => {
          const Hm = this.unsettledInterstitials[0];
          var Um;
          "ads.showInterstitial" !== mm || void 0 === Hm || Hm.opened || (Hm.opened = !0, null === (Um = Hm.onCovers) || void 0 === Um || Um.call(Hm))
        })), Dm.appBridge.on("ads.bannerStatus", (mm => {
          let {
            placementId: Hm,
            shown: Um,
            error: dm
          } = mm;
          const xm = this.loadsAwaitingAnswer.delete(Hm),
            Am = this.isPlacementUp(Hm);
          if (this.answers.answered(Hm, {
              answersLoad: xm,
              up: Am,
              Gh: this.isPlacementKept(Hm)
            }, Um, dm), !this.isPlacementUp(Hm)) return xm && (0, Km.j)(Um), void console.debug(`AD ${Hm}: AdMob banner report for a banner no longer up, ignored: shown=${Um} ${dm}`);
          const Dm = !this.bannerFirstResponseSeen.has(Hm);
          this.bannerFirstResponseSeen.add(Hm), Um ? this.filledPlacements.add(Hm) : (this.filledPlacements.delete(Hm), this.dropKeptAdsOf(Hm, dm)), Dm ? ((0, Km.j)(Um), Um ? console.log(`AD ${Hm}: AdMob banner loaded`) : console.warn(`AD ${Hm}: AdMob banner failed to load: ${dm}`)) : Um || console.warn(`AD ${Hm}: AdMob banner not shown after its first load: ${dm}`)
        }))
      }
      static async setup() {
        const mm = "mobileIos" === pm.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${mm}`), new zm(mm)
      }
      muteGameDuring(mm) {
        return this.fullScreenAdsInFlight++, xm.d.set({
          soundOnFromAd: !1
        }), mm.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (xm.d.set({
            soundOnFromAd: !0
          }), Am.b.recoverAudio())
        }))
      }
      playRewarded(mm, Hm) {
        const Um = this.adUnitIds.rewarded,
          dm = Dm.appBridge.request("ads.showRewarded", {
            placementId: Um
          });
        Nm("rewarded", "ads.showRewarded", dm, this.muteGameDuring(dm).then((Um => {
          let {
            rewarded: dm
          } = Um;
          dm ? mm() : Hm()
        }), (mm => {
          console.warn(`AD ${Um}: AdMob rewarded failed:`, mm), Hm()
        })), (mm => {
          let {
            rewarded: Hm
          } = mm;
          return Hm ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(mm, Hm, Um) {
        const dm = this.adUnitIds.interstitial,
          xm = {
            placementId: dm,
            onCovers: Um,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(xm);
        const Am = Dm.appBridge.request("ads.showInterstitial", {
            placementId: dm
          }),
          Bm = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(xm), 1)
          };
        Am.then(Bm, Bm);
        Nm(Hm, "ads.showInterstitial", Am, this.muteGameDuring(Am).then((() => {
          mm()
        }), (Hm => {
          console.warn(`AD ${dm}: AdMob interstitial failed:`, Hm), mm()
        })), (mm => {
          let {
            shown: Hm
          } = mm;
          return Hm ? "shown" : xm.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const mm = this.unsettledInterstitials.at(-1);
        if (void 0 === mm || mm.opened || !Dm.appBridge.supports("ads", 3)) return;
        mm.skipped = !0;
        const {
          placementId: Hm
        } = mm;
        Dm.appBridge.request("ads.cancelFullScreenAd", {
          placementId: Hm
        }).then((mm => {
          let {
            stopped: Um
          } = mm;
          console.log(`AD ${Hm}: AdMob interstitial skipped, ${Um?"stopped loading":"already showing or settled"}`)
        }), (mm => {
          console.warn(`AD ${Hm}: AdMob interstitial cancel failed:`, mm)
        }))
      }
      renderBanner(mm) {
        var Hm;
        const Um = (0, Mm.d)(mm),
          dm = this.adUnitIds.banners[Um];
        if (void 0 === dm) return;
        const xm = document.getElementById(mm.divId);
        if (!xm) return console.warn(`AD ${Um}: AdMob renderBanner called but div ${mm.divId} is not in DOM`), void this.clearKeptBanner(mm);
        const Am = xm.getBoundingClientRect(),
          Bm = window.innerWidth,
          Pm = window.innerHeight;
        if (0 === Bm || 0 === Pm) return console.warn(`AD ${Um}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(mm);
        const Lm = (0, jm.g)(mm.alias, Am.width, Am.height);
        if (0 === Lm.length) {
          console.log(`AD ${Um}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Am.width}x${Am.height} slot`);
          const mm = this.bannerPlacementByBloxdId.get(Um);
          return void(void 0 !== mm && this.dropBanner(Um, mm))
        }
        const Fm = this.bannerPlacementByBloxdId.get(Um) === dm,
          hm = this.keptBloxdIds.has(Um) && Fm,
          bm = hm ? this.loadedUnitByBloxdId.get(Um) : void 0,
          am = null !== (Hm = Lm.find((mm => mm.width === (null === bm || void 0 === bm ? void 0 : bm.width) && mm.height === bm.height))) && void 0 !== Hm ? Hm : Lm[0],
          km = function(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const xm = nm(mm.left, mm.right, Hm.width, Um.width),
              Am = nm(mm.top, mm.bottom, Hm.height, Um.height),
              Dm = {
                left: xm,
                top: Am,
                right: xm + Hm.width,
                bottom: Am + Hm.height
              };
            return Dm.left >= -1 && Dm.top >= -1 && Dm.right <= Um.width + 1 && Dm.bottom <= Um.height + 1 ? (0, Cm.k)(Dm, Hm.width * dm / 2, Hm.height * dm / 2) : {
              left: Zm.d.clamp(mm.left, 0, Um.width),
              top: Zm.d.clamp(mm.top, 0, Um.height),
              right: Zm.d.clamp(mm.right, 0, Um.width),
              bottom: Zm.d.clamp(mm.bottom, 0, Um.height)
            }
          }(Am, am, {
            width: Bm,
            height: Pm
          }, jm.d),
          Rm = {
            x1: km.left / Bm * 100,
            y1: km.top / Pm * 100,
            x2: km.right / Bm * 100,
            y2: km.bottom / Pm * 100
          };
        this.keptBloxdIds.delete(Um), this.bannerPlacementByBloxdId.set(Um, dm), this.renderedDivByBloxdId.set(Um, mm.divId), this.loadedUnitByBloxdId.set(Um, am), console.log(`AD ${Um}: AdMob renderBanner placementId=${dm}${hm?" (kept ad)":""} unit=${am.width}x${am.height} box=`, Rm, "sizes=", Lm), hm || (this.filledPlacements.delete(dm), this.answers.requested(dm, Fm && this.loadsAwaitingAnswer.has(dm)), this.loadsAwaitingAnswer.add(dm), (0, Km.g)("site_sdk")), Dm.appBridge.emit("ads.showBanner", {
          placementId: dm,
          ...Rm,
          sizes: Lm
        })
      }
      clearBanner(mm) {
        const Hm = (0, Mm.d)(mm),
          Um = this.bannerPlacementByBloxdId.get(Hm);
        if (void 0 === Um) return;
        const dm = this.renderedDivByBloxdId.get(Hm);
        dm === mm.divId ? (console.log(`AD ${Hm}: AdMob clearBanner placementId=${Um}`), this.dropBanner(Hm, Um)) : console.log(`AD ${Hm}: AdMob clearBanner for ${mm.divId} ignored: the slot's banner is ${dm}'s`)
      }
      dropBanner(mm, Hm) {
        this.answers.closed(Hm, this.loadsAwaitingAnswer.has(Hm)), this.bannerPlacementByBloxdId.delete(mm), this.renderedDivByBloxdId.delete(mm), this.loadedUnitByBloxdId.delete(mm), this.keptBloxdIds.delete(mm), this.bannerFirstResponseSeen.delete(Hm), this.filledPlacements.delete(Hm), Dm.appBridge.emit("ads.hideBanner", {
          placementId: Hm
        })
      }
      isBannerKept(mm) {
        return this.keptBloxdIds.has((0, Mm.d)(mm))
      }
      hideKeepingBanner(mm) {
        const Hm = (0, Mm.d)(mm),
          Um = this.bannerPlacementByBloxdId.get(Hm);
        return !(void 0 === Um || !this.filledPlacements.has(Um) || !Dm.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(Hm), console.log(`AD ${Hm}: AdMob hides its banner, keeping the ad, placementId=${Um}`), Dm.appBridge.emit("ads.hideBanner", {
          placementId: Um,
          keep: !0
        }), !0)
      }
      clearKeptBanner(mm) {
        const Hm = (0, Mm.d)(mm),
          Um = this.bannerPlacementByBloxdId.get(Hm);
        this.keptBloxdIds.has(Hm) && void 0 !== Um && (console.log(`AD ${Hm}: AdMob drops its kept ad, placementId=${Um}`), this.dropBanner(Hm, Um))
      }
      isPlacementKept(mm) {
        for (const Hm of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(Hm) === mm) return !0;
        return !1
      }
      isPlacementUp(mm) {
        for (const Hm of this.bannerPlacementByBloxdId.values())
          if (Hm === mm) return !0;
        return !1
      }
      dropKeptAdsOf(mm, Hm) {
        for (const Um of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Um) === mm && (console.log(`AD ${Um}: AdMob drops its kept ad (${Hm}), placementId=${mm}`), this.dropBanner(Um, mm))
      }
      canShowBloxdAd(mm) {
        return !1
      }
    }
  },
  11249: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      d: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm) {
      return null !== dm && dm(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);