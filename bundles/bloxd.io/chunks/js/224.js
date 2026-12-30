export const id = 224;
export const ids = [224];
export const modules = {
  11247: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AdMobSdkAdaptor: () => Um
    });
    var am = Qm(1741),
      Xm = Qm(16),
      Om = Qm(7852),
      nm = Qm(2345),
      gm = Qm(2358),
      Ym = Qm(896),
      cm = Qm(11249),
      Km = Qm(1977),
      ym = Qm(1989),
      em = Qm(1985);

    function Fm(mm, xm, Qm) {
      try {
        (0, ym.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: mm,
          durationMs: (0, em.e)(xm, Ym.Db),
          ...void 0 !== Qm && {
            elementValue: Qm
          },
          ...(0, Km.b)()
        })
      } catch (am) {
        console.error("App ad milestones failed:", am)
      }
    }
    const bm = new Set(["busy", "unsupported", "notInApp"]);
    const Vm = [];
    let Dm = !1;

    function um(mm) {
      const xm = Vm.find((xm => xm.requestName === mm));
      void 0 === xm || xm.opened || (xm.opened = !0, Fm("app_ad_opened", performance.now() - xm.requestedAtMs))
    }

    function Pm(mm, xm, Qm, am, Xm) {
      const Om = performance.now();
      queueMicrotask((() => {
        ! function(mm, xm, Qm, am, Xm, Om) {
          Fm("app_ad_requested", Qm, mm), Dm || (Dm = !0, (0, nm.observeAppRequestProgress)(um));
          const Ym = {
            requestName: xm,
            requestedAtMs: Qm,
            opened: !1
          };
          Vm.push(Ym);
          let cm = !1;
          const Km = () => {
            !cm && document.hidden && (cm = !0, Fm("app_ad_hidden_proxy", performance.now() - Qm))
          };
          document.addEventListener("visibilitychange", Km);
          let ym = "error";
          am.then((mm => {
            ym = Om(mm), tm(Ym, Km)
          }), (mm => {
            ym = function(mm) {
              return mm instanceof gm.c ? "timeout" === mm.code ? "timeout" : bm.has(mm.code) ? "refused" : "error" : "error"
            }(mm), tm(Ym, Km)
          })), Xm.finally((() => {
            Fm("app_ad_closed", performance.now() - Qm, ym)
          }))
        }(mm, xm, Om, Qm, am, Xm)
      }))
    }

    function tm(mm, xm) {
      document.removeEventListener("visibilitychange", xm), Vm.splice(Vm.indexOf(mm), 1)
    }(0, cm.g)((function(mm) {
      return Vm.some((xm => xm.opened || mm - xm.requestedAtMs < 15e3))
    }));
    var Jm = Qm(822),
      Am = Qm(7129),
      Zm = Qm(2394);
    const km = Math.random() < .25,
      om = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      Sm = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Tm = new Set(Ym.d);
    class rm {
      constructor(mm) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [xm, Qm] of Object.entries(mm)) void 0 !== Qm && this.slotByPlacement.set(Qm, xm)
      }
      requested(mm, xm) {
        xm ? this.report(mm, "load", "superseded", null) : this.lastEventAtMs.set(mm, performance.now())
      }
      closed(mm, xm) {
        xm && this.report(mm, "load", "closed", null)
      }
      answered(mm, xm, Qm, am) {
        let {
          answersLoad: Xm,
          up: Om,
          RK: nm
        } = xm;
        if (!Om && !Xm) return;
        let gm = "refresh";
        Om ? Xm ? gm = "load" : nm && (gm = "hidden") : gm = "late";
        const Ym = function(mm, xm) {
          var Qm, am;
          if (mm) return "filled";
          if (null === xm) return "other";
          if (om.has(xm)) return "kept_dropped";
          const Xm = null === (Qm = Sm.exec(xm)) || void 0 === Qm || null === (am = Qm[1]) || void 0 === am ? void 0 : am.replaceAll("-", "_");
          return void 0 !== Xm && Tm.has(Xm) ? Xm : "other"
        }(Qm, am);
        this.report(mm, gm, Ym, am), this.lastEventAtMs.set(mm, performance.now())
      }
      report(mm, xm, am, Xm) {
        const Om = this.slotByPlacement.get(mm);
        var nm, gm;
        if (km && void 0 !== Om) try {
          var cm;
          const Fm = performance.now();
          (0, ym.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, em.e)(Fm - (null !== (cm = this.lastEventAtMs.get(mm)) && void 0 !== cm ? cm : Fm), Ym.Db),
            elementValue: `${Om}:${xm}:${am}`,
            ...(0, Km.b)()
          }), null !== Xm && "kept_dropped" !== am && (nm = `${Om}_${am}`, gm = Xm, Promise.resolve().then((() => Qm(2469))).then((mm => {
            let {
              reportClientError: xm
            } = mm;
            xm("app_banner", gm, nm, !1, 3)
          }), (mm => {
            console.warn("App banner answers: couldn't load the error reporter", mm)
          })))
        } catch (Fm) {
          console.warn("App banner answers failed:", Fm)
        }
      }
    }
    var dm = Qm(6404),
      sm = Qm(135),
      Gm = Qm(6730);

    function fm(mm, xm, Qm, am) {
      const Xm = (mm + xm - Qm) / 2,
        Om = Qm >= am ? (am - Qm) / 2 : sm.c.clamp(Xm, 0, am - Qm);
      return sm.c.clamp(Om, Math.min(mm, xm - Qm), Math.max(mm, xm - Qm))
    }
    const hm = {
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
    class Um extends am.e {
      constructor(mm) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = hm[mm], this.answers = new rm(this.adUnitIds.banners), (0, nm.observeAppRequestProgress)((mm => {
          const xm = this.unsettledInterstitials[0];
          var Qm;
          "ads.showInterstitial" !== mm || void 0 === xm || xm.opened || (xm.opened = !0, null === (Qm = xm.onCovers) || void 0 === Qm || Qm.call(xm))
        })), nm.appBridge.on("ads.bannerStatus", (mm => {
          let {
            placementId: xm,
            shown: Qm,
            error: am
          } = mm;
          const Xm = this.loadsAwaitingAnswer.delete(xm),
            Om = this.isPlacementUp(xm);
          if (this.answers.answered(xm, {
              answersLoad: Xm,
              up: Om,
              RK: this.isPlacementKept(xm)
            }, Qm, am), !this.isPlacementUp(xm)) return Xm && (0, Zm.n)(Qm), void console.debug(`AD ${xm}: AdMob banner report for a banner no longer up, ignored: shown=${Qm} ${am}`);
          const nm = !this.bannerFirstResponseSeen.has(xm);
          this.bannerFirstResponseSeen.add(xm), Qm ? this.filledPlacements.add(xm) : (this.filledPlacements.delete(xm), this.dropKeptAdsOf(xm, am)), nm ? ((0, Zm.n)(Qm), Qm ? console.log(`AD ${xm}: AdMob banner loaded`) : console.warn(`AD ${xm}: AdMob banner failed to load: ${am}`)) : Qm || console.warn(`AD ${xm}: AdMob banner not shown after its first load: ${am}`)
        }))
      }
      static async setup() {
        const mm = "mobileIos" === Jm.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${mm}`), new Um(mm)
      }
      muteGameDuring(mm) {
        return this.fullScreenAdsInFlight++, Xm.e.set({
          soundOnFromAd: !1
        }), mm.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Xm.e.set({
            soundOnFromAd: !0
          }), Om.e.recoverAudio())
        }))
      }
      playRewarded(mm, xm) {
        const Qm = this.adUnitIds.rewarded,
          am = nm.appBridge.request("ads.showRewarded", {
            placementId: Qm
          });
        Pm("rewarded", "ads.showRewarded", am, this.muteGameDuring(am).then((Qm => {
          let {
            rewarded: am
          } = Qm;
          am ? mm() : xm()
        }), (mm => {
          console.warn(`AD ${Qm}: AdMob rewarded failed:`, mm), xm()
        })), (mm => {
          let {
            rewarded: xm
          } = mm;
          return xm ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(mm, xm, Qm) {
        const am = this.adUnitIds.interstitial,
          Xm = {
            placementId: am,
            onCovers: Qm,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(Xm);
        const Om = nm.appBridge.request("ads.showInterstitial", {
            placementId: am
          }),
          gm = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Xm), 1)
          };
        Om.then(gm, gm);
        Pm(xm, "ads.showInterstitial", Om, this.muteGameDuring(Om).then((() => {
          mm()
        }), (xm => {
          console.warn(`AD ${am}: AdMob interstitial failed:`, xm), mm()
        })), (mm => {
          let {
            shown: xm
          } = mm;
          return xm ? "shown" : Xm.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const mm = this.unsettledInterstitials.at(-1);
        if (void 0 === mm || mm.opened || !nm.appBridge.supports("ads", 3)) return;
        mm.skipped = !0;
        const {
          placementId: xm
        } = mm;
        nm.appBridge.request("ads.cancelFullScreenAd", {
          placementId: xm
        }).then((mm => {
          let {
            stopped: Qm
          } = mm;
          console.log(`AD ${xm}: AdMob interstitial skipped, ${Qm?"stopped loading":"already showing or settled"}`)
        }), (mm => {
          console.warn(`AD ${xm}: AdMob interstitial cancel failed:`, mm)
        }))
      }
      renderBanner(mm) {
        var xm;
        const Qm = (0, Am.e)(mm),
          am = this.adUnitIds.banners[Qm];
        if (void 0 === am) return;
        const Xm = document.getElementById(mm.divId);
        if (!Xm) return console.warn(`AD ${Qm}: AdMob renderBanner called but div ${mm.divId} is not in DOM`), void this.clearKeptBanner(mm);
        const Om = Xm.getBoundingClientRect(),
          gm = window.innerWidth,
          Ym = window.innerHeight;
        if (0 === gm || 0 === Ym) return console.warn(`AD ${Qm}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(mm);
        const cm = (0, dm.f)(mm.alias, Om.width, Om.height);
        if (0 === cm.length) {
          console.log(`AD ${Qm}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Om.width}x${Om.height} slot`);
          const mm = this.bannerPlacementByBloxdId.get(Qm);
          return void(void 0 !== mm && this.dropBanner(Qm, mm))
        }
        const Km = this.bannerPlacementByBloxdId.get(Qm) === am,
          ym = this.keptBloxdIds.has(Qm) && Km,
          em = ym ? this.loadedUnitByBloxdId.get(Qm) : void 0,
          Fm = null !== (xm = cm.find((mm => mm.width === (null === em || void 0 === em ? void 0 : em.width) && mm.height === em.height))) && void 0 !== xm ? xm : cm[0],
          bm = function(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Xm = fm(mm.left, mm.right, xm.width, Qm.width),
              Om = fm(mm.top, mm.bottom, xm.height, Qm.height),
              nm = {
                left: Xm,
                top: Om,
                right: Xm + xm.width,
                bottom: Om + xm.height
              };
            return nm.left >= -1 && nm.top >= -1 && nm.right <= Qm.width + 1 && nm.bottom <= Qm.height + 1 ? (0, Gm.e)(nm, xm.width * am / 2, xm.height * am / 2) : {
              left: sm.c.clamp(mm.left, 0, Qm.width),
              top: sm.c.clamp(mm.top, 0, Qm.height),
              right: sm.c.clamp(mm.right, 0, Qm.width),
              bottom: sm.c.clamp(mm.bottom, 0, Qm.height)
            }
          }(Om, Fm, {
            width: gm,
            height: Ym
          }, dm.b),
          Vm = {
            x1: bm.left / gm * 100,
            y1: bm.top / Ym * 100,
            x2: bm.right / gm * 100,
            y2: bm.bottom / Ym * 100
          };
        this.keptBloxdIds.delete(Qm), this.bannerPlacementByBloxdId.set(Qm, am), this.renderedDivByBloxdId.set(Qm, mm.divId), this.loadedUnitByBloxdId.set(Qm, Fm), console.log(`AD ${Qm}: AdMob renderBanner placementId=${am}${ym?" (kept ad)":""} unit=${Fm.width}x${Fm.height} box=`, Vm, "sizes=", cm), ym || (this.filledPlacements.delete(am), this.answers.requested(am, Km && this.loadsAwaitingAnswer.has(am)), this.loadsAwaitingAnswer.add(am), (0, Zm.l)("site_sdk")), nm.appBridge.emit("ads.showBanner", {
          placementId: am,
          ...Vm,
          sizes: cm
        })
      }
      clearBanner(mm) {
        const xm = (0, Am.e)(mm),
          Qm = this.bannerPlacementByBloxdId.get(xm);
        if (void 0 === Qm) return;
        const am = this.renderedDivByBloxdId.get(xm);
        am === mm.divId ? (console.log(`AD ${xm}: AdMob clearBanner placementId=${Qm}`), this.dropBanner(xm, Qm)) : console.log(`AD ${xm}: AdMob clearBanner for ${mm.divId} ignored: the slot's banner is ${am}'s`)
      }
      dropBanner(mm, xm) {
        this.answers.closed(xm, this.loadsAwaitingAnswer.has(xm)), this.bannerPlacementByBloxdId.delete(mm), this.renderedDivByBloxdId.delete(mm), this.loadedUnitByBloxdId.delete(mm), this.keptBloxdIds.delete(mm), this.bannerFirstResponseSeen.delete(xm), this.filledPlacements.delete(xm), nm.appBridge.emit("ads.hideBanner", {
          placementId: xm
        })
      }
      isBannerKept(mm) {
        return this.keptBloxdIds.has((0, Am.e)(mm))
      }
      hideKeepingBanner(mm) {
        const xm = (0, Am.e)(mm),
          Qm = this.bannerPlacementByBloxdId.get(xm);
        return !(void 0 === Qm || !this.filledPlacements.has(Qm) || !nm.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(xm), console.log(`AD ${xm}: AdMob hides its banner, keeping the ad, placementId=${Qm}`), nm.appBridge.emit("ads.hideBanner", {
          placementId: Qm,
          keep: !0
        }), !0)
      }
      clearKeptBanner(mm) {
        const xm = (0, Am.e)(mm),
          Qm = this.bannerPlacementByBloxdId.get(xm);
        this.keptBloxdIds.has(xm) && void 0 !== Qm && (console.log(`AD ${xm}: AdMob drops its kept ad, placementId=${Qm}`), this.dropBanner(xm, Qm))
      }
      isPlacementKept(mm) {
        for (const xm of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(xm) === mm) return !0;
        return !1
      }
      isPlacementUp(mm) {
        for (const xm of this.bannerPlacementByBloxdId.values())
          if (xm === mm) return !0;
        return !1
      }
      dropKeptAdsOf(mm, xm) {
        for (const Qm of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Qm) === mm && (console.log(`AD ${Qm}: AdMob drops its kept ad (${xm}), placementId=${mm}`), this.dropBanner(Qm, mm))
      }
      canShowBloxdAd(mm) {
        return !1
      }
    }
  },
  11249: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om(mm) {
      return null !== am && am(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);