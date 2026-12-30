export const id = 100;
export const ids = [100];
export const modules = {
  8348: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startYesNoDebug: () => jD
    });
    var cD = aD(28),
      mD = aD(8351),
      kD = aD(2381);
    const TD = 1e3,
      vD = 400,
      nD = 200,
      sD = new Set(["KeyX", "KeyY"]);

    function ID(DD) {
      const ED = [DD.shift && "shift", DD.ctrl && "ctrl", DD.alt && "alt", DD.meta && "meta", DD.caps && "caps"].filter(Boolean);
      return ED.length > 0 ? ED.join("+") : "none"
    }

    function uD(DD) {
      return 0 === DD.count ? "reqs=0" : `reqs=${DD.count} top=${DD.topBusy?"busy":"ready"}`
    }

    function yD(DD) {
      if (!(DD instanceof Element)) return null === DD ? "none" : "window";
      const ED = DD.tagName.toLowerCase(),
        aD = DD.classList.item(0);
      return aD ? `${ED}.${aD}` : ED
    }
    const SD = 250;

    function CD(DD) {
      return {
        code: DD.code,
        key: DD.key,
        shift: DD.shiftKey,
        ctrl: DD.ctrlKey,
        alt: DD.altKey,
        meta: DD.metaKey,
        caps: DD.getModifierState("CapsLock"),
        repeat: DD.repeat,
        trusted: DD.isTrusted,
        target: yD(DD.target),
        textEntry: (0, mD.h)(DD.target) || FD(DD.target),
        password: FD(DD.target)
      }
    }

    function FD(DD) {
      return DD instanceof HTMLInputElement && "password" === DD.type
    }

    function jD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ED = DD.document,
        aD = function(DD) {
          let ED = 0,
            aD = 0,
            cD = Number.NEGATIVE_INFINITY,
            mD = !1;
          const kD = new Map,
            yD = aD => {
              ED < nD && (ED += 1, DD.log(ED === nD ? `${aD} (last line this page)` : aD))
            },
            SD = () => {
              const ED = DD.requests();
              return ED.count !== aD && (yD(`requests ${aD}->${ED.count}`), ED.count > aD && (mD = !1), 0 === ED.count && (cD = DD.now()), aD = ED.count), ED
            },
            CD = () => SD().count > 0 || DD.now() - cD <= TD,
            FD = () => {
              const DD = [];
              let ED = 0;
              for (const [aD, cD] of kD) cD.textEntry ? ED += 1 : DD.push(aD);
              return ED > 0 && DD.push(`+${ED} in a text field`), DD.length > 0 ? DD.join(",") : "none"
            };
          return {
            keyDown: ED => {
              const aD = kD.get(ED.code);
              if (ED.repeat && aD) return aD.repeats += 1, null;
              if (kD.set(ED.code, {
                  at: DD.now(),
                  repeats: ED.repeat ? 1 : 0,
                  textEntry: ED.textEntry
                }), !CD() || ED.textEntry && (ED.password || !sD.has(ED.code) || mD)) return null;
              ED.textEntry && (mD = !0);
              const cD = {
                  reachedWindow: !1,
                  prevented: !1
                },
                TD = DD.requests(),
                {
                  locked: nD,
                  focused: jD,
                  active: VD
                } = DD.page(),
                eD = ED.textEntry ? `${ED.code} in a text field` : `${ED.code} key=${ED.key}`,
                bD = FD();
              return DD.defer((() => {
                yD(`down ${eD}${ED.textEntry?"":` mods=${ID(ED)}`} held=${bD}${ED.repeat?" repeat":""} trusted=${ED.trusted?1:0} target=${ED.target} active=${VD} locked=${nD?1:0} focused=${jD?1:0} ${uD(TD)} window=${cD.reachedWindow?1:0} prevented=${cD.prevented?1:0}`)
              })), sD.has(ED.code) && !ED.textEntry && TD.count > 0 && DD.later((() => {
                const DD = SD();
                yD(`after ${ED.code} reqs ${TD.count}->${DD.count}${DD.count>0?" top="+(DD.topBusy?"busy":"ready"):""}`)
              }), vD), cD
            },
            keyUp: ED => {
              const aD = kD.get(ED.code);
              if (kD.delete(ED.code), !CD() || ED.textEntry || null !== aD && void 0 !== aD && aD.textEntry) return;
              const cD = ED.code,
                mD = aD ? ` after=${Math.round(DD.now()-aD.at)}ms repeats=${aD.repeats}` : " (down unheard)";
              yD(`up ${cD}${mD} mods=${ID(ED)} held=${FD()}`)
            },
            published: ED => {
              CD() && yD(`publish ${ED} held=${FD()} ${uD(DD.requests())}`)
            },
            pressOnRequest: () => {
              yD(`press on request held=${FD()} ${uD(SD())}`)
            },
            blur: () => {
              kD.size > 0 && CD() && yD(`blur held=${FD()}`), kD.clear()
            },
            My: () => {
              ED >= nD || SD()
            }
          }
        }({
          log: DD => {
            (0, kD.k)("yesno", DD)
          },
          now: () => DD.performance.now(),
          page: () => ({
            locked: null !== ED.pointerLockElement,
            focused: ED.hasFocus(),
            active: yD(ED.activeElement)
          }),
          requests: () => function(DD) {
            const ED = DD.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              aD = ED.item(0);
            return {
              count: ED.length,
              topBusy: null !== aD && null !== aD.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(ED),
          defer: ED => {
            DD.setTimeout(ED, 0)
          },
          later: (ED, aD) => {
            DD.setTimeout(ED, aD)
          }
        }),
        mD = new WeakMap;
      DD.addEventListener("keydown", (DD => {
        if (!(DD instanceof KeyboardEvent)) return;
        const ED = aD.keyDown(CD(DD));
        ED && mD.set(DD, ED)
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("keydown", (DD => {
        const ED = mD.get(DD);
        ED && (ED.reachedWindow = !0, ED.prevented = DD.defaultPrevented)
      }), {
        passive: !0
      }), DD.addEventListener("keyup", (DD => {
        DD instanceof KeyboardEvent && aD.keyUp(CD(DD))
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("pointerdown", (DD => {
        DD.target instanceof Element && DD.target.closest(".UiRequest") && aD.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("blur", (() => {
        aD.blur()
      }));
      for (const kD of ["XKeyPressed", "YKeyPressed"]) cD.l.subscribe(kD, (() => {
        aD.published(kD)
      }));
      return DD.setInterval((() => {
        aD.My()
      }), SD), aD
    }
  },
  8351: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      h: () => TD,
      l: () => sD
    });
    var cD = aD(4936),
      mD = aD(4945);
    const kD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function TD(DD) {
      return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !kD.has(DD.type))
    }

    function vD(DD) {
      let ED = null;
      const aD = aD => {
          const mD = TD(aD);
          mD !== ED && (ED = mD, DD(cD.g.UiCapture, cD.x.Keyboard, 0, 0, mD ? cD.x.Keyboard : 0))
        },
        mD = DD => {
          aD(DD.target)
        },
        kD = DD => {
          aD(DD.relatedTarget)
        },
        vD = () => {
          aD(document.activeElement)
        },
        nD = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", mD, nD), document.addEventListener("focusout", kD, nD), document.addEventListener("keydown", vD, nD), aD(document.activeElement), () => {
        document.removeEventListener("focusin", mD, nD), document.removeEventListener("focusout", kD, nD), document.removeEventListener("keydown", vD, nD)
      }
    }
    const nD = new Map;

    function sD(DD, ED) {
      var aD;
      let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      nD.set(cD, (null !== (aD = nD.get(cD)) && void 0 !== aD ? aD : 0) & ~DD | ED & DD);
      let kD = 0;
      for (const mD of nD.values()) kD |= mD;
      return (0, mD.A)(DD, kD & DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);