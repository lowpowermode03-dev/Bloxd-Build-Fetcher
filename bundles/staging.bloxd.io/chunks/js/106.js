export const id = 106;
export const ids = [106];
export const modules = {
  10283: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      AdinPlaySdkAdaptor: () => iE
    });
    var uE = XE(1810),
      OE = XE(157),
      pE = XE(1502),
      lE = XE(946),
      UE = XE(5875),
      DE = XE(5881);

    function qE(EE) {
      let mE = 0;
      EE("addEventListener", 2, ((EE, XE) => {
        if (!XE) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === EE.gdprApplies && (0, UE.noteNoGdprChoiceComing)();
        const uE = function(EE) {
          const mE = "useractioncomplete" === EE.eventStatus || "tcloaded" === EE.eventStatus && !!EE.tcString;
          return EE.gdprApplies && mE ? DE.b.every((mE => !0 === EE.purpose.consents[mE])) : null
        }(EE);
        if (null === uE) return;
        const OE = ++mE;
        if (!uE) return void(0, UE.updateAnalyticsConsent)(!1);
        const pE = window.__tcfapi;
        pE ? pE("getNonIABVendorConsents", 2, ((EE, XE) => {
          var uE;
          OE === mE && (0, UE.updateAnalyticsConsent)(XE && !0 === (null === (uE = EE.nonIabVendorConsents) || void 0 === uE ? void 0 : uE[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var CE = XE(937),
      IE = XE(6096),
      cE = XE(2030);

    function LE(EE) {
      const mE = Array.isArray(EE) ? EE.flat(2)[0] : void 0;
      if ("string" !== typeof mE) return "";
      const XE = mE.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return CE.j.test(XE) ? XE : ""
    }

    function ME(EE) {
      return "number" === typeof EE && Number.isSafeInteger(EE) && EE >= 0 ? EE : 0
    }

    function eE(EE) {
      var mE, XE, uE;
      const OE = "string" === typeof EE ? EE : "",
        pE = "" === OE ? null : null !== (mE = null === (XE = document.getElementById(OE)) || void 0 === XE ? void 0 : XE.closest(`[${IE.b}]`)) && void 0 !== mE ? mE : null,
        lE = null !== (uE = null === pE || void 0 === pE ? void 0 : pE.getAttribute(IE.b)) && void 0 !== uE ? uE : "";
      return {
        placement: CE.m.test(lE) ? lE : "",
        adUnit: ((null === pE || void 0 === pE ? void 0 : pE.id) || OE).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, CE.cb)
      }
    }
    class AE {
      constructor() {
        this.counts = new Map
      }
      add(EE) {
        const mE = JSON.stringify(EE),
          XE = this.counts.get(mE);
        void 0 === XE ? (this.counts.set(mE, {
          count: EE,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : XE.ads = Math.min(XE.ads + 1, CE.bb)
      }
      send() {
        for (const {
            count: EE,
            ads: mE
          }
          of this.counts.values())(0, cE.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...EE,
          count: mE
        });
        this.counts.clear()
      }
    }
    class PE {
      constructor() {
        this.domains = new WeakMap
      }
      requested(EE) {
        const mE = null === EE || void 0 === EE ? void 0 : EE.slot;
        var XE;
        "object" === typeof mE && null !== mE && this.domains.set(mE, LE(null === (XE = mE.getTargeting) || void 0 === XE ? void 0 : XE.call(mE, "hb_adomain")))
      }
      rendered(EE) {
        var mE;
        if ("object" !== typeof EE || null === EE) return "";
        const XE = this.domains.get(EE);
        return this.domains.delete(EE), null !== XE && void 0 !== XE ? XE : LE(null === (mE = EE.getTargeting) || void 0 === mE ? void 0 : mE.call(EE, "hb_adomain"))
      }
    }

    function oE(EE, mE) {
      return XE => {
        try {
          mE(XE)
        } catch (uE) {
          console.error(`AD: couldn't count ${EE}`, uE)
        }
      }
    }

    function JE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mE = new AE,
        XE = new PE;
      let uE = !1;
      const OE = oE("a GPT request", (EE => {
          XE.requested(EE)
        })),
        pE = oE("a GPT render", (EE => {
          uE || function(EE, mE, XE) {
            var uE, OE;
            !1 === (null === XE || void 0 === XE ? void 0 : XE.isEmpty) && EE.add({
              ...eE(null === (uE = XE.slot) || void 0 === uE || null === (OE = uE.getSlotElementId) || void 0 === OE ? void 0 : OE.call(uE)),
              source: "gpt",
              advertiserDomain: mE.rendered(XE.slot),
              gptAdvertiserId: ME(XE.advertiserId),
              gptOrderId: ME(XE.campaignId)
            })
          }(mE, XE, EE)
        })),
        lE = function(EE, mE, XE) {
          let uE = 0,
            OE = null;
          const pE = () => {
            OE = null;
            const lE = mE();
            "function" === typeof(null === lE || void 0 === lE ? void 0 : lE.push) ? lE.push(XE): ++uE < 120 ? OE = setTimeout(pE, 1e3) : console.warn(`AD: no ${EE} to count ads from`)
          };
          return pE(), () => {
            null !== OE && clearTimeout(OE)
          }
        }("googletag.cmd", (() => {
          var mE;
          return null === (mE = EE.googletag) || void 0 === mE ? void 0 : mE.cmd
        }), oE("GPT's events: no listeners", (() => {
          var mE, XE, uE, lE;
          const UE = null === (mE = EE.googletag) || void 0 === mE || null === (XE = mE.pubads) || void 0 === XE ? void 0 : XE.call(mE);
          null === UE || void 0 === UE || null === (uE = UE.addEventListener) || void 0 === uE || uE.call(UE, "slotRequested", OE), null === UE || void 0 === UE || null === (lE = UE.addEventListener) || void 0 === lE || lE.call(UE, "slotRenderEnded", pE)
        }))),
        UE = setInterval((() => {
          mE.send()
        }), 3e5),
        DE = (0, cE.onFlushingClientAnalyticsEvents)((() => {
          mE.send()
        }));
      return () => {
        uE || (uE = !0, lE(), clearInterval(UE), DE(), mE.send())
      }
    }
    var TE = XE(7658),
      yE = XE(7666),
      bE = XE(2361);
    const HE = "data-preroll-unseen";

    function hE() {
      const EE = document.getElementById(TE.j);
      if (null === EE) return () => {};
      let mE = !1,
        XE = null;
      const uE = () => {
          if (mE) return;
          ! function(EE) {
            const mE = EE.ownerDocument.defaultView;
            if (null === mE) return;
            const XE = (EE, uE) => {
              const OE = uE * (0, yE.e)(EE, mE),
                pE = OE < yE.f;
              pE !== EE.hasAttribute(HE) && (pE ? EE.setAttribute(HE, "") : EE.removeAttribute(HE));
              for (const mE of EE.children) XE(mE, OE)
            };
            XE(EE, 1)
          }(EE);
          const OE = null !== EE.firstElementChild && function() {
            if ((0, bE.d)()) return !0;
            const EE = (0, bE.c)();
            return null !== EE && performance.now() - EE.endedAt < 5e3
          }();
          OE && null === XE ? XE = setInterval(uE, 250) : OE || null === XE || (clearInterval(XE), XE = null)
        },
        OE = new MutationObserver(uE);
      return OE.observe(EE, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, bE.l)(uE), uE(), () => {
        mE = !0, OE.disconnect(), null !== XE && clearInterval(XE)
      }
    }
    var jE = XE(848),
      zE = XE(140);
    const QE = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      SE = TE.o;
    class iE extends uE.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = QE, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, lE.canonicaliseZonesWhenIdle)(QE), (0, UE.setUpGtag)({
            tcfCmp: !0
          }), hE(), await (0, pE.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void qE(window.__tcfapi);
            let EE = 0;
            const mE = window.setInterval((() => {
              EE++;
              const XE = window.__tcfapi;
              XE ? (window.clearInterval(mE), qE(XE)) : EE >= 150 && window.clearInterval(mE)
            }), 200)
          }(), JE(), "bloxd" === jE.siteUsed && (0, OE.d)() && "1" === zE.currentUrl.getSearchParam("hash") && XE.e(336).then((() => XE(43511))).then((EE => {
            let {
              startVenatusHashedEmailId: mE
            } = EE;
            mE()
          })).catch((EE => {
            console.error("AD: Failed to load the hashed email ID:", EE)
          })), new iE
      }
      playRewarded(EE, mE) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const XE = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: XE
            })
          })), window.adStartSoPause(EE, {
            onFailCb: mE
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), mE()
      }
      playVideoAd(EE, mE) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (mE ? ` (alias: ${mE})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: mE
          })
        })), window.adStartSoPause(EE)) : (EE(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(EE) {
        return (0, TE.e)(EE)
      }
      isVideoAdLayerShowing() {
        const EE = document.getElementById(TE.j);
        return null !== EE && EE.childElementCount > 0 && "none" !== getComputedStyle(EE).display
      }
      clearUnseenVideoAd() {
        const EE = document.getElementById(TE.j);
        if (null === EE) return;
        const mE = () => {
          null !== EE.firstChild && EE.replaceChildren(), "none" !== EE.style.display && (EE.style.display = "none")
        };
        mE(), this.stopKeepingCleared();
        const XE = new MutationObserver(mE);
        XE.observe(EE, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const uE = setTimeout((() => {
          this.stopKeepingCleared()
        }), SE);
        this.stopKeepingCleared = () => {
          XE.disconnect(), clearTimeout(uE), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(EE) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: mE,
          alias: XE
        } = EE;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: mE,
            alias: XE
          })
        })), console.log("AD: Requested aip banner", document.getElementById(EE.divId), XE ? `(alias: ${XE})` : "")
      }
      clearBanner(EE) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(EE.divId)
        })), console.log(`AD: Clearing aip banner ad ${EE.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(EE, mE) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(EE.divId, mE)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(EE, mE) {
            mE.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7658: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE,
      i: () => IE,
      j: () => OE,
      l: () => cE,
      n: () => pE,
      o: () => AE
    });
    var uE = XE(7666);
    const OE = "preroll",
      pE = "data-preroll-waiting",
      lE = 1e4,
      UE = /click the play icon/i,
      DE = 200;
    let qE = 0,
      CE = null;

    function IE() {
      return {
        waiting: qE > 0,
        newest: CE
      }
    }

    function cE() {
      const EE = document.getElementById(OE);
      return null === EE ? null : LE(EE).filter(ME).map((EE => ({
        width: EE.clientWidth,
        height: EE.clientHeight,
        state: EE.ended ? "ended" : eE(EE) ? "playing" : "paused",
        playedS: EE.currentTime
      })))
    }

    function LE(EE) {
      const mE = [...EE.querySelectorAll("video")];
      for (const XE of EE.querySelectorAll("iframe")) {
        let EE = null;
        try {
          EE = XE.contentDocument
        } catch {}
        null !== EE && mE.push(...LE(EE))
      }
      return mE
    }

    function ME(EE) {
      return EE.clientWidth > 1 && EE.clientHeight > 1
    }

    function eE(EE) {
      return !EE.paused && EE.currentTime > 0
    }
    const AE = 6e4,
      PE = 1e3,
      oE = 5e3;

    function JE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AE;
      const IE = document.getElementById(OE);
      if (null === IE) return EE(!0), () => {};
      const cE = {
        opened: null,
        shown: null
      };
      CE = cE;
      let JE = !1;
      const TE = EE => {
        JE || (JE = !0, cE.opened = {
          why: EE,
          at: performance.now()
        }, clearTimeout(FE), qE--, 0 === qE && IE.removeAttribute(pE))
      };
      let yE = !1;
      const bE = mE => {
          if (yE) return;
          yE = !0, clearInterval(BE), clearTimeout(wE), RE.disconnect(), jE.clear();
          for (const EE of gE) EE.removeEventListener("resize", KE);
          window.removeEventListener("orientationchange", KE), SE.abort();
          const XE = JE;
          TE(mE), "ended" !== mE && (XE && (cE.shown = {
            why: mE,
            at: performance.now()
          }), EE(!0))
        },
        HE = new WeakSet,
        hE = new WeakSet,
        jE = new Set,
        zE = EE => {
          RE.observe(EE, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        QE = new WeakSet,
        SE = new AbortController,
        iE = EE => {
          if (yE) return;
          QE.has(EE) || (QE.add(EE), EE.addEventListener("load", (() => {
            iE(EE)
          }), {
            signal: SE.signal
          }));
          let mE = null;
          try {
            mE = EE.contentDocument
          } catch {}
          if (null !== mE && !jE.has(mE)) {
            jE.add(mE), zE(mE);
            for (const EE of mE.querySelectorAll("iframe")) iE(EE)
          }
        },
        sE = EE => {
          let mE = !1;
          for (const OE of EE) {
            var XE;
            "characterData" === OE.type && UE.test(null !== (XE = OE.target.textContent) && void 0 !== XE ? XE : "") && (mE = !0), "attributes" === OE.type && (null === OE.oldValue || OE.target.hasAttribute("autoplay") || HE.add(OE.target));
            for (const EE of OE.addedNodes) {
              var uE;
              if (UE.test(null !== (uE = EE.textContent) && void 0 !== uE ? uE : "") && (mE = !0), "IFRAME" === EE.nodeName) iE(EE);
              else if (EE.nodeType === Node.ELEMENT_NODE)
                for (const mE of EE.querySelectorAll("iframe")) iE(mE)
            }
          }
          mE && bE("clickToPlay")
        },
        RE = new MutationObserver(sE);
      zE(IE);
      for (const uE of IE.querySelectorAll("iframe")) iE(uE);
      qE++, IE.setAttribute(pE, "");
      const BE = setInterval((() => {
        if (sE(RE.takeRecords()), !yE) {
          for (const EE of IE.querySelectorAll("iframe")) iE(EE);
          if ((0, uE.c)(IE)) bE("frame");
          else
            for (const EE of LE(IE))
              if (EE.autoplay ? hE.add(EE) : hE.has(EE) && HE.add(EE), ME(EE) && (eE(EE) || HE.has(EE) && !EE.autoplay)) return void bE("video")
        }
      }), DE);
      let fE = -1 / 0;
      const KE = () => {
          fE = Date.now()
        },
        gE = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const uE of gE) uE.addEventListener("resize", KE);
      window.addEventListener("orientationchange", KE);
      const WE = Date.now(),
        xE = WE + mE + oE,
        NE = () => {
          const mE = fE + PE - Date.now();
          mE > 0 && Date.now() < xE ? FE = setTimeout(NE, Math.min(mE, xE - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-WE)/1e3}s, letting it take clicks`), TE("bound"), EE(!1))
        };
      let FE = setTimeout(NE, mE);
      const wE = setTimeout((() => {
        bE("ended")
      }), Math.max(mE, XE));
      return () => {
        bE("ended")
      }
    }
  },
  7666: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      e: () => pE,
      f: () => uE
    });
    const uE = .05,
      OE = .25;

    function pE(EE, mE) {
      const XE = Number.parseFloat(mE.getComputedStyle(EE).opacity);
      return Number.isNaN(XE) ? 1 : XE
    }

    function lE(EE, mE, XE) {
      let uE = 1,
        OE = EE;
      for (; null !== OE;) uE *= pE(OE, XE), OE = OE === mE ? null : OE.parentElement;
      return uE
    }

    function UE(EE) {
      const mE = EE.ownerDocument.defaultView;
      if (null === mE) return !1;
      const XE = mE.innerWidth * mE.innerHeight * OE;
      for (const OE of EE.querySelectorAll("iframe")) {
        var pE;
        if (!(OE.clientWidth * OE.clientHeight < XE || !1 === (null === (pE = OE.checkVisibility) || void 0 === pE ? void 0 : pE.call(OE, {
            visibilityProperty: !0
          }))) && lE(OE, EE, mE) >= uE) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);