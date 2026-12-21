export const id = 53;
export const ids = [53];
export const modules = {
  7644: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      HOTBAR_SELECTOR: () => hE,
      POINTER_MARGIN_PX: () => bE,
      RECHECK_MS: () => yE,
      iframeHost: () => zE,
      isNear: () => BE,
      leaveCoverLine: () => iE,
      overlaps: () => RE,
      resetLeaveCoverDebugForTest: () => gE,
      startLeaveCoverDebug: () => xE,
      startLeaveCoverProbe: () => WE,
      whereIs: () => SE
    });
    var uE = XE(7650),
      OE = XE(1726),
      pE = XE(7658),
      lE = XE(2361);
    const UE = 80;

    function DE(EE) {
      const mE = EE.trim().replace(/[\s=]+/g, ".").slice(0, UE);
      return "" === mE ? "-" : mE
    }

    function qE(EE) {
      const mE = Number.parseFloat(EE.opacity);
      return Number.isNaN(mE) ? 1 : mE
    }

    function CE(EE, mE) {
      return String(Number(EE.toFixed(mE)))
    }
    const IE = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function cE(EE, mE) {
      const XE = mE.getComputedStyle(EE);
      let uE = qE(XE);
      for (let OE = EE.parentElement; null !== OE; OE = OE.parentElement) uE *= qE(mE.getComputedStyle(OE));
      return {
        opacity: `${DE(XE.opacity)}/${CE(uE,2)}`,
        visibility: DE(XE.visibility),
        display: DE(XE.display)
      }
    }

    function LE(EE) {
      const mE = EE.getBoundingClientRect();
      return `${Math.round(mE.width)}x${Math.round(mE.height)}`
    }

    function ME() {
      if ((0, lE.d)()) return "showing";
      const EE = (0, lE.c)();
      return null === EE ? "-" : AE(EE.endedAt)
    }

    function eE() {
      const EE = (0, lE.r)();
      return null === EE ? "-" : CE(EE / 1e3, 1)
    }

    function AE(EE) {
      return CE(Math.max(0, performance.now() - EE) / 1e3, 1)
    }

    function PE() {
      const {
        waiting: EE,
        newest: mE
      } = (0, pE.i)();
      if (EE) return "waiting";
      if (null === mE || null === mE.opened) return "-";
      const XE = `${mE.opened.why}.${AE(mE.opened.at)}`;
      return null === mE.shown ? XE : `${XE}>${mE.shown.why}.${AE(mE.shown.at)}`
    }
    const oE = 3;

    function JE() {
      const EE = (0, pE.l)();
      if (null === EE) return "-";
      if (0 === EE.length) return "none";
      const mE = EE.slice(0, oE).map((EE => `${EE.width}x${EE.height}.${EE.state}.${CE(EE.playedS,1)}`)),
        XE = EE.length - mE.length;
      return mE.join("+") + (XE > 0 ? `+${XE}more` : "")
    }

    function TE(EE) {
      const mE = EE.getElementById(pE.j),
        XE = EE.defaultView;
      if (null === mE || null === XE) return "-";
      const uE = cE(mE, XE),
        OE = DE(XE.getComputedStyle(mE).pointerEvents || "auto"),
        lE = mE.hasAttribute(pE.n) ? ".waiting" : "";
      return `${LE(mE)}.${uE.display}.${uE.visibility}.${uE.opacity}.${OE}${lE}`
    }
    const yE = 2e3,
      bE = 32,
      HE = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      hE = ".HotBarContainer",
      jE = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function zE(EE, mE) {
      const XE = EE.getAttribute("src");
      if (null === XE || "" === XE.trim()) return "none";
      try {
        const EE = new URL(XE, mE);
        return "http:" === EE.protocol || "https:" === EE.protocol ? EE.hostname : EE.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function QE(EE) {
      const mE = EE.closest(`#${pE.j}`);
      return null === mE ? "no" : mE === EE ? "self" : "inside"
    }

    function SE(EE, mE) {
      return null !== EE.closest(HE) ? "banner" : null !== mE && mE.contains(EE) ? "app" : "body"
    }

    function iE(EE, mE, XE, uE, OE) {
      var pE, lE, UE;
      if (null === EE || function(EE, mE, XE) {
          return EE === mE || mE.contains(EE) || "hotbar" === XE && null !== EE.closest(jE)
        }(EE, mE, OE)) return null;
      const qE = EE.ownerDocument.defaultView,
        CE = null === qE || void 0 === qE ? void 0 : qE.getComputedStyle(EE),
        AE = null === qE ? IE : cE(EE, qE),
        oE = "IFRAME" === EE.tagName ? EE : EE.contains(mE) ? null : EE.querySelector("iframe"),
        yE = null === oE || null === qE ? IE : cE(oE, qE);
      var bE;
      return `${OE} covered ${[["trigger",uE],["where",SE(EE,XE)],["tag",EE.tagName.toLowerCase()],["id",DE(EE.id)],["class",DE(null!==(pE=EE.getAttribute("class"))&&void 0!==pE?pE:"")],["z",DE(null!==(lE=null===CE||void 0===CE?void 0:CE.zIndex)&&void 0!==lE?lE:"")],["position",DE(null!==(UE=null===CE||void 0===CE?void 0:CE.position)&&void 0!==UE?UE:"")],["size",LE(EE)],["iframe",null===oE?"-":DE(zE(oE,EE.ownerDocument.baseURI))],["preroll",QE(EE)],["opacity",AE.opacity],["visibility",AE.visibility],["display",AE.display],["frameSize",null===oE?"-":LE(oE)],["frameOpacity",yE.opacity],["frameVisibility",yE.visibility],["frameDisplay",yE.display],...(bE=EE.ownerDocument,[["adEndedAgo",ME()],["adRequestedAgo",eE()],["gate",PE()],["adVideo",JE()],["prerollLayer",TE(bE)]])].map((EE=>{let[mE,XE]=EE;return`${mE}=${XE}`})).join(" ")}`
    }

    function sE(EE) {
      const mE = EE.getBoundingClientRect();
      return 0 === mE.width || 0 === mE.height ? null : {
        x: mE.left + mE.width / 2,
        y: mE.top + mE.height / 2
      }
    }

    function RE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = mE.getBoundingClientRect();
      return Math.max(XE.left, uE.left) < Math.min(XE.right, uE.right) && Math.max(XE.top, uE.top) < Math.min(XE.bottom, uE.bottom)
    }

    function BE(EE, mE, XE, uE) {
      const OE = EE.getBoundingClientRect();
      return mE >= OE.left - uE && mE <= OE.right + uE && XE >= OE.top - uE && XE <= OE.bottom + uE
    }

    function fE(EE) {
      (0, OE.f)("leavecover", EE)
    }
    const KE = new Set;

    function gE() {
      KE.clear()
    }

    function WE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fE;
      const uE = EE.ownerDocument,
        OE = uE.defaultView;
      if (null === OE) return () => {};
      const pE = (EE, mE, OE, pE) => {
          if (null === EE) return;
          const lE = uE.getElementById("root"),
            UE = `${pE}.${SE(EE,lE)}`,
            DE = iE(EE, mE, lE, OE, pE);
          null === DE || KE.has(UE) || (KE.add(UE), XE(DE))
        },
        lE = XE => {
          const OE = EE.isConnected ? sE(EE) : null;
          null !== OE && pE(uE.elementFromPoint(OE.x, OE.y), EE, XE, mE)
        };
      let UE = null;
      const DE = EE => {
          UE = {
            x: EE.clientX,
            y: EE.clientY
          }
        },
        qE = "inventory" === mE || "chest" === mE,
        CE = (EE, mE, XE) => {
          const uE = sE(mE),
            OE = null !== uE && BE(EE, uE.x, uE.y, 0),
            lE = UE,
            DE = null !== lE && BE(mE, lE.x, lE.y, bE);
          RE(EE, mE) && (OE || DE) && pE(EE, mE, "blurIframe", XE)
        };
      let IE = null;
      const cE = () => {
          IE = setTimeout((() => {
            IE = null;
            const XE = uE.activeElement;
            if ("IFRAME" !== (null === XE || void 0 === XE ? void 0 : XE.tagName) || !EE.isConnected) return;
            CE(XE, EE, mE);
            const OE = qE ? uE.querySelector(hE) : null;
            null !== OE && CE(XE, OE, "hotbar")
          }), 0)
        },
        LE = OE.requestAnimationFrame((() => {
          lE("open")
        })),
        ME = setTimeout((() => {
          lE("recheck")
        }), yE),
        eE = qE ? EE => {
          DE(EE);
          const mE = uE.querySelector(hE);
          null !== mE && BE(mE, EE.clientX, EE.clientY, 0) && pE(uE.elementFromPoint(EE.clientX, EE.clientY), mE, "pointerup" === EE.type ? "pointerup" : "pointerdown", "hotbar")
        } : DE;
      return OE.addEventListener("pointermove", DE, {
        capture: !0,
        passive: !0
      }), OE.addEventListener("pointerdown", eE, {
        capture: !0,
        passive: !0
      }), OE.addEventListener("pointerup", eE, {
        capture: !0,
        passive: !0
      }), OE.addEventListener("blur", cE), () => {
        OE.cancelAnimationFrame(LE), clearTimeout(ME), null !== IE && clearTimeout(IE), OE.removeEventListener("pointermove", DE, {
          capture: !0
        }), OE.removeEventListener("pointerdown", eE, {
          capture: !0
        }), OE.removeEventListener("pointerup", eE, {
          capture: !0
        }), OE.removeEventListener("blur", cE)
      }
    }

    function xE() {
      (0, uE.e)(((EE, mE) => WE(EE, mE)))
    }
  },
  7650: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      e: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE() {
      return uE
    }
  },
  7658: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE,
      i: () => IE,
      j: () => OE,
      l: () => cE,
      n: () => pE,
      o: () => AE
    });
    var uE = XE(7666);
    const OE = "preroll",
      pE = "data-preroll-waiting",
      lE = 1e4,
      UE = /click the play icon/i,
      DE = 200;
    let qE = 0,
      CE = null;

    function IE() {
      return {
        waiting: qE > 0,
        newest: CE
      }
    }

    function cE() {
      const EE = document.getElementById(OE);
      return null === EE ? null : LE(EE).filter(ME).map((EE => ({
        width: EE.clientWidth,
        height: EE.clientHeight,
        state: EE.ended ? "ended" : eE(EE) ? "playing" : "paused",
        playedS: EE.currentTime
      })))
    }

    function LE(EE) {
      const mE = [...EE.querySelectorAll("video")];
      for (const XE of EE.querySelectorAll("iframe")) {
        let EE = null;
        try {
          EE = XE.contentDocument
        } catch {}
        null !== EE && mE.push(...LE(EE))
      }
      return mE
    }

    function ME(EE) {
      return EE.clientWidth > 1 && EE.clientHeight > 1
    }

    function eE(EE) {
      return !EE.paused && EE.currentTime > 0
    }
    const AE = 6e4,
      PE = 1e3,
      oE = 5e3;

    function JE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AE;
      const IE = document.getElementById(OE);
      if (null === IE) return EE(!0), () => {};
      const cE = {
        opened: null,
        shown: null
      };
      CE = cE;
      let JE = !1;
      const TE = EE => {
        JE || (JE = !0, cE.opened = {
          why: EE,
          at: performance.now()
        }, clearTimeout(FE), qE--, 0 === qE && IE.removeAttribute(pE))
      };
      let yE = !1;
      const bE = mE => {
          if (yE) return;
          yE = !0, clearInterval(BE), clearTimeout(wE), RE.disconnect(), jE.clear();
          for (const EE of gE) EE.removeEventListener("resize", KE);
          window.removeEventListener("orientationchange", KE), SE.abort();
          const XE = JE;
          TE(mE), "ended" !== mE && (XE && (cE.shown = {
            why: mE,
            at: performance.now()
          }), EE(!0))
        },
        HE = new WeakSet,
        hE = new WeakSet,
        jE = new Set,
        zE = EE => {
          RE.observe(EE, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        QE = new WeakSet,
        SE = new AbortController,
        iE = EE => {
          if (yE) return;
          QE.has(EE) || (QE.add(EE), EE.addEventListener("load", (() => {
            iE(EE)
          }), {
            signal: SE.signal
          }));
          let mE = null;
          try {
            mE = EE.contentDocument
          } catch {}
          if (null !== mE && !jE.has(mE)) {
            jE.add(mE), zE(mE);
            for (const EE of mE.querySelectorAll("iframe")) iE(EE)
          }
        },
        sE = EE => {
          let mE = !1;
          for (const OE of EE) {
            var XE;
            "characterData" === OE.type && UE.test(null !== (XE = OE.target.textContent) && void 0 !== XE ? XE : "") && (mE = !0), "attributes" === OE.type && (null === OE.oldValue || OE.target.hasAttribute("autoplay") || HE.add(OE.target));
            for (const EE of OE.addedNodes) {
              var uE;
              if (UE.test(null !== (uE = EE.textContent) && void 0 !== uE ? uE : "") && (mE = !0), "IFRAME" === EE.nodeName) iE(EE);
              else if (EE.nodeType === Node.ELEMENT_NODE)
                for (const mE of EE.querySelectorAll("iframe")) iE(mE)
            }
          }
          mE && bE("clickToPlay")
        },
        RE = new MutationObserver(sE);
      zE(IE);
      for (const uE of IE.querySelectorAll("iframe")) iE(uE);
      qE++, IE.setAttribute(pE, "");
      const BE = setInterval((() => {
        if (sE(RE.takeRecords()), !yE) {
          for (const EE of IE.querySelectorAll("iframe")) iE(EE);
          if ((0, uE.c)(IE)) bE("frame");
          else
            for (const EE of LE(IE))
              if (EE.autoplay ? hE.add(EE) : hE.has(EE) && HE.add(EE), ME(EE) && (eE(EE) || HE.has(EE) && !EE.autoplay)) return void bE("video")
        }
      }), DE);
      let fE = -1 / 0;
      const KE = () => {
          fE = Date.now()
        },
        gE = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const uE of gE) uE.addEventListener("resize", KE);
      window.addEventListener("orientationchange", KE);
      const WE = Date.now(),
        xE = WE + mE + oE,
        NE = () => {
          const mE = fE + PE - Date.now();
          mE > 0 && Date.now() < xE ? FE = setTimeout(NE, Math.min(mE, xE - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-WE)/1e3}s, letting it take clicks`), TE("bound"), EE(!1))
        };
      let FE = setTimeout(NE, mE);
      const wE = setTimeout((() => {
        bE("ended")
      }), Math.max(mE, XE));
      return () => {
        bE("ended")
      }
    }
  },
  7666: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      e: () => pE,
      f: () => uE
    });
    const uE = .05,
      OE = .25;

    function pE(EE, mE) {
      const XE = Number.parseFloat(mE.getComputedStyle(EE).opacity);
      return Number.isNaN(XE) ? 1 : XE
    }

    function lE(EE, mE, XE) {
      let uE = 1,
        OE = EE;
      for (; null !== OE;) uE *= pE(OE, XE), OE = OE === mE ? null : OE.parentElement;
      return uE
    }

    function UE(EE) {
      const mE = EE.ownerDocument.defaultView;
      if (null === mE) return !1;
      const XE = mE.innerWidth * mE.innerHeight * OE;
      for (const OE of EE.querySelectorAll("iframe")) {
        var pE;
        if (!(OE.clientWidth * OE.clientHeight < XE || !1 === (null === (pE = OE.checkVisibility) || void 0 === pE ? void 0 : pE.call(OE, {
            visibilityProperty: !0
          }))) && lE(OE, EE, mE) >= uE) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);