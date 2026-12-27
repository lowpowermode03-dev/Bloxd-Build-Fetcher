export const id = 107;
export const ids = [107];
export const modules = {
  11037: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AdinPlaySdkAdaptor: () => MZ
    });
    var aZ = QZ(1752),
      sZ = QZ(151),
      GZ = QZ(1482),
      pZ = QZ(920),
      yZ = QZ(6186),
      rZ = QZ(6188);

    function NZ(ZZ) {
      let fZ = 0;
      ZZ("addEventListener", 2, ((ZZ, QZ) => {
        if (!QZ) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ZZ.gdprApplies && (0, yZ.noteNoGdprChoiceComing)();
        const aZ = function(ZZ) {
          const fZ = "useractioncomplete" === ZZ.eventStatus || "tcloaded" === ZZ.eventStatus && !!ZZ.tcString;
          return ZZ.gdprApplies && fZ ? rZ.b.every((fZ => !0 === ZZ.purpose.consents[fZ])) : null
        }(ZZ);
        if (null === aZ) return;
        const sZ = ++fZ;
        if (!aZ) return void(0, yZ.updateAnalyticsConsent)(!1);
        const GZ = window.__tcfapi;
        GZ ? GZ("getNonIABVendorConsents", 2, ((ZZ, QZ) => {
          var aZ;
          sZ === fZ && (0, yZ.updateAnalyticsConsent)(QZ && !0 === (null === (aZ = ZZ.nonIabVendorConsents) || void 0 === aZ ? void 0 : aZ[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var gZ = QZ(904),
      IZ = QZ(6456),
      CZ = QZ(1951);

    function KZ(ZZ) {
      const fZ = Array.isArray(ZZ) ? ZZ.flat(2)[0] : void 0;
      if ("string" !== typeof fZ) return "";
      const QZ = fZ.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return gZ.p.test(QZ) ? QZ : ""
    }

    function vZ(ZZ) {
      return "number" === typeof ZZ && Number.isSafeInteger(ZZ) && ZZ >= 0 ? ZZ : 0
    }

    function uZ(ZZ) {
      var fZ, QZ, aZ;
      const sZ = "string" === typeof ZZ ? ZZ : "",
        GZ = "" === sZ ? null : null !== (fZ = null === (QZ = document.getElementById(sZ)) || void 0 === QZ ? void 0 : QZ.closest(`[${IZ.g}]`)) && void 0 !== fZ ? fZ : null,
        pZ = null !== (aZ = null === GZ || void 0 === GZ ? void 0 : GZ.getAttribute(IZ.g)) && void 0 !== aZ ? aZ : "";
      return {
        placement: gZ.r.test(pZ) ? pZ : "",
        adUnit: ((null === GZ || void 0 === GZ ? void 0 : GZ.id) || sZ).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, gZ.vb)
      }
    }
    class qZ {
      constructor() {
        this.counts = new Map
      }
      add(ZZ) {
        const fZ = JSON.stringify(ZZ),
          QZ = this.counts.get(fZ);
        void 0 === QZ ? (this.counts.set(fZ, {
          count: ZZ,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : QZ.ads = Math.min(QZ.ads + 1, gZ.rb)
      }
      send() {
        for (const {
            count: ZZ,
            ads: fZ
          }
          of this.counts.values())(0, CZ.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...ZZ,
          count: fZ
        });
        this.counts.clear()
      }
    }
    class zZ {
      constructor() {
        this.domains = new WeakMap
      }
      requested(ZZ) {
        const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.slot;
        var QZ;
        "object" === typeof fZ && null !== fZ && this.domains.set(fZ, KZ(null === (QZ = fZ.getTargeting) || void 0 === QZ ? void 0 : QZ.call(fZ, "hb_adomain")))
      }
      rendered(ZZ) {
        var fZ;
        if ("object" !== typeof ZZ || null === ZZ) return "";
        const QZ = this.domains.get(ZZ);
        return this.domains.delete(ZZ), null !== QZ && void 0 !== QZ ? QZ : KZ(null === (fZ = ZZ.getTargeting) || void 0 === fZ ? void 0 : fZ.call(ZZ, "hb_adomain"))
      }
    }

    function hZ(ZZ, fZ) {
      return QZ => {
        try {
          fZ(QZ)
        } catch (aZ) {
          console.error(`AD: couldn't count ${ZZ}`, aZ)
        }
      }
    }

    function oZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const fZ = new qZ,
        QZ = new zZ;
      let aZ = !1;
      const sZ = hZ("a GPT request", (ZZ => {
          QZ.requested(ZZ)
        })),
        GZ = hZ("a GPT render", (ZZ => {
          aZ || function(ZZ, fZ, QZ) {
            var aZ, sZ;
            !1 === (null === QZ || void 0 === QZ ? void 0 : QZ.isEmpty) && ZZ.add({
              ...uZ(null === (aZ = QZ.slot) || void 0 === aZ || null === (sZ = aZ.getSlotElementId) || void 0 === sZ ? void 0 : sZ.call(aZ)),
              source: "gpt",
              advertiserDomain: fZ.rendered(QZ.slot),
              gptAdvertiserId: vZ(QZ.advertiserId),
              gptOrderId: vZ(QZ.campaignId)
            })
          }(fZ, QZ, ZZ)
        })),
        pZ = function(ZZ, fZ, QZ) {
          let aZ = 0,
            sZ = null;
          const GZ = () => {
            sZ = null;
            const pZ = fZ();
            "function" === typeof(null === pZ || void 0 === pZ ? void 0 : pZ.push) ? pZ.push(QZ): ++aZ < 120 ? sZ = setTimeout(GZ, 1e3) : console.warn(`AD: no ${ZZ} to count ads from`)
          };
          return GZ(), () => {
            null !== sZ && clearTimeout(sZ)
          }
        }("googletag.cmd", (() => {
          var fZ;
          return null === (fZ = ZZ.googletag) || void 0 === fZ ? void 0 : fZ.cmd
        }), hZ("GPT's events: no listeners", (() => {
          var fZ, QZ, aZ, pZ;
          const yZ = null === (fZ = ZZ.googletag) || void 0 === fZ || null === (QZ = fZ.pubads) || void 0 === QZ ? void 0 : QZ.call(fZ);
          null === yZ || void 0 === yZ || null === (aZ = yZ.addEventListener) || void 0 === aZ || aZ.call(yZ, "slotRequested", sZ), null === yZ || void 0 === yZ || null === (pZ = yZ.addEventListener) || void 0 === pZ || pZ.call(yZ, "slotRenderEnded", GZ)
        }))),
        yZ = setInterval((() => {
          fZ.send()
        }), 3e5),
        rZ = (0, CZ.onFlushingClientAnalyticsEvents)((() => {
          fZ.send()
        }));
      return () => {
        aZ || (aZ = !0, pZ(), clearInterval(yZ), rZ(), fZ.send())
      }
    }
    var nZ = QZ(8131),
      JZ = QZ(8136),
      cZ = QZ(2319);
    const bZ = "data-preroll-unseen";

    function AZ() {
      const ZZ = document.getElementById(nZ.g);
      if (null === ZZ) return () => {};
      let fZ = !1,
        QZ = null;
      const aZ = () => {
          if (fZ) return;
          ! function(ZZ) {
            const fZ = ZZ.ownerDocument.defaultView;
            if (null === fZ) return;
            const QZ = (ZZ, aZ) => {
              const sZ = aZ * (0, JZ.d)(ZZ, fZ),
                GZ = sZ < JZ.g;
              GZ !== ZZ.hasAttribute(bZ) && (GZ ? ZZ.setAttribute(bZ, "") : ZZ.removeAttribute(bZ));
              for (const fZ of ZZ.children) QZ(fZ, sZ)
            };
            QZ(ZZ, 1)
          }(ZZ);
          const sZ = null !== ZZ.firstElementChild && function() {
            if ((0, cZ.f)()) return !0;
            const ZZ = (0, cZ.e)();
            return null !== ZZ && performance.now() - ZZ.endedAt < 5e3
          }();
          sZ && null === QZ ? QZ = setInterval(aZ, 250) : sZ || null === QZ || (clearInterval(QZ), QZ = null)
        },
        sZ = new MutationObserver(aZ);
      return sZ.observe(ZZ, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, cZ.l)(aZ), aZ(), () => {
        fZ = !0, sZ.disconnect(), null !== QZ && clearInterval(QZ)
      }
    }
    var WZ = QZ(826),
      SZ = QZ(128);
    const LZ = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      eZ = nZ.o;
    class MZ extends aZ.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = LZ, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, pZ.canonicaliseZonesWhenIdle)(LZ), (0, yZ.setUpGtag)({
            tcfCmp: !0
          }), AZ(), await (0, GZ.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void NZ(window.__tcfapi);
            let ZZ = 0;
            const fZ = window.setInterval((() => {
              ZZ++;
              const QZ = window.__tcfapi;
              QZ ? (window.clearInterval(fZ), NZ(QZ)) : ZZ >= 150 && window.clearInterval(fZ)
            }), 200)
          }(), oZ(), "bloxd" === WZ.siteUsed && (0, sZ.g)() && "1" === SZ.currentUrl.getSearchParam("hash") && QZ.e(343).then((() => QZ(44442))).then((ZZ => {
            let {
              startVenatusHashedEmailId: fZ
            } = ZZ;
            fZ()
          })).catch((ZZ => {
            console.error("AD: Failed to load the hashed email ID:", ZZ)
          })), new MZ
      }
      playRewarded(ZZ, fZ) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const QZ = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: QZ
            })
          })), window.adStartSoPause(ZZ, {
            onFailCb: fZ
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), fZ()
      }
      playVideoAd(ZZ, fZ) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (fZ ? ` (alias: ${fZ})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: fZ
          })
        })), window.adStartSoPause(ZZ)) : (ZZ(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ZZ) {
        return (0, nZ.d)(ZZ)
      }
      isVideoAdLayerShowing() {
        const ZZ = document.getElementById(nZ.g);
        return null !== ZZ && ZZ.childElementCount > 0 && "none" !== getComputedStyle(ZZ).display
      }
      clearUnseenVideoAd() {
        const ZZ = document.getElementById(nZ.g);
        if (null === ZZ) return;
        const fZ = () => {
          null !== ZZ.firstChild && ZZ.replaceChildren(), "none" !== ZZ.style.display && (ZZ.style.display = "none")
        };
        fZ(), this.stopKeepingCleared();
        const QZ = new MutationObserver(fZ);
        QZ.observe(ZZ, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const aZ = setTimeout((() => {
          this.stopKeepingCleared()
        }), eZ);
        this.stopKeepingCleared = () => {
          QZ.disconnect(), clearTimeout(aZ), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ZZ) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: fZ,
          alias: QZ
        } = ZZ;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: fZ,
            alias: QZ
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ZZ.divId), QZ ? `(alias: ${QZ})` : "")
      }
      clearBanner(ZZ) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ZZ.divId)
        })), console.log(`AD: Clearing aip banner ad ${ZZ.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ZZ, fZ) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ZZ.divId, fZ)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ZZ, fZ) {
            fZ.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8131: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => oZ,
      e: () => IZ,
      g: () => sZ,
      k: () => CZ,
      l: () => GZ,
      o: () => qZ
    });
    var aZ = QZ(8136);
    const sZ = "preroll",
      GZ = "data-preroll-waiting",
      pZ = 1e4,
      yZ = /click the play icon/i,
      rZ = 200;
    let NZ = 0,
      gZ = null;

    function IZ() {
      return {
        waiting: NZ > 0,
        newest: gZ
      }
    }

    function CZ() {
      const ZZ = document.getElementById(sZ);
      return null === ZZ ? null : KZ(ZZ).filter(vZ).map((ZZ => ({
        width: ZZ.clientWidth,
        height: ZZ.clientHeight,
        state: ZZ.ended ? "ended" : uZ(ZZ) ? "playing" : "paused",
        playedS: ZZ.currentTime
      })))
    }

    function KZ(ZZ) {
      const fZ = [...ZZ.querySelectorAll("video")];
      for (const QZ of ZZ.querySelectorAll("iframe")) {
        let ZZ = null;
        try {
          ZZ = QZ.contentDocument
        } catch {}
        null !== ZZ && fZ.push(...KZ(ZZ))
      }
      return fZ
    }

    function vZ(ZZ) {
      return ZZ.clientWidth > 1 && ZZ.clientHeight > 1
    }

    function uZ(ZZ) {
      return !ZZ.paused && ZZ.currentTime > 0
    }
    const qZ = 6e4,
      zZ = 1e3,
      hZ = 5e3;

    function oZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qZ;
      const IZ = document.getElementById(sZ);
      if (null === IZ) return ZZ(!0), () => {};
      const CZ = {
        opened: null,
        shown: null
      };
      gZ = CZ;
      let oZ = !1;
      const nZ = ZZ => {
        oZ || (oZ = !0, CZ.opened = {
          why: ZZ,
          at: performance.now()
        }, clearTimeout(VZ), NZ--, 0 === NZ && IZ.removeAttribute(GZ))
      };
      let JZ = !1;
      const cZ = fZ => {
          if (JZ) return;
          JZ = !0, clearInterval(EZ), clearTimeout(DZ), dZ.disconnect(), WZ.clear();
          for (const ZZ of HZ) ZZ.removeEventListener("resize", iZ);
          window.removeEventListener("orientationchange", iZ), eZ.abort();
          const QZ = oZ;
          nZ(fZ), "ended" !== fZ && (QZ && (CZ.shown = {
            why: fZ,
            at: performance.now()
          }), ZZ(!0))
        },
        bZ = new WeakSet,
        AZ = new WeakSet,
        WZ = new Set,
        SZ = ZZ => {
          dZ.observe(ZZ, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        LZ = new WeakSet,
        eZ = new AbortController,
        MZ = ZZ => {
          if (JZ) return;
          LZ.has(ZZ) || (LZ.add(ZZ), ZZ.addEventListener("load", (() => {
            MZ(ZZ)
          }), {
            signal: eZ.signal
          }));
          let fZ = null;
          try {
            fZ = ZZ.contentDocument
          } catch {}
          if (null !== fZ && !WZ.has(fZ)) {
            WZ.add(fZ), SZ(fZ);
            for (const ZZ of fZ.querySelectorAll("iframe")) MZ(ZZ)
          }
        },
        XZ = ZZ => {
          let fZ = !1;
          for (const sZ of ZZ) {
            var QZ;
            "characterData" === sZ.type && yZ.test(null !== (QZ = sZ.target.textContent) && void 0 !== QZ ? QZ : "") && (fZ = !0), "attributes" === sZ.type && (null === sZ.oldValue || sZ.target.hasAttribute("autoplay") || bZ.add(sZ.target));
            for (const ZZ of sZ.addedNodes) {
              var aZ;
              if (yZ.test(null !== (aZ = ZZ.textContent) && void 0 !== aZ ? aZ : "") && (fZ = !0), "IFRAME" === ZZ.nodeName) MZ(ZZ);
              else if (ZZ.nodeType === Node.ELEMENT_NODE)
                for (const fZ of ZZ.querySelectorAll("iframe")) MZ(fZ)
            }
          }
          fZ && cZ("clickToPlay")
        },
        dZ = new MutationObserver(XZ);
      SZ(IZ);
      for (const aZ of IZ.querySelectorAll("iframe")) MZ(aZ);
      NZ++, IZ.setAttribute(GZ, "");
      const EZ = setInterval((() => {
        if (XZ(dZ.takeRecords()), !JZ) {
          for (const ZZ of IZ.querySelectorAll("iframe")) MZ(ZZ);
          if ((0, aZ.c)(IZ)) cZ("frame");
          else
            for (const ZZ of KZ(IZ))
              if (ZZ.autoplay ? AZ.add(ZZ) : AZ.has(ZZ) && bZ.add(ZZ), vZ(ZZ) && (uZ(ZZ) || bZ.has(ZZ) && !ZZ.autoplay)) return void cZ("video")
        }
      }), rZ);
      let tZ = -1 / 0;
      const iZ = () => {
          tZ = Date.now()
        },
        HZ = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const aZ of HZ) aZ.addEventListener("resize", iZ);
      window.addEventListener("orientationchange", iZ);
      const PZ = Date.now(),
        UZ = PZ + fZ + hZ,
        kZ = () => {
          const fZ = tZ + zZ - Date.now();
          fZ > 0 && Date.now() < UZ ? VZ = setTimeout(kZ, Math.min(fZ, UZ - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PZ)/1e3}s, letting it take clicks`), nZ("bound"), ZZ(!1))
        };
      let VZ = setTimeout(kZ, fZ);
      const DZ = setTimeout((() => {
        cZ("ended")
      }), Math.max(fZ, QZ));
      return () => {
        cZ("ended")
      }
    }
  },
  8136: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      d: () => GZ,
      g: () => aZ
    });
    const aZ = .05,
      sZ = .25;

    function GZ(ZZ, fZ) {
      const QZ = Number.parseFloat(fZ.getComputedStyle(ZZ).opacity);
      return Number.isNaN(QZ) ? 1 : QZ
    }

    function pZ(ZZ, fZ, QZ) {
      let aZ = 1,
        sZ = ZZ;
      for (; null !== sZ;) aZ *= GZ(sZ, QZ), sZ = sZ === fZ ? null : sZ.parentElement;
      return aZ
    }

    function yZ(ZZ) {
      const fZ = ZZ.ownerDocument.defaultView;
      if (null === fZ) return !1;
      const QZ = fZ.innerWidth * fZ.innerHeight * sZ;
      for (const sZ of ZZ.querySelectorAll("iframe")) {
        var GZ;
        if (!(sZ.clientWidth * sZ.clientHeight < QZ || !1 === (null === (GZ = sZ.checkVisibility) || void 0 === GZ ? void 0 : GZ.call(sZ, {
            visibilityProperty: !0
          }))) && pZ(sZ, ZZ, fZ) >= aZ) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);