export const id = 55;
export const ids = [55];
export const modules = {
  8445: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      HOTBAR_SELECTOR: () => lU,
      POINTER_MARGIN_PX: () => WU,
      RECHECK_MS: () => fU,
      iframeHost: () => FU,
      isNear: () => uU,
      leaveCoverLine: () => xU,
      overlaps: () => BU,
      resetLeaveCoverDebugForTest: () => LU,
      startLeaveCoverDebug: () => SU,
      startLeaveCoverProbe: () => GU,
      whereIs: () => IU
    });
    var EU = aU(8450),
      cU = aU(2387),
      XU = aU(8453),
      dU = aU(2439);
    const HU = 80;

    function sU(UU) {
      const pU = UU.trim().replace(/[\s=]+/g, ".").slice(0, HU);
      return "" === pU ? "-" : pU
    }

    function hU(UU) {
      const pU = Number.parseFloat(UU.opacity);
      return Number.isNaN(pU) ? 1 : pU
    }

    function DU(UU, pU) {
      return String(Number(UU.toFixed(pU)))
    }
    const vU = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function AU(UU, pU) {
      const aU = pU.getComputedStyle(UU);
      let EU = hU(aU);
      for (let cU = UU.parentElement; null !== cU; cU = cU.parentElement) EU *= hU(pU.getComputedStyle(cU));
      return {
        opacity: `${sU(aU.opacity)}/${DU(EU,2)}`,
        visibility: sU(aU.visibility),
        display: sU(aU.display)
      }
    }

    function nU(UU) {
      const pU = UU.getBoundingClientRect();
      return `${Math.round(pU.width)}x${Math.round(pU.height)}`
    }

    function MU() {
      if ((0, dU.e)()) return "showing";
      const UU = (0, dU.d)();
      return null === UU ? "-" : VU(UU.endedAt)
    }

    function KU() {
      const UU = (0, dU.t)();
      return null === UU ? "-" : DU(UU / 1e3, 1)
    }

    function VU(UU) {
      return DU(Math.max(0, performance.now() - UU) / 1e3, 1)
    }

    function bU() {
      const {
        waiting: UU,
        newest: pU
      } = (0, XU.f)();
      if (UU) return "waiting";
      if (null === pU || null === pU.opened) return "-";
      const aU = `${pU.opened.why}.${VU(pU.opened.at)}`;
      return null === pU.shown ? aU : `${aU}>${pU.shown.why}.${VU(pU.shown.at)}`
    }
    const CU = 3;

    function rU() {
      const UU = (0, XU.k)();
      if (null === UU) return "-";
      if (0 === UU.length) return "none";
      const pU = UU.slice(0, CU).map((UU => `${UU.width}x${UU.height}.${UU.state}.${DU(UU.playedS,1)}`)),
        aU = UU.length - pU.length;
      return pU.join("+") + (aU > 0 ? `+${aU}more` : "")
    }

    function TU(UU) {
      const pU = UU.getElementById(XU.j),
        aU = UU.defaultView;
      if (null === pU || null === aU) return "-";
      const EU = AU(pU, aU),
        cU = sU(aU.getComputedStyle(pU).pointerEvents || "auto"),
        dU = pU.hasAttribute(XU.o) ? ".waiting" : "";
      return `${nU(pU)}.${EU.display}.${EU.visibility}.${EU.opacity}.${cU}${dU}`
    }
    const fU = 2e3,
      WU = 32,
      qU = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      lU = ".HotBarContainer",
      RU = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function FU(UU, pU) {
      const aU = UU.getAttribute("src");
      if (null === aU || "" === aU.trim()) return "none";
      try {
        const UU = new URL(aU, pU);
        return "http:" === UU.protocol || "https:" === UU.protocol ? UU.hostname : UU.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function PU(UU) {
      const pU = UU.closest(`#${XU.j}`);
      return null === pU ? "no" : pU === UU ? "self" : "inside"
    }

    function IU(UU, pU) {
      return null !== UU.closest(qU) ? "banner" : null !== pU && pU.contains(UU) ? "app" : "body"
    }

    function ZU(UU, pU, aU) {
      return UU === pU || pU.contains(UU) || "hotbar" === aU && null !== UU.closest(RU)
    }

    function xU(UU, pU, aU, EU, cU) {
      var XU, dU, HU;
      if (null === UU || ZU(UU, pU, cU)) return null;
      const hU = UU.ownerDocument.defaultView,
        DU = null === hU || void 0 === hU ? void 0 : hU.getComputedStyle(UU),
        VU = null === hU ? vU : AU(UU, hU),
        CU = "IFRAME" === UU.tagName ? UU : UU.contains(pU) ? null : UU.querySelector("iframe"),
        fU = null === CU || null === hU ? vU : AU(CU, hU);
      var WU;
      return `${cU} covered ${[["trigger",EU],["where",IU(UU,aU)],["tag",UU.tagName.toLowerCase()],["id",sU(UU.id)],["class",sU(null!==(XU=UU.getAttribute("class"))&&void 0!==XU?XU:"")],["z",sU(null!==(dU=null===DU||void 0===DU?void 0:DU.zIndex)&&void 0!==dU?dU:"")],["position",sU(null!==(HU=null===DU||void 0===DU?void 0:DU.position)&&void 0!==HU?HU:"")],["size",nU(UU)],["iframe",null===CU?"-":sU(FU(CU,UU.ownerDocument.baseURI))],["preroll",PU(UU)],["opacity",VU.opacity],["visibility",VU.visibility],["display",VU.display],["frameSize",null===CU?"-":nU(CU)],["frameOpacity",fU.opacity],["frameVisibility",fU.visibility],["frameDisplay",fU.display],...(WU=UU.ownerDocument,[["adEndedAgo",MU()],["adRequestedAgo",KU()],["gate",bU()],["adVideo",rU()],["prerollLayer",TU(WU)]])].map((UU=>{let[pU,aU]=UU;return`${pU}=${aU}`})).join(" ")}`
    }

    function zU(UU) {
      const pU = UU.getBoundingClientRect();
      return 0 === pU.width || 0 === pU.height ? null : {
        x: pU.left + pU.width / 2,
        y: pU.top + pU.height / 2
      }
    }

    function BU(UU, pU) {
      const aU = UU.getBoundingClientRect(),
        EU = pU.getBoundingClientRect();
      return Math.max(aU.left, EU.left) < Math.min(aU.right, EU.right) && Math.max(aU.top, EU.top) < Math.min(aU.bottom, EU.bottom)
    }

    function uU(UU, pU, aU, EU) {
      const cU = UU.getBoundingClientRect();
      return pU >= cU.left - EU && pU <= cU.right + EU && aU >= cU.top - EU && aU <= cU.bottom + EU
    }

    function YU(UU) {
      (0, cU.h)("leavecover", UU)
    }
    const NU = new Set;

    function LU() {
      NU.clear()
    }

    function GU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YU;
      const EU = UU.ownerDocument,
        cU = EU.defaultView;
      if (null === cU) return () => {};
      const XU = (UU, pU, cU, XU) => {
          if (null === UU) return;
          const dU = EU.getElementById("root"),
            HU = `${XU}.${IU(UU,dU)}`,
            sU = xU(UU, pU, dU, cU, XU);
          null === sU || NU.has(HU) || (NU.add(HU), aU(sU))
        },
        dU = aU => {
          const cU = UU.isConnected ? zU(UU) : null;
          null !== cU && XU(EU.elementFromPoint(cU.x, cU.y), UU, aU, pU)
        };
      let HU = null;
      const sU = UU => {
          HU = {
            x: UU.clientX,
            y: UU.clientY
          }
        },
        hU = "inventory" === pU || "chest" === pU,
        DU = (UU, pU, aU) => {
          const EU = zU(pU),
            cU = null !== EU && uU(UU, EU.x, EU.y, 0),
            dU = HU,
            sU = null !== dU && uU(pU, dU.x, dU.y, WU);
          BU(UU, pU) && (cU || sU) && XU(UU, pU, "blurIframe", aU)
        };
      let vU = null;
      const AU = () => {
          vU = setTimeout((() => {
            vU = null;
            const aU = EU.activeElement;
            if ("IFRAME" !== (null === aU || void 0 === aU ? void 0 : aU.tagName) || !UU.isConnected) return;
            DU(aU, UU, pU);
            const cU = hU ? EU.querySelector(lU) : null;
            null !== cU && DU(aU, cU, "hotbar")
          }), 0)
        },
        nU = cU.requestAnimationFrame((() => {
          dU("open")
        })),
        MU = setTimeout((() => {
          dU("recheck")
        }), fU),
        KU = hU ? UU => {
          sU(UU);
          const pU = EU.querySelector(lU);
          null !== pU && uU(pU, UU.clientX, UU.clientY, 0) && XU(EU.elementFromPoint(UU.clientX, UU.clientY), pU, "pointerup" === UU.type ? "pointerup" : "pointerdown", "hotbar")
        } : sU;
      return cU.addEventListener("pointermove", sU, {
        capture: !0,
        passive: !0
      }), cU.addEventListener("pointerdown", KU, {
        capture: !0,
        passive: !0
      }), cU.addEventListener("pointerup", KU, {
        capture: !0,
        passive: !0
      }), cU.addEventListener("blur", AU), () => {
        cU.cancelAnimationFrame(nU), clearTimeout(MU), null !== vU && clearTimeout(vU), cU.removeEventListener("pointermove", sU, {
          capture: !0
        }), cU.removeEventListener("pointerdown", KU, {
          capture: !0
        }), cU.removeEventListener("pointerup", KU, {
          capture: !0
        }), cU.removeEventListener("blur", AU)
      }
    }

    function SU() {
      (0, EU.e)(((UU, pU) => GU(UU, pU)))
    }
  },
  8450: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      e: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
  },
  8453: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => rU,
      f: () => vU,
      j: () => cU,
      k: () => AU,
      o: () => XU,
      r: () => VU
    });
    var EU = aU(8458);
    const cU = "preroll",
      XU = "data-preroll-waiting",
      dU = 1e4,
      HU = /click the play icon/i,
      sU = 200;
    let hU = 0,
      DU = null;

    function vU() {
      return {
        waiting: hU > 0,
        newest: DU
      }
    }

    function AU() {
      const UU = document.getElementById(cU);
      return null === UU ? null : nU(UU).filter(MU).map((UU => ({
        width: UU.clientWidth,
        height: UU.clientHeight,
        state: UU.ended ? "ended" : KU(UU) ? "playing" : "paused",
        playedS: UU.currentTime
      })))
    }

    function nU(UU) {
      const pU = [...UU.querySelectorAll("video")];
      for (const aU of UU.querySelectorAll("iframe")) {
        let UU = null;
        try {
          UU = aU.contentDocument
        } catch {}
        null !== UU && pU.push(...nU(UU))
      }
      return pU
    }

    function MU(UU) {
      return UU.clientWidth > 1 && UU.clientHeight > 1
    }

    function KU(UU) {
      return !UU.paused && UU.currentTime > 0
    }
    const VU = 6e4,
      bU = 1e3,
      CU = 5e3;

    function rU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
      const vU = document.getElementById(cU);
      if (null === vU) return UU(!0), () => {};
      const AU = {
        opened: null,
        shown: null
      };
      DU = AU;
      let rU = !1;
      const TU = UU => {
        rU || (rU = !0, AU.opened = {
          why: UU,
          at: performance.now()
        }, clearTimeout(iU), hU--, 0 === hU && vU.removeAttribute(XU))
      };
      let fU = !1;
      const WU = pU => {
          if (fU) return;
          fU = !0, clearInterval(BU), clearTimeout(jU), zU.disconnect(), RU.clear();
          for (const UU of NU) UU.removeEventListener("resize", YU);
          window.removeEventListener("orientationchange", YU), IU.abort();
          const aU = rU;
          TU(pU), "ended" !== pU && (aU && (AU.shown = {
            why: pU,
            at: performance.now()
          }), UU(!0))
        },
        qU = new WeakSet,
        lU = new WeakSet,
        RU = new Set,
        FU = UU => {
          zU.observe(UU, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        PU = new WeakSet,
        IU = new AbortController,
        ZU = UU => {
          if (fU) return;
          PU.has(UU) || (PU.add(UU), UU.addEventListener("load", (() => {
            ZU(UU)
          }), {
            signal: IU.signal
          }));
          let pU = null;
          try {
            pU = UU.contentDocument
          } catch {}
          if (null !== pU && !RU.has(pU)) {
            RU.add(pU), FU(pU);
            for (const UU of pU.querySelectorAll("iframe")) ZU(UU)
          }
        },
        xU = UU => {
          let pU = !1;
          for (const cU of UU) {
            var aU;
            "characterData" === cU.type && HU.test(null !== (aU = cU.target.textContent) && void 0 !== aU ? aU : "") && (pU = !0), "attributes" === cU.type && (null === cU.oldValue || cU.target.hasAttribute("autoplay") || qU.add(cU.target));
            for (const UU of cU.addedNodes) {
              var EU;
              if (HU.test(null !== (EU = UU.textContent) && void 0 !== EU ? EU : "") && (pU = !0), "IFRAME" === UU.nodeName) ZU(UU);
              else if (UU.nodeType === Node.ELEMENT_NODE)
                for (const pU of UU.querySelectorAll("iframe")) ZU(pU)
            }
          }
          pU && WU("clickToPlay")
        },
        zU = new MutationObserver(xU);
      FU(vU);
      for (const EU of vU.querySelectorAll("iframe")) ZU(EU);
      hU++, vU.setAttribute(XU, "");
      const BU = setInterval((() => {
        if (xU(zU.takeRecords()), !fU) {
          for (const UU of vU.querySelectorAll("iframe")) ZU(UU);
          if ((0, EU.b)(vU)) WU("frame");
          else
            for (const UU of nU(vU))
              if (UU.autoplay ? lU.add(UU) : lU.has(UU) && qU.add(UU), MU(UU) && (KU(UU) || qU.has(UU) && !UU.autoplay)) return void WU("video")
        }
      }), sU);
      let uU = -1 / 0;
      const YU = () => {
          uU = Date.now()
        },
        NU = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const EU of NU) EU.addEventListener("resize", YU);
      window.addEventListener("orientationchange", YU);
      const LU = Date.now(),
        GU = LU + pU + CU,
        SU = () => {
          const pU = uU + bU - Date.now();
          pU > 0 && Date.now() < GU ? iU = setTimeout(SU, Math.min(pU, GU - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-LU)/1e3}s, letting it take clicks`), TU("bound"), UU(!1))
        };
      let iU = setTimeout(SU, pU);
      const jU = setTimeout((() => {
        WU("ended")
      }), Math.max(pU, aU));
      return () => {
        WU("ended")
      }
    }
  },
  8458: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => XU,
      g: () => EU
    });
    const EU = .05,
      cU = .25;

    function XU(UU, pU) {
      const aU = Number.parseFloat(pU.getComputedStyle(UU).opacity);
      return Number.isNaN(aU) ? 1 : aU
    }

    function dU(UU, pU, aU) {
      let EU = 1,
        cU = UU;
      for (; null !== cU;) EU *= XU(cU, aU), cU = cU === pU ? null : cU.parentElement;
      return EU
    }

    function HU(UU) {
      const pU = UU.ownerDocument.defaultView;
      if (null === pU) return !1;
      const aU = pU.innerWidth * pU.innerHeight * cU;
      for (const cU of UU.querySelectorAll("iframe")) {
        var XU;
        if (!(cU.clientWidth * cU.clientHeight < aU || !1 === (null === (XU = cU.checkVisibility) || void 0 === XU ? void 0 : XU.call(cU, {
            visibilityProperty: !0
          }))) && dU(cU, UU, pU) >= EU) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);