export const id = 55;
export const ids = [55];
export const modules = {
  8298: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      HOTBAR_SELECTOR: () => PD,
      POINTER_MARGIN_PX: () => MD,
      RECHECK_MS: () => wD,
      iframeHost: () => GD,
      isNear: () => qD,
      leaveCoverLine: () => HD,
      overlaps: () => rD,
      resetLeaveCoverDebugForTest: () => RD,
      startLeaveCoverDebug: () => oD,
      startLeaveCoverProbe: () => XD,
      whereIs: () => KD
    });
    var cD = aD(8304),
      mD = aD(2381),
      kD = aD(8312),
      TD = aD(2441);
    const vD = 80;

    function nD(DD) {
      const ED = DD.trim().replace(/[\s=]+/g, ".").slice(0, vD);
      return "" === ED ? "-" : ED
    }

    function sD(DD) {
      const ED = Number.parseFloat(DD.opacity);
      return Number.isNaN(ED) ? 1 : ED
    }

    function ID(DD, ED) {
      return String(Number(DD.toFixed(ED)))
    }
    const uD = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function yD(DD, ED) {
      const aD = ED.getComputedStyle(DD);
      let cD = sD(aD);
      for (let mD = DD.parentElement; null !== mD; mD = mD.parentElement) cD *= sD(ED.getComputedStyle(mD));
      return {
        opacity: `${nD(aD.opacity)}/${ID(cD,2)}`,
        visibility: nD(aD.visibility),
        display: nD(aD.display)
      }
    }

    function SD(DD) {
      const ED = DD.getBoundingClientRect();
      return `${Math.round(ED.width)}x${Math.round(ED.height)}`
    }

    function CD() {
      if ((0, TD.f)()) return "showing";
      const DD = (0, TD.e)();
      return null === DD ? "-" : jD(DD.endedAt)
    }

    function FD() {
      const DD = (0, TD.p)();
      return null === DD ? "-" : ID(DD / 1e3, 1)
    }

    function jD(DD) {
      return ID(Math.max(0, performance.now() - DD) / 1e3, 1)
    }

    function VD() {
      const {
        waiting: DD,
        newest: ED
      } = (0, kD.e)();
      if (DD) return "waiting";
      if (null === ED || null === ED.opened) return "-";
      const aD = `${ED.opened.why}.${jD(ED.opened.at)}`;
      return null === ED.shown ? aD : `${aD}>${ED.shown.why}.${jD(ED.shown.at)}`
    }
    const eD = 3;

    function bD() {
      const DD = (0, kD.m)();
      if (null === DD) return "-";
      if (0 === DD.length) return "none";
      const ED = DD.slice(0, eD).map((DD => `${DD.width}x${DD.height}.${DD.state}.${ID(DD.playedS,1)}`)),
        aD = DD.length - ED.length;
      return ED.join("+") + (aD > 0 ? `+${aD}more` : "")
    }

    function WD(DD) {
      const ED = DD.getElementById(kD.i),
        aD = DD.defaultView;
      if (null === ED || null === aD) return "-";
      const cD = yD(ED, aD),
        mD = nD(aD.getComputedStyle(ED).pointerEvents || "auto"),
        TD = ED.hasAttribute(kD.p) ? ".waiting" : "";
      return `${SD(ED)}.${cD.display}.${cD.visibility}.${cD.opacity}.${mD}${TD}`
    }
    const wD = 2e3,
      MD = 32,
      AD = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      PD = ".HotBarContainer",
      ND = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function GD(DD, ED) {
      const aD = DD.getAttribute("src");
      if (null === aD || "" === aD.trim()) return "none";
      try {
        const DD = new URL(aD, ED);
        return "http:" === DD.protocol || "https:" === DD.protocol ? DD.hostname : DD.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function tD(DD) {
      const ED = DD.closest(`#${kD.i}`);
      return null === ED ? "no" : ED === DD ? "self" : "inside"
    }

    function KD(DD, ED) {
      return null !== DD.closest(AD) ? "banner" : null !== ED && ED.contains(DD) ? "app" : "body"
    }

    function HD(DD, ED, aD, cD, mD) {
      var kD, TD, vD;
      if (null === DD || function(DD, ED, aD) {
          return DD === ED || ED.contains(DD) || "hotbar" === aD && null !== DD.closest(ND)
        }(DD, ED, mD)) return null;
      const sD = DD.ownerDocument.defaultView,
        ID = null === sD || void 0 === sD ? void 0 : sD.getComputedStyle(DD),
        jD = null === sD ? uD : yD(DD, sD),
        eD = "IFRAME" === DD.tagName ? DD : DD.contains(ED) ? null : DD.querySelector("iframe"),
        wD = null === eD || null === sD ? uD : yD(eD, sD);
      var MD;
      return `${mD} covered ${[["trigger",cD],["where",KD(DD,aD)],["tag",DD.tagName.toLowerCase()],["id",nD(DD.id)],["class",nD(null!==(kD=DD.getAttribute("class"))&&void 0!==kD?kD:"")],["z",nD(null!==(TD=null===ID||void 0===ID?void 0:ID.zIndex)&&void 0!==TD?TD:"")],["position",nD(null!==(vD=null===ID||void 0===ID?void 0:ID.position)&&void 0!==vD?vD:"")],["size",SD(DD)],["iframe",null===eD?"-":nD(GD(eD,DD.ownerDocument.baseURI))],["preroll",tD(DD)],["opacity",jD.opacity],["visibility",jD.visibility],["display",jD.display],["frameSize",null===eD?"-":SD(eD)],["frameOpacity",wD.opacity],["frameVisibility",wD.visibility],["frameDisplay",wD.display],...(MD=DD.ownerDocument,[["adEndedAgo",CD()],["adRequestedAgo",FD()],["gate",VD()],["adVideo",bD()],["prerollLayer",WD(MD)]])].map((DD=>{let[ED,aD]=DD;return`${ED}=${aD}`})).join(" ")}`
    }

    function QD(DD) {
      const ED = DD.getBoundingClientRect();
      return 0 === ED.width || 0 === ED.height ? null : {
        x: ED.left + ED.width / 2,
        y: ED.top + ED.height / 2
      }
    }

    function rD(DD, ED) {
      const aD = DD.getBoundingClientRect(),
        cD = ED.getBoundingClientRect();
      return Math.max(aD.left, cD.left) < Math.min(aD.right, cD.right) && Math.max(aD.top, cD.top) < Math.min(aD.bottom, cD.bottom)
    }

    function qD(DD, ED, aD, cD) {
      const mD = DD.getBoundingClientRect();
      return ED >= mD.left - cD && ED <= mD.right + cD && aD >= mD.top - cD && aD <= mD.bottom + cD
    }

    function BD(DD) {
      (0, mD.k)("leavecover", DD)
    }
    const JD = new Set;

    function RD() {
      JD.clear()
    }

    function XD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BD;
      const cD = DD.ownerDocument,
        mD = cD.defaultView;
      if (null === mD) return () => {};
      const kD = (DD, ED, mD, kD) => {
          if (null === DD) return;
          const TD = cD.getElementById("root"),
            vD = `${kD}.${KD(DD,TD)}`,
            nD = HD(DD, ED, TD, mD, kD);
          null === nD || JD.has(vD) || (JD.add(vD), aD(nD))
        },
        TD = aD => {
          const mD = DD.isConnected ? QD(DD) : null;
          null !== mD && kD(cD.elementFromPoint(mD.x, mD.y), DD, aD, ED)
        };
      let vD = null;
      const nD = DD => {
          vD = {
            x: DD.clientX,
            y: DD.clientY
          }
        },
        sD = "inventory" === ED || "chest" === ED,
        ID = (DD, ED, aD) => {
          const cD = QD(ED),
            mD = null !== cD && qD(DD, cD.x, cD.y, 0),
            TD = vD,
            nD = null !== TD && qD(ED, TD.x, TD.y, MD);
          rD(DD, ED) && (mD || nD) && kD(DD, ED, "blurIframe", aD)
        };
      let uD = null;
      const yD = () => {
          uD = setTimeout((() => {
            uD = null;
            const aD = cD.activeElement;
            if ("IFRAME" !== (null === aD || void 0 === aD ? void 0 : aD.tagName) || !DD.isConnected) return;
            ID(aD, DD, ED);
            const mD = sD ? cD.querySelector(PD) : null;
            null !== mD && ID(aD, mD, "hotbar")
          }), 0)
        },
        SD = mD.requestAnimationFrame((() => {
          TD("open")
        })),
        CD = setTimeout((() => {
          TD("recheck")
        }), wD),
        FD = sD ? DD => {
          nD(DD);
          const ED = cD.querySelector(PD);
          null !== ED && qD(ED, DD.clientX, DD.clientY, 0) && kD(cD.elementFromPoint(DD.clientX, DD.clientY), ED, "pointerup" === DD.type ? "pointerup" : "pointerdown", "hotbar")
        } : nD;
      return mD.addEventListener("pointermove", nD, {
        capture: !0,
        passive: !0
      }), mD.addEventListener("pointerdown", FD, {
        capture: !0,
        passive: !0
      }), mD.addEventListener("pointerup", FD, {
        capture: !0,
        passive: !0
      }), mD.addEventListener("blur", yD), () => {
        mD.cancelAnimationFrame(SD), clearTimeout(CD), null !== uD && clearTimeout(uD), mD.removeEventListener("pointermove", nD, {
          capture: !0
        }), mD.removeEventListener("pointerdown", FD, {
          capture: !0
        }), mD.removeEventListener("pointerup", FD, {
          capture: !0
        }), mD.removeEventListener("blur", yD)
      }
    }

    function oD() {
      (0, cD.g)(((DD, ED) => XD(DD, ED)))
    }
  },
  8304: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      g: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD() {
      return cD
    }
  },
  8312: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => bD,
      e: () => uD,
      i: () => mD,
      m: () => yD,
      p: () => kD,
      t: () => jD
    });
    var cD = aD(8321);
    const mD = "preroll",
      kD = "data-preroll-waiting",
      TD = 1e4,
      vD = /click the play icon/i,
      nD = 200;
    let sD = 0,
      ID = null;

    function uD() {
      return {
        waiting: sD > 0,
        newest: ID
      }
    }

    function yD() {
      const DD = document.getElementById(mD);
      return null === DD ? null : SD(DD).filter(CD).map((DD => ({
        width: DD.clientWidth,
        height: DD.clientHeight,
        state: DD.ended ? "ended" : FD(DD) ? "playing" : "paused",
        playedS: DD.currentTime
      })))
    }

    function SD(DD) {
      const ED = [...DD.querySelectorAll("video")];
      for (const aD of DD.querySelectorAll("iframe")) {
        let DD = null;
        try {
          DD = aD.contentDocument
        } catch {}
        null !== DD && ED.push(...SD(DD))
      }
      return ED
    }

    function CD(DD) {
      return DD.clientWidth > 1 && DD.clientHeight > 1
    }

    function FD(DD) {
      return !DD.paused && DD.currentTime > 0
    }
    const jD = 6e4,
      VD = 1e3,
      eD = 5e3;

    function bD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD;
      const uD = document.getElementById(mD);
      if (null === uD) return DD(!0), () => {};
      const yD = {
        opened: null,
        shown: null
      };
      ID = yD;
      let bD = !1;
      const WD = DD => {
        bD || (bD = !0, yD.opened = {
          why: DD,
          at: performance.now()
        }, clearTimeout(xD), sD--, 0 === sD && uD.removeAttribute(kD))
      };
      let wD = !1;
      const MD = ED => {
          if (wD) return;
          wD = !0, clearInterval(qD), clearTimeout(iD), rD.disconnect(), ND.clear();
          for (const DD of RD) DD.removeEventListener("resize", JD);
          window.removeEventListener("orientationchange", JD), KD.abort();
          const aD = bD;
          WD(ED), "ended" !== ED && (aD && (yD.shown = {
            why: ED,
            at: performance.now()
          }), DD(!0))
        },
        AD = new WeakSet,
        PD = new WeakSet,
        ND = new Set,
        GD = DD => {
          rD.observe(DD, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        tD = new WeakSet,
        KD = new AbortController,
        HD = DD => {
          if (wD) return;
          tD.has(DD) || (tD.add(DD), DD.addEventListener("load", (() => {
            HD(DD)
          }), {
            signal: KD.signal
          }));
          let ED = null;
          try {
            ED = DD.contentDocument
          } catch {}
          if (null !== ED && !ND.has(ED)) {
            ND.add(ED), GD(ED);
            for (const DD of ED.querySelectorAll("iframe")) HD(DD)
          }
        },
        QD = DD => {
          let ED = !1;
          for (const mD of DD) {
            var aD;
            "characterData" === mD.type && vD.test(null !== (aD = mD.target.textContent) && void 0 !== aD ? aD : "") && (ED = !0), "attributes" === mD.type && (null === mD.oldValue || mD.target.hasAttribute("autoplay") || AD.add(mD.target));
            for (const DD of mD.addedNodes) {
              var cD;
              if (vD.test(null !== (cD = DD.textContent) && void 0 !== cD ? cD : "") && (ED = !0), "IFRAME" === DD.nodeName) HD(DD);
              else if (DD.nodeType === Node.ELEMENT_NODE)
                for (const ED of DD.querySelectorAll("iframe")) HD(ED)
            }
          }
          ED && MD("clickToPlay")
        },
        rD = new MutationObserver(QD);
      GD(uD);
      for (const cD of uD.querySelectorAll("iframe")) HD(cD);
      sD++, uD.setAttribute(kD, "");
      const qD = setInterval((() => {
        if (QD(rD.takeRecords()), !wD) {
          for (const DD of uD.querySelectorAll("iframe")) HD(DD);
          if ((0, cD.c)(uD)) MD("frame");
          else
            for (const DD of SD(uD))
              if (DD.autoplay ? PD.add(DD) : PD.has(DD) && AD.add(DD), CD(DD) && (FD(DD) || AD.has(DD) && !DD.autoplay)) return void MD("video")
        }
      }), nD);
      let BD = -1 / 0;
      const JD = () => {
          BD = Date.now()
        },
        RD = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const cD of RD) cD.addEventListener("resize", JD);
      window.addEventListener("orientationchange", JD);
      const XD = Date.now(),
        oD = XD + ED + eD,
        LD = () => {
          const ED = BD + VD - Date.now();
          ED > 0 && Date.now() < oD ? xD = setTimeout(LD, Math.min(ED, oD - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-XD)/1e3}s, letting it take clicks`), WD("bound"), DD(!1))
        };
      let xD = setTimeout(LD, ED);
      const iD = setTimeout((() => {
        MD("ended")
      }), Math.max(ED, aD));
      return () => {
        MD("ended")
      }
    }
  },
  8321: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => kD,
      i: () => cD
    });
    const cD = .05,
      mD = .25;

    function kD(DD, ED) {
      const aD = Number.parseFloat(ED.getComputedStyle(DD).opacity);
      return Number.isNaN(aD) ? 1 : aD
    }

    function TD(DD, ED, aD) {
      let cD = 1,
        mD = DD;
      for (; null !== mD;) cD *= kD(mD, aD), mD = mD === ED ? null : mD.parentElement;
      return cD
    }

    function vD(DD) {
      const ED = DD.ownerDocument.defaultView;
      if (null === ED) return !1;
      const aD = ED.innerWidth * ED.innerHeight * mD;
      for (const mD of DD.querySelectorAll("iframe")) {
        var kD;
        if (!(mD.clientWidth * mD.clientHeight < aD || !1 === (null === (kD = mD.checkVisibility) || void 0 === kD ? void 0 : kD.call(mD, {
            visibilityProperty: !0
          }))) && TD(mD, DD, ED) >= cD) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);