export const id = 53;
export const ids = [53];
export const modules = {
  7495: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      HOTBAR_SELECTOR: () => mI,
      POINTER_MARGIN_PX: () => CI,
      RECHECK_MS: () => dI,
      iframeHost: () => sI,
      isNear: () => OI,
      leaveCoverLine: () => lI,
      overlaps: () => DI,
      resetLeaveCoverDebugForTest: () => ZI,
      startLeaveCoverDebug: () => QI,
      startLeaveCoverProbe: () => jI,
      whereIs: () => FI
    });
    var AI = eI(7500),
      XI = eI(1615),
      aI = eI(7507),
      KI = eI(2265);
    const SI = 80;

    function fI(II) {
      const LI = II.trim().replace(/[\s=]+/g, ".").slice(0, SI);
      return "" === LI ? "-" : LI
    }

    function GI(II) {
      const LI = Number.parseFloat(II.opacity);
      return Number.isNaN(LI) ? 1 : LI
    }

    function uI(II, LI) {
      return String(Number(II.toFixed(LI)))
    }
    const yI = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function TI(II, LI) {
      const eI = LI.getComputedStyle(II);
      let AI = GI(eI);
      for (let XI = II.parentElement; null !== XI; XI = XI.parentElement) AI *= GI(LI.getComputedStyle(XI));
      return {
        opacity: `${fI(eI.opacity)}/${uI(AI,2)}`,
        visibility: fI(eI.visibility),
        display: fI(eI.display)
      }
    }

    function HI(II) {
      const LI = II.getBoundingClientRect();
      return `${Math.round(LI.width)}x${Math.round(LI.height)}`
    }

    function vI() {
      if ((0, KI.d)()) return "showing";
      const II = (0, KI.c)();
      return null === II ? "-" : JI(II.endedAt)
    }

    function cI() {
      const II = (0, KI.l)();
      return null === II ? "-" : uI(II / 1e3, 1)
    }

    function JI(II) {
      return uI(Math.max(0, performance.now() - II) / 1e3, 1)
    }

    function BI() {
      const {
        waiting: II,
        newest: LI
      } = (0, aI.f)();
      if (II) return "waiting";
      if (null === LI || null === LI.opened) return "-";
      const eI = `${LI.opened.why}.${JI(LI.opened.at)}`;
      return null === LI.shown ? eI : `${eI}>${LI.shown.why}.${JI(LI.shown.at)}`
    }
    const hI = 3;

    function pI() {
      const II = (0, aI.j)();
      if (null === II) return "-";
      if (0 === II.length) return "none";
      const LI = II.slice(0, hI).map((II => `${II.width}x${II.height}.${II.state}.${uI(II.playedS,1)}`)),
        eI = II.length - LI.length;
      return LI.join("+") + (eI > 0 ? `+${eI}more` : "")
    }

    function zI(II) {
      const LI = II.getElementById(aI.i),
        eI = II.defaultView;
      if (null === LI || null === eI) return "-";
      const AI = TI(LI, eI),
        XI = fI(eI.getComputedStyle(LI).pointerEvents || "auto"),
        KI = LI.hasAttribute(aI.m) ? ".waiting" : "";
      return `${HI(LI)}.${AI.display}.${AI.visibility}.${AI.opacity}.${XI}${KI}`
    }
    const dI = 2e3,
      CI = 32,
      wI = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      mI = ".HotBarContainer",
      UI = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function sI(II, LI) {
      const eI = II.getAttribute("src");
      if (null === eI || "" === eI.trim()) return "none";
      try {
        const II = new URL(eI, LI);
        return "http:" === II.protocol || "https:" === II.protocol ? II.hostname : II.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function WI(II) {
      const LI = II.closest(`#${aI.i}`);
      return null === LI ? "no" : LI === II ? "self" : "inside"
    }

    function FI(II, LI) {
      return null !== II.closest(wI) ? "banner" : null !== LI && LI.contains(II) ? "app" : "body"
    }

    function lI(II, LI, eI, AI, XI) {
      var aI, KI, SI;
      if (null === II || function(II, LI, eI) {
          return II === LI || LI.contains(II) || "hotbar" === eI && null !== II.closest(UI)
        }(II, LI, XI)) return null;
      const GI = II.ownerDocument.defaultView,
        uI = null === GI || void 0 === GI ? void 0 : GI.getComputedStyle(II),
        JI = null === GI ? yI : TI(II, GI),
        hI = "IFRAME" === II.tagName ? II : II.contains(LI) ? null : II.querySelector("iframe"),
        dI = null === hI || null === GI ? yI : TI(hI, GI);
      var CI;
      return `${XI} covered ${[["trigger",AI],["where",FI(II,eI)],["tag",II.tagName.toLowerCase()],["id",fI(II.id)],["class",fI(null!==(aI=II.getAttribute("class"))&&void 0!==aI?aI:"")],["z",fI(null!==(KI=null===uI||void 0===uI?void 0:uI.zIndex)&&void 0!==KI?KI:"")],["position",fI(null!==(SI=null===uI||void 0===uI?void 0:uI.position)&&void 0!==SI?SI:"")],["size",HI(II)],["iframe",null===hI?"-":fI(sI(hI,II.ownerDocument.baseURI))],["preroll",WI(II)],["opacity",JI.opacity],["visibility",JI.visibility],["display",JI.display],["frameSize",null===hI?"-":HI(hI)],["frameOpacity",dI.opacity],["frameVisibility",dI.visibility],["frameDisplay",dI.display],...(CI=II.ownerDocument,[["adEndedAgo",vI()],["adRequestedAgo",cI()],["gate",BI()],["adVideo",pI()],["prerollLayer",zI(CI)]])].map((II=>{let[LI,eI]=II;return`${LI}=${eI}`})).join(" ")}`
    }

    function nI(II) {
      const LI = II.getBoundingClientRect();
      return 0 === LI.width || 0 === LI.height ? null : {
        x: LI.left + LI.width / 2,
        y: LI.top + LI.height / 2
      }
    }

    function DI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = LI.getBoundingClientRect();
      return Math.max(eI.left, AI.left) < Math.min(eI.right, AI.right) && Math.max(eI.top, AI.top) < Math.min(eI.bottom, AI.bottom)
    }

    function OI(II, LI, eI, AI) {
      const XI = II.getBoundingClientRect();
      return LI >= XI.left - AI && LI <= XI.right + AI && eI >= XI.top - AI && eI <= XI.bottom + AI
    }

    function MI(II) {
      (0, XI.l)("leavecover", II)
    }
    const NI = new Set;

    function ZI() {
      NI.clear()
    }

    function jI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MI;
      const AI = II.ownerDocument,
        XI = AI.defaultView;
      if (null === XI) return () => {};
      const aI = (II, LI, XI, aI) => {
          if (null === II) return;
          const KI = AI.getElementById("root"),
            SI = `${aI}.${FI(II,KI)}`,
            fI = lI(II, LI, KI, XI, aI);
          null === fI || NI.has(SI) || (NI.add(SI), eI(fI))
        },
        KI = eI => {
          const XI = II.isConnected ? nI(II) : null;
          null !== XI && aI(AI.elementFromPoint(XI.x, XI.y), II, eI, LI)
        };
      let SI = null;
      const fI = II => {
          SI = {
            x: II.clientX,
            y: II.clientY
          }
        },
        GI = "inventory" === LI || "chest" === LI,
        uI = (II, LI, eI) => {
          const AI = nI(LI),
            XI = null !== AI && OI(II, AI.x, AI.y, 0),
            KI = SI,
            fI = null !== KI && OI(LI, KI.x, KI.y, CI);
          DI(II, LI) && (XI || fI) && aI(II, LI, "blurIframe", eI)
        };
      let yI = null;
      const TI = () => {
          yI = setTimeout((() => {
            yI = null;
            const eI = AI.activeElement;
            if ("IFRAME" !== (null === eI || void 0 === eI ? void 0 : eI.tagName) || !II.isConnected) return;
            uI(eI, II, LI);
            const XI = GI ? AI.querySelector(mI) : null;
            null !== XI && uI(eI, XI, "hotbar")
          }), 0)
        },
        HI = XI.requestAnimationFrame((() => {
          KI("open")
        })),
        vI = setTimeout((() => {
          KI("recheck")
        }), dI),
        cI = GI ? II => {
          fI(II);
          const LI = AI.querySelector(mI);
          null !== LI && OI(LI, II.clientX, II.clientY, 0) && aI(AI.elementFromPoint(II.clientX, II.clientY), LI, "pointerup" === II.type ? "pointerup" : "pointerdown", "hotbar")
        } : fI;
      return XI.addEventListener("pointermove", fI, {
        capture: !0,
        passive: !0
      }), XI.addEventListener("pointerdown", cI, {
        capture: !0,
        passive: !0
      }), XI.addEventListener("pointerup", cI, {
        capture: !0,
        passive: !0
      }), XI.addEventListener("blur", TI), () => {
        XI.cancelAnimationFrame(HI), clearTimeout(vI), null !== yI && clearTimeout(yI), XI.removeEventListener("pointermove", fI, {
          capture: !0
        }), XI.removeEventListener("pointerdown", cI, {
          capture: !0
        }), XI.removeEventListener("pointerup", cI, {
          capture: !0
        }), XI.removeEventListener("blur", TI)
      }
    }

    function QI() {
      (0, AI.e)(((II, LI) => jI(II, LI)))
    }
  },
  7500: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI() {
      return AI
    }
  },
  7507: (II, LI, eI) => {
    eI.d(LI, {
      e: () => pI,
      f: () => yI,
      i: () => XI,
      j: () => TI,
      m: () => aI,
      p: () => JI
    });
    var AI = eI(7516);
    const XI = "preroll",
      aI = "data-preroll-waiting",
      KI = 1e4,
      SI = /click the play icon/i,
      fI = 200;
    let GI = 0,
      uI = null;

    function yI() {
      return {
        waiting: GI > 0,
        newest: uI
      }
    }

    function TI() {
      const II = document.getElementById(XI);
      return null === II ? null : HI(II).filter(vI).map((II => ({
        width: II.clientWidth,
        height: II.clientHeight,
        state: II.ended ? "ended" : cI(II) ? "playing" : "paused",
        playedS: II.currentTime
      })))
    }

    function HI(II) {
      const LI = [...II.querySelectorAll("video")];
      for (const eI of II.querySelectorAll("iframe")) {
        let II = null;
        try {
          II = eI.contentDocument
        } catch {}
        null !== II && LI.push(...HI(II))
      }
      return LI
    }

    function vI(II) {
      return II.clientWidth > 1 && II.clientHeight > 1
    }

    function cI(II) {
      return !II.paused && II.currentTime > 0
    }
    const JI = 6e4,
      BI = 1e3,
      hI = 5e3;

    function pI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
      const yI = document.getElementById(XI);
      if (null === yI) return II(!0), () => {};
      const TI = {
        opened: null,
        shown: null
      };
      uI = TI;
      let pI = !1;
      const zI = II => {
        pI || (pI = !0, TI.opened = {
          why: II,
          at: performance.now()
        }, clearTimeout(VI), GI--, 0 === GI && yI.removeAttribute(aI))
      };
      let dI = !1;
      const CI = LI => {
          if (dI) return;
          dI = !0, clearInterval(OI), clearTimeout(EI), DI.disconnect(), UI.clear();
          for (const II of ZI) II.removeEventListener("resize", NI);
          window.removeEventListener("orientationchange", NI), FI.abort();
          const eI = pI;
          zI(LI), "ended" !== LI && (eI && (TI.shown = {
            why: LI,
            at: performance.now()
          }), II(!0))
        },
        wI = new WeakSet,
        mI = new WeakSet,
        UI = new Set,
        sI = II => {
          DI.observe(II, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        WI = new WeakSet,
        FI = new AbortController,
        lI = II => {
          if (dI) return;
          WI.has(II) || (WI.add(II), II.addEventListener("load", (() => {
            lI(II)
          }), {
            signal: FI.signal
          }));
          let LI = null;
          try {
            LI = II.contentDocument
          } catch {}
          if (null !== LI && !UI.has(LI)) {
            UI.add(LI), sI(LI);
            for (const II of LI.querySelectorAll("iframe")) lI(II)
          }
        },
        nI = II => {
          let LI = !1;
          for (const XI of II) {
            var eI;
            "characterData" === XI.type && SI.test(null !== (eI = XI.target.textContent) && void 0 !== eI ? eI : "") && (LI = !0), "attributes" === XI.type && (null === XI.oldValue || XI.target.hasAttribute("autoplay") || wI.add(XI.target));
            for (const II of XI.addedNodes) {
              var AI;
              if (SI.test(null !== (AI = II.textContent) && void 0 !== AI ? AI : "") && (LI = !0), "IFRAME" === II.nodeName) lI(II);
              else if (II.nodeType === Node.ELEMENT_NODE)
                for (const LI of II.querySelectorAll("iframe")) lI(LI)
            }
          }
          LI && CI("clickToPlay")
        },
        DI = new MutationObserver(nI);
      sI(yI);
      for (const AI of yI.querySelectorAll("iframe")) lI(AI);
      GI++, yI.setAttribute(aI, "");
      const OI = setInterval((() => {
        if (nI(DI.takeRecords()), !dI) {
          for (const II of yI.querySelectorAll("iframe")) lI(II);
          if ((0, AI.d)(yI)) CI("frame");
          else
            for (const II of HI(yI))
              if (II.autoplay ? mI.add(II) : mI.has(II) && wI.add(II), vI(II) && (cI(II) || wI.has(II) && !II.autoplay)) return void CI("video")
        }
      }), fI);
      let MI = -1 / 0;
      const NI = () => {
          MI = Date.now()
        },
        ZI = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const AI of ZI) AI.addEventListener("resize", NI);
      window.addEventListener("orientationchange", NI);
      const jI = Date.now(),
        QI = jI + LI + hI,
        iI = () => {
          const LI = MI + BI - Date.now();
          LI > 0 && Date.now() < QI ? VI = setTimeout(iI, Math.min(LI, QI - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-jI)/1e3}s, letting it take clicks`), zI("bound"), II(!1))
        };
      let VI = setTimeout(iI, LI);
      const EI = setTimeout((() => {
        CI("ended")
      }), Math.max(LI, eI));
      return () => {
        CI("ended")
      }
    }
  },
  7516: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => aI,
      j: () => AI
    });
    const AI = .05,
      XI = .25;

    function aI(II, LI) {
      const eI = Number.parseFloat(LI.getComputedStyle(II).opacity);
      return Number.isNaN(eI) ? 1 : eI
    }

    function KI(II, LI, eI) {
      let AI = 1,
        XI = II;
      for (; null !== XI;) AI *= aI(XI, eI), XI = XI === LI ? null : XI.parentElement;
      return AI
    }

    function SI(II) {
      const LI = II.ownerDocument.defaultView;
      if (null === LI) return !1;
      const eI = LI.innerWidth * LI.innerHeight * XI;
      for (const XI of II.querySelectorAll("iframe")) {
        var aI;
        if (!(XI.clientWidth * XI.clientHeight < eI || !1 === (null === (aI = XI.checkVisibility) || void 0 === aI ? void 0 : aI.call(XI, {
            visibilityProperty: !0
          }))) && KI(XI, II, LI) >= AI) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);