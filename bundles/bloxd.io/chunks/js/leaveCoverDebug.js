export const id = 55;
export const ids = [55];
export const modules = {
  8288: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      HOTBAR_SELECTOR: () => qm,
      POINTER_MARGIN_PX: () => Km,
      RECHECK_MS: () => Mm,
      iframeHost: () => Xm,
      isNear: () => om,
      leaveCoverLine: () => Zm,
      overlaps: () => nm,
      resetLeaveCoverDebugForTest: () => um,
      startLeaveCoverDebug: () => em,
      startLeaveCoverProbe: () => Tm,
      whereIs: () => jm
    });
    var dm = Um(8296),
      xm = Um(2342),
      Am = Um(8300),
      Dm = Um(2404);
    const Bm = 80;

    function Pm(mm) {
      const Hm = mm.trim().replace(/[\s=]+/g, ".").slice(0, Bm);
      return "" === Hm ? "-" : Hm
    }

    function Lm(mm) {
      const Hm = Number.parseFloat(mm.opacity);
      return Number.isNaN(Hm) ? 1 : Hm
    }

    function Fm(mm, Hm) {
      return String(Number(mm.toFixed(Hm)))
    }
    const hm = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function bm(mm, Hm) {
      const Um = Hm.getComputedStyle(mm);
      let dm = Lm(Um);
      for (let xm = mm.parentElement; null !== xm; xm = xm.parentElement) dm *= Lm(Hm.getComputedStyle(xm));
      return {
        opacity: `${Pm(Um.opacity)}/${Fm(dm,2)}`,
        visibility: Pm(Um.visibility),
        display: Pm(Um.display)
      }
    }

    function am(mm) {
      const Hm = mm.getBoundingClientRect();
      return `${Math.round(Hm.width)}x${Math.round(Hm.height)}`
    }

    function km() {
      if ((0, Dm.e)()) return "showing";
      const mm = (0, Dm.d)();
      return null === mm ? "-" : lm(mm.endedAt)
    }

    function Rm() {
      const mm = (0, Dm.q)();
      return null === mm ? "-" : Fm(mm / 1e3, 1)
    }

    function lm(mm) {
      return Fm(Math.max(0, performance.now() - mm) / 1e3, 1)
    }

    function Im() {
      const {
        waiting: mm,
        newest: Hm
      } = (0, Am.d)();
      if (mm) return "waiting";
      if (null === Hm || null === Hm.opened) return "-";
      const Um = `${Hm.opened.why}.${lm(Hm.opened.at)}`;
      return null === Hm.shown ? Um : `${Um}>${Hm.shown.why}.${lm(Hm.shown.at)}`
    }
    const Nm = 3;

    function sm() {
      const mm = (0, Am.g)();
      if (null === mm) return "-";
      if (0 === mm.length) return "none";
      const Hm = mm.slice(0, Nm).map((mm => `${mm.width}x${mm.height}.${mm.state}.${Fm(mm.playedS,1)}`)),
        Um = mm.length - Hm.length;
      return Hm.join("+") + (Um > 0 ? `+${Um}more` : "")
    }

    function pm(mm) {
      const Hm = mm.getElementById(Am.e),
        Um = mm.defaultView;
      if (null === Hm || null === Um) return "-";
      const dm = bm(Hm, Um),
        xm = Pm(Um.getComputedStyle(Hm).pointerEvents || "auto"),
        Dm = Hm.hasAttribute(Am.j) ? ".waiting" : "";
      return `${am(Hm)}.${dm.display}.${dm.visibility}.${dm.opacity}.${xm}${Dm}`
    }
    const Mm = 2e3,
      Km = 32,
      Qm = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      qm = ".HotBarContainer",
      cm = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Xm(mm, Hm) {
      const Um = mm.getAttribute("src");
      if (null === Um || "" === Um.trim()) return "none";
      try {
        const mm = new URL(Um, Hm);
        return "http:" === mm.protocol || "https:" === mm.protocol ? mm.hostname : mm.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function tm(mm) {
      const Hm = mm.closest(`#${Am.e}`);
      return null === Hm ? "no" : Hm === mm ? "self" : "inside"
    }

    function jm(mm, Hm) {
      return null !== mm.closest(Qm) ? "banner" : null !== Hm && Hm.contains(mm) ? "app" : "body"
    }

    function Zm(mm, Hm, Um, dm, xm) {
      var Am, Dm, Bm;
      if (null === mm || function(mm, Hm, Um) {
          return mm === Hm || Hm.contains(mm) || "hotbar" === Um && null !== mm.closest(cm)
        }(mm, Hm, xm)) return null;
      const Lm = mm.ownerDocument.defaultView,
        Fm = null === Lm || void 0 === Lm ? void 0 : Lm.getComputedStyle(mm),
        lm = null === Lm ? hm : bm(mm, Lm),
        Nm = "IFRAME" === mm.tagName ? mm : mm.contains(Hm) ? null : mm.querySelector("iframe"),
        Mm = null === Nm || null === Lm ? hm : bm(Nm, Lm);
      var Km;
      return `${xm} covered ${[["trigger",dm],["where",jm(mm,Um)],["tag",mm.tagName.toLowerCase()],["id",Pm(mm.id)],["class",Pm(null!==(Am=mm.getAttribute("class"))&&void 0!==Am?Am:"")],["z",Pm(null!==(Dm=null===Fm||void 0===Fm?void 0:Fm.zIndex)&&void 0!==Dm?Dm:"")],["position",Pm(null!==(Bm=null===Fm||void 0===Fm?void 0:Fm.position)&&void 0!==Bm?Bm:"")],["size",am(mm)],["iframe",null===Nm?"-":Pm(Xm(Nm,mm.ownerDocument.baseURI))],["preroll",tm(mm)],["opacity",lm.opacity],["visibility",lm.visibility],["display",lm.display],["frameSize",null===Nm?"-":am(Nm)],["frameOpacity",Mm.opacity],["frameVisibility",Mm.visibility],["frameDisplay",Mm.display],...(Km=mm.ownerDocument,[["adEndedAgo",km()],["adRequestedAgo",Rm()],["gate",Im()],["adVideo",sm()],["prerollLayer",pm(Km)]])].map((mm=>{let[Hm,Um]=mm;return`${Hm}=${Um}`})).join(" ")}`
    }

    function Cm(mm) {
      const Hm = mm.getBoundingClientRect();
      return 0 === Hm.width || 0 === Hm.height ? null : {
        x: Hm.left + Hm.width / 2,
        y: Hm.top + Hm.height / 2
      }
    }

    function nm(mm, Hm) {
      const Um = mm.getBoundingClientRect(),
        dm = Hm.getBoundingClientRect();
      return Math.max(Um.left, dm.left) < Math.min(Um.right, dm.right) && Math.max(Um.top, dm.top) < Math.min(Um.bottom, dm.bottom)
    }

    function om(mm, Hm, Um, dm) {
      const xm = mm.getBoundingClientRect();
      return Hm >= xm.left - dm && Hm <= xm.right + dm && Um >= xm.top - dm && Um <= xm.bottom + dm
    }

    function zm(mm) {
      (0, xm.j)("leavecover", mm)
    }
    const Jm = new Set;

    function um() {
      Jm.clear()
    }

    function Tm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zm;
      const dm = mm.ownerDocument,
        xm = dm.defaultView;
      if (null === xm) return () => {};
      const Am = (mm, Hm, xm, Am) => {
          if (null === mm) return;
          const Dm = dm.getElementById("root"),
            Bm = `${Am}.${jm(mm,Dm)}`,
            Pm = Zm(mm, Hm, Dm, xm, Am);
          null === Pm || Jm.has(Bm) || (Jm.add(Bm), Um(Pm))
        },
        Dm = Um => {
          const xm = mm.isConnected ? Cm(mm) : null;
          null !== xm && Am(dm.elementFromPoint(xm.x, xm.y), mm, Um, Hm)
        };
      let Bm = null;
      const Pm = mm => {
          Bm = {
            x: mm.clientX,
            y: mm.clientY
          }
        },
        Lm = "inventory" === Hm || "chest" === Hm,
        Fm = (mm, Hm, Um) => {
          const dm = Cm(Hm),
            xm = null !== dm && om(mm, dm.x, dm.y, 0),
            Dm = Bm,
            Pm = null !== Dm && om(Hm, Dm.x, Dm.y, Km);
          nm(mm, Hm) && (xm || Pm) && Am(mm, Hm, "blurIframe", Um)
        };
      let hm = null;
      const bm = () => {
          hm = setTimeout((() => {
            hm = null;
            const Um = dm.activeElement;
            if ("IFRAME" !== (null === Um || void 0 === Um ? void 0 : Um.tagName) || !mm.isConnected) return;
            Fm(Um, mm, Hm);
            const xm = Lm ? dm.querySelector(qm) : null;
            null !== xm && Fm(Um, xm, "hotbar")
          }), 0)
        },
        am = xm.requestAnimationFrame((() => {
          Dm("open")
        })),
        km = setTimeout((() => {
          Dm("recheck")
        }), Mm),
        Rm = Lm ? mm => {
          Pm(mm);
          const Hm = dm.querySelector(qm);
          null !== Hm && om(Hm, mm.clientX, mm.clientY, 0) && Am(dm.elementFromPoint(mm.clientX, mm.clientY), Hm, "pointerup" === mm.type ? "pointerup" : "pointerdown", "hotbar")
        } : Pm;
      return xm.addEventListener("pointermove", Pm, {
        capture: !0,
        passive: !0
      }), xm.addEventListener("pointerdown", Rm, {
        capture: !0,
        passive: !0
      }), xm.addEventListener("pointerup", Rm, {
        capture: !0,
        passive: !0
      }), xm.addEventListener("blur", bm), () => {
        xm.cancelAnimationFrame(am), clearTimeout(km), null !== hm && clearTimeout(hm), xm.removeEventListener("pointermove", Pm, {
          capture: !0
        }), xm.removeEventListener("pointerdown", Rm, {
          capture: !0
        }), xm.removeEventListener("pointerup", Rm, {
          capture: !0
        }), xm.removeEventListener("blur", bm)
      }
    }

    function em() {
      (0, dm.g)(((mm, Hm) => Tm(mm, Hm)))
    }
  },
  8296: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am() {
      return dm
    }
  },
  8300: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => sm,
      d: () => hm,
      e: () => xm,
      g: () => bm,
      j: () => Am,
      k: () => lm
    });
    var dm = Um(8305);
    const xm = "preroll",
      Am = "data-preroll-waiting",
      Dm = 1e4,
      Bm = /click the play icon/i,
      Pm = 200;
    let Lm = 0,
      Fm = null;

    function hm() {
      return {
        waiting: Lm > 0,
        newest: Fm
      }
    }

    function bm() {
      const mm = document.getElementById(xm);
      return null === mm ? null : am(mm).filter(km).map((mm => ({
        width: mm.clientWidth,
        height: mm.clientHeight,
        state: mm.ended ? "ended" : Rm(mm) ? "playing" : "paused",
        playedS: mm.currentTime
      })))
    }

    function am(mm) {
      const Hm = [...mm.querySelectorAll("video")];
      for (const Um of mm.querySelectorAll("iframe")) {
        let mm = null;
        try {
          mm = Um.contentDocument
        } catch {}
        null !== mm && Hm.push(...am(mm))
      }
      return Hm
    }

    function km(mm) {
      return mm.clientWidth > 1 && mm.clientHeight > 1
    }

    function Rm(mm) {
      return !mm.paused && mm.currentTime > 0
    }
    const lm = 6e4,
      Im = 1e3,
      Nm = 5e3;

    function sm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lm;
      const hm = document.getElementById(xm);
      if (null === hm) return mm(!0), () => {};
      const bm = {
        opened: null,
        shown: null
      };
      Fm = bm;
      let sm = !1;
      const pm = mm => {
        sm || (sm = !0, bm.opened = {
          why: mm,
          at: performance.now()
        }, clearTimeout(rm), Lm--, 0 === Lm && hm.removeAttribute(Am))
      };
      let Mm = !1;
      const Km = Hm => {
          if (Mm) return;
          Mm = !0, clearInterval(om), clearTimeout(gm), nm.disconnect(), cm.clear();
          for (const mm of um) mm.removeEventListener("resize", Jm);
          window.removeEventListener("orientationchange", Jm), jm.abort();
          const Um = sm;
          pm(Hm), "ended" !== Hm && (Um && (bm.shown = {
            why: Hm,
            at: performance.now()
          }), mm(!0))
        },
        Qm = new WeakSet,
        qm = new WeakSet,
        cm = new Set,
        Xm = mm => {
          nm.observe(mm, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        tm = new WeakSet,
        jm = new AbortController,
        Zm = mm => {
          if (Mm) return;
          tm.has(mm) || (tm.add(mm), mm.addEventListener("load", (() => {
            Zm(mm)
          }), {
            signal: jm.signal
          }));
          let Hm = null;
          try {
            Hm = mm.contentDocument
          } catch {}
          if (null !== Hm && !cm.has(Hm)) {
            cm.add(Hm), Xm(Hm);
            for (const mm of Hm.querySelectorAll("iframe")) Zm(mm)
          }
        },
        Cm = mm => {
          let Hm = !1;
          for (const xm of mm) {
            var Um;
            "characterData" === xm.type && Bm.test(null !== (Um = xm.target.textContent) && void 0 !== Um ? Um : "") && (Hm = !0), "attributes" === xm.type && (null === xm.oldValue || xm.target.hasAttribute("autoplay") || Qm.add(xm.target));
            for (const mm of xm.addedNodes) {
              var dm;
              if (Bm.test(null !== (dm = mm.textContent) && void 0 !== dm ? dm : "") && (Hm = !0), "IFRAME" === mm.nodeName) Zm(mm);
              else if (mm.nodeType === Node.ELEMENT_NODE)
                for (const Hm of mm.querySelectorAll("iframe")) Zm(Hm)
            }
          }
          Hm && Km("clickToPlay")
        },
        nm = new MutationObserver(Cm);
      Xm(hm);
      for (const dm of hm.querySelectorAll("iframe")) Zm(dm);
      Lm++, hm.setAttribute(Am, "");
      const om = setInterval((() => {
        if (Cm(nm.takeRecords()), !Mm) {
          for (const mm of hm.querySelectorAll("iframe")) Zm(mm);
          if ((0, dm.e)(hm)) Km("frame");
          else
            for (const mm of am(hm))
              if (mm.autoplay ? qm.add(mm) : qm.has(mm) && Qm.add(mm), km(mm) && (Rm(mm) || Qm.has(mm) && !mm.autoplay)) return void Km("video")
        }
      }), Pm);
      let zm = -1 / 0;
      const Jm = () => {
          zm = Date.now()
        },
        um = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const dm of um) dm.addEventListener("resize", Jm);
      window.addEventListener("orientationchange", Jm);
      const Tm = Date.now(),
        em = Tm + Hm + Nm,
        Sm = () => {
          const Hm = zm + Im - Date.now();
          Hm > 0 && Date.now() < em ? rm = setTimeout(Sm, Math.min(Hm, em - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Tm)/1e3}s, letting it take clicks`), pm("bound"), mm(!1))
        };
      let rm = setTimeout(Sm, Hm);
      const gm = setTimeout((() => {
        Km("ended")
      }), Math.max(Hm, Um));
      return () => {
        Km("ended")
      }
    }
  },
  8305: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      j: () => dm
    });
    const dm = .05,
      xm = .25;

    function Am(mm, Hm) {
      const Um = Number.parseFloat(Hm.getComputedStyle(mm).opacity);
      return Number.isNaN(Um) ? 1 : Um
    }

    function Dm(mm, Hm, Um) {
      let dm = 1,
        xm = mm;
      for (; null !== xm;) dm *= Am(xm, Um), xm = xm === Hm ? null : xm.parentElement;
      return dm
    }

    function Bm(mm) {
      const Hm = mm.ownerDocument.defaultView;
      if (null === Hm) return !1;
      const Um = Hm.innerWidth * Hm.innerHeight * xm;
      for (const xm of mm.querySelectorAll("iframe")) {
        var Am;
        if (!(xm.clientWidth * xm.clientHeight < Um || !1 === (null === (Am = xm.checkVisibility) || void 0 === Am ? void 0 : Am.call(xm, {
            visibilityProperty: !0
          }))) && Dm(xm, mm, Hm) >= dm) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);