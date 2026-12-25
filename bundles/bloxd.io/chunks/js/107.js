export const id = 107;
export const ids = [107];
export const modules = {
  10796: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      AdinPlaySdkAdaptor: () => mt
    });
    var kt = Bt(1751),
      St = Bt(141),
      Nt = Bt(1427),
      gt = Bt(936),
      Lt = Bt(5939),
      Yt = Bt(5944);

    function Dt(tt) {
      let rt = 0;
      tt("addEventListener", 2, ((tt, Bt) => {
        if (!Bt) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === tt.gdprApplies && (0, Lt.noteNoGdprChoiceComing)();
        const kt = function(tt) {
          const rt = "useractioncomplete" === tt.eventStatus || "tcloaded" === tt.eventStatus && !!tt.tcString;
          return tt.gdprApplies && rt ? Yt.c.every((rt => !0 === tt.purpose.consents[rt])) : null
        }(tt);
        if (null === kt) return;
        const St = ++rt;
        if (!kt) return void(0, Lt.updateAnalyticsConsent)(!1);
        const Nt = window.__tcfapi;
        Nt ? Nt("getNonIABVendorConsents", 2, ((tt, Bt) => {
          var kt;
          St === rt && (0, Lt.updateAnalyticsConsent)(Bt && !0 === (null === (kt = tt.nonIabVendorConsents) || void 0 === kt ? void 0 : kt[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var dt = Bt(928),
      xt = Bt(6206),
      nt = Bt(1957);

    function Ut(tt) {
      const rt = Array.isArray(tt) ? tt.flat(2)[0] : void 0;
      if ("string" !== typeof rt) return "";
      const Bt = rt.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return dt.n.test(Bt) ? Bt : ""
    }

    function Mt(tt) {
      return "number" === typeof tt && Number.isSafeInteger(tt) && tt >= 0 ? tt : 0
    }

    function it(tt) {
      var rt, Bt, kt;
      const St = "string" === typeof tt ? tt : "",
        Nt = "" === St ? null : null !== (rt = null === (Bt = document.getElementById(St)) || void 0 === Bt ? void 0 : Bt.closest(`[${xt.g}]`)) && void 0 !== rt ? rt : null,
        gt = null !== (kt = null === Nt || void 0 === Nt ? void 0 : Nt.getAttribute(xt.g)) && void 0 !== kt ? kt : "";
      return {
        placement: dt.o.test(gt) ? gt : "",
        adUnit: ((null === Nt || void 0 === Nt ? void 0 : Nt.id) || St).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, dt.fb)
      }
    }
    class Wt {
      constructor() {
        this.counts = new Map
      }
      add(tt) {
        const rt = JSON.stringify(tt),
          Bt = this.counts.get(rt);
        void 0 === Bt ? (this.counts.set(rt, {
          count: tt,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Bt.ads = Math.min(Bt.ads + 1, dt.cb)
      }
      send() {
        for (const {
            count: tt,
            ads: rt
          }
          of this.counts.values())(0, nt.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...tt,
          count: rt
        });
        this.counts.clear()
      }
    }
    class ft {
      constructor() {
        this.domains = new WeakMap
      }
      requested(tt) {
        const rt = null === tt || void 0 === tt ? void 0 : tt.slot;
        var Bt;
        "object" === typeof rt && null !== rt && this.domains.set(rt, Ut(null === (Bt = rt.getTargeting) || void 0 === Bt ? void 0 : Bt.call(rt, "hb_adomain")))
      }
      rendered(tt) {
        var rt;
        if ("object" !== typeof tt || null === tt) return "";
        const Bt = this.domains.get(tt);
        return this.domains.delete(tt), null !== Bt && void 0 !== Bt ? Bt : Ut(null === (rt = tt.getTargeting) || void 0 === rt ? void 0 : rt.call(tt, "hb_adomain"))
      }
    }

    function Kt(tt, rt) {
      return Bt => {
        try {
          rt(Bt)
        } catch (kt) {
          console.error(`AD: couldn't count ${tt}`, kt)
        }
      }
    }

    function Zt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const rt = new Wt,
        Bt = new ft;
      let kt = !1;
      const St = Kt("a GPT request", (tt => {
          Bt.requested(tt)
        })),
        Nt = Kt("a GPT render", (tt => {
          kt || function(tt, rt, Bt) {
            var kt, St;
            !1 === (null === Bt || void 0 === Bt ? void 0 : Bt.isEmpty) && tt.add({
              ...it(null === (kt = Bt.slot) || void 0 === kt || null === (St = kt.getSlotElementId) || void 0 === St ? void 0 : St.call(kt)),
              source: "gpt",
              advertiserDomain: rt.rendered(Bt.slot),
              gptAdvertiserId: Mt(Bt.advertiserId),
              gptOrderId: Mt(Bt.campaignId)
            })
          }(rt, Bt, tt)
        })),
        gt = function(tt, rt, Bt) {
          let kt = 0,
            St = null;
          const Nt = () => {
            St = null;
            const gt = rt();
            "function" === typeof(null === gt || void 0 === gt ? void 0 : gt.push) ? gt.push(Bt): ++kt < 120 ? St = setTimeout(Nt, 1e3) : console.warn(`AD: no ${tt} to count ads from`)
          };
          return Nt(), () => {
            null !== St && clearTimeout(St)
          }
        }("googletag.cmd", (() => {
          var rt;
          return null === (rt = tt.googletag) || void 0 === rt ? void 0 : rt.cmd
        }), Kt("GPT's events: no listeners", (() => {
          var rt, Bt, kt, gt;
          const Lt = null === (rt = tt.googletag) || void 0 === rt || null === (Bt = rt.pubads) || void 0 === Bt ? void 0 : Bt.call(rt);
          null === Lt || void 0 === Lt || null === (kt = Lt.addEventListener) || void 0 === kt || kt.call(Lt, "slotRequested", St), null === Lt || void 0 === Lt || null === (gt = Lt.addEventListener) || void 0 === gt || gt.call(Lt, "slotRenderEnded", Nt)
        }))),
        Lt = setInterval((() => {
          rt.send()
        }), 3e5),
        Yt = (0, nt.onFlushingClientAnalyticsEvents)((() => {
          rt.send()
        }));
      return () => {
        kt || (kt = !0, gt(), clearInterval(Lt), Yt(), rt.send())
      }
    }
    var Xt = Bt(7836),
      Qt = Bt(7838),
      wt = Bt(2304);
    const ht = "data-preroll-unseen";

    function Ot() {
      const tt = document.getElementById(Xt.j);
      if (null === tt) return () => {};
      let rt = !1,
        Bt = null;
      const kt = () => {
          if (rt) return;
          ! function(tt) {
            const rt = tt.ownerDocument.defaultView;
            if (null === rt) return;
            const Bt = (tt, kt) => {
              const St = kt * (0, Qt.g)(tt, rt),
                Nt = St < Qt.j;
              Nt !== tt.hasAttribute(ht) && (Nt ? tt.setAttribute(ht, "") : tt.removeAttribute(ht));
              for (const rt of tt.children) Bt(rt, St)
            };
            Bt(tt, 1)
          }(tt);
          const St = null !== tt.firstElementChild && function() {
            if ((0, wt.e)()) return !0;
            const tt = (0, wt.b)();
            return null !== tt && performance.now() - tt.endedAt < 5e3
          }();
          St && null === Bt ? Bt = setInterval(kt, 250) : St || null === Bt || (clearInterval(Bt), Bt = null)
        },
        St = new MutationObserver(kt);
      return St.observe(tt, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, wt.n)(kt), kt(), () => {
        rt = !0, St.disconnect(), null !== Bt && clearInterval(Bt)
      }
    }
    var jt = Bt(855),
      Pt = Bt(122);
    const ct = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      bt = Xt.r;
    class mt extends kt.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ct, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, gt.canonicaliseZonesWhenIdle)(ct), (0, Lt.setUpGtag)({
            tcfCmp: !0
          }), Ot(), await (0, Nt.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Dt(window.__tcfapi);
            let tt = 0;
            const rt = window.setInterval((() => {
              tt++;
              const Bt = window.__tcfapi;
              Bt ? (window.clearInterval(rt), Dt(Bt)) : tt >= 150 && window.clearInterval(rt)
            }), 200)
          }(), Zt(), "bloxd" === jt.siteUsed && (0, St.f)() && "1" === Pt.currentUrl.getSearchParam("hash") && Bt.e(343).then((() => Bt(43967))).then((tt => {
            let {
              startVenatusHashedEmailId: rt
            } = tt;
            rt()
          })).catch((tt => {
            console.error("AD: Failed to load the hashed email ID:", tt)
          })), new mt
      }
      playRewarded(tt, rt) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Bt = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Bt
            })
          })), window.adStartSoPause(tt, {
            onFailCb: rt
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), rt()
      }
      playVideoAd(tt, rt) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (rt ? ` (alias: ${rt})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: rt
          })
        })), window.adStartSoPause(tt)) : (tt(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(tt) {
        return (0, Xt.e)(tt)
      }
      isVideoAdLayerShowing() {
        const tt = document.getElementById(Xt.j);
        return null !== tt && tt.childElementCount > 0 && "none" !== getComputedStyle(tt).display
      }
      clearUnseenVideoAd() {
        const tt = document.getElementById(Xt.j);
        if (null === tt) return;
        const rt = () => {
          null !== tt.firstChild && tt.replaceChildren(), "none" !== tt.style.display && (tt.style.display = "none")
        };
        rt(), this.stopKeepingCleared();
        const Bt = new MutationObserver(rt);
        Bt.observe(tt, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const kt = setTimeout((() => {
          this.stopKeepingCleared()
        }), bt);
        this.stopKeepingCleared = () => {
          Bt.disconnect(), clearTimeout(kt), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(tt) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: rt,
          alias: Bt
        } = tt;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: rt,
            alias: Bt
          })
        })), console.log("AD: Requested aip banner", document.getElementById(tt.divId), Bt ? `(alias: ${Bt})` : "")
      }
      clearBanner(tt) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(tt.divId)
        })), console.log(`AD: Clearing aip banner ad ${tt.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(tt, rt) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(tt.divId, rt)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(tt, rt) {
            rt.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7836: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Zt,
      h: () => xt,
      j: () => St,
      m: () => nt,
      n: () => Nt,
      r: () => Wt
    });
    var kt = Bt(7838);
    const St = "preroll",
      Nt = "data-preroll-waiting",
      gt = 1e4,
      Lt = /click the play icon/i,
      Yt = 200;
    let Dt = 0,
      dt = null;

    function xt() {
      return {
        waiting: Dt > 0,
        newest: dt
      }
    }

    function nt() {
      const tt = document.getElementById(St);
      return null === tt ? null : Ut(tt).filter(Mt).map((tt => ({
        width: tt.clientWidth,
        height: tt.clientHeight,
        state: tt.ended ? "ended" : it(tt) ? "playing" : "paused",
        playedS: tt.currentTime
      })))
    }

    function Ut(tt) {
      const rt = [...tt.querySelectorAll("video")];
      for (const Bt of tt.querySelectorAll("iframe")) {
        let tt = null;
        try {
          tt = Bt.contentDocument
        } catch {}
        null !== tt && rt.push(...Ut(tt))
      }
      return rt
    }

    function Mt(tt) {
      return tt.clientWidth > 1 && tt.clientHeight > 1
    }

    function it(tt) {
      return !tt.paused && tt.currentTime > 0
    }
    const Wt = 6e4,
      ft = 1e3,
      Kt = 5e3;

    function Zt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wt;
      const xt = document.getElementById(St);
      if (null === xt) return tt(!0), () => {};
      const nt = {
        opened: null,
        shown: null
      };
      dt = nt;
      let Zt = !1;
      const Xt = tt => {
        Zt || (Zt = !0, nt.opened = {
          why: tt,
          at: performance.now()
        }, clearTimeout(At), Dt--, 0 === Dt && xt.removeAttribute(Nt))
      };
      let Qt = !1;
      const wt = rt => {
          if (Qt) return;
          Qt = !0, clearInterval(pt), clearTimeout(qt), Ft.disconnect(), jt.clear();
          for (const tt of Vt) tt.removeEventListener("resize", Ct);
          window.removeEventListener("orientationchange", Ct), bt.abort();
          const Bt = Zt;
          Xt(rt), "ended" !== rt && (Bt && (nt.shown = {
            why: rt,
            at: performance.now()
          }), tt(!0))
        },
        ht = new WeakSet,
        Ot = new WeakSet,
        jt = new Set,
        Pt = tt => {
          Ft.observe(tt, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ct = new WeakSet,
        bt = new AbortController,
        mt = tt => {
          if (Qt) return;
          ct.has(tt) || (ct.add(tt), tt.addEventListener("load", (() => {
            mt(tt)
          }), {
            signal: bt.signal
          }));
          let rt = null;
          try {
            rt = tt.contentDocument
          } catch {}
          if (null !== rt && !jt.has(rt)) {
            jt.add(rt), Pt(rt);
            for (const tt of rt.querySelectorAll("iframe")) mt(tt)
          }
        },
        yt = tt => {
          let rt = !1;
          for (const St of tt) {
            var Bt;
            "characterData" === St.type && Lt.test(null !== (Bt = St.target.textContent) && void 0 !== Bt ? Bt : "") && (rt = !0), "attributes" === St.type && (null === St.oldValue || St.target.hasAttribute("autoplay") || ht.add(St.target));
            for (const tt of St.addedNodes) {
              var kt;
              if (Lt.test(null !== (kt = tt.textContent) && void 0 !== kt ? kt : "") && (rt = !0), "IFRAME" === tt.nodeName) mt(tt);
              else if (tt.nodeType === Node.ELEMENT_NODE)
                for (const rt of tt.querySelectorAll("iframe")) mt(rt)
            }
          }
          rt && wt("clickToPlay")
        },
        Ft = new MutationObserver(yt);
      Pt(xt);
      for (const kt of xt.querySelectorAll("iframe")) mt(kt);
      Dt++, xt.setAttribute(Nt, "");
      const pt = setInterval((() => {
        if (yt(Ft.takeRecords()), !Qt) {
          for (const tt of xt.querySelectorAll("iframe")) mt(tt);
          if ((0, kt.c)(xt)) wt("frame");
          else
            for (const tt of Ut(xt))
              if (tt.autoplay ? Ot.add(tt) : Ot.has(tt) && ht.add(tt), Mt(tt) && (it(tt) || ht.has(tt) && !tt.autoplay)) return void wt("video")
        }
      }), Yt);
      let st = -1 / 0;
      const Ct = () => {
          st = Date.now()
        },
        Vt = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kt of Vt) kt.addEventListener("resize", Ct);
      window.addEventListener("orientationchange", Ct);
      const Tt = Date.now(),
        ut = Tt + rt + Kt,
        Jt = () => {
          const rt = st + ft - Date.now();
          rt > 0 && Date.now() < ut ? At = setTimeout(Jt, Math.min(rt, ut - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Tt)/1e3}s, letting it take clicks`), Xt("bound"), tt(!1))
        };
      let At = setTimeout(Jt, rt);
      const qt = setTimeout((() => {
        wt("ended")
      }), Math.max(rt, Bt));
      return () => {
        wt("ended")
      }
    }
  },
  7838: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      g: () => Nt,
      j: () => kt
    });
    const kt = .05,
      St = .25;

    function Nt(tt, rt) {
      const Bt = Number.parseFloat(rt.getComputedStyle(tt).opacity);
      return Number.isNaN(Bt) ? 1 : Bt
    }

    function gt(tt, rt, Bt) {
      let kt = 1,
        St = tt;
      for (; null !== St;) kt *= Nt(St, Bt), St = St === rt ? null : St.parentElement;
      return kt
    }

    function Lt(tt) {
      const rt = tt.ownerDocument.defaultView;
      if (null === rt) return !1;
      const Bt = rt.innerWidth * rt.innerHeight * St;
      for (const St of tt.querySelectorAll("iframe")) {
        var Nt;
        if (!(St.clientWidth * St.clientHeight < Bt || !1 === (null === (Nt = St.checkVisibility) || void 0 === Nt ? void 0 : Nt.call(St, {
            visibilityProperty: !0
          }))) && gt(St, tt, rt) >= kt) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);