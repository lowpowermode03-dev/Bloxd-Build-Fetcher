export const id = 108;
export const ids = [108];
export const modules = {
  11384: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      AdinPlaySdkAdaptor: () => CK
    });
    var pK = iK(1785),
      aK = iK(124),
      AK = iK(1465),
      XK = iK(871),
      VK = iK(6393),
      rK = iK(6400);

    function QK(KK) {
      let wK = 0;
      KK("addEventListener", 2, ((KK, iK) => {
        if (!iK) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === KK.gdprApplies && (0, VK.noteNoGdprChoiceComing)();
        const pK = function(KK) {
          const wK = "useractioncomplete" === KK.eventStatus || "tcloaded" === KK.eventStatus && !!KK.tcString;
          return KK.gdprApplies && wK ? rK.b.every((wK => !0 === KK.purpose.consents[wK])) : null
        }(KK);
        if (null === pK) return;
        const aK = ++wK;
        if (!pK) return void(0, VK.updateAnalyticsConsent)(!1);
        const AK = window.__tcfapi;
        AK ? AK("getNonIABVendorConsents", 2, ((KK, iK) => {
          var pK;
          aK === wK && (0, VK.updateAnalyticsConsent)(iK && !0 === (null === (pK = KK.nonIabVendorConsents) || void 0 === pK ? void 0 : pK[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var WK = iK(857),
      UK = iK(6671),
      vK = iK(2014);

    function sK(KK) {
      const wK = Array.isArray(KK) ? KK.flat(2)[0] : void 0;
      if ("string" !== typeof wK) return "";
      const iK = wK.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return WK.m.test(iK) ? iK : ""
    }

    function jK(KK) {
      return "number" === typeof KK && Number.isSafeInteger(KK) && KK >= 0 ? KK : 0
    }

    function tK(KK) {
      var wK, iK, pK;
      const aK = "string" === typeof KK ? KK : "",
        AK = "" === aK ? null : null !== (wK = null === (iK = document.getElementById(aK)) || void 0 === iK ? void 0 : iK.closest(`[${UK.d}]`)) && void 0 !== wK ? wK : null,
        XK = null !== (pK = null === AK || void 0 === AK ? void 0 : AK.getAttribute(UK.d)) && void 0 !== pK ? pK : "";
      return {
        placement: WK.p.test(XK) ? XK : "",
        adUnit: ((null === AK || void 0 === AK ? void 0 : AK.id) || aK).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, WK.xb)
      }
    }
    class RK {
      constructor() {
        this.counts = new Map
      }
      add(KK) {
        const wK = JSON.stringify(KK),
          iK = this.counts.get(wK);
        void 0 === iK ? (this.counts.set(wK, {
          count: KK,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : iK.ads = Math.min(iK.ads + 1, WK.wb)
      }
      send() {
        for (const {
            count: KK,
            ads: wK
          }
          of this.counts.values())(0, vK.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...KK,
          count: wK
        });
        this.counts.clear()
      }
    }
    class cK {
      constructor() {
        this.domains = new WeakMap
      }
      requested(KK) {
        const wK = null === KK || void 0 === KK ? void 0 : KK.slot;
        var iK;
        "object" === typeof wK && null !== wK && this.domains.set(wK, sK(null === (iK = wK.getTargeting) || void 0 === iK ? void 0 : iK.call(wK, "hb_adomain")))
      }
      rendered(KK) {
        var wK;
        if ("object" !== typeof KK || null === KK) return "";
        const iK = this.domains.get(KK);
        return this.domains.delete(KK), null !== iK && void 0 !== iK ? iK : sK(null === (wK = KK.getTargeting) || void 0 === wK ? void 0 : wK.call(KK, "hb_adomain"))
      }
    }

    function PK(KK, wK) {
      return iK => {
        try {
          wK(iK)
        } catch (pK) {
          console.error(`AD: couldn't count ${KK}`, pK)
        }
      }
    }

    function uK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const wK = new RK,
        iK = new cK;
      let pK = !1;
      const aK = PK("a GPT request", (KK => {
          iK.requested(KK)
        })),
        AK = PK("a GPT render", (KK => {
          pK || function(KK, wK, iK) {
            var pK, aK;
            !1 === (null === iK || void 0 === iK ? void 0 : iK.isEmpty) && KK.add({
              ...tK(null === (pK = iK.slot) || void 0 === pK || null === (aK = pK.getSlotElementId) || void 0 === aK ? void 0 : aK.call(pK)),
              source: "gpt",
              advertiserDomain: wK.rendered(iK.slot),
              gptAdvertiserId: jK(iK.advertiserId),
              gptOrderId: jK(iK.campaignId)
            })
          }(wK, iK, KK)
        })),
        XK = function(KK, wK, iK) {
          let pK = 0,
            aK = null;
          const AK = () => {
            aK = null;
            const XK = wK();
            "function" === typeof(null === XK || void 0 === XK ? void 0 : XK.push) ? XK.push(iK): ++pK < 120 ? aK = setTimeout(AK, 1e3) : console.warn(`AD: no ${KK} to count ads from`)
          };
          return AK(), () => {
            null !== aK && clearTimeout(aK)
          }
        }("googletag.cmd", (() => {
          var wK;
          return null === (wK = KK.googletag) || void 0 === wK ? void 0 : wK.cmd
        }), PK("GPT's events: no listeners", (() => {
          var wK, iK, pK, XK;
          const VK = null === (wK = KK.googletag) || void 0 === wK || null === (iK = wK.pubads) || void 0 === iK ? void 0 : iK.call(wK);
          null === VK || void 0 === VK || null === (pK = VK.addEventListener) || void 0 === pK || pK.call(VK, "slotRequested", aK), null === VK || void 0 === VK || null === (XK = VK.addEventListener) || void 0 === XK || XK.call(VK, "slotRenderEnded", AK)
        }))),
        VK = setInterval((() => {
          wK.send()
        }), 3e5),
        rK = (0, vK.onFlushingClientAnalyticsEvents)((() => {
          wK.send()
        }));
      return () => {
        pK || (pK = !0, XK(), clearInterval(VK), rK(), wK.send())
      }
    }
    var YK = iK(8369),
      qK = iK(8378),
      gK = iK(2440);
    const IK = "data-preroll-unseen";

    function LK() {
      const KK = document.getElementById(YK.j);
      if (null === KK) return () => {};
      let wK = !1,
        iK = null;
      const pK = () => {
          if (wK) return;
          ! function(KK) {
            const wK = KK.ownerDocument.defaultView;
            if (null === wK) return;
            const iK = (KK, pK) => {
              const aK = pK * (0, qK.f)(KK, wK),
                AK = aK < qK.g;
              AK !== KK.hasAttribute(IK) && (AK ? KK.setAttribute(IK, "") : KK.removeAttribute(IK));
              for (const wK of KK.children) iK(wK, aK)
            };
            iK(KK, 1)
          }(KK);
          const aK = null !== KK.firstElementChild && function() {
            if ((0, gK.f)()) return !0;
            const KK = (0, gK.d)();
            return null !== KK && performance.now() - KK.endedAt < 5e3
          }();
          aK && null === iK ? iK = setInterval(pK, 250) : aK || null === iK || (clearInterval(iK), iK = null)
        },
        aK = new MutationObserver(pK);
      return aK.observe(KK, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, gK.o)(pK), pK(), () => {
        wK = !0, aK.disconnect(), null !== iK && clearInterval(iK)
      }
    }
    var HK = iK(775),
      hK = iK(102);
    const NK = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      bK = YK.q;
    class CK extends pK.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = NK, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, XK.canonicaliseZonesWhenIdle)(NK), (0, VK.setUpGtag)({
            tcfCmp: !0
          }), LK(), await (0, AK.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void QK(window.__tcfapi);
            let KK = 0;
            const wK = window.setInterval((() => {
              KK++;
              const iK = window.__tcfapi;
              iK ? (window.clearInterval(wK), QK(iK)) : KK >= 150 && window.clearInterval(wK)
            }), 200)
          }(), uK(), "bloxd" === HK.siteUsed && (0, aK.d)() && "1" === hK.currentUrl.getSearchParam("hash") && iK.e(346).then((() => iK(44388))).then((KK => {
            let {
              startVenatusHashedEmailId: wK
            } = KK;
            wK()
          })).catch((KK => {
            console.error("AD: Failed to load the hashed email ID:", KK)
          })), new CK
      }
      playRewarded(KK, wK) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const iK = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: iK
            })
          })), window.adStartSoPause(KK, {
            onFailCb: wK
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), wK()
      }
      playVideoAd(KK, wK) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (wK ? ` (alias: ${wK})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: wK
          })
        })), window.adStartSoPause(KK)) : (KK(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(KK) {
        return (0, YK.d)(KK)
      }
      isVideoAdLayerShowing() {
        const KK = document.getElementById(YK.j);
        return null !== KK && KK.childElementCount > 0 && "none" !== getComputedStyle(KK).display
      }
      clearUnseenVideoAd() {
        const KK = document.getElementById(YK.j);
        if (null === KK) return;
        const wK = () => {
          null !== KK.firstChild && KK.replaceChildren(), "none" !== KK.style.display && (KK.style.display = "none")
        };
        wK(), this.stopKeepingCleared();
        const iK = new MutationObserver(wK);
        iK.observe(KK, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const pK = setTimeout((() => {
          this.stopKeepingCleared()
        }), bK);
        this.stopKeepingCleared = () => {
          iK.disconnect(), clearTimeout(pK), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(KK) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: wK,
          alias: iK
        } = KK;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: wK,
            alias: iK
          })
        })), console.log("AD: Requested aip banner", document.getElementById(KK.divId), iK ? `(alias: ${iK})` : "")
      }
      clearBanner(KK) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(KK.divId)
        })), console.log(`AD: Clearing aip banner ad ${KK.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(KK, wK) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(KK.divId, wK)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(KK, wK) {
            wK.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8369: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => uK,
      g: () => UK,
      j: () => aK,
      m: () => vK,
      p: () => AK,
      q: () => RK
    });
    var pK = iK(8378);
    const aK = "preroll",
      AK = "data-preroll-waiting",
      XK = 1e4,
      VK = /click the play icon/i,
      rK = 200;
    let QK = 0,
      WK = null;

    function UK() {
      return {
        waiting: QK > 0,
        newest: WK
      }
    }

    function vK() {
      const KK = document.getElementById(aK);
      return null === KK ? null : sK(KK).filter(jK).map((KK => ({
        width: KK.clientWidth,
        height: KK.clientHeight,
        state: KK.ended ? "ended" : tK(KK) ? "playing" : "paused",
        playedS: KK.currentTime
      })))
    }

    function sK(KK) {
      const wK = [...KK.querySelectorAll("video")];
      for (const iK of KK.querySelectorAll("iframe")) {
        let KK = null;
        try {
          KK = iK.contentDocument
        } catch {}
        null !== KK && wK.push(...sK(KK))
      }
      return wK
    }

    function jK(KK) {
      return KK.clientWidth > 1 && KK.clientHeight > 1
    }

    function tK(KK) {
      return !KK.paused && KK.currentTime > 0
    }
    const RK = 6e4,
      cK = 1e3,
      PK = 5e3;

    function uK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RK;
      const UK = document.getElementById(aK);
      if (null === UK) return KK(!0), () => {};
      const vK = {
        opened: null,
        shown: null
      };
      WK = vK;
      let uK = !1;
      const YK = KK => {
        uK || (uK = !0, vK.opened = {
          why: KK,
          at: performance.now()
        }, clearTimeout(ZK), QK--, 0 === QK && UK.removeAttribute(AK))
      };
      let qK = !1;
      const gK = wK => {
          if (qK) return;
          qK = !0, clearInterval(MK), clearTimeout(xK), JK.disconnect(), HK.clear();
          for (const KK of fK) KK.removeEventListener("resize", dK);
          window.removeEventListener("orientationchange", dK), bK.abort();
          const iK = uK;
          YK(wK), "ended" !== wK && (iK && (vK.shown = {
            why: wK,
            at: performance.now()
          }), KK(!0))
        },
        IK = new WeakSet,
        LK = new WeakSet,
        HK = new Set,
        hK = KK => {
          JK.observe(KK, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        NK = new WeakSet,
        bK = new AbortController,
        CK = KK => {
          if (qK) return;
          NK.has(KK) || (NK.add(KK), KK.addEventListener("load", (() => {
            CK(KK)
          }), {
            signal: bK.signal
          }));
          let wK = null;
          try {
            wK = KK.contentDocument
          } catch {}
          if (null !== wK && !HK.has(wK)) {
            HK.add(wK), hK(wK);
            for (const KK of wK.querySelectorAll("iframe")) CK(KK)
          }
        },
        DK = KK => {
          let wK = !1;
          for (const aK of KK) {
            var iK;
            "characterData" === aK.type && VK.test(null !== (iK = aK.target.textContent) && void 0 !== iK ? iK : "") && (wK = !0), "attributes" === aK.type && (null === aK.oldValue || aK.target.hasAttribute("autoplay") || IK.add(aK.target));
            for (const KK of aK.addedNodes) {
              var pK;
              if (VK.test(null !== (pK = KK.textContent) && void 0 !== pK ? pK : "") && (wK = !0), "IFRAME" === KK.nodeName) CK(KK);
              else if (KK.nodeType === Node.ELEMENT_NODE)
                for (const wK of KK.querySelectorAll("iframe")) CK(wK)
            }
          }
          wK && gK("clickToPlay")
        },
        JK = new MutationObserver(DK);
      hK(UK);
      for (const pK of UK.querySelectorAll("iframe")) CK(pK);
      QK++, UK.setAttribute(AK, "");
      const MK = setInterval((() => {
        if (DK(JK.takeRecords()), !qK) {
          for (const KK of UK.querySelectorAll("iframe")) CK(KK);
          if ((0, pK.e)(UK)) gK("frame");
          else
            for (const KK of sK(UK))
              if (KK.autoplay ? LK.add(KK) : LK.has(KK) && IK.add(KK), jK(KK) && (tK(KK) || IK.has(KK) && !KK.autoplay)) return void gK("video")
        }
      }), rK);
      let OK = -1 / 0;
      const dK = () => {
          OK = Date.now()
        },
        fK = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const pK of fK) pK.addEventListener("resize", dK);
      window.addEventListener("orientationchange", dK);
      const eK = Date.now(),
        oK = eK + wK + PK,
        FK = () => {
          const wK = OK + cK - Date.now();
          wK > 0 && Date.now() < oK ? ZK = setTimeout(FK, Math.min(wK, oK - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-eK)/1e3}s, letting it take clicks`), YK("bound"), KK(!1))
        };
      let ZK = setTimeout(FK, wK);
      const xK = setTimeout((() => {
        gK("ended")
      }), Math.max(wK, iK));
      return () => {
        gK("ended")
      }
    }
  },
  8378: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      f: () => AK,
      g: () => pK
    });
    const pK = .05,
      aK = .25;

    function AK(KK, wK) {
      const iK = Number.parseFloat(wK.getComputedStyle(KK).opacity);
      return Number.isNaN(iK) ? 1 : iK
    }

    function XK(KK, wK, iK) {
      let pK = 1,
        aK = KK;
      for (; null !== aK;) pK *= AK(aK, iK), aK = aK === wK ? null : aK.parentElement;
      return pK
    }

    function VK(KK) {
      const wK = KK.ownerDocument.defaultView;
      if (null === wK) return !1;
      const iK = wK.innerWidth * wK.innerHeight * aK;
      for (const aK of KK.querySelectorAll("iframe")) {
        var AK;
        if (!(aK.clientWidth * aK.clientHeight < iK || !1 === (null === (AK = aK.checkVisibility) || void 0 === AK ? void 0 : AK.call(aK, {
            visibilityProperty: !0
          }))) && XK(aK, KK, wK) >= pK) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);