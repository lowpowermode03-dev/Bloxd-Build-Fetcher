export const id = 217;
export const ids = [217];
export const modules = {
  10468: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AdMobSdkAdaptor: () => DF
    });
    var EF = yF(1758),
      VF = yF(15),
      UF = yF(7180),
      ZF = yF(2309),
      pF = yF(2340),
      uF = yF(865),
      HF = yF(10470),
      NF = yF(1968),
      rF = yF(1980),
      AF = yF(1973);

    function CF(FF, LF, yF) {
      try {
        (0, rF.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: FF,
          durationMs: (0, AF.e)(LF, uF.jb),
          ...void 0 !== yF && {
            elementValue: yF
          },
          ...(0, NF.d)()
        })
      } catch (EF) {
        console.error("App ad milestones failed:", EF)
      }
    }
    const JF = new Set(["busy", "unsupported", "notInApp"]);
    const GF = [];
    let eF = !1;

    function bF(FF) {
      const LF = GF.find((LF => LF.requestName === FF));
      void 0 === LF || LF.opened || (LF.opened = !0, CF("app_ad_opened", performance.now() - LF.requestedAtMs))
    }

    function vF(FF, LF, yF, EF, VF) {
      const UF = performance.now();
      queueMicrotask((() => {
        ! function(FF, LF, yF, EF, VF, UF) {
          CF("app_ad_requested", yF, FF), eF || (eF = !0, (0, ZF.observeAppRequestProgress)(bF));
          const uF = {
            requestName: LF,
            requestedAtMs: yF,
            opened: !1
          };
          GF.push(uF);
          let HF = !1;
          const NF = () => {
            !HF && document.hidden && (HF = !0, CF("app_ad_hidden_proxy", performance.now() - yF))
          };
          document.addEventListener("visibilitychange", NF);
          let rF = "error";
          EF.then((FF => {
            rF = UF(FF), QF(uF, NF)
          }), (FF => {
            rF = function(FF) {
              return FF instanceof pF.b ? "timeout" === FF.code ? "timeout" : JF.has(FF.code) ? "refused" : "error" : "error"
            }(FF), QF(uF, NF)
          })), VF.finally((() => {
            CF("app_ad_closed", performance.now() - yF, rF)
          }))
        }(FF, LF, UF, yF, EF, VF)
      }))
    }

    function QF(FF, LF) {
      document.removeEventListener("visibilitychange", LF), GF.splice(GF.indexOf(FF), 1)
    }(0, HF.d)((function(FF) {
      return GF.some((LF => LF.opened || FF - LF.requestedAtMs < 15e3))
    }));
    var MF = yF(784),
      wF = yF(6452),
      aF = yF(2360);
    const RF = Math.random() < .25,
      qF = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      gF = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      fF = new Set(uF.c);
    class tF {
      constructor(FF) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [LF, yF] of Object.entries(FF)) void 0 !== yF && this.slotByPlacement.set(yF, LF)
      }
      requested(FF, LF) {
        LF ? this.br(FF, "load", "superseded", null) : this.lastEventAtMs.set(FF, performance.now())
      }
      closed(FF, LF) {
        LF && this.br(FF, "load", "closed", null)
      }
      answered(FF, LF, yF, EF) {
        let {
          answersLoad: VF,
          up: UF,
          Ar: ZF
        } = LF;
        if (!UF && !VF) return;
        let pF = "refresh";
        UF ? VF ? pF = "load" : ZF && (pF = "hidden") : pF = "late";
        const uF = function(FF, LF) {
          var yF, EF;
          if (FF) return "filled";
          if (null === LF) return "other";
          if (qF.has(LF)) return "kept_dropped";
          const VF = null === (yF = gF.exec(LF)) || void 0 === yF || null === (EF = yF[1]) || void 0 === EF ? void 0 : EF.replaceAll("-", "_");
          return void 0 !== VF && fF.has(VF) ? VF : "other"
        }(yF, EF);
        this.br(FF, pF, uF, EF), this.lastEventAtMs.set(FF, performance.now())
      }
      br(FF, LF, EF, VF) {
        const UF = this.slotByPlacement.get(FF);
        var ZF, pF;
        if (RF && void 0 !== UF) try {
          var HF;
          const CF = performance.now();
          (0, rF.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, AF.e)(CF - (null !== (HF = this.lastEventAtMs.get(FF)) && void 0 !== HF ? HF : CF), uF.jb),
            elementValue: `${UF}:${LF}:${EF}`,
            ...(0, NF.d)()
          }), null !== VF && "kept_dropped" !== EF && (ZF = `${UF}_${EF}`, pF = VF, Promise.resolve().then((() => yF(2426))).then((FF => {
            let {
              reportClientError: LF
            } = FF;
            LF("app_banner", pF, ZF, !1, 3)
          }), (FF => {
            console.warn("App banner answers: couldn't load the error reporter", FF)
          })))
        } catch (CF) {
          console.warn("App banner answers failed:", CF)
        }
      }
    }
    var XF = yF(5743),
      kF = yF(439),
      PF = yF(6063);

    function nF(FF, LF, yF, EF) {
      const VF = (FF + LF - yF) / 2,
        UF = yF >= EF ? (EF - yF) / 2 : kF.b.clamp(VF, 0, EF - yF);
      return kF.b.clamp(UF, Math.min(FF, LF - yF), Math.max(FF, LF - yF))
    }
    const IF = {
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
    class DF extends EF.b {
      constructor(FF) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = IF[FF], this.answers = new tF(this.adUnitIds.banners), (0, ZF.observeAppRequestProgress)((FF => {
          const LF = this.unsettledInterstitials[0];
          var yF;
          "ads.showInterstitial" !== FF || void 0 === LF || LF.opened || (LF.opened = !0, null === (yF = LF.onCovers) || void 0 === yF || yF.call(LF))
        })), ZF.appBridge.on("ads.bannerStatus", (FF => {
          let {
            placementId: LF,
            shown: yF,
            error: EF
          } = FF;
          const VF = this.loadsAwaitingAnswer.delete(LF),
            UF = this.isPlacementUp(LF);
          if (this.answers.answered(LF, {
              answersLoad: VF,
              up: UF,
              Ar: this.isPlacementKept(LF)
            }, yF, EF), !this.isPlacementUp(LF)) return VF && (0, aF.k)(yF), void console.debug(`AD ${LF}: AdMob banner report for a banner no longer up, ignored: shown=${yF} ${EF}`);
          const ZF = !this.bannerFirstResponseSeen.has(LF);
          this.bannerFirstResponseSeen.add(LF), yF ? this.filledPlacements.add(LF) : (this.filledPlacements.delete(LF), this.dropKeptAdsOf(LF, EF)), ZF ? ((0, aF.k)(yF), yF ? console.log(`AD ${LF}: AdMob banner loaded`) : console.warn(`AD ${LF}: AdMob banner failed to load: ${EF}`)) : yF || console.warn(`AD ${LF}: AdMob banner not shown after its first load: ${EF}`)
        }))
      }
      static async setup() {
        const FF = "mobileIos" === MF.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${FF}`), new DF(FF)
      }
      muteGameDuring(FF) {
        return this.fullScreenAdsInFlight++, VF.b.set({
          soundOnFromAd: !1
        }), FF.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (VF.b.set({
            soundOnFromAd: !0
          }), UF.e.recoverAudio())
        }))
      }
      playRewarded(FF, LF) {
        const yF = this.adUnitIds.rewarded,
          EF = ZF.appBridge.request("ads.showRewarded", {
            placementId: yF
          });
        vF("rewarded", "ads.showRewarded", EF, this.muteGameDuring(EF).then((yF => {
          let {
            rewarded: EF
          } = yF;
          EF ? FF() : LF()
        }), (FF => {
          console.warn(`AD ${yF}: AdMob rewarded failed:`, FF), LF()
        })), (FF => {
          let {
            rewarded: LF
          } = FF;
          return LF ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(FF, LF, yF) {
        const EF = this.adUnitIds.interstitial,
          VF = {
            placementId: EF,
            onCovers: yF,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(VF);
        const UF = ZF.appBridge.request("ads.showInterstitial", {
            placementId: EF
          }),
          pF = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(VF), 1)
          };
        UF.then(pF, pF);
        vF(LF, "ads.showInterstitial", UF, this.muteGameDuring(UF).then((() => {
          FF()
        }), (LF => {
          console.warn(`AD ${EF}: AdMob interstitial failed:`, LF), FF()
        })), (FF => {
          let {
            shown: LF
          } = FF;
          return LF ? "shown" : VF.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const FF = this.unsettledInterstitials.at(-1);
        if (void 0 === FF || FF.opened || !ZF.appBridge.supports("ads", 3)) return;
        FF.skipped = !0;
        const {
          placementId: LF
        } = FF;
        ZF.appBridge.request("ads.cancelFullScreenAd", {
          placementId: LF
        }).then((FF => {
          let {
            stopped: yF
          } = FF;
          console.log(`AD ${LF}: AdMob interstitial skipped, ${yF?"stopped loading":"already showing or settled"}`)
        }), (FF => {
          console.warn(`AD ${LF}: AdMob interstitial cancel failed:`, FF)
        }))
      }
      renderBanner(FF) {
        var LF;
        const yF = (0, wF.b)(FF),
          EF = this.adUnitIds.banners[yF];
        if (void 0 === EF) return;
        const VF = document.getElementById(FF.divId);
        if (!VF) return console.warn(`AD ${yF}: AdMob renderBanner called but div ${FF.divId} is not in DOM`), void this.clearKeptBanner(FF);
        const UF = VF.getBoundingClientRect(),
          pF = window.innerWidth,
          uF = window.innerHeight;
        if (0 === pF || 0 === uF) return console.warn(`AD ${yF}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(FF);
        const HF = (0, XF.g)(FF.alias, UF.width, UF.height);
        if (0 === HF.length) {
          console.log(`AD ${yF}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${UF.width}x${UF.height} slot`);
          const FF = this.bannerPlacementByBloxdId.get(yF);
          return void(void 0 !== FF && this.dropBanner(yF, FF))
        }
        const NF = this.bannerPlacementByBloxdId.get(yF) === EF,
          rF = this.keptBloxdIds.has(yF) && NF,
          AF = rF ? this.loadedUnitByBloxdId.get(yF) : void 0,
          CF = null !== (LF = HF.find((FF => FF.width === (null === AF || void 0 === AF ? void 0 : AF.width) && FF.height === AF.height))) && void 0 !== LF ? LF : HF[0],
          JF = function(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const VF = nF(FF.left, FF.right, LF.width, yF.width),
              UF = nF(FF.top, FF.bottom, LF.height, yF.height),
              ZF = {
                left: VF,
                top: UF,
                right: VF + LF.width,
                bottom: UF + LF.height
              };
            return ZF.left >= -1 && ZF.top >= -1 && ZF.right <= yF.width + 1 && ZF.bottom <= yF.height + 1 ? (0, PF.i)(ZF, LF.width * EF / 2, LF.height * EF / 2) : {
              left: kF.b.clamp(FF.left, 0, yF.width),
              top: kF.b.clamp(FF.top, 0, yF.height),
              right: kF.b.clamp(FF.right, 0, yF.width),
              bottom: kF.b.clamp(FF.bottom, 0, yF.height)
            }
          }(UF, CF, {
            width: pF,
            height: uF
          }, XF.d),
          GF = {
            x1: JF.left / pF * 100,
            y1: JF.top / uF * 100,
            x2: JF.right / pF * 100,
            y2: JF.bottom / uF * 100
          };
        this.keptBloxdIds.delete(yF), this.bannerPlacementByBloxdId.set(yF, EF), this.renderedDivByBloxdId.set(yF, FF.divId), this.loadedUnitByBloxdId.set(yF, CF), console.log(`AD ${yF}: AdMob renderBanner placementId=${EF}${rF?" (kept ad)":""} unit=${CF.width}x${CF.height} box=`, GF, "sizes=", HF), rF || (this.filledPlacements.delete(EF), this.answers.requested(EF, NF && this.loadsAwaitingAnswer.has(EF)), this.loadsAwaitingAnswer.add(EF), (0, aF.g)("site_sdk")), ZF.appBridge.emit("ads.showBanner", {
          placementId: EF,
          ...GF,
          sizes: HF
        })
      }
      clearBanner(FF) {
        const LF = (0, wF.b)(FF),
          yF = this.bannerPlacementByBloxdId.get(LF);
        if (void 0 === yF) return;
        const EF = this.renderedDivByBloxdId.get(LF);
        EF === FF.divId ? (console.log(`AD ${LF}: AdMob clearBanner placementId=${yF}`), this.dropBanner(LF, yF)) : console.log(`AD ${LF}: AdMob clearBanner for ${FF.divId} ignored: the slot's banner is ${EF}'s`)
      }
      dropBanner(FF, LF) {
        this.answers.closed(LF, this.loadsAwaitingAnswer.has(LF)), this.bannerPlacementByBloxdId.delete(FF), this.renderedDivByBloxdId.delete(FF), this.loadedUnitByBloxdId.delete(FF), this.keptBloxdIds.delete(FF), this.bannerFirstResponseSeen.delete(LF), this.filledPlacements.delete(LF), ZF.appBridge.emit("ads.hideBanner", {
          placementId: LF
        })
      }
      isBannerKept(FF) {
        return this.keptBloxdIds.has((0, wF.b)(FF))
      }
      hideKeepingBanner(FF) {
        const LF = (0, wF.b)(FF),
          yF = this.bannerPlacementByBloxdId.get(LF);
        return !(void 0 === yF || !this.filledPlacements.has(yF) || !ZF.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(LF), console.log(`AD ${LF}: AdMob hides its banner, keeping the ad, placementId=${yF}`), ZF.appBridge.emit("ads.hideBanner", {
          placementId: yF,
          keep: !0
        }), !0)
      }
      clearKeptBanner(FF) {
        const LF = (0, wF.b)(FF),
          yF = this.bannerPlacementByBloxdId.get(LF);
        this.keptBloxdIds.has(LF) && void 0 !== yF && (console.log(`AD ${LF}: AdMob drops its kept ad, placementId=${yF}`), this.dropBanner(LF, yF))
      }
      isPlacementKept(FF) {
        for (const LF of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(LF) === FF) return !0;
        return !1
      }
      isPlacementUp(FF) {
        for (const LF of this.bannerPlacementByBloxdId.values())
          if (LF === FF) return !0;
        return !1
      }
      dropKeptAdsOf(FF, LF) {
        for (const yF of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(yF) === FF && (console.log(`AD ${yF}: AdMob drops its kept ad (${LF}), placementId=${FF}`), this.dropBanner(yF, FF))
      }
      canShowBloxdAd(FF) {
        return !1
      }
    }
  },
  10470: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      d: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF) {
      return null !== EF && EF(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);