export const id = 54;
export const ids = [54];
export const modules = {
  7822: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      HOTBAR_SELECTOR: () => Ot,
      POINTER_MARGIN_PX: () => wt,
      RECHECK_MS: () => Qt,
      iframeHost: () => Pt,
      isNear: () => pt,
      leaveCoverLine: () => mt,
      overlaps: () => Ft,
      resetLeaveCoverDebugForTest: () => Vt,
      startLeaveCoverDebug: () => ut,
      startLeaveCoverProbe: () => Tt,
      whereIs: () => bt
    });
    var kt = Bt(7829),
      St = Bt(1652),
      Nt = Bt(7836),
      gt = Bt(2304);
    const Lt = 80;

    function Yt(tt) {
      const rt = tt.trim().replace(/[\s=]+/g, ".").slice(0, Lt);
      return "" === rt ? "-" : rt
    }

    function Dt(tt) {
      const rt = Number.parseFloat(tt.opacity);
      return Number.isNaN(rt) ? 1 : rt
    }

    function dt(tt, rt) {
      return String(Number(tt.toFixed(rt)))
    }
    const xt = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function nt(tt, rt) {
      const Bt = rt.getComputedStyle(tt);
      let kt = Dt(Bt);
      for (let St = tt.parentElement; null !== St; St = St.parentElement) kt *= Dt(rt.getComputedStyle(St));
      return {
        opacity: `${Yt(Bt.opacity)}/${dt(kt,2)}`,
        visibility: Yt(Bt.visibility),
        display: Yt(Bt.display)
      }
    }

    function Ut(tt) {
      const rt = tt.getBoundingClientRect();
      return `${Math.round(rt.width)}x${Math.round(rt.height)}`
    }

    function Mt() {
      if ((0, gt.e)()) return "showing";
      const tt = (0, gt.b)();
      return null === tt ? "-" : Wt(tt.endedAt)
    }

    function it() {
      const tt = (0, gt.s)();
      return null === tt ? "-" : dt(tt / 1e3, 1)
    }

    function Wt(tt) {
      return dt(Math.max(0, performance.now() - tt) / 1e3, 1)
    }

    function ft() {
      const {
        waiting: tt,
        newest: rt
      } = (0, Nt.h)();
      if (tt) return "waiting";
      if (null === rt || null === rt.opened) return "-";
      const Bt = `${rt.opened.why}.${Wt(rt.opened.at)}`;
      return null === rt.shown ? Bt : `${Bt}>${rt.shown.why}.${Wt(rt.shown.at)}`
    }
    const Kt = 3;

    function Zt() {
      const tt = (0, Nt.m)();
      if (null === tt) return "-";
      if (0 === tt.length) return "none";
      const rt = tt.slice(0, Kt).map((tt => `${tt.width}x${tt.height}.${tt.state}.${dt(tt.playedS,1)}`)),
        Bt = tt.length - rt.length;
      return rt.join("+") + (Bt > 0 ? `+${Bt}more` : "")
    }

    function Xt(tt) {
      const rt = tt.getElementById(Nt.j),
        Bt = tt.defaultView;
      if (null === rt || null === Bt) return "-";
      const kt = nt(rt, Bt),
        St = Yt(Bt.getComputedStyle(rt).pointerEvents || "auto"),
        gt = rt.hasAttribute(Nt.n) ? ".waiting" : "";
      return `${Ut(rt)}.${kt.display}.${kt.visibility}.${kt.opacity}.${St}${gt}`
    }
    const Qt = 2e3,
      wt = 32,
      ht = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Ot = ".HotBarContainer",
      jt = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Pt(tt, rt) {
      const Bt = tt.getAttribute("src");
      if (null === Bt || "" === Bt.trim()) return "none";
      try {
        const tt = new URL(Bt, rt);
        return "http:" === tt.protocol || "https:" === tt.protocol ? tt.hostname : tt.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ct(tt) {
      const rt = tt.closest(`#${Nt.j}`);
      return null === rt ? "no" : rt === tt ? "self" : "inside"
    }

    function bt(tt, rt) {
      return null !== tt.closest(ht) ? "banner" : null !== rt && rt.contains(tt) ? "app" : "body"
    }

    function mt(tt, rt, Bt, kt, St) {
      var Nt, gt, Lt;
      if (null === tt || function(tt, rt, Bt) {
          return tt === rt || rt.contains(tt) || "hotbar" === Bt && null !== tt.closest(jt)
        }(tt, rt, St)) return null;
      const Dt = tt.ownerDocument.defaultView,
        dt = null === Dt || void 0 === Dt ? void 0 : Dt.getComputedStyle(tt),
        Wt = null === Dt ? xt : nt(tt, Dt),
        Kt = "IFRAME" === tt.tagName ? tt : tt.contains(rt) ? null : tt.querySelector("iframe"),
        Qt = null === Kt || null === Dt ? xt : nt(Kt, Dt);
      var wt;
      return `${St} covered ${[["trigger",kt],["where",bt(tt,Bt)],["tag",tt.tagName.toLowerCase()],["id",Yt(tt.id)],["class",Yt(null!==(Nt=tt.getAttribute("class"))&&void 0!==Nt?Nt:"")],["z",Yt(null!==(gt=null===dt||void 0===dt?void 0:dt.zIndex)&&void 0!==gt?gt:"")],["position",Yt(null!==(Lt=null===dt||void 0===dt?void 0:dt.position)&&void 0!==Lt?Lt:"")],["size",Ut(tt)],["iframe",null===Kt?"-":Yt(Pt(Kt,tt.ownerDocument.baseURI))],["preroll",ct(tt)],["opacity",Wt.opacity],["visibility",Wt.visibility],["display",Wt.display],["frameSize",null===Kt?"-":Ut(Kt)],["frameOpacity",Qt.opacity],["frameVisibility",Qt.visibility],["frameDisplay",Qt.display],...(wt=tt.ownerDocument,[["adEndedAgo",Mt()],["adRequestedAgo",it()],["gate",ft()],["adVideo",Zt()],["prerollLayer",Xt(wt)]])].map((tt=>{let[rt,Bt]=tt;return`${rt}=${Bt}`})).join(" ")}`
    }

    function yt(tt) {
      const rt = tt.getBoundingClientRect();
      return 0 === rt.width || 0 === rt.height ? null : {
        x: rt.left + rt.width / 2,
        y: rt.top + rt.height / 2
      }
    }

    function Ft(tt, rt) {
      const Bt = tt.getBoundingClientRect(),
        kt = rt.getBoundingClientRect();
      return Math.max(Bt.left, kt.left) < Math.min(Bt.right, kt.right) && Math.max(Bt.top, kt.top) < Math.min(Bt.bottom, kt.bottom)
    }

    function pt(tt, rt, Bt, kt) {
      const St = tt.getBoundingClientRect();
      return rt >= St.left - kt && rt <= St.right + kt && Bt >= St.top - kt && Bt <= St.bottom + kt
    }

    function st(tt) {
      (0, St.l)("leavecover", tt)
    }
    const Ct = new Set;

    function Vt() {
      Ct.clear()
    }

    function Tt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : st;
      const kt = tt.ownerDocument,
        St = kt.defaultView;
      if (null === St) return () => {};
      const Nt = (tt, rt, St, Nt) => {
          if (null === tt) return;
          const gt = kt.getElementById("root"),
            Lt = `${Nt}.${bt(tt,gt)}`,
            Yt = mt(tt, rt, gt, St, Nt);
          null === Yt || Ct.has(Lt) || (Ct.add(Lt), Bt(Yt))
        },
        gt = Bt => {
          const St = tt.isConnected ? yt(tt) : null;
          null !== St && Nt(kt.elementFromPoint(St.x, St.y), tt, Bt, rt)
        };
      let Lt = null;
      const Yt = tt => {
          Lt = {
            x: tt.clientX,
            y: tt.clientY
          }
        },
        Dt = "inventory" === rt || "chest" === rt,
        dt = (tt, rt, Bt) => {
          const kt = yt(rt),
            St = null !== kt && pt(tt, kt.x, kt.y, 0),
            gt = Lt,
            Yt = null !== gt && pt(rt, gt.x, gt.y, wt);
          Ft(tt, rt) && (St || Yt) && Nt(tt, rt, "blurIframe", Bt)
        };
      let xt = null;
      const nt = () => {
          xt = setTimeout((() => {
            xt = null;
            const Bt = kt.activeElement;
            if ("IFRAME" !== (null === Bt || void 0 === Bt ? void 0 : Bt.tagName) || !tt.isConnected) return;
            dt(Bt, tt, rt);
            const St = Dt ? kt.querySelector(Ot) : null;
            null !== St && dt(Bt, St, "hotbar")
          }), 0)
        },
        Ut = St.requestAnimationFrame((() => {
          gt("open")
        })),
        Mt = setTimeout((() => {
          gt("recheck")
        }), Qt),
        it = Dt ? tt => {
          Yt(tt);
          const rt = kt.querySelector(Ot);
          null !== rt && pt(rt, tt.clientX, tt.clientY, 0) && Nt(kt.elementFromPoint(tt.clientX, tt.clientY), rt, "pointerup" === tt.type ? "pointerup" : "pointerdown", "hotbar")
        } : Yt;
      return St.addEventListener("pointermove", Yt, {
        capture: !0,
        passive: !0
      }), St.addEventListener("pointerdown", it, {
        capture: !0,
        passive: !0
      }), St.addEventListener("pointerup", it, {
        capture: !0,
        passive: !0
      }), St.addEventListener("blur", nt), () => {
        St.cancelAnimationFrame(Ut), clearTimeout(Mt), null !== xt && clearTimeout(xt), St.removeEventListener("pointermove", Yt, {
          capture: !0
        }), St.removeEventListener("pointerdown", it, {
          capture: !0
        }), St.removeEventListener("pointerup", it, {
          capture: !0
        }), St.removeEventListener("blur", nt)
      }
    }

    function ut() {
      (0, kt.h)(((tt, rt) => Tt(tt, rt)))
    }
  },
  7829: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      h: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt() {
      return kt
    }
  },
  7836: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Zt,
      h: () => xt,
      j: () => St,
      m: () => nt,
      n: () => Nt,
      r: () => Wt
    });
    var kt = Bt(7838);
    const St = "preroll",
      Nt = "data-preroll-waiting",
      gt = 1e4,
      Lt = /click the play icon/i,
      Yt = 200;
    let Dt = 0,
      dt = null;

    function xt() {
      return {
        waiting: Dt > 0,
        newest: dt
      }
    }

    function nt() {
      const tt = document.getElementById(St);
      return null === tt ? null : Ut(tt).filter(Mt).map((tt => ({
        width: tt.clientWidth,
        height: tt.clientHeight,
        state: tt.ended ? "ended" : it(tt) ? "playing" : "paused",
        playedS: tt.currentTime
      })))
    }

    function Ut(tt) {
      const rt = [...tt.querySelectorAll("video")];
      for (const Bt of tt.querySelectorAll("iframe")) {
        let tt = null;
        try {
          tt = Bt.contentDocument
        } catch {}
        null !== tt && rt.push(...Ut(tt))
      }
      return rt
    }

    function Mt(tt) {
      return tt.clientWidth > 1 && tt.clientHeight > 1
    }

    function it(tt) {
      return !tt.paused && tt.currentTime > 0
    }
    const Wt = 6e4,
      ft = 1e3,
      Kt = 5e3;

    function Zt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wt;
      const xt = document.getElementById(St);
      if (null === xt) return tt(!0), () => {};
      const nt = {
        opened: null,
        shown: null
      };
      dt = nt;
      let Zt = !1;
      const Xt = tt => {
        Zt || (Zt = !0, nt.opened = {
          why: tt,
          at: performance.now()
        }, clearTimeout(At), Dt--, 0 === Dt && xt.removeAttribute(Nt))
      };
      let Qt = !1;
      const wt = rt => {
          if (Qt) return;
          Qt = !0, clearInterval(pt), clearTimeout(qt), Ft.disconnect(), jt.clear();
          for (const tt of Vt) tt.removeEventListener("resize", Ct);
          window.removeEventListener("orientationchange", Ct), bt.abort();
          const Bt = Zt;
          Xt(rt), "ended" !== rt && (Bt && (nt.shown = {
            why: rt,
            at: performance.now()
          }), tt(!0))
        },
        ht = new WeakSet,
        Ot = new WeakSet,
        jt = new Set,
        Pt = tt => {
          Ft.observe(tt, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ct = new WeakSet,
        bt = new AbortController,
        mt = tt => {
          if (Qt) return;
          ct.has(tt) || (ct.add(tt), tt.addEventListener("load", (() => {
            mt(tt)
          }), {
            signal: bt.signal
          }));
          let rt = null;
          try {
            rt = tt.contentDocument
          } catch {}
          if (null !== rt && !jt.has(rt)) {
            jt.add(rt), Pt(rt);
            for (const tt of rt.querySelectorAll("iframe")) mt(tt)
          }
        },
        yt = tt => {
          let rt = !1;
          for (const St of tt) {
            var Bt;
            "characterData" === St.type && Lt.test(null !== (Bt = St.target.textContent) && void 0 !== Bt ? Bt : "") && (rt = !0), "attributes" === St.type && (null === St.oldValue || St.target.hasAttribute("autoplay") || ht.add(St.target));
            for (const tt of St.addedNodes) {
              var kt;
              if (Lt.test(null !== (kt = tt.textContent) && void 0 !== kt ? kt : "") && (rt = !0), "IFRAME" === tt.nodeName) mt(tt);
              else if (tt.nodeType === Node.ELEMENT_NODE)
                for (const rt of tt.querySelectorAll("iframe")) mt(rt)
            }
          }
          rt && wt("clickToPlay")
        },
        Ft = new MutationObserver(yt);
      Pt(xt);
      for (const kt of xt.querySelectorAll("iframe")) mt(kt);
      Dt++, xt.setAttribute(Nt, "");
      const pt = setInterval((() => {
        if (yt(Ft.takeRecords()), !Qt) {
          for (const tt of xt.querySelectorAll("iframe")) mt(tt);
          if ((0, kt.c)(xt)) wt("frame");
          else
            for (const tt of Ut(xt))
              if (tt.autoplay ? Ot.add(tt) : Ot.has(tt) && ht.add(tt), Mt(tt) && (it(tt) || ht.has(tt) && !tt.autoplay)) return void wt("video")
        }
      }), Yt);
      let st = -1 / 0;
      const Ct = () => {
          st = Date.now()
        },
        Vt = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kt of Vt) kt.addEventListener("resize", Ct);
      window.addEventListener("orientationchange", Ct);
      const Tt = Date.now(),
        ut = Tt + rt + Kt,
        Jt = () => {
          const rt = st + ft - Date.now();
          rt > 0 && Date.now() < ut ? At = setTimeout(Jt, Math.min(rt, ut - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Tt)/1e3}s, letting it take clicks`), Xt("bound"), tt(!1))
        };
      let At = setTimeout(Jt, rt);
      const qt = setTimeout((() => {
        wt("ended")
      }), Math.max(rt, Bt));
      return () => {
        wt("ended")
      }
    }
  },
  7838: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      g: () => Nt,
      j: () => kt
    });
    const kt = .05,
      St = .25;

    function Nt(tt, rt) {
      const Bt = Number.parseFloat(rt.getComputedStyle(tt).opacity);
      return Number.isNaN(Bt) ? 1 : Bt
    }

    function gt(tt, rt, Bt) {
      let kt = 1,
        St = tt;
      for (; null !== St;) kt *= Nt(St, Bt), St = St === rt ? null : St.parentElement;
      return kt
    }

    function Lt(tt) {
      const rt = tt.ownerDocument.defaultView;
      if (null === rt) return !1;
      const Bt = rt.innerWidth * rt.innerHeight * St;
      for (const St of tt.querySelectorAll("iframe")) {
        var Nt;
        if (!(St.clientWidth * St.clientHeight < Bt || !1 === (null === (Nt = St.checkVisibility) || void 0 === Nt ? void 0 : Nt.call(St, {
            visibilityProperty: !0
          }))) && gt(St, tt, rt) >= kt) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);