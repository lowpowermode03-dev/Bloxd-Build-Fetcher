export const id = 55;
export const ids = [55];
export const modules = {
  8259: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      HOTBAR_SELECTOR: () => Ew,
      POINTER_MARGIN_PX: () => Pw,
      RECHECK_MS: () => Nw,
      iframeHost: () => Jw,
      isNear: () => Aw,
      leaveCoverLine: () => Uw,
      overlaps: () => aw,
      resetLeaveCoverDebugForTest: () => qw,
      startLeaveCoverDebug: () => rw,
      startLeaveCoverProbe: () => uw,
      whereIs: () => Tw
    });
    var sw = xw(8261),
      Kw = xw(2482),
      ow = xw(8269),
      vw = xw(2543);
    const Ow = 80;

    function Ww(ww) {
      const dw = ww.trim().replace(/[\s=]+/g, ".").slice(0, Ow);
      return "" === dw ? "-" : dw
    }

    function Sw(ww) {
      const dw = Number.parseFloat(ww.opacity);
      return Number.isNaN(dw) ? 1 : dw
    }

    function Cw(ww, dw) {
      return String(Number(ww.toFixed(dw)))
    }
    const Hw = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function bw(ww, dw) {
      const xw = dw.getComputedStyle(ww);
      let sw = Sw(xw);
      for (let Kw = ww.parentElement; null !== Kw; Kw = Kw.parentElement) sw *= Sw(dw.getComputedStyle(Kw));
      return {
        opacity: `${Ww(xw.opacity)}/${Cw(sw,2)}`,
        visibility: Ww(xw.visibility),
        display: Ww(xw.display)
      }
    }

    function mw(ww) {
      const dw = ww.getBoundingClientRect();
      return `${Math.round(dw.width)}x${Math.round(dw.height)}`
    }

    function Dw() {
      if ((0, vw.f)()) return "showing";
      const ww = (0, vw.e)();
      return null === ww ? "-" : tw(ww.endedAt)
    }

    function Yw() {
      const ww = (0, vw.s)();
      return null === ww ? "-" : Cw(ww / 1e3, 1)
    }

    function tw(ww) {
      return Cw(Math.max(0, performance.now() - ww) / 1e3, 1)
    }

    function Mw() {
      const {
        waiting: ww,
        newest: dw
      } = (0, ow.d)();
      if (ww) return "waiting";
      if (null === dw || null === dw.opened) return "-";
      const xw = `${dw.opened.why}.${tw(dw.opened.at)}`;
      return null === dw.shown ? xw : `${xw}>${dw.shown.why}.${tw(dw.shown.at)}`
    }
    const nw = 3;

    function Vw() {
      const ww = (0, ow.i)();
      if (null === ww) return "-";
      if (0 === ww.length) return "none";
      const dw = ww.slice(0, nw).map((ww => `${ww.width}x${ww.height}.${ww.state}.${Cw(ww.playedS,1)}`)),
        xw = ww.length - dw.length;
      return dw.join("+") + (xw > 0 ? `+${xw}more` : "")
    }

    function Iw(ww) {
      const dw = ww.getElementById(ow.h),
        xw = ww.defaultView;
      if (null === dw || null === xw) return "-";
      const sw = bw(dw, xw),
        Kw = Ww(xw.getComputedStyle(dw).pointerEvents || "auto"),
        vw = dw.hasAttribute(ow.k) ? ".waiting" : "";
      return `${mw(dw)}.${sw.display}.${sw.visibility}.${sw.opacity}.${Kw}${vw}`
    }
    const Nw = 2e3,
      Pw = 32,
      yw = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Ew = ".HotBarContainer",
      fw = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Jw(ww, dw) {
      const xw = ww.getAttribute("src");
      if (null === xw || "" === xw.trim()) return "none";
      try {
        const ww = new URL(xw, dw);
        return "http:" === ww.protocol || "https:" === ww.protocol ? ww.hostname : ww.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function pw(ww) {
      const dw = ww.closest(`#${ow.h}`);
      return null === dw ? "no" : dw === ww ? "self" : "inside"
    }

    function Tw(ww, dw) {
      return null !== ww.closest(yw) ? "banner" : null !== dw && dw.contains(ww) ? "app" : "body"
    }

    function Uw(ww, dw, xw, sw, Kw) {
      var ow, vw, Ow;
      if (null === ww || function(ww, dw, xw) {
          return ww === dw || dw.contains(ww) || "hotbar" === xw && null !== ww.closest(fw)
        }(ww, dw, Kw)) return null;
      const Sw = ww.ownerDocument.defaultView,
        Cw = null === Sw || void 0 === Sw ? void 0 : Sw.getComputedStyle(ww),
        tw = null === Sw ? Hw : bw(ww, Sw),
        nw = "IFRAME" === ww.tagName ? ww : ww.contains(dw) ? null : ww.querySelector("iframe"),
        Nw = null === nw || null === Sw ? Hw : bw(nw, Sw);
      var Pw;
      return `${Kw} covered ${[["trigger",sw],["where",Tw(ww,xw)],["tag",ww.tagName.toLowerCase()],["id",Ww(ww.id)],["class",Ww(null!==(ow=ww.getAttribute("class"))&&void 0!==ow?ow:"")],["z",Ww(null!==(vw=null===Cw||void 0===Cw?void 0:Cw.zIndex)&&void 0!==vw?vw:"")],["position",Ww(null!==(Ow=null===Cw||void 0===Cw?void 0:Cw.position)&&void 0!==Ow?Ow:"")],["size",mw(ww)],["iframe",null===nw?"-":Ww(Jw(nw,ww.ownerDocument.baseURI))],["preroll",pw(ww)],["opacity",tw.opacity],["visibility",tw.visibility],["display",tw.display],["frameSize",null===nw?"-":mw(nw)],["frameOpacity",Nw.opacity],["frameVisibility",Nw.visibility],["frameDisplay",Nw.display],...(Pw=ww.ownerDocument,[["adEndedAgo",Dw()],["adRequestedAgo",Yw()],["gate",Mw()],["adVideo",Vw()],["prerollLayer",Iw(Pw)]])].map((ww=>{let[dw,xw]=ww;return`${dw}=${xw}`})).join(" ")}`
    }

    function iw(ww) {
      const dw = ww.getBoundingClientRect();
      return 0 === dw.width || 0 === dw.height ? null : {
        x: dw.left + dw.width / 2,
        y: dw.top + dw.height / 2
      }
    }

    function aw(ww, dw) {
      const xw = ww.getBoundingClientRect(),
        sw = dw.getBoundingClientRect();
      return Math.max(xw.left, sw.left) < Math.min(xw.right, sw.right) && Math.max(xw.top, sw.top) < Math.min(xw.bottom, sw.bottom)
    }

    function Aw(ww, dw, xw, sw) {
      const Kw = ww.getBoundingClientRect();
      return dw >= Kw.left - sw && dw <= Kw.right + sw && xw >= Kw.top - sw && xw <= Kw.bottom + sw
    }

    function jw(ww) {
      (0, Kw.h)("leavecover", ww)
    }
    const hw = new Set;

    function qw() {
      hw.clear()
    }

    function uw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jw;
      const sw = ww.ownerDocument,
        Kw = sw.defaultView;
      if (null === Kw) return () => {};
      const ow = (ww, dw, Kw, ow) => {
          if (null === ww) return;
          const vw = sw.getElementById("root"),
            Ow = `${ow}.${Tw(ww,vw)}`,
            Ww = Uw(ww, dw, vw, Kw, ow);
          null === Ww || hw.has(Ow) || (hw.add(Ow), xw(Ww))
        },
        vw = xw => {
          const Kw = ww.isConnected ? iw(ww) : null;
          null !== Kw && ow(sw.elementFromPoint(Kw.x, Kw.y), ww, xw, dw)
        };
      let Ow = null;
      const Ww = ww => {
          Ow = {
            x: ww.clientX,
            y: ww.clientY
          }
        },
        Sw = "inventory" === dw || "chest" === dw,
        Cw = (ww, dw, xw) => {
          const sw = iw(dw),
            Kw = null !== sw && Aw(ww, sw.x, sw.y, 0),
            vw = Ow,
            Ww = null !== vw && Aw(dw, vw.x, vw.y, Pw);
          aw(ww, dw) && (Kw || Ww) && ow(ww, dw, "blurIframe", xw)
        };
      let Hw = null;
      const bw = () => {
          Hw = setTimeout((() => {
            Hw = null;
            const xw = sw.activeElement;
            if ("IFRAME" !== (null === xw || void 0 === xw ? void 0 : xw.tagName) || !ww.isConnected) return;
            Cw(xw, ww, dw);
            const Kw = Sw ? sw.querySelector(Ew) : null;
            null !== Kw && Cw(xw, Kw, "hotbar")
          }), 0)
        },
        mw = Kw.requestAnimationFrame((() => {
          vw("open")
        })),
        Dw = setTimeout((() => {
          vw("recheck")
        }), Nw),
        Yw = Sw ? ww => {
          Ww(ww);
          const dw = sw.querySelector(Ew);
          null !== dw && Aw(dw, ww.clientX, ww.clientY, 0) && ow(sw.elementFromPoint(ww.clientX, ww.clientY), dw, "pointerup" === ww.type ? "pointerup" : "pointerdown", "hotbar")
        } : Ww;
      return Kw.addEventListener("pointermove", Ww, {
        capture: !0,
        passive: !0
      }), Kw.addEventListener("pointerdown", Yw, {
        capture: !0,
        passive: !0
      }), Kw.addEventListener("pointerup", Yw, {
        capture: !0,
        passive: !0
      }), Kw.addEventListener("blur", bw), () => {
        Kw.cancelAnimationFrame(mw), clearTimeout(Dw), null !== Hw && clearTimeout(Hw), Kw.removeEventListener("pointermove", Ww, {
          capture: !0
        }), Kw.removeEventListener("pointerdown", Yw, {
          capture: !0
        }), Kw.removeEventListener("pointerup", Yw, {
          capture: !0
        }), Kw.removeEventListener("blur", bw)
      }
    }

    function rw() {
      (0, sw.d)(((ww, dw) => uw(ww, dw)))
    }
  },
  8261: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      d: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow() {
      return sw
    }
  },
  8269: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Vw,
      d: () => Hw,
      h: () => Kw,
      i: () => bw,
      k: () => ow,
      n: () => tw
    });
    var sw = xw(8275);
    const Kw = "preroll",
      ow = "data-preroll-waiting",
      vw = 1e4,
      Ow = /click the play icon/i,
      Ww = 200;
    let Sw = 0,
      Cw = null;

    function Hw() {
      return {
        waiting: Sw > 0,
        newest: Cw
      }
    }

    function bw() {
      const ww = document.getElementById(Kw);
      return null === ww ? null : mw(ww).filter(Dw).map((ww => ({
        width: ww.clientWidth,
        height: ww.clientHeight,
        state: ww.ended ? "ended" : Yw(ww) ? "playing" : "paused",
        playedS: ww.currentTime
      })))
    }

    function mw(ww) {
      const dw = [...ww.querySelectorAll("video")];
      for (const xw of ww.querySelectorAll("iframe")) {
        let ww = null;
        try {
          ww = xw.contentDocument
        } catch {}
        null !== ww && dw.push(...mw(ww))
      }
      return dw
    }

    function Dw(ww) {
      return ww.clientWidth > 1 && ww.clientHeight > 1
    }

    function Yw(ww) {
      return !ww.paused && ww.currentTime > 0
    }
    const tw = 6e4,
      Mw = 1e3,
      nw = 5e3;

    function Vw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tw;
      const Hw = document.getElementById(Kw);
      if (null === Hw) return ww(!0), () => {};
      const bw = {
        opened: null,
        shown: null
      };
      Cw = bw;
      let Vw = !1;
      const Iw = ww => {
        Vw || (Vw = !0, bw.opened = {
          why: ww,
          at: performance.now()
        }, clearTimeout(kw), Sw--, 0 === Sw && Hw.removeAttribute(ow))
      };
      let Nw = !1;
      const Pw = dw => {
          if (Nw) return;
          Nw = !0, clearInterval(Aw), clearTimeout(Qw), aw.disconnect(), fw.clear();
          for (const ww of qw) ww.removeEventListener("resize", hw);
          window.removeEventListener("orientationchange", hw), Tw.abort();
          const xw = Vw;
          Iw(dw), "ended" !== dw && (xw && (bw.shown = {
            why: dw,
            at: performance.now()
          }), ww(!0))
        },
        yw = new WeakSet,
        Ew = new WeakSet,
        fw = new Set,
        Jw = ww => {
          aw.observe(ww, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pw = new WeakSet,
        Tw = new AbortController,
        Uw = ww => {
          if (Nw) return;
          pw.has(ww) || (pw.add(ww), ww.addEventListener("load", (() => {
            Uw(ww)
          }), {
            signal: Tw.signal
          }));
          let dw = null;
          try {
            dw = ww.contentDocument
          } catch {}
          if (null !== dw && !fw.has(dw)) {
            fw.add(dw), Jw(dw);
            for (const ww of dw.querySelectorAll("iframe")) Uw(ww)
          }
        },
        iw = ww => {
          let dw = !1;
          for (const Kw of ww) {
            var xw;
            "characterData" === Kw.type && Ow.test(null !== (xw = Kw.target.textContent) && void 0 !== xw ? xw : "") && (dw = !0), "attributes" === Kw.type && (null === Kw.oldValue || Kw.target.hasAttribute("autoplay") || yw.add(Kw.target));
            for (const ww of Kw.addedNodes) {
              var sw;
              if (Ow.test(null !== (sw = ww.textContent) && void 0 !== sw ? sw : "") && (dw = !0), "IFRAME" === ww.nodeName) Uw(ww);
              else if (ww.nodeType === Node.ELEMENT_NODE)
                for (const dw of ww.querySelectorAll("iframe")) Uw(dw)
            }
          }
          dw && Pw("clickToPlay")
        },
        aw = new MutationObserver(iw);
      Jw(Hw);
      for (const sw of Hw.querySelectorAll("iframe")) Uw(sw);
      Sw++, Hw.setAttribute(ow, "");
      const Aw = setInterval((() => {
        if (iw(aw.takeRecords()), !Nw) {
          for (const ww of Hw.querySelectorAll("iframe")) Uw(ww);
          if ((0, sw.c)(Hw)) Pw("frame");
          else
            for (const ww of mw(Hw))
              if (ww.autoplay ? Ew.add(ww) : Ew.has(ww) && yw.add(ww), Dw(ww) && (Yw(ww) || yw.has(ww) && !ww.autoplay)) return void Pw("video")
        }
      }), Ww);
      let jw = -1 / 0;
      const hw = () => {
          jw = Date.now()
        },
        qw = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const sw of qw) sw.addEventListener("resize", hw);
      window.addEventListener("orientationchange", hw);
      const uw = Date.now(),
        rw = uw + dw + nw,
        lw = () => {
          const dw = jw + Mw - Date.now();
          dw > 0 && Date.now() < rw ? kw = setTimeout(lw, Math.min(dw, rw - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uw)/1e3}s, letting it take clicks`), Iw("bound"), ww(!1))
        };
      let kw = setTimeout(lw, dw);
      const Qw = setTimeout((() => {
        Pw("ended")
      }), Math.max(dw, xw));
      return () => {
        Pw("ended")
      }
    }
  },
  8275: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => ow,
      h: () => sw
    });
    const sw = .05,
      Kw = .25;

    function ow(ww, dw) {
      const xw = Number.parseFloat(dw.getComputedStyle(ww).opacity);
      return Number.isNaN(xw) ? 1 : xw
    }

    function vw(ww, dw, xw) {
      let sw = 1,
        Kw = ww;
      for (; null !== Kw;) sw *= ow(Kw, xw), Kw = Kw === dw ? null : Kw.parentElement;
      return sw
    }

    function Ow(ww) {
      const dw = ww.ownerDocument.defaultView;
      if (null === dw) return !1;
      const xw = dw.innerWidth * dw.innerHeight * Kw;
      for (const Kw of ww.querySelectorAll("iframe")) {
        var ow;
        if (!(Kw.clientWidth * Kw.clientHeight < xw || !1 === (null === (ow = Kw.checkVisibility) || void 0 === ow ? void 0 : ow.call(Kw, {
            visibilityProperty: !0
          }))) && vw(Kw, ww, dw) >= sw) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);