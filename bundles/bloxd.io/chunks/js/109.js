export const id = 109;
export const ids = [109];
export const modules = {
  11273: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      AdinPlaySdkAdaptor: () => HD
    });
    var cD = aD(1809),
      mD = aD(130),
      kD = aD(1497),
      TD = aD(887),
      vD = aD(6422),
      nD = aD(6431);

    function sD(DD) {
      let ED = 0;
      DD("addEventListener", 2, ((DD, aD) => {
        if (!aD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === DD.gdprApplies && (0, vD.noteNoGdprChoiceComing)();
        const cD = function(DD) {
          const ED = "useractioncomplete" === DD.eventStatus || "tcloaded" === DD.eventStatus && !!DD.tcString;
          return DD.gdprApplies && ED ? nD.e.every((ED => !0 === DD.purpose.consents[ED])) : null
        }(DD);
        if (null === cD) return;
        const mD = ++ED;
        if (!cD) return void(0, vD.updateAnalyticsConsent)(!1);
        const kD = window.__tcfapi;
        kD ? kD("getNonIABVendorConsents", 2, ((DD, aD) => {
          var cD;
          mD === ED && (0, vD.updateAnalyticsConsent)(aD && !0 === (null === (cD = DD.nonIabVendorConsents) || void 0 === cD ? void 0 : cD[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var ID = aD(875),
      uD = aD(6734),
      yD = aD(2057);

    function SD(DD) {
      const ED = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
      if ("string" !== typeof ED) return "";
      const aD = ED.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return ID.s.test(aD) ? aD : ""
    }

    function CD(DD) {
      return "number" === typeof DD && Number.isSafeInteger(DD) && DD >= 0 ? DD : 0
    }

    function FD(DD) {
      var ED, aD, cD;
      const mD = "string" === typeof DD ? DD : "",
        kD = "" === mD ? null : null !== (ED = null === (aD = document.getElementById(mD)) || void 0 === aD ? void 0 : aD.closest(`[${uD.h}]`)) && void 0 !== ED ? ED : null,
        TD = null !== (cD = null === kD || void 0 === kD ? void 0 : kD.getAttribute(uD.h)) && void 0 !== cD ? cD : "";
      return {
        placement: ID.t.test(TD) ? TD : "",
        adUnit: ((null === kD || void 0 === kD ? void 0 : kD.id) || mD).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, ID.Ab)
      }
    }
    class jD {
      constructor() {
        this.counts = new Map
      }
      add(DD) {
        const ED = JSON.stringify(DD),
          aD = this.counts.get(ED);
        void 0 === aD ? (this.counts.set(ED, {
          count: DD,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : aD.ads = Math.min(aD.ads + 1, ID.xb)
      }
      send() {
        for (const {
            count: DD,
            ads: ED
          }
          of this.counts.values())(0, yD.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...DD,
          count: ED
        });
        this.counts.clear()
      }
    }
    class VD {
      constructor() {
        this.domains = new WeakMap
      }
      requested(DD) {
        const ED = null === DD || void 0 === DD ? void 0 : DD.slot;
        var aD;
        "object" === typeof ED && null !== ED && this.domains.set(ED, SD(null === (aD = ED.getTargeting) || void 0 === aD ? void 0 : aD.call(ED, "hb_adomain")))
      }
      rendered(DD) {
        var ED;
        if ("object" !== typeof DD || null === DD) return "";
        const aD = this.domains.get(DD);
        return this.domains.delete(DD), null !== aD && void 0 !== aD ? aD : SD(null === (ED = DD.getTargeting) || void 0 === ED ? void 0 : ED.call(DD, "hb_adomain"))
      }
    }

    function eD(DD, ED) {
      return aD => {
        try {
          ED(aD)
        } catch (cD) {
          console.error(`AD: couldn't count ${DD}`, cD)
        }
      }
    }

    function bD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ED = new jD,
        aD = new VD;
      let cD = !1;
      const mD = eD("a GPT request", (DD => {
          aD.requested(DD)
        })),
        kD = eD("a GPT render", (DD => {
          cD || function(DD, ED, aD) {
            var cD, mD;
            !1 === (null === aD || void 0 === aD ? void 0 : aD.isEmpty) && DD.add({
              ...FD(null === (cD = aD.slot) || void 0 === cD || null === (mD = cD.getSlotElementId) || void 0 === mD ? void 0 : mD.call(cD)),
              source: "gpt",
              advertiserDomain: ED.rendered(aD.slot),
              gptAdvertiserId: CD(aD.advertiserId),
              gptOrderId: CD(aD.campaignId)
            })
          }(ED, aD, DD)
        })),
        TD = function(DD, ED, aD) {
          let cD = 0,
            mD = null;
          const kD = () => {
            mD = null;
            const TD = ED();
            "function" === typeof(null === TD || void 0 === TD ? void 0 : TD.push) ? TD.push(aD): ++cD < 120 ? mD = setTimeout(kD, 1e3) : console.warn(`AD: no ${DD} to count ads from`)
          };
          return kD(), () => {
            null !== mD && clearTimeout(mD)
          }
        }("googletag.cmd", (() => {
          var ED;
          return null === (ED = DD.googletag) || void 0 === ED ? void 0 : ED.cmd
        }), eD("GPT's events: no listeners", (() => {
          var ED, aD, cD, TD;
          const vD = null === (ED = DD.googletag) || void 0 === ED || null === (aD = ED.pubads) || void 0 === aD ? void 0 : aD.call(ED);
          null === vD || void 0 === vD || null === (cD = vD.addEventListener) || void 0 === cD || cD.call(vD, "slotRequested", mD), null === vD || void 0 === vD || null === (TD = vD.addEventListener) || void 0 === TD || TD.call(vD, "slotRenderEnded", kD)
        }))),
        vD = setInterval((() => {
          ED.send()
        }), 3e5),
        nD = (0, yD.onFlushingClientAnalyticsEvents)((() => {
          ED.send()
        }));
      return () => {
        cD || (cD = !0, TD(), clearInterval(vD), nD(), ED.send())
      }
    }
    var WD = aD(8312),
      wD = aD(8321),
      MD = aD(2441);
    const AD = "data-preroll-unseen";

    function PD() {
      const DD = document.getElementById(WD.i);
      if (null === DD) return () => {};
      let ED = !1,
        aD = null;
      const cD = () => {
          if (ED) return;
          ! function(DD) {
            const ED = DD.ownerDocument.defaultView;
            if (null === ED) return;
            const aD = (DD, cD) => {
              const mD = cD * (0, wD.g)(DD, ED),
                kD = mD < wD.i;
              kD !== DD.hasAttribute(AD) && (kD ? DD.setAttribute(AD, "") : DD.removeAttribute(AD));
              for (const ED of DD.children) aD(ED, mD)
            };
            aD(DD, 1)
          }(DD);
          const mD = null !== DD.firstElementChild && function() {
            if ((0, MD.f)()) return !0;
            const DD = (0, MD.e)();
            return null !== DD && performance.now() - DD.endedAt < 5e3
          }();
          mD && null === aD ? aD = setInterval(cD, 250) : mD || null === aD || (clearInterval(aD), aD = null)
        },
        mD = new MutationObserver(cD);
      return mD.observe(DD, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, MD.m)(cD), cD(), () => {
        ED = !0, mD.disconnect(), null !== aD && clearInterval(aD)
      }
    }
    var ND = aD(806),
      GD = aD(117);
    const tD = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      KD = WD.t;
    class HD extends cD.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = tD, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, TD.canonicaliseZonesWhenIdle)(tD), (0, vD.setUpGtag)({
            tcfCmp: !0
          }), PD(), await (0, kD.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void sD(window.__tcfapi);
            let DD = 0;
            const ED = window.setInterval((() => {
              DD++;
              const aD = window.__tcfapi;
              aD ? (window.clearInterval(ED), sD(aD)) : DD >= 150 && window.clearInterval(ED)
            }), 200)
          }(), bD(), "bloxd" === ND.siteUsed && (0, mD.f)() && "1" === GD.currentUrl.getSearchParam("hash") && aD.e(348).then((() => aD(44728))).then((DD => {
            let {
              startVenatusHashedEmailId: ED
            } = DD;
            ED()
          })).catch((DD => {
            console.error("AD: Failed to load the hashed email ID:", DD)
          })), new HD
      }
      playRewarded(DD, ED) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const aD = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: aD
            })
          })), window.adStartSoPause(DD, {
            onFailCb: ED
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ED()
      }
      playVideoAd(DD, ED) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ED ? ` (alias: ${ED})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ED
          })
        })), window.adStartSoPause(DD)) : (DD(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(DD) {
        return (0, WD.c)(DD)
      }
      isVideoAdLayerShowing() {
        const DD = document.getElementById(WD.i);
        return null !== DD && DD.childElementCount > 0 && "none" !== getComputedStyle(DD).display
      }
      clearUnseenVideoAd() {
        const DD = document.getElementById(WD.i);
        if (null === DD) return;
        const ED = () => {
          null !== DD.firstChild && DD.replaceChildren(), "none" !== DD.style.display && (DD.style.display = "none")
        };
        ED(), this.stopKeepingCleared();
        const aD = new MutationObserver(ED);
        aD.observe(DD, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const cD = setTimeout((() => {
          this.stopKeepingCleared()
        }), KD);
        this.stopKeepingCleared = () => {
          aD.disconnect(), clearTimeout(cD), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(DD) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ED,
          alias: aD
        } = DD;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ED,
            alias: aD
          })
        })), console.log("AD: Requested aip banner", document.getElementById(DD.divId), aD ? `(alias: ${aD})` : "")
      }
      clearBanner(DD) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(DD.divId)
        })), console.log(`AD: Clearing aip banner ad ${DD.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(DD, ED) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(DD.divId, ED)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(DD, ED) {
            ED.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8312: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => bD,
      e: () => uD,
      i: () => mD,
      m: () => yD,
      p: () => kD,
      t: () => jD
    });
    var cD = aD(8321);
    const mD = "preroll",
      kD = "data-preroll-waiting",
      TD = 1e4,
      vD = /click the play icon/i,
      nD = 200;
    let sD = 0,
      ID = null;

    function uD() {
      return {
        waiting: sD > 0,
        newest: ID
      }
    }

    function yD() {
      const DD = document.getElementById(mD);
      return null === DD ? null : SD(DD).filter(CD).map((DD => ({
        width: DD.clientWidth,
        height: DD.clientHeight,
        state: DD.ended ? "ended" : FD(DD) ? "playing" : "paused",
        playedS: DD.currentTime
      })))
    }

    function SD(DD) {
      const ED = [...DD.querySelectorAll("video")];
      for (const aD of DD.querySelectorAll("iframe")) {
        let DD = null;
        try {
          DD = aD.contentDocument
        } catch {}
        null !== DD && ED.push(...SD(DD))
      }
      return ED
    }

    function CD(DD) {
      return DD.clientWidth > 1 && DD.clientHeight > 1
    }

    function FD(DD) {
      return !DD.paused && DD.currentTime > 0
    }
    const jD = 6e4,
      VD = 1e3,
      eD = 5e3;

    function bD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD;
      const uD = document.getElementById(mD);
      if (null === uD) return DD(!0), () => {};
      const yD = {
        opened: null,
        shown: null
      };
      ID = yD;
      let bD = !1;
      const WD = DD => {
        bD || (bD = !0, yD.opened = {
          why: DD,
          at: performance.now()
        }, clearTimeout(xD), sD--, 0 === sD && uD.removeAttribute(kD))
      };
      let wD = !1;
      const MD = ED => {
          if (wD) return;
          wD = !0, clearInterval(qD), clearTimeout(iD), rD.disconnect(), ND.clear();
          for (const DD of RD) DD.removeEventListener("resize", JD);
          window.removeEventListener("orientationchange", JD), KD.abort();
          const aD = bD;
          WD(ED), "ended" !== ED && (aD && (yD.shown = {
            why: ED,
            at: performance.now()
          }), DD(!0))
        },
        AD = new WeakSet,
        PD = new WeakSet,
        ND = new Set,
        GD = DD => {
          rD.observe(DD, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        tD = new WeakSet,
        KD = new AbortController,
        HD = DD => {
          if (wD) return;
          tD.has(DD) || (tD.add(DD), DD.addEventListener("load", (() => {
            HD(DD)
          }), {
            signal: KD.signal
          }));
          let ED = null;
          try {
            ED = DD.contentDocument
          } catch {}
          if (null !== ED && !ND.has(ED)) {
            ND.add(ED), GD(ED);
            for (const DD of ED.querySelectorAll("iframe")) HD(DD)
          }
        },
        QD = DD => {
          let ED = !1;
          for (const mD of DD) {
            var aD;
            "characterData" === mD.type && vD.test(null !== (aD = mD.target.textContent) && void 0 !== aD ? aD : "") && (ED = !0), "attributes" === mD.type && (null === mD.oldValue || mD.target.hasAttribute("autoplay") || AD.add(mD.target));
            for (const DD of mD.addedNodes) {
              var cD;
              if (vD.test(null !== (cD = DD.textContent) && void 0 !== cD ? cD : "") && (ED = !0), "IFRAME" === DD.nodeName) HD(DD);
              else if (DD.nodeType === Node.ELEMENT_NODE)
                for (const ED of DD.querySelectorAll("iframe")) HD(ED)
            }
          }
          ED && MD("clickToPlay")
        },
        rD = new MutationObserver(QD);
      GD(uD);
      for (const cD of uD.querySelectorAll("iframe")) HD(cD);
      sD++, uD.setAttribute(kD, "");
      const qD = setInterval((() => {
        if (QD(rD.takeRecords()), !wD) {
          for (const DD of uD.querySelectorAll("iframe")) HD(DD);
          if ((0, cD.c)(uD)) MD("frame");
          else
            for (const DD of SD(uD))
              if (DD.autoplay ? PD.add(DD) : PD.has(DD) && AD.add(DD), CD(DD) && (FD(DD) || AD.has(DD) && !DD.autoplay)) return void MD("video")
        }
      }), nD);
      let BD = -1 / 0;
      const JD = () => {
          BD = Date.now()
        },
        RD = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const cD of RD) cD.addEventListener("resize", JD);
      window.addEventListener("orientationchange", JD);
      const XD = Date.now(),
        oD = XD + ED + eD,
        LD = () => {
          const ED = BD + VD - Date.now();
          ED > 0 && Date.now() < oD ? xD = setTimeout(LD, Math.min(ED, oD - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-XD)/1e3}s, letting it take clicks`), WD("bound"), DD(!1))
        };
      let xD = setTimeout(LD, ED);
      const iD = setTimeout((() => {
        MD("ended")
      }), Math.max(ED, aD));
      return () => {
        MD("ended")
      }
    }
  },
  8321: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => kD,
      i: () => cD
    });
    const cD = .05,
      mD = .25;

    function kD(DD, ED) {
      const aD = Number.parseFloat(ED.getComputedStyle(DD).opacity);
      return Number.isNaN(aD) ? 1 : aD
    }

    function TD(DD, ED, aD) {
      let cD = 1,
        mD = DD;
      for (; null !== mD;) cD *= kD(mD, aD), mD = mD === ED ? null : mD.parentElement;
      return cD
    }

    function vD(DD) {
      const ED = DD.ownerDocument.defaultView;
      if (null === ED) return !1;
      const aD = ED.innerWidth * ED.innerHeight * mD;
      for (const mD of DD.querySelectorAll("iframe")) {
        var kD;
        if (!(mD.clientWidth * mD.clientHeight < aD || !1 === (null === (kD = mD.checkVisibility) || void 0 === kD ? void 0 : kD.call(mD, {
            visibilityProperty: !0
          }))) && TD(mD, DD, ED) >= cD) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);