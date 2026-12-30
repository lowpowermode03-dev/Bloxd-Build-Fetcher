export const id = 58;
export const ids = [58];
export const modules = {
  8286: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startMenuDebug: () => Cw
    });
    var sw = xw(17),
      Kw = xw(2826),
      ow = xw(2482),
      vw = xw(1428),
      Ow = xw(1417),
      Ww = xw(8292);

    function Sw(ww, dw) {
      try {
        return ww()
      } catch {
        return dw
      }
    }

    function Cw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const dw = ww.document,
        xw = (0, Ww.d)({
          log: ww => {
            (0, ow.h)("menu", ww)
          },
          now: () => ww.performance.now(),
          page: () => ({
            locked: null !== dw.pointerLockElement,
            hidden: "hidden" === dw.visibilityState,
            focused: dw.hasFocus()
          }),
          chestOpen: () => Sw((() => null !== Kw.gameBridge.latest("inventory").chest), !1),
          alive: () => Sw((() => Kw.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Ww.h)(Ow.f.stack()),
          inGameMenu: () => (0, vw.C)(Ow.f.stack()),
          defer: ww => {
            queueMicrotask(ww)
          }
        });
      return ww.addEventListener("keydown", (ww => {
        const dw = ww.repeat ? null : (0, Ww.l)(ww);
        null !== dw && xw.signal(dw)
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("pointerdown", (() => {
        xw.signal(null === dw.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("blur", (() => {
        xw.signal("blur")
      })), dw.addEventListener("pointerlockchange", (() => {
        null === dw.pointerLockElement && xw.signal("lockLost")
      })), dw.addEventListener("fullscreenchange", (() => {
        null === dw.fullscreenElement && xw.signal("fullscreenExit")
      })), dw.addEventListener("visibilitychange", (() => {
        "hidden" === dw.visibilityState && xw.signal("hidden")
      })), sw.m.subscribe("appManagerUpdated|menuStack", (ww => {
        xw.everythingMenuChanged((0, Ww.h)(ww)), xw.inGameMenuChanged((0, vw.C)(ww))
      })), Kw.gameBridge.subscribe("chestToggled", (ww => {
        xw.chestToggled(ww)
      })), Kw.gameBridge.subscribe("localPlayerAliveSet", (ww => {
        ww || xw.signal("death")
      })), xw
    }
  },
  8292: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      h: () => Sw,
      l: () => mw
    });
    var sw = xw(7539),
      Kw = xw(1428);
    const ow = 300,
      vw = 2e3,
      Ow = 500,
      Ww = 40;

    function Sw(ww) {
      const dw = ww.findLast((ww => "dialog" !== ww.kind));
      return void 0 === dw ? null : (0, Kw.z)(dw)
    }

    function Cw(ww) {
      const dw = (null !== ww && void 0 !== ww ? ww : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ww);
      return "" === dw ? "-" : dw
    }

    function Hw(ww) {
      return ww ? "1" : "0"
    }

    function bw(ww) {
      const dw = new Map;
      let xw = 0,
        sw = ww.everythingMenu(),
        Kw = ww.inGameMenu(),
        Ww = "inventory" === Kw && ww.chestOpen(),
        Sw = null,
        bw = !1;
      const mw = sw => {
        ww.defer((() => {
          (dw => {
            if (!bw) {
              if (xw === ow) return bw = !0, void ww.log(`menu line cap reached: ${ow} lines logged this page load`);
              xw++, ww.log(dw)
            }
          })(`${sw} ${function(ww,dw){const xw=[...ww].filter((ww=>{let[,xw]=ww;return dw-xw<=vw})).sort(((ww,dw)=>dw[1]-ww[1])).map((ww=>{let[xw,sw]=ww;return`
            $ {
              xw
            }: $ {
              Math.max(0, Math.round(dw - sw))
            }
            `}));return xw.length>0?`
            recent = $ {
              xw.join(",")
            }
            `:"via=programmatic"}(dw,ww.now())} ${(()=>{const dw=ww.page();return`locked=${Hw(dw.locked)} hidden=${Hw(dw.hidden)} focus=${Hw(dw.focused)}`})()}`)
        }))
      };
      return {
        signal: xw => {
          dw.set(xw, ww.now())
        },
        everythingMenuChanged: ww => {
          const dw = sw;
          sw = ww, null === dw && null !== ww ? mw(`menu open name=${Cw(ww)}`) : null !== dw && null === ww && mw(`menu close name=${Cw(dw)}`)
        },
        inGameMenuChanged: dw => {
          const xw = Kw;
          if (Kw = dw, "inventory" === dw) return void(Ww = ww.chestOpen() || null !== Sw && ww.now() - Sw <= Ow);
          const sw = "inventory" === xw && (Ww || ww.chestOpen());
          Ww = !1, sw && mw(`chest close to=${Cw(dw)} menu=${Cw(ww.everythingMenu())} alive=${Hw(ww.alive())}`)
        },
        chestToggled: xw => {
          if (!xw) return void dw.set("serverClose", ww.now());
          Sw = ww.now();
          mw(`chest open again=${Hw("inventory"===Kw)}`)
        }
      }
    }

    function mw(ww) {
      return "Escape" === ww.key ? "escape" : (0, sw.d)(ww.target) ? null : "Tab" === ww.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);