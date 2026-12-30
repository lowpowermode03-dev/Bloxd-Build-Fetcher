export const id = 100;
export const ids = [100];
export const modules = {
  8409: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startYesNoDebug: () => RK
    });
    var pK = iK(29),
      aK = iK(8414),
      AK = iK(2373);
    const XK = 1e3,
      VK = 400,
      rK = 200,
      QK = new Set(["KeyX", "KeyY"]);

    function WK(KK) {
      const wK = [KK.shift && "shift", KK.ctrl && "ctrl", KK.alt && "alt", KK.meta && "meta", KK.caps && "caps"].filter(Boolean);
      return wK.length > 0 ? wK.join("+") : "none"
    }

    function UK(KK) {
      return 0 === KK.count ? "reqs=0" : `reqs=${KK.count} top=${KK.topBusy?"busy":"ready"}`
    }

    function vK(KK) {
      if (!(KK instanceof Element)) return null === KK ? "none" : "window";
      const wK = KK.tagName.toLowerCase(),
        iK = KK.classList.item(0);
      return iK ? `${wK}.${iK}` : wK
    }
    const sK = 250;

    function jK(KK) {
      return {
        code: KK.code,
        key: KK.key,
        shift: KK.shiftKey,
        ctrl: KK.ctrlKey,
        alt: KK.altKey,
        meta: KK.metaKey,
        caps: KK.getModifierState("CapsLock"),
        repeat: KK.repeat,
        trusted: KK.isTrusted,
        target: vK(KK.target),
        textEntry: (0, aK.e)(KK.target) || tK(KK.target),
        password: tK(KK.target)
      }
    }

    function tK(KK) {
      return KK instanceof HTMLInputElement && "password" === KK.type
    }

    function RK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const wK = KK.document,
        iK = function(KK) {
          let wK = 0,
            iK = 0,
            pK = Number.NEGATIVE_INFINITY,
            aK = !1;
          const AK = new Map,
            vK = iK => {
              wK < rK && (wK += 1, KK.log(wK === rK ? `${iK} (last line this page)` : iK))
            },
            sK = () => {
              const wK = KK.requests();
              return wK.count !== iK && (vK(`requests ${iK}->${wK.count}`), wK.count > iK && (aK = !1), 0 === wK.count && (pK = KK.now()), iK = wK.count), wK
            },
            jK = () => sK().count > 0 || KK.now() - pK <= XK,
            tK = () => {
              const KK = [];
              let wK = 0;
              for (const [iK, pK] of AK) pK.textEntry ? wK += 1 : KK.push(iK);
              return wK > 0 && KK.push(`+${wK} in a text field`), KK.length > 0 ? KK.join(",") : "none"
            };
          return {
            keyDown: wK => {
              const iK = AK.get(wK.code);
              if (wK.repeat && iK) return iK.repeats += 1, null;
              if (AK.set(wK.code, {
                  at: KK.now(),
                  repeats: wK.repeat ? 1 : 0,
                  textEntry: wK.textEntry
                }), !jK() || wK.textEntry && (wK.password || !QK.has(wK.code) || aK)) return null;
              wK.textEntry && (aK = !0);
              const pK = {
                  reachedWindow: !1,
                  prevented: !1
                },
                XK = KK.requests(),
                {
                  locked: rK,
                  focused: RK,
                  active: cK
                } = KK.page(),
                PK = wK.textEntry ? `${wK.code} in a text field` : `${wK.code} key=${wK.key}`,
                uK = tK();
              return KK.defer((() => {
                vK(`down ${PK}${wK.textEntry?"":` mods=${WK(wK)}`} held=${uK}${wK.repeat?" repeat":""} trusted=${wK.trusted?1:0} target=${wK.target} active=${cK} locked=${rK?1:0} focused=${RK?1:0} ${UK(XK)} window=${pK.reachedWindow?1:0} prevented=${pK.prevented?1:0}`)
              })), QK.has(wK.code) && !wK.textEntry && XK.count > 0 && KK.later((() => {
                const KK = sK();
                vK(`after ${wK.code} reqs ${XK.count}->${KK.count}${KK.count>0?" top="+(KK.topBusy?"busy":"ready"):""}`)
              }), VK), pK
            },
            keyUp: wK => {
              const iK = AK.get(wK.code);
              if (AK.delete(wK.code), !jK() || wK.textEntry || null !== iK && void 0 !== iK && iK.textEntry) return;
              const pK = wK.code,
                aK = iK ? ` after=${Math.round(KK.now()-iK.at)}ms repeats=${iK.repeats}` : " (down unheard)";
              vK(`up ${pK}${aK} mods=${WK(wK)} held=${tK()}`)
            },
            published: wK => {
              jK() && vK(`publish ${wK} held=${tK()} ${UK(KK.requests())}`)
            },
            pressOnRequest: () => {
              vK(`press on request held=${tK()} ${UK(sK())}`)
            },
            blur: () => {
              AK.size > 0 && jK() && vK(`blur held=${tK()}`), AK.clear()
            },
            wv: () => {
              wK >= rK || sK()
            }
          }
        }({
          log: KK => {
            (0, AK.l)("yesno", KK)
          },
          now: () => KK.performance.now(),
          page: () => ({
            locked: null !== wK.pointerLockElement,
            focused: wK.hasFocus(),
            active: vK(wK.activeElement)
          }),
          requests: () => function(KK) {
            const wK = KK.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              iK = wK.item(0);
            return {
              count: wK.length,
              topBusy: null !== iK && null !== iK.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(wK),
          defer: wK => {
            KK.setTimeout(wK, 0)
          },
          later: (wK, iK) => {
            KK.setTimeout(wK, iK)
          }
        }),
        aK = new WeakMap;
      KK.addEventListener("keydown", (KK => {
        if (!(KK instanceof KeyboardEvent)) return;
        const wK = iK.keyDown(jK(KK));
        wK && aK.set(KK, wK)
      }), {
        capture: !0,
        passive: !0
      }), KK.addEventListener("keydown", (KK => {
        const wK = aK.get(KK);
        wK && (wK.reachedWindow = !0, wK.prevented = KK.defaultPrevented)
      }), {
        passive: !0
      }), KK.addEventListener("keyup", (KK => {
        KK instanceof KeyboardEvent && iK.keyUp(jK(KK))
      }), {
        capture: !0,
        passive: !0
      }), KK.addEventListener("pointerdown", (KK => {
        KK.target instanceof Element && KK.target.closest(".UiRequest") && iK.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), KK.addEventListener("blur", (() => {
        iK.blur()
      }));
      for (const AK of ["XKeyPressed", "YKeyPressed"]) pK.m.subscribe(AK, (() => {
        iK.published(AK)
      }));
      return KK.setInterval((() => {
        iK.wv()
      }), sK), iK
    }
  },
  8414: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => XK,
      g: () => QK
    });
    var pK = iK(4964),
      aK = iK(4969);
    const AK = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function XK(KK) {
      return KK instanceof HTMLElement && (!!(KK.isContentEditable || KK instanceof HTMLTextAreaElement || KK instanceof HTMLSelectElement) || KK instanceof HTMLInputElement && !AK.has(KK.type))
    }

    function VK(KK) {
      let wK = null;
      const iK = iK => {
          const aK = XK(iK);
          aK !== wK && (wK = aK, KK(pK.i.UiCapture, pK.u.Keyboard, 0, 0, aK ? pK.u.Keyboard : 0))
        },
        aK = KK => {
          iK(KK.target)
        },
        AK = KK => {
          iK(KK.relatedTarget)
        },
        VK = () => {
          iK(document.activeElement)
        },
        rK = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aK, rK), document.addEventListener("focusout", AK, rK), document.addEventListener("keydown", VK, rK), iK(document.activeElement), () => {
        document.removeEventListener("focusin", aK, rK), document.removeEventListener("focusout", AK, rK), document.removeEventListener("keydown", VK, rK)
      }
    }
    const rK = new Map;

    function QK(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rK.set(pK, (null !== (iK = rK.get(pK)) && void 0 !== iK ? iK : 0) & ~KK | wK & KK);
      let AK = 0;
      for (const aK of rK.values()) AK |= aK;
      return (0, aK.B)(KK, AK & KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);