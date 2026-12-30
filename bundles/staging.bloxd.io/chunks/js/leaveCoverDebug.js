export const id = 55;
export const ids = [55];
export const modules = {
  8358: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      HOTBAR_SELECTOR: () => LK,
      POINTER_MARGIN_PX: () => gK,
      RECHECK_MS: () => qK,
      iframeHost: () => hK,
      isNear: () => MK,
      leaveCoverLine: () => CK,
      overlaps: () => JK,
      resetLeaveCoverDebugForTest: () => fK,
      startLeaveCoverDebug: () => oK,
      startLeaveCoverProbe: () => eK,
      whereIs: () => bK
    });
    var pK = iK(8362),
      aK = iK(2373),
      AK = iK(8369),
      XK = iK(2440);
    const VK = 80;

    function rK(KK) {
      const wK = KK.trim().replace(/[\s=]+/g, ".").slice(0, VK);
      return "" === wK ? "-" : wK
    }

    function QK(KK) {
      const wK = Number.parseFloat(KK.opacity);
      return Number.isNaN(wK) ? 1 : wK
    }

    function WK(KK, wK) {
      return String(Number(KK.toFixed(wK)))
    }
    const UK = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function vK(KK, wK) {
      const iK = wK.getComputedStyle(KK);
      let pK = QK(iK);
      for (let aK = KK.parentElement; null !== aK; aK = aK.parentElement) pK *= QK(wK.getComputedStyle(aK));
      return {
        opacity: `${rK(iK.opacity)}/${WK(pK,2)}`,
        visibility: rK(iK.visibility),
        display: rK(iK.display)
      }
    }

    function sK(KK) {
      const wK = KK.getBoundingClientRect();
      return `${Math.round(wK.width)}x${Math.round(wK.height)}`
    }

    function jK() {
      if ((0, XK.f)()) return "showing";
      const KK = (0, XK.d)();
      return null === KK ? "-" : RK(KK.endedAt)
    }

    function tK() {
      const KK = (0, XK.t)();
      return null === KK ? "-" : WK(KK / 1e3, 1)
    }

    function RK(KK) {
      return WK(Math.max(0, performance.now() - KK) / 1e3, 1)
    }

    function cK() {
      const {
        waiting: KK,
        newest: wK
      } = (0, AK.g)();
      if (KK) return "waiting";
      if (null === wK || null === wK.opened) return "-";
      const iK = `${wK.opened.why}.${RK(wK.opened.at)}`;
      return null === wK.shown ? iK : `${iK}>${wK.shown.why}.${RK(wK.shown.at)}`
    }
    const PK = 3;

    function uK() {
      const KK = (0, AK.m)();
      if (null === KK) return "-";
      if (0 === KK.length) return "none";
      const wK = KK.slice(0, PK).map((KK => `${KK.width}x${KK.height}.${KK.state}.${WK(KK.playedS,1)}`)),
        iK = KK.length - wK.length;
      return wK.join("+") + (iK > 0 ? `+${iK}more` : "")
    }

    function YK(KK) {
      const wK = KK.getElementById(AK.j),
        iK = KK.defaultView;
      if (null === wK || null === iK) return "-";
      const pK = vK(wK, iK),
        aK = rK(iK.getComputedStyle(wK).pointerEvents || "auto"),
        XK = wK.hasAttribute(AK.p) ? ".waiting" : "";
      return `${sK(wK)}.${pK.display}.${pK.visibility}.${pK.opacity}.${aK}${XK}`
    }
    const qK = 2e3,
      gK = 32,
      IK = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      LK = ".HotBarContainer",
      HK = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function hK(KK, wK) {
      const iK = KK.getAttribute("src");
      if (null === iK || "" === iK.trim()) return "none";
      try {
        const KK = new URL(iK, wK);
        return "http:" === KK.protocol || "https:" === KK.protocol ? KK.hostname : KK.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function NK(KK) {
      const wK = KK.closest(`#${AK.j}`);
      return null === wK ? "no" : wK === KK ? "self" : "inside"
    }

    function bK(KK, wK) {
      return null !== KK.closest(IK) ? "banner" : null !== wK && wK.contains(KK) ? "app" : "body"
    }

    function CK(KK, wK, iK, pK, aK) {
      var AK, XK, VK;
      if (null === KK || function(KK, wK, iK) {
          return KK === wK || wK.contains(KK) || "hotbar" === iK && null !== KK.closest(HK)
        }(KK, wK, aK)) return null;
      const QK = KK.ownerDocument.defaultView,
        WK = null === QK || void 0 === QK ? void 0 : QK.getComputedStyle(KK),
        RK = null === QK ? UK : vK(KK, QK),
        PK = "IFRAME" === KK.tagName ? KK : KK.contains(wK) ? null : KK.querySelector("iframe"),
        qK = null === PK || null === QK ? UK : vK(PK, QK);
      var gK;
      return `${aK} covered ${[["trigger",pK],["where",bK(KK,iK)],["tag",KK.tagName.toLowerCase()],["id",rK(KK.id)],["class",rK(null!==(AK=KK.getAttribute("class"))&&void 0!==AK?AK:"")],["z",rK(null!==(XK=null===WK||void 0===WK?void 0:WK.zIndex)&&void 0!==XK?XK:"")],["position",rK(null!==(VK=null===WK||void 0===WK?void 0:WK.position)&&void 0!==VK?VK:"")],["size",sK(KK)],["iframe",null===PK?"-":rK(hK(PK,KK.ownerDocument.baseURI))],["preroll",NK(KK)],["opacity",RK.opacity],["visibility",RK.visibility],["display",RK.display],["frameSize",null===PK?"-":sK(PK)],["frameOpacity",qK.opacity],["frameVisibility",qK.visibility],["frameDisplay",qK.display],...(gK=KK.ownerDocument,[["adEndedAgo",jK()],["adRequestedAgo",tK()],["gate",cK()],["adVideo",uK()],["prerollLayer",YK(gK)]])].map((KK=>{let[wK,iK]=KK;return`${wK}=${iK}`})).join(" ")}`
    }

    function DK(KK) {
      const wK = KK.getBoundingClientRect();
      return 0 === wK.width || 0 === wK.height ? null : {
        x: wK.left + wK.width / 2,
        y: wK.top + wK.height / 2
      }
    }

    function JK(KK, wK) {
      const iK = KK.getBoundingClientRect(),
        pK = wK.getBoundingClientRect();
      return Math.max(iK.left, pK.left) < Math.min(iK.right, pK.right) && Math.max(iK.top, pK.top) < Math.min(iK.bottom, pK.bottom)
    }

    function MK(KK, wK, iK, pK) {
      const aK = KK.getBoundingClientRect();
      return wK >= aK.left - pK && wK <= aK.right + pK && iK >= aK.top - pK && iK <= aK.bottom + pK
    }

    function OK(KK) {
      (0, aK.l)("leavecover", KK)
    }
    const dK = new Set;

    function fK() {
      dK.clear()
    }

    function eK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OK;
      const pK = KK.ownerDocument,
        aK = pK.defaultView;
      if (null === aK) return () => {};
      const AK = (KK, wK, aK, AK) => {
          if (null === KK) return;
          const XK = pK.getElementById("root"),
            VK = `${AK}.${bK(KK,XK)}`,
            rK = CK(KK, wK, XK, aK, AK);
          null === rK || dK.has(VK) || (dK.add(VK), iK(rK))
        },
        XK = iK => {
          const aK = KK.isConnected ? DK(KK) : null;
          null !== aK && AK(pK.elementFromPoint(aK.x, aK.y), KK, iK, wK)
        };
      let VK = null;
      const rK = KK => {
          VK = {
            x: KK.clientX,
            y: KK.clientY
          }
        },
        QK = "inventory" === wK || "chest" === wK,
        WK = (KK, wK, iK) => {
          const pK = DK(wK),
            aK = null !== pK && MK(KK, pK.x, pK.y, 0),
            XK = VK,
            rK = null !== XK && MK(wK, XK.x, XK.y, gK);
          JK(KK, wK) && (aK || rK) && AK(KK, wK, "blurIframe", iK)
        };
      let UK = null;
      const vK = () => {
          UK = setTimeout((() => {
            UK = null;
            const iK = pK.activeElement;
            if ("IFRAME" !== (null === iK || void 0 === iK ? void 0 : iK.tagName) || !KK.isConnected) return;
            WK(iK, KK, wK);
            const aK = QK ? pK.querySelector(LK) : null;
            null !== aK && WK(iK, aK, "hotbar")
          }), 0)
        },
        sK = aK.requestAnimationFrame((() => {
          XK("open")
        })),
        jK = setTimeout((() => {
          XK("recheck")
        }), qK),
        tK = QK ? KK => {
          rK(KK);
          const wK = pK.querySelector(LK);
          null !== wK && MK(wK, KK.clientX, KK.clientY, 0) && AK(pK.elementFromPoint(KK.clientX, KK.clientY), wK, "pointerup" === KK.type ? "pointerup" : "pointerdown", "hotbar")
        } : rK;
      return aK.addEventListener("pointermove", rK, {
        capture: !0,
        passive: !0
      }), aK.addEventListener("pointerdown", tK, {
        capture: !0,
        passive: !0
      }), aK.addEventListener("pointerup", tK, {
        capture: !0,
        passive: !0
      }), aK.addEventListener("blur", vK), () => {
        aK.cancelAnimationFrame(sK), clearTimeout(jK), null !== UK && clearTimeout(UK), aK.removeEventListener("pointermove", rK, {
          capture: !0
        }), aK.removeEventListener("pointerdown", tK, {
          capture: !0
        }), aK.removeEventListener("pointerup", tK, {
          capture: !0
        }), aK.removeEventListener("blur", vK)
      }
    }

    function oK() {
      (0, pK.e)(((KK, wK) => eK(KK, wK)))
    }
  },
  8362: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK() {
      return pK
    }
  },
  8369: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => uK,
      g: () => UK,
      j: () => aK,
      m: () => vK,
      p: () => AK,
      q: () => RK
    });
    var pK = iK(8378);
    const aK = "preroll",
      AK = "data-preroll-waiting",
      XK = 1e4,
      VK = /click the play icon/i,
      rK = 200;
    let QK = 0,
      WK = null;

    function UK() {
      return {
        waiting: QK > 0,
        newest: WK
      }
    }

    function vK() {
      const KK = document.getElementById(aK);
      return null === KK ? null : sK(KK).filter(jK).map((KK => ({
        width: KK.clientWidth,
        height: KK.clientHeight,
        state: KK.ended ? "ended" : tK(KK) ? "playing" : "paused",
        playedS: KK.currentTime
      })))
    }

    function sK(KK) {
      const wK = [...KK.querySelectorAll("video")];
      for (const iK of KK.querySelectorAll("iframe")) {
        let KK = null;
        try {
          KK = iK.contentDocument
        } catch {}
        null !== KK && wK.push(...sK(KK))
      }
      return wK
    }

    function jK(KK) {
      return KK.clientWidth > 1 && KK.clientHeight > 1
    }

    function tK(KK) {
      return !KK.paused && KK.currentTime > 0
    }
    const RK = 6e4,
      cK = 1e3,
      PK = 5e3;

    function uK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RK;
      const UK = document.getElementById(aK);
      if (null === UK) return KK(!0), () => {};
      const vK = {
        opened: null,
        shown: null
      };
      WK = vK;
      let uK = !1;
      const YK = KK => {
        uK || (uK = !0, vK.opened = {
          why: KK,
          at: performance.now()
        }, clearTimeout(ZK), QK--, 0 === QK && UK.removeAttribute(AK))
      };
      let qK = !1;
      const gK = wK => {
          if (qK) return;
          qK = !0, clearInterval(MK), clearTimeout(xK), JK.disconnect(), HK.clear();
          for (const KK of fK) KK.removeEventListener("resize", dK);
          window.removeEventListener("orientationchange", dK), bK.abort();
          const iK = uK;
          YK(wK), "ended" !== wK && (iK && (vK.shown = {
            why: wK,
            at: performance.now()
          }), KK(!0))
        },
        IK = new WeakSet,
        LK = new WeakSet,
        HK = new Set,
        hK = KK => {
          JK.observe(KK, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        NK = new WeakSet,
        bK = new AbortController,
        CK = KK => {
          if (qK) return;
          NK.has(KK) || (NK.add(KK), KK.addEventListener("load", (() => {
            CK(KK)
          }), {
            signal: bK.signal
          }));
          let wK = null;
          try {
            wK = KK.contentDocument
          } catch {}
          if (null !== wK && !HK.has(wK)) {
            HK.add(wK), hK(wK);
            for (const KK of wK.querySelectorAll("iframe")) CK(KK)
          }
        },
        DK = KK => {
          let wK = !1;
          for (const aK of KK) {
            var iK;
            "characterData" === aK.type && VK.test(null !== (iK = aK.target.textContent) && void 0 !== iK ? iK : "") && (wK = !0), "attributes" === aK.type && (null === aK.oldValue || aK.target.hasAttribute("autoplay") || IK.add(aK.target));
            for (const KK of aK.addedNodes) {
              var pK;
              if (VK.test(null !== (pK = KK.textContent) && void 0 !== pK ? pK : "") && (wK = !0), "IFRAME" === KK.nodeName) CK(KK);
              else if (KK.nodeType === Node.ELEMENT_NODE)
                for (const wK of KK.querySelectorAll("iframe")) CK(wK)
            }
          }
          wK && gK("clickToPlay")
        },
        JK = new MutationObserver(DK);
      hK(UK);
      for (const pK of UK.querySelectorAll("iframe")) CK(pK);
      QK++, UK.setAttribute(AK, "");
      const MK = setInterval((() => {
        if (DK(JK.takeRecords()), !qK) {
          for (const KK of UK.querySelectorAll("iframe")) CK(KK);
          if ((0, pK.e)(UK)) gK("frame");
          else
            for (const KK of sK(UK))
              if (KK.autoplay ? LK.add(KK) : LK.has(KK) && IK.add(KK), jK(KK) && (tK(KK) || IK.has(KK) && !KK.autoplay)) return void gK("video")
        }
      }), rK);
      let OK = -1 / 0;
      const dK = () => {
          OK = Date.now()
        },
        fK = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const pK of fK) pK.addEventListener("resize", dK);
      window.addEventListener("orientationchange", dK);
      const eK = Date.now(),
        oK = eK + wK + PK,
        FK = () => {
          const wK = OK + cK - Date.now();
          wK > 0 && Date.now() < oK ? ZK = setTimeout(FK, Math.min(wK, oK - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-eK)/1e3}s, letting it take clicks`), YK("bound"), KK(!1))
        };
      let ZK = setTimeout(FK, wK);
      const xK = setTimeout((() => {
        gK("ended")
      }), Math.max(wK, iK));
      return () => {
        gK("ended")
      }
    }
  },
  8378: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      f: () => AK,
      g: () => pK
    });
    const pK = .05,
      aK = .25;

    function AK(KK, wK) {
      const iK = Number.parseFloat(wK.getComputedStyle(KK).opacity);
      return Number.isNaN(iK) ? 1 : iK
    }

    function XK(KK, wK, iK) {
      let pK = 1,
        aK = KK;
      for (; null !== aK;) pK *= AK(aK, iK), aK = aK === wK ? null : aK.parentElement;
      return pK
    }

    function VK(KK) {
      const wK = KK.ownerDocument.defaultView;
      if (null === wK) return !1;
      const iK = wK.innerWidth * wK.innerHeight * aK;
      for (const aK of KK.querySelectorAll("iframe")) {
        var AK;
        if (!(aK.clientWidth * aK.clientHeight < iK || !1 === (null === (AK = aK.checkVisibility) || void 0 === AK ? void 0 : AK.call(aK, {
            visibilityProperty: !0
          }))) && XK(aK, KK, wK) >= pK) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);