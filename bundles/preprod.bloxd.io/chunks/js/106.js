export const id = 106;
export const ids = [106];
export const modules = {
  10544: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      AdinPlaySdkAdaptor: () => BV
    });
    var kV = FV(1835),
      iV = FV(153),
      lV = FV(1526),
      fV = FV(950),
      KV = FV(5778),
      yV = FV(5786);

    function IV(VV) {
      let GV = 0;
      VV("addEventListener", 2, ((VV, FV) => {
        if (!FV) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === VV.gdprApplies && (0, KV.noteNoGdprChoiceComing)();
        const kV = function(VV) {
          const GV = "useractioncomplete" === VV.eventStatus || "tcloaded" === VV.eventStatus && !!VV.tcString;
          return VV.gdprApplies && GV ? yV.b.every((GV => !0 === VV.purpose.consents[GV])) : null
        }(VV);
        if (null === kV) return;
        const iV = ++GV;
        if (!kV) return void(0, KV.updateAnalyticsConsent)(!1);
        const lV = window.__tcfapi;
        lV ? lV("getNonIABVendorConsents", 2, ((VV, FV) => {
          var kV;
          iV === GV && (0, KV.updateAnalyticsConsent)(FV && !0 === (null === (kV = VV.nonIabVendorConsents) || void 0 === kV ? void 0 : kV[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var dV = FV(940),
      XV = FV(6064),
      MV = FV(2013);

    function LV(VV) {
      const GV = Array.isArray(VV) ? VV.flat(2)[0] : void 0;
      if ("string" !== typeof GV) return "";
      const FV = GV.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return dV.p.test(FV) ? FV : ""
    }

    function jV(VV) {
      return "number" === typeof VV && Number.isSafeInteger(VV) && VV >= 0 ? VV : 0
    }

    function RV(VV) {
      var GV, FV, kV;
      const iV = "string" === typeof VV ? VV : "",
        lV = "" === iV ? null : null !== (GV = null === (FV = document.getElementById(iV)) || void 0 === FV ? void 0 : FV.closest(`[${XV.d}]`)) && void 0 !== GV ? GV : null,
        fV = null !== (kV = null === lV || void 0 === lV ? void 0 : lV.getAttribute(XV.d)) && void 0 !== kV ? kV : "";
      return {
        placement: dV.s.test(fV) ? fV : "",
        adUnit: ((null === lV || void 0 === lV ? void 0 : lV.id) || iV).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, dV.bb)
      }
    }
    class eV {
      constructor() {
        this.counts = new Map
      }
      add(VV) {
        const GV = JSON.stringify(VV),
          FV = this.counts.get(GV);
        void 0 === FV ? (this.counts.set(GV, {
          count: VV,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : FV.ads = Math.min(FV.ads + 1, dV.ab)
      }
      send() {
        for (const {
            count: VV,
            ads: GV
          }
          of this.counts.values())(0, MV.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...VV,
          count: GV
        });
        this.counts.clear()
      }
    }
    class gV {
      constructor() {
        this.domains = new WeakMap
      }
      requested(VV) {
        const GV = null === VV || void 0 === VV ? void 0 : VV.slot;
        var FV;
        "object" === typeof GV && null !== GV && this.domains.set(GV, LV(null === (FV = GV.getTargeting) || void 0 === FV ? void 0 : FV.call(GV, "hb_adomain")))
      }
      rendered(VV) {
        var GV;
        if ("object" !== typeof VV || null === VV) return "";
        const FV = this.domains.get(VV);
        return this.domains.delete(VV), null !== FV && void 0 !== FV ? FV : LV(null === (GV = VV.getTargeting) || void 0 === GV ? void 0 : GV.call(VV, "hb_adomain"))
      }
    }

    function YV(VV, GV) {
      return FV => {
        try {
          GV(FV)
        } catch (kV) {
          console.error(`AD: couldn't count ${VV}`, kV)
        }
      }
    }

    function wV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const GV = new eV,
        FV = new gV;
      let kV = !1;
      const iV = YV("a GPT request", (VV => {
          FV.requested(VV)
        })),
        lV = YV("a GPT render", (VV => {
          kV || function(VV, GV, FV) {
            var kV, iV;
            !1 === (null === FV || void 0 === FV ? void 0 : FV.isEmpty) && VV.add({
              ...RV(null === (kV = FV.slot) || void 0 === kV || null === (iV = kV.getSlotElementId) || void 0 === iV ? void 0 : iV.call(kV)),
              source: "gpt",
              advertiserDomain: GV.rendered(FV.slot),
              gptAdvertiserId: jV(FV.advertiserId),
              gptOrderId: jV(FV.campaignId)
            })
          }(GV, FV, VV)
        })),
        fV = function(VV, GV, FV) {
          let kV = 0,
            iV = null;
          const lV = () => {
            iV = null;
            const fV = GV();
            "function" === typeof(null === fV || void 0 === fV ? void 0 : fV.push) ? fV.push(FV): ++kV < 120 ? iV = setTimeout(lV, 1e3) : console.warn(`AD: no ${VV} to count ads from`)
          };
          return lV(), () => {
            null !== iV && clearTimeout(iV)
          }
        }("googletag.cmd", (() => {
          var GV;
          return null === (GV = VV.googletag) || void 0 === GV ? void 0 : GV.cmd
        }), YV("GPT's events: no listeners", (() => {
          var GV, FV, kV, fV;
          const KV = null === (GV = VV.googletag) || void 0 === GV || null === (FV = GV.pubads) || void 0 === FV ? void 0 : FV.call(GV);
          null === KV || void 0 === KV || null === (kV = KV.addEventListener) || void 0 === kV || kV.call(KV, "slotRequested", iV), null === KV || void 0 === KV || null === (fV = KV.addEventListener) || void 0 === fV || fV.call(KV, "slotRenderEnded", lV)
        }))),
        KV = setInterval((() => {
          GV.send()
        }), 3e5),
        yV = (0, MV.onFlushingClientAnalyticsEvents)((() => {
          GV.send()
        }));
      return () => {
        kV || (kV = !0, fV(), clearInterval(KV), yV(), GV.send())
      }
    }
    var oV = FV(7694),
      OV = FV(7699),
      tV = FV(2399);
    const qV = "data-preroll-unseen";

    function AV() {
      const VV = document.getElementById(oV.j);
      if (null === VV) return () => {};
      let GV = !1,
        FV = null;
      const kV = () => {
          if (GV) return;
          ! function(VV) {
            const GV = VV.ownerDocument.defaultView;
            if (null === GV) return;
            const FV = (VV, kV) => {
              const iV = kV * (0, OV.i)(VV, GV),
                lV = iV < OV.l;
              lV !== VV.hasAttribute(qV) && (lV ? VV.setAttribute(qV, "") : VV.removeAttribute(qV));
              for (const GV of VV.children) FV(GV, iV)
            };
            FV(VV, 1)
          }(VV);
          const iV = null !== VV.firstElementChild && function() {
            if ((0, tV.e)()) return !0;
            const VV = (0, tV.d)();
            return null !== VV && performance.now() - VV.endedAt < 5e3
          }();
          iV && null === FV ? FV = setInterval(kV, 250) : iV || null === FV || (clearInterval(FV), FV = null)
        },
        iV = new MutationObserver(kV);
      return iV.observe(VV, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, tV.n)(kV), kV(), () => {
        GV = !0, iV.disconnect(), null !== FV && clearInterval(FV)
      }
    }
    var TV = FV(862),
      cV = FV(130);
    const pV = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      aV = oV.q;
    class BV extends kV.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = pV, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, fV.canonicaliseZonesWhenIdle)(pV), (0, KV.setUpGtag)({
            tcfCmp: !0
          }), AV(), await (0, lV.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void IV(window.__tcfapi);
            let VV = 0;
            const GV = window.setInterval((() => {
              VV++;
              const FV = window.__tcfapi;
              FV ? (window.clearInterval(GV), IV(FV)) : VV >= 150 && window.clearInterval(GV)
            }), 200)
          }(), wV(), "bloxd" === TV.siteUsed && (0, iV.i)() && "1" === cV.currentUrl.getSearchParam("hash") && FV.e(341).then((() => FV(43932))).then((VV => {
            let {
              startVenatusHashedEmailId: GV
            } = VV;
            GV()
          })).catch((VV => {
            console.error("AD: Failed to load the hashed email ID:", VV)
          })), new BV
      }
      playRewarded(VV, GV) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const FV = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: FV
            })
          })), window.adStartSoPause(VV, {
            onFailCb: GV
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), GV()
      }
      playVideoAd(VV, GV) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (GV ? ` (alias: ${GV})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: GV
          })
        })), window.adStartSoPause(VV)) : (VV(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(VV) {
        return (0, oV.c)(VV)
      }
      isVideoAdLayerShowing() {
        const VV = document.getElementById(oV.j);
        return null !== VV && VV.childElementCount > 0 && "none" !== getComputedStyle(VV).display
      }
      clearUnseenVideoAd() {
        const VV = document.getElementById(oV.j);
        if (null === VV) return;
        const GV = () => {
          null !== VV.firstChild && VV.replaceChildren(), "none" !== VV.style.display && (VV.style.display = "none")
        };
        GV(), this.stopKeepingCleared();
        const FV = new MutationObserver(GV);
        FV.observe(VV, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const kV = setTimeout((() => {
          this.stopKeepingCleared()
        }), aV);
        this.stopKeepingCleared = () => {
          FV.disconnect(), clearTimeout(kV), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(VV) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: GV,
          alias: FV
        } = VV;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: GV,
            alias: FV
          })
        })), console.log("AD: Requested aip banner", document.getElementById(VV.divId), FV ? `(alias: ${FV})` : "")
      }
      clearBanner(VV) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(VV.divId)
        })), console.log(`AD: Clearing aip banner ad ${VV.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(VV, GV) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(VV.divId, GV)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(VV, GV) {
            GV.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7694: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => wV,
      g: () => XV,
      j: () => iV,
      m: () => MV,
      n: () => lV,
      q: () => eV
    });
    var kV = FV(7699);
    const iV = "preroll",
      lV = "data-preroll-waiting",
      fV = 1e4,
      KV = /click the play icon/i,
      yV = 200;
    let IV = 0,
      dV = null;

    function XV() {
      return {
        waiting: IV > 0,
        newest: dV
      }
    }

    function MV() {
      const VV = document.getElementById(iV);
      return null === VV ? null : LV(VV).filter(jV).map((VV => ({
        width: VV.clientWidth,
        height: VV.clientHeight,
        state: VV.ended ? "ended" : RV(VV) ? "playing" : "paused",
        playedS: VV.currentTime
      })))
    }

    function LV(VV) {
      const GV = [...VV.querySelectorAll("video")];
      for (const FV of VV.querySelectorAll("iframe")) {
        let VV = null;
        try {
          VV = FV.contentDocument
        } catch {}
        null !== VV && GV.push(...LV(VV))
      }
      return GV
    }

    function jV(VV) {
      return VV.clientWidth > 1 && VV.clientHeight > 1
    }

    function RV(VV) {
      return !VV.paused && VV.currentTime > 0
    }
    const eV = 6e4,
      gV = 1e3,
      YV = 5e3;

    function wV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eV;
      const XV = document.getElementById(iV);
      if (null === XV) return VV(!0), () => {};
      const MV = {
        opened: null,
        shown: null
      };
      dV = MV;
      let wV = !1;
      const oV = VV => {
        wV || (wV = !0, MV.opened = {
          why: VV,
          at: performance.now()
        }, clearTimeout(WV), IV--, 0 === IV && XV.removeAttribute(lV))
      };
      let OV = !1;
      const tV = GV => {
          if (OV) return;
          OV = !0, clearInterval(CV), clearTimeout(vV), DV.disconnect(), TV.clear();
          for (const VV of EV) VV.removeEventListener("resize", JV);
          window.removeEventListener("orientationchange", JV), aV.abort();
          const FV = wV;
          oV(GV), "ended" !== GV && (FV && (MV.shown = {
            why: GV,
            at: performance.now()
          }), VV(!0))
        },
        qV = new WeakSet,
        AV = new WeakSet,
        TV = new Set,
        cV = VV => {
          DV.observe(VV, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pV = new WeakSet,
        aV = new AbortController,
        BV = VV => {
          if (OV) return;
          pV.has(VV) || (pV.add(VV), VV.addEventListener("load", (() => {
            BV(VV)
          }), {
            signal: aV.signal
          }));
          let GV = null;
          try {
            GV = VV.contentDocument
          } catch {}
          if (null !== GV && !TV.has(GV)) {
            TV.add(GV), cV(GV);
            for (const VV of GV.querySelectorAll("iframe")) BV(VV)
          }
        },
        mV = VV => {
          let GV = !1;
          for (const iV of VV) {
            var FV;
            "characterData" === iV.type && KV.test(null !== (FV = iV.target.textContent) && void 0 !== FV ? FV : "") && (GV = !0), "attributes" === iV.type && (null === iV.oldValue || iV.target.hasAttribute("autoplay") || qV.add(iV.target));
            for (const VV of iV.addedNodes) {
              var kV;
              if (KV.test(null !== (kV = VV.textContent) && void 0 !== kV ? kV : "") && (GV = !0), "IFRAME" === VV.nodeName) BV(VV);
              else if (VV.nodeType === Node.ELEMENT_NODE)
                for (const GV of VV.querySelectorAll("iframe")) BV(GV)
            }
          }
          GV && tV("clickToPlay")
        },
        DV = new MutationObserver(mV);
      cV(XV);
      for (const kV of XV.querySelectorAll("iframe")) BV(kV);
      IV++, XV.setAttribute(lV, "");
      const CV = setInterval((() => {
        if (mV(DV.takeRecords()), !OV) {
          for (const VV of XV.querySelectorAll("iframe")) BV(VV);
          if ((0, kV.e)(XV)) tV("frame");
          else
            for (const VV of LV(XV))
              if (VV.autoplay ? AV.add(VV) : AV.has(VV) && qV.add(VV), jV(VV) && (RV(VV) || qV.has(VV) && !VV.autoplay)) return void tV("video")
        }
      }), yV);
      let UV = -1 / 0;
      const JV = () => {
          UV = Date.now()
        },
        EV = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kV of EV) kV.addEventListener("resize", JV);
      window.addEventListener("orientationchange", JV);
      const uV = Date.now(),
        rV = uV + GV + YV,
        ZV = () => {
          const GV = UV + gV - Date.now();
          GV > 0 && Date.now() < rV ? WV = setTimeout(ZV, Math.min(GV, rV - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uV)/1e3}s, letting it take clicks`), oV("bound"), VV(!1))
        };
      let WV = setTimeout(ZV, GV);
      const vV = setTimeout((() => {
        tV("ended")
      }), Math.max(GV, FV));
      return () => {
        tV("ended")
      }
    }
  },
  7699: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => lV,
      l: () => kV
    });
    const kV = .05,
      iV = .25;

    function lV(VV, GV) {
      const FV = Number.parseFloat(GV.getComputedStyle(VV).opacity);
      return Number.isNaN(FV) ? 1 : FV
    }

    function fV(VV, GV, FV) {
      let kV = 1,
        iV = VV;
      for (; null !== iV;) kV *= lV(iV, FV), iV = iV === GV ? null : iV.parentElement;
      return kV
    }

    function KV(VV) {
      const GV = VV.ownerDocument.defaultView;
      if (null === GV) return !1;
      const FV = GV.innerWidth * GV.innerHeight * iV;
      for (const iV of VV.querySelectorAll("iframe")) {
        var lV;
        if (!(iV.clientWidth * iV.clientHeight < FV || !1 === (null === (lV = iV.checkVisibility) || void 0 === lV ? void 0 : lV.call(iV, {
            visibilityProperty: !0
          }))) && fV(iV, VV, GV) >= kV) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);