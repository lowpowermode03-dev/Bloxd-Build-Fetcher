export const id = 98;
export const ids = [98];
export const modules = {
  7701: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startYesNoDebug: () => AE
    });
    var uE = XE(33),
      OE = XE(7710),
      pE = XE(1726);
    const lE = 1e3,
      UE = 400,
      DE = 200,
      qE = new Set(["KeyX", "KeyY"]);

    function CE(EE) {
      const mE = [EE.shift && "shift", EE.ctrl && "ctrl", EE.alt && "alt", EE.meta && "meta", EE.caps && "caps"].filter(Boolean);
      return mE.length > 0 ? mE.join("+") : "none"
    }

    function IE(EE) {
      return 0 === EE.count ? "reqs=0" : `reqs=${EE.count} top=${EE.topBusy?"busy":"ready"}`
    }

    function cE(EE) {
      if (!(EE instanceof Element)) return null === EE ? "none" : "window";
      const mE = EE.tagName.toLowerCase(),
        XE = EE.classList.item(0);
      return XE ? `${mE}.${XE}` : mE
    }
    const LE = 250;

    function ME(EE) {
      return {
        code: EE.code,
        key: EE.key,
        shift: EE.shiftKey,
        ctrl: EE.ctrlKey,
        alt: EE.altKey,
        meta: EE.metaKey,
        caps: EE.getModifierState("CapsLock"),
        repeat: EE.repeat,
        trusted: EE.isTrusted,
        target: cE(EE.target),
        textEntry: (0, OE.f)(EE.target) || eE(EE.target),
        password: eE(EE.target)
      }
    }

    function eE(EE) {
      return EE instanceof HTMLInputElement && "password" === EE.type
    }

    function AE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mE = EE.document,
        XE = function(EE) {
          let mE = 0,
            XE = 0,
            uE = Number.NEGATIVE_INFINITY,
            OE = !1;
          const pE = new Map,
            cE = XE => {
              mE < DE && (mE += 1, EE.log(mE === DE ? `${XE} (last line this page)` : XE))
            },
            LE = () => {
              const mE = EE.requests();
              return mE.count !== XE && (cE(`requests ${XE}->${mE.count}`), mE.count > XE && (OE = !1), 0 === mE.count && (uE = EE.now()), XE = mE.count), mE
            },
            ME = () => LE().count > 0 || EE.now() - uE <= lE,
            eE = () => {
              const EE = [];
              let mE = 0;
              for (const [XE, uE] of pE) uE.textEntry ? mE += 1 : EE.push(XE);
              return mE > 0 && EE.push(`+${mE} in a text field`), EE.length > 0 ? EE.join(",") : "none"
            };
          return {
            keyDown: mE => {
              const XE = pE.get(mE.code);
              if (mE.repeat && XE) return XE.repeats += 1, null;
              if (pE.set(mE.code, {
                  at: EE.now(),
                  repeats: mE.repeat ? 1 : 0,
                  textEntry: mE.textEntry
                }), !ME() || mE.textEntry && (mE.password || !qE.has(mE.code) || OE)) return null;
              mE.textEntry && (OE = !0);
              const uE = {
                  reachedWindow: !1,
                  prevented: !1
                },
                lE = EE.requests(),
                {
                  locked: DE,
                  focused: AE,
                  active: PE
                } = EE.page(),
                oE = mE.textEntry ? `${mE.code} in a text field` : `${mE.code} key=${mE.key}`,
                JE = eE();
              return EE.defer((() => {
                cE(`down ${oE}${mE.textEntry?"":` mods=${CE(mE)}`} held=${JE}${mE.repeat?" repeat":""} trusted=${mE.trusted?1:0} target=${mE.target} active=${PE} locked=${DE?1:0} focused=${AE?1:0} ${IE(lE)} window=${uE.reachedWindow?1:0} prevented=${uE.prevented?1:0}`)
              })), qE.has(mE.code) && !mE.textEntry && lE.count > 0 && EE.later((() => {
                const EE = LE();
                cE(`after ${mE.code} reqs ${lE.count}->${EE.count}${EE.count>0?" top="+(EE.topBusy?"busy":"ready"):""}`)
              }), UE), uE
            },
            keyUp: mE => {
              const XE = pE.get(mE.code);
              if (pE.delete(mE.code), !ME() || mE.textEntry || null !== XE && void 0 !== XE && XE.textEntry) return;
              const uE = mE.code,
                OE = XE ? ` after=${Math.round(EE.now()-XE.at)}ms repeats=${XE.repeats}` : " (down unheard)";
              cE(`up ${uE}${OE} mods=${CE(mE)} held=${eE()}`)
            },
            published: mE => {
              ME() && cE(`publish ${mE} held=${eE()} ${IE(EE.requests())}`)
            },
            pressOnRequest: () => {
              cE(`press on request held=${eE()} ${IE(LE())}`)
            },
            blur: () => {
              pE.size > 0 && ME() && cE(`blur held=${eE()}`), pE.clear()
            },
            KI: () => {
              mE >= DE || LE()
            }
          }
        }({
          log: EE => {
            (0, pE.f)("yesno", EE)
          },
          now: () => EE.performance.now(),
          page: () => ({
            locked: null !== mE.pointerLockElement,
            focused: mE.hasFocus(),
            active: cE(mE.activeElement)
          }),
          requests: () => function(EE) {
            const mE = EE.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              XE = mE.item(0);
            return {
              count: mE.length,
              topBusy: null !== XE && null !== XE.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(mE),
          defer: mE => {
            EE.setTimeout(mE, 0)
          },
          later: (mE, XE) => {
            EE.setTimeout(mE, XE)
          }
        }),
        OE = new WeakMap;
      EE.addEventListener("keydown", (EE => {
        if (!(EE instanceof KeyboardEvent)) return;
        const mE = XE.keyDown(ME(EE));
        mE && OE.set(EE, mE)
      }), {
        capture: !0,
        passive: !0
      }), EE.addEventListener("keydown", (EE => {
        const mE = OE.get(EE);
        mE && (mE.reachedWindow = !0, mE.prevented = EE.defaultPrevented)
      }), {
        passive: !0
      }), EE.addEventListener("keyup", (EE => {
        EE instanceof KeyboardEvent && XE.keyUp(ME(EE))
      }), {
        capture: !0,
        passive: !0
      }), EE.addEventListener("pointerdown", (EE => {
        EE.target instanceof Element && EE.target.closest(".UiRequest") && XE.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), EE.addEventListener("blur", (() => {
        XE.blur()
      }));
      for (const pE of ["XKeyPressed", "YKeyPressed"]) uE.n.subscribe(pE, (() => {
        XE.published(pE)
      }));
      return EE.setInterval((() => {
        XE.KI()
      }), LE), XE
    }
  },
  7710: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => lE,
      j: () => qE
    });
    var uE = XE(4218),
      OE = XE(4221);
    const pE = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function lE(EE) {
      return EE instanceof HTMLElement && (!!(EE.isContentEditable || EE instanceof HTMLTextAreaElement || EE instanceof HTMLSelectElement) || EE instanceof HTMLInputElement && !pE.has(EE.type))
    }

    function UE(EE) {
      let mE = null;
      const XE = XE => {
          const OE = lE(XE);
          OE !== mE && (mE = OE, EE(uE.i.UiCapture, uE.A.Keyboard, 0, 0, OE ? uE.A.Keyboard : 0))
        },
        OE = EE => {
          XE(EE.target)
        },
        pE = EE => {
          XE(EE.relatedTarget)
        },
        UE = () => {
          XE(document.activeElement)
        },
        DE = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", OE, DE), document.addEventListener("focusout", pE, DE), document.addEventListener("keydown", UE, DE), XE(document.activeElement), () => {
        document.removeEventListener("focusin", OE, DE), document.removeEventListener("focusout", pE, DE), document.removeEventListener("keydown", UE, DE)
      }
    }
    const DE = new Map;

    function qE(EE, mE) {
      var XE;
      let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      DE.set(uE, (null !== (XE = DE.get(uE)) && void 0 !== XE ? XE : 0) & ~EE | mE & EE);
      let pE = 0;
      for (const OE of DE.values()) pE |= OE;
      return (0, OE.r)(EE, pE & EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);