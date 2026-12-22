export const id = 53;
export const ids = [53];
export const modules = {
  7595: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      HOTBAR_SELECTOR: () => qF,
      POINTER_MARGIN_PX: () => aF,
      RECHECK_MS: () => wF,
      iframeHost: () => fF,
      isNear: () => IF,
      leaveCoverLine: () => kF,
      overlaps: () => nF,
      resetLeaveCoverDebugForTest: () => KF,
      startLeaveCoverDebug: () => mF,
      startLeaveCoverProbe: () => cF,
      whereIs: () => XF
    });
    var EF = yF(7601),
      VF = yF(1669),
      UF = yF(7606),
      ZF = yF(2349);
    const pF = 80;

    function uF(FF) {
      const LF = FF.trim().replace(/[\s=]+/g, ".").slice(0, pF);
      return "" === LF ? "-" : LF
    }

    function HF(FF) {
      const LF = Number.parseFloat(FF.opacity);
      return Number.isNaN(LF) ? 1 : LF
    }

    function NF(FF, LF) {
      return String(Number(FF.toFixed(LF)))
    }
    const rF = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function AF(FF, LF) {
      const yF = LF.getComputedStyle(FF);
      let EF = HF(yF);
      for (let VF = FF.parentElement; null !== VF; VF = VF.parentElement) EF *= HF(LF.getComputedStyle(VF));
      return {
        opacity: `${uF(yF.opacity)}/${NF(EF,2)}`,
        visibility: uF(yF.visibility),
        display: uF(yF.display)
      }
    }

    function CF(FF) {
      const LF = FF.getBoundingClientRect();
      return `${Math.round(LF.width)}x${Math.round(LF.height)}`
    }

    function JF() {
      if ((0, ZF.g)()) return "showing";
      const FF = (0, ZF.d)();
      return null === FF ? "-" : eF(FF.endedAt)
    }

    function GF() {
      const FF = (0, ZF.q)();
      return null === FF ? "-" : NF(FF / 1e3, 1)
    }

    function eF(FF) {
      return NF(Math.max(0, performance.now() - FF) / 1e3, 1)
    }

    function bF() {
      const {
        waiting: FF,
        newest: LF
      } = (0, UF.g)();
      if (FF) return "waiting";
      if (null === LF || null === LF.opened) return "-";
      const yF = `${LF.opened.why}.${eF(LF.opened.at)}`;
      return null === LF.shown ? yF : `${yF}>${LF.shown.why}.${eF(LF.shown.at)}`
    }
    const vF = 3;

    function QF() {
      const FF = (0, UF.k)();
      if (null === FF) return "-";
      if (0 === FF.length) return "none";
      const LF = FF.slice(0, vF).map((FF => `${FF.width}x${FF.height}.${FF.state}.${NF(FF.playedS,1)}`)),
        yF = FF.length - LF.length;
      return LF.join("+") + (yF > 0 ? `+${yF}more` : "")
    }

    function MF(FF) {
      const LF = FF.getElementById(UF.j),
        yF = FF.defaultView;
      if (null === LF || null === yF) return "-";
      const EF = AF(LF, yF),
        VF = uF(yF.getComputedStyle(LF).pointerEvents || "auto"),
        ZF = LF.hasAttribute(UF.o) ? ".waiting" : "";
      return `${CF(LF)}.${EF.display}.${EF.visibility}.${EF.opacity}.${VF}${ZF}`
    }
    const wF = 2e3,
      aF = 32,
      RF = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      qF = ".HotBarContainer",
      gF = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function fF(FF, LF) {
      const yF = FF.getAttribute("src");
      if (null === yF || "" === yF.trim()) return "none";
      try {
        const FF = new URL(yF, LF);
        return "http:" === FF.protocol || "https:" === FF.protocol ? FF.hostname : FF.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function tF(FF) {
      const LF = FF.closest(`#${UF.j}`);
      return null === LF ? "no" : LF === FF ? "self" : "inside"
    }

    function XF(FF, LF) {
      return null !== FF.closest(RF) ? "banner" : null !== LF && LF.contains(FF) ? "app" : "body"
    }

    function kF(FF, LF, yF, EF, VF) {
      var UF, ZF, pF;
      if (null === FF || function(FF, LF, yF) {
          return FF === LF || LF.contains(FF) || "hotbar" === yF && null !== FF.closest(gF)
        }(FF, LF, VF)) return null;
      const HF = FF.ownerDocument.defaultView,
        NF = null === HF || void 0 === HF ? void 0 : HF.getComputedStyle(FF),
        eF = null === HF ? rF : AF(FF, HF),
        vF = "IFRAME" === FF.tagName ? FF : FF.contains(LF) ? null : FF.querySelector("iframe"),
        wF = null === vF || null === HF ? rF : AF(vF, HF);
      var aF;
      return `${VF} covered ${[["trigger",EF],["where",XF(FF,yF)],["tag",FF.tagName.toLowerCase()],["id",uF(FF.id)],["class",uF(null!==(UF=FF.getAttribute("class"))&&void 0!==UF?UF:"")],["z",uF(null!==(ZF=null===NF||void 0===NF?void 0:NF.zIndex)&&void 0!==ZF?ZF:"")],["position",uF(null!==(pF=null===NF||void 0===NF?void 0:NF.position)&&void 0!==pF?pF:"")],["size",CF(FF)],["iframe",null===vF?"-":uF(fF(vF,FF.ownerDocument.baseURI))],["preroll",tF(FF)],["opacity",eF.opacity],["visibility",eF.visibility],["display",eF.display],["frameSize",null===vF?"-":CF(vF)],["frameOpacity",wF.opacity],["frameVisibility",wF.visibility],["frameDisplay",wF.display],...(aF=FF.ownerDocument,[["adEndedAgo",JF()],["adRequestedAgo",GF()],["gate",bF()],["adVideo",QF()],["prerollLayer",MF(aF)]])].map((FF=>{let[LF,yF]=FF;return`${LF}=${yF}`})).join(" ")}`
    }

    function PF(FF) {
      const LF = FF.getBoundingClientRect();
      return 0 === LF.width || 0 === LF.height ? null : {
        x: LF.left + LF.width / 2,
        y: LF.top + LF.height / 2
      }
    }

    function nF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = LF.getBoundingClientRect();
      return Math.max(yF.left, EF.left) < Math.min(yF.right, EF.right) && Math.max(yF.top, EF.top) < Math.min(yF.bottom, EF.bottom)
    }

    function IF(FF, LF, yF, EF) {
      const VF = FF.getBoundingClientRect();
      return LF >= VF.left - EF && LF <= VF.right + EF && yF >= VF.top - EF && yF <= VF.bottom + EF
    }

    function DF(FF) {
      (0, VF.i)("leavecover", FF)
    }
    const WF = new Set;

    function KF() {
      WF.clear()
    }

    function cF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DF;
      const EF = FF.ownerDocument,
        VF = EF.defaultView;
      if (null === VF) return () => {};
      const UF = (FF, LF, VF, UF) => {
          if (null === FF) return;
          const ZF = EF.getElementById("root"),
            pF = `${UF}.${XF(FF,ZF)}`,
            uF = kF(FF, LF, ZF, VF, UF);
          null === uF || WF.has(pF) || (WF.add(pF), yF(uF))
        },
        ZF = yF => {
          const VF = FF.isConnected ? PF(FF) : null;
          null !== VF && UF(EF.elementFromPoint(VF.x, VF.y), FF, yF, LF)
        };
      let pF = null;
      const uF = FF => {
          pF = {
            x: FF.clientX,
            y: FF.clientY
          }
        },
        HF = "inventory" === LF || "chest" === LF,
        NF = (FF, LF, yF) => {
          const EF = PF(LF),
            VF = null !== EF && IF(FF, EF.x, EF.y, 0),
            ZF = pF,
            uF = null !== ZF && IF(LF, ZF.x, ZF.y, aF);
          nF(FF, LF) && (VF || uF) && UF(FF, LF, "blurIframe", yF)
        };
      let rF = null;
      const AF = () => {
          rF = setTimeout((() => {
            rF = null;
            const yF = EF.activeElement;
            if ("IFRAME" !== (null === yF || void 0 === yF ? void 0 : yF.tagName) || !FF.isConnected) return;
            NF(yF, FF, LF);
            const VF = HF ? EF.querySelector(qF) : null;
            null !== VF && NF(yF, VF, "hotbar")
          }), 0)
        },
        CF = VF.requestAnimationFrame((() => {
          ZF("open")
        })),
        JF = setTimeout((() => {
          ZF("recheck")
        }), wF),
        GF = HF ? FF => {
          uF(FF);
          const LF = EF.querySelector(qF);
          null !== LF && IF(LF, FF.clientX, FF.clientY, 0) && UF(EF.elementFromPoint(FF.clientX, FF.clientY), LF, "pointerup" === FF.type ? "pointerup" : "pointerdown", "hotbar")
        } : uF;
      return VF.addEventListener("pointermove", uF, {
        capture: !0,
        passive: !0
      }), VF.addEventListener("pointerdown", GF, {
        capture: !0,
        passive: !0
      }), VF.addEventListener("pointerup", GF, {
        capture: !0,
        passive: !0
      }), VF.addEventListener("blur", AF), () => {
        VF.cancelAnimationFrame(CF), clearTimeout(JF), null !== rF && clearTimeout(rF), VF.removeEventListener("pointermove", uF, {
          capture: !0
        }), VF.removeEventListener("pointerdown", GF, {
          capture: !0
        }), VF.removeEventListener("pointerup", GF, {
          capture: !0
        }), VF.removeEventListener("blur", AF)
      }
    }

    function mF() {
      (0, EF.g)(((FF, LF) => cF(FF, LF)))
    }
  },
  7601: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      g: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF() {
      return EF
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