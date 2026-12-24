export const id = 57;
export const ids = [57];
export const modules = {
  7899: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startMenuDebug: () => vi
    });
    var ei = Ui(31),
      Ri = Ui(2616),
      Wi = Ui(1653),
      mi = Ui(1347),
      li = Ui(1329),
      Gi = Ui(7901);

    function Ii(ii, ui) {
      try {
        return ii()
      } catch {
        return ui
      }
    }

    function vi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ui = ii.document,
        Ui = (0, Gi.e)({
          log: ii => {
            (0, Wi.m)("menu", ii)
          },
          now: () => ii.performance.now(),
          page: () => ({
            locked: null !== ui.pointerLockElement,
            hidden: "hidden" === ui.visibilityState,
            focused: ui.hasFocus()
          }),
          chestOpen: () => Ii((() => null !== Ri.gameBridge.latest("inventory").chest), !1),
          alive: () => Ii((() => Ri.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Gi.i)(li.h.stack()),
          inGameMenu: () => (0, mi.w)(li.h.stack()),
          defer: ii => {
            queueMicrotask(ii)
          }
        });
      return ii.addEventListener("keydown", (ii => {
        const ui = ii.repeat ? null : (0, Gi.k)(ii);
        null !== ui && Ui.signal(ui)
      }), {
        capture: !0,
        passive: !0
      }), ii.addEventListener("pointerdown", (() => {
        Ui.signal(null === ui.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ii.addEventListener("blur", (() => {
        Ui.signal("blur")
      })), ui.addEventListener("pointerlockchange", (() => {
        null === ui.pointerLockElement && Ui.signal("lockLost")
      })), ui.addEventListener("fullscreenchange", (() => {
        null === ui.fullscreenElement && Ui.signal("fullscreenExit")
      })), ui.addEventListener("visibilitychange", (() => {
        "hidden" === ui.visibilityState && Ui.signal("hidden")
      })), ei.h.subscribe("appManagerUpdated|menuStack", (ii => {
        Ui.everythingMenuChanged((0, Gi.i)(ii)), Ui.inGameMenuChanged((0, mi.w)(ii))
      })), Ri.gameBridge.subscribe("chestToggled", (ii => {
        Ui.chestToggled(ii)
      })), Ri.gameBridge.subscribe("localPlayerAliveSet", (ii => {
        ii || Ui.signal("death")
      })), Ui
    }
  },
  7901: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      i: () => Ii,
      k: () => Di
    });
    var ei = Ui(7205),
      Ri = Ui(1347);
    const Wi = 300,
      mi = 2e3,
      li = 500,
      Gi = 40;

    function Ii(ii) {
      const ui = ii.findLast((ii => "dialog" !== ii.kind));
      return void 0 === ui ? null : (0, Ri.v)(ui)
    }

    function vi(ii) {
      const ui = (null !== ii && void 0 !== ii ? ii : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Gi);
      return "" === ui ? "-" : ui
    }

    function Si(ii) {
      return ii ? "1" : "0"
    }

    function Pi(ii) {
      const ui = new Map;
      let Ui = 0,
        ei = ii.everythingMenu(),
        Ri = ii.inGameMenu(),
        Gi = "inventory" === Ri && ii.chestOpen(),
        Ii = null,
        Pi = !1;
      const Di = ei => {
        ii.defer((() => {
          (ui => {
            if (!Pi) {
              if (Ui === Wi) return Pi = !0, void ii.log(`menu line cap reached: ${Wi} lines logged this page load`);
              Ui++, ii.log(ui)
            }
          })(`${ei} ${function(ii,ui){const Ui=[...ii].filter((ii=>{let[,Ui]=ii;return ui-Ui<=mi})).sort(((ii,ui)=>ui[1]-ii[1])).map((ii=>{let[Ui,ei]=ii;return`
            $ {
              Ui
            }: $ {
              Math.max(0, Math.round(ui - ei))
            }
            `}));return Ui.length>0?`
            recent = $ {
              Ui.join(",")
            }
            `:"via=programmatic"}(ui,ii.now())} ${(()=>{const ui=ii.page();return`locked=${Si(ui.locked)} hidden=${Si(ui.hidden)} focus=${Si(ui.focused)}`})()}`)
        }))
      };
      return {
        signal: Ui => {
          ui.set(Ui, ii.now())
        },
        everythingMenuChanged: ii => {
          const ui = ei;
          ei = ii, null === ui && null !== ii ? Di(`menu open name=${vi(ii)}`) : null !== ui && null === ii && Di(`menu close name=${vi(ui)}`)
        },
        inGameMenuChanged: ui => {
          const Ui = Ri;
          if (Ri = ui, "inventory" === ui) return void(Gi = ii.chestOpen() || null !== Ii && ii.now() - Ii <= li);
          const ei = "inventory" === Ui && (Gi || ii.chestOpen());
          Gi = !1, ei && Di(`chest close to=${vi(ui)} menu=${vi(ii.everythingMenu())} alive=${Si(ii.alive())}`)
        },
        chestToggled: Ui => {
          if (!Ui) return void ui.set("serverClose", ii.now());
          Ii = ii.now();
          Di(`chest open again=${Si("inventory"===Ri)}`)
        }
      }
    }

    function Di(ii) {
      return "Escape" === ii.key ? "escape" : (0, ei.f)(ii.target) ? null : "Tab" === ii.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);