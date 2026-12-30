export const id = 108;
export const ids = [108];
export const modules = {
  11257: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      AdinPlaySdkAdaptor: () => Zm
    });
    var dm = Um(1754),
      xm = Um(124),
      Am = Um(1436),
      Dm = Um(918),
      Bm = Um(6337),
      Pm = Um(6346);

    function Lm(mm) {
      let Hm = 0;
      mm("addEventListener", 2, ((mm, Um) => {
        if (!Um) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === mm.gdprApplies && (0, Bm.noteNoGdprChoiceComing)();
        const dm = function(mm) {
          const Hm = "useractioncomplete" === mm.eventStatus || "tcloaded" === mm.eventStatus && !!mm.tcString;
          return mm.gdprApplies && Hm ? Pm.b.every((Hm => !0 === mm.purpose.consents[Hm])) : null
        }(mm);
        if (null === dm) return;
        const xm = ++Hm;
        if (!dm) return void(0, Bm.updateAnalyticsConsent)(!1);
        const Am = window.__tcfapi;
        Am ? Am("getNonIABVendorConsents", 2, ((mm, Um) => {
          var dm;
          xm === Hm && (0, Bm.updateAnalyticsConsent)(Um && !0 === (null === (dm = mm.nonIabVendorConsents) || void 0 === dm ? void 0 : dm[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Fm = Um(906),
      hm = Um(6657),
      bm = Um(1984);

    function am(mm) {
      const Hm = Array.isArray(mm) ? mm.flat(2)[0] : void 0;
      if ("string" !== typeof Hm) return "";
      const Um = Hm.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Fm.p.test(Um) ? Um : ""
    }

    function km(mm) {
      return "number" === typeof mm && Number.isSafeInteger(mm) && mm >= 0 ? mm : 0
    }

    function Rm(mm) {
      var Hm, Um, dm;
      const xm = "string" === typeof mm ? mm : "",
        Am = "" === xm ? null : null !== (Hm = null === (Um = document.getElementById(xm)) || void 0 === Um ? void 0 : Um.closest(`[${hm.h}]`)) && void 0 !== Hm ? Hm : null,
        Dm = null !== (dm = null === Am || void 0 === Am ? void 0 : Am.getAttribute(hm.h)) && void 0 !== dm ? dm : "";
      return {
        placement: Fm.s.test(Dm) ? Dm : "",
        adUnit: ((null === Am || void 0 === Am ? void 0 : Am.id) || xm).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Fm.pb)
      }
    }
    class lm {
      constructor() {
        this.counts = new Map
      }
      add(mm) {
        const Hm = JSON.stringify(mm),
          Um = this.counts.get(Hm);
        void 0 === Um ? (this.counts.set(Hm, {
          count: mm,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Um.ads = Math.min(Um.ads + 1, Fm.nb)
      }
      send() {
        for (const {
            count: mm,
            ads: Hm
          }
          of this.counts.values())(0, bm.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...mm,
          count: Hm
        });
        this.counts.clear()
      }
    }
    class Im {
      constructor() {
        this.domains = new WeakMap
      }
      requested(mm) {
        const Hm = null === mm || void 0 === mm ? void 0 : mm.slot;
        var Um;
        "object" === typeof Hm && null !== Hm && this.domains.set(Hm, am(null === (Um = Hm.getTargeting) || void 0 === Um ? void 0 : Um.call(Hm, "hb_adomain")))
      }
      rendered(mm) {
        var Hm;
        if ("object" !== typeof mm || null === mm) return "";
        const Um = this.domains.get(mm);
        return this.domains.delete(mm), null !== Um && void 0 !== Um ? Um : am(null === (Hm = mm.getTargeting) || void 0 === Hm ? void 0 : Hm.call(mm, "hb_adomain"))
      }
    }

    function Nm(mm, Hm) {
      return Um => {
        try {
          Hm(Um)
        } catch (dm) {
          console.error(`AD: couldn't count ${mm}`, dm)
        }
      }
    }

    function sm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Hm = new lm,
        Um = new Im;
      let dm = !1;
      const xm = Nm("a GPT request", (mm => {
          Um.requested(mm)
        })),
        Am = Nm("a GPT render", (mm => {
          dm || function(mm, Hm, Um) {
            var dm, xm;
            !1 === (null === Um || void 0 === Um ? void 0 : Um.isEmpty) && mm.add({
              ...Rm(null === (dm = Um.slot) || void 0 === dm || null === (xm = dm.getSlotElementId) || void 0 === xm ? void 0 : xm.call(dm)),
              source: "gpt",
              advertiserDomain: Hm.rendered(Um.slot),
              gptAdvertiserId: km(Um.advertiserId),
              gptOrderId: km(Um.campaignId)
            })
          }(Hm, Um, mm)
        })),
        Dm = function(mm, Hm, Um) {
          let dm = 0,
            xm = null;
          const Am = () => {
            xm = null;
            const Dm = Hm();
            "function" === typeof(null === Dm || void 0 === Dm ? void 0 : Dm.push) ? Dm.push(Um): ++dm < 120 ? xm = setTimeout(Am, 1e3) : console.warn(`AD: no ${mm} to count ads from`)
          };
          return Am(), () => {
            null !== xm && clearTimeout(xm)
          }
        }("googletag.cmd", (() => {
          var Hm;
          return null === (Hm = mm.googletag) || void 0 === Hm ? void 0 : Hm.cmd
        }), Nm("GPT's events: no listeners", (() => {
          var Hm, Um, dm, Dm;
          const Bm = null === (Hm = mm.googletag) || void 0 === Hm || null === (Um = Hm.pubads) || void 0 === Um ? void 0 : Um.call(Hm);
          null === Bm || void 0 === Bm || null === (dm = Bm.addEventListener) || void 0 === dm || dm.call(Bm, "slotRequested", xm), null === Bm || void 0 === Bm || null === (Dm = Bm.addEventListener) || void 0 === Dm || Dm.call(Bm, "slotRenderEnded", Am)
        }))),
        Bm = setInterval((() => {
          Hm.send()
        }), 3e5),
        Pm = (0, bm.onFlushingClientAnalyticsEvents)((() => {
          Hm.send()
        }));
      return () => {
        dm || (dm = !0, Dm(), clearInterval(Bm), Pm(), Hm.send())
      }
    }
    var pm = Um(8300),
      Mm = Um(8305),
      Km = Um(2404);
    const Qm = "data-preroll-unseen";

    function qm() {
      const mm = document.getElementById(pm.e);
      if (null === mm) return () => {};
      let Hm = !1,
        Um = null;
      const dm = () => {
          if (Hm) return;
          ! function(mm) {
            const Hm = mm.ownerDocument.defaultView;
            if (null === Hm) return;
            const Um = (mm, dm) => {
              const xm = dm * (0, Mm.i)(mm, Hm),
                Am = xm < Mm.j;
              Am !== mm.hasAttribute(Qm) && (Am ? mm.setAttribute(Qm, "") : mm.removeAttribute(Qm));
              for (const Hm of mm.children) Um(Hm, xm)
            };
            Um(mm, 1)
          }(mm);
          const xm = null !== mm.firstElementChild && function() {
            if ((0, Km.e)()) return !0;
            const mm = (0, Km.d)();
            return null !== mm && performance.now() - mm.endedAt < 5e3
          }();
          xm && null === Um ? Um = setInterval(dm, 250) : xm || null === Um || (clearInterval(Um), Um = null)
        },
        xm = new MutationObserver(dm);
      return xm.observe(mm, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Km.l)(dm), dm(), () => {
        Hm = !0, xm.disconnect(), null !== Um && clearInterval(Um)
      }
    }
    var cm = Um(843),
      Xm = Um(106);
    const tm = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      jm = pm.k;
    class Zm extends dm.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = tm, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Dm.canonicaliseZonesWhenIdle)(tm), (0, Bm.setUpGtag)({
            tcfCmp: !0
          }), qm(), await (0, Am.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Lm(window.__tcfapi);
            let mm = 0;
            const Hm = window.setInterval((() => {
              mm++;
              const Um = window.__tcfapi;
              Um ? (window.clearInterval(Hm), Lm(Um)) : mm >= 150 && window.clearInterval(Hm)
            }), 200)
          }(), sm(), "bloxd" === cm.siteUsed && (0, xm.f)() && "1" === Xm.currentUrl.getSearchParam("hash") && Um.e(346).then((() => Um(44718))).then((mm => {
            let {
              startVenatusHashedEmailId: Hm
            } = mm;
            Hm()
          })).catch((mm => {
            console.error("AD: Failed to load the hashed email ID:", mm)
          })), new Zm
      }
      playRewarded(mm, Hm) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Um = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Um
            })
          })), window.adStartSoPause(mm, {
            onFailCb: Hm
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Hm()
      }
      playVideoAd(mm, Hm) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Hm ? ` (alias: ${Hm})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Hm
          })
        })), window.adStartSoPause(mm)) : (mm(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(mm) {
        return (0, pm.b)(mm)
      }
      isVideoAdLayerShowing() {
        const mm = document.getElementById(pm.e);
        return null !== mm && mm.childElementCount > 0 && "none" !== getComputedStyle(mm).display
      }
      clearUnseenVideoAd() {
        const mm = document.getElementById(pm.e);
        if (null === mm) return;
        const Hm = () => {
          null !== mm.firstChild && mm.replaceChildren(), "none" !== mm.style.display && (mm.style.display = "none")
        };
        Hm(), this.stopKeepingCleared();
        const Um = new MutationObserver(Hm);
        Um.observe(mm, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const dm = setTimeout((() => {
          this.stopKeepingCleared()
        }), jm);
        this.stopKeepingCleared = () => {
          Um.disconnect(), clearTimeout(dm), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(mm) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Hm,
          alias: Um
        } = mm;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Hm,
            alias: Um
          })
        })), console.log("AD: Requested aip banner", document.getElementById(mm.divId), Um ? `(alias: ${Um})` : "")
      }
      clearBanner(mm) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(mm.divId)
        })), console.log(`AD: Clearing aip banner ad ${mm.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(mm, Hm) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(mm.divId, Hm)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(mm, Hm) {
            Hm.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8300: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => sm,
      d: () => hm,
      e: () => xm,
      g: () => bm,
      j: () => Am,
      k: () => lm
    });
    var dm = Um(8305);
    const xm = "preroll",
      Am = "data-preroll-waiting",
      Dm = 1e4,
      Bm = /click the play icon/i,
      Pm = 200;
    let Lm = 0,
      Fm = null;

    function hm() {
      return {
        waiting: Lm > 0,
        newest: Fm
      }
    }

    function bm() {
      const mm = document.getElementById(xm);
      return null === mm ? null : am(mm).filter(km).map((mm => ({
        width: mm.clientWidth,
        height: mm.clientHeight,
        state: mm.ended ? "ended" : Rm(mm) ? "playing" : "paused",
        playedS: mm.currentTime
      })))
    }

    function am(mm) {
      const Hm = [...mm.querySelectorAll("video")];
      for (const Um of mm.querySelectorAll("iframe")) {
        let mm = null;
        try {
          mm = Um.contentDocument
        } catch {}
        null !== mm && Hm.push(...am(mm))
      }
      return Hm
    }

    function km(mm) {
      return mm.clientWidth > 1 && mm.clientHeight > 1
    }

    function Rm(mm) {
      return !mm.paused && mm.currentTime > 0
    }
    const lm = 6e4,
      Im = 1e3,
      Nm = 5e3;

    function sm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lm;
      const hm = document.getElementById(xm);
      if (null === hm) return mm(!0), () => {};
      const bm = {
        opened: null,
        shown: null
      };
      Fm = bm;
      let sm = !1;
      const pm = mm => {
        sm || (sm = !0, bm.opened = {
          why: mm,
          at: performance.now()
        }, clearTimeout(rm), Lm--, 0 === Lm && hm.removeAttribute(Am))
      };
      let Mm = !1;
      const Km = Hm => {
          if (Mm) return;
          Mm = !0, clearInterval(om), clearTimeout(gm), nm.disconnect(), cm.clear();
          for (const mm of um) mm.removeEventListener("resize", Jm);
          window.removeEventListener("orientationchange", Jm), jm.abort();
          const Um = sm;
          pm(Hm), "ended" !== Hm && (Um && (bm.shown = {
            why: Hm,
            at: performance.now()
          }), mm(!0))
        },
        Qm = new WeakSet,
        qm = new WeakSet,
        cm = new Set,
        Xm = mm => {
          nm.observe(mm, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        tm = new WeakSet,
        jm = new AbortController,
        Zm = mm => {
          if (Mm) return;
          tm.has(mm) || (tm.add(mm), mm.addEventListener("load", (() => {
            Zm(mm)
          }), {
            signal: jm.signal
          }));
          let Hm = null;
          try {
            Hm = mm.contentDocument
          } catch {}
          if (null !== Hm && !cm.has(Hm)) {
            cm.add(Hm), Xm(Hm);
            for (const mm of Hm.querySelectorAll("iframe")) Zm(mm)
          }
        },
        Cm = mm => {
          let Hm = !1;
          for (const xm of mm) {
            var Um;
            "characterData" === xm.type && Bm.test(null !== (Um = xm.target.textContent) && void 0 !== Um ? Um : "") && (Hm = !0), "attributes" === xm.type && (null === xm.oldValue || xm.target.hasAttribute("autoplay") || Qm.add(xm.target));
            for (const mm of xm.addedNodes) {
              var dm;
              if (Bm.test(null !== (dm = mm.textContent) && void 0 !== dm ? dm : "") && (Hm = !0), "IFRAME" === mm.nodeName) Zm(mm);
              else if (mm.nodeType === Node.ELEMENT_NODE)
                for (const Hm of mm.querySelectorAll("iframe")) Zm(Hm)
            }
          }
          Hm && Km("clickToPlay")
        },
        nm = new MutationObserver(Cm);
      Xm(hm);
      for (const dm of hm.querySelectorAll("iframe")) Zm(dm);
      Lm++, hm.setAttribute(Am, "");
      const om = setInterval((() => {
        if (Cm(nm.takeRecords()), !Mm) {
          for (const mm of hm.querySelectorAll("iframe")) Zm(mm);
          if ((0, dm.e)(hm)) Km("frame");
          else
            for (const mm of am(hm))
              if (mm.autoplay ? qm.add(mm) : qm.has(mm) && Qm.add(mm), km(mm) && (Rm(mm) || Qm.has(mm) && !mm.autoplay)) return void Km("video")
        }
      }), Pm);
      let zm = -1 / 0;
      const Jm = () => {
          zm = Date.now()
        },
        um = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const dm of um) dm.addEventListener("resize", Jm);
      window.addEventListener("orientationchange", Jm);
      const Tm = Date.now(),
        em = Tm + Hm + Nm,
        Sm = () => {
          const Hm = zm + Im - Date.now();
          Hm > 0 && Date.now() < em ? rm = setTimeout(Sm, Math.min(Hm, em - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Tm)/1e3}s, letting it take clicks`), pm("bound"), mm(!1))
        };
      let rm = setTimeout(Sm, Hm);
      const gm = setTimeout((() => {
        Km("ended")
      }), Math.max(Hm, Um));
      return () => {
        Km("ended")
      }
    }
  },
  8305: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      j: () => dm
    });
    const dm = .05,
      xm = .25;

    function Am(mm, Hm) {
      const Um = Number.parseFloat(Hm.getComputedStyle(mm).opacity);
      return Number.isNaN(Um) ? 1 : Um
    }

    function Dm(mm, Hm, Um) {
      let dm = 1,
        xm = mm;
      for (; null !== xm;) dm *= Am(xm, Um), xm = xm === Hm ? null : xm.parentElement;
      return dm
    }

    function Bm(mm) {
      const Hm = mm.ownerDocument.defaultView;
      if (null === Hm) return !1;
      const Um = Hm.innerWidth * Hm.innerHeight * xm;
      for (const xm of mm.querySelectorAll("iframe")) {
        var Am;
        if (!(xm.clientWidth * xm.clientHeight < Um || !1 === (null === (Am = xm.checkVisibility) || void 0 === Am ? void 0 : Am.call(xm, {
            visibilityProperty: !0
          }))) && Dm(xm, mm, Hm) >= dm) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);