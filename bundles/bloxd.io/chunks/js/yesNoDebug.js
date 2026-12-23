export const id = 98;
export const ids = [98];
export const modules = {
  7732: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startYesNoDebug: () => eV
    });
    var kV = FV(27),
      iV = FV(7735),
      lV = FV(1754);
    const fV = 1e3,
      KV = 400,
      yV = 200,
      IV = new Set(["KeyX", "KeyY"]);

    function dV(VV) {
      const GV = [VV.shift && "shift", VV.ctrl && "ctrl", VV.alt && "alt", VV.meta && "meta", VV.caps && "caps"].filter(Boolean);
      return GV.length > 0 ? GV.join("+") : "none"
    }

    function XV(VV) {
      return 0 === VV.count ? "reqs=0" : `reqs=${VV.count} top=${VV.topBusy?"busy":"ready"}`
    }

    function MV(VV) {
      if (!(VV instanceof Element)) return null === VV ? "none" : "window";
      const GV = VV.tagName.toLowerCase(),
        FV = VV.classList.item(0);
      return FV ? `${GV}.${FV}` : GV
    }
    const LV = 250;

    function jV(VV) {
      return {
        code: VV.code,
        key: VV.key,
        shift: VV.shiftKey,
        ctrl: VV.ctrlKey,
        alt: VV.altKey,
        meta: VV.metaKey,
        caps: VV.getModifierState("CapsLock"),
        repeat: VV.repeat,
        trusted: VV.isTrusted,
        target: MV(VV.target),
        textEntry: (0, iV.i)(VV.target) || RV(VV.target),
        password: RV(VV.target)
      }
    }

    function RV(VV) {
      return VV instanceof HTMLInputElement && "password" === VV.type
    }

    function eV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const GV = VV.document,
        FV = function(VV) {
          let GV = 0,
            FV = 0,
            kV = Number.NEGATIVE_INFINITY,
            iV = !1;
          const lV = new Map,
            MV = FV => {
              GV < yV && (GV += 1, VV.log(GV === yV ? `${FV} (last line this page)` : FV))
            },
            LV = () => {
              const GV = VV.requests();
              return GV.count !== FV && (MV(`requests ${FV}->${GV.count}`), GV.count > FV && (iV = !1), 0 === GV.count && (kV = VV.now()), FV = GV.count), GV
            },
            jV = () => LV().count > 0 || VV.now() - kV <= fV,
            RV = () => {
              const VV = [];
              let GV = 0;
              for (const [FV, kV] of lV) kV.textEntry ? GV += 1 : VV.push(FV);
              return GV > 0 && VV.push(`+${GV} in a text field`), VV.length > 0 ? VV.join(",") : "none"
            };
          return {
            keyDown: GV => {
              const FV = lV.get(GV.code);
              if (GV.repeat && FV) return FV.repeats += 1, null;
              if (lV.set(GV.code, {
                  at: VV.now(),
                  repeats: GV.repeat ? 1 : 0,
                  textEntry: GV.textEntry
                }), !jV() || GV.textEntry && (GV.password || !IV.has(GV.code) || iV)) return null;
              GV.textEntry && (iV = !0);
              const kV = {
                  reachedWindow: !1,
                  prevented: !1
                },
                fV = VV.requests(),
                {
                  locked: yV,
                  focused: eV,
                  active: gV
                } = VV.page(),
                YV = GV.textEntry ? `${GV.code} in a text field` : `${GV.code} key=${GV.key}`,
                wV = RV();
              return VV.defer((() => {
                MV(`down ${YV}${GV.textEntry?"":` mods=${dV(GV)}`} held=${wV}${GV.repeat?" repeat":""} trusted=${GV.trusted?1:0} target=${GV.target} active=${gV} locked=${yV?1:0} focused=${eV?1:0} ${XV(fV)} window=${kV.reachedWindow?1:0} prevented=${kV.prevented?1:0}`)
              })), IV.has(GV.code) && !GV.textEntry && fV.count > 0 && VV.later((() => {
                const VV = LV();
                MV(`after ${GV.code} reqs ${fV.count}->${VV.count}${VV.count>0?" top="+(VV.topBusy?"busy":"ready"):""}`)
              }), KV), kV
            },
            keyUp: GV => {
              const FV = lV.get(GV.code);
              if (lV.delete(GV.code), !jV() || GV.textEntry || null !== FV && void 0 !== FV && FV.textEntry) return;
              const kV = GV.code,
                iV = FV ? ` after=${Math.round(VV.now()-FV.at)}ms repeats=${FV.repeats}` : " (down unheard)";
              MV(`up ${kV}${iV} mods=${dV(GV)} held=${RV()}`)
            },
            published: GV => {
              jV() && MV(`publish ${GV} held=${RV()} ${XV(VV.requests())}`)
            },
            pressOnRequest: () => {
              MV(`press on request held=${RV()} ${XV(LV())}`)
            },
            blur: () => {
              lV.size > 0 && jV() && MV(`blur held=${RV()}`), lV.clear()
            },
            PX: () => {
              GV >= yV || LV()
            }
          }
        }({
          log: VV => {
            (0, lV.l)("yesno", VV)
          },
          now: () => VV.performance.now(),
          page: () => ({
            locked: null !== GV.pointerLockElement,
            focused: GV.hasFocus(),
            active: MV(GV.activeElement)
          }),
          requests: () => function(VV) {
            const GV = VV.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              FV = GV.item(0);
            return {
              count: GV.length,
              topBusy: null !== FV && null !== FV.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(GV),
          defer: GV => {
            VV.setTimeout(GV, 0)
          },
          later: (GV, FV) => {
            VV.setTimeout(GV, FV)
          }
        }),
        iV = new WeakMap;
      VV.addEventListener("keydown", (VV => {
        if (!(VV instanceof KeyboardEvent)) return;
        const GV = FV.keyDown(jV(VV));
        GV && iV.set(VV, GV)
      }), {
        capture: !0,
        passive: !0
      }), VV.addEventListener("keydown", (VV => {
        const GV = iV.get(VV);
        GV && (GV.reachedWindow = !0, GV.prevented = VV.defaultPrevented)
      }), {
        passive: !0
      }), VV.addEventListener("keyup", (VV => {
        VV instanceof KeyboardEvent && FV.keyUp(jV(VV))
      }), {
        capture: !0,
        passive: !0
      }), VV.addEventListener("pointerdown", (VV => {
        VV.target instanceof Element && VV.target.closest(".UiRequest") && FV.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), VV.addEventListener("blur", (() => {
        FV.blur()
      }));
      for (const lV of ["XKeyPressed", "YKeyPressed"]) kV.i.subscribe(lV, (() => {
        FV.published(lV)
      }));
      return VV.setInterval((() => {
        FV.PX()
      }), LV), FV
    }
  },
  7735: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV,
      l: () => IV
    });
    var kV = FV(4268),
      iV = FV(4277);
    const lV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function fV(VV) {
      return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !lV.has(VV.type))
    }

    function KV(VV) {
      let GV = null;
      const FV = FV => {
          const iV = fV(FV);
          iV !== GV && (GV = iV, VV(kV.f.UiCapture, kV.w.Keyboard, 0, 0, iV ? kV.w.Keyboard : 0))
        },
        iV = VV => {
          FV(VV.target)
        },
        lV = VV => {
          FV(VV.relatedTarget)
        },
        KV = () => {
          FV(document.activeElement)
        },
        yV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", iV, yV), document.addEventListener("focusout", lV, yV), document.addEventListener("keydown", KV, yV), FV(document.activeElement), () => {
        document.removeEventListener("focusin", iV, yV), document.removeEventListener("focusout", lV, yV), document.removeEventListener("keydown", KV, yV)
      }
    }
    const yV = new Map;

    function IV(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      yV.set(kV, (null !== (FV = yV.get(kV)) && void 0 !== FV ? FV : 0) & ~VV | GV & VV);
      let lV = 0;
      for (const iV of yV.values()) lV |= iV;
      return (0, iV.B)(VV, lV & VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);