export const id = 223;
export const ids = [223];
export const modules = {
  11134: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AdMobSdkAdaptor: () => jw
    });
    var sw = xw(1842),
      Kw = xw(14),
      ow = xw(7820),
      vw = xw(2488),
      Ow = xw(2529),
      Ww = xw(946),
      Sw = xw(11139),
      Cw = xw(2081),
      Hw = xw(2091),
      bw = xw(2083);

    function mw(ww, dw, xw) {
      try {
        (0, Hw.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ww,
          durationMs: (0, bw.d)(dw, Ww.Hb),
          ...void 0 !== xw && {
            elementValue: xw
          },
          ...(0, Cw.d)()
        })
      } catch (sw) {
        console.error("App ad milestones failed:", sw)
      }
    }
    const Dw = new Set(["busy", "unsupported", "notInApp"]);
    const Yw = [];
    let tw = !1;

    function Mw(ww) {
      const dw = Yw.find((dw => dw.requestName === ww));
      void 0 === dw || dw.opened || (dw.opened = !0, mw("app_ad_opened", performance.now() - dw.requestedAtMs))
    }

    function nw(ww, dw, xw, sw, Kw) {
      const ow = performance.now();
      queueMicrotask((() => {
        ! function(ww, dw, xw, sw, Kw, ow) {
          mw("app_ad_requested", xw, ww), tw || (tw = !0, (0, vw.observeAppRequestProgress)(Mw));
          const Ww = {
            requestName: dw,
            requestedAtMs: xw,
            opened: !1
          };
          Yw.push(Ww);
          let Sw = !1;
          const Cw = () => {
            !Sw && document.hidden && (Sw = !0, mw("app_ad_hidden_proxy", performance.now() - xw))
          };
          document.addEventListener("visibilitychange", Cw);
          let Hw = "error";
          sw.then((ww => {
            Hw = ow(ww), Vw(Ww, Cw)
          }), (ww => {
            Hw = function(ww) {
              return ww instanceof Ow.e ? "timeout" === ww.code ? "timeout" : Dw.has(ww.code) ? "refused" : "error" : "error"
            }(ww), Vw(Ww, Cw)
          })), Kw.finally((() => {
            mw("app_ad_closed", performance.now() - xw, Hw)
          }))
        }(ww, dw, ow, xw, sw, Kw)
      }))
    }

    function Vw(ww, dw) {
      document.removeEventListener("visibilitychange", dw), Yw.splice(Yw.indexOf(ww), 1)
    }(0, Sw.g)((function(ww) {
      return Yw.some((dw => dw.opened || ww - dw.requestedAtMs < 15e3))
    }));
    var Iw = xw(879),
      Nw = xw(7071),
      Pw = xw(2565);
    const yw = Math.random() < .25,
      Ew = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      fw = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Jw = new Set(Ww.e);
    class pw {
      constructor(ww) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [dw, xw] of Object.entries(ww)) void 0 !== xw && this.slotByPlacement.set(xw, dw)
      }
      requested(ww, dw) {
        dw ? this.report(ww, "load", "superseded", null) : this.lastEventAtMs.set(ww, performance.now())
      }
      closed(ww, dw) {
        dw && this.report(ww, "load", "closed", null)
      }
      answered(ww, dw, xw, sw) {
        let {
          answersLoad: Kw,
          up: ow,
          Vb: vw
        } = dw;
        if (!ow && !Kw) return;
        let Ow = "refresh";
        ow ? Kw ? Ow = "load" : vw && (Ow = "hidden") : Ow = "late";
        const Ww = function(ww, dw) {
          var xw, sw;
          if (ww) return "filled";
          if (null === dw) return "other";
          if (Ew.has(dw)) return "kept_dropped";
          const Kw = null === (xw = fw.exec(dw)) || void 0 === xw || null === (sw = xw[1]) || void 0 === sw ? void 0 : sw.replaceAll("-", "_");
          return void 0 !== Kw && Jw.has(Kw) ? Kw : "other"
        }(xw, sw);
        this.report(ww, Ow, Ww, sw), this.lastEventAtMs.set(ww, performance.now())
      }
      report(ww, dw, sw, Kw) {
        const ow = this.slotByPlacement.get(ww);
        var vw, Ow;
        if (yw && void 0 !== ow) try {
          var Sw;
          const mw = performance.now();
          (0, Hw.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, bw.d)(mw - (null !== (Sw = this.lastEventAtMs.get(ww)) && void 0 !== Sw ? Sw : mw), Ww.Hb),
            elementValue: `${ow}:${dw}:${sw}`,
            ...(0, Cw.d)()
          }), null !== Kw && "kept_dropped" !== sw && (vw = `${ow}_${sw}`, Ow = Kw, Promise.resolve().then((() => xw(2606))).then((ww => {
            let {
              reportClientError: dw
            } = ww;
            dw("app_banner", Ow, vw, !1, 3)
          }), (ww => {
            console.warn("App banner answers: couldn't load the error reporter", ww)
          })))
        } catch (mw) {
          console.warn("App banner answers failed:", mw)
        }
      }
    }
    var Tw = xw(6321),
      Uw = xw(161),
      iw = xw(6617);

    function aw(ww, dw, xw, sw) {
      const Kw = (ww + dw - xw) / 2,
        ow = xw >= sw ? (sw - xw) / 2 : Uw.d.clamp(Kw, 0, sw - xw);
      return Uw.d.clamp(ow, Math.min(ww, dw - xw), Math.max(ww, dw - xw))
    }
    const Aw = {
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
    class jw extends sw.b {
      constructor(ww) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = Aw[ww], this.answers = new pw(this.adUnitIds.banners), (0, vw.observeAppRequestProgress)((ww => {
          const dw = this.unsettledInterstitials[0];
          var xw;
          "ads.showInterstitial" !== ww || void 0 === dw || dw.opened || (dw.opened = !0, null === (xw = dw.onCovers) || void 0 === xw || xw.call(dw))
        })), vw.appBridge.on("ads.bannerStatus", (ww => {
          let {
            placementId: dw,
            shown: xw,
            error: sw
          } = ww;
          const Kw = this.loadsAwaitingAnswer.delete(dw),
            ow = this.isPlacementUp(dw);
          if (this.answers.answered(dw, {
              answersLoad: Kw,
              up: ow,
              Vb: this.isPlacementKept(dw)
            }, xw, sw), !this.isPlacementUp(dw)) return Kw && (0, Pw.g)(xw), void console.debug(`AD ${dw}: AdMob banner report for a banner no longer up, ignored: shown=${xw} ${sw}`);
          const vw = !this.bannerFirstResponseSeen.has(dw);
          this.bannerFirstResponseSeen.add(dw), xw ? this.filledPlacements.add(dw) : (this.filledPlacements.delete(dw), this.dropKeptAdsOf(dw, sw)), vw ? ((0, Pw.g)(xw), xw ? console.log(`AD ${dw}: AdMob banner loaded`) : console.warn(`AD ${dw}: AdMob banner failed to load: ${sw}`)) : xw || console.warn(`AD ${dw}: AdMob banner not shown after its first load: ${sw}`)
        }))
      }
      static async setup() {
        const ww = "mobileIos" === Iw.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ww}`), new jw(ww)
      }
      muteGameDuring(ww) {
        return this.fullScreenAdsInFlight++, Kw.c.set({
          soundOnFromAd: !1
        }), ww.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Kw.c.set({
            soundOnFromAd: !0
          }), ow.e.recoverAudio())
        }))
      }
      playRewarded(ww, dw) {
        const xw = this.adUnitIds.rewarded,
          sw = vw.appBridge.request("ads.showRewarded", {
            placementId: xw
          });
        nw("rewarded", "ads.showRewarded", sw, this.muteGameDuring(sw).then((xw => {
          let {
            rewarded: sw
          } = xw;
          sw ? ww() : dw()
        }), (ww => {
          console.warn(`AD ${xw}: AdMob rewarded failed:`, ww), dw()
        })), (ww => {
          let {
            rewarded: dw
          } = ww;
          return dw ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ww, dw, xw) {
        const sw = this.adUnitIds.interstitial,
          Kw = {
            placementId: sw,
            onCovers: xw,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(Kw);
        const ow = vw.appBridge.request("ads.showInterstitial", {
            placementId: sw
          }),
          Ow = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Kw), 1)
          };
        ow.then(Ow, Ow);
        nw(dw, "ads.showInterstitial", ow, this.muteGameDuring(ow).then((() => {
          ww()
        }), (dw => {
          console.warn(`AD ${sw}: AdMob interstitial failed:`, dw), ww()
        })), (ww => {
          let {
            shown: dw
          } = ww;
          return dw ? "shown" : Kw.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const ww = this.unsettledInterstitials.at(-1);
        if (void 0 === ww || ww.opened || !vw.appBridge.supports("ads", 3)) return;
        ww.skipped = !0;
        const {
          placementId: dw
        } = ww;
        vw.appBridge.request("ads.cancelFullScreenAd", {
          placementId: dw
        }).then((ww => {
          let {
            stopped: xw
          } = ww;
          console.log(`AD ${dw}: AdMob interstitial skipped, ${xw?"stopped loading":"already showing or settled"}`)
        }), (ww => {
          console.warn(`AD ${dw}: AdMob interstitial cancel failed:`, ww)
        }))
      }
      renderBanner(ww) {
        var dw;
        const xw = (0, Nw.b)(ww),
          sw = this.adUnitIds.banners[xw];
        if (void 0 === sw) return;
        const Kw = document.getElementById(ww.divId);
        if (!Kw) return console.warn(`AD ${xw}: AdMob renderBanner called but div ${ww.divId} is not in DOM`), void this.clearKeptBanner(ww);
        const ow = Kw.getBoundingClientRect(),
          Ow = window.innerWidth,
          Ww = window.innerHeight;
        if (0 === Ow || 0 === Ww) return console.warn(`AD ${xw}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ww);
        const Sw = (0, Tw.f)(ww.alias, ow.width, ow.height);
        if (0 === Sw.length) {
          console.log(`AD ${xw}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${ow.width}x${ow.height} slot`);
          const ww = this.bannerPlacementByBloxdId.get(xw);
          return void(void 0 !== ww && this.dropBanner(xw, ww))
        }
        const Cw = this.bannerPlacementByBloxdId.get(xw) === sw,
          Hw = this.keptBloxdIds.has(xw) && Cw,
          bw = Hw ? this.loadedUnitByBloxdId.get(xw) : void 0,
          mw = null !== (dw = Sw.find((ww => ww.width === (null === bw || void 0 === bw ? void 0 : bw.width) && ww.height === bw.height))) && void 0 !== dw ? dw : Sw[0],
          Dw = function(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Kw = aw(ww.left, ww.right, dw.width, xw.width),
              ow = aw(ww.top, ww.bottom, dw.height, xw.height),
              vw = {
                left: Kw,
                top: ow,
                right: Kw + dw.width,
                bottom: ow + dw.height
              };
            return vw.left >= -1 && vw.top >= -1 && vw.right <= xw.width + 1 && vw.bottom <= xw.height + 1 ? (0, iw.h)(vw, dw.width * sw / 2, dw.height * sw / 2) : {
              left: Uw.d.clamp(ww.left, 0, xw.width),
              top: Uw.d.clamp(ww.top, 0, xw.height),
              right: Uw.d.clamp(ww.right, 0, xw.width),
              bottom: Uw.d.clamp(ww.bottom, 0, xw.height)
            }
          }(ow, mw, {
            width: Ow,
            height: Ww
          }, Tw.d),
          Yw = {
            x1: Dw.left / Ow * 100,
            y1: Dw.top / Ww * 100,
            x2: Dw.right / Ow * 100,
            y2: Dw.bottom / Ww * 100
          };
        this.keptBloxdIds.delete(xw), this.bannerPlacementByBloxdId.set(xw, sw), this.renderedDivByBloxdId.set(xw, ww.divId), this.loadedUnitByBloxdId.set(xw, mw), console.log(`AD ${xw}: AdMob renderBanner placementId=${sw}${Hw?" (kept ad)":""} unit=${mw.width}x${mw.height} box=`, Yw, "sizes=", Sw), Hw || (this.filledPlacements.delete(sw), this.answers.requested(sw, Cw && this.loadsAwaitingAnswer.has(sw)), this.loadsAwaitingAnswer.add(sw), (0, Pw.f)("site_sdk")), vw.appBridge.emit("ads.showBanner", {
          placementId: sw,
          ...Yw,
          sizes: Sw
        })
      }
      clearBanner(ww) {
        const dw = (0, Nw.b)(ww),
          xw = this.bannerPlacementByBloxdId.get(dw);
        if (void 0 === xw) return;
        const sw = this.renderedDivByBloxdId.get(dw);
        sw === ww.divId ? (console.log(`AD ${dw}: AdMob clearBanner placementId=${xw}`), this.dropBanner(dw, xw)) : console.log(`AD ${dw}: AdMob clearBanner for ${ww.divId} ignored: the slot's banner is ${sw}'s`)
      }
      dropBanner(ww, dw) {
        this.answers.closed(dw, this.loadsAwaitingAnswer.has(dw)), this.bannerPlacementByBloxdId.delete(ww), this.renderedDivByBloxdId.delete(ww), this.loadedUnitByBloxdId.delete(ww), this.keptBloxdIds.delete(ww), this.bannerFirstResponseSeen.delete(dw), this.filledPlacements.delete(dw), vw.appBridge.emit("ads.hideBanner", {
          placementId: dw
        })
      }
      isBannerKept(ww) {
        return this.keptBloxdIds.has((0, Nw.b)(ww))
      }
      hideKeepingBanner(ww) {
        const dw = (0, Nw.b)(ww),
          xw = this.bannerPlacementByBloxdId.get(dw);
        return !(void 0 === xw || !this.filledPlacements.has(xw) || !vw.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(dw), console.log(`AD ${dw}: AdMob hides its banner, keeping the ad, placementId=${xw}`), vw.appBridge.emit("ads.hideBanner", {
          placementId: xw,
          keep: !0
        }), !0)
      }
      clearKeptBanner(ww) {
        const dw = (0, Nw.b)(ww),
          xw = this.bannerPlacementByBloxdId.get(dw);
        this.keptBloxdIds.has(dw) && void 0 !== xw && (console.log(`AD ${dw}: AdMob drops its kept ad, placementId=${xw}`), this.dropBanner(dw, xw))
      }
      isPlacementKept(ww) {
        for (const dw of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(dw) === ww) return !0;
        return !1
      }
      isPlacementUp(ww) {
        for (const dw of this.bannerPlacementByBloxdId.values())
          if (dw === ww) return !0;
        return !1
      }
      dropKeptAdsOf(ww, dw) {
        for (const xw of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(xw) === ww && (console.log(`AD ${xw}: AdMob drops its kept ad (${dw}), placementId=${ww}`), this.dropBanner(xw, ww))
      }
      canShowBloxdAd(ww) {
        return !1
      }
    }
  },
  11139: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      g: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww) {
      return null !== sw && sw(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);