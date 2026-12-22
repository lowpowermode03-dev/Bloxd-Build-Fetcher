export const id = 106;
export const ids = [106];
export const modules = {
  10533: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      AdinPlaySdkAdaptor: () => Sk
    });
    var Qk = Gk(1715),
      hk = Gk(133),
      ck = Gk(1403),
      xk = Gk(911),
      Hk = Gk(5800),
      Jk = Gk(5803);

    function dk(kk) {
      let mk = 0;
      kk("addEventListener", 2, ((kk, Gk) => {
        if (!Gk) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === kk.gdprApplies && (0, Hk.noteNoGdprChoiceComing)();
        const Qk = function(kk) {
          const mk = "useractioncomplete" === kk.eventStatus || "tcloaded" === kk.eventStatus && !!kk.tcString;
          return kk.gdprApplies && mk ? Jk.d.every((mk => !0 === kk.purpose.consents[mk])) : null
        }(kk);
        if (null === Qk) return;
        const hk = ++mk;
        if (!Qk) return void(0, Hk.updateAnalyticsConsent)(!1);
        const ck = window.__tcfapi;
        ck ? ck("getNonIABVendorConsents", 2, ((kk, Gk) => {
          var Qk;
          hk === mk && (0, Hk.updateAnalyticsConsent)(Gk && !0 === (null === (Qk = kk.nonIabVendorConsents) || void 0 === Qk ? void 0 : Qk[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Zk = Gk(902),
      jk = Gk(6064),
      Mk = Gk(1953);

    function nk(kk) {
      const mk = Array.isArray(kk) ? kk.flat(2)[0] : void 0;
      if ("string" !== typeof mk) return "";
      const Gk = mk.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Zk.n.test(Gk) ? Gk : ""
    }

    function ek(kk) {
      return "number" === typeof kk && Number.isSafeInteger(kk) && kk >= 0 ? kk : 0
    }

    function Xk(kk) {
      var mk, Gk, Qk;
      const hk = "string" === typeof kk ? kk : "",
        ck = "" === hk ? null : null !== (mk = null === (Gk = document.getElementById(hk)) || void 0 === Gk ? void 0 : Gk.closest(`[${jk.b}]`)) && void 0 !== mk ? mk : null,
        xk = null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.getAttribute(jk.b)) && void 0 !== Qk ? Qk : "";
      return {
        placement: Zk.p.test(xk) ? xk : "",
        adUnit: ((null === ck || void 0 === ck ? void 0 : ck.id) || hk).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Zk.W)
      }
    }
    class Uk {
      constructor() {
        this.counts = new Map
      }
      add(kk) {
        const mk = JSON.stringify(kk),
          Gk = this.counts.get(mk);
        void 0 === Gk ? (this.counts.set(mk, {
          count: kk,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Gk.ads = Math.min(Gk.ads + 1, Zk.T)
      }
      send() {
        for (const {
            count: kk,
            ads: mk
          }
          of this.counts.values())(0, Mk.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...kk,
          count: mk
        });
        this.counts.clear()
      }
    }
    class gk {
      constructor() {
        this.domains = new WeakMap
      }
      requested(kk) {
        const mk = null === kk || void 0 === kk ? void 0 : kk.slot;
        var Gk;
        "object" === typeof mk && null !== mk && this.domains.set(mk, nk(null === (Gk = mk.getTargeting) || void 0 === Gk ? void 0 : Gk.call(mk, "hb_adomain")))
      }
      rendered(kk) {
        var mk;
        if ("object" !== typeof kk || null === kk) return "";
        const Gk = this.domains.get(kk);
        return this.domains.delete(kk), null !== Gk && void 0 !== Gk ? Gk : nk(null === (mk = kk.getTargeting) || void 0 === mk ? void 0 : mk.call(kk, "hb_adomain"))
      }
    }

    function lk(kk, mk) {
      return Gk => {
        try {
          mk(Gk)
        } catch (Qk) {
          console.error(`AD: couldn't count ${kk}`, Qk)
        }
      }
    }

    function pk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mk = new Uk,
        Gk = new gk;
      let Qk = !1;
      const hk = lk("a GPT request", (kk => {
          Gk.requested(kk)
        })),
        ck = lk("a GPT render", (kk => {
          Qk || function(kk, mk, Gk) {
            var Qk, hk;
            !1 === (null === Gk || void 0 === Gk ? void 0 : Gk.isEmpty) && kk.add({
              ...Xk(null === (Qk = Gk.slot) || void 0 === Qk || null === (hk = Qk.getSlotElementId) || void 0 === hk ? void 0 : hk.call(Qk)),
              source: "gpt",
              advertiserDomain: mk.rendered(Gk.slot),
              gptAdvertiserId: ek(Gk.advertiserId),
              gptOrderId: ek(Gk.campaignId)
            })
          }(mk, Gk, kk)
        })),
        xk = function(kk, mk, Gk) {
          let Qk = 0,
            hk = null;
          const ck = () => {
            hk = null;
            const xk = mk();
            "function" === typeof(null === xk || void 0 === xk ? void 0 : xk.push) ? xk.push(Gk): ++Qk < 120 ? hk = setTimeout(ck, 1e3) : console.warn(`AD: no ${kk} to count ads from`)
          };
          return ck(), () => {
            null !== hk && clearTimeout(hk)
          }
        }("googletag.cmd", (() => {
          var mk;
          return null === (mk = kk.googletag) || void 0 === mk ? void 0 : mk.cmd
        }), lk("GPT's events: no listeners", (() => {
          var mk, Gk, Qk, xk;
          const Hk = null === (mk = kk.googletag) || void 0 === mk || null === (Gk = mk.pubads) || void 0 === Gk ? void 0 : Gk.call(mk);
          null === Hk || void 0 === Hk || null === (Qk = Hk.addEventListener) || void 0 === Qk || Qk.call(Hk, "slotRequested", hk), null === Hk || void 0 === Hk || null === (xk = Hk.addEventListener) || void 0 === xk || xk.call(Hk, "slotRenderEnded", ck)
        }))),
        Hk = setInterval((() => {
          mk.send()
        }), 3e5),
        Jk = (0, Mk.onFlushingClientAnalyticsEvents)((() => {
          mk.send()
        }));
      return () => {
        Qk || (Qk = !0, xk(), clearInterval(Hk), Jk(), mk.send())
      }
    }
    var qk = Gk(7601),
      Ck = Gk(7606),
      Rk = Gk(2272);
    const Pk = "data-preroll-unseen";

    function Lk() {
      const kk = document.getElementById(qk.i);
      if (null === kk) return () => {};
      let mk = !1,
        Gk = null;
      const Qk = () => {
          if (mk) return;
          ! function(kk) {
            const mk = kk.ownerDocument.defaultView;
            if (null === mk) return;
            const Gk = (kk, Qk) => {
              const hk = Qk * (0, Ck.g)(kk, mk),
                ck = hk < Ck.i;
              ck !== kk.hasAttribute(Pk) && (ck ? kk.setAttribute(Pk, "") : kk.removeAttribute(Pk));
              for (const mk of kk.children) Gk(mk, hk)
            };
            Gk(kk, 1)
          }(kk);
          const hk = null !== kk.firstElementChild && function() {
            if ((0, Rk.i)()) return !0;
            const kk = (0, Rk.e)();
            return null !== kk && performance.now() - kk.endedAt < 5e3
          }();
          hk && null === Gk ? Gk = setInterval(Qk, 250) : hk || null === Gk || (clearInterval(Gk), Gk = null)
        },
        hk = new MutationObserver(Qk);
      return hk.observe(kk, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Rk.q)(Qk), Qk(), () => {
        mk = !0, hk.disconnect(), null !== Gk && clearInterval(Gk)
      }
    }
    var ik = Gk(822),
      Ik = Gk(119);
    const Tk = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      vk = qk.o;
    class Sk extends Qk.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Tk, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, xk.canonicaliseZonesWhenIdle)(Tk), (0, Hk.setUpGtag)({
            tcfCmp: !0
          }), Lk(), await (0, ck.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void dk(window.__tcfapi);
            let kk = 0;
            const mk = window.setInterval((() => {
              kk++;
              const Gk = window.__tcfapi;
              Gk ? (window.clearInterval(mk), dk(Gk)) : kk >= 150 && window.clearInterval(mk)
            }), 200)
          }(), pk(), "bloxd" === ik.siteUsed && (0, hk.f)() && "1" === Ik.currentUrl.getSearchParam("hash") && Gk.e(342).then((() => Gk(43963))).then((kk => {
            let {
              startVenatusHashedEmailId: mk
            } = kk;
            mk()
          })).catch((kk => {
            console.error("AD: Failed to load the hashed email ID:", kk)
          })), new Sk
      }
      playRewarded(kk, mk) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Gk = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Gk
            })
          })), window.adStartSoPause(kk, {
            onFailCb: mk
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), mk()
      }
      playVideoAd(kk, mk) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (mk ? ` (alias: ${mk})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: mk
          })
        })), window.adStartSoPause(kk)) : (kk(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(kk) {
        return (0, qk.d)(kk)
      }
      isVideoAdLayerShowing() {
        const kk = document.getElementById(qk.i);
        return null !== kk && kk.childElementCount > 0 && "none" !== getComputedStyle(kk).display
      }
      clearUnseenVideoAd() {
        const kk = document.getElementById(qk.i);
        if (null === kk) return;
        const mk = () => {
          null !== kk.firstChild && kk.replaceChildren(), "none" !== kk.style.display && (kk.style.display = "none")
        };
        mk(), this.stopKeepingCleared();
        const Gk = new MutationObserver(mk);
        Gk.observe(kk, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Qk = setTimeout((() => {
          this.stopKeepingCleared()
        }), vk);
        this.stopKeepingCleared = () => {
          Gk.disconnect(), clearTimeout(Qk), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(kk) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: mk,
          alias: Gk
        } = kk;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: mk,
            alias: Gk
          })
        })), console.log("AD: Requested aip banner", document.getElementById(kk.divId), Gk ? `(alias: ${Gk})` : "")
      }
      clearBanner(kk) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(kk.divId)
        })), console.log(`AD: Clearing aip banner ad ${kk.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(kk, mk) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(kk.divId, mk)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(kk, mk) {
            mk.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7601: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => pk,
      f: () => jk,
      i: () => hk,
      k: () => Mk,
      l: () => ck,
      o: () => Uk
    });
    var Qk = Gk(7606);
    const hk = "preroll",
      ck = "data-preroll-waiting",
      xk = 1e4,
      Hk = /click the play icon/i,
      Jk = 200;
    let dk = 0,
      Zk = null;

    function jk() {
      return {
        waiting: dk > 0,
        newest: Zk
      }
    }

    function Mk() {
      const kk = document.getElementById(hk);
      return null === kk ? null : nk(kk).filter(ek).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Xk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function nk(kk) {
      const mk = [...kk.querySelectorAll("video")];
      for (const Gk of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = Gk.contentDocument
        } catch {}
        null !== kk && mk.push(...nk(kk))
      }
      return mk
    }

    function ek(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Xk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Uk = 6e4,
      gk = 1e3,
      lk = 5e3;

    function pk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Uk;
      const jk = document.getElementById(hk);
      if (null === jk) return kk(!0), () => {};
      const Mk = {
        opened: null,
        shown: null
      };
      Zk = Mk;
      let pk = !1;
      const qk = kk => {
        pk || (pk = !0, Mk.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(tk), dk--, 0 === dk && jk.removeAttribute(ck))
      };
      let Ck = !1;
      const Rk = mk => {
          if (Ck) return;
          Ck = !0, clearInterval(ak), clearTimeout(Bk), Dk.disconnect(), ik.clear();
          for (const kk of Yk) kk.removeEventListener("resize", Ek);
          window.removeEventListener("orientationchange", Ek), vk.abort();
          const Gk = pk;
          qk(mk), "ended" !== mk && (Gk && (Mk.shown = {
            why: mk,
            at: performance.now()
          }), kk(!0))
        },
        Pk = new WeakSet,
        Lk = new WeakSet,
        ik = new Set,
        Ik = kk => {
          Dk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Tk = new WeakSet,
        vk = new AbortController,
        Sk = kk => {
          if (Ck) return;
          Tk.has(kk) || (Tk.add(kk), kk.addEventListener("load", (() => {
            Sk(kk)
          }), {
            signal: vk.signal
          }));
          let mk = null;
          try {
            mk = kk.contentDocument
          } catch {}
          if (null !== mk && !ik.has(mk)) {
            ik.add(mk), Ik(mk);
            for (const kk of mk.querySelectorAll("iframe")) Sk(kk)
          }
        },
        uk = kk => {
          let mk = !1;
          for (const hk of kk) {
            var Gk;
            "characterData" === hk.type && Hk.test(null !== (Gk = hk.target.textContent) && void 0 !== Gk ? Gk : "") && (mk = !0), "attributes" === hk.type && (null === hk.oldValue || hk.target.hasAttribute("autoplay") || Pk.add(hk.target));
            for (const kk of hk.addedNodes) {
              var Qk;
              if (Hk.test(null !== (Qk = kk.textContent) && void 0 !== Qk ? Qk : "") && (mk = !0), "IFRAME" === kk.nodeName) Sk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const mk of kk.querySelectorAll("iframe")) Sk(mk)
            }
          }
          mk && Rk("clickToPlay")
        },
        Dk = new MutationObserver(uk);
      Ik(jk);
      for (const Qk of jk.querySelectorAll("iframe")) Sk(Qk);
      dk++, jk.setAttribute(ck, "");
      const ak = setInterval((() => {
        if (uk(Dk.takeRecords()), !Ck) {
          for (const kk of jk.querySelectorAll("iframe")) Sk(kk);
          if ((0, Qk.c)(jk)) Rk("frame");
          else
            for (const kk of nk(jk))
              if (kk.autoplay ? Lk.add(kk) : Lk.has(kk) && Pk.add(kk), ek(kk) && (Xk(kk) || Pk.has(kk) && !kk.autoplay)) return void Rk("video")
        }
      }), Jk);
      let wk = -1 / 0;
      const Ek = () => {
          wk = Date.now()
        },
        Yk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Qk of Yk) Qk.addEventListener("resize", Ek);
      window.addEventListener("orientationchange", Ek);
      const Ok = Date.now(),
        Kk = Ok + mk + lk,
        bk = () => {
          const mk = wk + gk - Date.now();
          mk > 0 && Date.now() < Kk ? tk = setTimeout(bk, Math.min(mk, Kk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ok)/1e3}s, letting it take clicks`), qk("bound"), kk(!1))
        };
      let tk = setTimeout(bk, mk);
      const Bk = setTimeout((() => {
        Rk("ended")
      }), Math.max(mk, Gk));
      return () => {
        Rk("ended")
      }
    }
  },
  7606: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      g: () => ck,
      i: () => Qk
    });
    const Qk = .05,
      hk = .25;

    function ck(kk, mk) {
      const Gk = Number.parseFloat(mk.getComputedStyle(kk).opacity);
      return Number.isNaN(Gk) ? 1 : Gk
    }

    function xk(kk, mk, Gk) {
      let Qk = 1,
        hk = kk;
      for (; null !== hk;) Qk *= ck(hk, Gk), hk = hk === mk ? null : hk.parentElement;
      return Qk
    }

    function Hk(kk) {
      const mk = kk.ownerDocument.defaultView;
      if (null === mk) return !1;
      const Gk = mk.innerWidth * mk.innerHeight * hk;
      for (const hk of kk.querySelectorAll("iframe")) {
        var ck;
        if (!(hk.clientWidth * hk.clientHeight < Gk || !1 === (null === (ck = hk.checkVisibility) || void 0 === ck ? void 0 : ck.call(hk, {
            visibilityProperty: !0
          }))) && xk(hk, kk, mk) >= Qk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);