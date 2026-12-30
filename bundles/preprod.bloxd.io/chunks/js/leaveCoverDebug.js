export const id = 55;
export const ids = [55];
export const modules = {
  8283: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      HOTBAR_SELECTOR: () => om,
      POINTER_MARGIN_PX: () => Zm,
      RECHECK_MS: () => Am,
      iframeHost: () => Tm,
      isNear: () => hm,
      leaveCoverLine: () => sm,
      overlaps: () => fm,
      resetLeaveCoverDebugForTest: () => wm,
      startLeaveCoverDebug: () => Em,
      startLeaveCoverProbe: () => Im,
      whereIs: () => dm
    });
    var am = Qm(8287),
      Xm = Qm(2338),
      Om = Qm(8293),
      nm = Qm(2369);
    const gm = 80;

    function Ym(mm) {
      const xm = mm.trim().replace(/[\s=]+/g, ".").slice(0, gm);
      return "" === xm ? "-" : xm
    }

    function cm(mm) {
      const xm = Number.parseFloat(mm.opacity);
      return Number.isNaN(xm) ? 1 : xm
    }

    function Km(mm, xm) {
      return String(Number(mm.toFixed(xm)))
    }
    const ym = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function em(mm, xm) {
      const Qm = xm.getComputedStyle(mm);
      let am = cm(Qm);
      for (let Xm = mm.parentElement; null !== Xm; Xm = Xm.parentElement) am *= cm(xm.getComputedStyle(Xm));
      return {
        opacity: `${Ym(Qm.opacity)}/${Km(am,2)}`,
        visibility: Ym(Qm.visibility),
        display: Ym(Qm.display)
      }
    }

    function Fm(mm) {
      const xm = mm.getBoundingClientRect();
      return `${Math.round(xm.width)}x${Math.round(xm.height)}`
    }

    function bm() {
      if ((0, nm.g)()) return "showing";
      const mm = (0, nm.d)();
      return null === mm ? "-" : Dm(mm.endedAt)
    }

    function Vm() {
      const mm = (0, nm.u)();
      return null === mm ? "-" : Km(mm / 1e3, 1)
    }

    function Dm(mm) {
      return Km(Math.max(0, performance.now() - mm) / 1e3, 1)
    }

    function um() {
      const {
        waiting: mm,
        newest: xm
      } = (0, Om.e)();
      if (mm) return "waiting";
      if (null === xm || null === xm.opened) return "-";
      const Qm = `${xm.opened.why}.${Dm(xm.opened.at)}`;
      return null === xm.shown ? Qm : `${Qm}>${xm.shown.why}.${Dm(xm.shown.at)}`
    }
    const Pm = 3;

    function tm() {
      const mm = (0, Om.h)();
      if (null === mm) return "-";
      if (0 === mm.length) return "none";
      const xm = mm.slice(0, Pm).map((mm => `${mm.width}x${mm.height}.${mm.state}.${Km(mm.playedS,1)}`)),
        Qm = mm.length - xm.length;
      return xm.join("+") + (Qm > 0 ? `+${Qm}more` : "")
    }

    function Jm(mm) {
      const xm = mm.getElementById(Om.g),
        Qm = mm.defaultView;
      if (null === xm || null === Qm) return "-";
      const am = em(xm, Qm),
        Xm = Ym(Qm.getComputedStyle(xm).pointerEvents || "auto"),
        nm = xm.hasAttribute(Om.k) ? ".waiting" : "";
      return `${Fm(xm)}.${am.display}.${am.visibility}.${am.opacity}.${Xm}${nm}`
    }
    const Am = 2e3,
      Zm = 32,
      km = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      om = ".HotBarContainer",
      Sm = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Tm(mm, xm) {
      const Qm = mm.getAttribute("src");
      if (null === Qm || "" === Qm.trim()) return "none";
      try {
        const mm = new URL(Qm, xm);
        return "http:" === mm.protocol || "https:" === mm.protocol ? mm.hostname : mm.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function rm(mm) {
      const xm = mm.closest(`#${Om.g}`);
      return null === xm ? "no" : xm === mm ? "self" : "inside"
    }

    function dm(mm, xm) {
      return null !== mm.closest(km) ? "banner" : null !== xm && xm.contains(mm) ? "app" : "body"
    }

    function sm(mm, xm, Qm, am, Xm) {
      var Om, nm, gm;
      if (null === mm || function(mm, xm, Qm) {
          return mm === xm || xm.contains(mm) || "hotbar" === Qm && null !== mm.closest(Sm)
        }(mm, xm, Xm)) return null;
      const cm = mm.ownerDocument.defaultView,
        Km = null === cm || void 0 === cm ? void 0 : cm.getComputedStyle(mm),
        Dm = null === cm ? ym : em(mm, cm),
        Pm = "IFRAME" === mm.tagName ? mm : mm.contains(xm) ? null : mm.querySelector("iframe"),
        Am = null === Pm || null === cm ? ym : em(Pm, cm);
      var Zm;
      return `${Xm} covered ${[["trigger",am],["where",dm(mm,Qm)],["tag",mm.tagName.toLowerCase()],["id",Ym(mm.id)],["class",Ym(null!==(Om=mm.getAttribute("class"))&&void 0!==Om?Om:"")],["z",Ym(null!==(nm=null===Km||void 0===Km?void 0:Km.zIndex)&&void 0!==nm?nm:"")],["position",Ym(null!==(gm=null===Km||void 0===Km?void 0:Km.position)&&void 0!==gm?gm:"")],["size",Fm(mm)],["iframe",null===Pm?"-":Ym(Tm(Pm,mm.ownerDocument.baseURI))],["preroll",rm(mm)],["opacity",Dm.opacity],["visibility",Dm.visibility],["display",Dm.display],["frameSize",null===Pm?"-":Fm(Pm)],["frameOpacity",Am.opacity],["frameVisibility",Am.visibility],["frameDisplay",Am.display],...(Zm=mm.ownerDocument,[["adEndedAgo",bm()],["adRequestedAgo",Vm()],["gate",um()],["adVideo",tm()],["prerollLayer",Jm(Zm)]])].map((mm=>{let[xm,Qm]=mm;return`${xm}=${Qm}`})).join(" ")}`
    }

    function Gm(mm) {
      const xm = mm.getBoundingClientRect();
      return 0 === xm.width || 0 === xm.height ? null : {
        x: xm.left + xm.width / 2,
        y: xm.top + xm.height / 2
      }
    }

    function fm(mm, xm) {
      const Qm = mm.getBoundingClientRect(),
        am = xm.getBoundingClientRect();
      return Math.max(Qm.left, am.left) < Math.min(Qm.right, am.right) && Math.max(Qm.top, am.top) < Math.min(Qm.bottom, am.bottom)
    }

    function hm(mm, xm, Qm, am) {
      const Xm = mm.getBoundingClientRect();
      return xm >= Xm.left - am && xm <= Xm.right + am && Qm >= Xm.top - am && Qm <= Xm.bottom + am
    }

    function Um(mm) {
      (0, Xm.j)("leavecover", mm)
    }
    const Nm = new Set;

    function wm() {
      Nm.clear()
    }

    function Im(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Um;
      const am = mm.ownerDocument,
        Xm = am.defaultView;
      if (null === Xm) return () => {};
      const Om = (mm, xm, Xm, Om) => {
          if (null === mm) return;
          const nm = am.getElementById("root"),
            gm = `${Om}.${dm(mm,nm)}`,
            Ym = sm(mm, xm, nm, Xm, Om);
          null === Ym || Nm.has(gm) || (Nm.add(gm), Qm(Ym))
        },
        nm = Qm => {
          const Xm = mm.isConnected ? Gm(mm) : null;
          null !== Xm && Om(am.elementFromPoint(Xm.x, Xm.y), mm, Qm, xm)
        };
      let gm = null;
      const Ym = mm => {
          gm = {
            x: mm.clientX,
            y: mm.clientY
          }
        },
        cm = "inventory" === xm || "chest" === xm,
        Km = (mm, xm, Qm) => {
          const am = Gm(xm),
            Xm = null !== am && hm(mm, am.x, am.y, 0),
            nm = gm,
            Ym = null !== nm && hm(xm, nm.x, nm.y, Zm);
          fm(mm, xm) && (Xm || Ym) && Om(mm, xm, "blurIframe", Qm)
        };
      let ym = null;
      const em = () => {
          ym = setTimeout((() => {
            ym = null;
            const Qm = am.activeElement;
            if ("IFRAME" !== (null === Qm || void 0 === Qm ? void 0 : Qm.tagName) || !mm.isConnected) return;
            Km(Qm, mm, xm);
            const Xm = cm ? am.querySelector(om) : null;
            null !== Xm && Km(Qm, Xm, "hotbar")
          }), 0)
        },
        Fm = Xm.requestAnimationFrame((() => {
          nm("open")
        })),
        bm = setTimeout((() => {
          nm("recheck")
        }), Am),
        Vm = cm ? mm => {
          Ym(mm);
          const xm = am.querySelector(om);
          null !== xm && hm(xm, mm.clientX, mm.clientY, 0) && Om(am.elementFromPoint(mm.clientX, mm.clientY), xm, "pointerup" === mm.type ? "pointerup" : "pointerdown", "hotbar")
        } : Ym;
      return Xm.addEventListener("pointermove", Ym, {
        capture: !0,
        passive: !0
      }), Xm.addEventListener("pointerdown", Vm, {
        capture: !0,
        passive: !0
      }), Xm.addEventListener("pointerup", Vm, {
        capture: !0,
        passive: !0
      }), Xm.addEventListener("blur", em), () => {
        Xm.cancelAnimationFrame(Fm), clearTimeout(bm), null !== ym && clearTimeout(ym), Xm.removeEventListener("pointermove", Ym, {
          capture: !0
        }), Xm.removeEventListener("pointerdown", Vm, {
          capture: !0
        }), Xm.removeEventListener("pointerup", Vm, {
          capture: !0
        }), Xm.removeEventListener("blur", em)
      }
    }

    function Em() {
      (0, am.f)(((mm, xm) => Im(mm, xm)))
    }
  },
  8287: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om() {
      return am
    }
  },
  8293: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => tm,
      e: () => ym,
      g: () => Xm,
      h: () => em,
      k: () => Om,
      l: () => Dm
    });
    var am = Qm(8298);
    const Xm = "preroll",
      Om = "data-preroll-waiting",
      nm = 1e4,
      gm = /click the play icon/i,
      Ym = 200;
    let cm = 0,
      Km = null;

    function ym() {
      return {
        waiting: cm > 0,
        newest: Km
      }
    }

    function em() {
      const mm = document.getElementById(Xm);
      return null === mm ? null : Fm(mm).filter(bm).map((mm => ({
        width: mm.clientWidth,
        height: mm.clientHeight,
        state: mm.ended ? "ended" : Vm(mm) ? "playing" : "paused",
        playedS: mm.currentTime
      })))
    }

    function Fm(mm) {
      const xm = [...mm.querySelectorAll("video")];
      for (const Qm of mm.querySelectorAll("iframe")) {
        let mm = null;
        try {
          mm = Qm.contentDocument
        } catch {}
        null !== mm && xm.push(...Fm(mm))
      }
      return xm
    }

    function bm(mm) {
      return mm.clientWidth > 1 && mm.clientHeight > 1
    }

    function Vm(mm) {
      return !mm.paused && mm.currentTime > 0
    }
    const Dm = 6e4,
      um = 1e3,
      Pm = 5e3;

    function tm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm;
      const ym = document.getElementById(Xm);
      if (null === ym) return mm(!0), () => {};
      const em = {
        opened: null,
        shown: null
      };
      Km = em;
      let tm = !1;
      const Jm = mm => {
        tm || (tm = !0, em.opened = {
          why: mm,
          at: performance.now()
        }, clearTimeout(pm), cm--, 0 === cm && ym.removeAttribute(Om))
      };
      let Am = !1;
      const Zm = xm => {
          if (Am) return;
          Am = !0, clearInterval(hm), clearTimeout(lm), fm.disconnect(), Sm.clear();
          for (const mm of wm) mm.removeEventListener("resize", Nm);
          window.removeEventListener("orientationchange", Nm), dm.abort();
          const Qm = tm;
          Jm(xm), "ended" !== xm && (Qm && (em.shown = {
            why: xm,
            at: performance.now()
          }), mm(!0))
        },
        km = new WeakSet,
        om = new WeakSet,
        Sm = new Set,
        Tm = mm => {
          fm.observe(mm, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        rm = new WeakSet,
        dm = new AbortController,
        sm = mm => {
          if (Am) return;
          rm.has(mm) || (rm.add(mm), mm.addEventListener("load", (() => {
            sm(mm)
          }), {
            signal: dm.signal
          }));
          let xm = null;
          try {
            xm = mm.contentDocument
          } catch {}
          if (null !== xm && !Sm.has(xm)) {
            Sm.add(xm), Tm(xm);
            for (const mm of xm.querySelectorAll("iframe")) sm(mm)
          }
        },
        Gm = mm => {
          let xm = !1;
          for (const Xm of mm) {
            var Qm;
            "characterData" === Xm.type && gm.test(null !== (Qm = Xm.target.textContent) && void 0 !== Qm ? Qm : "") && (xm = !0), "attributes" === Xm.type && (null === Xm.oldValue || Xm.target.hasAttribute("autoplay") || km.add(Xm.target));
            for (const mm of Xm.addedNodes) {
              var am;
              if (gm.test(null !== (am = mm.textContent) && void 0 !== am ? am : "") && (xm = !0), "IFRAME" === mm.nodeName) sm(mm);
              else if (mm.nodeType === Node.ELEMENT_NODE)
                for (const xm of mm.querySelectorAll("iframe")) sm(xm)
            }
          }
          xm && Zm("clickToPlay")
        },
        fm = new MutationObserver(Gm);
      Tm(ym);
      for (const am of ym.querySelectorAll("iframe")) sm(am);
      cm++, ym.setAttribute(Om, "");
      const hm = setInterval((() => {
        if (Gm(fm.takeRecords()), !Am) {
          for (const mm of ym.querySelectorAll("iframe")) sm(mm);
          if ((0, am.b)(ym)) Zm("frame");
          else
            for (const mm of Fm(ym))
              if (mm.autoplay ? om.add(mm) : om.has(mm) && km.add(mm), bm(mm) && (Vm(mm) || km.has(mm) && !mm.autoplay)) return void Zm("video")
        }
      }), Ym);
      let Um = -1 / 0;
      const Nm = () => {
          Um = Date.now()
        },
        wm = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const am of wm) am.addEventListener("resize", Nm);
      window.addEventListener("orientationchange", Nm);
      const Im = Date.now(),
        Em = Im + xm + Pm,
        Bm = () => {
          const xm = Um + um - Date.now();
          xm > 0 && Date.now() < Em ? pm = setTimeout(Bm, Math.min(xm, Em - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Im)/1e3}s, letting it take clicks`), Jm("bound"), mm(!1))
        };
      let pm = setTimeout(Bm, xm);
      const lm = setTimeout((() => {
        Zm("ended")
      }), Math.max(xm, Qm));
      return () => {
        Zm("ended")
      }
    }
  },
  8298: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      d: () => Om,
      h: () => am
    });
    const am = .05,
      Xm = .25;

    function Om(mm, xm) {
      const Qm = Number.parseFloat(xm.getComputedStyle(mm).opacity);
      return Number.isNaN(Qm) ? 1 : Qm
    }

    function nm(mm, xm, Qm) {
      let am = 1,
        Xm = mm;
      for (; null !== Xm;) am *= Om(Xm, Qm), Xm = Xm === xm ? null : Xm.parentElement;
      return am
    }

    function gm(mm) {
      const xm = mm.ownerDocument.defaultView;
      if (null === xm) return !1;
      const Qm = xm.innerWidth * xm.innerHeight * Xm;
      for (const Xm of mm.querySelectorAll("iframe")) {
        var Om;
        if (!(Xm.clientWidth * Xm.clientHeight < Qm || !1 === (null === (Om = Xm.checkVisibility) || void 0 === Om ? void 0 : Om.call(Xm, {
            visibilityProperty: !0
          }))) && nm(Xm, mm, xm) >= am) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);