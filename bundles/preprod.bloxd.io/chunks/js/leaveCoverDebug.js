export const id = 53;
export const ids = [53];
export const modules = {
  7685: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      HOTBAR_SELECTOR: () => AV,
      POINTER_MARGIN_PX: () => tV,
      RECHECK_MS: () => OV,
      iframeHost: () => cV,
      isNear: () => CV,
      leaveCoverLine: () => BV,
      overlaps: () => DV,
      resetLeaveCoverDebugForTest: () => EV,
      startLeaveCoverDebug: () => rV,
      startLeaveCoverProbe: () => uV,
      whereIs: () => aV
    });
    var kV = FV(7692),
      iV = FV(1754),
      lV = FV(7694),
      fV = FV(2399);
    const KV = 80;

    function yV(VV) {
      const GV = VV.trim().replace(/[\s=]+/g, ".").slice(0, KV);
      return "" === GV ? "-" : GV
    }

    function IV(VV) {
      const GV = Number.parseFloat(VV.opacity);
      return Number.isNaN(GV) ? 1 : GV
    }

    function dV(VV, GV) {
      return String(Number(VV.toFixed(GV)))
    }
    const XV = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function MV(VV, GV) {
      const FV = GV.getComputedStyle(VV);
      let kV = IV(FV);
      for (let iV = VV.parentElement; null !== iV; iV = iV.parentElement) kV *= IV(GV.getComputedStyle(iV));
      return {
        opacity: `${yV(FV.opacity)}/${dV(kV,2)}`,
        visibility: yV(FV.visibility),
        display: yV(FV.display)
      }
    }

    function LV(VV) {
      const GV = VV.getBoundingClientRect();
      return `${Math.round(GV.width)}x${Math.round(GV.height)}`
    }

    function jV() {
      if ((0, fV.e)()) return "showing";
      const VV = (0, fV.d)();
      return null === VV ? "-" : eV(VV.endedAt)
    }

    function RV() {
      const VV = (0, fV.s)();
      return null === VV ? "-" : dV(VV / 1e3, 1)
    }

    function eV(VV) {
      return dV(Math.max(0, performance.now() - VV) / 1e3, 1)
    }

    function gV() {
      const {
        waiting: VV,
        newest: GV
      } = (0, lV.g)();
      if (VV) return "waiting";
      if (null === GV || null === GV.opened) return "-";
      const FV = `${GV.opened.why}.${eV(GV.opened.at)}`;
      return null === GV.shown ? FV : `${FV}>${GV.shown.why}.${eV(GV.shown.at)}`
    }
    const YV = 3;

    function wV() {
      const VV = (0, lV.m)();
      if (null === VV) return "-";
      if (0 === VV.length) return "none";
      const GV = VV.slice(0, YV).map((VV => `${VV.width}x${VV.height}.${VV.state}.${dV(VV.playedS,1)}`)),
        FV = VV.length - GV.length;
      return GV.join("+") + (FV > 0 ? `+${FV}more` : "")
    }

    function oV(VV) {
      const GV = VV.getElementById(lV.j),
        FV = VV.defaultView;
      if (null === GV || null === FV) return "-";
      const kV = MV(GV, FV),
        iV = yV(FV.getComputedStyle(GV).pointerEvents || "auto"),
        fV = GV.hasAttribute(lV.n) ? ".waiting" : "";
      return `${LV(GV)}.${kV.display}.${kV.visibility}.${kV.opacity}.${iV}${fV}`
    }
    const OV = 2e3,
      tV = 32,
      qV = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      AV = ".HotBarContainer",
      TV = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function cV(VV, GV) {
      const FV = VV.getAttribute("src");
      if (null === FV || "" === FV.trim()) return "none";
      try {
        const VV = new URL(FV, GV);
        return "http:" === VV.protocol || "https:" === VV.protocol ? VV.hostname : VV.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function pV(VV) {
      const GV = VV.closest(`#${lV.j}`);
      return null === GV ? "no" : GV === VV ? "self" : "inside"
    }

    function aV(VV, GV) {
      return null !== VV.closest(qV) ? "banner" : null !== GV && GV.contains(VV) ? "app" : "body"
    }

    function BV(VV, GV, FV, kV, iV) {
      var lV, fV, KV;
      if (null === VV || function(VV, GV, FV) {
          return VV === GV || GV.contains(VV) || "hotbar" === FV && null !== VV.closest(TV)
        }(VV, GV, iV)) return null;
      const IV = VV.ownerDocument.defaultView,
        dV = null === IV || void 0 === IV ? void 0 : IV.getComputedStyle(VV),
        eV = null === IV ? XV : MV(VV, IV),
        YV = "IFRAME" === VV.tagName ? VV : VV.contains(GV) ? null : VV.querySelector("iframe"),
        OV = null === YV || null === IV ? XV : MV(YV, IV);
      var tV;
      return `${iV} covered ${[["trigger",kV],["where",aV(VV,FV)],["tag",VV.tagName.toLowerCase()],["id",yV(VV.id)],["class",yV(null!==(lV=VV.getAttribute("class"))&&void 0!==lV?lV:"")],["z",yV(null!==(fV=null===dV||void 0===dV?void 0:dV.zIndex)&&void 0!==fV?fV:"")],["position",yV(null!==(KV=null===dV||void 0===dV?void 0:dV.position)&&void 0!==KV?KV:"")],["size",LV(VV)],["iframe",null===YV?"-":yV(cV(YV,VV.ownerDocument.baseURI))],["preroll",pV(VV)],["opacity",eV.opacity],["visibility",eV.visibility],["display",eV.display],["frameSize",null===YV?"-":LV(YV)],["frameOpacity",OV.opacity],["frameVisibility",OV.visibility],["frameDisplay",OV.display],...(tV=VV.ownerDocument,[["adEndedAgo",jV()],["adRequestedAgo",RV()],["gate",gV()],["adVideo",wV()],["prerollLayer",oV(tV)]])].map((VV=>{let[GV,FV]=VV;return`${GV}=${FV}`})).join(" ")}`
    }

    function mV(VV) {
      const GV = VV.getBoundingClientRect();
      return 0 === GV.width || 0 === GV.height ? null : {
        x: GV.left + GV.width / 2,
        y: GV.top + GV.height / 2
      }
    }

    function DV(VV, GV) {
      const FV = VV.getBoundingClientRect(),
        kV = GV.getBoundingClientRect();
      return Math.max(FV.left, kV.left) < Math.min(FV.right, kV.right) && Math.max(FV.top, kV.top) < Math.min(FV.bottom, kV.bottom)
    }

    function CV(VV, GV, FV, kV) {
      const iV = VV.getBoundingClientRect();
      return GV >= iV.left - kV && GV <= iV.right + kV && FV >= iV.top - kV && FV <= iV.bottom + kV
    }

    function UV(VV) {
      (0, iV.l)("leavecover", VV)
    }
    const JV = new Set;

    function EV() {
      JV.clear()
    }

    function uV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UV;
      const kV = VV.ownerDocument,
        iV = kV.defaultView;
      if (null === iV) return () => {};
      const lV = (VV, GV, iV, lV) => {
          if (null === VV) return;
          const fV = kV.getElementById("root"),
            KV = `${lV}.${aV(VV,fV)}`,
            yV = BV(VV, GV, fV, iV, lV);
          null === yV || JV.has(KV) || (JV.add(KV), FV(yV))
        },
        fV = FV => {
          const iV = VV.isConnected ? mV(VV) : null;
          null !== iV && lV(kV.elementFromPoint(iV.x, iV.y), VV, FV, GV)
        };
      let KV = null;
      const yV = VV => {
          KV = {
            x: VV.clientX,
            y: VV.clientY
          }
        },
        IV = "inventory" === GV || "chest" === GV,
        dV = (VV, GV, FV) => {
          const kV = mV(GV),
            iV = null !== kV && CV(VV, kV.x, kV.y, 0),
            fV = KV,
            yV = null !== fV && CV(GV, fV.x, fV.y, tV);
          DV(VV, GV) && (iV || yV) && lV(VV, GV, "blurIframe", FV)
        };
      let XV = null;
      const MV = () => {
          XV = setTimeout((() => {
            XV = null;
            const FV = kV.activeElement;
            if ("IFRAME" !== (null === FV || void 0 === FV ? void 0 : FV.tagName) || !VV.isConnected) return;
            dV(FV, VV, GV);
            const iV = IV ? kV.querySelector(AV) : null;
            null !== iV && dV(FV, iV, "hotbar")
          }), 0)
        },
        LV = iV.requestAnimationFrame((() => {
          fV("open")
        })),
        jV = setTimeout((() => {
          fV("recheck")
        }), OV),
        RV = IV ? VV => {
          yV(VV);
          const GV = kV.querySelector(AV);
          null !== GV && CV(GV, VV.clientX, VV.clientY, 0) && lV(kV.elementFromPoint(VV.clientX, VV.clientY), GV, "pointerup" === VV.type ? "pointerup" : "pointerdown", "hotbar")
        } : yV;
      return iV.addEventListener("pointermove", yV, {
        capture: !0,
        passive: !0
      }), iV.addEventListener("pointerdown", RV, {
        capture: !0,
        passive: !0
      }), iV.addEventListener("pointerup", RV, {
        capture: !0,
        passive: !0
      }), iV.addEventListener("blur", MV), () => {
        iV.cancelAnimationFrame(LV), clearTimeout(jV), null !== XV && clearTimeout(XV), iV.removeEventListener("pointermove", yV, {
          capture: !0
        }), iV.removeEventListener("pointerdown", RV, {
          capture: !0
        }), iV.removeEventListener("pointerup", RV, {
          capture: !0
        }), iV.removeEventListener("blur", MV)
      }
    }

    function rV() {
      (0, kV.g)(((VV, GV) => uV(VV, GV)))
    }
  },
  7692: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      g: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV() {
      return kV
    }
  },
  7694: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => wV,
      g: () => XV,
      j: () => iV,
      m: () => MV,
      n: () => lV,
      q: () => eV
    });
    var kV = FV(7699);
    const iV = "preroll",
      lV = "data-preroll-waiting",
      fV = 1e4,
      KV = /click the play icon/i,
      yV = 200;
    let IV = 0,
      dV = null;

    function XV() {
      return {
        waiting: IV > 0,
        newest: dV
      }
    }

    function MV() {
      const VV = document.getElementById(iV);
      return null === VV ? null : LV(VV).filter(jV).map((VV => ({
        width: VV.clientWidth,
        height: VV.clientHeight,
        state: VV.ended ? "ended" : RV(VV) ? "playing" : "paused",
        playedS: VV.currentTime
      })))
    }

    function LV(VV) {
      const GV = [...VV.querySelectorAll("video")];
      for (const FV of VV.querySelectorAll("iframe")) {
        let VV = null;
        try {
          VV = FV.contentDocument
        } catch {}
        null !== VV && GV.push(...LV(VV))
      }
      return GV
    }

    function jV(VV) {
      return VV.clientWidth > 1 && VV.clientHeight > 1
    }

    function RV(VV) {
      return !VV.paused && VV.currentTime > 0
    }
    const eV = 6e4,
      gV = 1e3,
      YV = 5e3;

    function wV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eV;
      const XV = document.getElementById(iV);
      if (null === XV) return VV(!0), () => {};
      const MV = {
        opened: null,
        shown: null
      };
      dV = MV;
      let wV = !1;
      const oV = VV => {
        wV || (wV = !0, MV.opened = {
          why: VV,
          at: performance.now()
        }, clearTimeout(WV), IV--, 0 === IV && XV.removeAttribute(lV))
      };
      let OV = !1;
      const tV = GV => {
          if (OV) return;
          OV = !0, clearInterval(CV), clearTimeout(vV), DV.disconnect(), TV.clear();
          for (const VV of EV) VV.removeEventListener("resize", JV);
          window.removeEventListener("orientationchange", JV), aV.abort();
          const FV = wV;
          oV(GV), "ended" !== GV && (FV && (MV.shown = {
            why: GV,
            at: performance.now()
          }), VV(!0))
        },
        qV = new WeakSet,
        AV = new WeakSet,
        TV = new Set,
        cV = VV => {
          DV.observe(VV, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pV = new WeakSet,
        aV = new AbortController,
        BV = VV => {
          if (OV) return;
          pV.has(VV) || (pV.add(VV), VV.addEventListener("load", (() => {
            BV(VV)
          }), {
            signal: aV.signal
          }));
          let GV = null;
          try {
            GV = VV.contentDocument
          } catch {}
          if (null !== GV && !TV.has(GV)) {
            TV.add(GV), cV(GV);
            for (const VV of GV.querySelectorAll("iframe")) BV(VV)
          }
        },
        mV = VV => {
          let GV = !1;
          for (const iV of VV) {
            var FV;
            "characterData" === iV.type && KV.test(null !== (FV = iV.target.textContent) && void 0 !== FV ? FV : "") && (GV = !0), "attributes" === iV.type && (null === iV.oldValue || iV.target.hasAttribute("autoplay") || qV.add(iV.target));
            for (const VV of iV.addedNodes) {
              var kV;
              if (KV.test(null !== (kV = VV.textContent) && void 0 !== kV ? kV : "") && (GV = !0), "IFRAME" === VV.nodeName) BV(VV);
              else if (VV.nodeType === Node.ELEMENT_NODE)
                for (const GV of VV.querySelectorAll("iframe")) BV(GV)
            }
          }
          GV && tV("clickToPlay")
        },
        DV = new MutationObserver(mV);
      cV(XV);
      for (const kV of XV.querySelectorAll("iframe")) BV(kV);
      IV++, XV.setAttribute(lV, "");
      const CV = setInterval((() => {
        if (mV(DV.takeRecords()), !OV) {
          for (const VV of XV.querySelectorAll("iframe")) BV(VV);
          if ((0, kV.e)(XV)) tV("frame");
          else
            for (const VV of LV(XV))
              if (VV.autoplay ? AV.add(VV) : AV.has(VV) && qV.add(VV), jV(VV) && (RV(VV) || qV.has(VV) && !VV.autoplay)) return void tV("video")
        }
      }), yV);
      let UV = -1 / 0;
      const JV = () => {
          UV = Date.now()
        },
        EV = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kV of EV) kV.addEventListener("resize", JV);
      window.addEventListener("orientationchange", JV);
      const uV = Date.now(),
        rV = uV + GV + YV,
        ZV = () => {
          const GV = UV + gV - Date.now();
          GV > 0 && Date.now() < rV ? WV = setTimeout(ZV, Math.min(GV, rV - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uV)/1e3}s, letting it take clicks`), oV("bound"), VV(!1))
        };
      let WV = setTimeout(ZV, GV);
      const vV = setTimeout((() => {
        tV("ended")
      }), Math.max(GV, FV));
      return () => {
        tV("ended")
      }
    }
  },
  7699: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => lV,
      l: () => kV
    });
    const kV = .05,
      iV = .25;

    function lV(VV, GV) {
      const FV = Number.parseFloat(GV.getComputedStyle(VV).opacity);
      return Number.isNaN(FV) ? 1 : FV
    }

    function fV(VV, GV, FV) {
      let kV = 1,
        iV = VV;
      for (; null !== iV;) kV *= lV(iV, FV), iV = iV === GV ? null : iV.parentElement;
      return kV
    }

    function KV(VV) {
      const GV = VV.ownerDocument.defaultView;
      if (null === GV) return !1;
      const FV = GV.innerWidth * GV.innerHeight * iV;
      for (const iV of VV.querySelectorAll("iframe")) {
        var lV;
        if (!(iV.clientWidth * iV.clientHeight < FV || !1 === (null === (lV = iV.checkVisibility) || void 0 === lV ? void 0 : lV.call(iV, {
            visibilityProperty: !0
          }))) && fV(iV, VV, GV) >= kV) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);