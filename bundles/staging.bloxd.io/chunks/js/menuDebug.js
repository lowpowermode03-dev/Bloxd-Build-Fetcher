export const id = 58;
export const ids = [58];
export const modules = {
  8469: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startMenuDebug: () => DU
    });
    var EU = aU(31),
      cU = aU(2760),
      XU = aU(2387),
      dU = aU(1436),
      HU = aU(1428),
      sU = aU(8471);

    function hU(UU, pU) {
      try {
        return UU()
      } catch {
        return pU
      }
    }

    function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const pU = UU.document,
        aU = (0, sU.c)({
          log: UU => {
            (0, XU.h)("menu", UU)
          },
          now: () => UU.performance.now(),
          page: () => ({
            locked: null !== pU.pointerLockElement,
            hidden: "hidden" === pU.visibilityState,
            focused: pU.hasFocus()
          }),
          chestOpen: () => hU((() => null !== cU.gameBridge.latest("inventory").chest), !1),
          alive: () => hU((() => cU.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, sU.g)(HU.d.stack()),
          inGameMenu: () => (0, dU.y)(HU.d.stack()),
          defer: UU => {
            queueMicrotask(UU)
          }
        });
      return UU.addEventListener("keydown", (UU => {
        const pU = UU.repeat ? null : (0, sU.j)(UU);
        null !== pU && aU.signal(pU)
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("pointerdown", (() => {
        aU.signal(null === pU.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("blur", (() => {
        aU.signal("blur")
      })), pU.addEventListener("pointerlockchange", (() => {
        null === pU.pointerLockElement && aU.signal("lockLost")
      })), pU.addEventListener("fullscreenchange", (() => {
        null === pU.fullscreenElement && aU.signal("fullscreenExit")
      })), pU.addEventListener("visibilitychange", (() => {
        "hidden" === pU.visibilityState && aU.signal("hidden")
      })), EU.n.subscribe("appManagerUpdated|menuStack", (UU => {
        aU.everythingMenuChanged((0, sU.g)(UU)), aU.inGameMenuChanged((0, dU.y)(UU))
      })), cU.gameBridge.subscribe("chestToggled", (UU => {
        aU.chestToggled(UU)
      })), cU.gameBridge.subscribe("localPlayerAliveSet", (UU => {
        UU || aU.signal("death")
      })), aU
    }
  },
  8471: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      g: () => hU,
      j: () => MU
    });
    var EU = aU(1685),
      cU = aU(1436);
    const XU = 300,
      dU = 2e3,
      HU = 500,
      sU = 40;

    function hU(UU) {
      const pU = UU.findLast((UU => "dialog" !== UU.kind));
      return void 0 === pU ? null : (0, cU.x)(pU)
    }

    function DU(UU) {
      const pU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, sU);
      return "" === pU ? "-" : pU
    }

    function vU(UU, pU) {
      const aU = [...UU].filter((UU => {
        let [, aU] = UU;
        return pU - aU <= dU
      })).sort(((UU, pU) => pU[1] - UU[1])).map((UU => {
        let [aU, EU] = UU;
        return `${aU}:${Math.max(0,Math.round(pU-EU))}`
      }));
      return aU.length > 0 ? `recent=${aU.join(",")}` : "via=programmatic"
    }

    function AU(UU) {
      return UU ? "1" : "0"
    }

    function nU(UU) {
      const pU = new Map;
      let aU = 0,
        EU = UU.everythingMenu(),
        cU = UU.inGameMenu(),
        dU = "inventory" === cU && UU.chestOpen(),
        sU = null,
        hU = !1;
      const nU = pU => {
          if (!hU) {
            if (aU === XU) return hU = !0, void UU.log(`menu line cap reached: ${XU} lines logged this page load`);
            aU++, UU.log(pU)
          }
        },
        MU = () => {
          const pU = UU.page();
          return `locked=${AU(pU.locked)} hidden=${AU(pU.hidden)} focus=${AU(pU.focused)}`
        },
        KU = aU => {
          UU.defer((() => {
            nU(`${aU} ${vU(pU,UU.now())} ${MU()}`)
          }))
        };
      return {
        signal: aU => {
          pU.set(aU, UU.now())
        },
        everythingMenuChanged: UU => {
          const pU = EU;
          EU = UU, null === pU && null !== UU ? KU(`menu open name=${DU(UU)}`) : null !== pU && null === UU && KU(`menu close name=${DU(pU)}`)
        },
        inGameMenuChanged: pU => {
          const aU = cU;
          if (cU = pU, "inventory" === pU) return void(dU = UU.chestOpen() || null !== sU && UU.now() - sU <= HU);
          const EU = "inventory" === aU && (dU || UU.chestOpen());
          dU = !1, EU && KU(`chest close to=${DU(pU)} menu=${DU(UU.everythingMenu())} alive=${AU(UU.alive())}`)
        },
        chestToggled: aU => {
          if (!aU) return void pU.set("serverClose", UU.now());
          sU = UU.now();
          KU(`chest open again=${AU("inventory"===cU)}`)
        }
      }
    }

    function MU(UU) {
      return "Escape" === UU.key ? "escape" : (0, EU.h)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);