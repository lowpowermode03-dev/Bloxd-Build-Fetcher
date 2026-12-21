export const id = 204;
export const ids = [204];
export const modules = {
  10278: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AdMobSdkAdaptor: () => fE
    });
    var uE = XE(1810),
      OE = XE(25),
      pE = XE(7222),
      lE = XE(2322),
      UE = XE(2356),
      DE = XE(937),
      qE = XE(10281),
      CE = XE(2021),
      IE = XE(2030),
      cE = XE(2027);

    function LE(EE, mE, XE) {
      try {
        (0, IE.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: EE,
          durationMs: (0, cE.d)(mE, DE.kb),
          ...void 0 !== XE && {
            elementValue: XE
          },
          ...(0, CE.b)()
        })
      } catch (uE) {
        console.error("App ad milestones failed:", uE)
      }
    }
    const ME = new Set(["busy", "unsupported", "notInApp"]);
    const eE = [];
    let AE = !1;

    function PE(EE) {
      const mE = eE.find((mE => mE.requestName === EE));
      void 0 === mE || mE.opened || (mE.opened = !0, LE("app_ad_opened", performance.now() - mE.requestedAtMs))
    }

    function oE(EE, mE, XE, uE, OE) {
      const pE = performance.now();
      queueMicrotask((() => {
        ! function(EE, mE, XE, uE, OE, pE) {
          LE("app_ad_requested", XE, EE), AE || (AE = !0, (0, lE.observeAppRequestProgress)(PE));
          const DE = {
            requestName: mE,
            requestedAtMs: XE,
            opened: !1
          };
          eE.push(DE);
          let qE = !1;
          const CE = () => {
            !qE && document.hidden && (qE = !0, LE("app_ad_hidden_proxy", performance.now() - XE))
          };
          document.addEventListener("visibilitychange", CE);
          let IE = "error";
          uE.then((EE => {
            IE = pE(EE), JE(DE, CE)
          }), (EE => {
            IE = function(EE) {
              return EE instanceof UE.d ? "timeout" === EE.code ? "timeout" : ME.has(EE.code) ? "refused" : "error" : "error"
            }(EE), JE(DE, CE)
          })), OE.finally((() => {
            LE("app_ad_closed", performance.now() - XE, IE)
          }))
        }(EE, mE, pE, XE, uE, OE)
      }))
    }

    function JE(EE, mE) {
      document.removeEventListener("visibilitychange", mE), eE.splice(eE.indexOf(EE), 1)
    }(0, qE.i)((function(EE) {
      return eE.some((mE => mE.opened || EE - mE.requestedAtMs < 15e3))
    }));
    var TE = XE(848),
      yE = XE(6513),
      bE = XE(2373);
    const HE = Math.random() < .25,
      hE = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      jE = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      zE = new Set(DE.c);
    class QE {
      constructor(EE) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [mE, XE] of Object.entries(EE)) void 0 !== XE && this.slotByPlacement.set(XE, mE)
      }
      requested(EE, mE) {
        mE ? this.AI(EE, "load", "superseded", null) : this.lastEventAtMs.set(EE, performance.now())
      }
      closed(EE, mE) {
        mE && this.AI(EE, "load", "closed", null)
      }
      answered(EE, mE, XE, uE) {
        let {
          answersLoad: OE,
          up: pE,
          II: lE
        } = mE;
        if (!pE && !OE) return;
        let UE = "refresh";
        pE ? OE ? UE = "load" : lE && (UE = "hidden") : UE = "late";
        const DE = function(EE, mE) {
          var XE, uE;
          if (EE) return "filled";
          if (null === mE) return "other";
          if (hE.has(mE)) return "kept_dropped";
          const OE = null === (XE = jE.exec(mE)) || void 0 === XE || null === (uE = XE[1]) || void 0 === uE ? void 0 : uE.replaceAll("-", "_");
          return void 0 !== OE && zE.has(OE) ? OE : "other"
        }(XE, uE);
        this.AI(EE, UE, DE, uE), this.lastEventAtMs.set(EE, performance.now())
      }
      AI(EE, mE, uE, OE) {
        const pE = this.slotByPlacement.get(EE);
        var lE, UE;
        if (HE && void 0 !== pE) try {
          var qE;
          const LE = performance.now();
          (0, IE.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, cE.d)(LE - (null !== (qE = this.lastEventAtMs.get(EE)) && void 0 !== qE ? qE : LE), DE.kb),
            elementValue: `${pE}:${mE}:${uE}`,
            ...(0, CE.b)()
          }), null !== OE && "kept_dropped" !== uE && (lE = `${pE}_${uE}`, UE = OE, Promise.resolve().then((() => XE(2433))).then((EE => {
            let {
              reportClientError: mE
            } = EE;
            mE("app_banner", UE, lE, !1, 3)
          }), (EE => {
            console.warn("App banner answers: couldn't load the error reporter", EE)
          })))
        } catch (LE) {
          console.warn("App banner answers failed:", LE)
        }
      }
    }
    var SE = XE(5696),
      iE = XE(460),
      sE = XE(6104);

    function RE(EE, mE, XE, uE) {
      const OE = (EE + mE - XE) / 2,
        pE = XE >= uE ? (uE - XE) / 2 : iE.c.clamp(OE, 0, uE - XE);
      return iE.c.clamp(pE, Math.min(EE, mE - XE), Math.max(EE, mE - XE))
    }
    const BE = {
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
    class fE extends uE.b {
      constructor(EE) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = BE[EE], this.answers = new QE(this.adUnitIds.banners), (0, lE.observeAppRequestProgress)((EE => {
          const mE = this.unsettledInterstitials[0];
          var XE;
          "ads.showInterstitial" !== EE || void 0 === mE || mE.opened || (mE.opened = !0, null === (XE = mE.onCovers) || void 0 === XE || XE.call(mE))
        })), lE.appBridge.on("ads.bannerStatus", (EE => {
          let {
            placementId: mE,
            shown: XE,
            error: uE
          } = EE;
          const OE = this.loadsAwaitingAnswer.delete(mE),
            pE = this.isPlacementUp(mE);
          if (this.answers.answered(mE, {
              answersLoad: OE,
              up: pE,
              II: this.isPlacementKept(mE)
            }, XE, uE), !this.isPlacementUp(mE)) return OE && (0, bE.n)(XE), void console.debug(`AD ${mE}: AdMob banner report for a banner no longer up, ignored: shown=${XE} ${uE}`);
          const lE = !this.bannerFirstResponseSeen.has(mE);
          this.bannerFirstResponseSeen.add(mE), XE ? this.filledPlacements.add(mE) : (this.filledPlacements.delete(mE), this.dropKeptAdsOf(mE, uE)), lE ? ((0, bE.n)(XE), XE ? console.log(`AD ${mE}: AdMob banner loaded`) : console.warn(`AD ${mE}: AdMob banner failed to load: ${uE}`)) : XE || console.warn(`AD ${mE}: AdMob banner not shown after its first load: ${uE}`)
        }))
      }
      static async setup() {
        const EE = "mobileIos" === TE.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${EE}`), new fE(EE)
      }
      muteGameDuring(EE) {
        return this.fullScreenAdsInFlight++, OE.e.set({
          soundOnFromAd: !1
        }), EE.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (OE.e.set({
            soundOnFromAd: !0
          }), pE.c.recoverAudio())
        }))
      }
      playRewarded(EE, mE) {
        const XE = this.adUnitIds.rewarded,
          uE = lE.appBridge.request("ads.showRewarded", {
            placementId: XE
          });
        oE("rewarded", "ads.showRewarded", uE, this.muteGameDuring(uE).then((XE => {
          let {
            rewarded: uE
          } = XE;
          uE ? EE() : mE()
        }), (EE => {
          console.warn(`AD ${XE}: AdMob rewarded failed:`, EE), mE()
        })), (EE => {
          let {
            rewarded: mE
          } = EE;
          return mE ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(EE, mE, XE) {
        const uE = this.adUnitIds.interstitial,
          OE = {
            placementId: uE,
            onCovers: XE,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(OE);
        const pE = lE.appBridge.request("ads.showInterstitial", {
            placementId: uE
          }),
          UE = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(OE), 1)
          };
        pE.then(UE, UE);
        oE(mE, "ads.showInterstitial", pE, this.muteGameDuring(pE).then((() => {
          EE()
        }), (mE => {
          console.warn(`AD ${uE}: AdMob interstitial failed:`, mE), EE()
        })), (EE => {
          let {
            shown: mE
          } = EE;
          return mE ? "shown" : OE.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const EE = this.unsettledInterstitials.at(-1);
        if (void 0 === EE || EE.opened || !lE.appBridge.supports("ads", 3)) return;
        EE.skipped = !0;
        const {
          placementId: mE
        } = EE;
        lE.appBridge.request("ads.cancelFullScreenAd", {
          placementId: mE
        }).then((EE => {
          let {
            stopped: XE
          } = EE;
          console.log(`AD ${mE}: AdMob interstitial skipped, ${XE?"stopped loading":"already showing or settled"}`)
        }), (EE => {
          console.warn(`AD ${mE}: AdMob interstitial cancel failed:`, EE)
        }))
      }
      renderBanner(EE) {
        var mE;
        const XE = (0, yE.e)(EE),
          uE = this.adUnitIds.banners[XE];
        if (void 0 === uE) return;
        const OE = document.getElementById(EE.divId);
        if (!OE) return console.warn(`AD ${XE}: AdMob renderBanner called but div ${EE.divId} is not in DOM`), void this.clearKeptBanner(EE);
        const pE = OE.getBoundingClientRect(),
          UE = window.innerWidth,
          DE = window.innerHeight;
        if (0 === UE || 0 === DE) return console.warn(`AD ${XE}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(EE);
        const qE = (0, SE.f)(EE.alias, pE.width, pE.height);
        if (0 === qE.length) {
          console.log(`AD ${XE}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${pE.width}x${pE.height} slot`);
          const EE = this.bannerPlacementByBloxdId.get(XE);
          return void(void 0 !== EE && this.dropBanner(XE, EE))
        }
        const CE = this.bannerPlacementByBloxdId.get(XE) === uE,
          IE = this.keptBloxdIds.has(XE) && CE,
          cE = IE ? this.loadedUnitByBloxdId.get(XE) : void 0,
          LE = null !== (mE = qE.find((EE => EE.width === (null === cE || void 0 === cE ? void 0 : cE.width) && EE.height === cE.height))) && void 0 !== mE ? mE : qE[0],
          ME = function(EE, mE, XE) {
            let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const OE = RE(EE.left, EE.right, mE.width, XE.width),
              pE = RE(EE.top, EE.bottom, mE.height, XE.height),
              lE = {
                left: OE,
                top: pE,
                right: OE + mE.width,
                bottom: pE + mE.height
              };
            return lE.left >= -1 && lE.top >= -1 && lE.right <= XE.width + 1 && lE.bottom <= XE.height + 1 ? (0, sE.l)(lE, mE.width * uE / 2, mE.height * uE / 2) : {
              left: iE.c.clamp(EE.left, 0, XE.width),
              top: iE.c.clamp(EE.top, 0, XE.height),
              right: iE.c.clamp(EE.right, 0, XE.width),
              bottom: iE.c.clamp(EE.bottom, 0, XE.height)
            }
          }(pE, LE, {
            width: UE,
            height: DE
          }, SE.c),
          eE = {
            x1: ME.left / UE * 100,
            y1: ME.top / DE * 100,
            x2: ME.right / UE * 100,
            y2: ME.bottom / DE * 100
          };
        this.keptBloxdIds.delete(XE), this.bannerPlacementByBloxdId.set(XE, uE), this.renderedDivByBloxdId.set(XE, EE.divId), this.loadedUnitByBloxdId.set(XE, LE), console.log(`AD ${XE}: AdMob renderBanner placementId=${uE}${IE?" (kept ad)":""} unit=${LE.width}x${LE.height} box=`, eE, "sizes=", qE), IE || (this.filledPlacements.delete(uE), this.answers.requested(uE, CE && this.loadsAwaitingAnswer.has(uE)), this.loadsAwaitingAnswer.add(uE), (0, bE.m)("site_sdk")), lE.appBridge.emit("ads.showBanner", {
          placementId: uE,
          ...eE,
          sizes: qE
        })
      }
      clearBanner(EE) {
        const mE = (0, yE.e)(EE),
          XE = this.bannerPlacementByBloxdId.get(mE);
        if (void 0 === XE) return;
        const uE = this.renderedDivByBloxdId.get(mE);
        uE === EE.divId ? (console.log(`AD ${mE}: AdMob clearBanner placementId=${XE}`), this.dropBanner(mE, XE)) : console.log(`AD ${mE}: AdMob clearBanner for ${EE.divId} ignored: the slot's banner is ${uE}'s`)
      }
      dropBanner(EE, mE) {
        this.answers.closed(mE, this.loadsAwaitingAnswer.has(mE)), this.bannerPlacementByBloxdId.delete(EE), this.renderedDivByBloxdId.delete(EE), this.loadedUnitByBloxdId.delete(EE), this.keptBloxdIds.delete(EE), this.bannerFirstResponseSeen.delete(mE), this.filledPlacements.delete(mE), lE.appBridge.emit("ads.hideBanner", {
          placementId: mE
        })
      }
      isBannerKept(EE) {
        return this.keptBloxdIds.has((0, yE.e)(EE))
      }
      hideKeepingBanner(EE) {
        const mE = (0, yE.e)(EE),
          XE = this.bannerPlacementByBloxdId.get(mE);
        return !(void 0 === XE || !this.filledPlacements.has(XE) || !lE.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(mE), console.log(`AD ${mE}: AdMob hides its banner, keeping the ad, placementId=${XE}`), lE.appBridge.emit("ads.hideBanner", {
          placementId: XE,
          keep: !0
        }), !0)
      }
      clearKeptBanner(EE) {
        const mE = (0, yE.e)(EE),
          XE = this.bannerPlacementByBloxdId.get(mE);
        this.keptBloxdIds.has(mE) && void 0 !== XE && (console.log(`AD ${mE}: AdMob drops its kept ad, placementId=${XE}`), this.dropBanner(mE, XE))
      }
      isPlacementKept(EE) {
        for (const mE of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(mE) === EE) return !0;
        return !1
      }
      isPlacementUp(EE) {
        for (const mE of this.bannerPlacementByBloxdId.values())
          if (mE === EE) return !0;
        return !1
      }
      dropKeptAdsOf(EE, mE) {
        for (const XE of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(XE) === EE && (console.log(`AD ${XE}: AdMob drops its kept ad (${mE}), placementId=${EE}`), this.dropBanner(XE, EE))
      }
      canShowBloxdAd(EE) {
        return !1
      }
    }
  },
  10281: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      i: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE) {
      return null !== uE && uE(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);