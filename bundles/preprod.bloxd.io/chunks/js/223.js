export const id = 223;
export const ids = [223];
export const modules = {
  11059: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AdMobSdkAdaptor: () => Nh
    });
    var xh = Bh(1746),
      Vh = Bh(19),
      kh = Bh(7672),
      Oh = Bh(2280),
      vh = Bh(2319),
      Zh = Bh(886),
      Rh = Bh(11067),
      nh = Bh(1952),
      oh = Bh(1960),
      Wh = Bh(1958);

    function Th(hh, bh, Bh) {
      try {
        (0, oh.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: hh,
          durationMs: (0, Wh.c)(bh, Zh.Gb),
          ...void 0 !== Bh && {
            elementValue: Bh
          },
          ...(0, nh.c)()
        })
      } catch (xh) {
        console.error("App ad milestones failed:", xh)
      }
    }
    const Hh = new Set(["busy", "unsupported", "notInApp"]);
    const th = [];
    let fh = !1;

    function Xh(hh) {
      const bh = th.find((bh => bh.requestName === hh));
      void 0 === bh || bh.opened || (bh.opened = !0, Th("app_ad_opened", performance.now() - bh.requestedAtMs))
    }

    function Kh(hh, bh, Bh, xh, Vh) {
      const kh = performance.now();
      queueMicrotask((() => {
        ! function(hh, bh, Bh, xh, Vh, kh) {
          Th("app_ad_requested", Bh, hh), fh || (fh = !0, (0, Oh.observeAppRequestProgress)(Xh));
          const Zh = {
            requestName: bh,
            requestedAtMs: Bh,
            opened: !1
          };
          th.push(Zh);
          let Rh = !1;
          const nh = () => {
            !Rh && document.hidden && (Rh = !0, Th("app_ad_hidden_proxy", performance.now() - Bh))
          };
          document.addEventListener("visibilitychange", nh);
          let oh = "error";
          xh.then((hh => {
            oh = kh(hh), mh(Zh, nh)
          }), (hh => {
            oh = function(hh) {
              return hh instanceof vh.d ? "timeout" === hh.code ? "timeout" : Hh.has(hh.code) ? "refused" : "error" : "error"
            }(hh), mh(Zh, nh)
          })), Vh.finally((() => {
            Th("app_ad_closed", performance.now() - Bh, oh)
          }))
        }(hh, bh, kh, Bh, xh, Vh)
      }))
    }

    function mh(hh, bh) {
      document.removeEventListener("visibilitychange", bh), th.splice(th.indexOf(hh), 1)
    }(0, Rh.e)((function(hh) {
      return th.some((bh => bh.opened || hh - bh.requestedAtMs < 15e3))
    }));
    var wh = Bh(810),
      lh = Bh(6967),
      Ch = Bh(2367);
    const ih = Math.random() < .25,
      Yh = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      Qh = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Lh = new Set(Zh.e);
    class ph {
      constructor(hh) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [bh, Bh] of Object.entries(hh)) void 0 !== Bh && this.slotByPlacement.set(Bh, bh)
      }
      requested(hh, bh) {
        bh ? this.report(hh, "load", "superseded", null) : this.lastEventAtMs.set(hh, performance.now())
      }
      closed(hh, bh) {
        bh && this.report(hh, "load", "closed", null)
      }
      answered(hh, bh, Bh, xh) {
        let {
          answersLoad: Vh,
          up: kh,
          ZW: Oh
        } = bh;
        if (!kh && !Vh) return;
        let vh = "refresh";
        kh ? Vh ? vh = "load" : Oh && (vh = "hidden") : vh = "late";
        const Zh = function(hh, bh) {
          var Bh, xh;
          if (hh) return "filled";
          if (null === bh) return "other";
          if (Yh.has(bh)) return "kept_dropped";
          const Vh = null === (Bh = Qh.exec(bh)) || void 0 === Bh || null === (xh = Bh[1]) || void 0 === xh ? void 0 : xh.replaceAll("-", "_");
          return void 0 !== Vh && Lh.has(Vh) ? Vh : "other"
        }(Bh, xh);
        this.report(hh, vh, Zh, xh), this.lastEventAtMs.set(hh, performance.now())
      }
      report(hh, bh, xh, Vh) {
        const kh = this.slotByPlacement.get(hh);
        var Oh, vh;
        if (ih && void 0 !== kh) try {
          var Rh;
          const Th = performance.now();
          (0, oh.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, Wh.c)(Th - (null !== (Rh = this.lastEventAtMs.get(hh)) && void 0 !== Rh ? Rh : Th), Zh.Gb),
            elementValue: `${kh}:${bh}:${xh}`,
            ...(0, nh.c)()
          }), null !== Vh && "kept_dropped" !== xh && (Oh = `${kh}_${xh}`, vh = Vh, Promise.resolve().then((() => Bh(2419))).then((hh => {
            let {
              reportClientError: bh
            } = hh;
            bh("app_banner", vh, Oh, !1, 3)
          }), (hh => {
            console.warn("App banner answers: couldn't load the error reporter", hh)
          })))
        } catch (Th) {
          console.warn("App banner answers failed:", Th)
        }
      }
    }
    var dh = Bh(6211),
      Ih = Bh(133),
      Jh = Bh(6562);

    function Sh(hh, bh, Bh, xh) {
      const Vh = (hh + bh - Bh) / 2,
        kh = Bh >= xh ? (xh - Bh) / 2 : Ih.e.clamp(Vh, 0, xh - Bh);
      return Ih.e.clamp(kh, Math.min(hh, bh - Bh), Math.max(hh, bh - Bh))
    }
    const ah = {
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
    class Nh extends xh.d {
      constructor(hh) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = ah[hh], this.answers = new ph(this.adUnitIds.banners), (0, Oh.observeAppRequestProgress)((hh => {
          const bh = this.unsettledInterstitials[0];
          var Bh;
          "ads.showInterstitial" !== hh || void 0 === bh || bh.opened || (bh.opened = !0, null === (Bh = bh.onCovers) || void 0 === Bh || Bh.call(bh))
        })), Oh.appBridge.on("ads.bannerStatus", (hh => {
          let {
            placementId: bh,
            shown: Bh,
            error: xh
          } = hh;
          const Vh = this.loadsAwaitingAnswer.delete(bh),
            kh = this.isPlacementUp(bh);
          if (this.answers.answered(bh, {
              answersLoad: Vh,
              up: kh,
              ZW: this.isPlacementKept(bh)
            }, Bh, xh), !this.isPlacementUp(bh)) return Vh && (0, Ch.h)(Bh), void console.debug(`AD ${bh}: AdMob banner report for a banner no longer up, ignored: shown=${Bh} ${xh}`);
          const Oh = !this.bannerFirstResponseSeen.has(bh);
          this.bannerFirstResponseSeen.add(bh), Bh ? this.filledPlacements.add(bh) : (this.filledPlacements.delete(bh), this.dropKeptAdsOf(bh, xh)), Oh ? ((0, Ch.h)(Bh), Bh ? console.log(`AD ${bh}: AdMob banner loaded`) : console.warn(`AD ${bh}: AdMob banner failed to load: ${xh}`)) : Bh || console.warn(`AD ${bh}: AdMob banner not shown after its first load: ${xh}`)
        }))
      }
      static async setup() {
        const hh = "mobileIos" === wh.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${hh}`), new Nh(hh)
      }
      muteGameDuring(hh) {
        return this.fullScreenAdsInFlight++, Vh.d.set({
          soundOnFromAd: !1
        }), hh.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Vh.d.set({
            soundOnFromAd: !0
          }), kh.c.recoverAudio())
        }))
      }
      playRewarded(hh, bh) {
        const Bh = this.adUnitIds.rewarded,
          xh = Oh.appBridge.request("ads.showRewarded", {
            placementId: Bh
          });
        Kh("rewarded", "ads.showRewarded", xh, this.muteGameDuring(xh).then((Bh => {
          let {
            rewarded: xh
          } = Bh;
          xh ? hh() : bh()
        }), (hh => {
          console.warn(`AD ${Bh}: AdMob rewarded failed:`, hh), bh()
        })), (hh => {
          let {
            rewarded: bh
          } = hh;
          return bh ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(hh, bh, Bh) {
        const xh = this.adUnitIds.interstitial,
          Vh = {
            placementId: xh,
            onCovers: Bh,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(Vh);
        const kh = Oh.appBridge.request("ads.showInterstitial", {
            placementId: xh
          }),
          vh = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Vh), 1)
          };
        kh.then(vh, vh);
        Kh(bh, "ads.showInterstitial", kh, this.muteGameDuring(kh).then((() => {
          hh()
        }), (bh => {
          console.warn(`AD ${xh}: AdMob interstitial failed:`, bh), hh()
        })), (hh => {
          let {
            shown: bh
          } = hh;
          return bh ? "shown" : Vh.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const hh = this.unsettledInterstitials.at(-1);
        if (void 0 === hh || hh.opened || !Oh.appBridge.supports("ads", 3)) return;
        hh.skipped = !0;
        const {
          placementId: bh
        } = hh;
        Oh.appBridge.request("ads.cancelFullScreenAd", {
          placementId: bh
        }).then((hh => {
          let {
            stopped: Bh
          } = hh;
          console.log(`AD ${bh}: AdMob interstitial skipped, ${Bh?"stopped loading":"already showing or settled"}`)
        }), (hh => {
          console.warn(`AD ${bh}: AdMob interstitial cancel failed:`, hh)
        }))
      }
      renderBanner(hh) {
        var bh;
        const Bh = (0, lh.d)(hh),
          xh = this.adUnitIds.banners[Bh];
        if (void 0 === xh) return;
        const Vh = document.getElementById(hh.divId);
        if (!Vh) return console.warn(`AD ${Bh}: AdMob renderBanner called but div ${hh.divId} is not in DOM`), void this.clearKeptBanner(hh);
        const kh = Vh.getBoundingClientRect(),
          vh = window.innerWidth,
          Zh = window.innerHeight;
        if (0 === vh || 0 === Zh) return console.warn(`AD ${Bh}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(hh);
        const Rh = (0, dh.i)(hh.alias, kh.width, kh.height);
        if (0 === Rh.length) {
          console.log(`AD ${Bh}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${kh.width}x${kh.height} slot`);
          const hh = this.bannerPlacementByBloxdId.get(Bh);
          return void(void 0 !== hh && this.dropBanner(Bh, hh))
        }
        const nh = this.bannerPlacementByBloxdId.get(Bh) === xh,
          oh = this.keptBloxdIds.has(Bh) && nh,
          Wh = oh ? this.loadedUnitByBloxdId.get(Bh) : void 0,
          Th = null !== (bh = Rh.find((hh => hh.width === (null === Wh || void 0 === Wh ? void 0 : Wh.width) && hh.height === Wh.height))) && void 0 !== bh ? bh : Rh[0],
          Hh = function(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Vh = Sh(hh.left, hh.right, bh.width, Bh.width),
              kh = Sh(hh.top, hh.bottom, bh.height, Bh.height),
              Oh = {
                left: Vh,
                top: kh,
                right: Vh + bh.width,
                bottom: kh + bh.height
              };
            return Oh.left >= -1 && Oh.top >= -1 && Oh.right <= Bh.width + 1 && Oh.bottom <= Bh.height + 1 ? (0, Jh.f)(Oh, bh.width * xh / 2, bh.height * xh / 2) : {
              left: Ih.e.clamp(hh.left, 0, Bh.width),
              top: Ih.e.clamp(hh.top, 0, Bh.height),
              right: Ih.e.clamp(hh.right, 0, Bh.width),
              bottom: Ih.e.clamp(hh.bottom, 0, Bh.height)
            }
          }(kh, Th, {
            width: vh,
            height: Zh
          }, dh.e),
          th = {
            x1: Hh.left / vh * 100,
            y1: Hh.top / Zh * 100,
            x2: Hh.right / vh * 100,
            y2: Hh.bottom / Zh * 100
          };
        this.keptBloxdIds.delete(Bh), this.bannerPlacementByBloxdId.set(Bh, xh), this.renderedDivByBloxdId.set(Bh, hh.divId), this.loadedUnitByBloxdId.set(Bh, Th), console.log(`AD ${Bh}: AdMob renderBanner placementId=${xh}${oh?" (kept ad)":""} unit=${Th.width}x${Th.height} box=`, th, "sizes=", Rh), oh || (this.filledPlacements.delete(xh), this.answers.requested(xh, nh && this.loadsAwaitingAnswer.has(xh)), this.loadsAwaitingAnswer.add(xh), (0, Ch.g)("site_sdk")), Oh.appBridge.emit("ads.showBanner", {
          placementId: xh,
          ...th,
          sizes: Rh
        })
      }
      clearBanner(hh) {
        const bh = (0, lh.d)(hh),
          Bh = this.bannerPlacementByBloxdId.get(bh);
        if (void 0 === Bh) return;
        const xh = this.renderedDivByBloxdId.get(bh);
        xh === hh.divId ? (console.log(`AD ${bh}: AdMob clearBanner placementId=${Bh}`), this.dropBanner(bh, Bh)) : console.log(`AD ${bh}: AdMob clearBanner for ${hh.divId} ignored: the slot's banner is ${xh}'s`)
      }
      dropBanner(hh, bh) {
        this.answers.closed(bh, this.loadsAwaitingAnswer.has(bh)), this.bannerPlacementByBloxdId.delete(hh), this.renderedDivByBloxdId.delete(hh), this.loadedUnitByBloxdId.delete(hh), this.keptBloxdIds.delete(hh), this.bannerFirstResponseSeen.delete(bh), this.filledPlacements.delete(bh), Oh.appBridge.emit("ads.hideBanner", {
          placementId: bh
        })
      }
      isBannerKept(hh) {
        return this.keptBloxdIds.has((0, lh.d)(hh))
      }
      hideKeepingBanner(hh) {
        const bh = (0, lh.d)(hh),
          Bh = this.bannerPlacementByBloxdId.get(bh);
        return !(void 0 === Bh || !this.filledPlacements.has(Bh) || !Oh.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(bh), console.log(`AD ${bh}: AdMob hides its banner, keeping the ad, placementId=${Bh}`), Oh.appBridge.emit("ads.hideBanner", {
          placementId: Bh,
          keep: !0
        }), !0)
      }
      clearKeptBanner(hh) {
        const bh = (0, lh.d)(hh),
          Bh = this.bannerPlacementByBloxdId.get(bh);
        this.keptBloxdIds.has(bh) && void 0 !== Bh && (console.log(`AD ${bh}: AdMob drops its kept ad, placementId=${Bh}`), this.dropBanner(bh, Bh))
      }
      isPlacementKept(hh) {
        for (const bh of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(bh) === hh) return !0;
        return !1
      }
      isPlacementUp(hh) {
        for (const bh of this.bannerPlacementByBloxdId.values())
          if (bh === hh) return !0;
        return !1
      }
      dropKeptAdsOf(hh, bh) {
        for (const Bh of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Bh) === hh && (console.log(`AD ${Bh}: AdMob drops its kept ad (${bh}), placementId=${hh}`), this.dropBanner(Bh, hh))
      }
      canShowBloxdAd(hh) {
        return !1
      }
    }
  },
  11067: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      e: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh) {
      return null !== xh && xh(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);