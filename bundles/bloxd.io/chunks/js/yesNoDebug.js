export const id = 100;
export const ids = [100];
export const modules = {
  8176: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startYesNoDebug: () => fh
    });
    var xh = Bh(23),
      Vh = Bh(8185),
      kh = Bh(2275);
    const Oh = 1e3,
      vh = 400,
      Zh = 200,
      Rh = new Set(["KeyX", "KeyY"]);

    function nh(hh) {
      const bh = [hh.shift && "shift", hh.ctrl && "ctrl", hh.alt && "alt", hh.meta && "meta", hh.caps && "caps"].filter(Boolean);
      return bh.length > 0 ? bh.join("+") : "none"
    }

    function oh(hh) {
      return 0 === hh.count ? "reqs=0" : `reqs=${hh.count} top=${hh.topBusy?"busy":"ready"}`
    }

    function Wh(hh) {
      if (!(hh instanceof Element)) return null === hh ? "none" : "window";
      const bh = hh.tagName.toLowerCase(),
        Bh = hh.classList.item(0);
      return Bh ? `${bh}.${Bh}` : bh
    }
    const Th = 250;

    function Hh(hh) {
      return {
        code: hh.code,
        key: hh.key,
        shift: hh.shiftKey,
        ctrl: hh.ctrlKey,
        alt: hh.altKey,
        meta: hh.metaKey,
        caps: hh.getModifierState("CapsLock"),
        repeat: hh.repeat,
        trusted: hh.isTrusted,
        target: Wh(hh.target),
        textEntry: (0, Vh.c)(hh.target) || th(hh.target),
        password: th(hh.target)
      }
    }

    function th(hh) {
      return hh instanceof HTMLInputElement && "password" === hh.type
    }

    function fh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const bh = hh.document,
        Bh = function(hh) {
          let bh = 0,
            Bh = 0,
            xh = Number.NEGATIVE_INFINITY,
            Vh = !1;
          const kh = new Map,
            Wh = Bh => {
              bh < Zh && (bh += 1, hh.log(bh === Zh ? `${Bh} (last line this page)` : Bh))
            },
            Th = () => {
              const bh = hh.requests();
              return bh.count !== Bh && (Wh(`requests ${Bh}->${bh.count}`), bh.count > Bh && (Vh = !1), 0 === bh.count && (xh = hh.now()), Bh = bh.count), bh
            },
            Hh = () => Th().count > 0 || hh.now() - xh <= Oh,
            th = () => {
              const hh = [];
              let bh = 0;
              for (const [Bh, xh] of kh) xh.textEntry ? bh += 1 : hh.push(Bh);
              return bh > 0 && hh.push(`+${bh} in a text field`), hh.length > 0 ? hh.join(",") : "none"
            };
          return {
            keyDown: bh => {
              const Bh = kh.get(bh.code);
              if (bh.repeat && Bh) return Bh.repeats += 1, null;
              if (kh.set(bh.code, {
                  at: hh.now(),
                  repeats: bh.repeat ? 1 : 0,
                  textEntry: bh.textEntry
                }), !Hh() || bh.textEntry && (bh.password || !Rh.has(bh.code) || Vh)) return null;
              bh.textEntry && (Vh = !0);
              const xh = {
                  reachedWindow: !1,
                  prevented: !1
                },
                Oh = hh.requests(),
                {
                  locked: Zh,
                  focused: fh,
                  active: Xh
                } = hh.page(),
                Kh = bh.textEntry ? `${bh.code} in a text field` : `${bh.code} key=${bh.key}`,
                mh = th();
              return hh.defer((() => {
                Wh(`down ${Kh}${bh.textEntry?"":` mods=${nh(bh)}`} held=${mh}${bh.repeat?" repeat":""} trusted=${bh.trusted?1:0} target=${bh.target} active=${Xh} locked=${Zh?1:0} focused=${fh?1:0} ${oh(Oh)} window=${xh.reachedWindow?1:0} prevented=${xh.prevented?1:0}`)
              })), Rh.has(bh.code) && !bh.textEntry && Oh.count > 0 && hh.later((() => {
                const hh = Th();
                Wh(`after ${bh.code} reqs ${Oh.count}->${hh.count}${hh.count>0?" top="+(hh.topBusy?"busy":"ready"):""}`)
              }), vh), xh
            },
            keyUp: bh => {
              const Bh = kh.get(bh.code);
              if (kh.delete(bh.code), !Hh() || bh.textEntry || null !== Bh && void 0 !== Bh && Bh.textEntry) return;
              const xh = bh.code,
                Vh = Bh ? ` after=${Math.round(hh.now()-Bh.at)}ms repeats=${Bh.repeats}` : " (down unheard)";
              Wh(`up ${xh}${Vh} mods=${nh(bh)} held=${th()}`)
            },
            published: bh => {
              Hh() && Wh(`publish ${bh} held=${th()} ${oh(hh.requests())}`)
            },
            pressOnRequest: () => {
              Wh(`press on request held=${th()} ${oh(Th())}`)
            },
            blur: () => {
              kh.size > 0 && Hh() && Wh(`blur held=${th()}`), kh.clear()
            },
            pW: () => {
              bh >= Zh || Th()
            }
          }
        }({
          log: hh => {
            (0, kh.h)("yesno", hh)
          },
          now: () => hh.performance.now(),
          page: () => ({
            locked: null !== bh.pointerLockElement,
            focused: bh.hasFocus(),
            active: Wh(bh.activeElement)
          }),
          requests: () => function(hh) {
            const bh = hh.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Bh = bh.item(0);
            return {
              count: bh.length,
              topBusy: null !== Bh && null !== Bh.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(bh),
          defer: bh => {
            hh.setTimeout(bh, 0)
          },
          later: (bh, Bh) => {
            hh.setTimeout(bh, Bh)
          }
        }),
        Vh = new WeakMap;
      hh.addEventListener("keydown", (hh => {
        if (!(hh instanceof KeyboardEvent)) return;
        const bh = Bh.keyDown(Hh(hh));
        bh && Vh.set(hh, bh)
      }), {
        capture: !0,
        passive: !0
      }), hh.addEventListener("keydown", (hh => {
        const bh = Vh.get(hh);
        bh && (bh.reachedWindow = !0, bh.prevented = hh.defaultPrevented)
      }), {
        passive: !0
      }), hh.addEventListener("keyup", (hh => {
        hh instanceof KeyboardEvent && Bh.keyUp(Hh(hh))
      }), {
        capture: !0,
        passive: !0
      }), hh.addEventListener("pointerdown", (hh => {
        hh.target instanceof Element && hh.target.closest(".UiRequest") && Bh.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), hh.addEventListener("blur", (() => {
        Bh.blur()
      }));
      for (const kh of ["XKeyPressed", "YKeyPressed"]) xh.i.subscribe(kh, (() => {
        Bh.published(kh)
      }));
      return hh.setInterval((() => {
        Bh.pW()
      }), Th), Bh
    }
  },
  8185: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => Rh
    });
    var xh = Bh(4835),
      Vh = Bh(4843);
    const kh = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Oh(hh) {
      return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
    }

    function vh(hh) {
      let bh = null;
      const Bh = Bh => {
          const Vh = Oh(Bh);
          Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
        },
        Vh = hh => {
          Bh(hh.target)
        },
        kh = hh => {
          Bh(hh.relatedTarget)
        },
        vh = () => {
          Bh(document.activeElement)
        },
        Zh = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
        document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
      }
    }
    const Zh = new Map;

    function Rh(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
      let kh = 0;
      for (const Vh of Zh.values()) kh |= Vh;
      return (0, Vh.E)(hh, kh & hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);