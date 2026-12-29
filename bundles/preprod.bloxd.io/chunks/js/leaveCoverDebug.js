export const id = 55;
export const ids = [55];
export const modules = {
  8137: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      HOTBAR_SELECTOR: () => Yh,
      POINTER_MARGIN_PX: () => Ch,
      RECHECK_MS: () => lh,
      iframeHost: () => Lh,
      isNear: () => ah,
      leaveCoverLine: () => Ih,
      overlaps: () => Sh,
      resetLeaveCoverDebugForTest: () => Fh,
      startLeaveCoverDebug: () => qh,
      startLeaveCoverProbe: () => sh,
      whereIs: () => dh
    });
    var xh = Bh(8143),
      Vh = Bh(2275),
      kh = Bh(8152),
      Oh = Bh(2333);
    const vh = 80;

    function Zh(hh) {
      const bh = hh.trim().replace(/[\s=]+/g, ".").slice(0, vh);
      return "" === bh ? "-" : bh
    }

    function Rh(hh) {
      const bh = Number.parseFloat(hh.opacity);
      return Number.isNaN(bh) ? 1 : bh
    }

    function nh(hh, bh) {
      return String(Number(hh.toFixed(bh)))
    }
    const oh = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Wh(hh, bh) {
      const Bh = bh.getComputedStyle(hh);
      let xh = Rh(Bh);
      for (let Vh = hh.parentElement; null !== Vh; Vh = Vh.parentElement) xh *= Rh(bh.getComputedStyle(Vh));
      return {
        opacity: `${Zh(Bh.opacity)}/${nh(xh,2)}`,
        visibility: Zh(Bh.visibility),
        display: Zh(Bh.display)
      }
    }

    function Th(hh) {
      const bh = hh.getBoundingClientRect();
      return `${Math.round(bh.width)}x${Math.round(bh.height)}`
    }

    function Hh() {
      if ((0, Oh.f)()) return "showing";
      const hh = (0, Oh.d)();
      return null === hh ? "-" : fh(hh.endedAt)
    }

    function th() {
      const hh = (0, Oh.u)();
      return null === hh ? "-" : nh(hh / 1e3, 1)
    }

    function fh(hh) {
      return nh(Math.max(0, performance.now() - hh) / 1e3, 1)
    }

    function Xh() {
      const {
        waiting: hh,
        newest: bh
      } = (0, kh.d)();
      if (hh) return "waiting";
      if (null === bh || null === bh.opened) return "-";
      const Bh = `${bh.opened.why}.${fh(bh.opened.at)}`;
      return null === bh.shown ? Bh : `${Bh}>${bh.shown.why}.${fh(bh.shown.at)}`
    }
    const Kh = 3;

    function mh() {
      const hh = (0, kh.i)();
      if (null === hh) return "-";
      if (0 === hh.length) return "none";
      const bh = hh.slice(0, Kh).map((hh => `${hh.width}x${hh.height}.${hh.state}.${nh(hh.playedS,1)}`)),
        Bh = hh.length - bh.length;
      return bh.join("+") + (Bh > 0 ? `+${Bh}more` : "")
    }

    function wh(hh) {
      const bh = hh.getElementById(kh.h),
        Bh = hh.defaultView;
      if (null === bh || null === Bh) return "-";
      const xh = Wh(bh, Bh),
        Vh = Zh(Bh.getComputedStyle(bh).pointerEvents || "auto"),
        Oh = bh.hasAttribute(kh.k) ? ".waiting" : "";
      return `${Th(bh)}.${xh.display}.${xh.visibility}.${xh.opacity}.${Vh}${Oh}`
    }
    const lh = 2e3,
      Ch = 32,
      ih = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Yh = ".HotBarContainer",
      Qh = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Lh(hh, bh) {
      const Bh = hh.getAttribute("src");
      if (null === Bh || "" === Bh.trim()) return "none";
      try {
        const hh = new URL(Bh, bh);
        return "http:" === hh.protocol || "https:" === hh.protocol ? hh.hostname : hh.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ph(hh) {
      const bh = hh.closest(`#${kh.h}`);
      return null === bh ? "no" : bh === hh ? "self" : "inside"
    }

    function dh(hh, bh) {
      return null !== hh.closest(ih) ? "banner" : null !== bh && bh.contains(hh) ? "app" : "body"
    }

    function Ih(hh, bh, Bh, xh, Vh) {
      var kh, Oh, vh;
      if (null === hh || function(hh, bh, Bh) {
          return hh === bh || bh.contains(hh) || "hotbar" === Bh && null !== hh.closest(Qh)
        }(hh, bh, Vh)) return null;
      const Rh = hh.ownerDocument.defaultView,
        nh = null === Rh || void 0 === Rh ? void 0 : Rh.getComputedStyle(hh),
        fh = null === Rh ? oh : Wh(hh, Rh),
        Kh = "IFRAME" === hh.tagName ? hh : hh.contains(bh) ? null : hh.querySelector("iframe"),
        lh = null === Kh || null === Rh ? oh : Wh(Kh, Rh);
      var Ch;
      return `${Vh} covered ${[["trigger",xh],["where",dh(hh,Bh)],["tag",hh.tagName.toLowerCase()],["id",Zh(hh.id)],["class",Zh(null!==(kh=hh.getAttribute("class"))&&void 0!==kh?kh:"")],["z",Zh(null!==(Oh=null===nh||void 0===nh?void 0:nh.zIndex)&&void 0!==Oh?Oh:"")],["position",Zh(null!==(vh=null===nh||void 0===nh?void 0:nh.position)&&void 0!==vh?vh:"")],["size",Th(hh)],["iframe",null===Kh?"-":Zh(Lh(Kh,hh.ownerDocument.baseURI))],["preroll",ph(hh)],["opacity",fh.opacity],["visibility",fh.visibility],["display",fh.display],["frameSize",null===Kh?"-":Th(Kh)],["frameOpacity",lh.opacity],["frameVisibility",lh.visibility],["frameDisplay",lh.display],...(Ch=hh.ownerDocument,[["adEndedAgo",Hh()],["adRequestedAgo",th()],["gate",Xh()],["adVideo",mh()],["prerollLayer",wh(Ch)]])].map((hh=>{let[bh,Bh]=hh;return`${bh}=${Bh}`})).join(" ")}`
    }

    function Jh(hh) {
      const bh = hh.getBoundingClientRect();
      return 0 === bh.width || 0 === bh.height ? null : {
        x: bh.left + bh.width / 2,
        y: bh.top + bh.height / 2
      }
    }

    function Sh(hh, bh) {
      const Bh = hh.getBoundingClientRect(),
        xh = bh.getBoundingClientRect();
      return Math.max(Bh.left, xh.left) < Math.min(Bh.right, xh.right) && Math.max(Bh.top, xh.top) < Math.min(Bh.bottom, xh.bottom)
    }

    function ah(hh, bh, Bh, xh) {
      const Vh = hh.getBoundingClientRect();
      return bh >= Vh.left - xh && bh <= Vh.right + xh && Bh >= Vh.top - xh && Bh <= Vh.bottom + xh
    }

    function Nh(hh) {
      (0, Vh.h)("leavecover", hh)
    }
    const gh = new Set;

    function Fh() {
      gh.clear()
    }

    function sh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nh;
      const xh = hh.ownerDocument,
        Vh = xh.defaultView;
      if (null === Vh) return () => {};
      const kh = (hh, bh, Vh, kh) => {
          if (null === hh) return;
          const Oh = xh.getElementById("root"),
            vh = `${kh}.${dh(hh,Oh)}`,
            Zh = Ih(hh, bh, Oh, Vh, kh);
          null === Zh || gh.has(vh) || (gh.add(vh), Bh(Zh))
        },
        Oh = Bh => {
          const Vh = hh.isConnected ? Jh(hh) : null;
          null !== Vh && kh(xh.elementFromPoint(Vh.x, Vh.y), hh, Bh, bh)
        };
      let vh = null;
      const Zh = hh => {
          vh = {
            x: hh.clientX,
            y: hh.clientY
          }
        },
        Rh = "inventory" === bh || "chest" === bh,
        nh = (hh, bh, Bh) => {
          const xh = Jh(bh),
            Vh = null !== xh && ah(hh, xh.x, xh.y, 0),
            Oh = vh,
            Zh = null !== Oh && ah(bh, Oh.x, Oh.y, Ch);
          Sh(hh, bh) && (Vh || Zh) && kh(hh, bh, "blurIframe", Bh)
        };
      let oh = null;
      const Wh = () => {
          oh = setTimeout((() => {
            oh = null;
            const Bh = xh.activeElement;
            if ("IFRAME" !== (null === Bh || void 0 === Bh ? void 0 : Bh.tagName) || !hh.isConnected) return;
            nh(Bh, hh, bh);
            const Vh = Rh ? xh.querySelector(Yh) : null;
            null !== Vh && nh(Bh, Vh, "hotbar")
          }), 0)
        },
        Th = Vh.requestAnimationFrame((() => {
          Oh("open")
        })),
        Hh = setTimeout((() => {
          Oh("recheck")
        }), lh),
        th = Rh ? hh => {
          Zh(hh);
          const bh = xh.querySelector(Yh);
          null !== bh && ah(bh, hh.clientX, hh.clientY, 0) && kh(xh.elementFromPoint(hh.clientX, hh.clientY), bh, "pointerup" === hh.type ? "pointerup" : "pointerdown", "hotbar")
        } : Zh;
      return Vh.addEventListener("pointermove", Zh, {
        capture: !0,
        passive: !0
      }), Vh.addEventListener("pointerdown", th, {
        capture: !0,
        passive: !0
      }), Vh.addEventListener("pointerup", th, {
        capture: !0,
        passive: !0
      }), Vh.addEventListener("blur", Wh), () => {
        Vh.cancelAnimationFrame(Th), clearTimeout(Hh), null !== oh && clearTimeout(oh), Vh.removeEventListener("pointermove", Zh, {
          capture: !0
        }), Vh.removeEventListener("pointerdown", th, {
          capture: !0
        }), Vh.removeEventListener("pointerup", th, {
          capture: !0
        }), Vh.removeEventListener("blur", Wh)
      }
    }

    function qh() {
      (0, xh.i)(((hh, bh) => sh(hh, bh)))
    }
  },
  8143: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh() {
      return xh
    }
  },
  8152: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh,
      d: () => oh,
      h: () => Vh,
      i: () => Wh,
      k: () => kh,
      n: () => fh
    });
    var xh = Bh(8155);
    const Vh = "preroll",
      kh = "data-preroll-waiting",
      Oh = 1e4,
      vh = /click the play icon/i,
      Zh = 200;
    let Rh = 0,
      nh = null;

    function oh() {
      return {
        waiting: Rh > 0,
        newest: nh
      }
    }

    function Wh() {
      const hh = document.getElementById(Vh);
      return null === hh ? null : Th(hh).filter(Hh).map((hh => ({
        width: hh.clientWidth,
        height: hh.clientHeight,
        state: hh.ended ? "ended" : th(hh) ? "playing" : "paused",
        playedS: hh.currentTime
      })))
    }

    function Th(hh) {
      const bh = [...hh.querySelectorAll("video")];
      for (const Bh of hh.querySelectorAll("iframe")) {
        let hh = null;
        try {
          hh = Bh.contentDocument
        } catch {}
        null !== hh && bh.push(...Th(hh))
      }
      return bh
    }

    function Hh(hh) {
      return hh.clientWidth > 1 && hh.clientHeight > 1
    }

    function th(hh) {
      return !hh.paused && hh.currentTime > 0
    }
    const fh = 6e4,
      Xh = 1e3,
      Kh = 5e3;

    function mh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fh;
      const oh = document.getElementById(Vh);
      if (null === oh) return hh(!0), () => {};
      const Wh = {
        opened: null,
        shown: null
      };
      nh = Wh;
      let mh = !1;
      const wh = hh => {
        mh || (mh = !0, Wh.opened = {
          why: hh,
          at: performance.now()
        }, clearTimeout(ch), Rh--, 0 === Rh && oh.removeAttribute(kh))
      };
      let lh = !1;
      const Ch = bh => {
          if (lh) return;
          lh = !0, clearInterval(ah), clearTimeout(Dh), Sh.disconnect(), Qh.clear();
          for (const hh of Fh) hh.removeEventListener("resize", gh);
          window.removeEventListener("orientationchange", gh), dh.abort();
          const Bh = mh;
          wh(bh), "ended" !== bh && (Bh && (Wh.shown = {
            why: bh,
            at: performance.now()
          }), hh(!0))
        },
        ih = new WeakSet,
        Yh = new WeakSet,
        Qh = new Set,
        Lh = hh => {
          Sh.observe(hh, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ph = new WeakSet,
        dh = new AbortController,
        Ih = hh => {
          if (lh) return;
          ph.has(hh) || (ph.add(hh), hh.addEventListener("load", (() => {
            Ih(hh)
          }), {
            signal: dh.signal
          }));
          let bh = null;
          try {
            bh = hh.contentDocument
          } catch {}
          if (null !== bh && !Qh.has(bh)) {
            Qh.add(bh), Lh(bh);
            for (const hh of bh.querySelectorAll("iframe")) Ih(hh)
          }
        },
        Jh = hh => {
          let bh = !1;
          for (const Vh of hh) {
            var Bh;
            "characterData" === Vh.type && vh.test(null !== (Bh = Vh.target.textContent) && void 0 !== Bh ? Bh : "") && (bh = !0), "attributes" === Vh.type && (null === Vh.oldValue || Vh.target.hasAttribute("autoplay") || ih.add(Vh.target));
            for (const hh of Vh.addedNodes) {
              var xh;
              if (vh.test(null !== (xh = hh.textContent) && void 0 !== xh ? xh : "") && (bh = !0), "IFRAME" === hh.nodeName) Ih(hh);
              else if (hh.nodeType === Node.ELEMENT_NODE)
                for (const bh of hh.querySelectorAll("iframe")) Ih(bh)
            }
          }
          bh && Ch("clickToPlay")
        },
        Sh = new MutationObserver(Jh);
      Lh(oh);
      for (const xh of oh.querySelectorAll("iframe")) Ih(xh);
      Rh++, oh.setAttribute(kh, "");
      const ah = setInterval((() => {
        if (Jh(Sh.takeRecords()), !lh) {
          for (const hh of oh.querySelectorAll("iframe")) Ih(hh);
          if ((0, xh.e)(oh)) Ch("frame");
          else
            for (const hh of Th(oh))
              if (hh.autoplay ? Yh.add(hh) : Yh.has(hh) && ih.add(hh), Hh(hh) && (th(hh) || ih.has(hh) && !hh.autoplay)) return void Ch("video")
        }
      }), Zh);
      let Nh = -1 / 0;
      const gh = () => {
          Nh = Date.now()
        },
        Fh = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const xh of Fh) xh.addEventListener("resize", gh);
      window.addEventListener("orientationchange", gh);
      const sh = Date.now(),
        qh = sh + bh + Kh,
        zh = () => {
          const bh = Nh + Xh - Date.now();
          bh > 0 && Date.now() < qh ? ch = setTimeout(zh, Math.min(bh, qh - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-sh)/1e3}s, letting it take clicks`), wh("bound"), hh(!1))
        };
      let ch = setTimeout(zh, bh);
      const Dh = setTimeout((() => {
        Ch("ended")
      }), Math.max(bh, Bh));
      return () => {
        Ch("ended")
      }
    }
  },
  8155: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => kh,
      l: () => xh
    });
    const xh = .05,
      Vh = .25;

    function kh(hh, bh) {
      const Bh = Number.parseFloat(bh.getComputedStyle(hh).opacity);
      return Number.isNaN(Bh) ? 1 : Bh
    }

    function Oh(hh, bh, Bh) {
      let xh = 1,
        Vh = hh;
      for (; null !== Vh;) xh *= kh(Vh, Bh), Vh = Vh === bh ? null : Vh.parentElement;
      return xh
    }

    function vh(hh) {
      const bh = hh.ownerDocument.defaultView;
      if (null === bh) return !1;
      const Bh = bh.innerWidth * bh.innerHeight * Vh;
      for (const Vh of hh.querySelectorAll("iframe")) {
        var kh;
        if (!(Vh.clientWidth * Vh.clientHeight < Bh || !1 === (null === (kh = Vh.checkVisibility) || void 0 === kh ? void 0 : kh.call(Vh, {
            visibilityProperty: !0
          }))) && Oh(Vh, hh, bh) >= xh) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);