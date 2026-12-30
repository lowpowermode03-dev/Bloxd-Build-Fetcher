export const id = 100;
export const ids = [100];
export const modules = {
  8296: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startYesNoDebug: () => tw
    });
    var sw = xw(17),
      Kw = xw(8301),
      ow = xw(2482);
    const vw = 1e3,
      Ow = 400,
      Ww = 200,
      Sw = new Set(["KeyX", "KeyY"]);

    function Cw(ww) {
      const dw = [ww.shift && "shift", ww.ctrl && "ctrl", ww.alt && "alt", ww.meta && "meta", ww.caps && "caps"].filter(Boolean);
      return dw.length > 0 ? dw.join("+") : "none"
    }

    function Hw(ww) {
      return 0 === ww.count ? "reqs=0" : `reqs=${ww.count} top=${ww.topBusy?"busy":"ready"}`
    }

    function bw(ww) {
      if (!(ww instanceof Element)) return null === ww ? "none" : "window";
      const dw = ww.tagName.toLowerCase(),
        xw = ww.classList.item(0);
      return xw ? `${dw}.${xw}` : dw
    }
    const mw = 250;

    function Dw(ww) {
      return {
        code: ww.code,
        key: ww.key,
        shift: ww.shiftKey,
        ctrl: ww.ctrlKey,
        alt: ww.altKey,
        meta: ww.metaKey,
        caps: ww.getModifierState("CapsLock"),
        repeat: ww.repeat,
        trusted: ww.isTrusted,
        target: bw(ww.target),
        textEntry: (0, Kw.f)(ww.target) || Yw(ww.target),
        password: Yw(ww.target)
      }
    }

    function Yw(ww) {
      return ww instanceof HTMLInputElement && "password" === ww.type
    }

    function tw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const dw = ww.document,
        xw = function(ww) {
          let dw = 0,
            xw = 0,
            sw = Number.NEGATIVE_INFINITY,
            Kw = !1;
          const ow = new Map,
            bw = xw => {
              dw < Ww && (dw += 1, ww.log(dw === Ww ? `${xw} (last line this page)` : xw))
            },
            mw = () => {
              const dw = ww.requests();
              return dw.count !== xw && (bw(`requests ${xw}->${dw.count}`), dw.count > xw && (Kw = !1), 0 === dw.count && (sw = ww.now()), xw = dw.count), dw
            },
            Dw = () => mw().count > 0 || ww.now() - sw <= vw,
            Yw = () => {
              const ww = [];
              let dw = 0;
              for (const [xw, sw] of ow) sw.textEntry ? dw += 1 : ww.push(xw);
              return dw > 0 && ww.push(`+${dw} in a text field`), ww.length > 0 ? ww.join(",") : "none"
            };
          return {
            keyDown: dw => {
              const xw = ow.get(dw.code);
              if (dw.repeat && xw) return xw.repeats += 1, null;
              if (ow.set(dw.code, {
                  at: ww.now(),
                  repeats: dw.repeat ? 1 : 0,
                  textEntry: dw.textEntry
                }), !Dw() || dw.textEntry && (dw.password || !Sw.has(dw.code) || Kw)) return null;
              dw.textEntry && (Kw = !0);
              const sw = {
                  reachedWindow: !1,
                  prevented: !1
                },
                vw = ww.requests(),
                {
                  locked: Ww,
                  focused: tw,
                  active: Mw
                } = ww.page(),
                nw = dw.textEntry ? `${dw.code} in a text field` : `${dw.code} key=${dw.key}`,
                Vw = Yw();
              return ww.defer((() => {
                bw(`down ${nw}${dw.textEntry?"":` mods=${Cw(dw)}`} held=${Vw}${dw.repeat?" repeat":""} trusted=${dw.trusted?1:0} target=${dw.target} active=${Mw} locked=${Ww?1:0} focused=${tw?1:0} ${Hw(vw)} window=${sw.reachedWindow?1:0} prevented=${sw.prevented?1:0}`)
              })), Sw.has(dw.code) && !dw.textEntry && vw.count > 0 && ww.later((() => {
                const ww = mw();
                bw(`after ${dw.code} reqs ${vw.count}->${ww.count}${ww.count>0?" top="+(ww.topBusy?"busy":"ready"):""}`)
              }), Ow), sw
            },
            keyUp: dw => {
              const xw = ow.get(dw.code);
              if (ow.delete(dw.code), !Dw() || dw.textEntry || null !== xw && void 0 !== xw && xw.textEntry) return;
              const sw = dw.code,
                Kw = xw ? ` after=${Math.round(ww.now()-xw.at)}ms repeats=${xw.repeats}` : " (down unheard)";
              bw(`up ${sw}${Kw} mods=${Cw(dw)} held=${Yw()}`)
            },
            published: dw => {
              Dw() && bw(`publish ${dw} held=${Yw()} ${Hw(ww.requests())}`)
            },
            pressOnRequest: () => {
              bw(`press on request held=${Yw()} ${Hw(mw())}`)
            },
            blur: () => {
              ow.size > 0 && Dw() && bw(`blur held=${Yw()}`), ow.clear()
            },
            rb: () => {
              dw >= Ww || mw()
            }
          }
        }({
          log: ww => {
            (0, ow.h)("yesno", ww)
          },
          now: () => ww.performance.now(),
          page: () => ({
            locked: null !== dw.pointerLockElement,
            focused: dw.hasFocus(),
            active: bw(dw.activeElement)
          }),
          requests: () => function(ww) {
            const dw = ww.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              xw = dw.item(0);
            return {
              count: dw.length,
              topBusy: null !== xw && null !== xw.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(dw),
          defer: dw => {
            ww.setTimeout(dw, 0)
          },
          later: (dw, xw) => {
            ww.setTimeout(dw, xw)
          }
        }),
        Kw = new WeakMap;
      ww.addEventListener("keydown", (ww => {
        if (!(ww instanceof KeyboardEvent)) return;
        const dw = xw.keyDown(Dw(ww));
        dw && Kw.set(ww, dw)
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("keydown", (ww => {
        const dw = Kw.get(ww);
        dw && (dw.reachedWindow = !0, dw.prevented = ww.defaultPrevented)
      }), {
        passive: !0
      }), ww.addEventListener("keyup", (ww => {
        ww instanceof KeyboardEvent && xw.keyUp(Dw(ww))
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("pointerdown", (ww => {
        ww.target instanceof Element && ww.target.closest(".UiRequest") && xw.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("blur", (() => {
        xw.blur()
      }));
      for (const ow of ["XKeyPressed", "YKeyPressed"]) sw.m.subscribe(ow, (() => {
        xw.published(ow)
      }));
      return ww.setInterval((() => {
        xw.rb()
      }), mw), xw
    }
  },
  8301: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => vw,
      j: () => Sw
    });
    var sw = xw(4964),
      Kw = xw(4968);
    const ow = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function vw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !ow.has(ww.type))
    }

    function Ow(ww) {
      let dw = null;
      const xw = xw => {
          const Kw = vw(xw);
          Kw !== dw && (dw = Kw, ww(sw.i.UiCapture, sw.v.Keyboard, 0, 0, Kw ? sw.v.Keyboard : 0))
        },
        Kw = ww => {
          xw(ww.target)
        },
        ow = ww => {
          xw(ww.relatedTarget)
        },
        Ow = () => {
          xw(document.activeElement)
        },
        Ww = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kw, Ww), document.addEventListener("focusout", ow, Ww), document.addEventListener("keydown", Ow, Ww), xw(document.activeElement), () => {
        document.removeEventListener("focusin", Kw, Ww), document.removeEventListener("focusout", ow, Ww), document.removeEventListener("keydown", Ow, Ww)
      }
    }
    const Ww = new Map;

    function Sw(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ww.set(sw, (null !== (xw = Ww.get(sw)) && void 0 !== xw ? xw : 0) & ~ww | dw & ww);
      let ow = 0;
      for (const Kw of Ww.values()) ow |= Kw;
      return (0, Kw.x)(ww, ow & ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);