export const id = 54;
export const ids = [54];
export const modules = {
  7870: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      HOTBAR_SELECTOR: () => qi,
      POINTER_MARGIN_PX: () => ti,
      RECHECK_MS: () => Oi,
      iframeHost: () => ri,
      isNear: () => Ei,
      leaveCoverLine: () => ni,
      overlaps: () => Hi,
      resetLeaveCoverDebugForTest: () => yi,
      startLeaveCoverDebug: () => ci,
      startLeaveCoverProbe: () => Ki,
      whereIs: () => ji
    });
    var ei = Ui(7877),
      Ri = Ui(1653),
      Wi = Ui(7880),
      mi = Ui(2349);
    const li = 80;

    function Gi(ii) {
      const ui = ii.trim().replace(/[\s=]+/g, ".").slice(0, li);
      return "" === ui ? "-" : ui
    }

    function Ii(ii) {
      const ui = Number.parseFloat(ii.opacity);
      return Number.isNaN(ui) ? 1 : ui
    }

    function vi(ii, ui) {
      return String(Number(ii.toFixed(ui)))
    }
    const Si = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Pi(ii, ui) {
      const Ui = ui.getComputedStyle(ii);
      let ei = Ii(Ui);
      for (let Ri = ii.parentElement; null !== Ri; Ri = Ri.parentElement) ei *= Ii(ui.getComputedStyle(Ri));
      return {
        opacity: `${Gi(Ui.opacity)}/${vi(ei,2)}`,
        visibility: Gi(Ui.visibility),
        display: Gi(Ui.display)
      }
    }

    function Di(ii) {
      const ui = ii.getBoundingClientRect();
      return `${Math.round(ui.width)}x${Math.round(ui.height)}`
    }

    function Zi() {
      if ((0, mi.f)()) return "showing";
      const ii = (0, mi.d)();
      return null === ii ? "-" : Qi(ii.endedAt)
    }

    function Xi() {
      const ii = (0, mi.r)();
      return null === ii ? "-" : vi(ii / 1e3, 1)
    }

    function Qi(ii) {
      return vi(Math.max(0, performance.now() - ii) / 1e3, 1)
    }

    function zi() {
      const {
        waiting: ii,
        newest: ui
      } = (0, Wi.c)();
      if (ii) return "waiting";
      if (null === ui || null === ui.opened) return "-";
      const Ui = `${ui.opened.why}.${Qi(ui.opened.at)}`;
      return null === ui.shown ? Ui : `${Ui}>${ui.shown.why}.${Qi(ui.shown.at)}`
    }
    const Yi = 3;

    function di() {
      const ii = (0, Wi.f)();
      if (null === ii) return "-";
      if (0 === ii.length) return "none";
      const ui = ii.slice(0, Yi).map((ii => `${ii.width}x${ii.height}.${ii.state}.${vi(ii.playedS,1)}`)),
        Ui = ii.length - ui.length;
      return ui.join("+") + (Ui > 0 ? `+${Ui}more` : "")
    }

    function si(ii) {
      const ui = ii.getElementById(Wi.e),
        Ui = ii.defaultView;
      if (null === ui || null === Ui) return "-";
      const ei = Pi(ui, Ui),
        Ri = Gi(Ui.getComputedStyle(ui).pointerEvents || "auto"),
        mi = ui.hasAttribute(Wi.j) ? ".waiting" : "";
      return `${Di(ui)}.${ei.display}.${ei.visibility}.${ei.opacity}.${Ri}${mi}`
    }
    const Oi = 2e3,
      ti = 32,
      Ti = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      qi = ".HotBarContainer",
      gi = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function ri(ii, ui) {
      const Ui = ii.getAttribute("src");
      if (null === Ui || "" === Ui.trim()) return "none";
      try {
        const ii = new URL(Ui, ui);
        return "http:" === ii.protocol || "https:" === ii.protocol ? ii.hostname : ii.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ki(ii) {
      const ui = ii.closest(`#${Wi.e}`);
      return null === ui ? "no" : ui === ii ? "self" : "inside"
    }

    function ji(ii, ui) {
      return null !== ii.closest(Ti) ? "banner" : null !== ui && ui.contains(ii) ? "app" : "body"
    }

    function ni(ii, ui, Ui, ei, Ri) {
      var Wi, mi, li;
      if (null === ii || function(ii, ui, Ui) {
          return ii === ui || ui.contains(ii) || "hotbar" === Ui && null !== ii.closest(gi)
        }(ii, ui, Ri)) return null;
      const Ii = ii.ownerDocument.defaultView,
        vi = null === Ii || void 0 === Ii ? void 0 : Ii.getComputedStyle(ii),
        Qi = null === Ii ? Si : Pi(ii, Ii),
        Yi = "IFRAME" === ii.tagName ? ii : ii.contains(ui) ? null : ii.querySelector("iframe"),
        Oi = null === Yi || null === Ii ? Si : Pi(Yi, Ii);
      var ti;
      return `${Ri} covered ${[["trigger",ei],["where",ji(ii,Ui)],["tag",ii.tagName.toLowerCase()],["id",Gi(ii.id)],["class",Gi(null!==(Wi=ii.getAttribute("class"))&&void 0!==Wi?Wi:"")],["z",Gi(null!==(mi=null===vi||void 0===vi?void 0:vi.zIndex)&&void 0!==mi?mi:"")],["position",Gi(null!==(li=null===vi||void 0===vi?void 0:vi.position)&&void 0!==li?li:"")],["size",Di(ii)],["iframe",null===Yi?"-":Gi(ri(Yi,ii.ownerDocument.baseURI))],["preroll",ki(ii)],["opacity",Qi.opacity],["visibility",Qi.visibility],["display",Qi.display],["frameSize",null===Yi?"-":Di(Yi)],["frameOpacity",Oi.opacity],["frameVisibility",Oi.visibility],["frameDisplay",Oi.display],...(ti=ii.ownerDocument,[["adEndedAgo",Zi()],["adRequestedAgo",Xi()],["gate",zi()],["adVideo",di()],["prerollLayer",si(ti)]])].map((ii=>{let[ui,Ui]=ii;return`${ui}=${Ui}`})).join(" ")}`
    }

    function Vi(ii) {
      const ui = ii.getBoundingClientRect();
      return 0 === ui.width || 0 === ui.height ? null : {
        x: ui.left + ui.width / 2,
        y: ui.top + ui.height / 2
      }
    }

    function Hi(ii, ui) {
      const Ui = ii.getBoundingClientRect(),
        ei = ui.getBoundingClientRect();
      return Math.max(Ui.left, ei.left) < Math.min(Ui.right, ei.right) && Math.max(Ui.top, ei.top) < Math.min(Ui.bottom, ei.bottom)
    }

    function Ei(ii, ui, Ui, ei) {
      const Ri = ii.getBoundingClientRect();
      return ui >= Ri.left - ei && ui <= Ri.right + ei && Ui >= Ri.top - ei && Ui <= Ri.bottom + ei
    }

    function fi(ii) {
      (0, Ri.m)("leavecover", ii)
    }
    const Ni = new Set;

    function yi() {
      Ni.clear()
    }

    function Ki(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fi;
      const ei = ii.ownerDocument,
        Ri = ei.defaultView;
      if (null === Ri) return () => {};
      const Wi = (ii, ui, Ri, Wi) => {
          if (null === ii) return;
          const mi = ei.getElementById("root"),
            li = `${Wi}.${ji(ii,mi)}`,
            Gi = ni(ii, ui, mi, Ri, Wi);
          null === Gi || Ni.has(li) || (Ni.add(li), Ui(Gi))
        },
        mi = Ui => {
          const Ri = ii.isConnected ? Vi(ii) : null;
          null !== Ri && Wi(ei.elementFromPoint(Ri.x, Ri.y), ii, Ui, ui)
        };
      let li = null;
      const Gi = ii => {
          li = {
            x: ii.clientX,
            y: ii.clientY
          }
        },
        Ii = "inventory" === ui || "chest" === ui,
        vi = (ii, ui, Ui) => {
          const ei = Vi(ui),
            Ri = null !== ei && Ei(ii, ei.x, ei.y, 0),
            mi = li,
            Gi = null !== mi && Ei(ui, mi.x, mi.y, ti);
          Hi(ii, ui) && (Ri || Gi) && Wi(ii, ui, "blurIframe", Ui)
        };
      let Si = null;
      const Pi = () => {
          Si = setTimeout((() => {
            Si = null;
            const Ui = ei.activeElement;
            if ("IFRAME" !== (null === Ui || void 0 === Ui ? void 0 : Ui.tagName) || !ii.isConnected) return;
            vi(Ui, ii, ui);
            const Ri = Ii ? ei.querySelector(qi) : null;
            null !== Ri && vi(Ui, Ri, "hotbar")
          }), 0)
        },
        Di = Ri.requestAnimationFrame((() => {
          mi("open")
        })),
        Zi = setTimeout((() => {
          mi("recheck")
        }), Oi),
        Xi = Ii ? ii => {
          Gi(ii);
          const ui = ei.querySelector(qi);
          null !== ui && Ei(ui, ii.clientX, ii.clientY, 0) && Wi(ei.elementFromPoint(ii.clientX, ii.clientY), ui, "pointerup" === ii.type ? "pointerup" : "pointerdown", "hotbar")
        } : Gi;
      return Ri.addEventListener("pointermove", Gi, {
        capture: !0,
        passive: !0
      }), Ri.addEventListener("pointerdown", Xi, {
        capture: !0,
        passive: !0
      }), Ri.addEventListener("pointerup", Xi, {
        capture: !0,
        passive: !0
      }), Ri.addEventListener("blur", Pi), () => {
        Ri.cancelAnimationFrame(Di), clearTimeout(Zi), null !== Si && clearTimeout(Si), Ri.removeEventListener("pointermove", Gi, {
          capture: !0
        }), Ri.removeEventListener("pointerdown", Xi, {
          capture: !0
        }), Ri.removeEventListener("pointerup", Xi, {
          capture: !0
        }), Ri.removeEventListener("blur", Pi)
      }
    }

    function ci() {
      (0, ei.d)(((ii, ui) => Ki(ii, ui)))
    }
  },
  7877: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi() {
      return ei
    }
  },
  7880: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => di,
      c: () => Si,
      e: () => Ri,
      f: () => Pi,
      j: () => Wi,
      k: () => Qi
    });
    var ei = Ui(7884);
    const Ri = "preroll",
      Wi = "data-preroll-waiting",
      mi = 1e4,
      li = /click the play icon/i,
      Gi = 200;
    let Ii = 0,
      vi = null;

    function Si() {
      return {
        waiting: Ii > 0,
        newest: vi
      }
    }

    function Pi() {
      const ii = document.getElementById(Ri);
      return null === ii ? null : Di(ii).filter(Zi).map((ii => ({
        width: ii.clientWidth,
        height: ii.clientHeight,
        state: ii.ended ? "ended" : Xi(ii) ? "playing" : "paused",
        playedS: ii.currentTime
      })))
    }

    function Di(ii) {
      const ui = [...ii.querySelectorAll("video")];
      for (const Ui of ii.querySelectorAll("iframe")) {
        let ii = null;
        try {
          ii = Ui.contentDocument
        } catch {}
        null !== ii && ui.push(...Di(ii))
      }
      return ui
    }

    function Zi(ii) {
      return ii.clientWidth > 1 && ii.clientHeight > 1
    }

    function Xi(ii) {
      return !ii.paused && ii.currentTime > 0
    }
    const Qi = 6e4,
      zi = 1e3,
      Yi = 5e3;

    function di(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qi;
      const Si = document.getElementById(Ri);
      if (null === Si) return ii(!0), () => {};
      const Pi = {
        opened: null,
        shown: null
      };
      vi = Pi;
      let di = !1;
      const si = ii => {
        di || (di = !0, Pi.opened = {
          why: ii,
          at: performance.now()
        }, clearTimeout(Fi), Ii--, 0 === Ii && Si.removeAttribute(Wi))
      };
      let Oi = !1;
      const ti = ui => {
          if (Oi) return;
          Oi = !0, clearInterval(Ei), clearTimeout(xi), Hi.disconnect(), gi.clear();
          for (const ii of yi) ii.removeEventListener("resize", Ni);
          window.removeEventListener("orientationchange", Ni), ji.abort();
          const Ui = di;
          si(ui), "ended" !== ui && (Ui && (Pi.shown = {
            why: ui,
            at: performance.now()
          }), ii(!0))
        },
        Ti = new WeakSet,
        qi = new WeakSet,
        gi = new Set,
        ri = ii => {
          Hi.observe(ii, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ki = new WeakSet,
        ji = new AbortController,
        ni = ii => {
          if (Oi) return;
          ki.has(ii) || (ki.add(ii), ii.addEventListener("load", (() => {
            ni(ii)
          }), {
            signal: ji.signal
          }));
          let ui = null;
          try {
            ui = ii.contentDocument
          } catch {}
          if (null !== ui && !gi.has(ui)) {
            gi.add(ui), ri(ui);
            for (const ii of ui.querySelectorAll("iframe")) ni(ii)
          }
        },
        Vi = ii => {
          let ui = !1;
          for (const Ri of ii) {
            var Ui;
            "characterData" === Ri.type && li.test(null !== (Ui = Ri.target.textContent) && void 0 !== Ui ? Ui : "") && (ui = !0), "attributes" === Ri.type && (null === Ri.oldValue || Ri.target.hasAttribute("autoplay") || Ti.add(Ri.target));
            for (const ii of Ri.addedNodes) {
              var ei;
              if (li.test(null !== (ei = ii.textContent) && void 0 !== ei ? ei : "") && (ui = !0), "IFRAME" === ii.nodeName) ni(ii);
              else if (ii.nodeType === Node.ELEMENT_NODE)
                for (const ui of ii.querySelectorAll("iframe")) ni(ui)
            }
          }
          ui && ti("clickToPlay")
        },
        Hi = new MutationObserver(Vi);
      ri(Si);
      for (const ei of Si.querySelectorAll("iframe")) ni(ei);
      Ii++, Si.setAttribute(Wi, "");
      const Ei = setInterval((() => {
        if (Vi(Hi.takeRecords()), !Oi) {
          for (const ii of Si.querySelectorAll("iframe")) ni(ii);
          if ((0, ei.c)(Si)) ti("frame");
          else
            for (const ii of Di(Si))
              if (ii.autoplay ? qi.add(ii) : qi.has(ii) && Ti.add(ii), Zi(ii) && (Xi(ii) || Ti.has(ii) && !ii.autoplay)) return void ti("video")
        }
      }), Gi);
      let fi = -1 / 0;
      const Ni = () => {
          fi = Date.now()
        },
        yi = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const ei of yi) ei.addEventListener("resize", Ni);
      window.addEventListener("orientationchange", Ni);
      const Ki = Date.now(),
        ci = Ki + ui + Yi,
        oi = () => {
          const ui = fi + zi - Date.now();
          ui > 0 && Date.now() < ci ? Fi = setTimeout(oi, Math.min(ui, ci - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ki)/1e3}s, letting it take clicks`), si("bound"), ii(!1))
        };
      let Fi = setTimeout(oi, ui);
      const xi = setTimeout((() => {
        ti("ended")
      }), Math.max(ui, Ui));
      return () => {
        ti("ended")
      }
    }
  },
  7884: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Wi,
      j: () => ei
    });
    const ei = .05,
      Ri = .25;

    function Wi(ii, ui) {
      const Ui = Number.parseFloat(ui.getComputedStyle(ii).opacity);
      return Number.isNaN(Ui) ? 1 : Ui
    }

    function mi(ii, ui, Ui) {
      let ei = 1,
        Ri = ii;
      for (; null !== Ri;) ei *= Wi(Ri, Ui), Ri = Ri === ui ? null : Ri.parentElement;
      return ei
    }

    function li(ii) {
      const ui = ii.ownerDocument.defaultView;
      if (null === ui) return !1;
      const Ui = ui.innerWidth * ui.innerHeight * Ri;
      for (const Ri of ii.querySelectorAll("iframe")) {
        var Wi;
        if (!(Ri.clientWidth * Ri.clientHeight < Ui || !1 === (null === (Wi = Ri.checkVisibility) || void 0 === Wi ? void 0 : Wi.call(Ri, {
            visibilityProperty: !0
          }))) && mi(Ri, ii, ui) >= ei) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);