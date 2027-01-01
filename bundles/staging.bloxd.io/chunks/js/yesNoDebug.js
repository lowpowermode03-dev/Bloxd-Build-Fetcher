export const id = 100;
export const ids = [100];
export const modules = {
  8503: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startYesNoDebug: () => fC
    });
    var IC = zC(37),
      wC = zC(8506),
      cC = zC(2370);
    const gC = 1e3,
      yC = 400,
      kC = 200,
      GC = new Set(["KeyX", "KeyY"]);

    function vC(CC) {
      const FC = [CC.shift && "shift", CC.ctrl && "ctrl", CC.alt && "alt", CC.meta && "meta", CC.caps && "caps"].filter(Boolean);
      return FC.length > 0 ? FC.join("+") : "none"
    }

    function pC(CC) {
      return 0 === CC.count ? "reqs=0" : `reqs=${CC.count} top=${CC.topBusy?"busy":"ready"}`
    }

    function nC(CC) {
      if (!(CC instanceof Element)) return null === CC ? "none" : "window";
      const FC = CC.tagName.toLowerCase(),
        zC = CC.classList.item(0);
      return zC ? `${FC}.${zC}` : FC
    }

    function MC(CC) {
      const FC = CC.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
        zC = FC.item(0);
      return {
        count: FC.length,
        topBusy: null !== zC && null !== zC.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
      }
    }

    function NC(CC) {
      let FC = 0,
        zC = 0,
        IC = Number.NEGATIVE_INFINITY,
        wC = !1;
      const cC = new Map,
        nC = zC => {
          FC < kC && (FC += 1, CC.log(FC === kC ? `${zC} (last line this page)` : zC))
        },
        MC = () => {
          const FC = CC.requests();
          return FC.count !== zC && (nC(`requests ${zC}->${FC.count}`), FC.count > zC && (wC = !1), 0 === FC.count && (IC = CC.now()), zC = FC.count), FC
        },
        NC = () => MC().count > 0 || CC.now() - IC <= gC,
        iC = () => {
          const CC = [];
          let FC = 0;
          for (const [zC, IC] of cC) IC.textEntry ? FC += 1 : CC.push(zC);
          return FC > 0 && CC.push(`+${FC} in a text field`), CC.length > 0 ? CC.join(",") : "none"
        };
      return {
        keyDown: FC => {
          const zC = cC.get(FC.code);
          if (FC.repeat && zC) return zC.repeats += 1, null;
          if (cC.set(FC.code, {
              at: CC.now(),
              repeats: FC.repeat ? 1 : 0,
              textEntry: FC.textEntry
            }), !NC() || FC.textEntry && (FC.password || !GC.has(FC.code) || wC)) return null;
          FC.textEntry && (wC = !0);
          const IC = {
              reachedWindow: !1,
              prevented: !1
            },
            gC = CC.requests(),
            {
              locked: kC,
              focused: tC,
              active: JC
            } = CC.page(),
            fC = FC.textEntry ? `${FC.code} in a text field` : `${FC.code} key=${FC.key}`,
            UC = iC();
          return CC.defer((() => {
            nC(`down ${fC}${FC.textEntry?"":` mods=${vC(FC)}`} held=${UC}${FC.repeat?" repeat":""} trusted=${FC.trusted?1:0} target=${FC.target} active=${JC} locked=${kC?1:0} focused=${tC?1:0} ${pC(gC)} window=${IC.reachedWindow?1:0} prevented=${IC.prevented?1:0}`)
          })), GC.has(FC.code) && !FC.textEntry && gC.count > 0 && CC.later((() => {
            const CC = MC();
            nC(`after ${FC.code} reqs ${gC.count}->${CC.count}${CC.count>0?" top="+(CC.topBusy?"busy":"ready"):""}`)
          }), yC), IC
        },
        keyUp: FC => {
          const zC = cC.get(FC.code);
          if (cC.delete(FC.code), !NC() || FC.textEntry || null !== zC && void 0 !== zC && zC.textEntry) return;
          const IC = FC.code,
            wC = zC ? ` after=${Math.round(CC.now()-zC.at)}ms repeats=${zC.repeats}` : " (down unheard)";
          nC(`up ${IC}${wC} mods=${vC(FC)} held=${iC()}`)
        },
        published: FC => {
          NC() && nC(`publish ${FC} held=${iC()} ${pC(CC.requests())}`)
        },
        pressOnRequest: () => {
          nC(`press on request held=${iC()} ${pC(MC())}`)
        },
        blur: () => {
          cC.size > 0 && NC() && nC(`blur held=${iC()}`), cC.clear()
        },
        tn: () => {
          FC >= kC || MC()
        }
      }
    }
    const iC = 250;

    function tC(CC) {
      return {
        code: CC.code,
        key: CC.key,
        shift: CC.shiftKey,
        ctrl: CC.ctrlKey,
        alt: CC.altKey,
        meta: CC.metaKey,
        caps: CC.getModifierState("CapsLock"),
        repeat: CC.repeat,
        trusted: CC.isTrusted,
        target: nC(CC.target),
        textEntry: (0, wC.e)(CC.target) || JC(CC.target),
        password: JC(CC.target)
      }
    }

    function JC(CC) {
      return CC instanceof HTMLInputElement && "password" === CC.type
    }

    function fC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const FC = CC.document,
        zC = NC({
          log: CC => {
            (0, cC.l)("yesno", CC)
          },
          now: () => CC.performance.now(),
          page: () => ({
            locked: null !== FC.pointerLockElement,
            focused: FC.hasFocus(),
            active: nC(FC.activeElement)
          }),
          requests: () => MC(FC),
          defer: FC => {
            CC.setTimeout(FC, 0)
          },
          later: (FC, zC) => {
            CC.setTimeout(FC, zC)
          }
        }),
        wC = new WeakMap;
      CC.addEventListener("keydown", (CC => {
        if (!(CC instanceof KeyboardEvent)) return;
        const FC = zC.keyDown(tC(CC));
        FC && wC.set(CC, FC)
      }), {
        capture: !0,
        passive: !0
      }), CC.addEventListener("keydown", (CC => {
        const FC = wC.get(CC);
        FC && (FC.reachedWindow = !0, FC.prevented = CC.defaultPrevented)
      }), {
        passive: !0
      }), CC.addEventListener("keyup", (CC => {
        CC instanceof KeyboardEvent && zC.keyUp(tC(CC))
      }), {
        capture: !0,
        passive: !0
      }), CC.addEventListener("pointerdown", (CC => {
        CC.target instanceof Element && CC.target.closest(".UiRequest") && zC.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), CC.addEventListener("blur", (() => {
        zC.blur()
      }));
      for (const cC of ["XKeyPressed", "YKeyPressed"]) IC.k.subscribe(cC, (() => {
        zC.published(cC)
      }));
      return CC.setInterval((() => {
        zC.tn()
      }), iC), zC
    }
  },
  8506: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      e: () => gC,
      g: () => GC
    });
    var IC = zC(5071),
      wC = zC(5074);
    const cC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !cC.has(CC.type))
    }

    function yC(CC) {
      let FC = null;
      const zC = zC => {
          const wC = gC(zC);
          wC !== FC && (FC = wC, CC(IC.m.UiCapture, IC.z.Keyboard, 0, 0, wC ? IC.z.Keyboard : 0))
        },
        wC = CC => {
          zC(CC.target)
        },
        cC = CC => {
          zC(CC.relatedTarget)
        },
        yC = () => {
          zC(document.activeElement)
        },
        kC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", wC, kC), document.addEventListener("focusout", cC, kC), document.addEventListener("keydown", yC, kC), zC(document.activeElement), () => {
        document.removeEventListener("focusin", wC, kC), document.removeEventListener("focusout", cC, kC), document.removeEventListener("keydown", yC, kC)
      }
    }
    const kC = new Map;

    function GC(CC, FC) {
      var zC;
      let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kC.set(IC, (null !== (zC = kC.get(IC)) && void 0 !== zC ? zC : 0) & ~CC | FC & CC);
      let cC = 0;
      for (const wC of kC.values()) cC |= wC;
      return (0, wC.x)(CC, cC & CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);