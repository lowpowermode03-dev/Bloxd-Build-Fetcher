export const id = 220;
export const ids = [220];
export const modules = {
  10787: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AdMobSdkAdaptor: () => st
    });
    var kt = Bt(1751),
      St = Bt(13),
      Nt = Bt(7359),
      gt = Bt(2256),
      Lt = Bt(2297),
      Yt = Bt(928),
      Dt = Bt(10794),
      dt = Bt(1947),
      xt = Bt(1957),
      nt = Bt(1951);

    function Ut(tt, rt, Bt) {
      try {
        (0, xt.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: tt,
          durationMs: (0, nt.d)(rt, Yt.kb),
          ...void 0 !== Bt && {
            elementValue: Bt
          },
          ...(0, dt.d)()
        })
      } catch (kt) {
        console.error("App ad milestones failed:", kt)
      }
    }
    const Mt = new Set(["busy", "unsupported", "notInApp"]);
    const it = [];
    let Wt = !1;

    function ft(tt) {
      const rt = it.find((rt => rt.requestName === tt));
      void 0 === rt || rt.opened || (rt.opened = !0, Ut("app_ad_opened", performance.now() - rt.requestedAtMs))
    }

    function Kt(tt, rt, Bt, kt, St) {
      const Nt = performance.now();
      queueMicrotask((() => {
        ! function(tt, rt, Bt, kt, St, Nt) {
          Ut("app_ad_requested", Bt, tt), Wt || (Wt = !0, (0, gt.observeAppRequestProgress)(ft));
          const Yt = {
            requestName: rt,
            requestedAtMs: Bt,
            opened: !1
          };
          it.push(Yt);
          let Dt = !1;
          const dt = () => {
            !Dt && document.hidden && (Dt = !0, Ut("app_ad_hidden_proxy", performance.now() - Bt))
          };
          document.addEventListener("visibilitychange", dt);
          let xt = "error";
          kt.then((tt => {
            xt = Nt(tt), Zt(Yt, dt)
          }), (tt => {
            xt = function(tt) {
              return tt instanceof Lt.c ? "timeout" === tt.code ? "timeout" : Mt.has(tt.code) ? "refused" : "error" : "error"
            }(tt), Zt(Yt, dt)
          })), St.finally((() => {
            Ut("app_ad_closed", performance.now() - Bt, xt)
          }))
        }(tt, rt, Nt, Bt, kt, St)
      }))
    }

    function Zt(tt, rt) {
      document.removeEventListener("visibilitychange", rt), it.splice(it.indexOf(tt), 1)
    }(0, Dt.f)((function(tt) {
      return it.some((rt => rt.opened || tt - rt.requestedAtMs < 15e3))
    }));
    var Xt = Bt(855),
      Qt = Bt(6602),
      wt = Bt(2310);
    const ht = Math.random() < .25,
      Ot = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      jt = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Pt = new Set(Yt.b);
    class ct {
      constructor(tt) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [rt, Bt] of Object.entries(tt)) void 0 !== Bt && this.slotByPlacement.set(Bt, rt)
      }
      requested(tt, rt) {
        rt ? this.report(tt, "load", "superseded", null) : this.lastEventAtMs.set(tt, performance.now())
      }
      closed(tt, rt) {
        rt && this.report(tt, "load", "closed", null)
      }
      answered(tt, rt, Bt, kt) {
        let {
          answersLoad: St,
          up: Nt,
          Vx: gt
        } = rt;
        if (!Nt && !St) return;
        let Lt = "refresh";
        Nt ? St ? Lt = "load" : gt && (Lt = "hidden") : Lt = "late";
        const Yt = function(tt, rt) {
          var Bt, kt;
          if (tt) return "filled";
          if (null === rt) return "other";
          if (Ot.has(rt)) return "kept_dropped";
          const St = null === (Bt = jt.exec(rt)) || void 0 === Bt || null === (kt = Bt[1]) || void 0 === kt ? void 0 : kt.replaceAll("-", "_");
          return void 0 !== St && Pt.has(St) ? St : "other"
        }(Bt, kt);
        this.report(tt, Lt, Yt, kt), this.lastEventAtMs.set(tt, performance.now())
      }
      report(tt, rt, kt, St) {
        const Nt = this.slotByPlacement.get(tt);
        var gt, Lt;
        if (ht && void 0 !== Nt) try {
          var Dt;
          const Ut = performance.now();
          (0, xt.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, nt.d)(Ut - (null !== (Dt = this.lastEventAtMs.get(tt)) && void 0 !== Dt ? Dt : Ut), Yt.kb),
            elementValue: `${Nt}:${rt}:${kt}`,
            ...(0, dt.d)()
          }), null !== St && "kept_dropped" !== kt && (gt = `${Nt}_${kt}`, Lt = St, Promise.resolve().then((() => Bt(2362))).then((tt => {
            let {
              reportClientError: rt
            } = tt;
            rt("app_banner", Lt, gt, !1, 3)
          }), (tt => {
            console.warn("App banner answers: couldn't load the error reporter", tt)
          })))
        } catch (Ut) {
          console.warn("App banner answers failed:", Ut)
        }
      }
    }
    var bt = Bt(5918),
      mt = Bt(155),
      yt = Bt(6215);

    function Ft(tt, rt, Bt, kt) {
      const St = (tt + rt - Bt) / 2,
        Nt = Bt >= kt ? (kt - Bt) / 2 : mt.c.clamp(St, 0, kt - Bt);
      return mt.c.clamp(Nt, Math.min(tt, rt - Bt), Math.max(tt, rt - Bt))
    }
    const pt = {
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
    class st extends kt.e {
      constructor(tt) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = pt[tt], this.answers = new ct(this.adUnitIds.banners), (0, gt.observeAppRequestProgress)((tt => {
          const rt = this.unsettledInterstitials[0];
          var Bt;
          "ads.showInterstitial" !== tt || void 0 === rt || rt.opened || (rt.opened = !0, null === (Bt = rt.onCovers) || void 0 === Bt || Bt.call(rt))
        })), gt.appBridge.on("ads.bannerStatus", (tt => {
          let {
            placementId: rt,
            shown: Bt,
            error: kt
          } = tt;
          const St = this.loadsAwaitingAnswer.delete(rt),
            Nt = this.isPlacementUp(rt);
          if (this.answers.answered(rt, {
              answersLoad: St,
              up: Nt,
              Vx: this.isPlacementKept(rt)
            }, Bt, kt), !this.isPlacementUp(rt)) return St && (0, wt.k)(Bt), void console.debug(`AD ${rt}: AdMob banner report for a banner no longer up, ignored: shown=${Bt} ${kt}`);
          const gt = !this.bannerFirstResponseSeen.has(rt);
          this.bannerFirstResponseSeen.add(rt), Bt ? this.filledPlacements.add(rt) : (this.filledPlacements.delete(rt), this.dropKeptAdsOf(rt, kt)), gt ? ((0, wt.k)(Bt), Bt ? console.log(`AD ${rt}: AdMob banner loaded`) : console.warn(`AD ${rt}: AdMob banner failed to load: ${kt}`)) : Bt || console.warn(`AD ${rt}: AdMob banner not shown after its first load: ${kt}`)
        }))
      }
      static async setup() {
        const tt = "mobileIos" === Xt.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${tt}`), new st(tt)
      }
      muteGameDuring(tt) {
        return this.fullScreenAdsInFlight++, St.e.set({
          soundOnFromAd: !1
        }), tt.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (St.e.set({
            soundOnFromAd: !0
          }), Nt.e.recoverAudio())
        }))
      }
      playRewarded(tt, rt) {
        const Bt = this.adUnitIds.rewarded,
          kt = gt.appBridge.request("ads.showRewarded", {
            placementId: Bt
          });
        Kt("rewarded", "ads.showRewarded", kt, this.muteGameDuring(kt).then((Bt => {
          let {
            rewarded: kt
          } = Bt;
          kt ? tt() : rt()
        }), (tt => {
          console.warn(`AD ${Bt}: AdMob rewarded failed:`, tt), rt()
        })), (tt => {
          let {
            rewarded: rt
          } = tt;
          return rt ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(tt, rt, Bt) {
        const kt = this.adUnitIds.interstitial,
          St = {
            placementId: kt,
            onCovers: Bt,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(St);
        const Nt = gt.appBridge.request("ads.showInterstitial", {
            placementId: kt
          }),
          Lt = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(St), 1)
          };
        Nt.then(Lt, Lt);
        Kt(rt, "ads.showInterstitial", Nt, this.muteGameDuring(Nt).then((() => {
          tt()
        }), (rt => {
          console.warn(`AD ${kt}: AdMob interstitial failed:`, rt), tt()
        })), (tt => {
          let {
            shown: rt
          } = tt;
          return rt ? "shown" : St.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const tt = this.unsettledInterstitials.at(-1);
        if (void 0 === tt || tt.opened || !gt.appBridge.supports("ads", 3)) return;
        tt.skipped = !0;
        const {
          placementId: rt
        } = tt;
        gt.appBridge.request("ads.cancelFullScreenAd", {
          placementId: rt
        }).then((tt => {
          let {
            stopped: Bt
          } = tt;
          console.log(`AD ${rt}: AdMob interstitial skipped, ${Bt?"stopped loading":"already showing or settled"}`)
        }), (tt => {
          console.warn(`AD ${rt}: AdMob interstitial cancel failed:`, tt)
        }))
      }
      renderBanner(tt) {
        var rt;
        const Bt = (0, Qt.b)(tt),
          kt = this.adUnitIds.banners[Bt];
        if (void 0 === kt) return;
        const St = document.getElementById(tt.divId);
        if (!St) return console.warn(`AD ${Bt}: AdMob renderBanner called but div ${tt.divId} is not in DOM`), void this.clearKeptBanner(tt);
        const Nt = St.getBoundingClientRect(),
          Lt = window.innerWidth,
          Yt = window.innerHeight;
        if (0 === Lt || 0 === Yt) return console.warn(`AD ${Bt}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(tt);
        const Dt = (0, bt.g)(tt.alias, Nt.width, Nt.height);
        if (0 === Dt.length) {
          console.log(`AD ${Bt}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Nt.width}x${Nt.height} slot`);
          const tt = this.bannerPlacementByBloxdId.get(Bt);
          return void(void 0 !== tt && this.dropBanner(Bt, tt))
        }
        const dt = this.bannerPlacementByBloxdId.get(Bt) === kt,
          xt = this.keptBloxdIds.has(Bt) && dt,
          nt = xt ? this.loadedUnitByBloxdId.get(Bt) : void 0,
          Ut = null !== (rt = Dt.find((tt => tt.width === (null === nt || void 0 === nt ? void 0 : nt.width) && tt.height === nt.height))) && void 0 !== rt ? rt : Dt[0],
          Mt = function(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const St = Ft(tt.left, tt.right, rt.width, Bt.width),
              Nt = Ft(tt.top, tt.bottom, rt.height, Bt.height),
              gt = {
                left: St,
                top: Nt,
                right: St + rt.width,
                bottom: Nt + rt.height
              };
            return gt.left >= -1 && gt.top >= -1 && gt.right <= Bt.width + 1 && gt.bottom <= Bt.height + 1 ? (0, yt.i)(gt, rt.width * kt / 2, rt.height * kt / 2) : {
              left: mt.c.clamp(tt.left, 0, Bt.width),
              top: mt.c.clamp(tt.top, 0, Bt.height),
              right: mt.c.clamp(tt.right, 0, Bt.width),
              bottom: mt.c.clamp(tt.bottom, 0, Bt.height)
            }
          }(Nt, Ut, {
            width: Lt,
            height: Yt
          }, bt.e),
          it = {
            x1: Mt.left / Lt * 100,
            y1: Mt.top / Yt * 100,
            x2: Mt.right / Lt * 100,
            y2: Mt.bottom / Yt * 100
          };
        this.keptBloxdIds.delete(Bt), this.bannerPlacementByBloxdId.set(Bt, kt), this.renderedDivByBloxdId.set(Bt, tt.divId), this.loadedUnitByBloxdId.set(Bt, Ut), console.log(`AD ${Bt}: AdMob renderBanner placementId=${kt}${xt?" (kept ad)":""} unit=${Ut.width}x${Ut.height} box=`, it, "sizes=", Dt), xt || (this.filledPlacements.delete(kt), this.answers.requested(kt, dt && this.loadsAwaitingAnswer.has(kt)), this.loadsAwaitingAnswer.add(kt), (0, wt.i)("site_sdk")), gt.appBridge.emit("ads.showBanner", {
          placementId: kt,
          ...it,
          sizes: Dt
        })
      }
      clearBanner(tt) {
        const rt = (0, Qt.b)(tt),
          Bt = this.bannerPlacementByBloxdId.get(rt);
        if (void 0 === Bt) return;
        const kt = this.renderedDivByBloxdId.get(rt);
        kt === tt.divId ? (console.log(`AD ${rt}: AdMob clearBanner placementId=${Bt}`), this.dropBanner(rt, Bt)) : console.log(`AD ${rt}: AdMob clearBanner for ${tt.divId} ignored: the slot's banner is ${kt}'s`)
      }
      dropBanner(tt, rt) {
        this.answers.closed(rt, this.loadsAwaitingAnswer.has(rt)), this.bannerPlacementByBloxdId.delete(tt), this.renderedDivByBloxdId.delete(tt), this.loadedUnitByBloxdId.delete(tt), this.keptBloxdIds.delete(tt), this.bannerFirstResponseSeen.delete(rt), this.filledPlacements.delete(rt), gt.appBridge.emit("ads.hideBanner", {
          placementId: rt
        })
      }
      isBannerKept(tt) {
        return this.keptBloxdIds.has((0, Qt.b)(tt))
      }
      hideKeepingBanner(tt) {
        const rt = (0, Qt.b)(tt),
          Bt = this.bannerPlacementByBloxdId.get(rt);
        return !(void 0 === Bt || !this.filledPlacements.has(Bt) || !gt.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(rt), console.log(`AD ${rt}: AdMob hides its banner, keeping the ad, placementId=${Bt}`), gt.appBridge.emit("ads.hideBanner", {
          placementId: Bt,
          keep: !0
        }), !0)
      }
      clearKeptBanner(tt) {
        const rt = (0, Qt.b)(tt),
          Bt = this.bannerPlacementByBloxdId.get(rt);
        this.keptBloxdIds.has(rt) && void 0 !== Bt && (console.log(`AD ${rt}: AdMob drops its kept ad, placementId=${Bt}`), this.dropBanner(rt, Bt))
      }
      isPlacementKept(tt) {
        for (const rt of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(rt) === tt) return !0;
        return !1
      }
      isPlacementUp(tt) {
        for (const rt of this.bannerPlacementByBloxdId.values())
          if (rt === tt) return !0;
        return !1
      }
      dropKeptAdsOf(tt, rt) {
        for (const Bt of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Bt) === tt && (console.log(`AD ${Bt}: AdMob drops its kept ad (${rt}), placementId=${tt}`), this.dropBanner(Bt, tt))
      }
      canShowBloxdAd(tt) {
        return !1
      }
    }
  },
  10794: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt) {
      return null !== kt && kt(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);