export const id = 53;
export const ids = [53];
export const modules = {
  7592: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      HOTBAR_SELECTOR: () => Lk,
      POINTER_MARGIN_PX: () => Rk,
      RECHECK_MS: () => Ck,
      iframeHost: () => Ik,
      isNear: () => ak,
      leaveCoverLine: () => Sk,
      overlaps: () => Dk,
      resetLeaveCoverDebugForTest: () => Yk,
      startLeaveCoverDebug: () => Kk,
      startLeaveCoverProbe: () => Ok,
      whereIs: () => vk
    });
    var Qk = Gk(7598),
      hk = Gk(1612),
      ck = Gk(7601),
      xk = Gk(2272);
    const Hk = 80;

    function Jk(kk) {
      const mk = kk.trim().replace(/[\s=]+/g, ".").slice(0, Hk);
      return "" === mk ? "-" : mk
    }

    function dk(kk) {
      const mk = Number.parseFloat(kk.opacity);
      return Number.isNaN(mk) ? 1 : mk
    }

    function Zk(kk, mk) {
      return String(Number(kk.toFixed(mk)))
    }
    const jk = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Mk(kk, mk) {
      const Gk = mk.getComputedStyle(kk);
      let Qk = dk(Gk);
      for (let hk = kk.parentElement; null !== hk; hk = hk.parentElement) Qk *= dk(mk.getComputedStyle(hk));
      return {
        opacity: `${Jk(Gk.opacity)}/${Zk(Qk,2)}`,
        visibility: Jk(Gk.visibility),
        display: Jk(Gk.display)
      }
    }

    function nk(kk) {
      const mk = kk.getBoundingClientRect();
      return `${Math.round(mk.width)}x${Math.round(mk.height)}`
    }

    function ek() {
      if ((0, xk.i)()) return "showing";
      const kk = (0, xk.e)();
      return null === kk ? "-" : Uk(kk.endedAt)
    }

    function Xk() {
      const kk = (0, xk.t)();
      return null === kk ? "-" : Zk(kk / 1e3, 1)
    }

    function Uk(kk) {
      return Zk(Math.max(0, performance.now() - kk) / 1e3, 1)
    }

    function gk() {
      const {
        waiting: kk,
        newest: mk
      } = (0, ck.f)();
      if (kk) return "waiting";
      if (null === mk || null === mk.opened) return "-";
      const Gk = `${mk.opened.why}.${Uk(mk.opened.at)}`;
      return null === mk.shown ? Gk : `${Gk}>${mk.shown.why}.${Uk(mk.shown.at)}`
    }
    const lk = 3;

    function pk() {
      const kk = (0, ck.k)();
      if (null === kk) return "-";
      if (0 === kk.length) return "none";
      const mk = kk.slice(0, lk).map((kk => `${kk.width}x${kk.height}.${kk.state}.${Zk(kk.playedS,1)}`)),
        Gk = kk.length - mk.length;
      return mk.join("+") + (Gk > 0 ? `+${Gk}more` : "")
    }

    function qk(kk) {
      const mk = kk.getElementById(ck.i),
        Gk = kk.defaultView;
      if (null === mk || null === Gk) return "-";
      const Qk = Mk(mk, Gk),
        hk = Jk(Gk.getComputedStyle(mk).pointerEvents || "auto"),
        xk = mk.hasAttribute(ck.l) ? ".waiting" : "";
      return `${nk(mk)}.${Qk.display}.${Qk.visibility}.${Qk.opacity}.${hk}${xk}`
    }
    const Ck = 2e3,
      Rk = 32,
      Pk = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Lk = ".HotBarContainer",
      ik = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Ik(kk, mk) {
      const Gk = kk.getAttribute("src");
      if (null === Gk || "" === Gk.trim()) return "none";
      try {
        const kk = new URL(Gk, mk);
        return "http:" === kk.protocol || "https:" === kk.protocol ? kk.hostname : kk.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Tk(kk) {
      const mk = kk.closest(`#${ck.i}`);
      return null === mk ? "no" : mk === kk ? "self" : "inside"
    }

    function vk(kk, mk) {
      return null !== kk.closest(Pk) ? "banner" : null !== mk && mk.contains(kk) ? "app" : "body"
    }

    function Sk(kk, mk, Gk, Qk, hk) {
      var ck, xk, Hk;
      if (null === kk || function(kk, mk, Gk) {
          return kk === mk || mk.contains(kk) || "hotbar" === Gk && null !== kk.closest(ik)
        }(kk, mk, hk)) return null;
      const dk = kk.ownerDocument.defaultView,
        Zk = null === dk || void 0 === dk ? void 0 : dk.getComputedStyle(kk),
        Uk = null === dk ? jk : Mk(kk, dk),
        lk = "IFRAME" === kk.tagName ? kk : kk.contains(mk) ? null : kk.querySelector("iframe"),
        Ck = null === lk || null === dk ? jk : Mk(lk, dk);
      var Rk;
      return `${hk} covered ${[["trigger",Qk],["where",vk(kk,Gk)],["tag",kk.tagName.toLowerCase()],["id",Jk(kk.id)],["class",Jk(null!==(ck=kk.getAttribute("class"))&&void 0!==ck?ck:"")],["z",Jk(null!==(xk=null===Zk||void 0===Zk?void 0:Zk.zIndex)&&void 0!==xk?xk:"")],["position",Jk(null!==(Hk=null===Zk||void 0===Zk?void 0:Zk.position)&&void 0!==Hk?Hk:"")],["size",nk(kk)],["iframe",null===lk?"-":Jk(Ik(lk,kk.ownerDocument.baseURI))],["preroll",Tk(kk)],["opacity",Uk.opacity],["visibility",Uk.visibility],["display",Uk.display],["frameSize",null===lk?"-":nk(lk)],["frameOpacity",Ck.opacity],["frameVisibility",Ck.visibility],["frameDisplay",Ck.display],...(Rk=kk.ownerDocument,[["adEndedAgo",ek()],["adRequestedAgo",Xk()],["gate",gk()],["adVideo",pk()],["prerollLayer",qk(Rk)]])].map((kk=>{let[mk,Gk]=kk;return`${mk}=${Gk}`})).join(" ")}`
    }

    function uk(kk) {
      const mk = kk.getBoundingClientRect();
      return 0 === mk.width || 0 === mk.height ? null : {
        x: mk.left + mk.width / 2,
        y: mk.top + mk.height / 2
      }
    }

    function Dk(kk, mk) {
      const Gk = kk.getBoundingClientRect(),
        Qk = mk.getBoundingClientRect();
      return Math.max(Gk.left, Qk.left) < Math.min(Gk.right, Qk.right) && Math.max(Gk.top, Qk.top) < Math.min(Gk.bottom, Qk.bottom)
    }

    function ak(kk, mk, Gk, Qk) {
      const hk = kk.getBoundingClientRect();
      return mk >= hk.left - Qk && mk <= hk.right + Qk && Gk >= hk.top - Qk && Gk <= hk.bottom + Qk
    }

    function wk(kk) {
      (0, hk.m)("leavecover", kk)
    }
    const Ek = new Set;

    function Yk() {
      Ek.clear()
    }

    function Ok(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk;
      const Qk = kk.ownerDocument,
        hk = Qk.defaultView;
      if (null === hk) return () => {};
      const ck = (kk, mk, hk, ck) => {
          if (null === kk) return;
          const xk = Qk.getElementById("root"),
            Hk = `${ck}.${vk(kk,xk)}`,
            Jk = Sk(kk, mk, xk, hk, ck);
          null === Jk || Ek.has(Hk) || (Ek.add(Hk), Gk(Jk))
        },
        xk = Gk => {
          const hk = kk.isConnected ? uk(kk) : null;
          null !== hk && ck(Qk.elementFromPoint(hk.x, hk.y), kk, Gk, mk)
        };
      let Hk = null;
      const Jk = kk => {
          Hk = {
            x: kk.clientX,
            y: kk.clientY
          }
        },
        dk = "inventory" === mk || "chest" === mk,
        Zk = (kk, mk, Gk) => {
          const Qk = uk(mk),
            hk = null !== Qk && ak(kk, Qk.x, Qk.y, 0),
            xk = Hk,
            Jk = null !== xk && ak(mk, xk.x, xk.y, Rk);
          Dk(kk, mk) && (hk || Jk) && ck(kk, mk, "blurIframe", Gk)
        };
      let jk = null;
      const Mk = () => {
          jk = setTimeout((() => {
            jk = null;
            const Gk = Qk.activeElement;
            if ("IFRAME" !== (null === Gk || void 0 === Gk ? void 0 : Gk.tagName) || !kk.isConnected) return;
            Zk(Gk, kk, mk);
            const hk = dk ? Qk.querySelector(Lk) : null;
            null !== hk && Zk(Gk, hk, "hotbar")
          }), 0)
        },
        nk = hk.requestAnimationFrame((() => {
          xk("open")
        })),
        ek = setTimeout((() => {
          xk("recheck")
        }), Ck),
        Xk = dk ? kk => {
          Jk(kk);
          const mk = Qk.querySelector(Lk);
          null !== mk && ak(mk, kk.clientX, kk.clientY, 0) && ck(Qk.elementFromPoint(kk.clientX, kk.clientY), mk, "pointerup" === kk.type ? "pointerup" : "pointerdown", "hotbar")
        } : Jk;
      return hk.addEventListener("pointermove", Jk, {
        capture: !0,
        passive: !0
      }), hk.addEventListener("pointerdown", Xk, {
        capture: !0,
        passive: !0
      }), hk.addEventListener("pointerup", Xk, {
        capture: !0,
        passive: !0
      }), hk.addEventListener("blur", Mk), () => {
        hk.cancelAnimationFrame(nk), clearTimeout(ek), null !== jk && clearTimeout(jk), hk.removeEventListener("pointermove", Jk, {
          capture: !0
        }), hk.removeEventListener("pointerdown", Xk, {
          capture: !0
        }), hk.removeEventListener("pointerup", Xk, {
          capture: !0
        }), hk.removeEventListener("blur", Mk)
      }
    }

    function Kk() {
      (0, Qk.g)(((kk, mk) => Ok(kk, mk)))
    }
  },
  7598: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck() {
      return Qk
    }
  },
  7601: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => pk,
      f: () => jk,
      i: () => hk,
      k: () => Mk,
      l: () => ck,
      o: () => Uk
    });
    var Qk = Gk(7606);
    const hk = "preroll",
      ck = "data-preroll-waiting",
      xk = 1e4,
      Hk = /click the play icon/i,
      Jk = 200;
    let dk = 0,
      Zk = null;

    function jk() {
      return {
        waiting: dk > 0,
        newest: Zk
      }
    }

    function Mk() {
      const kk = document.getElementById(hk);
      return null === kk ? null : nk(kk).filter(ek).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Xk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function nk(kk) {
      const mk = [...kk.querySelectorAll("video")];
      for (const Gk of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = Gk.contentDocument
        } catch {}
        null !== kk && mk.push(...nk(kk))
      }
      return mk
    }

    function ek(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Xk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Uk = 6e4,
      gk = 1e3,
      lk = 5e3;

    function pk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Uk;
      const jk = document.getElementById(hk);
      if (null === jk) return kk(!0), () => {};
      const Mk = {
        opened: null,
        shown: null
      };
      Zk = Mk;
      let pk = !1;
      const qk = kk => {
        pk || (pk = !0, Mk.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(tk), dk--, 0 === dk && jk.removeAttribute(ck))
      };
      let Ck = !1;
      const Rk = mk => {
          if (Ck) return;
          Ck = !0, clearInterval(ak), clearTimeout(Bk), Dk.disconnect(), ik.clear();
          for (const kk of Yk) kk.removeEventListener("resize", Ek);
          window.removeEventListener("orientationchange", Ek), vk.abort();
          const Gk = pk;
          qk(mk), "ended" !== mk && (Gk && (Mk.shown = {
            why: mk,
            at: performance.now()
          }), kk(!0))
        },
        Pk = new WeakSet,
        Lk = new WeakSet,
        ik = new Set,
        Ik = kk => {
          Dk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Tk = new WeakSet,
        vk = new AbortController,
        Sk = kk => {
          if (Ck) return;
          Tk.has(kk) || (Tk.add(kk), kk.addEventListener("load", (() => {
            Sk(kk)
          }), {
            signal: vk.signal
          }));
          let mk = null;
          try {
            mk = kk.contentDocument
          } catch {}
          if (null !== mk && !ik.has(mk)) {
            ik.add(mk), Ik(mk);
            for (const kk of mk.querySelectorAll("iframe")) Sk(kk)
          }
        },
        uk = kk => {
          let mk = !1;
          for (const hk of kk) {
            var Gk;
            "characterData" === hk.type && Hk.test(null !== (Gk = hk.target.textContent) && void 0 !== Gk ? Gk : "") && (mk = !0), "attributes" === hk.type && (null === hk.oldValue || hk.target.hasAttribute("autoplay") || Pk.add(hk.target));
            for (const kk of hk.addedNodes) {
              var Qk;
              if (Hk.test(null !== (Qk = kk.textContent) && void 0 !== Qk ? Qk : "") && (mk = !0), "IFRAME" === kk.nodeName) Sk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const mk of kk.querySelectorAll("iframe")) Sk(mk)
            }
          }
          mk && Rk("clickToPlay")
        },
        Dk = new MutationObserver(uk);
      Ik(jk);
      for (const Qk of jk.querySelectorAll("iframe")) Sk(Qk);
      dk++, jk.setAttribute(ck, "");
      const ak = setInterval((() => {
        if (uk(Dk.takeRecords()), !Ck) {
          for (const kk of jk.querySelectorAll("iframe")) Sk(kk);
          if ((0, Qk.c)(jk)) Rk("frame");
          else
            for (const kk of nk(jk))
              if (kk.autoplay ? Lk.add(kk) : Lk.has(kk) && Pk.add(kk), ek(kk) && (Xk(kk) || Pk.has(kk) && !kk.autoplay)) return void Rk("video")
        }
      }), Jk);
      let wk = -1 / 0;
      const Ek = () => {
          wk = Date.now()
        },
        Yk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Qk of Yk) Qk.addEventListener("resize", Ek);
      window.addEventListener("orientationchange", Ek);
      const Ok = Date.now(),
        Kk = Ok + mk + lk,
        bk = () => {
          const mk = wk + gk - Date.now();
          mk > 0 && Date.now() < Kk ? tk = setTimeout(bk, Math.min(mk, Kk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ok)/1e3}s, letting it take clicks`), qk("bound"), kk(!1))
        };
      let tk = setTimeout(bk, mk);
      const Bk = setTimeout((() => {
        Rk("ended")
      }), Math.max(mk, Gk));
      return () => {
        Rk("ended")
      }
    }
  },
  7606: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      g: () => ck,
      i: () => Qk
    });
    const Qk = .05,
      hk = .25;

    function ck(kk, mk) {
      const Gk = Number.parseFloat(mk.getComputedStyle(kk).opacity);
      return Number.isNaN(Gk) ? 1 : Gk
    }

    function xk(kk, mk, Gk) {
      let Qk = 1,
        hk = kk;
      for (; null !== hk;) Qk *= ck(hk, Gk), hk = hk === mk ? null : hk.parentElement;
      return Qk
    }

    function Hk(kk) {
      const mk = kk.ownerDocument.defaultView;
      if (null === mk) return !1;
      const Gk = mk.innerWidth * mk.innerHeight * hk;
      for (const hk of kk.querySelectorAll("iframe")) {
        var ck;
        if (!(hk.clientWidth * hk.clientHeight < Gk || !1 === (null === (ck = hk.checkVisibility) || void 0 === ck ? void 0 : ck.call(hk, {
            visibilityProperty: !0
          }))) && xk(hk, kk, mk) >= Qk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);