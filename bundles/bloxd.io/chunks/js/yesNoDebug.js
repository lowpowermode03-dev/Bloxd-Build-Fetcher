export const id = 100;
export const ids = [100];
export const modules = {
  8475: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startYesNoDebug: () => CU
    });
    var EU = aU(31),
      cU = aU(8477),
      XU = aU(2387);
    const dU = 1e3,
      HU = 400,
      sU = 200,
      hU = new Set(["KeyX", "KeyY"]);

    function DU(UU) {
      const pU = [UU.shift && "shift", UU.ctrl && "ctrl", UU.alt && "alt", UU.meta && "meta", UU.caps && "caps"].filter(Boolean);
      return pU.length > 0 ? pU.join("+") : "none"
    }

    function vU(UU) {
      return 0 === UU.count ? "reqs=0" : `reqs=${UU.count} top=${UU.topBusy?"busy":"ready"}`
    }

    function AU(UU) {
      if (!(UU instanceof Element)) return null === UU ? "none" : "window";
      const pU = UU.tagName.toLowerCase(),
        aU = UU.classList.item(0);
      return aU ? `${pU}.${aU}` : pU
    }

    function nU(UU) {
      const pU = UU.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
        aU = pU.item(0);
      return {
        count: pU.length,
        topBusy: null !== aU && null !== aU.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
      }
    }

    function MU(UU) {
      let pU = 0,
        aU = 0,
        EU = Number.NEGATIVE_INFINITY,
        cU = !1;
      const XU = new Map,
        AU = aU => {
          pU < sU && (pU += 1, UU.log(pU === sU ? `${aU} (last line this page)` : aU))
        },
        nU = () => {
          const pU = UU.requests();
          return pU.count !== aU && (AU(`requests ${aU}->${pU.count}`), pU.count > aU && (cU = !1), 0 === pU.count && (EU = UU.now()), aU = pU.count), pU
        },
        MU = () => nU().count > 0 || UU.now() - EU <= dU,
        KU = () => {
          const UU = [];
          let pU = 0;
          for (const [aU, EU] of XU) EU.textEntry ? pU += 1 : UU.push(aU);
          return pU > 0 && UU.push(`+${pU} in a text field`), UU.length > 0 ? UU.join(",") : "none"
        };
      return {
        keyDown: pU => {
          const aU = XU.get(pU.code);
          if (pU.repeat && aU) return aU.repeats += 1, null;
          if (XU.set(pU.code, {
              at: UU.now(),
              repeats: pU.repeat ? 1 : 0,
              textEntry: pU.textEntry
            }), !MU() || pU.textEntry && (pU.password || !hU.has(pU.code) || cU)) return null;
          pU.textEntry && (cU = !0);
          const EU = {
              reachedWindow: !1,
              prevented: !1
            },
            dU = UU.requests(),
            {
              locked: sU,
              focused: VU,
              active: bU
            } = UU.page(),
            CU = pU.textEntry ? `${pU.code} in a text field` : `${pU.code} key=${pU.key}`,
            rU = KU();
          return UU.defer((() => {
            AU(`down ${CU}${pU.textEntry?"":` mods=${DU(pU)}`} held=${rU}${pU.repeat?" repeat":""} trusted=${pU.trusted?1:0} target=${pU.target} active=${bU} locked=${sU?1:0} focused=${VU?1:0} ${vU(dU)} window=${EU.reachedWindow?1:0} prevented=${EU.prevented?1:0}`)
          })), hU.has(pU.code) && !pU.textEntry && dU.count > 0 && UU.later((() => {
            const UU = nU();
            AU(`after ${pU.code} reqs ${dU.count}->${UU.count}${UU.count>0?" top="+(UU.topBusy?"busy":"ready"):""}`)
          }), HU), EU
        },
        keyUp: pU => {
          const aU = XU.get(pU.code);
          if (XU.delete(pU.code), !MU() || pU.textEntry || null !== aU && void 0 !== aU && aU.textEntry) return;
          const EU = pU.code,
            cU = aU ? ` after=${Math.round(UU.now()-aU.at)}ms repeats=${aU.repeats}` : " (down unheard)";
          AU(`up ${EU}${cU} mods=${DU(pU)} held=${KU()}`)
        },
        published: pU => {
          MU() && AU(`publish ${pU} held=${KU()} ${vU(UU.requests())}`)
        },
        pressOnRequest: () => {
          AU(`press on request held=${KU()} ${vU(nU())}`)
        },
        blur: () => {
          XU.size > 0 && MU() && AU(`blur held=${KU()}`), XU.clear()
        },
        rA: () => {
          pU >= sU || nU()
        }
      }
    }
    const KU = 250;

    function VU(UU) {
      return {
        code: UU.code,
        key: UU.key,
        shift: UU.shiftKey,
        ctrl: UU.ctrlKey,
        alt: UU.altKey,
        meta: UU.metaKey,
        caps: UU.getModifierState("CapsLock"),
        repeat: UU.repeat,
        trusted: UU.isTrusted,
        target: AU(UU.target),
        textEntry: (0, cU.e)(UU.target) || bU(UU.target),
        password: bU(UU.target)
      }
    }

    function bU(UU) {
      return UU instanceof HTMLInputElement && "password" === UU.type
    }

    function CU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const pU = UU.document,
        aU = MU({
          log: UU => {
            (0, XU.h)("yesno", UU)
          },
          now: () => UU.performance.now(),
          page: () => ({
            locked: null !== pU.pointerLockElement,
            focused: pU.hasFocus(),
            active: AU(pU.activeElement)
          }),
          requests: () => nU(pU),
          defer: pU => {
            UU.setTimeout(pU, 0)
          },
          later: (pU, aU) => {
            UU.setTimeout(pU, aU)
          }
        }),
        cU = new WeakMap;
      UU.addEventListener("keydown", (UU => {
        if (!(UU instanceof KeyboardEvent)) return;
        const pU = aU.keyDown(VU(UU));
        pU && cU.set(UU, pU)
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("keydown", (UU => {
        const pU = cU.get(UU);
        pU && (pU.reachedWindow = !0, pU.prevented = UU.defaultPrevented)
      }), {
        passive: !0
      }), UU.addEventListener("keyup", (UU => {
        UU instanceof KeyboardEvent && aU.keyUp(VU(UU))
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("pointerdown", (UU => {
        UU.target instanceof Element && UU.target.closest(".UiRequest") && aU.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("blur", (() => {
        aU.blur()
      }));
      for (const XU of ["XKeyPressed", "YKeyPressed"]) EU.n.subscribe(XU, (() => {
        aU.published(XU)
      }));
      return UU.setInterval((() => {
        aU.rA()
      }), KU), aU
    }
  },
  8477: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => dU,
      i: () => hU
    });
    var EU = aU(5061),
      cU = aU(5065);
    const XU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function dU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !XU.has(UU.type))
    }

    function HU(UU) {
      let pU = null;
      const aU = aU => {
          const cU = dU(aU);
          cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
        },
        cU = UU => {
          aU(UU.target)
        },
        XU = UU => {
          aU(UU.relatedTarget)
        },
        HU = () => {
          aU(document.activeElement)
        },
        sU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", cU, sU), document.addEventListener("focusout", XU, sU), document.addEventListener("keydown", HU, sU), aU(document.activeElement), () => {
        document.removeEventListener("focusin", cU, sU), document.removeEventListener("focusout", XU, sU), document.removeEventListener("keydown", HU, sU)
      }
    }
    const sU = new Map;

    function hU(UU, pU) {
      var aU;
      let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
      let XU = 0;
      for (const cU of sU.values()) XU |= cU;
      return (0, cU.B)(UU, XU & UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);