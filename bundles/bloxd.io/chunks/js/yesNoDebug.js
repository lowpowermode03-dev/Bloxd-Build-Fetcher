export const id = 99;
export const ids = [99];
export const modules = {
  8166: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startYesNoDebug: () => qZ
    });
    var aZ = QZ(23),
      sZ = QZ(8169),
      GZ = QZ(2275);
    const pZ = 1e3,
      yZ = 400,
      rZ = 200,
      NZ = new Set(["KeyX", "KeyY"]);

    function gZ(ZZ) {
      const fZ = [ZZ.shift && "shift", ZZ.ctrl && "ctrl", ZZ.alt && "alt", ZZ.meta && "meta", ZZ.caps && "caps"].filter(Boolean);
      return fZ.length > 0 ? fZ.join("+") : "none"
    }

    function IZ(ZZ) {
      return 0 === ZZ.count ? "reqs=0" : `reqs=${ZZ.count} top=${ZZ.topBusy?"busy":"ready"}`
    }

    function CZ(ZZ) {
      if (!(ZZ instanceof Element)) return null === ZZ ? "none" : "window";
      const fZ = ZZ.tagName.toLowerCase(),
        QZ = ZZ.classList.item(0);
      return QZ ? `${fZ}.${QZ}` : fZ
    }
    const KZ = 250;

    function vZ(ZZ) {
      return {
        code: ZZ.code,
        key: ZZ.key,
        shift: ZZ.shiftKey,
        ctrl: ZZ.ctrlKey,
        alt: ZZ.altKey,
        meta: ZZ.metaKey,
        caps: ZZ.getModifierState("CapsLock"),
        repeat: ZZ.repeat,
        trusted: ZZ.isTrusted,
        target: CZ(ZZ.target),
        textEntry: (0, sZ.d)(ZZ.target) || uZ(ZZ.target),
        password: uZ(ZZ.target)
      }
    }

    function uZ(ZZ) {
      return ZZ instanceof HTMLInputElement && "password" === ZZ.type
    }

    function qZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const fZ = ZZ.document,
        QZ = function(ZZ) {
          let fZ = 0,
            QZ = 0,
            aZ = Number.NEGATIVE_INFINITY,
            sZ = !1;
          const GZ = new Map,
            CZ = QZ => {
              fZ < rZ && (fZ += 1, ZZ.log(fZ === rZ ? `${QZ} (last line this page)` : QZ))
            },
            KZ = () => {
              const fZ = ZZ.requests();
              return fZ.count !== QZ && (CZ(`requests ${QZ}->${fZ.count}`), fZ.count > QZ && (sZ = !1), 0 === fZ.count && (aZ = ZZ.now()), QZ = fZ.count), fZ
            },
            vZ = () => KZ().count > 0 || ZZ.now() - aZ <= pZ,
            uZ = () => {
              const ZZ = [];
              let fZ = 0;
              for (const [QZ, aZ] of GZ) aZ.textEntry ? fZ += 1 : ZZ.push(QZ);
              return fZ > 0 && ZZ.push(`+${fZ} in a text field`), ZZ.length > 0 ? ZZ.join(",") : "none"
            };
          return {
            keyDown: fZ => {
              const QZ = GZ.get(fZ.code);
              if (fZ.repeat && QZ) return QZ.repeats += 1, null;
              if (GZ.set(fZ.code, {
                  at: ZZ.now(),
                  repeats: fZ.repeat ? 1 : 0,
                  textEntry: fZ.textEntry
                }), !vZ() || fZ.textEntry && (fZ.password || !NZ.has(fZ.code) || sZ)) return null;
              fZ.textEntry && (sZ = !0);
              const aZ = {
                  reachedWindow: !1,
                  prevented: !1
                },
                pZ = ZZ.requests(),
                {
                  locked: rZ,
                  focused: qZ,
                  active: zZ
                } = ZZ.page(),
                hZ = fZ.textEntry ? `${fZ.code} in a text field` : `${fZ.code} key=${fZ.key}`,
                oZ = uZ();
              return ZZ.defer((() => {
                CZ(`down ${hZ}${fZ.textEntry?"":` mods=${gZ(fZ)}`} held=${oZ}${fZ.repeat?" repeat":""} trusted=${fZ.trusted?1:0} target=${fZ.target} active=${zZ} locked=${rZ?1:0} focused=${qZ?1:0} ${IZ(pZ)} window=${aZ.reachedWindow?1:0} prevented=${aZ.prevented?1:0}`)
              })), NZ.has(fZ.code) && !fZ.textEntry && pZ.count > 0 && ZZ.later((() => {
                const ZZ = KZ();
                CZ(`after ${fZ.code} reqs ${pZ.count}->${ZZ.count}${ZZ.count>0?" top="+(ZZ.topBusy?"busy":"ready"):""}`)
              }), yZ), aZ
            },
            keyUp: fZ => {
              const QZ = GZ.get(fZ.code);
              if (GZ.delete(fZ.code), !vZ() || fZ.textEntry || null !== QZ && void 0 !== QZ && QZ.textEntry) return;
              const aZ = fZ.code,
                sZ = QZ ? ` after=${Math.round(ZZ.now()-QZ.at)}ms repeats=${QZ.repeats}` : " (down unheard)";
              CZ(`up ${aZ}${sZ} mods=${gZ(fZ)} held=${uZ()}`)
            },
            published: fZ => {
              vZ() && CZ(`publish ${fZ} held=${uZ()} ${IZ(ZZ.requests())}`)
            },
            pressOnRequest: () => {
              CZ(`press on request held=${uZ()} ${IZ(KZ())}`)
            },
            blur: () => {
              GZ.size > 0 && vZ() && CZ(`blur held=${uZ()}`), GZ.clear()
            },
            oC: () => {
              fZ >= rZ || KZ()
            }
          }
        }({
          log: ZZ => {
            (0, GZ.i)("yesno", ZZ)
          },
          now: () => ZZ.performance.now(),
          page: () => ({
            locked: null !== fZ.pointerLockElement,
            focused: fZ.hasFocus(),
            active: CZ(fZ.activeElement)
          }),
          requests: () => function(ZZ) {
            const fZ = ZZ.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              QZ = fZ.item(0);
            return {
              count: fZ.length,
              topBusy: null !== QZ && null !== QZ.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(fZ),
          defer: fZ => {
            ZZ.setTimeout(fZ, 0)
          },
          later: (fZ, QZ) => {
            ZZ.setTimeout(fZ, QZ)
          }
        }),
        sZ = new WeakMap;
      ZZ.addEventListener("keydown", (ZZ => {
        if (!(ZZ instanceof KeyboardEvent)) return;
        const fZ = QZ.keyDown(vZ(ZZ));
        fZ && sZ.set(ZZ, fZ)
      }), {
        capture: !0,
        passive: !0
      }), ZZ.addEventListener("keydown", (ZZ => {
        const fZ = sZ.get(ZZ);
        fZ && (fZ.reachedWindow = !0, fZ.prevented = ZZ.defaultPrevented)
      }), {
        passive: !0
      }), ZZ.addEventListener("keyup", (ZZ => {
        ZZ instanceof KeyboardEvent && QZ.keyUp(vZ(ZZ))
      }), {
        capture: !0,
        passive: !0
      }), ZZ.addEventListener("pointerdown", (ZZ => {
        ZZ.target instanceof Element && ZZ.target.closest(".UiRequest") && QZ.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), ZZ.addEventListener("blur", (() => {
        QZ.blur()
      }));
      for (const GZ of ["XKeyPressed", "YKeyPressed"]) aZ.l.subscribe(GZ, (() => {
        QZ.published(GZ)
      }));
      return ZZ.setInterval((() => {
        QZ.oC()
      }), KZ), QZ
    }
  },
  8169: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      d: () => pZ,
      e: () => NZ
    });
    var aZ = QZ(4543),
      sZ = QZ(4548);
    const GZ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pZ(ZZ) {
      return ZZ instanceof HTMLElement && (!!(ZZ.isContentEditable || ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLSelectElement) || ZZ instanceof HTMLInputElement && !GZ.has(ZZ.type))
    }

    function yZ(ZZ) {
      let fZ = null;
      const QZ = QZ => {
          const sZ = pZ(QZ);
          sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
        },
        sZ = ZZ => {
          QZ(ZZ.target)
        },
        GZ = ZZ => {
          QZ(ZZ.relatedTarget)
        },
        yZ = () => {
          QZ(document.activeElement)
        },
        rZ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
        document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
      }
    }
    const rZ = new Map;

    function NZ(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
      let GZ = 0;
      for (const sZ of rZ.values()) GZ |= sZ;
      return (0, sZ.u)(ZZ, GZ & ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);