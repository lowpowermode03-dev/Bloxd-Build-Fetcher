export const id = 108;
export const ids = [108];
export const modules = {
  11075: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      AdinPlaySdkAdaptor: () => Ih
    });
    var xh = Bh(1746),
      Vh = Bh(109),
      kh = Bh(1436),
      Oh = Bh(892),
      vh = Bh(6229),
      Zh = Bh(6237);

    function Rh(hh) {
      let bh = 0;
      hh("addEventListener", 2, ((hh, Bh) => {
        if (!Bh) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === hh.gdprApplies && (0, vh.noteNoGdprChoiceComing)();
        const xh = function(hh) {
          const bh = "useractioncomplete" === hh.eventStatus || "tcloaded" === hh.eventStatus && !!hh.tcString;
          return hh.gdprApplies && bh ? Zh.c.every((bh => !0 === hh.purpose.consents[bh])) : null
        }(hh);
        if (null === xh) return;
        const Vh = ++bh;
        if (!xh) return void(0, vh.updateAnalyticsConsent)(!1);
        const kh = window.__tcfapi;
        kh ? kh("getNonIABVendorConsents", 2, ((hh, Bh) => {
          var xh;
          Vh === bh && (0, vh.updateAnalyticsConsent)(Bh && !0 === (null === (xh = hh.nonIabVendorConsents) || void 0 === xh ? void 0 : xh[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var nh = Bh(886),
      oh = Bh(6550),
      Wh = Bh(1960);

    function Th(hh) {
      const bh = Array.isArray(hh) ? hh.flat(2)[0] : void 0;
      if ("string" !== typeof bh) return "";
      const Bh = bh.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return nh.u.test(Bh) ? Bh : ""
    }

    function Hh(hh) {
      return "number" === typeof hh && Number.isSafeInteger(hh) && hh >= 0 ? hh : 0
    }

    function th(hh) {
      var bh, Bh, xh;
      const Vh = "string" === typeof hh ? hh : "",
        kh = "" === Vh ? null : null !== (bh = null === (Bh = document.getElementById(Vh)) || void 0 === Bh ? void 0 : Bh.closest(`[${oh.g}]`)) && void 0 !== bh ? bh : null,
        Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.getAttribute(oh.g)) && void 0 !== xh ? xh : "";
      return {
        placement: nh.v.test(Oh) ? Oh : "",
        adUnit: ((null === kh || void 0 === kh ? void 0 : kh.id) || Vh).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, nh.yb)
      }
    }
    class fh {
      constructor() {
        this.counts = new Map
      }
      add(hh) {
        const bh = JSON.stringify(hh),
          Bh = this.counts.get(bh);
        void 0 === Bh ? (this.counts.set(bh, {
          count: hh,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Bh.ads = Math.min(Bh.ads + 1, nh.wb)
      }
      send() {
        for (const {
            count: hh,
            ads: bh
          }
          of this.counts.values())(0, Wh.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...hh,
          count: bh
        });
        this.counts.clear()
      }
    }
    class Xh {
      constructor() {
        this.domains = new WeakMap
      }
      requested(hh) {
        const bh = null === hh || void 0 === hh ? void 0 : hh.slot;
        var Bh;
        "object" === typeof bh && null !== bh && this.domains.set(bh, Th(null === (Bh = bh.getTargeting) || void 0 === Bh ? void 0 : Bh.call(bh, "hb_adomain")))
      }
      rendered(hh) {
        var bh;
        if ("object" !== typeof hh || null === hh) return "";
        const Bh = this.domains.get(hh);
        return this.domains.delete(hh), null !== Bh && void 0 !== Bh ? Bh : Th(null === (bh = hh.getTargeting) || void 0 === bh ? void 0 : bh.call(hh, "hb_adomain"))
      }
    }

    function Kh(hh, bh) {
      return Bh => {
        try {
          bh(Bh)
        } catch (xh) {
          console.error(`AD: couldn't count ${hh}`, xh)
        }
      }
    }

    function mh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const bh = new fh,
        Bh = new Xh;
      let xh = !1;
      const Vh = Kh("a GPT request", (hh => {
          Bh.requested(hh)
        })),
        kh = Kh("a GPT render", (hh => {
          xh || function(hh, bh, Bh) {
            var xh, Vh;
            !1 === (null === Bh || void 0 === Bh ? void 0 : Bh.isEmpty) && hh.add({
              ...th(null === (xh = Bh.slot) || void 0 === xh || null === (Vh = xh.getSlotElementId) || void 0 === Vh ? void 0 : Vh.call(xh)),
              source: "gpt",
              advertiserDomain: bh.rendered(Bh.slot),
              gptAdvertiserId: Hh(Bh.advertiserId),
              gptOrderId: Hh(Bh.campaignId)
            })
          }(bh, Bh, hh)
        })),
        Oh = function(hh, bh, Bh) {
          let xh = 0,
            Vh = null;
          const kh = () => {
            Vh = null;
            const Oh = bh();
            "function" === typeof(null === Oh || void 0 === Oh ? void 0 : Oh.push) ? Oh.push(Bh): ++xh < 120 ? Vh = setTimeout(kh, 1e3) : console.warn(`AD: no ${hh} to count ads from`)
          };
          return kh(), () => {
            null !== Vh && clearTimeout(Vh)
          }
        }("googletag.cmd", (() => {
          var bh;
          return null === (bh = hh.googletag) || void 0 === bh ? void 0 : bh.cmd
        }), Kh("GPT's events: no listeners", (() => {
          var bh, Bh, xh, Oh;
          const vh = null === (bh = hh.googletag) || void 0 === bh || null === (Bh = bh.pubads) || void 0 === Bh ? void 0 : Bh.call(bh);
          null === vh || void 0 === vh || null === (xh = vh.addEventListener) || void 0 === xh || xh.call(vh, "slotRequested", Vh), null === vh || void 0 === vh || null === (Oh = vh.addEventListener) || void 0 === Oh || Oh.call(vh, "slotRenderEnded", kh)
        }))),
        vh = setInterval((() => {
          bh.send()
        }), 3e5),
        Zh = (0, Wh.onFlushingClientAnalyticsEvents)((() => {
          bh.send()
        }));
      return () => {
        xh || (xh = !0, Oh(), clearInterval(vh), Zh(), bh.send())
      }
    }
    var wh = Bh(8152),
      lh = Bh(8155),
      Ch = Bh(2333);
    const ih = "data-preroll-unseen";

    function Yh() {
      const hh = document.getElementById(wh.h);
      if (null === hh) return () => {};
      let bh = !1,
        Bh = null;
      const xh = () => {
          if (bh) return;
          ! function(hh) {
            const bh = hh.ownerDocument.defaultView;
            if (null === bh) return;
            const Bh = (hh, xh) => {
              const Vh = xh * (0, lh.h)(hh, bh),
                kh = Vh < lh.l;
              kh !== hh.hasAttribute(ih) && (kh ? hh.setAttribute(ih, "") : hh.removeAttribute(ih));
              for (const bh of hh.children) Bh(bh, Vh)
            };
            Bh(hh, 1)
          }(hh);
          const Vh = null !== hh.firstElementChild && function() {
            if ((0, Ch.f)()) return !0;
            const hh = (0, Ch.d)();
            return null !== hh && performance.now() - hh.endedAt < 5e3
          }();
          Vh && null === Bh ? Bh = setInterval(xh, 250) : Vh || null === Bh || (clearInterval(Bh), Bh = null)
        },
        Vh = new MutationObserver(xh);
      return Vh.observe(hh, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Ch.o)(xh), xh(), () => {
        bh = !0, Vh.disconnect(), null !== Bh && clearInterval(Bh)
      }
    }
    var Qh = Bh(810),
      Lh = Bh(93);
    const ph = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      dh = wh.n;
    class Ih extends xh.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ph, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Oh.canonicaliseZonesWhenIdle)(ph), (0, vh.setUpGtag)({
            tcfCmp: !0
          }), Yh(), await (0, kh.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Rh(window.__tcfapi);
            let hh = 0;
            const bh = window.setInterval((() => {
              hh++;
              const Bh = window.__tcfapi;
              Bh ? (window.clearInterval(bh), Rh(Bh)) : hh >= 150 && window.clearInterval(bh)
            }), 200)
          }(), mh(), "bloxd" === Qh.siteUsed && (0, Vh.h)() && "1" === Lh.currentUrl.getSearchParam("hash") && Bh.e(346).then((() => Bh(44371))).then((hh => {
            let {
              startVenatusHashedEmailId: bh
            } = hh;
            bh()
          })).catch((hh => {
            console.error("AD: Failed to load the hashed email ID:", hh)
          })), new Ih
      }
      playRewarded(hh, bh) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Bh = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Bh
            })
          })), window.adStartSoPause(hh, {
            onFailCb: bh
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), bh()
      }
      playVideoAd(hh, bh) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (bh ? ` (alias: ${bh})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: bh
          })
        })), window.adStartSoPause(hh)) : (hh(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(hh) {
        return (0, wh.c)(hh)
      }
      isVideoAdLayerShowing() {
        const hh = document.getElementById(wh.h);
        return null !== hh && hh.childElementCount > 0 && "none" !== getComputedStyle(hh).display
      }
      clearUnseenVideoAd() {
        const hh = document.getElementById(wh.h);
        if (null === hh) return;
        const bh = () => {
          null !== hh.firstChild && hh.replaceChildren(), "none" !== hh.style.display && (hh.style.display = "none")
        };
        bh(), this.stopKeepingCleared();
        const Bh = new MutationObserver(bh);
        Bh.observe(hh, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const xh = setTimeout((() => {
          this.stopKeepingCleared()
        }), dh);
        this.stopKeepingCleared = () => {
          Bh.disconnect(), clearTimeout(xh), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(hh) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: bh,
          alias: Bh
        } = hh;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: bh,
            alias: Bh
          })
        })), console.log("AD: Requested aip banner", document.getElementById(hh.divId), Bh ? `(alias: ${Bh})` : "")
      }
      clearBanner(hh) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(hh.divId)
        })), console.log(`AD: Clearing aip banner ad ${hh.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(hh, bh) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(hh.divId, bh)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(hh, bh) {
            bh.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8152: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh,
      d: () => oh,
      h: () => Vh,
      i: () => Wh,
      k: () => kh,
      n: () => fh
    });
    var xh = Bh(8155);
    const Vh = "preroll",
      kh = "data-preroll-waiting",
      Oh = 1e4,
      vh = /click the play icon/i,
      Zh = 200;
    let Rh = 0,
      nh = null;

    function oh() {
      return {
        waiting: Rh > 0,
        newest: nh
      }
    }

    function Wh() {
      const hh = document.getElementById(Vh);
      return null === hh ? null : Th(hh).filter(Hh).map((hh => ({
        width: hh.clientWidth,
        height: hh.clientHeight,
        state: hh.ended ? "ended" : th(hh) ? "playing" : "paused",
        playedS: hh.currentTime
      })))
    }

    function Th(hh) {
      const bh = [...hh.querySelectorAll("video")];
      for (const Bh of hh.querySelectorAll("iframe")) {
        let hh = null;
        try {
          hh = Bh.contentDocument
        } catch {}
        null !== hh && bh.push(...Th(hh))
      }
      return bh
    }

    function Hh(hh) {
      return hh.clientWidth > 1 && hh.clientHeight > 1
    }

    function th(hh) {
      return !hh.paused && hh.currentTime > 0
    }
    const fh = 6e4,
      Xh = 1e3,
      Kh = 5e3;

    function mh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fh;
      const oh = document.getElementById(Vh);
      if (null === oh) return hh(!0), () => {};
      const Wh = {
        opened: null,
        shown: null
      };
      nh = Wh;
      let mh = !1;
      const wh = hh => {
        mh || (mh = !0, Wh.opened = {
          why: hh,
          at: performance.now()
        }, clearTimeout(ch), Rh--, 0 === Rh && oh.removeAttribute(kh))
      };
      let lh = !1;
      const Ch = bh => {
          if (lh) return;
          lh = !0, clearInterval(ah), clearTimeout(Dh), Sh.disconnect(), Qh.clear();
          for (const hh of Fh) hh.removeEventListener("resize", gh);
          window.removeEventListener("orientationchange", gh), dh.abort();
          const Bh = mh;
          wh(bh), "ended" !== bh && (Bh && (Wh.shown = {
            why: bh,
            at: performance.now()
          }), hh(!0))
        },
        ih = new WeakSet,
        Yh = new WeakSet,
        Qh = new Set,
        Lh = hh => {
          Sh.observe(hh, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ph = new WeakSet,
        dh = new AbortController,
        Ih = hh => {
          if (lh) return;
          ph.has(hh) || (ph.add(hh), hh.addEventListener("load", (() => {
            Ih(hh)
          }), {
            signal: dh.signal
          }));
          let bh = null;
          try {
            bh = hh.contentDocument
          } catch {}
          if (null !== bh && !Qh.has(bh)) {
            Qh.add(bh), Lh(bh);
            for (const hh of bh.querySelectorAll("iframe")) Ih(hh)
          }
        },
        Jh = hh => {
          let bh = !1;
          for (const Vh of hh) {
            var Bh;
            "characterData" === Vh.type && vh.test(null !== (Bh = Vh.target.textContent) && void 0 !== Bh ? Bh : "") && (bh = !0), "attributes" === Vh.type && (null === Vh.oldValue || Vh.target.hasAttribute("autoplay") || ih.add(Vh.target));
            for (const hh of Vh.addedNodes) {
              var xh;
              if (vh.test(null !== (xh = hh.textContent) && void 0 !== xh ? xh : "") && (bh = !0), "IFRAME" === hh.nodeName) Ih(hh);
              else if (hh.nodeType === Node.ELEMENT_NODE)
                for (const bh of hh.querySelectorAll("iframe")) Ih(bh)
            }
          }
          bh && Ch("clickToPlay")
        },
        Sh = new MutationObserver(Jh);
      Lh(oh);
      for (const xh of oh.querySelectorAll("iframe")) Ih(xh);
      Rh++, oh.setAttribute(kh, "");
      const ah = setInterval((() => {
        if (Jh(Sh.takeRecords()), !lh) {
          for (const hh of oh.querySelectorAll("iframe")) Ih(hh);
          if ((0, xh.e)(oh)) Ch("frame");
          else
            for (const hh of Th(oh))
              if (hh.autoplay ? Yh.add(hh) : Yh.has(hh) && ih.add(hh), Hh(hh) && (th(hh) || ih.has(hh) && !hh.autoplay)) return void Ch("video")
        }
      }), Zh);
      let Nh = -1 / 0;
      const gh = () => {
          Nh = Date.now()
        },
        Fh = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const xh of Fh) xh.addEventListener("resize", gh);
      window.addEventListener("orientationchange", gh);
      const sh = Date.now(),
        qh = sh + bh + Kh,
        zh = () => {
          const bh = Nh + Xh - Date.now();
          bh > 0 && Date.now() < qh ? ch = setTimeout(zh, Math.min(bh, qh - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-sh)/1e3}s, letting it take clicks`), wh("bound"), hh(!1))
        };
      let ch = setTimeout(zh, bh);
      const Dh = setTimeout((() => {
        Ch("ended")
      }), Math.max(bh, Bh));
      return () => {
        Ch("ended")
      }
    }
  },
  8155: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => kh,
      l: () => xh
    });
    const xh = .05,
      Vh = .25;

    function kh(hh, bh) {
      const Bh = Number.parseFloat(bh.getComputedStyle(hh).opacity);
      return Number.isNaN(Bh) ? 1 : Bh
    }

    function Oh(hh, bh, Bh) {
      let xh = 1,
        Vh = hh;
      for (; null !== Vh;) xh *= kh(Vh, Bh), Vh = Vh === bh ? null : Vh.parentElement;
      return xh
    }

    function vh(hh) {
      const bh = hh.ownerDocument.defaultView;
      if (null === bh) return !1;
      const Bh = bh.innerWidth * bh.innerHeight * Vh;
      for (const Vh of hh.querySelectorAll("iframe")) {
        var kh;
        if (!(Vh.clientWidth * Vh.clientHeight < Bh || !1 === (null === (kh = Vh.checkVisibility) || void 0 === kh ? void 0 : kh.call(Vh, {
            visibilityProperty: !0
          }))) && Oh(Vh, hh, bh) >= xh) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);