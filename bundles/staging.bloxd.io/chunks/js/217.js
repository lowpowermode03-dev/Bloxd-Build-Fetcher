export const id = 217;
export const ids = [217];
export const modules = {
  10523: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AdMobSdkAdaptor: () => wk
    });
    var Qk = Gk(1715),
      hk = Gk(19),
      ck = Gk(7193),
      xk = Gk(2231),
      Hk = Gk(2266),
      Jk = Gk(902),
      dk = Gk(10528),
      Zk = Gk(1943),
      jk = Gk(1953),
      Mk = Gk(1946);

    function nk(kk, mk, Gk) {
      try {
        (0, jk.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: kk,
          durationMs: (0, Mk.c)(mk, Jk._),
          ...void 0 !== Gk && {
            elementValue: Gk
          },
          ...(0, Zk.b)()
        })
      } catch (Qk) {
        console.error("App ad milestones failed:", Qk)
      }
    }
    const ek = new Set(["busy", "unsupported", "notInApp"]);
    const Xk = [];
    let Uk = !1;

    function gk(kk) {
      const mk = Xk.find((mk => mk.requestName === kk));
      void 0 === mk || mk.opened || (mk.opened = !0, nk("app_ad_opened", performance.now() - mk.requestedAtMs))
    }

    function lk(kk, mk, Gk, Qk, hk) {
      const ck = performance.now();
      queueMicrotask((() => {
        ! function(kk, mk, Gk, Qk, hk, ck) {
          nk("app_ad_requested", Gk, kk), Uk || (Uk = !0, (0, xk.observeAppRequestProgress)(gk));
          const Jk = {
            requestName: mk,
            requestedAtMs: Gk,
            opened: !1
          };
          Xk.push(Jk);
          let dk = !1;
          const Zk = () => {
            !dk && document.hidden && (dk = !0, nk("app_ad_hidden_proxy", performance.now() - Gk))
          };
          document.addEventListener("visibilitychange", Zk);
          let jk = "error";
          Qk.then((kk => {
            jk = ck(kk), pk(Jk, Zk)
          }), (kk => {
            jk = function(kk) {
              return kk instanceof Hk.b ? "timeout" === kk.code ? "timeout" : ek.has(kk.code) ? "refused" : "error" : "error"
            }(kk), pk(Jk, Zk)
          })), hk.finally((() => {
            nk("app_ad_closed", performance.now() - Gk, jk)
          }))
        }(kk, mk, ck, Gk, Qk, hk)
      }))
    }

    function pk(kk, mk) {
      document.removeEventListener("visibilitychange", mk), Xk.splice(Xk.indexOf(kk), 1)
    }(0, dk.f)((function(kk) {
      return Xk.some((mk => mk.opened || kk - mk.requestedAtMs < 15e3))
    }));
    var qk = Gk(822),
      Ck = Gk(6464),
      Rk = Gk(2279);
    const Pk = Math.random() < .25,
      Lk = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      ik = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Ik = new Set(Jk.e);
    class Tk {
      constructor(kk) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [mk, Gk] of Object.entries(kk)) void 0 !== Gk && this.slotByPlacement.set(Gk, mk)
      }
      requested(kk, mk) {
        mk ? this.Ej(kk, "load", "superseded", null) : this.lastEventAtMs.set(kk, performance.now())
      }
      closed(kk, mk) {
        mk && this.Ej(kk, "load", "closed", null)
      }
      answered(kk, mk, Gk, Qk) {
        let {
          answersLoad: hk,
          up: ck,
          Sj: xk
        } = mk;
        if (!ck && !hk) return;
        let Hk = "refresh";
        ck ? hk ? Hk = "load" : xk && (Hk = "hidden") : Hk = "late";
        const Jk = function(kk, mk) {
          var Gk, Qk;
          if (kk) return "filled";
          if (null === mk) return "other";
          if (Lk.has(mk)) return "kept_dropped";
          const hk = null === (Gk = ik.exec(mk)) || void 0 === Gk || null === (Qk = Gk[1]) || void 0 === Qk ? void 0 : Qk.replaceAll("-", "_");
          return void 0 !== hk && Ik.has(hk) ? hk : "other"
        }(Gk, Qk);
        this.Ej(kk, Hk, Jk, Qk), this.lastEventAtMs.set(kk, performance.now())
      }
      Ej(kk, mk, Qk, hk) {
        const ck = this.slotByPlacement.get(kk);
        var xk, Hk;
        if (Pk && void 0 !== ck) try {
          var dk;
          const nk = performance.now();
          (0, jk.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, Mk.c)(nk - (null !== (dk = this.lastEventAtMs.get(kk)) && void 0 !== dk ? dk : nk), Jk._),
            elementValue: `${ck}:${mk}:${Qk}`,
            ...(0, Zk.b)()
          }), null !== hk && "kept_dropped" !== Qk && (xk = `${ck}_${Qk}`, Hk = hk, Promise.resolve().then((() => Gk(2349))).then((kk => {
            let {
              reportClientError: mk
            } = kk;
            mk("app_banner", Hk, xk, !1, 3)
          }), (kk => {
            console.warn("App banner answers: couldn't load the error reporter", kk)
          })))
        } catch (nk) {
          console.warn("App banner answers failed:", nk)
        }
      }
    }
    var vk = Gk(5774),
      Sk = Gk(450),
      uk = Gk(6068);

    function Dk(kk, mk, Gk, Qk) {
      const hk = (kk + mk - Gk) / 2,
        ck = Gk >= Qk ? (Qk - Gk) / 2 : Sk.d.clamp(hk, 0, Qk - Gk);
      return Sk.d.clamp(ck, Math.min(kk, mk - Gk), Math.max(kk, mk - Gk))
    }
    const ak = {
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
    class wk extends Qk.d {
      constructor(kk) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = ak[kk], this.answers = new Tk(this.adUnitIds.banners), (0, xk.observeAppRequestProgress)((kk => {
          const mk = this.unsettledInterstitials[0];
          var Gk;
          "ads.showInterstitial" !== kk || void 0 === mk || mk.opened || (mk.opened = !0, null === (Gk = mk.onCovers) || void 0 === Gk || Gk.call(mk))
        })), xk.appBridge.on("ads.bannerStatus", (kk => {
          let {
            placementId: mk,
            shown: Gk,
            error: Qk
          } = kk;
          const hk = this.loadsAwaitingAnswer.delete(mk),
            ck = this.isPlacementUp(mk);
          if (this.answers.answered(mk, {
              answersLoad: hk,
              up: ck,
              Sj: this.isPlacementKept(mk)
            }, Gk, Qk), !this.isPlacementUp(mk)) return hk && (0, Rk.h)(Gk), void console.debug(`AD ${mk}: AdMob banner report for a banner no longer up, ignored: shown=${Gk} ${Qk}`);
          const xk = !this.bannerFirstResponseSeen.has(mk);
          this.bannerFirstResponseSeen.add(mk), Gk ? this.filledPlacements.add(mk) : (this.filledPlacements.delete(mk), this.dropKeptAdsOf(mk, Qk)), xk ? ((0, Rk.h)(Gk), Gk ? console.log(`AD ${mk}: AdMob banner loaded`) : console.warn(`AD ${mk}: AdMob banner failed to load: ${Qk}`)) : Gk || console.warn(`AD ${mk}: AdMob banner not shown after its first load: ${Qk}`)
        }))
      }
      static async setup() {
        const kk = "mobileIos" === qk.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${kk}`), new wk(kk)
      }
      muteGameDuring(kk) {
        return this.fullScreenAdsInFlight++, hk.b.set({
          soundOnFromAd: !1
        }), kk.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (hk.b.set({
            soundOnFromAd: !0
          }), ck.e.recoverAudio())
        }))
      }
      playRewarded(kk, mk) {
        const Gk = this.adUnitIds.rewarded,
          Qk = xk.appBridge.request("ads.showRewarded", {
            placementId: Gk
          });
        lk("rewarded", "ads.showRewarded", Qk, this.muteGameDuring(Qk).then((Gk => {
          let {
            rewarded: Qk
          } = Gk;
          Qk ? kk() : mk()
        }), (kk => {
          console.warn(`AD ${Gk}: AdMob rewarded failed:`, kk), mk()
        })), (kk => {
          let {
            rewarded: mk
          } = kk;
          return mk ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(kk, mk, Gk) {
        const Qk = this.adUnitIds.interstitial,
          hk = {
            placementId: Qk,
            onCovers: Gk,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(hk);
        const ck = xk.appBridge.request("ads.showInterstitial", {
            placementId: Qk
          }),
          Hk = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(hk), 1)
          };
        ck.then(Hk, Hk);
        lk(mk, "ads.showInterstitial", ck, this.muteGameDuring(ck).then((() => {
          kk()
        }), (mk => {
          console.warn(`AD ${Qk}: AdMob interstitial failed:`, mk), kk()
        })), (kk => {
          let {
            shown: mk
          } = kk;
          return mk ? "shown" : hk.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const kk = this.unsettledInterstitials.at(-1);
        if (void 0 === kk || kk.opened || !xk.appBridge.supports("ads", 3)) return;
        kk.skipped = !0;
        const {
          placementId: mk
        } = kk;
        xk.appBridge.request("ads.cancelFullScreenAd", {
          placementId: mk
        }).then((kk => {
          let {
            stopped: Gk
          } = kk;
          console.log(`AD ${mk}: AdMob interstitial skipped, ${Gk?"stopped loading":"already showing or settled"}`)
        }), (kk => {
          console.warn(`AD ${mk}: AdMob interstitial cancel failed:`, kk)
        }))
      }
      renderBanner(kk) {
        var mk;
        const Gk = (0, Ck.c)(kk),
          Qk = this.adUnitIds.banners[Gk];
        if (void 0 === Qk) return;
        const hk = document.getElementById(kk.divId);
        if (!hk) return console.warn(`AD ${Gk}: AdMob renderBanner called but div ${kk.divId} is not in DOM`), void this.clearKeptBanner(kk);
        const ck = hk.getBoundingClientRect(),
          Hk = window.innerWidth,
          Jk = window.innerHeight;
        if (0 === Hk || 0 === Jk) return console.warn(`AD ${Gk}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(kk);
        const dk = (0, vk.g)(kk.alias, ck.width, ck.height);
        if (0 === dk.length) {
          console.log(`AD ${Gk}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${ck.width}x${ck.height} slot`);
          const kk = this.bannerPlacementByBloxdId.get(Gk);
          return void(void 0 !== kk && this.dropBanner(Gk, kk))
        }
        const Zk = this.bannerPlacementByBloxdId.get(Gk) === Qk,
          jk = this.keptBloxdIds.has(Gk) && Zk,
          Mk = jk ? this.loadedUnitByBloxdId.get(Gk) : void 0,
          nk = null !== (mk = dk.find((kk => kk.width === (null === Mk || void 0 === Mk ? void 0 : Mk.width) && kk.height === Mk.height))) && void 0 !== mk ? mk : dk[0],
          ek = function(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const hk = Dk(kk.left, kk.right, mk.width, Gk.width),
              ck = Dk(kk.top, kk.bottom, mk.height, Gk.height),
              xk = {
                left: hk,
                top: ck,
                right: hk + mk.width,
                bottom: ck + mk.height
              };
            return xk.left >= -1 && xk.top >= -1 && xk.right <= Gk.width + 1 && xk.bottom <= Gk.height + 1 ? (0, uk.d)(xk, mk.width * Qk / 2, mk.height * Qk / 2) : {
              left: Sk.d.clamp(kk.left, 0, Gk.width),
              top: Sk.d.clamp(kk.top, 0, Gk.height),
              right: Sk.d.clamp(kk.right, 0, Gk.width),
              bottom: Sk.d.clamp(kk.bottom, 0, Gk.height)
            }
          }(ck, nk, {
            width: Hk,
            height: Jk
          }, vk.e),
          Xk = {
            x1: ek.left / Hk * 100,
            y1: ek.top / Jk * 100,
            x2: ek.right / Hk * 100,
            y2: ek.bottom / Jk * 100
          };
        this.keptBloxdIds.delete(Gk), this.bannerPlacementByBloxdId.set(Gk, Qk), this.renderedDivByBloxdId.set(Gk, kk.divId), this.loadedUnitByBloxdId.set(Gk, nk), console.log(`AD ${Gk}: AdMob renderBanner placementId=${Qk}${jk?" (kept ad)":""} unit=${nk.width}x${nk.height} box=`, Xk, "sizes=", dk), jk || (this.filledPlacements.delete(Qk), this.answers.requested(Qk, Zk && this.loadsAwaitingAnswer.has(Qk)), this.loadsAwaitingAnswer.add(Qk), (0, Rk.g)("site_sdk")), xk.appBridge.emit("ads.showBanner", {
          placementId: Qk,
          ...Xk,
          sizes: dk
        })
      }
      clearBanner(kk) {
        const mk = (0, Ck.c)(kk),
          Gk = this.bannerPlacementByBloxdId.get(mk);
        if (void 0 === Gk) return;
        const Qk = this.renderedDivByBloxdId.get(mk);
        Qk === kk.divId ? (console.log(`AD ${mk}: AdMob clearBanner placementId=${Gk}`), this.dropBanner(mk, Gk)) : console.log(`AD ${mk}: AdMob clearBanner for ${kk.divId} ignored: the slot's banner is ${Qk}'s`)
      }
      dropBanner(kk, mk) {
        this.answers.closed(mk, this.loadsAwaitingAnswer.has(mk)), this.bannerPlacementByBloxdId.delete(kk), this.renderedDivByBloxdId.delete(kk), this.loadedUnitByBloxdId.delete(kk), this.keptBloxdIds.delete(kk), this.bannerFirstResponseSeen.delete(mk), this.filledPlacements.delete(mk), xk.appBridge.emit("ads.hideBanner", {
          placementId: mk
        })
      }
      isBannerKept(kk) {
        return this.keptBloxdIds.has((0, Ck.c)(kk))
      }
      hideKeepingBanner(kk) {
        const mk = (0, Ck.c)(kk),
          Gk = this.bannerPlacementByBloxdId.get(mk);
        return !(void 0 === Gk || !this.filledPlacements.has(Gk) || !xk.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(mk), console.log(`AD ${mk}: AdMob hides its banner, keeping the ad, placementId=${Gk}`), xk.appBridge.emit("ads.hideBanner", {
          placementId: Gk,
          keep: !0
        }), !0)
      }
      clearKeptBanner(kk) {
        const mk = (0, Ck.c)(kk),
          Gk = this.bannerPlacementByBloxdId.get(mk);
        this.keptBloxdIds.has(mk) && void 0 !== Gk && (console.log(`AD ${mk}: AdMob drops its kept ad, placementId=${Gk}`), this.dropBanner(mk, Gk))
      }
      isPlacementKept(kk) {
        for (const mk of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(mk) === kk) return !0;
        return !1
      }
      isPlacementUp(kk) {
        for (const mk of this.bannerPlacementByBloxdId.values())
          if (mk === kk) return !0;
        return !1
      }
      dropKeptAdsOf(kk, mk) {
        for (const Gk of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Gk) === kk && (console.log(`AD ${Gk}: AdMob drops its kept ad (${mk}), placementId=${kk}`), this.dropBanner(Gk, kk))
      }
      canShowBloxdAd(kk) {
        return !1
      }
    }
  },
  10528: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk) {
      return null !== Qk && Qk(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);