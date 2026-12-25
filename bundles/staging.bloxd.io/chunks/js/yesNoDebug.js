export const id = 99;
export const ids = [99];
export const modules = {
  7865: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startYesNoDebug: () => Wt
    });
    var kt = Bt(19),
      St = Bt(7870),
      Nt = Bt(1652);
    const gt = 1e3,
      Lt = 400,
      Yt = 200,
      Dt = new Set(["KeyX", "KeyY"]);

    function dt(tt) {
      const rt = [tt.shift && "shift", tt.ctrl && "ctrl", tt.alt && "alt", tt.meta && "meta", tt.caps && "caps"].filter(Boolean);
      return rt.length > 0 ? rt.join("+") : "none"
    }

    function xt(tt) {
      return 0 === tt.count ? "reqs=0" : `reqs=${tt.count} top=${tt.topBusy?"busy":"ready"}`
    }

    function nt(tt) {
      if (!(tt instanceof Element)) return null === tt ? "none" : "window";
      const rt = tt.tagName.toLowerCase(),
        Bt = tt.classList.item(0);
      return Bt ? `${rt}.${Bt}` : rt
    }
    const Ut = 250;

    function Mt(tt) {
      return {
        code: tt.code,
        key: tt.key,
        shift: tt.shiftKey,
        ctrl: tt.ctrlKey,
        alt: tt.altKey,
        meta: tt.metaKey,
        caps: tt.getModifierState("CapsLock"),
        repeat: tt.repeat,
        trusted: tt.isTrusted,
        target: nt(tt.target),
        textEntry: (0, St.d)(tt.target) || it(tt.target),
        password: it(tt.target)
      }
    }

    function it(tt) {
      return tt instanceof HTMLInputElement && "password" === tt.type
    }

    function Wt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const rt = tt.document,
        Bt = function(tt) {
          let rt = 0,
            Bt = 0,
            kt = Number.NEGATIVE_INFINITY,
            St = !1;
          const Nt = new Map,
            nt = Bt => {
              rt < Yt && (rt += 1, tt.log(rt === Yt ? `${Bt} (last line this page)` : Bt))
            },
            Ut = () => {
              const rt = tt.requests();
              return rt.count !== Bt && (nt(`requests ${Bt}->${rt.count}`), rt.count > Bt && (St = !1), 0 === rt.count && (kt = tt.now()), Bt = rt.count), rt
            },
            Mt = () => Ut().count > 0 || tt.now() - kt <= gt,
            it = () => {
              const tt = [];
              let rt = 0;
              for (const [Bt, kt] of Nt) kt.textEntry ? rt += 1 : tt.push(Bt);
              return rt > 0 && tt.push(`+${rt} in a text field`), tt.length > 0 ? tt.join(",") : "none"
            };
          return {
            keyDown: rt => {
              const Bt = Nt.get(rt.code);
              if (rt.repeat && Bt) return Bt.repeats += 1, null;
              if (Nt.set(rt.code, {
                  at: tt.now(),
                  repeats: rt.repeat ? 1 : 0,
                  textEntry: rt.textEntry
                }), !Mt() || rt.textEntry && (rt.password || !Dt.has(rt.code) || St)) return null;
              rt.textEntry && (St = !0);
              const kt = {
                  reachedWindow: !1,
                  prevented: !1
                },
                gt = tt.requests(),
                {
                  locked: Yt,
                  focused: Wt,
                  active: ft
                } = tt.page(),
                Kt = rt.textEntry ? `${rt.code} in a text field` : `${rt.code} key=${rt.key}`,
                Zt = it();
              return tt.defer((() => {
                nt(`down ${Kt}${rt.textEntry?"":` mods=${dt(rt)}`} held=${Zt}${rt.repeat?" repeat":""} trusted=${rt.trusted?1:0} target=${rt.target} active=${ft} locked=${Yt?1:0} focused=${Wt?1:0} ${xt(gt)} window=${kt.reachedWindow?1:0} prevented=${kt.prevented?1:0}`)
              })), Dt.has(rt.code) && !rt.textEntry && gt.count > 0 && tt.later((() => {
                const tt = Ut();
                nt(`after ${rt.code} reqs ${gt.count}->${tt.count}${tt.count>0?" top="+(tt.topBusy?"busy":"ready"):""}`)
              }), Lt), kt
            },
            keyUp: rt => {
              const Bt = Nt.get(rt.code);
              if (Nt.delete(rt.code), !Mt() || rt.textEntry || null !== Bt && void 0 !== Bt && Bt.textEntry) return;
              const kt = rt.code,
                St = Bt ? ` after=${Math.round(tt.now()-Bt.at)}ms repeats=${Bt.repeats}` : " (down unheard)";
              nt(`up ${kt}${St} mods=${dt(rt)} held=${it()}`)
            },
            published: rt => {
              Mt() && nt(`publish ${rt} held=${it()} ${xt(tt.requests())}`)
            },
            pressOnRequest: () => {
              nt(`press on request held=${it()} ${xt(Ut())}`)
            },
            blur: () => {
              Nt.size > 0 && Mt() && nt(`blur held=${it()}`), Nt.clear()
            },
            kn: () => {
              rt >= Yt || Ut()
            }
          }
        }({
          log: tt => {
            (0, Nt.l)("yesno", tt)
          },
          now: () => tt.performance.now(),
          page: () => ({
            locked: null !== rt.pointerLockElement,
            focused: rt.hasFocus(),
            active: nt(rt.activeElement)
          }),
          requests: () => function(tt) {
            const rt = tt.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Bt = rt.item(0);
            return {
              count: rt.length,
              topBusy: null !== Bt && null !== Bt.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(rt),
          defer: rt => {
            tt.setTimeout(rt, 0)
          },
          later: (rt, Bt) => {
            tt.setTimeout(rt, Bt)
          }
        }),
        St = new WeakMap;
      tt.addEventListener("keydown", (tt => {
        if (!(tt instanceof KeyboardEvent)) return;
        const rt = Bt.keyDown(Mt(tt));
        rt && St.set(tt, rt)
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("keydown", (tt => {
        const rt = St.get(tt);
        rt && (rt.reachedWindow = !0, rt.prevented = tt.defaultPrevented)
      }), {
        passive: !0
      }), tt.addEventListener("keyup", (tt => {
        tt instanceof KeyboardEvent && Bt.keyUp(Mt(tt))
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("pointerdown", (tt => {
        tt.target instanceof Element && tt.target.closest(".UiRequest") && Bt.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("blur", (() => {
        Bt.blur()
      }));
      for (const Nt of ["XKeyPressed", "YKeyPressed"]) kt.g.subscribe(Nt, (() => {
        Bt.published(Nt)
      }));
      return tt.setInterval((() => {
        Bt.kn()
      }), Ut), Bt
    }
  },
  7870: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      g: () => Dt
    });
    var kt = Bt(4381),
      St = Bt(4383);
    const Nt = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !Nt.has(tt.type))
    }

    function Lt(tt) {
      let rt = null;
      const Bt = Bt => {
          const St = gt(Bt);
          St !== rt && (rt = St, tt(kt.g.UiCapture, kt.r.Keyboard, 0, 0, St ? kt.r.Keyboard : 0))
        },
        St = tt => {
          Bt(tt.target)
        },
        Nt = tt => {
          Bt(tt.relatedTarget)
        },
        Lt = () => {
          Bt(document.activeElement)
        },
        Yt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", St, Yt), document.addEventListener("focusout", Nt, Yt), document.addEventListener("keydown", Lt, Yt), Bt(document.activeElement), () => {
        document.removeEventListener("focusin", St, Yt), document.removeEventListener("focusout", Nt, Yt), document.removeEventListener("keydown", Lt, Yt)
      }
    }
    const Yt = new Map;

    function Dt(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Yt.set(kt, (null !== (Bt = Yt.get(kt)) && void 0 !== Bt ? Bt : 0) & ~tt | rt & tt);
      let Nt = 0;
      for (const St of Yt.values()) Nt |= St;
      return (0, St.x)(tt, Nt & tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);