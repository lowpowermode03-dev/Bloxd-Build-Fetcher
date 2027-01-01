export const id = 110;
export const ids = [110];
export const modules = {
  11532: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      AdinPlaySdkAdaptor: () => qC
    });
    var IC = zC(1814),
      wC = zC(150),
      cC = zC(1519),
      gC = zC(994),
      yC = zC(6526),
      kC = zC(6533);

    function GC(CC) {
      const FC = "useractioncomplete" === CC.eventStatus || "tcloaded" === CC.eventStatus && !!CC.tcString;
      return CC.gdprApplies && FC ? kC.c.every((FC => !0 === CC.purpose.consents[FC])) : null
    }

    function vC(CC) {
      let FC = 0;
      CC("addEventListener", 2, ((CC, zC) => {
        if (!zC) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === CC.gdprApplies && (0, yC.noteNoGdprChoiceComing)();
        const IC = GC(CC);
        if (null === IC) return;
        const wC = ++FC;
        if (!IC) return void(0, yC.updateAnalyticsConsent)(!1);
        const cC = window.__tcfapi;
        cC ? cC("getNonIABVendorConsents", 2, ((CC, zC) => {
          var IC;
          wC === FC && (0, yC.updateAnalyticsConsent)(zC && !0 === (null === (IC = CC.nonIabVendorConsents) || void 0 === IC ? void 0 : IC[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }

    function pC() {
      if (window.__tcfapi) return void vC(window.__tcfapi);
      let CC = 0;
      const FC = window.setInterval((() => {
        CC++;
        const zC = window.__tcfapi;
        zC ? (window.clearInterval(FC), vC(zC)) : CC >= 150 && window.clearInterval(FC)
      }), 200)
    }
    var nC = zC(984),
      MC = zC(6860),
      NC = zC(2044);

    function iC(CC) {
      const FC = Array.isArray(CC) ? CC.flat(2)[0] : void 0;
      if ("string" !== typeof FC) return "";
      const zC = FC.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return nC.r.test(zC) ? zC : ""
    }

    function tC(CC) {
      return "number" === typeof CC && Number.isSafeInteger(CC) && CC >= 0 ? CC : 0
    }

    function JC(CC) {
      var FC, zC, IC;
      const wC = "string" === typeof CC ? CC : "",
        cC = "" === wC ? null : null !== (FC = null === (zC = document.getElementById(wC)) || void 0 === zC ? void 0 : zC.closest(`[${MC.f}]`)) && void 0 !== FC ? FC : null,
        gC = null !== (IC = null === cC || void 0 === cC ? void 0 : cC.getAttribute(MC.f)) && void 0 !== IC ? IC : "";
      return {
        placement: nC.t.test(gC) ? gC : "",
        adUnit: ((null === cC || void 0 === cC ? void 0 : cC.id) || wC).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, nC.ob)
      }
    }
    class fC {
      constructor() {
        this.counts = new Map
      }
      add(CC) {
        const FC = JSON.stringify(CC),
          zC = this.counts.get(FC);
        void 0 === zC ? (this.counts.set(FC, {
          count: CC,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : zC.ads = Math.min(zC.ads + 1, nC.nb)
      }
      send() {
        for (const {
            count: CC,
            ads: FC
          }
          of this.counts.values())(0, NC.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...CC,
          count: FC
        });
        this.counts.clear()
      }
    }
    class UC {
      constructor() {
        this.domains = new WeakMap
      }
      requested(CC) {
        const FC = null === CC || void 0 === CC ? void 0 : CC.slot;
        var zC;
        "object" === typeof FC && null !== FC && this.domains.set(FC, iC(null === (zC = FC.getTargeting) || void 0 === zC ? void 0 : zC.call(FC, "hb_adomain")))
      }
      rendered(CC) {
        var FC;
        if ("object" !== typeof CC || null === CC) return "";
        const zC = this.domains.get(CC);
        return this.domains.delete(CC), null !== zC && void 0 !== zC ? zC : iC(null === (FC = CC.getTargeting) || void 0 === FC ? void 0 : FC.call(CC, "hb_adomain"))
      }
    }

    function SC(CC, FC, zC) {
      var IC, wC;
      !1 === (null === zC || void 0 === zC ? void 0 : zC.isEmpty) && CC.add({
        ...JC(null === (IC = zC.slot) || void 0 === IC || null === (wC = IC.getSlotElementId) || void 0 === wC ? void 0 : wC.call(IC)),
        source: "gpt",
        advertiserDomain: FC.rendered(zC.slot),
        gptAdvertiserId: tC(zC.advertiserId),
        gptOrderId: tC(zC.campaignId)
      })
    }

    function PC(CC, FC) {
      return zC => {
        try {
          FC(zC)
        } catch (IC) {
          console.error(`AD: couldn't count ${CC}`, IC)
        }
      }
    }

    function WC(CC, FC, zC) {
      let IC = 0,
        wC = null;
      const cC = () => {
        wC = null;
        const gC = FC();
        "function" === typeof(null === gC || void 0 === gC ? void 0 : gC.push) ? gC.push(zC): ++IC < 120 ? wC = setTimeout(cC, 1e3) : console.warn(`AD: no ${CC} to count ads from`)
      };
      return cC(), () => {
        null !== wC && clearTimeout(wC)
      }
    }

    function VC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const FC = new fC,
        zC = new UC;
      let IC = !1;
      const wC = PC("a GPT request", (CC => {
          zC.requested(CC)
        })),
        cC = PC("a GPT render", (CC => {
          IC || SC(FC, zC, CC)
        })),
        gC = WC("googletag.cmd", (() => {
          var FC;
          return null === (FC = CC.googletag) || void 0 === FC ? void 0 : FC.cmd
        }), PC("GPT's events: no listeners", (() => {
          var FC, zC, IC, gC;
          const yC = null === (FC = CC.googletag) || void 0 === FC || null === (zC = FC.pubads) || void 0 === zC ? void 0 : zC.call(FC);
          null === yC || void 0 === yC || null === (IC = yC.addEventListener) || void 0 === IC || IC.call(yC, "slotRequested", wC), null === yC || void 0 === yC || null === (gC = yC.addEventListener) || void 0 === gC || gC.call(yC, "slotRenderEnded", cC)
        }))),
        yC = setInterval((() => {
          FC.send()
        }), 3e5),
        kC = (0, NC.onFlushingClientAnalyticsEvents)((() => {
          FC.send()
        }));
      return () => {
        IC || (IC = !0, gC(), clearInterval(yC), kC(), FC.send())
      }
    }
    var aC = zC(8483),
      HC = zC(8485),
      RC = zC(2425);
    const OC = "data-preroll-unseen";

    function bC(CC) {
      const FC = CC.ownerDocument.defaultView;
      if (null === FC) return;
      const zC = (CC, IC) => {
        const wC = IC * (0, HC.e)(CC, FC),
          cC = wC < HC.i;
        cC !== CC.hasAttribute(OC) && (cC ? CC.setAttribute(OC, "") : CC.removeAttribute(OC));
        for (const FC of CC.children) zC(FC, wC)
      };
      zC(CC, 1)
    }

    function xC() {
      if ((0, RC.d)()) return !0;
      const CC = (0, RC.b)();
      return null !== CC && performance.now() - CC.endedAt < 5e3
    }

    function ZC() {
      const CC = document.getElementById(aC.h);
      if (null === CC) return () => {};
      let FC = !1,
        zC = null;
      const IC = () => {
          if (FC) return;
          bC(CC);
          const wC = null !== CC.firstElementChild && xC();
          wC && null === zC ? zC = setInterval(IC, 250) : wC || null === zC || (clearInterval(zC), zC = null)
        },
        wC = new MutationObserver(IC);
      return wC.observe(CC, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, RC.k)(IC), IC(), () => {
        FC = !0, wC.disconnect(), null !== zC && clearInterval(zC)
      }
    }
    var EC = zC(921),
      QC = zC(125);
    const DC = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      uC = aC.r;
    class qC extends IC.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = DC, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, gC.canonicaliseZonesWhenIdle)(DC), (0, yC.setUpGtag)({
          tcfCmp: !0
        }), ZC(), await (0, cC.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"), pC(), VC(), "bloxd" === EC.siteUsed && (0, wC.f)() && "1" === QC.currentUrl.getSearchParam("hash") && zC.e(350).then((() => zC(44665))).then((CC => {
          let {
            startVenatusHashedEmailId: FC
          } = CC;
          FC()
        })).catch((CC => {
          console.error("AD: Failed to load the hashed email ID:", CC)
        })), new qC
      }
      playRewarded(CC, FC) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const zC = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: zC
            })
          })), window.adStartSoPause(CC, {
            onFailCb: FC
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), FC()
      }
      playVideoAd(CC, FC) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (FC ? ` (alias: ${FC})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: FC
          })
        })), window.adStartSoPause(CC)) : (CC(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(CC) {
        return (0, aC.d)(CC)
      }
      isVideoAdLayerShowing() {
        const CC = document.getElementById(aC.h);
        return null !== CC && CC.childElementCount > 0 && "none" !== getComputedStyle(CC).display
      }
      clearUnseenVideoAd() {
        const CC = document.getElementById(aC.h);
        if (null === CC) return;
        const FC = () => {
          null !== CC.firstChild && CC.replaceChildren(), "none" !== CC.style.display && (CC.style.display = "none")
        };
        FC(), this.stopKeepingCleared();
        const zC = new MutationObserver(FC);
        zC.observe(CC, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const IC = setTimeout((() => {
          this.stopKeepingCleared()
        }), uC);
        this.stopKeepingCleared = () => {
          zC.disconnect(), clearTimeout(IC), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(CC) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: FC,
          alias: zC
        } = CC;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: FC,
            alias: zC
          })
        })), console.log("AD: Requested aip banner", document.getElementById(CC.divId), zC ? `(alias: ${zC})` : "")
      }
      clearBanner(CC) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(CC.divId)
        })), console.log(`AD: Clearing aip banner ad ${CC.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(CC, FC) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(CC.divId, FC)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(CC, FC) {
            FC.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8483: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => UC,
      f: () => pC,
      h: () => wC,
      j: () => nC,
      n: () => cC,
      r: () => tC
    });
    var IC = zC(8485);
    const wC = "preroll",
      cC = "data-preroll-waiting",
      gC = 1e4,
      yC = /click the play icon/i,
      kC = 200;
    let GC = 0,
      vC = null;

    function pC() {
      return {
        waiting: GC > 0,
        newest: vC
      }
    }

    function nC() {
      const CC = document.getElementById(wC);
      return null === CC ? null : MC(CC).filter(NC).map((CC => ({
        width: CC.clientWidth,
        height: CC.clientHeight,
        state: CC.ended ? "ended" : iC(CC) ? "playing" : "paused",
        playedS: CC.currentTime
      })))
    }

    function MC(CC) {
      const FC = [...CC.querySelectorAll("video")];
      for (const zC of CC.querySelectorAll("iframe")) {
        let CC = null;
        try {
          CC = zC.contentDocument
        } catch {}
        null !== CC && FC.push(...MC(CC))
      }
      return FC
    }

    function NC(CC) {
      return CC.clientWidth > 1 && CC.clientHeight > 1
    }

    function iC(CC) {
      return !CC.paused && CC.currentTime > 0
    }
    const tC = 6e4,
      JC = 1e3,
      fC = 5e3;

    function UC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gC,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tC;
      const pC = document.getElementById(wC);
      if (null === pC) return CC(!0), () => {};
      const nC = {
        opened: null,
        shown: null
      };
      vC = nC;
      let UC = !1;
      const SC = CC => {
        UC || (UC = !0, nC.opened = {
          why: CC,
          at: performance.now()
        }, clearTimeout(BC), GC--, 0 === GC && pC.removeAttribute(cC))
      };
      let PC = !1;
      const WC = FC => {
          if (PC) return;
          PC = !0, clearInterval(QC), clearTimeout(XC), EC.disconnect(), HC.clear();
          for (const CC of qC) CC.removeEventListener("resize", uC);
          window.removeEventListener("orientationchange", uC), bC.abort();
          const zC = UC;
          SC(FC), "ended" !== FC && (zC && (nC.shown = {
            why: FC,
            at: performance.now()
          }), CC(!0))
        },
        VC = new WeakSet,
        aC = new WeakSet,
        HC = new Set,
        RC = CC => {
          EC.observe(CC, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        OC = new WeakSet,
        bC = new AbortController,
        xC = CC => {
          if (PC) return;
          OC.has(CC) || (OC.add(CC), CC.addEventListener("load", (() => {
            xC(CC)
          }), {
            signal: bC.signal
          }));
          let FC = null;
          try {
            FC = CC.contentDocument
          } catch {}
          if (null !== FC && !HC.has(FC)) {
            HC.add(FC), RC(FC);
            for (const CC of FC.querySelectorAll("iframe")) xC(CC)
          }
        },
        ZC = CC => {
          let FC = !1;
          for (const wC of CC) {
            var zC;
            "characterData" === wC.type && yC.test(null !== (zC = wC.target.textContent) && void 0 !== zC ? zC : "") && (FC = !0), "attributes" === wC.type && (null === wC.oldValue || wC.target.hasAttribute("autoplay") || VC.add(wC.target));
            for (const CC of wC.addedNodes) {
              var IC;
              if (yC.test(null !== (IC = CC.textContent) && void 0 !== IC ? IC : "") && (FC = !0), "IFRAME" === CC.nodeName) xC(CC);
              else if (CC.nodeType === Node.ELEMENT_NODE)
                for (const FC of CC.querySelectorAll("iframe")) xC(FC)
            }
          }
          FC && WC("clickToPlay")
        },
        EC = new MutationObserver(ZC);
      RC(pC);
      for (const IC of pC.querySelectorAll("iframe")) xC(IC);
      GC++, pC.setAttribute(cC, "");
      const QC = setInterval((() => {
        if (ZC(EC.takeRecords()), !PC) {
          for (const CC of pC.querySelectorAll("iframe")) xC(CC);
          if ((0, IC.b)(pC)) WC("frame");
          else
            for (const CC of MC(pC))
              if (CC.autoplay ? aC.add(CC) : aC.has(CC) && VC.add(CC), NC(CC) && (iC(CC) || VC.has(CC) && !CC.autoplay)) return void WC("video")
        }
      }), kC);
      let DC = -1 / 0;
      const uC = () => {
          DC = Date.now()
        },
        qC = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const IC of qC) IC.addEventListener("resize", uC);
      window.addEventListener("orientationchange", uC);
      const dC = Date.now(),
        hC = dC + FC + fC,
        TC = () => {
          const FC = DC + JC - Date.now();
          FC > 0 && Date.now() < hC ? BC = setTimeout(TC, Math.min(FC, hC - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-dC)/1e3}s, letting it take clicks`), SC("bound"), CC(!1))
        };
      let BC = setTimeout(TC, FC);
      const XC = setTimeout((() => {
        WC("ended")
      }), Math.max(FC, zC));
      return () => {
        WC("ended")
      }
    }
  },
  8485: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      e: () => cC,
      i: () => IC
    });
    const IC = .05,
      wC = .25;

    function cC(CC, FC) {
      const zC = Number.parseFloat(FC.getComputedStyle(CC).opacity);
      return Number.isNaN(zC) ? 1 : zC
    }

    function gC(CC, FC, zC) {
      let IC = 1,
        wC = CC;
      for (; null !== wC;) IC *= cC(wC, zC), wC = wC === FC ? null : wC.parentElement;
      return IC
    }

    function yC(CC) {
      const FC = CC.ownerDocument.defaultView;
      if (null === FC) return !1;
      const zC = FC.innerWidth * FC.innerHeight * wC;
      for (const wC of CC.querySelectorAll("iframe")) {
        var cC;
        if (!(wC.clientWidth * wC.clientHeight < zC || !1 === (null === (cC = wC.checkVisibility) || void 0 === cC ? void 0 : cC.call(wC, {
            visibilityProperty: !0
          }))) && gC(wC, CC, FC) >= IC) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);