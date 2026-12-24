export const id = 107;
export const ids = [107];
export const modules = {
  10810: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      AdinPlaySdkAdaptor: () => ni
    });
    var ei = Ui(1764),
      Ri = Ui(147),
      Wi = Ui(1442),
      mi = Ui(921),
      li = Ui(6083),
      Gi = Ui(6090);

    function Ii(ii) {
      let ui = 0;
      ii("addEventListener", 2, ((ii, Ui) => {
        if (!Ui) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ii.gdprApplies && (0, li.noteNoGdprChoiceComing)();
        const ei = function(ii) {
          const ui = "useractioncomplete" === ii.eventStatus || "tcloaded" === ii.eventStatus && !!ii.tcString;
          return ii.gdprApplies && ui ? Gi.b.every((ui => !0 === ii.purpose.consents[ui])) : null
        }(ii);
        if (null === ei) return;
        const Ri = ++ui;
        if (!ei) return void(0, li.updateAnalyticsConsent)(!1);
        const Wi = window.__tcfapi;
        Wi ? Wi("getNonIABVendorConsents", 2, ((ii, Ui) => {
          var ei;
          Ri === ui && (0, li.updateAnalyticsConsent)(Ui && !0 === (null === (ei = ii.nonIabVendorConsents) || void 0 === ei ? void 0 : ei[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var vi = Ui(910),
      Si = Ui(6383),
      Pi = Ui(1991);

    function Di(ii) {
      const ui = Array.isArray(ii) ? ii.flat(2)[0] : void 0;
      if ("string" !== typeof ui) return "";
      const Ui = ui.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return vi.r.test(Ui) ? Ui : ""
    }

    function Zi(ii) {
      return "number" === typeof ii && Number.isSafeInteger(ii) && ii >= 0 ? ii : 0
    }

    function Xi(ii) {
      var ui, Ui, ei;
      const Ri = "string" === typeof ii ? ii : "",
        Wi = "" === Ri ? null : null !== (ui = null === (Ui = document.getElementById(Ri)) || void 0 === Ui ? void 0 : Ui.closest(`[${Si.g}]`)) && void 0 !== ui ? ui : null,
        mi = null !== (ei = null === Wi || void 0 === Wi ? void 0 : Wi.getAttribute(Si.g)) && void 0 !== ei ? ei : "";
      return {
        placement: vi.v.test(mi) ? mi : "",
        adUnit: ((null === Wi || void 0 === Wi ? void 0 : Wi.id) || Ri).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, vi.kb)
      }
    }
    class Qi {
      constructor() {
        this.counts = new Map
      }
      add(ii) {
        const ui = JSON.stringify(ii),
          Ui = this.counts.get(ui);
        void 0 === Ui ? (this.counts.set(ui, {
          count: ii,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Ui.ads = Math.min(Ui.ads + 1, vi.hb)
      }
      send() {
        for (const {
            count: ii,
            ads: ui
          }
          of this.counts.values())(0, Pi.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...ii,
          count: ui
        });
        this.counts.clear()
      }
    }
    class zi {
      constructor() {
        this.domains = new WeakMap
      }
      requested(ii) {
        const ui = null === ii || void 0 === ii ? void 0 : ii.slot;
        var Ui;
        "object" === typeof ui && null !== ui && this.domains.set(ui, Di(null === (Ui = ui.getTargeting) || void 0 === Ui ? void 0 : Ui.call(ui, "hb_adomain")))
      }
      rendered(ii) {
        var ui;
        if ("object" !== typeof ii || null === ii) return "";
        const Ui = this.domains.get(ii);
        return this.domains.delete(ii), null !== Ui && void 0 !== Ui ? Ui : Di(null === (ui = ii.getTargeting) || void 0 === ui ? void 0 : ui.call(ii, "hb_adomain"))
      }
    }

    function Yi(ii, ui) {
      return Ui => {
        try {
          ui(Ui)
        } catch (ei) {
          console.error(`AD: couldn't count ${ii}`, ei)
        }
      }
    }

    function di() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ui = new Qi,
        Ui = new zi;
      let ei = !1;
      const Ri = Yi("a GPT request", (ii => {
          Ui.requested(ii)
        })),
        Wi = Yi("a GPT render", (ii => {
          ei || function(ii, ui, Ui) {
            var ei, Ri;
            !1 === (null === Ui || void 0 === Ui ? void 0 : Ui.isEmpty) && ii.add({
              ...Xi(null === (ei = Ui.slot) || void 0 === ei || null === (Ri = ei.getSlotElementId) || void 0 === Ri ? void 0 : Ri.call(ei)),
              source: "gpt",
              advertiserDomain: ui.rendered(Ui.slot),
              gptAdvertiserId: Zi(Ui.advertiserId),
              gptOrderId: Zi(Ui.campaignId)
            })
          }(ui, Ui, ii)
        })),
        mi = function(ii, ui, Ui) {
          let ei = 0,
            Ri = null;
          const Wi = () => {
            Ri = null;
            const mi = ui();
            "function" === typeof(null === mi || void 0 === mi ? void 0 : mi.push) ? mi.push(Ui): ++ei < 120 ? Ri = setTimeout(Wi, 1e3) : console.warn(`AD: no ${ii} to count ads from`)
          };
          return Wi(), () => {
            null !== Ri && clearTimeout(Ri)
          }
        }("googletag.cmd", (() => {
          var ui;
          return null === (ui = ii.googletag) || void 0 === ui ? void 0 : ui.cmd
        }), Yi("GPT's events: no listeners", (() => {
          var ui, Ui, ei, mi;
          const li = null === (ui = ii.googletag) || void 0 === ui || null === (Ui = ui.pubads) || void 0 === Ui ? void 0 : Ui.call(ui);
          null === li || void 0 === li || null === (ei = li.addEventListener) || void 0 === ei || ei.call(li, "slotRequested", Ri), null === li || void 0 === li || null === (mi = li.addEventListener) || void 0 === mi || mi.call(li, "slotRenderEnded", Wi)
        }))),
        li = setInterval((() => {
          ui.send()
        }), 3e5),
        Gi = (0, Pi.onFlushingClientAnalyticsEvents)((() => {
          ui.send()
        }));
      return () => {
        ei || (ei = !0, mi(), clearInterval(li), Gi(), ui.send())
      }
    }
    var si = Ui(7880),
      Oi = Ui(7884),
      ti = Ui(2349);
    const Ti = "data-preroll-unseen";

    function qi() {
      const ii = document.getElementById(si.e);
      if (null === ii) return () => {};
      let ui = !1,
        Ui = null;
      const ei = () => {
          if (ui) return;
          ! function(ii) {
            const ui = ii.ownerDocument.defaultView;
            if (null === ui) return;
            const Ui = (ii, ei) => {
              const Ri = ei * (0, Oi.f)(ii, ui),
                Wi = Ri < Oi.j;
              Wi !== ii.hasAttribute(Ti) && (Wi ? ii.setAttribute(Ti, "") : ii.removeAttribute(Ti));
              for (const ui of ii.children) Ui(ui, Ri)
            };
            Ui(ii, 1)
          }(ii);
          const Ri = null !== ii.firstElementChild && function() {
            if ((0, ti.f)()) return !0;
            const ii = (0, ti.d)();
            return null !== ii && performance.now() - ii.endedAt < 5e3
          }();
          Ri && null === Ui ? Ui = setInterval(ei, 250) : Ri || null === Ui || (clearInterval(Ui), Ui = null)
        },
        Ri = new MutationObserver(ei);
      return Ri.observe(ii, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, ti.n)(ei), ei(), () => {
        ui = !0, Ri.disconnect(), null !== Ui && clearInterval(Ui)
      }
    }
    var gi = Ui(829),
      ri = Ui(135);
    const ki = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      ji = si.k;
    class ni extends ei.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ki, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, mi.canonicaliseZonesWhenIdle)(ki), (0, li.setUpGtag)({
            tcfCmp: !0
          }), qi(), await (0, Wi.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Ii(window.__tcfapi);
            let ii = 0;
            const ui = window.setInterval((() => {
              ii++;
              const Ui = window.__tcfapi;
              Ui ? (window.clearInterval(ui), Ii(Ui)) : ii >= 150 && window.clearInterval(ui)
            }), 200)
          }(), di(), "bloxd" === gi.siteUsed && (0, Ri.h)() && "1" === ri.currentUrl.getSearchParam("hash") && Ui.e(343).then((() => Ui(43909))).then((ii => {
            let {
              startVenatusHashedEmailId: ui
            } = ii;
            ui()
          })).catch((ii => {
            console.error("AD: Failed to load the hashed email ID:", ii)
          })), new ni
      }
      playRewarded(ii, ui) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Ui = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Ui
            })
          })), window.adStartSoPause(ii, {
            onFailCb: ui
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ui()
      }
      playVideoAd(ii, ui) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ui ? ` (alias: ${ui})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ui
          })
        })), window.adStartSoPause(ii)) : (ii(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ii) {
        return (0, si.b)(ii)
      }
      isVideoAdLayerShowing() {
        const ii = document.getElementById(si.e);
        return null !== ii && ii.childElementCount > 0 && "none" !== getComputedStyle(ii).display
      }
      clearUnseenVideoAd() {
        const ii = document.getElementById(si.e);
        if (null === ii) return;
        const ui = () => {
          null !== ii.firstChild && ii.replaceChildren(), "none" !== ii.style.display && (ii.style.display = "none")
        };
        ui(), this.stopKeepingCleared();
        const Ui = new MutationObserver(ui);
        Ui.observe(ii, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const ei = setTimeout((() => {
          this.stopKeepingCleared()
        }), ji);
        this.stopKeepingCleared = () => {
          Ui.disconnect(), clearTimeout(ei), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ii) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ui,
          alias: Ui
        } = ii;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ui,
            alias: Ui
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ii.divId), Ui ? `(alias: ${Ui})` : "")
      }
      clearBanner(ii) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ii.divId)
        })), console.log(`AD: Clearing aip banner ad ${ii.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ii, ui) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ii.divId, ui)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ii, ui) {
            ui.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7880: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => di,
      c: () => Si,
      e: () => Ri,
      f: () => Pi,
      j: () => Wi,
      k: () => Qi
    });
    var ei = Ui(7884);
    const Ri = "preroll",
      Wi = "data-preroll-waiting",
      mi = 1e4,
      li = /click the play icon/i,
      Gi = 200;
    let Ii = 0,
      vi = null;

    function Si() {
      return {
        waiting: Ii > 0,
        newest: vi
      }
    }

    function Pi() {
      const ii = document.getElementById(Ri);
      return null === ii ? null : Di(ii).filter(Zi).map((ii => ({
        width: ii.clientWidth,
        height: ii.clientHeight,
        state: ii.ended ? "ended" : Xi(ii) ? "playing" : "paused",
        playedS: ii.currentTime
      })))
    }

    function Di(ii) {
      const ui = [...ii.querySelectorAll("video")];
      for (const Ui of ii.querySelectorAll("iframe")) {
        let ii = null;
        try {
          ii = Ui.contentDocument
        } catch {}
        null !== ii && ui.push(...Di(ii))
      }
      return ui
    }

    function Zi(ii) {
      return ii.clientWidth > 1 && ii.clientHeight > 1
    }

    function Xi(ii) {
      return !ii.paused && ii.currentTime > 0
    }
    const Qi = 6e4,
      zi = 1e3,
      Yi = 5e3;

    function di(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qi;
      const Si = document.getElementById(Ri);
      if (null === Si) return ii(!0), () => {};
      const Pi = {
        opened: null,
        shown: null
      };
      vi = Pi;
      let di = !1;
      const si = ii => {
        di || (di = !0, Pi.opened = {
          why: ii,
          at: performance.now()
        }, clearTimeout(Fi), Ii--, 0 === Ii && Si.removeAttribute(Wi))
      };
      let Oi = !1;
      const ti = ui => {
          if (Oi) return;
          Oi = !0, clearInterval(Ei), clearTimeout(xi), Hi.disconnect(), gi.clear();
          for (const ii of yi) ii.removeEventListener("resize", Ni);
          window.removeEventListener("orientationchange", Ni), ji.abort();
          const Ui = di;
          si(ui), "ended" !== ui && (Ui && (Pi.shown = {
            why: ui,
            at: performance.now()
          }), ii(!0))
        },
        Ti = new WeakSet,
        qi = new WeakSet,
        gi = new Set,
        ri = ii => {
          Hi.observe(ii, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ki = new WeakSet,
        ji = new AbortController,
        ni = ii => {
          if (Oi) return;
          ki.has(ii) || (ki.add(ii), ii.addEventListener("load", (() => {
            ni(ii)
          }), {
            signal: ji.signal
          }));
          let ui = null;
          try {
            ui = ii.contentDocument
          } catch {}
          if (null !== ui && !gi.has(ui)) {
            gi.add(ui), ri(ui);
            for (const ii of ui.querySelectorAll("iframe")) ni(ii)
          }
        },
        Vi = ii => {
          let ui = !1;
          for (const Ri of ii) {
            var Ui;
            "characterData" === Ri.type && li.test(null !== (Ui = Ri.target.textContent) && void 0 !== Ui ? Ui : "") && (ui = !0), "attributes" === Ri.type && (null === Ri.oldValue || Ri.target.hasAttribute("autoplay") || Ti.add(Ri.target));
            for (const ii of Ri.addedNodes) {
              var ei;
              if (li.test(null !== (ei = ii.textContent) && void 0 !== ei ? ei : "") && (ui = !0), "IFRAME" === ii.nodeName) ni(ii);
              else if (ii.nodeType === Node.ELEMENT_NODE)
                for (const ui of ii.querySelectorAll("iframe")) ni(ui)
            }
          }
          ui && ti("clickToPlay")
        },
        Hi = new MutationObserver(Vi);
      ri(Si);
      for (const ei of Si.querySelectorAll("iframe")) ni(ei);
      Ii++, Si.setAttribute(Wi, "");
      const Ei = setInterval((() => {
        if (Vi(Hi.takeRecords()), !Oi) {
          for (const ii of Si.querySelectorAll("iframe")) ni(ii);
          if ((0, ei.c)(Si)) ti("frame");
          else
            for (const ii of Di(Si))
              if (ii.autoplay ? qi.add(ii) : qi.has(ii) && Ti.add(ii), Zi(ii) && (Xi(ii) || Ti.has(ii) && !ii.autoplay)) return void ti("video")
        }
      }), Gi);
      let fi = -1 / 0;
      const Ni = () => {
          fi = Date.now()
        },
        yi = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const ei of yi) ei.addEventListener("resize", Ni);
      window.addEventListener("orientationchange", Ni);
      const Ki = Date.now(),
        ci = Ki + ui + Yi,
        oi = () => {
          const ui = fi + zi - Date.now();
          ui > 0 && Date.now() < ci ? Fi = setTimeout(oi, Math.min(ui, ci - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ki)/1e3}s, letting it take clicks`), si("bound"), ii(!1))
        };
      let Fi = setTimeout(oi, ui);
      const xi = setTimeout((() => {
        ti("ended")
      }), Math.max(ui, Ui));
      return () => {
        ti("ended")
      }
    }
  },
  7884: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Wi,
      j: () => ei
    });
    const ei = .05,
      Ri = .25;

    function Wi(ii, ui) {
      const Ui = Number.parseFloat(ui.getComputedStyle(ii).opacity);
      return Number.isNaN(Ui) ? 1 : Ui
    }

    function mi(ii, ui, Ui) {
      let ei = 1,
        Ri = ii;
      for (; null !== Ri;) ei *= Wi(Ri, Ui), Ri = Ri === ui ? null : Ri.parentElement;
      return ei
    }

    function li(ii) {
      const ui = ii.ownerDocument.defaultView;
      if (null === ui) return !1;
      const Ui = ui.innerWidth * ui.innerHeight * Ri;
      for (const Ri of ii.querySelectorAll("iframe")) {
        var Wi;
        if (!(Ri.clientWidth * Ri.clientHeight < Ui || !1 === (null === (Wi = Ri.checkVisibility) || void 0 === Wi ? void 0 : Wi.call(Ri, {
            visibilityProperty: !0
          }))) && mi(Ri, ii, ui) >= ei) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);