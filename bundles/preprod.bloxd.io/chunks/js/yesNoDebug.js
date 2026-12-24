export const id = 99;
export const ids = [99];
export const modules = {
  7904: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startYesNoDebug: () => Qi
    });
    var ei = Ui(31),
      Ri = Ui(7912),
      Wi = Ui(1653);
    const mi = 1e3,
      li = 400,
      Gi = 200,
      Ii = new Set(["KeyX", "KeyY"]);

    function vi(ii) {
      const ui = [ii.shift && "shift", ii.ctrl && "ctrl", ii.alt && "alt", ii.meta && "meta", ii.caps && "caps"].filter(Boolean);
      return ui.length > 0 ? ui.join("+") : "none"
    }

    function Si(ii) {
      return 0 === ii.count ? "reqs=0" : `reqs=${ii.count} top=${ii.topBusy?"busy":"ready"}`
    }

    function Pi(ii) {
      if (!(ii instanceof Element)) return null === ii ? "none" : "window";
      const ui = ii.tagName.toLowerCase(),
        Ui = ii.classList.item(0);
      return Ui ? `${ui}.${Ui}` : ui
    }
    const Di = 250;

    function Zi(ii) {
      return {
        code: ii.code,
        key: ii.key,
        shift: ii.shiftKey,
        ctrl: ii.ctrlKey,
        alt: ii.altKey,
        meta: ii.metaKey,
        caps: ii.getModifierState("CapsLock"),
        repeat: ii.repeat,
        trusted: ii.isTrusted,
        target: Pi(ii.target),
        textEntry: (0, Ri.c)(ii.target) || Xi(ii.target),
        password: Xi(ii.target)
      }
    }

    function Xi(ii) {
      return ii instanceof HTMLInputElement && "password" === ii.type
    }

    function Qi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ui = ii.document,
        Ui = function(ii) {
          let ui = 0,
            Ui = 0,
            ei = Number.NEGATIVE_INFINITY,
            Ri = !1;
          const Wi = new Map,
            Pi = Ui => {
              ui < Gi && (ui += 1, ii.log(ui === Gi ? `${Ui} (last line this page)` : Ui))
            },
            Di = () => {
              const ui = ii.requests();
              return ui.count !== Ui && (Pi(`requests ${Ui}->${ui.count}`), ui.count > Ui && (Ri = !1), 0 === ui.count && (ei = ii.now()), Ui = ui.count), ui
            },
            Zi = () => Di().count > 0 || ii.now() - ei <= mi,
            Xi = () => {
              const ii = [];
              let ui = 0;
              for (const [Ui, ei] of Wi) ei.textEntry ? ui += 1 : ii.push(Ui);
              return ui > 0 && ii.push(`+${ui} in a text field`), ii.length > 0 ? ii.join(",") : "none"
            };
          return {
            keyDown: ui => {
              const Ui = Wi.get(ui.code);
              if (ui.repeat && Ui) return Ui.repeats += 1, null;
              if (Wi.set(ui.code, {
                  at: ii.now(),
                  repeats: ui.repeat ? 1 : 0,
                  textEntry: ui.textEntry
                }), !Zi() || ui.textEntry && (ui.password || !Ii.has(ui.code) || Ri)) return null;
              ui.textEntry && (Ri = !0);
              const ei = {
                  reachedWindow: !1,
                  prevented: !1
                },
                mi = ii.requests(),
                {
                  locked: Gi,
                  focused: Qi,
                  active: zi
                } = ii.page(),
                Yi = ui.textEntry ? `${ui.code} in a text field` : `${ui.code} key=${ui.key}`,
                di = Xi();
              return ii.defer((() => {
                Pi(`down ${Yi}${ui.textEntry?"":` mods=${vi(ui)}`} held=${di}${ui.repeat?" repeat":""} trusted=${ui.trusted?1:0} target=${ui.target} active=${zi} locked=${Gi?1:0} focused=${Qi?1:0} ${Si(mi)} window=${ei.reachedWindow?1:0} prevented=${ei.prevented?1:0}`)
              })), Ii.has(ui.code) && !ui.textEntry && mi.count > 0 && ii.later((() => {
                const ii = Di();
                Pi(`after ${ui.code} reqs ${mi.count}->${ii.count}${ii.count>0?" top="+(ii.topBusy?"busy":"ready"):""}`)
              }), li), ei
            },
            keyUp: ui => {
              const Ui = Wi.get(ui.code);
              if (Wi.delete(ui.code), !Zi() || ui.textEntry || null !== Ui && void 0 !== Ui && Ui.textEntry) return;
              const ei = ui.code,
                Ri = Ui ? ` after=${Math.round(ii.now()-Ui.at)}ms repeats=${Ui.repeats}` : " (down unheard)";
              Pi(`up ${ei}${Ri} mods=${vi(ui)} held=${Xi()}`)
            },
            published: ui => {
              Zi() && Pi(`publish ${ui} held=${Xi()} ${Si(ii.requests())}`)
            },
            pressOnRequest: () => {
              Pi(`press on request held=${Xi()} ${Si(Di())}`)
            },
            blur: () => {
              Wi.size > 0 && Zi() && Pi(`blur held=${Xi()}`), Wi.clear()
            },
            xS: () => {
              ui >= Gi || Di()
            }
          }
        }({
          log: ii => {
            (0, Wi.m)("yesno", ii)
          },
          now: () => ii.performance.now(),
          page: () => ({
            locked: null !== ui.pointerLockElement,
            focused: ui.hasFocus(),
            active: Pi(ui.activeElement)
          }),
          requests: () => function(ii) {
            const ui = ii.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Ui = ui.item(0);
            return {
              count: ui.length,
              topBusy: null !== Ui && null !== Ui.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(ui),
          defer: ui => {
            ii.setTimeout(ui, 0)
          },
          later: (ui, Ui) => {
            ii.setTimeout(ui, Ui)
          }
        }),
        Ri = new WeakMap;
      ii.addEventListener("keydown", (ii => {
        if (!(ii instanceof KeyboardEvent)) return;
        const ui = Ui.keyDown(Zi(ii));
        ui && Ri.set(ii, ui)
      }), {
        capture: !0,
        passive: !0
      }), ii.addEventListener("keydown", (ii => {
        const ui = Ri.get(ii);
        ui && (ui.reachedWindow = !0, ui.prevented = ii.defaultPrevented)
      }), {
        passive: !0
      }), ii.addEventListener("keyup", (ii => {
        ii instanceof KeyboardEvent && Ui.keyUp(Zi(ii))
      }), {
        capture: !0,
        passive: !0
      }), ii.addEventListener("pointerdown", (ii => {
        ii.target instanceof Element && ii.target.closest(".UiRequest") && Ui.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), ii.addEventListener("blur", (() => {
        Ui.blur()
      }));
      for (const Wi of ["XKeyPressed", "YKeyPressed"]) ei.h.subscribe(Wi, (() => {
        Ui.published(Wi)
      }));
      return ii.setInterval((() => {
        Ui.xS()
      }), Di), Ui
    }
  },
  7912: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      c: () => mi,
      g: () => Ii
    });
    var ei = Ui(4500),
      Ri = Ui(4506);
    const Wi = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function mi(ii) {
      return ii instanceof HTMLElement && (!!(ii.isContentEditable || ii instanceof HTMLTextAreaElement || ii instanceof HTMLSelectElement) || ii instanceof HTMLInputElement && !Wi.has(ii.type))
    }

    function li(ii) {
      let ui = null;
      const Ui = Ui => {
          const Ri = mi(Ui);
          Ri !== ui && (ui = Ri, ii(ei.g.UiCapture, ei.x.Keyboard, 0, 0, Ri ? ei.x.Keyboard : 0))
        },
        Ri = ii => {
          Ui(ii.target)
        },
        Wi = ii => {
          Ui(ii.relatedTarget)
        },
        li = () => {
          Ui(document.activeElement)
        },
        Gi = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Ri, Gi), document.addEventListener("focusout", Wi, Gi), document.addEventListener("keydown", li, Gi), Ui(document.activeElement), () => {
        document.removeEventListener("focusin", Ri, Gi), document.removeEventListener("focusout", Wi, Gi), document.removeEventListener("keydown", li, Gi)
      }
    }
    const Gi = new Map;

    function Ii(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gi.set(ei, (null !== (Ui = Gi.get(ei)) && void 0 !== Ui ? Ui : 0) & ~ii | ui & ii);
      let Wi = 0;
      for (const Ri of Gi.values()) Wi |= Ri;
      return (0, Ri.w)(ii, Wi & ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);