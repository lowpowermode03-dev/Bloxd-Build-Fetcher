export const id = 98;
export const ids = [98];
export const modules = {
  7540: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startYesNoDebug: () => JI
    });
    var AI = eI(29),
      XI = eI(7548),
      aI = eI(1615);
    const KI = 1e3,
      SI = 400,
      fI = 200,
      GI = new Set(["KeyX", "KeyY"]);

    function uI(II) {
      const LI = [II.shift && "shift", II.ctrl && "ctrl", II.alt && "alt", II.meta && "meta", II.caps && "caps"].filter(Boolean);
      return LI.length > 0 ? LI.join("+") : "none"
    }

    function yI(II) {
      return 0 === II.count ? "reqs=0" : `reqs=${II.count} top=${II.topBusy?"busy":"ready"}`
    }

    function TI(II) {
      if (!(II instanceof Element)) return null === II ? "none" : "window";
      const LI = II.tagName.toLowerCase(),
        eI = II.classList.item(0);
      return eI ? `${LI}.${eI}` : LI
    }
    const HI = 250;

    function vI(II) {
      return {
        code: II.code,
        key: II.key,
        shift: II.shiftKey,
        ctrl: II.ctrlKey,
        alt: II.altKey,
        meta: II.metaKey,
        caps: II.getModifierState("CapsLock"),
        repeat: II.repeat,
        trusted: II.isTrusted,
        target: TI(II.target),
        textEntry: (0, XI.i)(II.target) || cI(II.target),
        password: cI(II.target)
      }
    }

    function cI(II) {
      return II instanceof HTMLInputElement && "password" === II.type
    }

    function JI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LI = II.document,
        eI = function(II) {
          let LI = 0,
            eI = 0,
            AI = Number.NEGATIVE_INFINITY,
            XI = !1;
          const aI = new Map,
            TI = eI => {
              LI < fI && (LI += 1, II.log(LI === fI ? `${eI} (last line this page)` : eI))
            },
            HI = () => {
              const LI = II.requests();
              return LI.count !== eI && (TI(`requests ${eI}->${LI.count}`), LI.count > eI && (XI = !1), 0 === LI.count && (AI = II.now()), eI = LI.count), LI
            },
            vI = () => HI().count > 0 || II.now() - AI <= KI,
            cI = () => {
              const II = [];
              let LI = 0;
              for (const [eI, AI] of aI) AI.textEntry ? LI += 1 : II.push(eI);
              return LI > 0 && II.push(`+${LI} in a text field`), II.length > 0 ? II.join(",") : "none"
            };
          return {
            keyDown: LI => {
              const eI = aI.get(LI.code);
              if (LI.repeat && eI) return eI.repeats += 1, null;
              if (aI.set(LI.code, {
                  at: II.now(),
                  repeats: LI.repeat ? 1 : 0,
                  textEntry: LI.textEntry
                }), !vI() || LI.textEntry && (LI.password || !GI.has(LI.code) || XI)) return null;
              LI.textEntry && (XI = !0);
              const AI = {
                  reachedWindow: !1,
                  prevented: !1
                },
                KI = II.requests(),
                {
                  locked: fI,
                  focused: JI,
                  active: BI
                } = II.page(),
                hI = LI.textEntry ? `${LI.code} in a text field` : `${LI.code} key=${LI.key}`,
                pI = cI();
              return II.defer((() => {
                TI(`down ${hI}${LI.textEntry?"":` mods=${uI(LI)}`} held=${pI}${LI.repeat?" repeat":""} trusted=${LI.trusted?1:0} target=${LI.target} active=${BI} locked=${fI?1:0} focused=${JI?1:0} ${yI(KI)} window=${AI.reachedWindow?1:0} prevented=${AI.prevented?1:0}`)
              })), GI.has(LI.code) && !LI.textEntry && KI.count > 0 && II.later((() => {
                const II = HI();
                TI(`after ${LI.code} reqs ${KI.count}->${II.count}${II.count>0?" top="+(II.topBusy?"busy":"ready"):""}`)
              }), SI), AI
            },
            keyUp: LI => {
              const eI = aI.get(LI.code);
              if (aI.delete(LI.code), !vI() || LI.textEntry || null !== eI && void 0 !== eI && eI.textEntry) return;
              const AI = LI.code,
                XI = eI ? ` after=${Math.round(II.now()-eI.at)}ms repeats=${eI.repeats}` : " (down unheard)";
              TI(`up ${AI}${XI} mods=${uI(LI)} held=${cI()}`)
            },
            published: LI => {
              vI() && TI(`publish ${LI} held=${cI()} ${yI(II.requests())}`)
            },
            pressOnRequest: () => {
              TI(`press on request held=${cI()} ${yI(HI())}`)
            },
            blur: () => {
              aI.size > 0 && vI() && TI(`blur held=${cI()}`), aI.clear()
            },
            gy: () => {
              LI >= fI || HI()
            }
          }
        }({
          log: II => {
            (0, aI.l)("yesno", II)
          },
          now: () => II.performance.now(),
          page: () => ({
            locked: null !== LI.pointerLockElement,
            focused: LI.hasFocus(),
            active: TI(LI.activeElement)
          }),
          requests: () => function(II) {
            const LI = II.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              eI = LI.item(0);
            return {
              count: LI.length,
              topBusy: null !== eI && null !== eI.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(LI),
          defer: LI => {
            II.setTimeout(LI, 0)
          },
          later: (LI, eI) => {
            II.setTimeout(LI, eI)
          }
        }),
        XI = new WeakMap;
      II.addEventListener("keydown", (II => {
        if (!(II instanceof KeyboardEvent)) return;
        const LI = eI.keyDown(vI(II));
        LI && XI.set(II, LI)
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("keydown", (II => {
        const LI = XI.get(II);
        LI && (LI.reachedWindow = !0, LI.prevented = II.defaultPrevented)
      }), {
        passive: !0
      }), II.addEventListener("keyup", (II => {
        II instanceof KeyboardEvent && eI.keyUp(vI(II))
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("pointerdown", (II => {
        II.target instanceof Element && II.target.closest(".UiRequest") && eI.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("blur", (() => {
        eI.blur()
      }));
      for (const aI of ["XKeyPressed", "YKeyPressed"]) AI.i.subscribe(aI, (() => {
        eI.published(aI)
      }));
      return II.setInterval((() => {
        eI.gy()
      }), HI), eI
    }
  },
  7548: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI,
      j: () => GI
    });
    var AI = eI(4100),
      XI = eI(4102);
    const aI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function KI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !aI.has(II.type))
    }

    function SI(II) {
      let LI = null;
      const eI = eI => {
          const XI = KI(eI);
          XI !== LI && (LI = XI, II(AI.g.UiCapture, AI.x.Keyboard, 0, 0, XI ? AI.x.Keyboard : 0))
        },
        XI = II => {
          eI(II.target)
        },
        aI = II => {
          eI(II.relatedTarget)
        },
        SI = () => {
          eI(document.activeElement)
        },
        fI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", XI, fI), document.addEventListener("focusout", aI, fI), document.addEventListener("keydown", SI, fI), eI(document.activeElement), () => {
        document.removeEventListener("focusin", XI, fI), document.removeEventListener("focusout", aI, fI), document.removeEventListener("keydown", SI, fI)
      }
    }
    const fI = new Map;

    function GI(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fI.set(AI, (null !== (eI = fI.get(AI)) && void 0 !== eI ? eI : 0) & ~II | LI & II);
      let aI = 0;
      for (const XI of fI.values()) aI |= XI;
      return (0, XI.n)(II, aI & II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);