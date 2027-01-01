export const id = 55;
export const ids = [55];
export const modules = {
  8474: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      HOTBAR_SELECTOR: () => aC,
      POINTER_MARGIN_PX: () => WC,
      RECHECK_MS: () => PC,
      iframeHost: () => RC,
      isNear: () => DC,
      leaveCoverLine: () => ZC,
      overlaps: () => QC,
      resetLeaveCoverDebugForTest: () => dC,
      startLeaveCoverDebug: () => TC,
      startLeaveCoverProbe: () => hC,
      whereIs: () => bC
    });
    var IC = zC(8480),
      wC = zC(2370),
      cC = zC(8483),
      gC = zC(2425);
    const yC = 80;

    function kC(CC) {
      const FC = CC.trim().replace(/[\s=]+/g, ".").slice(0, yC);
      return "" === FC ? "-" : FC
    }

    function GC(CC) {
      const FC = Number.parseFloat(CC.opacity);
      return Number.isNaN(FC) ? 1 : FC
    }

    function vC(CC, FC) {
      return String(Number(CC.toFixed(FC)))
    }
    const pC = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function nC(CC, FC) {
      const zC = FC.getComputedStyle(CC);
      let IC = GC(zC);
      for (let wC = CC.parentElement; null !== wC; wC = wC.parentElement) IC *= GC(FC.getComputedStyle(wC));
      return {
        opacity: `${kC(zC.opacity)}/${vC(IC,2)}`,
        visibility: kC(zC.visibility),
        display: kC(zC.display)
      }
    }

    function MC(CC) {
      const FC = CC.getBoundingClientRect();
      return `${Math.round(FC.width)}x${Math.round(FC.height)}`
    }

    function NC() {
      if ((0, gC.d)()) return "showing";
      const CC = (0, gC.b)();
      return null === CC ? "-" : tC(CC.endedAt)
    }

    function iC() {
      const CC = (0, gC.q)();
      return null === CC ? "-" : vC(CC / 1e3, 1)
    }

    function tC(CC) {
      return vC(Math.max(0, performance.now() - CC) / 1e3, 1)
    }

    function JC() {
      const {
        waiting: CC,
        newest: FC
      } = (0, cC.f)();
      if (CC) return "waiting";
      if (null === FC || null === FC.opened) return "-";
      const zC = `${FC.opened.why}.${tC(FC.opened.at)}`;
      return null === FC.shown ? zC : `${zC}>${FC.shown.why}.${tC(FC.shown.at)}`
    }
    const fC = 3;

    function UC() {
      const CC = (0, cC.j)();
      if (null === CC) return "-";
      if (0 === CC.length) return "none";
      const FC = CC.slice(0, fC).map((CC => `${CC.width}x${CC.height}.${CC.state}.${vC(CC.playedS,1)}`)),
        zC = CC.length - FC.length;
      return FC.join("+") + (zC > 0 ? `+${zC}more` : "")
    }

    function SC(CC) {
      const FC = CC.getElementById(cC.h),
        zC = CC.defaultView;
      if (null === FC || null === zC) return "-";
      const IC = nC(FC, zC),
        wC = kC(zC.getComputedStyle(FC).pointerEvents || "auto"),
        gC = FC.hasAttribute(cC.n) ? ".waiting" : "";
      return `${MC(FC)}.${IC.display}.${IC.visibility}.${IC.opacity}.${wC}${gC}`
    }
    const PC = 2e3,
      WC = 32,
      VC = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      aC = ".HotBarContainer",
      HC = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function RC(CC, FC) {
      const zC = CC.getAttribute("src");
      if (null === zC || "" === zC.trim()) return "none";
      try {
        const CC = new URL(zC, FC);
        return "http:" === CC.protocol || "https:" === CC.protocol ? CC.hostname : CC.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function OC(CC) {
      const FC = CC.closest(`#${cC.h}`);
      return null === FC ? "no" : FC === CC ? "self" : "inside"
    }

    function bC(CC, FC) {
      return null !== CC.closest(VC) ? "banner" : null !== FC && FC.contains(CC) ? "app" : "body"
    }

    function xC(CC, FC, zC) {
      return CC === FC || FC.contains(CC) || "hotbar" === zC && null !== CC.closest(HC)
    }

    function ZC(CC, FC, zC, IC, wC) {
      var cC, gC, yC;
      if (null === CC || xC(CC, FC, wC)) return null;
      const GC = CC.ownerDocument.defaultView,
        vC = null === GC || void 0 === GC ? void 0 : GC.getComputedStyle(CC),
        tC = null === GC ? pC : nC(CC, GC),
        fC = "IFRAME" === CC.tagName ? CC : CC.contains(FC) ? null : CC.querySelector("iframe"),
        PC = null === fC || null === GC ? pC : nC(fC, GC);
      var WC;
      return `${wC} covered ${[["trigger",IC],["where",bC(CC,zC)],["tag",CC.tagName.toLowerCase()],["id",kC(CC.id)],["class",kC(null!==(cC=CC.getAttribute("class"))&&void 0!==cC?cC:"")],["z",kC(null!==(gC=null===vC||void 0===vC?void 0:vC.zIndex)&&void 0!==gC?gC:"")],["position",kC(null!==(yC=null===vC||void 0===vC?void 0:vC.position)&&void 0!==yC?yC:"")],["size",MC(CC)],["iframe",null===fC?"-":kC(RC(fC,CC.ownerDocument.baseURI))],["preroll",OC(CC)],["opacity",tC.opacity],["visibility",tC.visibility],["display",tC.display],["frameSize",null===fC?"-":MC(fC)],["frameOpacity",PC.opacity],["frameVisibility",PC.visibility],["frameDisplay",PC.display],...(WC=CC.ownerDocument,[["adEndedAgo",NC()],["adRequestedAgo",iC()],["gate",JC()],["adVideo",UC()],["prerollLayer",SC(WC)]])].map((CC=>{let[FC,zC]=CC;return`${FC}=${zC}`})).join(" ")}`
    }

    function EC(CC) {
      const FC = CC.getBoundingClientRect();
      return 0 === FC.width || 0 === FC.height ? null : {
        x: FC.left + FC.width / 2,
        y: FC.top + FC.height / 2
      }
    }

    function QC(CC, FC) {
      const zC = CC.getBoundingClientRect(),
        IC = FC.getBoundingClientRect();
      return Math.max(zC.left, IC.left) < Math.min(zC.right, IC.right) && Math.max(zC.top, IC.top) < Math.min(zC.bottom, IC.bottom)
    }

    function DC(CC, FC, zC, IC) {
      const wC = CC.getBoundingClientRect();
      return FC >= wC.left - IC && FC <= wC.right + IC && zC >= wC.top - IC && zC <= wC.bottom + IC
    }

    function uC(CC) {
      (0, wC.l)("leavecover", CC)
    }
    const qC = new Set;

    function dC() {
      qC.clear()
    }

    function hC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uC;
      const IC = CC.ownerDocument,
        wC = IC.defaultView;
      if (null === wC) return () => {};
      const cC = (CC, FC, wC, cC) => {
          if (null === CC) return;
          const gC = IC.getElementById("root"),
            yC = `${cC}.${bC(CC,gC)}`,
            kC = ZC(CC, FC, gC, wC, cC);
          null === kC || qC.has(yC) || (qC.add(yC), zC(kC))
        },
        gC = zC => {
          const wC = CC.isConnected ? EC(CC) : null;
          null !== wC && cC(IC.elementFromPoint(wC.x, wC.y), CC, zC, FC)
        };
      let yC = null;
      const kC = CC => {
          yC = {
            x: CC.clientX,
            y: CC.clientY
          }
        },
        GC = "inventory" === FC || "chest" === FC,
        vC = (CC, FC, zC) => {
          const IC = EC(FC),
            wC = null !== IC && DC(CC, IC.x, IC.y, 0),
            gC = yC,
            kC = null !== gC && DC(FC, gC.x, gC.y, WC);
          QC(CC, FC) && (wC || kC) && cC(CC, FC, "blurIframe", zC)
        };
      let pC = null;
      const nC = () => {
          pC = setTimeout((() => {
            pC = null;
            const zC = IC.activeElement;
            if ("IFRAME" !== (null === zC || void 0 === zC ? void 0 : zC.tagName) || !CC.isConnected) return;
            vC(zC, CC, FC);
            const wC = GC ? IC.querySelector(aC) : null;
            null !== wC && vC(zC, wC, "hotbar")
          }), 0)
        },
        MC = wC.requestAnimationFrame((() => {
          gC("open")
        })),
        NC = setTimeout((() => {
          gC("recheck")
        }), PC),
        iC = GC ? CC => {
          kC(CC);
          const FC = IC.querySelector(aC);
          null !== FC && DC(FC, CC.clientX, CC.clientY, 0) && cC(IC.elementFromPoint(CC.clientX, CC.clientY), FC, "pointerup" === CC.type ? "pointerup" : "pointerdown", "hotbar")
        } : kC;
      return wC.addEventListener("pointermove", kC, {
        capture: !0,
        passive: !0
      }), wC.addEventListener("pointerdown", iC, {
        capture: !0,
        passive: !0
      }), wC.addEventListener("pointerup", iC, {
        capture: !0,
        passive: !0
      }), wC.addEventListener("blur", nC), () => {
        wC.cancelAnimationFrame(MC), clearTimeout(NC), null !== pC && clearTimeout(pC), wC.removeEventListener("pointermove", kC, {
          capture: !0
        }), wC.removeEventListener("pointerdown", iC, {
          capture: !0
        }), wC.removeEventListener("pointerup", iC, {
          capture: !0
        }), wC.removeEventListener("blur", nC)
      }
    }

    function TC() {
      (0, IC.h)(((CC, FC) => hC(CC, FC)))
    }
  },
  8480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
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