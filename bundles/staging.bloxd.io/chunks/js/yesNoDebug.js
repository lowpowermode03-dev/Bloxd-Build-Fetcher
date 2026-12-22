export const id = 98;
export const ids = [98];
export const modules = {
  7632: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startYesNoDebug: () => eF
    });
    var EF = yF(22),
      VF = yF(7639),
      UF = yF(1669);
    const ZF = 1e3,
      pF = 400,
      uF = 200,
      HF = new Set(["KeyX", "KeyY"]);

    function NF(FF) {
      const LF = [FF.shift && "shift", FF.ctrl && "ctrl", FF.alt && "alt", FF.meta && "meta", FF.caps && "caps"].filter(Boolean);
      return LF.length > 0 ? LF.join("+") : "none"
    }

    function rF(FF) {
      return 0 === FF.count ? "reqs=0" : `reqs=${FF.count} top=${FF.topBusy?"busy":"ready"}`
    }

    function AF(FF) {
      if (!(FF instanceof Element)) return null === FF ? "none" : "window";
      const LF = FF.tagName.toLowerCase(),
        yF = FF.classList.item(0);
      return yF ? `${LF}.${yF}` : LF
    }
    const CF = 250;

    function JF(FF) {
      return {
        code: FF.code,
        key: FF.key,
        shift: FF.shiftKey,
        ctrl: FF.ctrlKey,
        alt: FF.altKey,
        meta: FF.metaKey,
        caps: FF.getModifierState("CapsLock"),
        repeat: FF.repeat,
        trusted: FF.isTrusted,
        target: AF(FF.target),
        textEntry: (0, VF.c)(FF.target) || GF(FF.target),
        password: GF(FF.target)
      }
    }

    function GF(FF) {
      return FF instanceof HTMLInputElement && "password" === FF.type
    }

    function eF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LF = FF.document,
        yF = function(FF) {
          let LF = 0,
            yF = 0,
            EF = Number.NEGATIVE_INFINITY,
            VF = !1;
          const UF = new Map,
            AF = yF => {
              LF < uF && (LF += 1, FF.log(LF === uF ? `${yF} (last line this page)` : yF))
            },
            CF = () => {
              const LF = FF.requests();
              return LF.count !== yF && (AF(`requests ${yF}->${LF.count}`), LF.count > yF && (VF = !1), 0 === LF.count && (EF = FF.now()), yF = LF.count), LF
            },
            JF = () => CF().count > 0 || FF.now() - EF <= ZF,
            GF = () => {
              const FF = [];
              let LF = 0;
              for (const [yF, EF] of UF) EF.textEntry ? LF += 1 : FF.push(yF);
              return LF > 0 && FF.push(`+${LF} in a text field`), FF.length > 0 ? FF.join(",") : "none"
            };
          return {
            keyDown: LF => {
              const yF = UF.get(LF.code);
              if (LF.repeat && yF) return yF.repeats += 1, null;
              if (UF.set(LF.code, {
                  at: FF.now(),
                  repeats: LF.repeat ? 1 : 0,
                  textEntry: LF.textEntry
                }), !JF() || LF.textEntry && (LF.password || !HF.has(LF.code) || VF)) return null;
              LF.textEntry && (VF = !0);
              const EF = {
                  reachedWindow: !1,
                  prevented: !1
                },
                ZF = FF.requests(),
                {
                  locked: uF,
                  focused: eF,
                  active: bF
                } = FF.page(),
                vF = LF.textEntry ? `${LF.code} in a text field` : `${LF.code} key=${LF.key}`,
                QF = GF();
              return FF.defer((() => {
                AF(`down ${vF}${LF.textEntry?"":` mods=${NF(LF)}`} held=${QF}${LF.repeat?" repeat":""} trusted=${LF.trusted?1:0} target=${LF.target} active=${bF} locked=${uF?1:0} focused=${eF?1:0} ${rF(ZF)} window=${EF.reachedWindow?1:0} prevented=${EF.prevented?1:0}`)
              })), HF.has(LF.code) && !LF.textEntry && ZF.count > 0 && FF.later((() => {
                const FF = CF();
                AF(`after ${LF.code} reqs ${ZF.count}->${FF.count}${FF.count>0?" top="+(FF.topBusy?"busy":"ready"):""}`)
              }), pF), EF
            },
            keyUp: LF => {
              const yF = UF.get(LF.code);
              if (UF.delete(LF.code), !JF() || LF.textEntry || null !== yF && void 0 !== yF && yF.textEntry) return;
              const EF = LF.code,
                VF = yF ? ` after=${Math.round(FF.now()-yF.at)}ms repeats=${yF.repeats}` : " (down unheard)";
              AF(`up ${EF}${VF} mods=${NF(LF)} held=${GF()}`)
            },
            published: LF => {
              JF() && AF(`publish ${LF} held=${GF()} ${rF(FF.requests())}`)
            },
            pressOnRequest: () => {
              AF(`press on request held=${GF()} ${rF(CF())}`)
            },
            blur: () => {
              UF.size > 0 && JF() && AF(`blur held=${GF()}`), UF.clear()
            },
            Kr: () => {
              LF >= uF || CF()
            }
          }
        }({
          log: FF => {
            (0, UF.i)("yesno", FF)
          },
          now: () => FF.performance.now(),
          page: () => ({
            locked: null !== LF.pointerLockElement,
            focused: LF.hasFocus(),
            active: AF(LF.activeElement)
          }),
          requests: () => function(FF) {
            const LF = FF.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              yF = LF.item(0);
            return {
              count: LF.length,
              topBusy: null !== yF && null !== yF.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(LF),
          defer: LF => {
            FF.setTimeout(LF, 0)
          },
          later: (LF, yF) => {
            FF.setTimeout(LF, yF)
          }
        }),
        VF = new WeakMap;
      FF.addEventListener("keydown", (FF => {
        if (!(FF instanceof KeyboardEvent)) return;
        const LF = yF.keyDown(JF(FF));
        LF && VF.set(FF, LF)
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("keydown", (FF => {
        const LF = VF.get(FF);
        LF && (LF.reachedWindow = !0, LF.prevented = FF.defaultPrevented)
      }), {
        passive: !0
      }), FF.addEventListener("keyup", (FF => {
        FF instanceof KeyboardEvent && yF.keyUp(JF(FF))
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("pointerdown", (FF => {
        FF.target instanceof Element && FF.target.closest(".UiRequest") && yF.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("blur", (() => {
        yF.blur()
      }));
      for (const UF of ["XKeyPressed", "YKeyPressed"]) EF.j.subscribe(UF, (() => {
        yF.published(UF)
      }));
      return FF.setInterval((() => {
        yF.Kr()
      }), CF), yF
    }
  },
  7639: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => ZF,
      e: () => HF
    });
    var EF = yF(4195),
      VF = yF(4200);
    const UF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function ZF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !UF.has(FF.type))
    }

    function pF(FF) {
      let LF = null;
      const yF = yF => {
          const VF = ZF(yF);
          VF !== LF && (LF = VF, FF(EF.g.UiCapture, EF.s.Keyboard, 0, 0, VF ? EF.s.Keyboard : 0))
        },
        VF = FF => {
          yF(FF.target)
        },
        UF = FF => {
          yF(FF.relatedTarget)
        },
        pF = () => {
          yF(document.activeElement)
        },
        uF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", VF, uF), document.addEventListener("focusout", UF, uF), document.addEventListener("keydown", pF, uF), yF(document.activeElement), () => {
        document.removeEventListener("focusin", VF, uF), document.removeEventListener("focusout", UF, uF), document.removeEventListener("keydown", pF, uF)
      }
    }
    const uF = new Map;

    function HF(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      uF.set(EF, (null !== (yF = uF.get(EF)) && void 0 !== yF ? yF : 0) & ~FF | LF & FF);
      let UF = 0;
      for (const VF of uF.values()) UF |= VF;
      return (0, VF.z)(FF, UF & FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);