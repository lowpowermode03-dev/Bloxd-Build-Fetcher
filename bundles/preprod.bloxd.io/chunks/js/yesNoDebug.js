export const id = 100;
export const ids = [100];
export const modules = {
  8332: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startYesNoDebug: () => Dm
    });
    var am = Qm(23),
      Xm = Qm(8336),
      Om = Qm(2338);
    const nm = 1e3,
      gm = 400,
      Ym = 200,
      cm = new Set(["KeyX", "KeyY"]);

    function Km(mm) {
      const xm = [mm.shift && "shift", mm.ctrl && "ctrl", mm.alt && "alt", mm.meta && "meta", mm.caps && "caps"].filter(Boolean);
      return xm.length > 0 ? xm.join("+") : "none"
    }

    function ym(mm) {
      return 0 === mm.count ? "reqs=0" : `reqs=${mm.count} top=${mm.topBusy?"busy":"ready"}`
    }

    function em(mm) {
      if (!(mm instanceof Element)) return null === mm ? "none" : "window";
      const xm = mm.tagName.toLowerCase(),
        Qm = mm.classList.item(0);
      return Qm ? `${xm}.${Qm}` : xm
    }
    const Fm = 250;

    function bm(mm) {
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
        target: em(mm.target),
        textEntry: (0, Xm.d)(mm.target) || Vm(mm.target),
        password: Vm(mm.target)
      }
    }

    function Vm(mm) {
      return mm instanceof HTMLInputElement && "password" === mm.type
    }

    function Dm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const xm = mm.document,
        Qm = function(mm) {
          let xm = 0,
            Qm = 0,
            am = Number.NEGATIVE_INFINITY,
            Xm = !1;
          const Om = new Map,
            em = Qm => {
              xm < Ym && (xm += 1, mm.log(xm === Ym ? `${Qm} (last line this page)` : Qm))
            },
            Fm = () => {
              const xm = mm.requests();
              return xm.count !== Qm && (em(`requests ${Qm}->${xm.count}`), xm.count > Qm && (Xm = !1), 0 === xm.count && (am = mm.now()), Qm = xm.count), xm
            },
            bm = () => Fm().count > 0 || mm.now() - am <= nm,
            Vm = () => {
              const mm = [];
              let xm = 0;
              for (const [Qm, am] of Om) am.textEntry ? xm += 1 : mm.push(Qm);
              return xm > 0 && mm.push(`+${xm} in a text field`), mm.length > 0 ? mm.join(",") : "none"
            };
          return {
            keyDown: xm => {
              const Qm = Om.get(xm.code);
              if (xm.repeat && Qm) return Qm.repeats += 1, null;
              if (Om.set(xm.code, {
                  at: mm.now(),
                  repeats: xm.repeat ? 1 : 0,
                  textEntry: xm.textEntry
                }), !bm() || xm.textEntry && (xm.password || !cm.has(xm.code) || Xm)) return null;
              xm.textEntry && (Xm = !0);
              const am = {
                  reachedWindow: !1,
                  prevented: !1
                },
                nm = mm.requests(),
                {
                  locked: Ym,
                  focused: Dm,
                  active: um
                } = mm.page(),
                Pm = xm.textEntry ? `${xm.code} in a text field` : `${xm.code} key=${xm.key}`,
                tm = Vm();
              return mm.defer((() => {
                em(`down ${Pm}${xm.textEntry?"":` mods=${Km(xm)}`} held=${tm}${xm.repeat?" repeat":""} trusted=${xm.trusted?1:0} target=${xm.target} active=${um} locked=${Ym?1:0} focused=${Dm?1:0} ${ym(nm)} window=${am.reachedWindow?1:0} prevented=${am.prevented?1:0}`)
              })), cm.has(xm.code) && !xm.textEntry && nm.count > 0 && mm.later((() => {
                const mm = Fm();
                em(`after ${xm.code} reqs ${nm.count}->${mm.count}${mm.count>0?" top="+(mm.topBusy?"busy":"ready"):""}`)
              }), gm), am
            },
            keyUp: xm => {
              const Qm = Om.get(xm.code);
              if (Om.delete(xm.code), !bm() || xm.textEntry || null !== Qm && void 0 !== Qm && Qm.textEntry) return;
              const am = xm.code,
                Xm = Qm ? ` after=${Math.round(mm.now()-Qm.at)}ms repeats=${Qm.repeats}` : " (down unheard)";
              em(`up ${am}${Xm} mods=${Km(xm)} held=${Vm()}`)
            },
            published: xm => {
              bm() && em(`publish ${xm} held=${Vm()} ${ym(mm.requests())}`)
            },
            pressOnRequest: () => {
              em(`press on request held=${Vm()} ${ym(Fm())}`)
            },
            blur: () => {
              Om.size > 0 && bm() && em(`blur held=${Vm()}`), Om.clear()
            },
            Py: () => {
              xm >= Ym || Fm()
            }
          }
        }({
          log: mm => {
            (0, Om.j)("yesno", mm)
          },
          now: () => mm.performance.now(),
          page: () => ({
            locked: null !== xm.pointerLockElement,
            focused: xm.hasFocus(),
            active: em(xm.activeElement)
          }),
          requests: () => function(mm) {
            const xm = mm.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Qm = xm.item(0);
            return {
              count: xm.length,
              topBusy: null !== Qm && null !== Qm.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(xm),
          defer: xm => {
            mm.setTimeout(xm, 0)
          },
          later: (xm, Qm) => {
            mm.setTimeout(xm, Qm)
          }
        }),
        Xm = new WeakMap;
      mm.addEventListener("keydown", (mm => {
        if (!(mm instanceof KeyboardEvent)) return;
        const xm = Qm.keyDown(bm(mm));
        xm && Xm.set(mm, xm)
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("keydown", (mm => {
        const xm = Xm.get(mm);
        xm && (xm.reachedWindow = !0, xm.prevented = mm.defaultPrevented)
      }), {
        passive: !0
      }), mm.addEventListener("keyup", (mm => {
        mm instanceof KeyboardEvent && Qm.keyUp(bm(mm))
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("pointerdown", (mm => {
        mm.target instanceof Element && mm.target.closest(".UiRequest") && Qm.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("blur", (() => {
        Qm.blur()
      }));
      for (const Om of ["XKeyPressed", "YKeyPressed"]) am.k.subscribe(Om, (() => {
        Qm.published(Om)
      }));
      return mm.setInterval((() => {
        Qm.Py()
      }), Fm), Qm
    }
  },
  8336: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      d: () => nm,
      e: () => cm
    });
    var am = Qm(5031),
      Xm = Qm(5038);
    const Om = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nm(mm) {
      return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
    }

    function gm(mm) {
      let xm = null;
      const Qm = Qm => {
          const Xm = nm(Qm);
          Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
        },
        Xm = mm => {
          Qm(mm.target)
        },
        Om = mm => {
          Qm(mm.relatedTarget)
        },
        gm = () => {
          Qm(document.activeElement)
        },
        Ym = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Xm, Ym), document.addEventListener("focusout", Om, Ym), document.addEventListener("keydown", gm, Ym), Qm(document.activeElement), () => {
        document.removeEventListener("focusin", Xm, Ym), document.removeEventListener("focusout", Om, Ym), document.removeEventListener("keydown", gm, Ym)
      }
    }
    const Ym = new Map;

    function cm(mm, xm) {
      var Qm;
      let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
      let Om = 0;
      for (const Xm of Ym.values()) Om |= Xm;
      return (0, Xm.w)(mm, Om & mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);