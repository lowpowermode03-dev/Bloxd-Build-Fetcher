export const id = 226;
export const ids = [226];
export const modules = {
  11523: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AdMobSdkAdaptor: () => hC
    });
    var IC = zC(1814),
      wC = zC(29),
      cC = zC(8009),
      gC = zC(2376),
      yC = zC(2410),
      kC = zC(984),
      GC = zC(11527),
      vC = zC(2033),
      pC = zC(2044),
      nC = zC(2040);

    function MC(CC, FC, zC) {
      try {
        (0, pC.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: CC,
          durationMs: (0, nC.e)(FC, kC.vb),
          ...void 0 !== zC && {
            elementValue: zC
          },
          ...(0, vC.c)()
        })
      } catch (IC) {
        console.error("App ad milestones failed:", IC)
      }
    }
    const NC = new Set(["busy", "unsupported", "notInApp"]);

    function iC(CC) {
      return CC instanceof yC.d ? "timeout" === CC.code ? "timeout" : NC.has(CC.code) ? "refused" : "error" : "error"
    }
    const tC = [];
    let JC = !1;

    function fC(CC) {
      const FC = tC.find((FC => FC.requestName === CC));
      void 0 === FC || FC.opened || (FC.opened = !0, MC("app_ad_opened", performance.now() - FC.requestedAtMs))
    }

    function UC(CC, FC, zC, IC, wC) {
      const cC = performance.now();
      queueMicrotask((() => {
        SC(CC, FC, cC, zC, IC, wC)
      }))
    }

    function SC(CC, FC, zC, IC, wC, cC) {
      MC("app_ad_requested", zC, CC), JC || (JC = !0, (0, gC.observeAppRequestProgress)(fC));
      const yC = {
        requestName: FC,
        requestedAtMs: zC,
        opened: !1
      };
      tC.push(yC);
      let kC = !1;
      const GC = () => {
        !kC && document.hidden && (kC = !0, MC("app_ad_hidden_proxy", performance.now() - zC))
      };
      document.addEventListener("visibilitychange", GC);
      let vC = "error";
      IC.then((CC => {
        vC = cC(CC), PC(yC, GC)
      }), (CC => {
        vC = iC(CC), PC(yC, GC)
      })), wC.finally((() => {
        MC("app_ad_closed", performance.now() - zC, vC)
      }))
    }

    function PC(CC, FC) {
      document.removeEventListener("visibilitychange", FC), tC.splice(tC.indexOf(CC), 1)
    }(0, GC.h)((function(CC) {
      return tC.some((FC => FC.opened || CC - FC.requestedAtMs < 15e3))
    }));
    var WC = zC(921),
      VC = zC(7287),
      aC = zC(2456);
    const HC = Math.random() < .25,
      RC = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      OC = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      bC = new Set(kC.c);

    function xC(CC, FC) {
      var zC, IC;
      if (CC) return "filled";
      if (null === FC) return "other";
      if (RC.has(FC)) return "kept_dropped";
      const wC = null === (zC = OC.exec(FC)) || void 0 === zC || null === (IC = zC[1]) || void 0 === IC ? void 0 : IC.replaceAll("-", "_");
      return void 0 !== wC && bC.has(wC) ? wC : "other"
    }
    class ZC {
      constructor(CC) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [FC, zC] of Object.entries(CC)) void 0 !== zC && this.slotByPlacement.set(zC, FC)
      }
      requested(CC, FC) {
        FC ? this.report(CC, "load", "superseded", null) : this.lastEventAtMs.set(CC, performance.now())
      }
      closed(CC, FC) {
        FC && this.report(CC, "load", "closed", null)
      }
      answered(CC, FC, zC, IC) {
        let {
          answersLoad: wC,
          up: cC,
          Kp: gC
        } = FC;
        if (!cC && !wC) return;
        let yC = "refresh";
        cC ? wC ? yC = "load" : gC && (yC = "hidden") : yC = "late";
        const kC = xC(zC, IC);
        this.report(CC, yC, kC, IC), this.lastEventAtMs.set(CC, performance.now())
      }
      report(CC, FC, IC, wC) {
        const cC = this.slotByPlacement.get(CC);
        var gC, yC;
        if (HC && void 0 !== cC) try {
          var GC;
          const MC = performance.now();
          (0, pC.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, nC.e)(MC - (null !== (GC = this.lastEventAtMs.get(CC)) && void 0 !== GC ? GC : MC), kC.vb),
            elementValue: `${cC}:${FC}:${IC}`,
            ...(0, vC.c)()
          }), null !== wC && "kept_dropped" !== IC && (gC = `${cC}_${IC}`, yC = wC, Promise.resolve().then((() => zC(2511))).then((CC => {
            let {
              reportClientError: FC
            } = CC;
            FC("app_banner", yC, gC, !1, 3)
          }), (CC => {
            console.warn("App banner answers: couldn't load the error reporter", CC)
          })))
        } catch (MC) {
          console.warn("App banner answers failed:", MC)
        }
      }
    }
    var EC = zC(6500),
      QC = zC(169),
      DC = zC(6880);

    function uC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const wC = qC(CC.left, CC.right, FC.width, zC.width),
        cC = qC(CC.top, CC.bottom, FC.height, zC.height),
        gC = {
          left: wC,
          top: cC,
          right: wC + FC.width,
          bottom: cC + FC.height
        };
      return gC.left >= -1 && gC.top >= -1 && gC.right <= zC.width + 1 && gC.bottom <= zC.height + 1 ? (0, DC.i)(gC, FC.width * IC / 2, FC.height * IC / 2) : {
        left: QC.e.clamp(CC.left, 0, zC.width),
        top: QC.e.clamp(CC.top, 0, zC.height),
        right: QC.e.clamp(CC.right, 0, zC.width),
        bottom: QC.e.clamp(CC.bottom, 0, zC.height)
      }
    }

    function qC(CC, FC, zC, IC) {
      const wC = (CC + FC - zC) / 2,
        cC = zC >= IC ? (IC - zC) / 2 : QC.e.clamp(wC, 0, IC - zC);
      return QC.e.clamp(cC, Math.min(CC, FC - zC), Math.max(CC, FC - zC))
    }
    const dC = {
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
    class hC extends IC.b {
      constructor(CC) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = dC[CC], this.answers = new ZC(this.adUnitIds.banners), (0, gC.observeAppRequestProgress)((CC => {
          const FC = this.unsettledInterstitials[0];
          var zC;
          "ads.showInterstitial" !== CC || void 0 === FC || FC.opened || (FC.opened = !0, null === (zC = FC.onCovers) || void 0 === zC || zC.call(FC))
        })), gC.appBridge.on("ads.bannerStatus", (CC => {
          let {
            placementId: FC,
            shown: zC,
            error: IC
          } = CC;
          const wC = this.loadsAwaitingAnswer.delete(FC),
            cC = this.isPlacementUp(FC);
          if (this.answers.answered(FC, {
              answersLoad: wC,
              up: cC,
              Kp: this.isPlacementKept(FC)
            }, zC, IC), !this.isPlacementUp(FC)) return wC && (0, aC.m)(zC), void console.debug(`AD ${FC}: AdMob banner report for a banner no longer up, ignored: shown=${zC} ${IC}`);
          const gC = !this.bannerFirstResponseSeen.has(FC);
          this.bannerFirstResponseSeen.add(FC), zC ? this.filledPlacements.add(FC) : (this.filledPlacements.delete(FC), this.dropKeptAdsOf(FC, IC)), gC ? ((0, aC.m)(zC), zC ? console.log(`AD ${FC}: AdMob banner loaded`) : console.warn(`AD ${FC}: AdMob banner failed to load: ${IC}`)) : zC || console.warn(`AD ${FC}: AdMob banner not shown after its first load: ${IC}`)
        }))
      }
      static async setup() {
        const CC = "mobileIos" === WC.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${CC}`), new hC(CC)
      }
      muteGameDuring(CC) {
        return this.fullScreenAdsInFlight++, wC.b.set({
          soundOnFromAd: !1
        }), CC.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (wC.b.set({
            soundOnFromAd: !0
          }), cC.e.recoverAudio())
        }))
      }
      playRewarded(CC, FC) {
        const zC = this.adUnitIds.rewarded,
          IC = gC.appBridge.request("ads.showRewarded", {
            placementId: zC
          });
        UC("rewarded", "ads.showRewarded", IC, this.muteGameDuring(IC).then((zC => {
          let {
            rewarded: IC
          } = zC;
          IC ? CC() : FC()
        }), (CC => {
          console.warn(`AD ${zC}: AdMob rewarded failed:`, CC), FC()
        })), (CC => {
          let {
            rewarded: FC
          } = CC;
          return FC ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(CC, FC, zC) {
        const IC = this.adUnitIds.interstitial,
          wC = {
            placementId: IC,
            onCovers: zC,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(wC);
        const cC = gC.appBridge.request("ads.showInterstitial", {
            placementId: IC
          }),
          yC = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(wC), 1)
          };
        cC.then(yC, yC);
        UC(FC, "ads.showInterstitial", cC, this.muteGameDuring(cC).then((() => {
          CC()
        }), (FC => {
          console.warn(`AD ${IC}: AdMob interstitial failed:`, FC), CC()
        })), (CC => {
          let {
            shown: FC
          } = CC;
          return FC ? "shown" : wC.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const CC = this.unsettledInterstitials.at(-1);
        if (void 0 === CC || CC.opened || !gC.appBridge.supports("ads", 3)) return;
        CC.skipped = !0;
        const {
          placementId: FC
        } = CC;
        gC.appBridge.request("ads.cancelFullScreenAd", {
          placementId: FC
        }).then((CC => {
          let {
            stopped: zC
          } = CC;
          console.log(`AD ${FC}: AdMob interstitial skipped, ${zC?"stopped loading":"already showing or settled"}`)
        }), (CC => {
          console.warn(`AD ${FC}: AdMob interstitial cancel failed:`, CC)
        }))
      }
      renderBanner(CC) {
        var FC;
        const zC = (0, VC.c)(CC),
          IC = this.adUnitIds.banners[zC];
        if (void 0 === IC) return;
        const wC = document.getElementById(CC.divId);
        if (!wC) return console.warn(`AD ${zC}: AdMob renderBanner called but div ${CC.divId} is not in DOM`), void this.clearKeptBanner(CC);
        const cC = wC.getBoundingClientRect(),
          yC = window.innerWidth,
          kC = window.innerHeight;
        if (0 === yC || 0 === kC) return console.warn(`AD ${zC}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(CC);
        const GC = (0, EC.e)(CC.alias, cC.width, cC.height);
        if (0 === GC.length) {
          console.log(`AD ${zC}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${cC.width}x${cC.height} slot`);
          const CC = this.bannerPlacementByBloxdId.get(zC);
          return void(void 0 !== CC && this.dropBanner(zC, CC))
        }
        const vC = this.bannerPlacementByBloxdId.get(zC) === IC,
          pC = this.keptBloxdIds.has(zC) && vC,
          nC = pC ? this.loadedUnitByBloxdId.get(zC) : void 0,
          MC = null !== (FC = GC.find((CC => CC.width === (null === nC || void 0 === nC ? void 0 : nC.width) && CC.height === nC.height))) && void 0 !== FC ? FC : GC[0],
          NC = uC(cC, MC, {
            width: yC,
            height: kC
          }, EC.c),
          iC = {
            x1: NC.left / yC * 100,
            y1: NC.top / kC * 100,
            x2: NC.right / yC * 100,
            y2: NC.bottom / kC * 100
          };
        this.keptBloxdIds.delete(zC), this.bannerPlacementByBloxdId.set(zC, IC), this.renderedDivByBloxdId.set(zC, CC.divId), this.loadedUnitByBloxdId.set(zC, MC), console.log(`AD ${zC}: AdMob renderBanner placementId=${IC}${pC?" (kept ad)":""} unit=${MC.width}x${MC.height} box=`, iC, "sizes=", GC), pC || (this.filledPlacements.delete(IC), this.answers.requested(IC, vC && this.loadsAwaitingAnswer.has(IC)), this.loadsAwaitingAnswer.add(IC), (0, aC.j)("site_sdk")), gC.appBridge.emit("ads.showBanner", {
          placementId: IC,
          ...iC,
          sizes: GC
        })
      }
      clearBanner(CC) {
        const FC = (0, VC.c)(CC),
          zC = this.bannerPlacementByBloxdId.get(FC);
        if (void 0 === zC) return;
        const IC = this.renderedDivByBloxdId.get(FC);
        IC === CC.divId ? (console.log(`AD ${FC}: AdMob clearBanner placementId=${zC}`), this.dropBanner(FC, zC)) : console.log(`AD ${FC}: AdMob clearBanner for ${CC.divId} ignored: the slot's banner is ${IC}'s`)
      }
      dropBanner(CC, FC) {
        this.answers.closed(FC, this.loadsAwaitingAnswer.has(FC)), this.bannerPlacementByBloxdId.delete(CC), this.renderedDivByBloxdId.delete(CC), this.loadedUnitByBloxdId.delete(CC), this.keptBloxdIds.delete(CC), this.bannerFirstResponseSeen.delete(FC), this.filledPlacements.delete(FC), gC.appBridge.emit("ads.hideBanner", {
          placementId: FC
        })
      }
      isBannerKept(CC) {
        return this.keptBloxdIds.has((0, VC.c)(CC))
      }
      hideKeepingBanner(CC) {
        const FC = (0, VC.c)(CC),
          zC = this.bannerPlacementByBloxdId.get(FC);
        return !(void 0 === zC || !this.filledPlacements.has(zC) || !gC.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(FC), console.log(`AD ${FC}: AdMob hides its banner, keeping the ad, placementId=${zC}`), gC.appBridge.emit("ads.hideBanner", {
          placementId: zC,
          keep: !0
        }), !0)
      }
      clearKeptBanner(CC) {
        const FC = (0, VC.c)(CC),
          zC = this.bannerPlacementByBloxdId.get(FC);
        this.keptBloxdIds.has(FC) && void 0 !== zC && (console.log(`AD ${FC}: AdMob drops its kept ad, placementId=${zC}`), this.dropBanner(FC, zC))
      }
      isPlacementKept(CC) {
        for (const FC of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(FC) === CC) return !0;
        return !1
      }
      isPlacementUp(CC) {
        for (const FC of this.bannerPlacementByBloxdId.values())
          if (FC === CC) return !0;
        return !1
      }
      dropKeptAdsOf(CC, FC) {
        for (const zC of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(zC) === CC && (console.log(`AD ${zC}: AdMob drops its kept ad (${FC}), placementId=${CC}`), this.dropBanner(zC, CC))
      }
      canShowBloxdAd(CC) {
        return !1
      }
    }
  },
  11527: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC) {
      return null !== IC && IC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);