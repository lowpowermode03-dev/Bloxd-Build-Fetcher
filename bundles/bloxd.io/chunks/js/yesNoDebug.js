export const id = 98;
export const ids = [98];
export const modules = {
  7630: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startYesNoDebug: () => Uk
    });
    var Qk = Gk(27),
      hk = Gk(7637),
      ck = Gk(1612);
    const xk = 1e3,
      Hk = 400,
      Jk = 200,
      dk = new Set(["KeyX", "KeyY"]);

    function Zk(kk) {
      const mk = [kk.shift && "shift", kk.ctrl && "ctrl", kk.alt && "alt", kk.meta && "meta", kk.caps && "caps"].filter(Boolean);
      return mk.length > 0 ? mk.join("+") : "none"
    }

    function jk(kk) {
      return 0 === kk.count ? "reqs=0" : `reqs=${kk.count} top=${kk.topBusy?"busy":"ready"}`
    }

    function Mk(kk) {
      if (!(kk instanceof Element)) return null === kk ? "none" : "window";
      const mk = kk.tagName.toLowerCase(),
        Gk = kk.classList.item(0);
      return Gk ? `${mk}.${Gk}` : mk
    }
    const nk = 250;

    function ek(kk) {
      return {
        code: kk.code,
        key: kk.key,
        shift: kk.shiftKey,
        ctrl: kk.ctrlKey,
        alt: kk.altKey,
        meta: kk.metaKey,
        caps: kk.getModifierState("CapsLock"),
        repeat: kk.repeat,
        trusted: kk.isTrusted,
        target: Mk(kk.target),
        textEntry: (0, hk.f)(kk.target) || Xk(kk.target),
        password: Xk(kk.target)
      }
    }

    function Xk(kk) {
      return kk instanceof HTMLInputElement && "password" === kk.type
    }

    function Uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mk = kk.document,
        Gk = function(kk) {
          let mk = 0,
            Gk = 0,
            Qk = Number.NEGATIVE_INFINITY,
            hk = !1;
          const ck = new Map,
            Mk = Gk => {
              mk < Jk && (mk += 1, kk.log(mk === Jk ? `${Gk} (last line this page)` : Gk))
            },
            nk = () => {
              const mk = kk.requests();
              return mk.count !== Gk && (Mk(`requests ${Gk}->${mk.count}`), mk.count > Gk && (hk = !1), 0 === mk.count && (Qk = kk.now()), Gk = mk.count), mk
            },
            ek = () => nk().count > 0 || kk.now() - Qk <= xk,
            Xk = () => {
              const kk = [];
              let mk = 0;
              for (const [Gk, Qk] of ck) Qk.textEntry ? mk += 1 : kk.push(Gk);
              return mk > 0 && kk.push(`+${mk} in a text field`), kk.length > 0 ? kk.join(",") : "none"
            };
          return {
            keyDown: mk => {
              const Gk = ck.get(mk.code);
              if (mk.repeat && Gk) return Gk.repeats += 1, null;
              if (ck.set(mk.code, {
                  at: kk.now(),
                  repeats: mk.repeat ? 1 : 0,
                  textEntry: mk.textEntry
                }), !ek() || mk.textEntry && (mk.password || !dk.has(mk.code) || hk)) return null;
              mk.textEntry && (hk = !0);
              const Qk = {
                  reachedWindow: !1,
                  prevented: !1
                },
                xk = kk.requests(),
                {
                  locked: Jk,
                  focused: Uk,
                  active: gk
                } = kk.page(),
                lk = mk.textEntry ? `${mk.code} in a text field` : `${mk.code} key=${mk.key}`,
                pk = Xk();
              return kk.defer((() => {
                Mk(`down ${lk}${mk.textEntry?"":` mods=${Zk(mk)}`} held=${pk}${mk.repeat?" repeat":""} trusted=${mk.trusted?1:0} target=${mk.target} active=${gk} locked=${Jk?1:0} focused=${Uk?1:0} ${jk(xk)} window=${Qk.reachedWindow?1:0} prevented=${Qk.prevented?1:0}`)
              })), dk.has(mk.code) && !mk.textEntry && xk.count > 0 && kk.later((() => {
                const kk = nk();
                Mk(`after ${mk.code} reqs ${xk.count}->${kk.count}${kk.count>0?" top="+(kk.topBusy?"busy":"ready"):""}`)
              }), Hk), Qk
            },
            keyUp: mk => {
              const Gk = ck.get(mk.code);
              if (ck.delete(mk.code), !ek() || mk.textEntry || null !== Gk && void 0 !== Gk && Gk.textEntry) return;
              const Qk = mk.code,
                hk = Gk ? ` after=${Math.round(kk.now()-Gk.at)}ms repeats=${Gk.repeats}` : " (down unheard)";
              Mk(`up ${Qk}${hk} mods=${Zk(mk)} held=${Xk()}`)
            },
            published: mk => {
              ek() && Mk(`publish ${mk} held=${Xk()} ${jk(kk.requests())}`)
            },
            pressOnRequest: () => {
              Mk(`press on request held=${Xk()} ${jk(nk())}`)
            },
            blur: () => {
              ck.size > 0 && ek() && Mk(`blur held=${Xk()}`), ck.clear()
            },
            kM: () => {
              mk >= Jk || nk()
            }
          }
        }({
          log: kk => {
            (0, ck.m)("yesno", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== mk.pointerLockElement,
            focused: mk.hasFocus(),
            active: Mk(mk.activeElement)
          }),
          requests: () => function(kk) {
            const mk = kk.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Gk = mk.item(0);
            return {
              count: mk.length,
              topBusy: null !== Gk && null !== Gk.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(mk),
          defer: mk => {
            kk.setTimeout(mk, 0)
          },
          later: (mk, Gk) => {
            kk.setTimeout(mk, Gk)
          }
        }),
        hk = new WeakMap;
      kk.addEventListener("keydown", (kk => {
        if (!(kk instanceof KeyboardEvent)) return;
        const mk = Gk.keyDown(ek(kk));
        mk && hk.set(kk, mk)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("keydown", (kk => {
        const mk = hk.get(kk);
        mk && (mk.reachedWindow = !0, mk.prevented = kk.defaultPrevented)
      }), {
        passive: !0
      }), kk.addEventListener("keyup", (kk => {
        kk instanceof KeyboardEvent && Gk.keyUp(ek(kk))
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (kk => {
        kk.target instanceof Element && kk.target.closest(".UiRequest") && Gk.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        Gk.blur()
      }));
      for (const ck of ["XKeyPressed", "YKeyPressed"]) Qk.l.subscribe(ck, (() => {
        Gk.published(ck)
      }));
      return kk.setInterval((() => {
        Gk.kM()
      }), nk), Gk
    }
  },
  7637: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      j: () => dk
    });
    var Qk = Gk(4210),
      hk = Gk(4216);
    const ck = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !ck.has(kk.type))
    }

    function Hk(kk) {
      let mk = null;
      const Gk = Gk => {
          const hk = xk(Gk);
          hk !== mk && (mk = hk, kk(Qk.j.UiCapture, Qk.z.Keyboard, 0, 0, hk ? Qk.z.Keyboard : 0))
        },
        hk = kk => {
          Gk(kk.target)
        },
        ck = kk => {
          Gk(kk.relatedTarget)
        },
        Hk = () => {
          Gk(document.activeElement)
        },
        Jk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", hk, Jk), document.addEventListener("focusout", ck, Jk), document.addEventListener("keydown", Hk, Jk), Gk(document.activeElement), () => {
        document.removeEventListener("focusin", hk, Jk), document.removeEventListener("focusout", ck, Jk), document.removeEventListener("keydown", Hk, Jk)
      }
    }
    const Jk = new Map;

    function dk(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Jk.set(Qk, (null !== (Gk = Jk.get(Qk)) && void 0 !== Gk ? Gk : 0) & ~kk | mk & kk);
      let ck = 0;
      for (const hk of Jk.values()) ck |= hk;
      return (0, hk.n)(kk, ck & kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);