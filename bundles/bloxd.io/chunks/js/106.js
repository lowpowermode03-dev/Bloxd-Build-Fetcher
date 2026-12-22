export const id = 106;
export const ids = [106];
export const modules = {
  10305: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      AdinPlaySdkAdaptor: () => lI
    });
    var AI = eI(1704),
      XI = eI(151),
      aI = eI(1420),
      KI = eI(899),
      SI = eI(5639),
      fI = eI(5647);

    function GI(II) {
      let LI = 0;
      II("addEventListener", 2, ((II, eI) => {
        if (!eI) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === II.gdprApplies && (0, SI.noteNoGdprChoiceComing)();
        const AI = function(II) {
          const LI = "useractioncomplete" === II.eventStatus || "tcloaded" === II.eventStatus && !!II.tcString;
          return II.gdprApplies && LI ? fI.e.every((LI => !0 === II.purpose.consents[LI])) : null
        }(II);
        if (null === AI) return;
        const XI = ++LI;
        if (!AI) return void(0, SI.updateAnalyticsConsent)(!1);
        const aI = window.__tcfapi;
        aI ? aI("getNonIABVendorConsents", 2, ((II, eI) => {
          var AI;
          XI === LI && (0, SI.updateAnalyticsConsent)(eI && !0 === (null === (AI = II.nonIabVendorConsents) || void 0 === AI ? void 0 : AI[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var uI = eI(894),
      yI = eI(5900),
      TI = eI(1897);

    function HI(II) {
      const LI = Array.isArray(II) ? II.flat(2)[0] : void 0;
      if ("string" !== typeof LI) return "";
      const eI = LI.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return uI.h.test(eI) ? eI : ""
    }

    function vI(II) {
      return "number" === typeof II && Number.isSafeInteger(II) && II >= 0 ? II : 0
    }

    function cI(II) {
      var LI, eI, AI;
      const XI = "string" === typeof II ? II : "",
        aI = "" === XI ? null : null !== (LI = null === (eI = document.getElementById(XI)) || void 0 === eI ? void 0 : eI.closest(`[${yI.b}]`)) && void 0 !== LI ? LI : null,
        KI = null !== (AI = null === aI || void 0 === aI ? void 0 : aI.getAttribute(yI.b)) && void 0 !== AI ? AI : "";
      return {
        placement: uI.i.test(KI) ? KI : "",
        adUnit: ((null === aI || void 0 === aI ? void 0 : aI.id) || XI).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, uI.cb)
      }
    }
    class JI {
      constructor() {
        this.counts = new Map
      }
      add(II) {
        const LI = JSON.stringify(II),
          eI = this.counts.get(LI);
        void 0 === eI ? (this.counts.set(LI, {
          count: II,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : eI.ads = Math.min(eI.ads + 1, uI._)
      }
      send() {
        for (const {
            count: II,
            ads: LI
          }
          of this.counts.values())(0, TI.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...II,
          count: LI
        });
        this.counts.clear()
      }
    }
    class BI {
      constructor() {
        this.domains = new WeakMap
      }
      requested(II) {
        const LI = null === II || void 0 === II ? void 0 : II.slot;
        var eI;
        "object" === typeof LI && null !== LI && this.domains.set(LI, HI(null === (eI = LI.getTargeting) || void 0 === eI ? void 0 : eI.call(LI, "hb_adomain")))
      }
      rendered(II) {
        var LI;
        if ("object" !== typeof II || null === II) return "";
        const eI = this.domains.get(II);
        return this.domains.delete(II), null !== eI && void 0 !== eI ? eI : HI(null === (LI = II.getTargeting) || void 0 === LI ? void 0 : LI.call(II, "hb_adomain"))
      }
    }

    function hI(II, LI) {
      return eI => {
        try {
          LI(eI)
        } catch (AI) {
          console.error(`AD: couldn't count ${II}`, AI)
        }
      }
    }

    function pI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LI = new JI,
        eI = new BI;
      let AI = !1;
      const XI = hI("a GPT request", (II => {
          eI.requested(II)
        })),
        aI = hI("a GPT render", (II => {
          AI || function(II, LI, eI) {
            var AI, XI;
            !1 === (null === eI || void 0 === eI ? void 0 : eI.isEmpty) && II.add({
              ...cI(null === (AI = eI.slot) || void 0 === AI || null === (XI = AI.getSlotElementId) || void 0 === XI ? void 0 : XI.call(AI)),
              source: "gpt",
              advertiserDomain: LI.rendered(eI.slot),
              gptAdvertiserId: vI(eI.advertiserId),
              gptOrderId: vI(eI.campaignId)
            })
          }(LI, eI, II)
        })),
        KI = function(II, LI, eI) {
          let AI = 0,
            XI = null;
          const aI = () => {
            XI = null;
            const KI = LI();
            "function" === typeof(null === KI || void 0 === KI ? void 0 : KI.push) ? KI.push(eI): ++AI < 120 ? XI = setTimeout(aI, 1e3) : console.warn(`AD: no ${II} to count ads from`)
          };
          return aI(), () => {
            null !== XI && clearTimeout(XI)
          }
        }("googletag.cmd", (() => {
          var LI;
          return null === (LI = II.googletag) || void 0 === LI ? void 0 : LI.cmd
        }), hI("GPT's events: no listeners", (() => {
          var LI, eI, AI, KI;
          const SI = null === (LI = II.googletag) || void 0 === LI || null === (eI = LI.pubads) || void 0 === eI ? void 0 : eI.call(LI);
          null === SI || void 0 === SI || null === (AI = SI.addEventListener) || void 0 === AI || AI.call(SI, "slotRequested", XI), null === SI || void 0 === SI || null === (KI = SI.addEventListener) || void 0 === KI || KI.call(SI, "slotRenderEnded", aI)
        }))),
        SI = setInterval((() => {
          LI.send()
        }), 3e5),
        fI = (0, TI.onFlushingClientAnalyticsEvents)((() => {
          LI.send()
        }));
      return () => {
        AI || (AI = !0, KI(), clearInterval(SI), fI(), LI.send())
      }
    }
    var zI = eI(7507),
      dI = eI(7516),
      CI = eI(2265);
    const wI = "data-preroll-unseen";

    function mI() {
      const II = document.getElementById(zI.i);
      if (null === II) return () => {};
      let LI = !1,
        eI = null;
      const AI = () => {
          if (LI) return;
          ! function(II) {
            const LI = II.ownerDocument.defaultView;
            if (null === LI) return;
            const eI = (II, AI) => {
              const XI = AI * (0, dI.g)(II, LI),
                aI = XI < dI.j;
              aI !== II.hasAttribute(wI) && (aI ? II.setAttribute(wI, "") : II.removeAttribute(wI));
              for (const LI of II.children) eI(LI, XI)
            };
            eI(II, 1)
          }(II);
          const XI = null !== II.firstElementChild && function() {
            if ((0, CI.d)()) return !0;
            const II = (0, CI.c)();
            return null !== II && performance.now() - II.endedAt < 5e3
          }();
          XI && null === eI ? eI = setInterval(AI, 250) : XI || null === eI || (clearInterval(eI), eI = null)
        },
        XI = new MutationObserver(AI);
      return XI.observe(II, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, CI.i)(AI), AI(), () => {
        LI = !0, XI.disconnect(), null !== eI && clearInterval(eI)
      }
    }
    var UI = eI(813),
      sI = eI(131);
    const WI = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      FI = zI.p;
    class lI extends AI.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = WI, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, KI.canonicaliseZonesWhenIdle)(WI), (0, SI.setUpGtag)({
            tcfCmp: !0
          }), mI(), await (0, aI.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void GI(window.__tcfapi);
            let II = 0;
            const LI = window.setInterval((() => {
              II++;
              const eI = window.__tcfapi;
              eI ? (window.clearInterval(LI), GI(eI)) : II >= 150 && window.clearInterval(LI)
            }), 200)
          }(), pI(), "bloxd" === UI.siteUsed && (0, XI.c)() && "1" === sI.currentUrl.getSearchParam("hash") && eI.e(342).then((() => eI(43877))).then((II => {
            let {
              startVenatusHashedEmailId: LI
            } = II;
            LI()
          })).catch((II => {
            console.error("AD: Failed to load the hashed email ID:", II)
          })), new lI
      }
      playRewarded(II, LI) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const eI = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: eI
            })
          })), window.adStartSoPause(II, {
            onFailCb: LI
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), LI()
      }
      playVideoAd(II, LI) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (LI ? ` (alias: ${LI})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: LI
          })
        })), window.adStartSoPause(II)) : (II(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(II) {
        return (0, zI.e)(II)
      }
      isVideoAdLayerShowing() {
        const II = document.getElementById(zI.i);
        return null !== II && II.childElementCount > 0 && "none" !== getComputedStyle(II).display
      }
      clearUnseenVideoAd() {
        const II = document.getElementById(zI.i);
        if (null === II) return;
        const LI = () => {
          null !== II.firstChild && II.replaceChildren(), "none" !== II.style.display && (II.style.display = "none")
        };
        LI(), this.stopKeepingCleared();
        const eI = new MutationObserver(LI);
        eI.observe(II, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const AI = setTimeout((() => {
          this.stopKeepingCleared()
        }), FI);
        this.stopKeepingCleared = () => {
          eI.disconnect(), clearTimeout(AI), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(II) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: LI,
          alias: eI
        } = II;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: LI,
            alias: eI
          })
        })), console.log("AD: Requested aip banner", document.getElementById(II.divId), eI ? `(alias: ${eI})` : "")
      }
      clearBanner(II) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(II.divId)
        })), console.log(`AD: Clearing aip banner ad ${II.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(II, LI) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(II.divId, LI)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(II, LI) {
            LI.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7507: (II, LI, eI) => {
    eI.d(LI, {
      e: () => pI,
      f: () => yI,
      i: () => XI,
      j: () => TI,
      m: () => aI,
      p: () => JI
    });
    var AI = eI(7516);
    const XI = "preroll",
      aI = "data-preroll-waiting",
      KI = 1e4,
      SI = /click the play icon/i,
      fI = 200;
    let GI = 0,
      uI = null;

    function yI() {
      return {
        waiting: GI > 0,
        newest: uI
      }
    }

    function TI() {
      const II = document.getElementById(XI);
      return null === II ? null : HI(II).filter(vI).map((II => ({
        width: II.clientWidth,
        height: II.clientHeight,
        state: II.ended ? "ended" : cI(II) ? "playing" : "paused",
        playedS: II.currentTime
      })))
    }

    function HI(II) {
      const LI = [...II.querySelectorAll("video")];
      for (const eI of II.querySelectorAll("iframe")) {
        let II = null;
        try {
          II = eI.contentDocument
        } catch {}
        null !== II && LI.push(...HI(II))
      }
      return LI
    }

    function vI(II) {
      return II.clientWidth > 1 && II.clientHeight > 1
    }

    function cI(II) {
      return !II.paused && II.currentTime > 0
    }
    const JI = 6e4,
      BI = 1e3,
      hI = 5e3;

    function pI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
      const yI = document.getElementById(XI);
      if (null === yI) return II(!0), () => {};
      const TI = {
        opened: null,
        shown: null
      };
      uI = TI;
      let pI = !1;
      const zI = II => {
        pI || (pI = !0, TI.opened = {
          why: II,
          at: performance.now()
        }, clearTimeout(VI), GI--, 0 === GI && yI.removeAttribute(aI))
      };
      let dI = !1;
      const CI = LI => {
          if (dI) return;
          dI = !0, clearInterval(OI), clearTimeout(EI), DI.disconnect(), UI.clear();
          for (const II of ZI) II.removeEventListener("resize", NI);
          window.removeEventListener("orientationchange", NI), FI.abort();
          const eI = pI;
          zI(LI), "ended" !== LI && (eI && (TI.shown = {
            why: LI,
            at: performance.now()
          }), II(!0))
        },
        wI = new WeakSet,
        mI = new WeakSet,
        UI = new Set,
        sI = II => {
          DI.observe(II, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        WI = new WeakSet,
        FI = new AbortController,
        lI = II => {
          if (dI) return;
          WI.has(II) || (WI.add(II), II.addEventListener("load", (() => {
            lI(II)
          }), {
            signal: FI.signal
          }));
          let LI = null;
          try {
            LI = II.contentDocument
          } catch {}
          if (null !== LI && !UI.has(LI)) {
            UI.add(LI), sI(LI);
            for (const II of LI.querySelectorAll("iframe")) lI(II)
          }
        },
        nI = II => {
          let LI = !1;
          for (const XI of II) {
            var eI;
            "characterData" === XI.type && SI.test(null !== (eI = XI.target.textContent) && void 0 !== eI ? eI : "") && (LI = !0), "attributes" === XI.type && (null === XI.oldValue || XI.target.hasAttribute("autoplay") || wI.add(XI.target));
            for (const II of XI.addedNodes) {
              var AI;
              if (SI.test(null !== (AI = II.textContent) && void 0 !== AI ? AI : "") && (LI = !0), "IFRAME" === II.nodeName) lI(II);
              else if (II.nodeType === Node.ELEMENT_NODE)
                for (const LI of II.querySelectorAll("iframe")) lI(LI)
            }
          }
          LI && CI("clickToPlay")
        },
        DI = new MutationObserver(nI);
      sI(yI);
      for (const AI of yI.querySelectorAll("iframe")) lI(AI);
      GI++, yI.setAttribute(aI, "");
      const OI = setInterval((() => {
        if (nI(DI.takeRecords()), !dI) {
          for (const II of yI.querySelectorAll("iframe")) lI(II);
          if ((0, AI.d)(yI)) CI("frame");
          else
            for (const II of HI(yI))
              if (II.autoplay ? mI.add(II) : mI.has(II) && wI.add(II), vI(II) && (cI(II) || wI.has(II) && !II.autoplay)) return void CI("video")
        }
      }), fI);
      let MI = -1 / 0;
      const NI = () => {
          MI = Date.now()
        },
        ZI = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const AI of ZI) AI.addEventListener("resize", NI);
      window.addEventListener("orientationchange", NI);
      const jI = Date.now(),
        QI = jI + LI + hI,
        iI = () => {
          const LI = MI + BI - Date.now();
          LI > 0 && Date.now() < QI ? VI = setTimeout(iI, Math.min(LI, QI - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-jI)/1e3}s, letting it take clicks`), zI("bound"), II(!1))
        };
      let VI = setTimeout(iI, LI);
      const EI = setTimeout((() => {
        CI("ended")
      }), Math.max(LI, eI));
      return () => {
        CI("ended")
      }
    }
  },
  7516: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => aI,
      j: () => AI
    });
    const AI = .05,
      XI = .25;

    function aI(II, LI) {
      const eI = Number.parseFloat(LI.getComputedStyle(II).opacity);
      return Number.isNaN(eI) ? 1 : eI
    }

    function KI(II, LI, eI) {
      let AI = 1,
        XI = II;
      for (; null !== XI;) AI *= aI(XI, eI), XI = XI === LI ? null : XI.parentElement;
      return AI
    }

    function SI(II) {
      const LI = II.ownerDocument.defaultView;
      if (null === LI) return !1;
      const eI = LI.innerWidth * LI.innerHeight * XI;
      for (const XI of II.querySelectorAll("iframe")) {
        var aI;
        if (!(XI.clientWidth * XI.clientHeight < eI || !1 === (null === (aI = XI.checkVisibility) || void 0 === aI ? void 0 : aI.call(XI, {
            visibilityProperty: !0
          }))) && KI(XI, II, LI) >= AI) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);