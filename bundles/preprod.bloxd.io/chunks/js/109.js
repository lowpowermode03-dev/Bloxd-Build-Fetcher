export const id = 109;
export const ids = [109];
export const modules = {
  11253: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      AdinPlaySdkAdaptor: () => sm
    });
    var am = Qm(1741),
      Xm = Qm(118),
      Om = Qm(1438),
      nm = Qm(906),
      gm = Qm(6423),
      Ym = Qm(6432);

    function cm(mm) {
      let xm = 0;
      mm("addEventListener", 2, ((mm, Qm) => {
        if (!Qm) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === mm.gdprApplies && (0, gm.noteNoGdprChoiceComing)();
        const am = function(mm) {
          const xm = "useractioncomplete" === mm.eventStatus || "tcloaded" === mm.eventStatus && !!mm.tcString;
          return mm.gdprApplies && xm ? Ym.c.every((xm => !0 === mm.purpose.consents[xm])) : null
        }(mm);
        if (null === am) return;
        const Xm = ++xm;
        if (!am) return void(0, gm.updateAnalyticsConsent)(!1);
        const Om = window.__tcfapi;
        Om ? Om("getNonIABVendorConsents", 2, ((mm, Qm) => {
          var am;
          Xm === xm && (0, gm.updateAnalyticsConsent)(Qm && !0 === (null === (am = mm.nonIabVendorConsents) || void 0 === am ? void 0 : am[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Km = Qm(896),
      ym = Qm(6716),
      em = Qm(1989);

    function Fm(mm) {
      const xm = Array.isArray(mm) ? mm.flat(2)[0] : void 0;
      if ("string" !== typeof xm) return "";
      const Qm = xm.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Km.m.test(Qm) ? Qm : ""
    }

    function bm(mm) {
      return "number" === typeof mm && Number.isSafeInteger(mm) && mm >= 0 ? mm : 0
    }

    function Vm(mm) {
      var xm, Qm, am;
      const Xm = "string" === typeof mm ? mm : "",
        Om = "" === Xm ? null : null !== (xm = null === (Qm = document.getElementById(Xm)) || void 0 === Qm ? void 0 : Qm.closest(`[${ym.d}]`)) && void 0 !== xm ? xm : null,
        nm = null !== (am = null === Om || void 0 === Om ? void 0 : Om.getAttribute(ym.d)) && void 0 !== am ? am : "";
      return {
        placement: Km.o.test(nm) ? nm : "",
        adUnit: ((null === Om || void 0 === Om ? void 0 : Om.id) || Xm).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Km.wb)
      }
    }
    class Dm {
      constructor() {
        this.counts = new Map
      }
      add(mm) {
        const xm = JSON.stringify(mm),
          Qm = this.counts.get(xm);
        void 0 === Qm ? (this.counts.set(xm, {
          count: mm,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Qm.ads = Math.min(Qm.ads + 1, Km.vb)
      }
      send() {
        for (const {
            count: mm,
            ads: xm
          }
          of this.counts.values())(0, em.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...mm,
          count: xm
        });
        this.counts.clear()
      }
    }
    class um {
      constructor() {
        this.domains = new WeakMap
      }
      requested(mm) {
        const xm = null === mm || void 0 === mm ? void 0 : mm.slot;
        var Qm;
        "object" === typeof xm && null !== xm && this.domains.set(xm, Fm(null === (Qm = xm.getTargeting) || void 0 === Qm ? void 0 : Qm.call(xm, "hb_adomain")))
      }
      rendered(mm) {
        var xm;
        if ("object" !== typeof mm || null === mm) return "";
        const Qm = this.domains.get(mm);
        return this.domains.delete(mm), null !== Qm && void 0 !== Qm ? Qm : Fm(null === (xm = mm.getTargeting) || void 0 === xm ? void 0 : xm.call(mm, "hb_adomain"))
      }
    }

    function Pm(mm, xm) {
      return Qm => {
        try {
          xm(Qm)
        } catch (am) {
          console.error(`AD: couldn't count ${mm}`, am)
        }
      }
    }

    function tm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const xm = new Dm,
        Qm = new um;
      let am = !1;
      const Xm = Pm("a GPT request", (mm => {
          Qm.requested(mm)
        })),
        Om = Pm("a GPT render", (mm => {
          am || function(mm, xm, Qm) {
            var am, Xm;
            !1 === (null === Qm || void 0 === Qm ? void 0 : Qm.isEmpty) && mm.add({
              ...Vm(null === (am = Qm.slot) || void 0 === am || null === (Xm = am.getSlotElementId) || void 0 === Xm ? void 0 : Xm.call(am)),
              source: "gpt",
              advertiserDomain: xm.rendered(Qm.slot),
              gptAdvertiserId: bm(Qm.advertiserId),
              gptOrderId: bm(Qm.campaignId)
            })
          }(xm, Qm, mm)
        })),
        nm = function(mm, xm, Qm) {
          let am = 0,
            Xm = null;
          const Om = () => {
            Xm = null;
            const nm = xm();
            "function" === typeof(null === nm || void 0 === nm ? void 0 : nm.push) ? nm.push(Qm): ++am < 120 ? Xm = setTimeout(Om, 1e3) : console.warn(`AD: no ${mm} to count ads from`)
          };
          return Om(), () => {
            null !== Xm && clearTimeout(Xm)
          }
        }("googletag.cmd", (() => {
          var xm;
          return null === (xm = mm.googletag) || void 0 === xm ? void 0 : xm.cmd
        }), Pm("GPT's events: no listeners", (() => {
          var xm, Qm, am, nm;
          const gm = null === (xm = mm.googletag) || void 0 === xm || null === (Qm = xm.pubads) || void 0 === Qm ? void 0 : Qm.call(xm);
          null === gm || void 0 === gm || null === (am = gm.addEventListener) || void 0 === am || am.call(gm, "slotRequested", Xm), null === gm || void 0 === gm || null === (nm = gm.addEventListener) || void 0 === nm || nm.call(gm, "slotRenderEnded", Om)
        }))),
        gm = setInterval((() => {
          xm.send()
        }), 3e5),
        Ym = (0, em.onFlushingClientAnalyticsEvents)((() => {
          xm.send()
        }));
      return () => {
        am || (am = !0, nm(), clearInterval(gm), Ym(), xm.send())
      }
    }
    var Jm = Qm(8293),
      Am = Qm(8298),
      Zm = Qm(2369);
    const km = "data-preroll-unseen";

    function om() {
      const mm = document.getElementById(Jm.g);
      if (null === mm) return () => {};
      let xm = !1,
        Qm = null;
      const am = () => {
          if (xm) return;
          ! function(mm) {
            const xm = mm.ownerDocument.defaultView;
            if (null === xm) return;
            const Qm = (mm, am) => {
              const Xm = am * (0, Am.d)(mm, xm),
                Om = Xm < Am.h;
              Om !== mm.hasAttribute(km) && (Om ? mm.setAttribute(km, "") : mm.removeAttribute(km));
              for (const xm of mm.children) Qm(xm, Xm)
            };
            Qm(mm, 1)
          }(mm);
          const Xm = null !== mm.firstElementChild && function() {
            if ((0, Zm.g)()) return !0;
            const mm = (0, Zm.d)();
            return null !== mm && performance.now() - mm.endedAt < 5e3
          }();
          Xm && null === Qm ? Qm = setInterval(am, 250) : Xm || null === Qm || (clearInterval(Qm), Qm = null)
        },
        Xm = new MutationObserver(am);
      return Xm.observe(mm, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Zm.o)(am), am(), () => {
        xm = !0, Xm.disconnect(), null !== Qm && clearInterval(Qm)
      }
    }
    var Sm = Qm(822),
      Tm = Qm(102);
    const rm = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      dm = Jm.l;
    class sm extends am.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = rm, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, nm.canonicaliseZonesWhenIdle)(rm), (0, gm.setUpGtag)({
            tcfCmp: !0
          }), om(), await (0, Om.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void cm(window.__tcfapi);
            let mm = 0;
            const xm = window.setInterval((() => {
              mm++;
              const Qm = window.__tcfapi;
              Qm ? (window.clearInterval(xm), cm(Qm)) : mm >= 150 && window.clearInterval(xm)
            }), 200)
          }(), tm(), "bloxd" === Sm.siteUsed && (0, Xm.e)() && "1" === Tm.currentUrl.getSearchParam("hash") && Qm.e(348).then((() => Qm(44370))).then((mm => {
            let {
              startVenatusHashedEmailId: xm
            } = mm;
            xm()
          })).catch((mm => {
            console.error("AD: Failed to load the hashed email ID:", mm)
          })), new sm
      }
      playRewarded(mm, xm) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Qm = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Qm
            })
          })), window.adStartSoPause(mm, {
            onFailCb: xm
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), xm()
      }
      playVideoAd(mm, xm) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (xm ? ` (alias: ${xm})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: xm
          })
        })), window.adStartSoPause(mm)) : (mm(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(mm) {
        return (0, Jm.b)(mm)
      }
      isVideoAdLayerShowing() {
        const mm = document.getElementById(Jm.g);
        return null !== mm && mm.childElementCount > 0 && "none" !== getComputedStyle(mm).display
      }
      clearUnseenVideoAd() {
        const mm = document.getElementById(Jm.g);
        if (null === mm) return;
        const xm = () => {
          null !== mm.firstChild && mm.replaceChildren(), "none" !== mm.style.display && (mm.style.display = "none")
        };
        xm(), this.stopKeepingCleared();
        const Qm = new MutationObserver(xm);
        Qm.observe(mm, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const am = setTimeout((() => {
          this.stopKeepingCleared()
        }), dm);
        this.stopKeepingCleared = () => {
          Qm.disconnect(), clearTimeout(am), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(mm) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: xm,
          alias: Qm
        } = mm;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: xm,
            alias: Qm
          })
        })), console.log("AD: Requested aip banner", document.getElementById(mm.divId), Qm ? `(alias: ${Qm})` : "")
      }
      clearBanner(mm) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(mm.divId)
        })), console.log(`AD: Clearing aip banner ad ${mm.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(mm, xm) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(mm.divId, xm)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(mm, xm) {
            xm.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8293: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => tm,
      e: () => ym,
      g: () => Xm,
      h: () => em,
      k: () => Om,
      l: () => Dm
    });
    var am = Qm(8298);
    const Xm = "preroll",
      Om = "data-preroll-waiting",
      nm = 1e4,
      gm = /click the play icon/i,
      Ym = 200;
    let cm = 0,
      Km = null;

    function ym() {
      return {
        waiting: cm > 0,
        newest: Km
      }
    }

    function em() {
      const mm = document.getElementById(Xm);
      return null === mm ? null : Fm(mm).filter(bm).map((mm => ({
        width: mm.clientWidth,
        height: mm.clientHeight,
        state: mm.ended ? "ended" : Vm(mm) ? "playing" : "paused",
        playedS: mm.currentTime
      })))
    }

    function Fm(mm) {
      const xm = [...mm.querySelectorAll("video")];
      for (const Qm of mm.querySelectorAll("iframe")) {
        let mm = null;
        try {
          mm = Qm.contentDocument
        } catch {}
        null !== mm && xm.push(...Fm(mm))
      }
      return xm
    }

    function bm(mm) {
      return mm.clientWidth > 1 && mm.clientHeight > 1
    }

    function Vm(mm) {
      return !mm.paused && mm.currentTime > 0
    }
    const Dm = 6e4,
      um = 1e3,
      Pm = 5e3;

    function tm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm;
      const ym = document.getElementById(Xm);
      if (null === ym) return mm(!0), () => {};
      const em = {
        opened: null,
        shown: null
      };
      Km = em;
      let tm = !1;
      const Jm = mm => {
        tm || (tm = !0, em.opened = {
          why: mm,
          at: performance.now()
        }, clearTimeout(pm), cm--, 0 === cm && ym.removeAttribute(Om))
      };
      let Am = !1;
      const Zm = xm => {
          if (Am) return;
          Am = !0, clearInterval(hm), clearTimeout(lm), fm.disconnect(), Sm.clear();
          for (const mm of wm) mm.removeEventListener("resize", Nm);
          window.removeEventListener("orientationchange", Nm), dm.abort();
          const Qm = tm;
          Jm(xm), "ended" !== xm && (Qm && (em.shown = {
            why: xm,
            at: performance.now()
          }), mm(!0))
        },
        km = new WeakSet,
        om = new WeakSet,
        Sm = new Set,
        Tm = mm => {
          fm.observe(mm, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        rm = new WeakSet,
        dm = new AbortController,
        sm = mm => {
          if (Am) return;
          rm.has(mm) || (rm.add(mm), mm.addEventListener("load", (() => {
            sm(mm)
          }), {
            signal: dm.signal
          }));
          let xm = null;
          try {
            xm = mm.contentDocument
          } catch {}
          if (null !== xm && !Sm.has(xm)) {
            Sm.add(xm), Tm(xm);
            for (const mm of xm.querySelectorAll("iframe")) sm(mm)
          }
        },
        Gm = mm => {
          let xm = !1;
          for (const Xm of mm) {
            var Qm;
            "characterData" === Xm.type && gm.test(null !== (Qm = Xm.target.textContent) && void 0 !== Qm ? Qm : "") && (xm = !0), "attributes" === Xm.type && (null === Xm.oldValue || Xm.target.hasAttribute("autoplay") || km.add(Xm.target));
            for (const mm of Xm.addedNodes) {
              var am;
              if (gm.test(null !== (am = mm.textContent) && void 0 !== am ? am : "") && (xm = !0), "IFRAME" === mm.nodeName) sm(mm);
              else if (mm.nodeType === Node.ELEMENT_NODE)
                for (const xm of mm.querySelectorAll("iframe")) sm(xm)
            }
          }
          xm && Zm("clickToPlay")
        },
        fm = new MutationObserver(Gm);
      Tm(ym);
      for (const am of ym.querySelectorAll("iframe")) sm(am);
      cm++, ym.setAttribute(Om, "");
      const hm = setInterval((() => {
        if (Gm(fm.takeRecords()), !Am) {
          for (const mm of ym.querySelectorAll("iframe")) sm(mm);
          if ((0, am.b)(ym)) Zm("frame");
          else
            for (const mm of Fm(ym))
              if (mm.autoplay ? om.add(mm) : om.has(mm) && km.add(mm), bm(mm) && (Vm(mm) || km.has(mm) && !mm.autoplay)) return void Zm("video")
        }
      }), Ym);
      let Um = -1 / 0;
      const Nm = () => {
          Um = Date.now()
        },
        wm = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const am of wm) am.addEventListener("resize", Nm);
      window.addEventListener("orientationchange", Nm);
      const Im = Date.now(),
        Em = Im + xm + Pm,
        Bm = () => {
          const xm = Um + um - Date.now();
          xm > 0 && Date.now() < Em ? pm = setTimeout(Bm, Math.min(xm, Em - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Im)/1e3}s, letting it take clicks`), Jm("bound"), mm(!1))
        };
      let pm = setTimeout(Bm, xm);
      const lm = setTimeout((() => {
        Zm("ended")
      }), Math.max(xm, Qm));
      return () => {
        Zm("ended")
      }
    }
  },
  8298: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      d: () => Om,
      h: () => am
    });
    const am = .05,
      Xm = .25;

    function Om(mm, xm) {
      const Qm = Number.parseFloat(xm.getComputedStyle(mm).opacity);
      return Number.isNaN(Qm) ? 1 : Qm
    }

    function nm(mm, xm, Qm) {
      let am = 1,
        Xm = mm;
      for (; null !== Xm;) am *= Om(Xm, Qm), Xm = Xm === xm ? null : Xm.parentElement;
      return am
    }

    function gm(mm) {
      const xm = mm.ownerDocument.defaultView;
      if (null === xm) return !1;
      const Qm = xm.innerWidth * xm.innerHeight * Xm;
      for (const Xm of mm.querySelectorAll("iframe")) {
        var Om;
        if (!(Xm.clientWidth * Xm.clientHeight < Qm || !1 === (null === (Om = Xm.checkVisibility) || void 0 === Om ? void 0 : Om.call(Xm, {
            visibilityProperty: !0
          }))) && nm(Xm, mm, xm) >= am) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);