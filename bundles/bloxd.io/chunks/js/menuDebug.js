export const id = 56;
export const ids = [56];
export const modules = {
  7534: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startMenuDebug: () => uI
    });
    var AI = eI(29),
      XI = eI(2532),
      aI = eI(1615),
      KI = eI(1326),
      SI = eI(1315),
      fI = eI(7537);

    function GI(II, LI) {
      try {
        return II()
      } catch {
        return LI
      }
    }

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LI = II.document,
        eI = (0, fI.d)({
          log: II => {
            (0, aI.l)("menu", II)
          },
          now: () => II.performance.now(),
          page: () => ({
            locked: null !== LI.pointerLockElement,
            hidden: "hidden" === LI.visibilityState,
            focused: LI.hasFocus()
          }),
          chestOpen: () => GI((() => null !== XI.gameBridge.latest("inventory").chest), !1),
          alive: () => GI((() => XI.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, fI.f)(SI.h.stack()),
          inGameMenu: () => (0, KI.t)(SI.h.stack()),
          defer: II => {
            queueMicrotask(II)
          }
        });
      return II.addEventListener("keydown", (II => {
        const LI = II.repeat ? null : (0, fI.g)(II);
        null !== LI && eI.signal(LI)
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("pointerdown", (() => {
        eI.signal(null === LI.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("blur", (() => {
        eI.signal("blur")
      })), LI.addEventListener("pointerlockchange", (() => {
        null === LI.pointerLockElement && eI.signal("lockLost")
      })), LI.addEventListener("fullscreenchange", (() => {
        null === LI.fullscreenElement && eI.signal("fullscreenExit")
      })), LI.addEventListener("visibilitychange", (() => {
        "hidden" === LI.visibilityState && eI.signal("hidden")
      })), AI.i.subscribe("appManagerUpdated|menuStack", (II => {
        eI.everythingMenuChanged((0, fI.f)(II)), eI.inGameMenuChanged((0, KI.t)(II))
      })), XI.gameBridge.subscribe("chestToggled", (II => {
        eI.chestToggled(II)
      })), XI.gameBridge.subscribe("localPlayerAliveSet", (II => {
        II || eI.signal("death")
      })), eI
    }
  },
  7537: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      f: () => GI,
      g: () => HI
    });
    var AI = eI(2299),
      XI = eI(1326);
    const aI = 300,
      KI = 2e3,
      SI = 500,
      fI = 40;

    function GI(II) {
      const LI = II.findLast((II => "dialog" !== II.kind));
      return void 0 === LI ? null : (0, XI.r)(LI)
    }

    function uI(II) {
      const LI = (null !== II && void 0 !== II ? II : "").trim().replace(/[\s=,:]+/g, ".").slice(0, fI);
      return "" === LI ? "-" : LI
    }

    function yI(II) {
      return II ? "1" : "0"
    }

    function TI(II) {
      const LI = new Map;
      let eI = 0,
        AI = II.everythingMenu(),
        XI = II.inGameMenu(),
        fI = "inventory" === XI && II.chestOpen(),
        GI = null,
        TI = !1;
      const HI = AI => {
        II.defer((() => {
          (LI => {
            if (!TI) {
              if (eI === aI) return TI = !0, void II.log(`menu line cap reached: ${aI} lines logged this page load`);
              eI++, II.log(LI)
            }
          })(`${AI} ${function(II,LI){const eI=[...II].filter((II=>{let[,eI]=II;return LI-eI<=KI})).sort(((II,LI)=>LI[1]-II[1])).map((II=>{let[eI,AI]=II;return`
            $ {
              eI
            }: $ {
              Math.max(0, Math.round(LI - AI))
            }
            `}));return eI.length>0?`
            recent = $ {
              eI.join(",")
            }
            `:"via=programmatic"}(LI,II.now())} ${(()=>{const LI=II.page();return`locked=${yI(LI.locked)} hidden=${yI(LI.hidden)} focus=${yI(LI.focused)}`})()}`)
        }))
      };
      return {
        signal: eI => {
          LI.set(eI, II.now())
        },
        everythingMenuChanged: II => {
          const LI = AI;
          AI = II, null === LI && null !== II ? HI(`menu open name=${uI(II)}`) : null !== LI && null === II && HI(`menu close name=${uI(LI)}`)
        },
        inGameMenuChanged: LI => {
          const eI = XI;
          if (XI = LI, "inventory" === LI) return void(fI = II.chestOpen() || null !== GI && II.now() - GI <= SI);
          const AI = "inventory" === eI && (fI || II.chestOpen());
          fI = !1, AI && HI(`chest close to=${uI(LI)} menu=${uI(II.everythingMenu())} alive=${yI(II.alive())}`)
        },
        chestToggled: eI => {
          if (!eI) return void LI.set("serverClose", II.now());
          GI = II.now();
          HI(`chest open again=${yI("inventory"===XI)}`)
        }
      }
    }

    function HI(II) {
      return "Escape" === II.key ? "escape" : (0, AI.i)(II.target) ? null : "Tab" === II.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);