export const id = 106;
export const ids = [106];
export const modules = {
  10472: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      AdinPlaySdkAdaptor: () => kF
    });
    var EF = yF(1758),
      VF = yF(130),
      UF = yF(1437),
      ZF = yF(878),
      pF = yF(5763),
      uF = yF(5765);

    function HF(FF) {
      let LF = 0;
      FF("addEventListener", 2, ((FF, yF) => {
        if (!yF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === FF.gdprApplies && (0, pF.noteNoGdprChoiceComing)();
        const EF = function(FF) {
          const LF = "useractioncomplete" === FF.eventStatus || "tcloaded" === FF.eventStatus && !!FF.tcString;
          return FF.gdprApplies && LF ? uF.e.every((LF => !0 === FF.purpose.consents[LF])) : null
        }(FF);
        if (null === EF) return;
        const VF = ++LF;
        if (!EF) return void(0, pF.updateAnalyticsConsent)(!1);
        const UF = window.__tcfapi;
        UF ? UF("getNonIABVendorConsents", 2, ((FF, yF) => {
          var EF;
          VF === LF && (0, pF.updateAnalyticsConsent)(yF && !0 === (null === (EF = FF.nonIabVendorConsents) || void 0 === EF ? void 0 : EF[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var NF = yF(865),
      rF = yF(6051),
      AF = yF(1980);

    function CF(FF) {
      const LF = Array.isArray(FF) ? FF.flat(2)[0] : void 0;
      if ("string" !== typeof LF) return "";
      const yF = LF.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return NF.l.test(yF) ? yF : ""
    }

    function JF(FF) {
      return "number" === typeof FF && Number.isSafeInteger(FF) && FF >= 0 ? FF : 0
    }

    function GF(FF) {
      var LF, yF, EF;
      const VF = "string" === typeof FF ? FF : "",
        UF = "" === VF ? null : null !== (LF = null === (yF = document.getElementById(VF)) || void 0 === yF ? void 0 : yF.closest(`[${rF.e}]`)) && void 0 !== LF ? LF : null,
        ZF = null !== (EF = null === UF || void 0 === UF ? void 0 : UF.getAttribute(rF.e)) && void 0 !== EF ? EF : "";
      return {
        placement: NF.m.test(ZF) ? ZF : "",
        adUnit: ((null === UF || void 0 === UF ? void 0 : UF.id) || VF).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, NF.fb)
      }
    }
    class eF {
      constructor() {
        this.counts = new Map
      }
      add(FF) {
        const LF = JSON.stringify(FF),
          yF = this.counts.get(LF);
        void 0 === yF ? (this.counts.set(LF, {
          count: FF,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : yF.ads = Math.min(yF.ads + 1, NF.bb)
      }
      send() {
        for (const {
            count: FF,
            ads: LF
          }
          of this.counts.values())(0, AF.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...FF,
          count: LF
        });
        this.counts.clear()
      }
    }
    class bF {
      constructor() {
        this.domains = new WeakMap
      }
      requested(FF) {
        const LF = null === FF || void 0 === FF ? void 0 : FF.slot;
        var yF;
        "object" === typeof LF && null !== LF && this.domains.set(LF, CF(null === (yF = LF.getTargeting) || void 0 === yF ? void 0 : yF.call(LF, "hb_adomain")))
      }
      rendered(FF) {
        var LF;
        if ("object" !== typeof FF || null === FF) return "";
        const yF = this.domains.get(FF);
        return this.domains.delete(FF), null !== yF && void 0 !== yF ? yF : CF(null === (LF = FF.getTargeting) || void 0 === LF ? void 0 : LF.call(FF, "hb_adomain"))
      }
    }

    function vF(FF, LF) {
      return yF => {
        try {
          LF(yF)
        } catch (EF) {
          console.error(`AD: couldn't count ${FF}`, EF)
        }
      }
    }

    function QF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LF = new eF,
        yF = new bF;
      let EF = !1;
      const VF = vF("a GPT request", (FF => {
          yF.requested(FF)
        })),
        UF = vF("a GPT render", (FF => {
          EF || function(FF, LF, yF) {
            var EF, VF;
            !1 === (null === yF || void 0 === yF ? void 0 : yF.isEmpty) && FF.add({
              ...GF(null === (EF = yF.slot) || void 0 === EF || null === (VF = EF.getSlotElementId) || void 0 === VF ? void 0 : VF.call(EF)),
              source: "gpt",
              advertiserDomain: LF.rendered(yF.slot),
              gptAdvertiserId: JF(yF.advertiserId),
              gptOrderId: JF(yF.campaignId)
            })
          }(LF, yF, FF)
        })),
        ZF = function(FF, LF, yF) {
          let EF = 0,
            VF = null;
          const UF = () => {
            VF = null;
            const ZF = LF();
            "function" === typeof(null === ZF || void 0 === ZF ? void 0 : ZF.push) ? ZF.push(yF): ++EF < 120 ? VF = setTimeout(UF, 1e3) : console.warn(`AD: no ${FF} to count ads from`)
          };
          return UF(), () => {
            null !== VF && clearTimeout(VF)
          }
        }("googletag.cmd", (() => {
          var LF;
          return null === (LF = FF.googletag) || void 0 === LF ? void 0 : LF.cmd
        }), vF("GPT's events: no listeners", (() => {
          var LF, yF, EF, ZF;
          const pF = null === (LF = FF.googletag) || void 0 === LF || null === (yF = LF.pubads) || void 0 === yF ? void 0 : yF.call(LF);
          null === pF || void 0 === pF || null === (EF = pF.addEventListener) || void 0 === EF || EF.call(pF, "slotRequested", VF), null === pF || void 0 === pF || null === (ZF = pF.addEventListener) || void 0 === ZF || ZF.call(pF, "slotRenderEnded", UF)
        }))),
        pF = setInterval((() => {
          LF.send()
        }), 3e5),
        uF = (0, AF.onFlushingClientAnalyticsEvents)((() => {
          LF.send()
        }));
      return () => {
        EF || (EF = !0, ZF(), clearInterval(pF), uF(), LF.send())
      }
    }
    var MF = yF(7606),
      wF = yF(7613),
      aF = yF(2349);
    const RF = "data-preroll-unseen";

    function qF() {
      const FF = document.getElementById(MF.j);
      if (null === FF) return () => {};
      let LF = !1,
        yF = null;
      const EF = () => {
          if (LF) return;
          ! function(FF) {
            const LF = FF.ownerDocument.defaultView;
            if (null === LF) return;
            const yF = (FF, EF) => {
              const VF = EF * (0, wF.g)(FF, LF),
                UF = VF < wF.j;
              UF !== FF.hasAttribute(RF) && (UF ? FF.setAttribute(RF, "") : FF.removeAttribute(RF));
              for (const LF of FF.children) yF(LF, VF)
            };
            yF(FF, 1)
          }(FF);
          const VF = null !== FF.firstElementChild && function() {
            if ((0, aF.g)()) return !0;
            const FF = (0, aF.d)();
            return null !== FF && performance.now() - FF.endedAt < 5e3
          }();
          VF && null === yF ? yF = setInterval(EF, 250) : VF || null === yF || (clearInterval(yF), yF = null)
        },
        VF = new MutationObserver(EF);
      return VF.observe(FF, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, aF.n)(EF), EF(), () => {
        LF = !0, VF.disconnect(), null !== yF && clearInterval(yF)
      }
    }
    var gF = yF(784),
      fF = yF(113);
    const tF = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      XF = MF.q;
    class kF extends EF.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = tF, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, ZF.canonicaliseZonesWhenIdle)(tF), (0, pF.setUpGtag)({
            tcfCmp: !0
          }), qF(), await (0, UF.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void HF(window.__tcfapi);
            let FF = 0;
            const LF = window.setInterval((() => {
              FF++;
              const yF = window.__tcfapi;
              yF ? (window.clearInterval(LF), HF(yF)) : FF >= 150 && window.clearInterval(LF)
            }), 200)
          }(), QF(), "bloxd" === gF.siteUsed && (0, VF.f)() && "1" === fF.currentUrl.getSearchParam("hash") && yF.e(342).then((() => yF(44035))).then((FF => {
            let {
              startVenatusHashedEmailId: LF
            } = FF;
            LF()
          })).catch((FF => {
            console.error("AD: Failed to load the hashed email ID:", FF)
          })), new kF
      }
      playRewarded(FF, LF) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const yF = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: yF
            })
          })), window.adStartSoPause(FF, {
            onFailCb: LF
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), LF()
      }
      playVideoAd(FF, LF) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (LF ? ` (alias: ${LF})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: LF
          })
        })), window.adStartSoPause(FF)) : (FF(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(FF) {
        return (0, MF.d)(FF)
      }
      isVideoAdLayerShowing() {
        const FF = document.getElementById(MF.j);
        return null !== FF && FF.childElementCount > 0 && "none" !== getComputedStyle(FF).display
      }
      clearUnseenVideoAd() {
        const FF = document.getElementById(MF.j);
        if (null === FF) return;
        const LF = () => {
          null !== FF.firstChild && FF.replaceChildren(), "none" !== FF.style.display && (FF.style.display = "none")
        };
        LF(), this.stopKeepingCleared();
        const yF = new MutationObserver(LF);
        yF.observe(FF, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const EF = setTimeout((() => {
          this.stopKeepingCleared()
        }), XF);
        this.stopKeepingCleared = () => {
          yF.disconnect(), clearTimeout(EF), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(FF) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: LF,
          alias: yF
        } = FF;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: LF,
            alias: yF
          })
        })), console.log("AD: Requested aip banner", document.getElementById(FF.divId), yF ? `(alias: ${yF})` : "")
      }
      clearBanner(FF) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(FF.divId)
        })), console.log(`AD: Clearing aip banner ad ${FF.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(FF, LF) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(FF.divId, LF)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(FF, LF) {
            LF.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7606: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => QF,
      g: () => rF,
      j: () => VF,
      k: () => AF,
      o: () => UF,
      q: () => eF
    });
    var EF = yF(7613);
    const VF = "preroll",
      UF = "data-preroll-waiting",
      ZF = 1e4,
      pF = /click the play icon/i,
      uF = 200;
    let HF = 0,
      NF = null;

    function rF() {
      return {
        waiting: HF > 0,
        newest: NF
      }
    }

    function AF() {
      const FF = document.getElementById(VF);
      return null === FF ? null : CF(FF).filter(JF).map((FF => ({
        width: FF.clientWidth,
        height: FF.clientHeight,
        state: FF.ended ? "ended" : GF(FF) ? "playing" : "paused",
        playedS: FF.currentTime
      })))
    }

    function CF(FF) {
      const LF = [...FF.querySelectorAll("video")];
      for (const yF of FF.querySelectorAll("iframe")) {
        let FF = null;
        try {
          FF = yF.contentDocument
        } catch {}
        null !== FF && LF.push(...CF(FF))
      }
      return LF
    }

    function JF(FF) {
      return FF.clientWidth > 1 && FF.clientHeight > 1
    }

    function GF(FF) {
      return !FF.paused && FF.currentTime > 0
    }
    const eF = 6e4,
      bF = 1e3,
      vF = 5e3;

    function QF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eF;
      const rF = document.getElementById(VF);
      if (null === rF) return FF(!0), () => {};
      const AF = {
        opened: null,
        shown: null
      };
      NF = AF;
      let QF = !1;
      const MF = FF => {
        QF || (QF = !0, AF.opened = {
          why: FF,
          at: performance.now()
        }, clearTimeout(zF), HF--, 0 === HF && rF.removeAttribute(UF))
      };
      let wF = !1;
      const aF = LF => {
          if (wF) return;
          wF = !0, clearInterval(IF), clearTimeout(BF), nF.disconnect(), gF.clear();
          for (const FF of KF) FF.removeEventListener("resize", WF);
          window.removeEventListener("orientationchange", WF), XF.abort();
          const yF = QF;
          MF(LF), "ended" !== LF && (yF && (AF.shown = {
            why: LF,
            at: performance.now()
          }), FF(!0))
        },
        RF = new WeakSet,
        qF = new WeakSet,
        gF = new Set,
        fF = FF => {
          nF.observe(FF, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        tF = new WeakSet,
        XF = new AbortController,
        kF = FF => {
          if (wF) return;
          tF.has(FF) || (tF.add(FF), FF.addEventListener("load", (() => {
            kF(FF)
          }), {
            signal: XF.signal
          }));
          let LF = null;
          try {
            LF = FF.contentDocument
          } catch {}
          if (null !== LF && !gF.has(LF)) {
            gF.add(LF), fF(LF);
            for (const FF of LF.querySelectorAll("iframe")) kF(FF)
          }
        },
        PF = FF => {
          let LF = !1;
          for (const VF of FF) {
            var yF;
            "characterData" === VF.type && pF.test(null !== (yF = VF.target.textContent) && void 0 !== yF ? yF : "") && (LF = !0), "attributes" === VF.type && (null === VF.oldValue || VF.target.hasAttribute("autoplay") || RF.add(VF.target));
            for (const FF of VF.addedNodes) {
              var EF;
              if (pF.test(null !== (EF = FF.textContent) && void 0 !== EF ? EF : "") && (LF = !0), "IFRAME" === FF.nodeName) kF(FF);
              else if (FF.nodeType === Node.ELEMENT_NODE)
                for (const LF of FF.querySelectorAll("iframe")) kF(LF)
            }
          }
          LF && aF("clickToPlay")
        },
        nF = new MutationObserver(PF);
      fF(rF);
      for (const EF of rF.querySelectorAll("iframe")) kF(EF);
      HF++, rF.setAttribute(UF, "");
      const IF = setInterval((() => {
        if (PF(nF.takeRecords()), !wF) {
          for (const FF of rF.querySelectorAll("iframe")) kF(FF);
          if ((0, EF.c)(rF)) aF("frame");
          else
            for (const FF of CF(rF))
              if (FF.autoplay ? qF.add(FF) : qF.has(FF) && RF.add(FF), JF(FF) && (GF(FF) || RF.has(FF) && !FF.autoplay)) return void aF("video")
        }
      }), uF);
      let DF = -1 / 0;
      const WF = () => {
          DF = Date.now()
        },
        KF = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const EF of KF) EF.addEventListener("resize", WF);
      window.addEventListener("orientationchange", WF);
      const cF = Date.now(),
        mF = cF + LF + vF,
        hF = () => {
          const LF = DF + bF - Date.now();
          LF > 0 && Date.now() < mF ? zF = setTimeout(hF, Math.min(LF, mF - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-cF)/1e3}s, letting it take clicks`), MF("bound"), FF(!1))
        };
      let zF = setTimeout(hF, LF);
      const BF = setTimeout((() => {
        aF("ended")
      }), Math.max(LF, yF));
      return () => {
        aF("ended")
      }
    }
  },
  7613: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => UF,
      j: () => EF
    });
    const EF = .05,
      VF = .25;

    function UF(FF, LF) {
      const yF = Number.parseFloat(LF.getComputedStyle(FF).opacity);
      return Number.isNaN(yF) ? 1 : yF
    }

    function ZF(FF, LF, yF) {
      let EF = 1,
        VF = FF;
      for (; null !== VF;) EF *= UF(VF, yF), VF = VF === LF ? null : VF.parentElement;
      return EF
    }

    function pF(FF) {
      const LF = FF.ownerDocument.defaultView;
      if (null === LF) return !1;
      const yF = LF.innerWidth * LF.innerHeight * VF;
      for (const VF of FF.querySelectorAll("iframe")) {
        var UF;
        if (!(VF.clientWidth * VF.clientHeight < yF || !1 === (null === (UF = VF.checkVisibility) || void 0 === UF ? void 0 : UF.call(VF, {
            visibilityProperty: !0
          }))) && ZF(VF, FF, LF) >= EF) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);