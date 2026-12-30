export const id = 58;
export const ids = [58];
export const modules = {
  8339: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startMenuDebug: () => ID
    });
    var cD = aD(28),
      mD = aD(2772),
      kD = aD(2381),
      TD = aD(1415),
      vD = aD(1407),
      nD = aD(8345);

    function sD(DD, ED) {
      try {
        return DD()
      } catch {
        return ED
      }
    }

    function ID() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ED = DD.document,
        aD = (0, nD.b)({
          log: DD => {
            (0, kD.k)("menu", DD)
          },
          now: () => DD.performance.now(),
          page: () => ({
            locked: null !== ED.pointerLockElement,
            hidden: "hidden" === ED.visibilityState,
            focused: ED.hasFocus()
          }),
          chestOpen: () => sD((() => null !== mD.gameBridge.latest("inventory").chest), !1),
          alive: () => sD((() => mD.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, nD.c)(vD.f.stack()),
          inGameMenu: () => (0, TD.u)(vD.f.stack()),
          defer: DD => {
            queueMicrotask(DD)
          }
        });
      return DD.addEventListener("keydown", (DD => {
        const ED = DD.repeat ? null : (0, nD.f)(DD);
        null !== ED && aD.signal(ED)
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("pointerdown", (() => {
        aD.signal(null === ED.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), DD.addEventListener("blur", (() => {
        aD.signal("blur")
      })), ED.addEventListener("pointerlockchange", (() => {
        null === ED.pointerLockElement && aD.signal("lockLost")
      })), ED.addEventListener("fullscreenchange", (() => {
        null === ED.fullscreenElement && aD.signal("fullscreenExit")
      })), ED.addEventListener("visibilitychange", (() => {
        "hidden" === ED.visibilityState && aD.signal("hidden")
      })), cD.l.subscribe("appManagerUpdated|menuStack", (DD => {
        aD.everythingMenuChanged((0, nD.c)(DD)), aD.inGameMenuChanged((0, TD.u)(DD))
      })), mD.gameBridge.subscribe("chestToggled", (DD => {
        aD.chestToggled(DD)
      })), mD.gameBridge.subscribe("localPlayerAliveSet", (DD => {
        DD || aD.signal("death")
      })), aD
    }
  },
  8345: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      c: () => sD,
      f: () => SD
    });
    var cD = aD(1618),
      mD = aD(1415);
    const kD = 300,
      TD = 2e3,
      vD = 500,
      nD = 40;

    function sD(DD) {
      const ED = DD.findLast((DD => "dialog" !== DD.kind));
      return void 0 === ED ? null : (0, mD.q)(ED)
    }

    function ID(DD) {
      const ED = (null !== DD && void 0 !== DD ? DD : "").trim().replace(/[\s=,:]+/g, ".").slice(0, nD);
      return "" === ED ? "-" : ED
    }

    function uD(DD) {
      return DD ? "1" : "0"
    }

    function yD(DD) {
      const ED = new Map;
      let aD = 0,
        cD = DD.everythingMenu(),
        mD = DD.inGameMenu(),
        nD = "inventory" === mD && DD.chestOpen(),
        sD = null,
        yD = !1;
      const SD = cD => {
        DD.defer((() => {
          (ED => {
            if (!yD) {
              if (aD === kD) return yD = !0, void DD.log(`menu line cap reached: ${kD} lines logged this page load`);
              aD++, DD.log(ED)
            }
          })(`${cD} ${function(DD,ED){const aD=[...DD].filter((DD=>{let[,aD]=DD;return ED-aD<=TD})).sort(((DD,ED)=>ED[1]-DD[1])).map((DD=>{let[aD,cD]=DD;return`
            $ {
              aD
            }: $ {
              Math.max(0, Math.round(ED - cD))
            }
            `}));return aD.length>0?`
            recent = $ {
              aD.join(",")
            }
            `:"via=programmatic"}(ED,DD.now())} ${(()=>{const ED=DD.page();return`locked=${uD(ED.locked)} hidden=${uD(ED.hidden)} focus=${uD(ED.focused)}`})()}`)
        }))
      };
      return {
        signal: aD => {
          ED.set(aD, DD.now())
        },
        everythingMenuChanged: DD => {
          const ED = cD;
          cD = DD, null === ED && null !== DD ? SD(`menu open name=${ID(DD)}`) : null !== ED && null === DD && SD(`menu close name=${ID(ED)}`)
        },
        inGameMenuChanged: ED => {
          const aD = mD;
          if (mD = ED, "inventory" === ED) return void(nD = DD.chestOpen() || null !== sD && DD.now() - sD <= vD);
          const cD = "inventory" === aD && (nD || DD.chestOpen());
          nD = !1, cD && SD(`chest close to=${ID(ED)} menu=${ID(DD.everythingMenu())} alive=${uD(DD.alive())}`)
        },
        chestToggled: aD => {
          if (!aD) return void ED.set("serverClose", DD.now());
          sD = DD.now();
          SD(`chest open again=${uD("inventory"===mD)}`)
        }
      }
    }

    function SD(DD) {
      return "Escape" === DD.key ? "escape" : (0, cD.e)(DD.target) ? null : "Tab" === DD.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);