export const id = 100;
export const ids = [100];
export const modules = {
  8337: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startYesNoDebug: () => lm
    });
    var dm = Um(17),
      xm = Um(8343),
      Am = Um(2342);
    const Dm = 1e3,
      Bm = 400,
      Pm = 200,
      Lm = new Set(["KeyX", "KeyY"]);

    function Fm(mm) {
      const Hm = [mm.shift && "shift", mm.ctrl && "ctrl", mm.alt && "alt", mm.meta && "meta", mm.caps && "caps"].filter(Boolean);
      return Hm.length > 0 ? Hm.join("+") : "none"
    }

    function hm(mm) {
      return 0 === mm.count ? "reqs=0" : `reqs=${mm.count} top=${mm.topBusy?"busy":"ready"}`
    }

    function bm(mm) {
      if (!(mm instanceof Element)) return null === mm ? "none" : "window";
      const Hm = mm.tagName.toLowerCase(),
        Um = mm.classList.item(0);
      return Um ? `${Hm}.${Um}` : Hm
    }
    const am = 250;

    function km(mm) {
      return {
        code: mm.code,
        key: mm.key,
        shift: mm.shiftKey,
        ctrl: mm.ctrlKey,
        alt: mm.altKey,
        meta: mm.metaKey,
        caps: mm.getModifierState("CapsLock"),
        repeat: mm.repeat,
        trusted: mm.isTrusted,
        target: bm(mm.target),
        textEntry: (0, xm.i)(mm.target) || Rm(mm.target),
        password: Rm(mm.target)
      }
    }

    function Rm(mm) {
      return mm instanceof HTMLInputElement && "password" === mm.type
    }

    function lm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Hm = mm.document,
        Um = function(mm) {
          let Hm = 0,
            Um = 0,
            dm = Number.NEGATIVE_INFINITY,
            xm = !1;
          const Am = new Map,
            bm = Um => {
              Hm < Pm && (Hm += 1, mm.log(Hm === Pm ? `${Um} (last line this page)` : Um))
            },
            am = () => {
              const Hm = mm.requests();
              return Hm.count !== Um && (bm(`requests ${Um}->${Hm.count}`), Hm.count > Um && (xm = !1), 0 === Hm.count && (dm = mm.now()), Um = Hm.count), Hm
            },
            km = () => am().count > 0 || mm.now() - dm <= Dm,
            Rm = () => {
              const mm = [];
              let Hm = 0;
              for (const [Um, dm] of Am) dm.textEntry ? Hm += 1 : mm.push(Um);
              return Hm > 0 && mm.push(`+${Hm} in a text field`), mm.length > 0 ? mm.join(",") : "none"
            };
          return {
            keyDown: Hm => {
              const Um = Am.get(Hm.code);
              if (Hm.repeat && Um) return Um.repeats += 1, null;
              if (Am.set(Hm.code, {
                  at: mm.now(),
                  repeats: Hm.repeat ? 1 : 0,
                  textEntry: Hm.textEntry
                }), !km() || Hm.textEntry && (Hm.password || !Lm.has(Hm.code) || xm)) return null;
              Hm.textEntry && (xm = !0);
              const dm = {
                  reachedWindow: !1,
                  prevented: !1
                },
                Dm = mm.requests(),
                {
                  locked: Pm,
                  focused: lm,
                  active: Im
                } = mm.page(),
                Nm = Hm.textEntry ? `${Hm.code} in a text field` : `${Hm.code} key=${Hm.key}`,
                sm = Rm();
              return mm.defer((() => {
                bm(`down ${Nm}${Hm.textEntry?"":` mods=${Fm(Hm)}`} held=${sm}${Hm.repeat?" repeat":""} trusted=${Hm.trusted?1:0} target=${Hm.target} active=${Im} locked=${Pm?1:0} focused=${lm?1:0} ${hm(Dm)} window=${dm.reachedWindow?1:0} prevented=${dm.prevented?1:0}`)
              })), Lm.has(Hm.code) && !Hm.textEntry && Dm.count > 0 && mm.later((() => {
                const mm = am();
                bm(`after ${Hm.code} reqs ${Dm.count}->${mm.count}${mm.count>0?" top="+(mm.topBusy?"busy":"ready"):""}`)
              }), Bm), dm
            },
            keyUp: Hm => {
              const Um = Am.get(Hm.code);
              if (Am.delete(Hm.code), !km() || Hm.textEntry || null !== Um && void 0 !== Um && Um.textEntry) return;
              const dm = Hm.code,
                xm = Um ? ` after=${Math.round(mm.now()-Um.at)}ms repeats=${Um.repeats}` : " (down unheard)";
              bm(`up ${dm}${xm} mods=${Fm(Hm)} held=${Rm()}`)
            },
            published: Hm => {
              km() && bm(`publish ${Hm} held=${Rm()} ${hm(mm.requests())}`)
            },
            pressOnRequest: () => {
              bm(`press on request held=${Rm()} ${hm(am())}`)
            },
            blur: () => {
              Am.size > 0 && km() && bm(`blur held=${Rm()}`), Am.clear()
            },
            Rb: () => {
              Hm >= Pm || am()
            }
          }
        }({
          log: mm => {
            (0, Am.j)("yesno", mm)
          },
          now: () => mm.performance.now(),
          page: () => ({
            locked: null !== Hm.pointerLockElement,
            focused: Hm.hasFocus(),
            active: bm(Hm.activeElement)
          }),
          requests: () => function(mm) {
            const Hm = mm.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Um = Hm.item(0);
            return {
              count: Hm.length,
              topBusy: null !== Um && null !== Um.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(Hm),
          defer: Hm => {
            mm.setTimeout(Hm, 0)
          },
          later: (Hm, Um) => {
            mm.setTimeout(Hm, Um)
          }
        }),
        xm = new WeakMap;
      mm.addEventListener("keydown", (mm => {
        if (!(mm instanceof KeyboardEvent)) return;
        const Hm = Um.keyDown(km(mm));
        Hm && xm.set(mm, Hm)
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("keydown", (mm => {
        const Hm = xm.get(mm);
        Hm && (Hm.reachedWindow = !0, Hm.prevented = mm.defaultPrevented)
      }), {
        passive: !0
      }), mm.addEventListener("keyup", (mm => {
        mm instanceof KeyboardEvent && Um.keyUp(km(mm))
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("pointerdown", (mm => {
        mm.target instanceof Element && mm.target.closest(".UiRequest") && Um.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("blur", (() => {
        Um.blur()
      }));
      for (const Am of ["XKeyPressed", "YKeyPressed"]) dm.l.subscribe(Am, (() => {
        Um.published(Am)
      }));
      return mm.setInterval((() => {
        Um.Rb()
      }), am), Um
    }
  },
  8343: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Dm,
      j: () => Lm
    });
    var dm = Um(4938),
      xm = Um(4943);
    const Am = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Dm(mm) {
      return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Am.has(mm.type))
    }

    function Bm(mm) {
      let Hm = null;
      const Um = Um => {
          const xm = Dm(Um);
          xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
        },
        xm = mm => {
          Um(mm.target)
        },
        Am = mm => {
          Um(mm.relatedTarget)
        },
        Bm = () => {
          Um(document.activeElement)
        },
        Pm = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", xm, Pm), document.addEventListener("focusout", Am, Pm), document.addEventListener("keydown", Bm, Pm), Um(document.activeElement), () => {
        document.removeEventListener("focusin", xm, Pm), document.removeEventListener("focusout", Am, Pm), document.removeEventListener("keydown", Bm, Pm)
      }
    }
    const Pm = new Map;

    function Lm(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
      let Am = 0;
      for (const xm of Pm.values()) Am |= xm;
      return (0, xm.r)(mm, Am & mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);