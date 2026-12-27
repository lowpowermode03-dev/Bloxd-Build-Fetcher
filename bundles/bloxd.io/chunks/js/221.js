export const id = 221;
export const ids = [221];
export const modules = {
  11026: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AdMobSdkAdaptor: () => tZ
    });
    var aZ = QZ(1752),
      sZ = QZ(20),
      GZ = QZ(7627),
      pZ = QZ(2282),
      yZ = QZ(2310),
      rZ = QZ(904),
      NZ = QZ(11030),
      gZ = QZ(1940),
      IZ = QZ(1951),
      CZ = QZ(1946);

    function KZ(ZZ, fZ, QZ) {
      try {
        (0, IZ.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ZZ,
          durationMs: (0, CZ.d)(fZ, rZ.zb),
          ...void 0 !== QZ && {
            elementValue: QZ
          },
          ...(0, gZ.b)()
        })
      } catch (aZ) {
        console.error("App ad milestones failed:", aZ)
      }
    }
    const vZ = new Set(["busy", "unsupported", "notInApp"]);
    const uZ = [];
    let qZ = !1;

    function zZ(ZZ) {
      const fZ = uZ.find((fZ => fZ.requestName === ZZ));
      void 0 === fZ || fZ.opened || (fZ.opened = !0, KZ("app_ad_opened", performance.now() - fZ.requestedAtMs))
    }

    function hZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = performance.now();
      queueMicrotask((() => {
        ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          KZ("app_ad_requested", QZ, ZZ), qZ || (qZ = !0, (0, pZ.observeAppRequestProgress)(zZ));
          const rZ = {
            requestName: fZ,
            requestedAtMs: QZ,
            opened: !1
          };
          uZ.push(rZ);
          let NZ = !1;
          const gZ = () => {
            !NZ && document.hidden && (NZ = !0, KZ("app_ad_hidden_proxy", performance.now() - QZ))
          };
          document.addEventListener("visibilitychange", gZ);
          let IZ = "error";
          aZ.then((ZZ => {
            IZ = GZ(ZZ), oZ(rZ, gZ)
          }), (ZZ => {
            IZ = function(ZZ) {
              return ZZ instanceof yZ.d ? "timeout" === ZZ.code ? "timeout" : vZ.has(ZZ.code) ? "refused" : "error" : "error"
            }(ZZ), oZ(rZ, gZ)
          })), sZ.finally((() => {
            KZ("app_ad_closed", performance.now() - QZ, IZ)
          }))
        }(ZZ, fZ, GZ, QZ, aZ, sZ)
      }))
    }

    function oZ(ZZ, fZ) {
      document.removeEventListener("visibilitychange", fZ), uZ.splice(uZ.indexOf(ZZ), 1)
    }(0, NZ.h)((function(ZZ) {
      return uZ.some((fZ => fZ.opened || ZZ - fZ.requestedAtMs < 15e3))
    }));
    var nZ = QZ(826),
      JZ = QZ(6900),
      cZ = QZ(2323);
    const bZ = Math.random() < .25,
      AZ = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      WZ = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      SZ = new Set(rZ.d);
    class LZ {
      constructor(ZZ) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [fZ, QZ] of Object.entries(ZZ)) void 0 !== QZ && this.slotByPlacement.set(QZ, fZ)
      }
      requested(ZZ, fZ) {
        fZ ? this.report(ZZ, "load", "superseded", null) : this.lastEventAtMs.set(ZZ, performance.now())
      }
      closed(ZZ, fZ) {
        fZ && this.report(ZZ, "load", "closed", null)
      }
      answered(ZZ, fZ, QZ, aZ) {
        let {
          answersLoad: sZ,
          up: GZ,
          ZC: pZ
        } = fZ;
        if (!GZ && !sZ) return;
        let yZ = "refresh";
        GZ ? sZ ? yZ = "load" : pZ && (yZ = "hidden") : yZ = "late";
        const rZ = function(ZZ, fZ) {
          var QZ, aZ;
          if (ZZ) return "filled";
          if (null === fZ) return "other";
          if (AZ.has(fZ)) return "kept_dropped";
          const sZ = null === (QZ = WZ.exec(fZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.replaceAll("-", "_");
          return void 0 !== sZ && SZ.has(sZ) ? sZ : "other"
        }(QZ, aZ);
        this.report(ZZ, yZ, rZ, aZ), this.lastEventAtMs.set(ZZ, performance.now())
      }
      report(ZZ, fZ, aZ, sZ) {
        const GZ = this.slotByPlacement.get(ZZ);
        var pZ, yZ;
        if (bZ && void 0 !== GZ) try {
          var NZ;
          const KZ = performance.now();
          (0, IZ.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, CZ.d)(KZ - (null !== (NZ = this.lastEventAtMs.get(ZZ)) && void 0 !== NZ ? NZ : KZ), rZ.zb),
            elementValue: `${GZ}:${fZ}:${aZ}`,
            ...(0, gZ.b)()
          }), null !== sZ && "kept_dropped" !== aZ && (pZ = `${GZ}_${aZ}`, yZ = sZ, Promise.resolve().then((() => QZ(2379))).then((ZZ => {
            let {
              reportClientError: fZ
            } = ZZ;
            fZ("app_banner", yZ, pZ, !1, 3)
          }), (ZZ => {
            console.warn("App banner answers: couldn't load the error reporter", ZZ)
          })))
        } catch (KZ) {
          console.warn("App banner answers failed:", KZ)
        }
      }
    }
    var eZ = QZ(6160),
      MZ = QZ(167),
      XZ = QZ(6470);

    function dZ(ZZ, fZ, QZ, aZ) {
      const sZ = (ZZ + fZ - QZ) / 2,
        GZ = QZ >= aZ ? (aZ - QZ) / 2 : MZ.d.clamp(sZ, 0, aZ - QZ);
      return MZ.d.clamp(GZ, Math.min(ZZ, fZ - QZ), Math.max(ZZ, fZ - QZ))
    }
    const EZ = {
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
    class tZ extends aZ.d {
      constructor(ZZ) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = EZ[ZZ], this.answers = new LZ(this.adUnitIds.banners), (0, pZ.observeAppRequestProgress)((ZZ => {
          const fZ = this.unsettledInterstitials[0];
          var QZ;
          "ads.showInterstitial" !== ZZ || void 0 === fZ || fZ.opened || (fZ.opened = !0, null === (QZ = fZ.onCovers) || void 0 === QZ || QZ.call(fZ))
        })), pZ.appBridge.on("ads.bannerStatus", (ZZ => {
          let {
            placementId: fZ,
            shown: QZ,
            error: aZ
          } = ZZ;
          const sZ = this.loadsAwaitingAnswer.delete(fZ),
            GZ = this.isPlacementUp(fZ);
          if (this.answers.answered(fZ, {
              answersLoad: sZ,
              up: GZ,
              ZC: this.isPlacementKept(fZ)
            }, QZ, aZ), !this.isPlacementUp(fZ)) return sZ && (0, cZ.l)(QZ), void console.debug(`AD ${fZ}: AdMob banner report for a banner no longer up, ignored: shown=${QZ} ${aZ}`);
          const pZ = !this.bannerFirstResponseSeen.has(fZ);
          this.bannerFirstResponseSeen.add(fZ), QZ ? this.filledPlacements.add(fZ) : (this.filledPlacements.delete(fZ), this.dropKeptAdsOf(fZ, aZ)), pZ ? ((0, cZ.l)(QZ), QZ ? console.log(`AD ${fZ}: AdMob banner loaded`) : console.warn(`AD ${fZ}: AdMob banner failed to load: ${aZ}`)) : QZ || console.warn(`AD ${fZ}: AdMob banner not shown after its first load: ${aZ}`)
        }))
      }
      static async setup() {
        const ZZ = "mobileIos" === nZ.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ZZ}`), new tZ(ZZ)
      }
      muteGameDuring(ZZ) {
        return this.fullScreenAdsInFlight++, sZ.e.set({
          soundOnFromAd: !1
        }), ZZ.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sZ.e.set({
            soundOnFromAd: !0
          }), GZ.c.recoverAudio())
        }))
      }
      playRewarded(ZZ, fZ) {
        const QZ = this.adUnitIds.rewarded,
          aZ = pZ.appBridge.request("ads.showRewarded", {
            placementId: QZ
          });
        hZ("rewarded", "ads.showRewarded", aZ, this.muteGameDuring(aZ).then((QZ => {
          let {
            rewarded: aZ
          } = QZ;
          aZ ? ZZ() : fZ()
        }), (ZZ => {
          console.warn(`AD ${QZ}: AdMob rewarded failed:`, ZZ), fZ()
        })), (ZZ => {
          let {
            rewarded: fZ
          } = ZZ;
          return fZ ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ZZ, fZ, QZ) {
        const aZ = this.adUnitIds.interstitial,
          sZ = {
            placementId: aZ,
            onCovers: QZ,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(sZ);
        const GZ = pZ.appBridge.request("ads.showInterstitial", {
            placementId: aZ
          }),
          yZ = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(sZ), 1)
          };
        GZ.then(yZ, yZ);
        hZ(fZ, "ads.showInterstitial", GZ, this.muteGameDuring(GZ).then((() => {
          ZZ()
        }), (fZ => {
          console.warn(`AD ${aZ}: AdMob interstitial failed:`, fZ), ZZ()
        })), (ZZ => {
          let {
            shown: fZ
          } = ZZ;
          return fZ ? "shown" : sZ.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const ZZ = this.unsettledInterstitials.at(-1);
        if (void 0 === ZZ || ZZ.opened || !pZ.appBridge.supports("ads", 3)) return;
        ZZ.skipped = !0;
        const {
          placementId: fZ
        } = ZZ;
        pZ.appBridge.request("ads.cancelFullScreenAd", {
          placementId: fZ
        }).then((ZZ => {
          let {
            stopped: QZ
          } = ZZ;
          console.log(`AD ${fZ}: AdMob interstitial skipped, ${QZ?"stopped loading":"already showing or settled"}`)
        }), (ZZ => {
          console.warn(`AD ${fZ}: AdMob interstitial cancel failed:`, ZZ)
        }))
      }
      renderBanner(ZZ) {
        var fZ;
        const QZ = (0, JZ.b)(ZZ),
          aZ = this.adUnitIds.banners[QZ];
        if (void 0 === aZ) return;
        const sZ = document.getElementById(ZZ.divId);
        if (!sZ) return console.warn(`AD ${QZ}: AdMob renderBanner called but div ${ZZ.divId} is not in DOM`), void this.clearKeptBanner(ZZ);
        const GZ = sZ.getBoundingClientRect(),
          yZ = window.innerWidth,
          rZ = window.innerHeight;
        if (0 === yZ || 0 === rZ) return console.warn(`AD ${QZ}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ZZ);
        const NZ = (0, eZ.h)(ZZ.alias, GZ.width, GZ.height);
        if (0 === NZ.length) {
          console.log(`AD ${QZ}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${GZ.width}x${GZ.height} slot`);
          const ZZ = this.bannerPlacementByBloxdId.get(QZ);
          return void(void 0 !== ZZ && this.dropBanner(QZ, ZZ))
        }
        const gZ = this.bannerPlacementByBloxdId.get(QZ) === aZ,
          IZ = this.keptBloxdIds.has(QZ) && gZ,
          CZ = IZ ? this.loadedUnitByBloxdId.get(QZ) : void 0,
          KZ = null !== (fZ = NZ.find((ZZ => ZZ.width === (null === CZ || void 0 === CZ ? void 0 : CZ.width) && ZZ.height === CZ.height))) && void 0 !== fZ ? fZ : NZ[0],
          vZ = function(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const sZ = dZ(ZZ.left, ZZ.right, fZ.width, QZ.width),
              GZ = dZ(ZZ.top, ZZ.bottom, fZ.height, QZ.height),
              pZ = {
                left: sZ,
                top: GZ,
                right: sZ + fZ.width,
                bottom: GZ + fZ.height
              };
            return pZ.left >= -1 && pZ.top >= -1 && pZ.right <= QZ.width + 1 && pZ.bottom <= QZ.height + 1 ? (0, XZ.h)(pZ, fZ.width * aZ / 2, fZ.height * aZ / 2) : {
              left: MZ.d.clamp(ZZ.left, 0, QZ.width),
              top: MZ.d.clamp(ZZ.top, 0, QZ.height),
              right: MZ.d.clamp(ZZ.right, 0, QZ.width),
              bottom: MZ.d.clamp(ZZ.bottom, 0, QZ.height)
            }
          }(GZ, KZ, {
            width: yZ,
            height: rZ
          }, eZ.d),
          uZ = {
            x1: vZ.left / yZ * 100,
            y1: vZ.top / rZ * 100,
            x2: vZ.right / yZ * 100,
            y2: vZ.bottom / rZ * 100
          };
        this.keptBloxdIds.delete(QZ), this.bannerPlacementByBloxdId.set(QZ, aZ), this.renderedDivByBloxdId.set(QZ, ZZ.divId), this.loadedUnitByBloxdId.set(QZ, KZ), console.log(`AD ${QZ}: AdMob renderBanner placementId=${aZ}${IZ?" (kept ad)":""} unit=${KZ.width}x${KZ.height} box=`, uZ, "sizes=", NZ), IZ || (this.filledPlacements.delete(aZ), this.answers.requested(aZ, gZ && this.loadsAwaitingAnswer.has(aZ)), this.loadsAwaitingAnswer.add(aZ), (0, cZ.j)("site_sdk")), pZ.appBridge.emit("ads.showBanner", {
          placementId: aZ,
          ...uZ,
          sizes: NZ
        })
      }
      clearBanner(ZZ) {
        const fZ = (0, JZ.b)(ZZ),
          QZ = this.bannerPlacementByBloxdId.get(fZ);
        if (void 0 === QZ) return;
        const aZ = this.renderedDivByBloxdId.get(fZ);
        aZ === ZZ.divId ? (console.log(`AD ${fZ}: AdMob clearBanner placementId=${QZ}`), this.dropBanner(fZ, QZ)) : console.log(`AD ${fZ}: AdMob clearBanner for ${ZZ.divId} ignored: the slot's banner is ${aZ}'s`)
      }
      dropBanner(ZZ, fZ) {
        this.answers.closed(fZ, this.loadsAwaitingAnswer.has(fZ)), this.bannerPlacementByBloxdId.delete(ZZ), this.renderedDivByBloxdId.delete(ZZ), this.loadedUnitByBloxdId.delete(ZZ), this.keptBloxdIds.delete(ZZ), this.bannerFirstResponseSeen.delete(fZ), this.filledPlacements.delete(fZ), pZ.appBridge.emit("ads.hideBanner", {
          placementId: fZ
        })
      }
      isBannerKept(ZZ) {
        return this.keptBloxdIds.has((0, JZ.b)(ZZ))
      }
      hideKeepingBanner(ZZ) {
        const fZ = (0, JZ.b)(ZZ),
          QZ = this.bannerPlacementByBloxdId.get(fZ);
        return !(void 0 === QZ || !this.filledPlacements.has(QZ) || !pZ.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(fZ), console.log(`AD ${fZ}: AdMob hides its banner, keeping the ad, placementId=${QZ}`), pZ.appBridge.emit("ads.hideBanner", {
          placementId: QZ,
          keep: !0
        }), !0)
      }
      clearKeptBanner(ZZ) {
        const fZ = (0, JZ.b)(ZZ),
          QZ = this.bannerPlacementByBloxdId.get(fZ);
        this.keptBloxdIds.has(fZ) && void 0 !== QZ && (console.log(`AD ${fZ}: AdMob drops its kept ad, placementId=${QZ}`), this.dropBanner(fZ, QZ))
      }
      isPlacementKept(ZZ) {
        for (const fZ of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(fZ) === ZZ) return !0;
        return !1
      }
      isPlacementUp(ZZ) {
        for (const fZ of this.bannerPlacementByBloxdId.values())
          if (fZ === ZZ) return !0;
        return !1
      }
      dropKeptAdsOf(ZZ, fZ) {
        for (const QZ of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(QZ) === ZZ && (console.log(`AD ${QZ}: AdMob drops its kept ad (${fZ}), placementId=${ZZ}`), this.dropBanner(QZ, ZZ))
      }
      canShowBloxdAd(ZZ) {
        return !1
      }
    }
  },
  11030: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ) {
      return null !== aZ && aZ(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);