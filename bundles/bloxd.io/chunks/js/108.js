export const id = 108;
export const ids = [108];
export const modules = {
  11143: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      AdinPlaySdkAdaptor: () => Uw
    });
    var sw = xw(1842),
      Kw = xw(131),
      ow = xw(1529),
      vw = xw(958),
      Ow = xw(6337),
      Ww = xw(6344);

    function Sw(ww) {
      let dw = 0;
      ww("addEventListener", 2, ((ww, xw) => {
        if (!xw) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ww.gdprApplies && (0, Ow.noteNoGdprChoiceComing)();
        const sw = function(ww) {
          const dw = "useractioncomplete" === ww.eventStatus || "tcloaded" === ww.eventStatus && !!ww.tcString;
          return ww.gdprApplies && dw ? Ww.c.every((dw => !0 === ww.purpose.consents[dw])) : null
        }(ww);
        if (null === sw) return;
        const Kw = ++dw;
        if (!sw) return void(0, Ow.updateAnalyticsConsent)(!1);
        const ow = window.__tcfapi;
        ow ? ow("getNonIABVendorConsents", 2, ((ww, xw) => {
          var sw;
          Kw === dw && (0, Ow.updateAnalyticsConsent)(xw && !0 === (null === (sw = ww.nonIabVendorConsents) || void 0 === sw ? void 0 : sw[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Cw = xw(946),
      Hw = xw(6601),
      bw = xw(2091);

    function mw(ww) {
      const dw = Array.isArray(ww) ? ww.flat(2)[0] : void 0;
      if ("string" !== typeof dw) return "";
      const xw = dw.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Cw.l.test(xw) ? xw : ""
    }

    function Dw(ww) {
      return "number" === typeof ww && Number.isSafeInteger(ww) && ww >= 0 ? ww : 0
    }

    function Yw(ww) {
      var dw, xw, sw;
      const Kw = "string" === typeof ww ? ww : "",
        ow = "" === Kw ? null : null !== (dw = null === (xw = document.getElementById(Kw)) || void 0 === xw ? void 0 : xw.closest(`[${Hw.h}]`)) && void 0 !== dw ? dw : null,
        vw = null !== (sw = null === ow || void 0 === ow ? void 0 : ow.getAttribute(Hw.h)) && void 0 !== sw ? sw : "";
      return {
        placement: Cw.o.test(vw) ? vw : "",
        adUnit: ((null === ow || void 0 === ow ? void 0 : ow.id) || Kw).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Cw.Bb)
      }
    }
    class tw {
      constructor() {
        this.counts = new Map
      }
      add(ww) {
        const dw = JSON.stringify(ww),
          xw = this.counts.get(dw);
        void 0 === xw ? (this.counts.set(dw, {
          count: ww,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : xw.ads = Math.min(xw.ads + 1, Cw.yb)
      }
      send() {
        for (const {
            count: ww,
            ads: dw
          }
          of this.counts.values())(0, bw.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...ww,
          count: dw
        });
        this.counts.clear()
      }
    }
    class Mw {
      constructor() {
        this.domains = new WeakMap
      }
      requested(ww) {
        const dw = null === ww || void 0 === ww ? void 0 : ww.slot;
        var xw;
        "object" === typeof dw && null !== dw && this.domains.set(dw, mw(null === (xw = dw.getTargeting) || void 0 === xw ? void 0 : xw.call(dw, "hb_adomain")))
      }
      rendered(ww) {
        var dw;
        if ("object" !== typeof ww || null === ww) return "";
        const xw = this.domains.get(ww);
        return this.domains.delete(ww), null !== xw && void 0 !== xw ? xw : mw(null === (dw = ww.getTargeting) || void 0 === dw ? void 0 : dw.call(ww, "hb_adomain"))
      }
    }

    function nw(ww, dw) {
      return xw => {
        try {
          dw(xw)
        } catch (sw) {
          console.error(`AD: couldn't count ${ww}`, sw)
        }
      }
    }

    function Vw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const dw = new tw,
        xw = new Mw;
      let sw = !1;
      const Kw = nw("a GPT request", (ww => {
          xw.requested(ww)
        })),
        ow = nw("a GPT render", (ww => {
          sw || function(ww, dw, xw) {
            var sw, Kw;
            !1 === (null === xw || void 0 === xw ? void 0 : xw.isEmpty) && ww.add({
              ...Yw(null === (sw = xw.slot) || void 0 === sw || null === (Kw = sw.getSlotElementId) || void 0 === Kw ? void 0 : Kw.call(sw)),
              source: "gpt",
              advertiserDomain: dw.rendered(xw.slot),
              gptAdvertiserId: Dw(xw.advertiserId),
              gptOrderId: Dw(xw.campaignId)
            })
          }(dw, xw, ww)
        })),
        vw = function(ww, dw, xw) {
          let sw = 0,
            Kw = null;
          const ow = () => {
            Kw = null;
            const vw = dw();
            "function" === typeof(null === vw || void 0 === vw ? void 0 : vw.push) ? vw.push(xw): ++sw < 120 ? Kw = setTimeout(ow, 1e3) : console.warn(`AD: no ${ww} to count ads from`)
          };
          return ow(), () => {
            null !== Kw && clearTimeout(Kw)
          }
        }("googletag.cmd", (() => {
          var dw;
          return null === (dw = ww.googletag) || void 0 === dw ? void 0 : dw.cmd
        }), nw("GPT's events: no listeners", (() => {
          var dw, xw, sw, vw;
          const Ow = null === (dw = ww.googletag) || void 0 === dw || null === (xw = dw.pubads) || void 0 === xw ? void 0 : xw.call(dw);
          null === Ow || void 0 === Ow || null === (sw = Ow.addEventListener) || void 0 === sw || sw.call(Ow, "slotRequested", Kw), null === Ow || void 0 === Ow || null === (vw = Ow.addEventListener) || void 0 === vw || vw.call(Ow, "slotRenderEnded", ow)
        }))),
        Ow = setInterval((() => {
          dw.send()
        }), 3e5),
        Ww = (0, bw.onFlushingClientAnalyticsEvents)((() => {
          dw.send()
        }));
      return () => {
        sw || (sw = !0, vw(), clearInterval(Ow), Ww(), dw.send())
      }
    }
    var Iw = xw(8269),
      Nw = xw(8275),
      Pw = xw(2543);
    const yw = "data-preroll-unseen";

    function Ew() {
      const ww = document.getElementById(Iw.h);
      if (null === ww) return () => {};
      let dw = !1,
        xw = null;
      const sw = () => {
          if (dw) return;
          ! function(ww) {
            const dw = ww.ownerDocument.defaultView;
            if (null === dw) return;
            const xw = (ww, sw) => {
              const Kw = sw * (0, Nw.d)(ww, dw),
                ow = Kw < Nw.h;
              ow !== ww.hasAttribute(yw) && (ow ? ww.setAttribute(yw, "") : ww.removeAttribute(yw));
              for (const dw of ww.children) xw(dw, Kw)
            };
            xw(ww, 1)
          }(ww);
          const Kw = null !== ww.firstElementChild && function() {
            if ((0, Pw.f)()) return !0;
            const ww = (0, Pw.e)();
            return null !== ww && performance.now() - ww.endedAt < 5e3
          }();
          Kw && null === xw ? xw = setInterval(sw, 250) : Kw || null === xw || (clearInterval(xw), xw = null)
        },
        Kw = new MutationObserver(sw);
      return Kw.observe(ww, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Pw.m)(sw), sw(), () => {
        dw = !0, Kw.disconnect(), null !== xw && clearInterval(xw)
      }
    }
    var fw = xw(879),
      Jw = xw(113);
    const pw = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      Tw = Iw.n;
    class Uw extends sw.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = pw, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, vw.canonicaliseZonesWhenIdle)(pw), (0, Ow.setUpGtag)({
            tcfCmp: !0
          }), Ew(), await (0, ow.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Sw(window.__tcfapi);
            let ww = 0;
            const dw = window.setInterval((() => {
              ww++;
              const xw = window.__tcfapi;
              xw ? (window.clearInterval(dw), Sw(xw)) : ww >= 150 && window.clearInterval(dw)
            }), 200)
          }(), Vw(), "bloxd" === fw.siteUsed && (0, Kw.g)() && "1" === Jw.currentUrl.getSearchParam("hash") && xw.e(346).then((() => xw(44421))).then((ww => {
            let {
              startVenatusHashedEmailId: dw
            } = ww;
            dw()
          })).catch((ww => {
            console.error("AD: Failed to load the hashed email ID:", ww)
          })), new Uw
      }
      playRewarded(ww, dw) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const xw = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: xw
            })
          })), window.adStartSoPause(ww, {
            onFailCb: dw
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), dw()
      }
      playVideoAd(ww, dw) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (dw ? ` (alias: ${dw})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: dw
          })
        })), window.adStartSoPause(ww)) : (ww(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ww) {
        return (0, Iw.c)(ww)
      }
      isVideoAdLayerShowing() {
        const ww = document.getElementById(Iw.h);
        return null !== ww && ww.childElementCount > 0 && "none" !== getComputedStyle(ww).display
      }
      clearUnseenVideoAd() {
        const ww = document.getElementById(Iw.h);
        if (null === ww) return;
        const dw = () => {
          null !== ww.firstChild && ww.replaceChildren(), "none" !== ww.style.display && (ww.style.display = "none")
        };
        dw(), this.stopKeepingCleared();
        const xw = new MutationObserver(dw);
        xw.observe(ww, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const sw = setTimeout((() => {
          this.stopKeepingCleared()
        }), Tw);
        this.stopKeepingCleared = () => {
          xw.disconnect(), clearTimeout(sw), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ww) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: dw,
          alias: xw
        } = ww;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: dw,
            alias: xw
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ww.divId), xw ? `(alias: ${xw})` : "")
      }
      clearBanner(ww) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ww.divId)
        })), console.log(`AD: Clearing aip banner ad ${ww.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ww, dw) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ww.divId, dw)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ww, dw) {
            dw.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8269: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Vw,
      d: () => Hw,
      h: () => Kw,
      i: () => bw,
      k: () => ow,
      n: () => tw
    });
    var sw = xw(8275);
    const Kw = "preroll",
      ow = "data-preroll-waiting",
      vw = 1e4,
      Ow = /click the play icon/i,
      Ww = 200;
    let Sw = 0,
      Cw = null;

    function Hw() {
      return {
        waiting: Sw > 0,
        newest: Cw
      }
    }

    function bw() {
      const ww = document.getElementById(Kw);
      return null === ww ? null : mw(ww).filter(Dw).map((ww => ({
        width: ww.clientWidth,
        height: ww.clientHeight,
        state: ww.ended ? "ended" : Yw(ww) ? "playing" : "paused",
        playedS: ww.currentTime
      })))
    }

    function mw(ww) {
      const dw = [...ww.querySelectorAll("video")];
      for (const xw of ww.querySelectorAll("iframe")) {
        let ww = null;
        try {
          ww = xw.contentDocument
        } catch {}
        null !== ww && dw.push(...mw(ww))
      }
      return dw
    }

    function Dw(ww) {
      return ww.clientWidth > 1 && ww.clientHeight > 1
    }

    function Yw(ww) {
      return !ww.paused && ww.currentTime > 0
    }
    const tw = 6e4,
      Mw = 1e3,
      nw = 5e3;

    function Vw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tw;
      const Hw = document.getElementById(Kw);
      if (null === Hw) return ww(!0), () => {};
      const bw = {
        opened: null,
        shown: null
      };
      Cw = bw;
      let Vw = !1;
      const Iw = ww => {
        Vw || (Vw = !0, bw.opened = {
          why: ww,
          at: performance.now()
        }, clearTimeout(kw), Sw--, 0 === Sw && Hw.removeAttribute(ow))
      };
      let Nw = !1;
      const Pw = dw => {
          if (Nw) return;
          Nw = !0, clearInterval(Aw), clearTimeout(Qw), aw.disconnect(), fw.clear();
          for (const ww of qw) ww.removeEventListener("resize", hw);
          window.removeEventListener("orientationchange", hw), Tw.abort();
          const xw = Vw;
          Iw(dw), "ended" !== dw && (xw && (bw.shown = {
            why: dw,
            at: performance.now()
          }), ww(!0))
        },
        yw = new WeakSet,
        Ew = new WeakSet,
        fw = new Set,
        Jw = ww => {
          aw.observe(ww, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pw = new WeakSet,
        Tw = new AbortController,
        Uw = ww => {
          if (Nw) return;
          pw.has(ww) || (pw.add(ww), ww.addEventListener("load", (() => {
            Uw(ww)
          }), {
            signal: Tw.signal
          }));
          let dw = null;
          try {
            dw = ww.contentDocument
          } catch {}
          if (null !== dw && !fw.has(dw)) {
            fw.add(dw), Jw(dw);
            for (const ww of dw.querySelectorAll("iframe")) Uw(ww)
          }
        },
        iw = ww => {
          let dw = !1;
          for (const Kw of ww) {
            var xw;
            "characterData" === Kw.type && Ow.test(null !== (xw = Kw.target.textContent) && void 0 !== xw ? xw : "") && (dw = !0), "attributes" === Kw.type && (null === Kw.oldValue || Kw.target.hasAttribute("autoplay") || yw.add(Kw.target));
            for (const ww of Kw.addedNodes) {
              var sw;
              if (Ow.test(null !== (sw = ww.textContent) && void 0 !== sw ? sw : "") && (dw = !0), "IFRAME" === ww.nodeName) Uw(ww);
              else if (ww.nodeType === Node.ELEMENT_NODE)
                for (const dw of ww.querySelectorAll("iframe")) Uw(dw)
            }
          }
          dw && Pw("clickToPlay")
        },
        aw = new MutationObserver(iw);
      Jw(Hw);
      for (const sw of Hw.querySelectorAll("iframe")) Uw(sw);
      Sw++, Hw.setAttribute(ow, "");
      const Aw = setInterval((() => {
        if (iw(aw.takeRecords()), !Nw) {
          for (const ww of Hw.querySelectorAll("iframe")) Uw(ww);
          if ((0, sw.c)(Hw)) Pw("frame");
          else
            for (const ww of mw(Hw))
              if (ww.autoplay ? Ew.add(ww) : Ew.has(ww) && yw.add(ww), Dw(ww) && (Yw(ww) || yw.has(ww) && !ww.autoplay)) return void Pw("video")
        }
      }), Ww);
      let jw = -1 / 0;
      const hw = () => {
          jw = Date.now()
        },
        qw = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const sw of qw) sw.addEventListener("resize", hw);
      window.addEventListener("orientationchange", hw);
      const uw = Date.now(),
        rw = uw + dw + nw,
        lw = () => {
          const dw = jw + Mw - Date.now();
          dw > 0 && Date.now() < rw ? kw = setTimeout(lw, Math.min(dw, rw - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uw)/1e3}s, letting it take clicks`), Iw("bound"), ww(!1))
        };
      let kw = setTimeout(lw, dw);
      const Qw = setTimeout((() => {
        Pw("ended")
      }), Math.max(dw, xw));
      return () => {
        Pw("ended")
      }
    }
  },
  8275: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => ow,
      h: () => sw
    });
    const sw = .05,
      Kw = .25;

    function ow(ww, dw) {
      const xw = Number.parseFloat(dw.getComputedStyle(ww).opacity);
      return Number.isNaN(xw) ? 1 : xw
    }

    function vw(ww, dw, xw) {
      let sw = 1,
        Kw = ww;
      for (; null !== Kw;) sw *= ow(Kw, xw), Kw = Kw === dw ? null : Kw.parentElement;
      return sw
    }

    function Ow(ww) {
      const dw = ww.ownerDocument.defaultView;
      if (null === dw) return !1;
      const xw = dw.innerWidth * dw.innerHeight * Kw;
      for (const Kw of ww.querySelectorAll("iframe")) {
        var ow;
        if (!(Kw.clientWidth * Kw.clientHeight < xw || !1 === (null === (ow = Kw.checkVisibility) || void 0 === ow ? void 0 : ow.call(Kw, {
            visibilityProperty: !0
          }))) && vw(Kw, ww, dw) >= sw) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);