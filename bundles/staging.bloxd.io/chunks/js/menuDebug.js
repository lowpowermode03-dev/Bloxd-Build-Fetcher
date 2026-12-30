export const id = 58;
export const ids = [58];
export const modules = {
  8326: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startMenuDebug: () => Fm
    });
    var dm = Um(17),
      xm = Um(2704),
      Am = Um(2342),
      Dm = Um(1336),
      Bm = Um(1321),
      Pm = Um(8334);

    function Lm(mm, Hm) {
      try {
        return mm()
      } catch {
        return Hm
      }
    }

    function Fm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Hm = mm.document,
        Um = (0, Pm.b)({
          log: mm => {
            (0, Am.j)("menu", mm)
          },
          now: () => mm.performance.now(),
          page: () => ({
            locked: null !== Hm.pointerLockElement,
            hidden: "hidden" === Hm.visibilityState,
            focused: Hm.hasFocus()
          }),
          chestOpen: () => Lm((() => null !== xm.gameBridge.latest("inventory").chest), !1),
          alive: () => Lm((() => xm.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Pm.c)(Bm.d.stack()),
          inGameMenu: () => (0, Dm.D)(Bm.d.stack()),
          defer: mm => {
            queueMicrotask(mm)
          }
        });
      return mm.addEventListener("keydown", (mm => {
        const Hm = mm.repeat ? null : (0, Pm.e)(mm);
        null !== Hm && Um.signal(Hm)
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("pointerdown", (() => {
        Um.signal(null === Hm.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("blur", (() => {
        Um.signal("blur")
      })), Hm.addEventListener("pointerlockchange", (() => {
        null === Hm.pointerLockElement && Um.signal("lockLost")
      })), Hm.addEventListener("fullscreenchange", (() => {
        null === Hm.fullscreenElement && Um.signal("fullscreenExit")
      })), Hm.addEventListener("visibilitychange", (() => {
        "hidden" === Hm.visibilityState && Um.signal("hidden")
      })), dm.l.subscribe("appManagerUpdated|menuStack", (mm => {
        Um.everythingMenuChanged((0, Pm.c)(mm)), Um.inGameMenuChanged((0, Dm.D)(mm))
      })), xm.gameBridge.subscribe("chestToggled", (mm => {
        Um.chestToggled(mm)
      })), xm.gameBridge.subscribe("localPlayerAliveSet", (mm => {
        mm || Um.signal("death")
      })), Um
    }
  },
  8334: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm,
      c: () => Lm,
      e: () => am
    });
    var dm = Um(7555),
      xm = Um(1336);
    const Am = 300,
      Dm = 2e3,
      Bm = 500,
      Pm = 40;

    function Lm(mm) {
      const Hm = mm.findLast((mm => "dialog" !== mm.kind));
      return void 0 === Hm ? null : (0, xm.A)(Hm)
    }

    function Fm(mm) {
      const Hm = (null !== mm && void 0 !== mm ? mm : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Pm);
      return "" === Hm ? "-" : Hm
    }

    function hm(mm) {
      return mm ? "1" : "0"
    }

    function bm(mm) {
      const Hm = new Map;
      let Um = 0,
        dm = mm.everythingMenu(),
        xm = mm.inGameMenu(),
        Pm = "inventory" === xm && mm.chestOpen(),
        Lm = null,
        bm = !1;
      const am = dm => {
        mm.defer((() => {
          (Hm => {
            if (!bm) {
              if (Um === Am) return bm = !0, void mm.log(`menu line cap reached: ${Am} lines logged this page load`);
              Um++, mm.log(Hm)
            }
          })(`${dm} ${function(mm,Hm){const Um=[...mm].filter((mm=>{let[,Um]=mm;return Hm-Um<=Dm})).sort(((mm,Hm)=>Hm[1]-mm[1])).map((mm=>{let[Um,dm]=mm;return`
            $ {
              Um
            }: $ {
              Math.max(0, Math.round(Hm - dm))
            }
            `}));return Um.length>0?`
            recent = $ {
              Um.join(",")
            }
            `:"via=programmatic"}(Hm,mm.now())} ${(()=>{const Hm=mm.page();return`locked=${hm(Hm.locked)} hidden=${hm(Hm.hidden)} focus=${hm(Hm.focused)}`})()}`)
        }))
      };
      return {
        signal: Um => {
          Hm.set(Um, mm.now())
        },
        everythingMenuChanged: mm => {
          const Hm = dm;
          dm = mm, null === Hm && null !== mm ? am(`menu open name=${Fm(mm)}`) : null !== Hm && null === mm && am(`menu close name=${Fm(Hm)}`)
        },
        inGameMenuChanged: Hm => {
          const Um = xm;
          if (xm = Hm, "inventory" === Hm) return void(Pm = mm.chestOpen() || null !== Lm && mm.now() - Lm <= Bm);
          const dm = "inventory" === Um && (Pm || mm.chestOpen());
          Pm = !1, dm && am(`chest close to=${Fm(Hm)} menu=${Fm(mm.everythingMenu())} alive=${hm(mm.alive())}`)
        },
        chestToggled: Um => {
          if (!Um) return void Hm.set("serverClose", mm.now());
          Lm = mm.now();
          am(`chest open again=${hm("inventory"===xm)}`)
        }
      }
    }

    function am(mm) {
      return "Escape" === mm.key ? "escape" : (0, dm.f)(mm.target) ? null : "Tab" === mm.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);