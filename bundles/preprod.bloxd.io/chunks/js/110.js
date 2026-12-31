export const id = 110;
export const ids = [110];
export const modules = {
  11418: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      AdinPlaySdkAdaptor: () => NU
    });
    var EU = aU(1840),
      cU = aU(130),
      XU = aU(1531),
      dU = aU(956),
      HU = aU(6545),
      sU = aU(6547);

    function hU(UU) {
      const pU = "useractioncomplete" === UU.eventStatus || "tcloaded" === UU.eventStatus && !!UU.tcString;
      return UU.gdprApplies && pU ? sU.b.every((pU => !0 === UU.purpose.consents[pU])) : null
    }

    function DU(UU) {
      let pU = 0;
      UU("addEventListener", 2, ((UU, aU) => {
        if (!aU) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === UU.gdprApplies && (0, HU.noteNoGdprChoiceComing)();
        const EU = hU(UU);
        if (null === EU) return;
        const cU = ++pU;
        if (!EU) return void(0, HU.updateAnalyticsConsent)(!1);
        const XU = window.__tcfapi;
        XU ? XU("getNonIABVendorConsents", 2, ((UU, aU) => {
          var EU;
          cU === pU && (0, HU.updateAnalyticsConsent)(aU && !0 === (null === (EU = UU.nonIabVendorConsents) || void 0 === EU ? void 0 : EU[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }

    function vU() {
      if (window.__tcfapi) return void DU(window.__tcfapi);
      let UU = 0;
      const pU = window.setInterval((() => {
        UU++;
        const aU = window.__tcfapi;
        aU ? (window.clearInterval(pU), DU(aU)) : UU >= 150 && window.clearInterval(pU)
      }), 200)
    }
    var AU = aU(945),
      nU = aU(6863),
      MU = aU(2052);

    function KU(UU) {
      const pU = Array.isArray(UU) ? UU.flat(2)[0] : void 0;
      if ("string" !== typeof pU) return "";
      const aU = pU.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return AU.t.test(aU) ? aU : ""
    }

    function VU(UU) {
      return "number" === typeof UU && Number.isSafeInteger(UU) && UU >= 0 ? UU : 0
    }

    function bU(UU) {
      var pU, aU, EU;
      const cU = "string" === typeof UU ? UU : "",
        XU = "" === cU ? null : null !== (pU = null === (aU = document.getElementById(cU)) || void 0 === aU ? void 0 : aU.closest(`[${nU.h}]`)) && void 0 !== pU ? pU : null,
        dU = null !== (EU = null === XU || void 0 === XU ? void 0 : XU.getAttribute(nU.h)) && void 0 !== EU ? EU : "";
      return {
        placement: AU.x.test(dU) ? dU : "",
        adUnit: ((null === XU || void 0 === XU ? void 0 : XU.id) || cU).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, AU.rb)
      }
    }
    class CU {
      constructor() {
        this.counts = new Map
      }
      add(UU) {
        const pU = JSON.stringify(UU),
          aU = this.counts.get(pU);
        void 0 === aU ? (this.counts.set(pU, {
          count: UU,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : aU.ads = Math.min(aU.ads + 1, AU.qb)
      }
      send() {
        for (const {
            count: UU,
            ads: pU
          }
          of this.counts.values())(0, MU.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...UU,
          count: pU
        });
        this.counts.clear()
      }
    }
    class rU {
      constructor() {
        this.domains = new WeakMap
      }
      requested(UU) {
        const pU = null === UU || void 0 === UU ? void 0 : UU.slot;
        var aU;
        "object" === typeof pU && null !== pU && this.domains.set(pU, KU(null === (aU = pU.getTargeting) || void 0 === aU ? void 0 : aU.call(pU, "hb_adomain")))
      }
      rendered(UU) {
        var pU;
        if ("object" !== typeof UU || null === UU) return "";
        const aU = this.domains.get(UU);
        return this.domains.delete(UU), null !== aU && void 0 !== aU ? aU : KU(null === (pU = UU.getTargeting) || void 0 === pU ? void 0 : pU.call(UU, "hb_adomain"))
      }
    }

    function TU(UU, pU, aU) {
      var EU, cU;
      !1 === (null === aU || void 0 === aU ? void 0 : aU.isEmpty) && UU.add({
        ...bU(null === (EU = aU.slot) || void 0 === EU || null === (cU = EU.getSlotElementId) || void 0 === cU ? void 0 : cU.call(EU)),
        source: "gpt",
        advertiserDomain: pU.rendered(aU.slot),
        gptAdvertiserId: VU(aU.advertiserId),
        gptOrderId: VU(aU.campaignId)
      })
    }

    function fU(UU, pU) {
      return aU => {
        try {
          pU(aU)
        } catch (EU) {
          console.error(`AD: couldn't count ${UU}`, EU)
        }
      }
    }

    function WU(UU, pU, aU) {
      let EU = 0,
        cU = null;
      const XU = () => {
        cU = null;
        const dU = pU();
        "function" === typeof(null === dU || void 0 === dU ? void 0 : dU.push) ? dU.push(aU): ++EU < 120 ? cU = setTimeout(XU, 1e3) : console.warn(`AD: no ${UU} to count ads from`)
      };
      return XU(), () => {
        null !== cU && clearTimeout(cU)
      }
    }

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const pU = new CU,
        aU = new rU;
      let EU = !1;
      const cU = fU("a GPT request", (UU => {
          aU.requested(UU)
        })),
        XU = fU("a GPT render", (UU => {
          EU || TU(pU, aU, UU)
        })),
        dU = WU("googletag.cmd", (() => {
          var pU;
          return null === (pU = UU.googletag) || void 0 === pU ? void 0 : pU.cmd
        }), fU("GPT's events: no listeners", (() => {
          var pU, aU, EU, dU;
          const HU = null === (pU = UU.googletag) || void 0 === pU || null === (aU = pU.pubads) || void 0 === aU ? void 0 : aU.call(pU);
          null === HU || void 0 === HU || null === (EU = HU.addEventListener) || void 0 === EU || EU.call(HU, "slotRequested", cU), null === HU || void 0 === HU || null === (dU = HU.addEventListener) || void 0 === dU || dU.call(HU, "slotRenderEnded", XU)
        }))),
        HU = setInterval((() => {
          pU.send()
        }), 3e5),
        sU = (0, MU.onFlushingClientAnalyticsEvents)((() => {
          pU.send()
        }));
      return () => {
        EU || (EU = !0, dU(), clearInterval(HU), sU(), pU.send())
      }
    }
    var lU = aU(8453),
      RU = aU(8458),
      FU = aU(2439);
    const PU = "data-preroll-unseen";

    function IU(UU) {
      const pU = UU.ownerDocument.defaultView;
      if (null === pU) return;
      const aU = (UU, EU) => {
        const cU = EU * (0, RU.f)(UU, pU),
          XU = cU < RU.g;
        XU !== UU.hasAttribute(PU) && (XU ? UU.setAttribute(PU, "") : UU.removeAttribute(PU));
        for (const pU of UU.children) aU(pU, cU)
      };
      aU(UU, 1)
    }

    function ZU() {
      if ((0, FU.e)()) return !0;
      const UU = (0, FU.d)();
      return null !== UU && performance.now() - UU.endedAt < 5e3
    }

    function xU() {
      const UU = document.getElementById(lU.j);
      if (null === UU) return () => {};
      let pU = !1,
        aU = null;
      const EU = () => {
          if (pU) return;
          IU(UU);
          const cU = null !== UU.firstElementChild && ZU();
          cU && null === aU ? aU = setInterval(EU, 250) : cU || null === aU || (clearInterval(aU), aU = null)
        },
        cU = new MutationObserver(EU);
      return cU.observe(UU, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, FU.m)(EU), EU(), () => {
        pU = !0, cU.disconnect(), null !== aU && clearInterval(aU)
      }
    }
    var zU = aU(871),
      BU = aU(116);
    const uU = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      YU = lU.r;
    class NU extends EU.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = uU, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, dU.canonicaliseZonesWhenIdle)(uU), (0, HU.setUpGtag)({
          tcfCmp: !0
        }), xU(), await (0, XU.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"), vU(), qU(), "bloxd" === zU.siteUsed && (0, cU.e)() && "1" === BU.currentUrl.getSearchParam("hash") && aU.e(350).then((() => aU(44908))).then((UU => {
          let {
            startVenatusHashedEmailId: pU
          } = UU;
          pU()
        })).catch((UU => {
          console.error("AD: Failed to load the hashed email ID:", UU)
        })), new NU
      }
      playRewarded(UU, pU) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const aU = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: aU
            })
          })), window.adStartSoPause(UU, {
            onFailCb: pU
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), pU()
      }
      playVideoAd(UU, pU) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (pU ? ` (alias: ${pU})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: pU
          })
        })), window.adStartSoPause(UU)) : (UU(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(UU) {
        return (0, lU.c)(UU)
      }
      isVideoAdLayerShowing() {
        const UU = document.getElementById(lU.j);
        return null !== UU && UU.childElementCount > 0 && "none" !== getComputedStyle(UU).display
      }
      clearUnseenVideoAd() {
        const UU = document.getElementById(lU.j);
        if (null === UU) return;
        const pU = () => {
          null !== UU.firstChild && UU.replaceChildren(), "none" !== UU.style.display && (UU.style.display = "none")
        };
        pU(), this.stopKeepingCleared();
        const aU = new MutationObserver(pU);
        aU.observe(UU, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const EU = setTimeout((() => {
          this.stopKeepingCleared()
        }), YU);
        this.stopKeepingCleared = () => {
          aU.disconnect(), clearTimeout(EU), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(UU) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: pU,
          alias: aU
        } = UU;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: pU,
            alias: aU
          })
        })), console.log("AD: Requested aip banner", document.getElementById(UU.divId), aU ? `(alias: ${aU})` : "")
      }
      clearBanner(UU) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(UU.divId)
        })), console.log(`AD: Clearing aip banner ad ${UU.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(UU, pU) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(UU.divId, pU)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(UU, pU) {
            pU.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8453: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => rU,
      f: () => vU,
      j: () => cU,
      k: () => AU,
      o: () => XU,
      r: () => VU
    });
    var EU = aU(8458);
    const cU = "preroll",
      XU = "data-preroll-waiting",
      dU = 1e4,
      HU = /click the play icon/i,
      sU = 200;
    let hU = 0,
      DU = null;

    function vU() {
      return {
        waiting: hU > 0,
        newest: DU
      }
    }

    function AU() {
      const UU = document.getElementById(cU);
      return null === UU ? null : nU(UU).filter(MU).map((UU => ({
        width: UU.clientWidth,
        height: UU.clientHeight,
        state: UU.ended ? "ended" : KU(UU) ? "playing" : "paused",
        playedS: UU.currentTime
      })))
    }

    function nU(UU) {
      const pU = [...UU.querySelectorAll("video")];
      for (const aU of UU.querySelectorAll("iframe")) {
        let UU = null;
        try {
          UU = aU.contentDocument
        } catch {}
        null !== UU && pU.push(...nU(UU))
      }
      return pU
    }

    function MU(UU) {
      return UU.clientWidth > 1 && UU.clientHeight > 1
    }

    function KU(UU) {
      return !UU.paused && UU.currentTime > 0
    }
    const VU = 6e4,
      bU = 1e3,
      CU = 5e3;

    function rU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
      const vU = document.getElementById(cU);
      if (null === vU) return UU(!0), () => {};
      const AU = {
        opened: null,
        shown: null
      };
      DU = AU;
      let rU = !1;
      const TU = UU => {
        rU || (rU = !0, AU.opened = {
          why: UU,
          at: performance.now()
        }, clearTimeout(iU), hU--, 0 === hU && vU.removeAttribute(XU))
      };
      let fU = !1;
      const WU = pU => {
          if (fU) return;
          fU = !0, clearInterval(BU), clearTimeout(jU), zU.disconnect(), RU.clear();
          for (const UU of NU) UU.removeEventListener("resize", YU);
          window.removeEventListener("orientationchange", YU), IU.abort();
          const aU = rU;
          TU(pU), "ended" !== pU && (aU && (AU.shown = {
            why: pU,
            at: performance.now()
          }), UU(!0))
        },
        qU = new WeakSet,
        lU = new WeakSet,
        RU = new Set,
        FU = UU => {
          zU.observe(UU, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        PU = new WeakSet,
        IU = new AbortController,
        ZU = UU => {
          if (fU) return;
          PU.has(UU) || (PU.add(UU), UU.addEventListener("load", (() => {
            ZU(UU)
          }), {
            signal: IU.signal
          }));
          let pU = null;
          try {
            pU = UU.contentDocument
          } catch {}
          if (null !== pU && !RU.has(pU)) {
            RU.add(pU), FU(pU);
            for (const UU of pU.querySelectorAll("iframe")) ZU(UU)
          }
        },
        xU = UU => {
          let pU = !1;
          for (const cU of UU) {
            var aU;
            "characterData" === cU.type && HU.test(null !== (aU = cU.target.textContent) && void 0 !== aU ? aU : "") && (pU = !0), "attributes" === cU.type && (null === cU.oldValue || cU.target.hasAttribute("autoplay") || qU.add(cU.target));
            for (const UU of cU.addedNodes) {
              var EU;
              if (HU.test(null !== (EU = UU.textContent) && void 0 !== EU ? EU : "") && (pU = !0), "IFRAME" === UU.nodeName) ZU(UU);
              else if (UU.nodeType === Node.ELEMENT_NODE)
                for (const pU of UU.querySelectorAll("iframe")) ZU(pU)
            }
          }
          pU && WU("clickToPlay")
        },
        zU = new MutationObserver(xU);
      FU(vU);
      for (const EU of vU.querySelectorAll("iframe")) ZU(EU);
      hU++, vU.setAttribute(XU, "");
      const BU = setInterval((() => {
        if (xU(zU.takeRecords()), !fU) {
          for (const UU of vU.querySelectorAll("iframe")) ZU(UU);
          if ((0, EU.b)(vU)) WU("frame");
          else
            for (const UU of nU(vU))
              if (UU.autoplay ? lU.add(UU) : lU.has(UU) && qU.add(UU), MU(UU) && (KU(UU) || qU.has(UU) && !UU.autoplay)) return void WU("video")
        }
      }), sU);
      let uU = -1 / 0;
      const YU = () => {
          uU = Date.now()
        },
        NU = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const EU of NU) EU.addEventListener("resize", YU);
      window.addEventListener("orientationchange", YU);
      const LU = Date.now(),
        GU = LU + pU + CU,
        SU = () => {
          const pU = uU + bU - Date.now();
          pU > 0 && Date.now() < GU ? iU = setTimeout(SU, Math.min(pU, GU - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-LU)/1e3}s, letting it take clicks`), TU("bound"), UU(!1))
        };
      let iU = setTimeout(SU, pU);
      const jU = setTimeout((() => {
        WU("ended")
      }), Math.max(pU, aU));
      return () => {
        WU("ended")
      }
    }
  },
  8458: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => XU,
      g: () => EU
    });
    const EU = .05,
      cU = .25;

    function XU(UU, pU) {
      const aU = Number.parseFloat(pU.getComputedStyle(UU).opacity);
      return Number.isNaN(aU) ? 1 : aU
    }

    function dU(UU, pU, aU) {
      let EU = 1,
        cU = UU;
      for (; null !== cU;) EU *= XU(cU, aU), cU = cU === pU ? null : cU.parentElement;
      return EU
    }

    function HU(UU) {
      const pU = UU.ownerDocument.defaultView;
      if (null === pU) return !1;
      const aU = pU.innerWidth * pU.innerHeight * cU;
      for (const cU of UU.querySelectorAll("iframe")) {
        var XU;
        if (!(cU.clientWidth * cU.clientHeight < aU || !1 === (null === (XU = cU.checkVisibility) || void 0 === XU ? void 0 : XU.call(cU, {
            visibilityProperty: !0
          }))) && dU(cU, UU, pU) >= EU) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);