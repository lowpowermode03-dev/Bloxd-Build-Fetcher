export const id = 58;
export const ids = [58];
export const modules = {
  8317: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startMenuDebug: () => Km
    });
    var am = Qm(23),
      Xm = Qm(2695),
      Om = Qm(2338),
      nm = Qm(1361),
      gm = Qm(1351),
      Ym = Qm(8325);

    function cm(mm, xm) {
      try {
        return mm()
      } catch {
        return xm
      }
    }

    function Km() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const xm = mm.document,
        Qm = (0, Ym.d)({
          log: mm => {
            (0, Om.j)("menu", mm)
          },
          now: () => mm.performance.now(),
          page: () => ({
            locked: null !== xm.pointerLockElement,
            hidden: "hidden" === xm.visibilityState,
            focused: xm.hasFocus()
          }),
          chestOpen: () => cm((() => null !== Xm.gameBridge.latest("inventory").chest), !1),
          alive: () => cm((() => Xm.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Ym.g)(gm.d.stack()),
          inGameMenu: () => (0, nm.B)(gm.d.stack()),
          defer: mm => {
            queueMicrotask(mm)
          }
        });
      return mm.addEventListener("keydown", (mm => {
        const xm = mm.repeat ? null : (0, Ym.j)(mm);
        null !== xm && Qm.signal(xm)
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("pointerdown", (() => {
        Qm.signal(null === xm.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), mm.addEventListener("blur", (() => {
        Qm.signal("blur")
      })), xm.addEventListener("pointerlockchange", (() => {
        null === xm.pointerLockElement && Qm.signal("lockLost")
      })), xm.addEventListener("fullscreenchange", (() => {
        null === xm.fullscreenElement && Qm.signal("fullscreenExit")
      })), xm.addEventListener("visibilitychange", (() => {
        "hidden" === xm.visibilityState && Qm.signal("hidden")
      })), am.k.subscribe("appManagerUpdated|menuStack", (mm => {
        Qm.everythingMenuChanged((0, Ym.g)(mm)), Qm.inGameMenuChanged((0, nm.B)(mm))
      })), Xm.gameBridge.subscribe("chestToggled", (mm => {
        Qm.chestToggled(mm)
      })), Xm.gameBridge.subscribe("localPlayerAliveSet", (mm => {
        mm || Qm.signal("death")
      })), Qm
    }
  },
  8325: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      g: () => cm,
      j: () => Fm
    });
    var am = Qm(1557),
      Xm = Qm(1361);
    const Om = 300,
      nm = 2e3,
      gm = 500,
      Ym = 40;

    function cm(mm) {
      const xm = mm.findLast((mm => "dialog" !== mm.kind));
      return void 0 === xm ? null : (0, Xm.z)(xm)
    }

    function Km(mm) {
      const xm = (null !== mm && void 0 !== mm ? mm : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ym);
      return "" === xm ? "-" : xm
    }

    function ym(mm) {
      return mm ? "1" : "0"
    }

    function em(mm) {
      const xm = new Map;
      let Qm = 0,
        am = mm.everythingMenu(),
        Xm = mm.inGameMenu(),
        Ym = "inventory" === Xm && mm.chestOpen(),
        cm = null,
        em = !1;
      const Fm = am => {
        mm.defer((() => {
          (xm => {
            if (!em) {
              if (Qm === Om) return em = !0, void mm.log(`menu line cap reached: ${Om} lines logged this page load`);
              Qm++, mm.log(xm)
            }
          })(`${am} ${function(mm,xm){const Qm=[...mm].filter((mm=>{let[,Qm]=mm;return xm-Qm<=nm})).sort(((mm,xm)=>xm[1]-mm[1])).map((mm=>{let[Qm,am]=mm;return`
            $ {
              Qm
            }: $ {
              Math.max(0, Math.round(xm - am))
            }
            `}));return Qm.length>0?`
            recent = $ {
              Qm.join(",")
            }
            `:"via=programmatic"}(xm,mm.now())} ${(()=>{const xm=mm.page();return`locked=${ym(xm.locked)} hidden=${ym(xm.hidden)} focus=${ym(xm.focused)}`})()}`)
        }))
      };
      return {
        signal: Qm => {
          xm.set(Qm, mm.now())
        },
        everythingMenuChanged: mm => {
          const xm = am;
          am = mm, null === xm && null !== mm ? Fm(`menu open name=${Km(mm)}`) : null !== xm && null === mm && Fm(`menu close name=${Km(xm)}`)
        },
        inGameMenuChanged: xm => {
          const Qm = Xm;
          if (Xm = xm, "inventory" === xm) return void(Ym = mm.chestOpen() || null !== cm && mm.now() - cm <= gm);
          const am = "inventory" === Qm && (Ym || mm.chestOpen());
          Ym = !1, am && Fm(`chest close to=${Km(xm)} menu=${Km(mm.everythingMenu())} alive=${ym(mm.alive())}`)
        },
        chestToggled: Qm => {
          if (!Qm) return void xm.set("serverClose", mm.now());
          cm = mm.now();
          Fm(`chest open again=${ym("inventory"===Xm)}`)
        }
      }
    }

    function Fm(mm) {
      return "Escape" === mm.key ? "escape" : (0, am.f)(mm.target) ? null : "Tab" === mm.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);