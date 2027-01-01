export const id = 58;
export const ids = [58];
export const modules = {
  8494: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startMenuDebug: () => vC
    });
    var IC = zC(37),
      wC = zC(2744),
      cC = zC(2370),
      gC = zC(1435),
      yC = zC(1426),
      kC = zC(8499);

    function GC(CC, FC) {
      try {
        return CC()
      } catch {
        return FC
      }
    }

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const FC = CC.document,
        zC = (0, kC.e)({
          log: CC => {
            (0, cC.l)("menu", CC)
          },
          now: () => CC.performance.now(),
          page: () => ({
            locked: null !== FC.pointerLockElement,
            hidden: "hidden" === FC.visibilityState,
            focused: FC.hasFocus()
          }),
          chestOpen: () => GC((() => null !== wC.gameBridge.latest("inventory").chest), !1),
          alive: () => GC((() => wC.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, kC.h)(yC.f.stack()),
          inGameMenu: () => (0, gC.t)(yC.f.stack()),
          defer: CC => {
            queueMicrotask(CC)
          }
        });
      return CC.addEventListener("keydown", (CC => {
        const FC = CC.repeat ? null : (0, kC.j)(CC);
        null !== FC && zC.signal(FC)
      }), {
        capture: !0,
        passive: !0
      }), CC.addEventListener("pointerdown", (() => {
        zC.signal(null === FC.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), CC.addEventListener("blur", (() => {
        zC.signal("blur")
      })), FC.addEventListener("pointerlockchange", (() => {
        null === FC.pointerLockElement && zC.signal("lockLost")
      })), FC.addEventListener("fullscreenchange", (() => {
        null === FC.fullscreenElement && zC.signal("fullscreenExit")
      })), FC.addEventListener("visibilitychange", (() => {
        "hidden" === FC.visibilityState && zC.signal("hidden")
      })), IC.k.subscribe("appManagerUpdated|menuStack", (CC => {
        zC.everythingMenuChanged((0, kC.h)(CC)), zC.inGameMenuChanged((0, gC.t)(CC))
      })), wC.gameBridge.subscribe("chestToggled", (CC => {
        zC.chestToggled(CC)
      })), wC.gameBridge.subscribe("localPlayerAliveSet", (CC => {
        CC || zC.signal("death")
      })), zC
    }
  },
  8499: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      h: () => GC,
      j: () => NC
    });
    var IC = zC(1670),
      wC = zC(1435);
    const cC = 300,
      gC = 2e3,
      yC = 500,
      kC = 40;

    function GC(CC) {
      const FC = CC.findLast((CC => "dialog" !== CC.kind));
      return void 0 === FC ? null : (0, wC.s)(FC)
    }

    function vC(CC) {
      const FC = (null !== CC && void 0 !== CC ? CC : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kC);
      return "" === FC ? "-" : FC
    }

    function pC(CC, FC) {
      const zC = [...CC].filter((CC => {
        let [, zC] = CC;
        return FC - zC <= gC
      })).sort(((CC, FC) => FC[1] - CC[1])).map((CC => {
        let [zC, IC] = CC;
        return `${zC}:${Math.max(0,Math.round(FC-IC))}`
      }));
      return zC.length > 0 ? `recent=${zC.join(",")}` : "via=programmatic"
    }

    function nC(CC) {
      return CC ? "1" : "0"
    }

    function MC(CC) {
      const FC = new Map;
      let zC = 0,
        IC = CC.everythingMenu(),
        wC = CC.inGameMenu(),
        gC = "inventory" === wC && CC.chestOpen(),
        kC = null,
        GC = !1;
      const MC = FC => {
          if (!GC) {
            if (zC === cC) return GC = !0, void CC.log(`menu line cap reached: ${cC} lines logged this page load`);
            zC++, CC.log(FC)
          }
        },
        NC = () => {
          const FC = CC.page();
          return `locked=${nC(FC.locked)} hidden=${nC(FC.hidden)} focus=${nC(FC.focused)}`
        },
        iC = zC => {
          CC.defer((() => {
            MC(`${zC} ${pC(FC,CC.now())} ${NC()}`)
          }))
        };
      return {
        signal: zC => {
          FC.set(zC, CC.now())
        },
        everythingMenuChanged: CC => {
          const FC = IC;
          IC = CC, null === FC && null !== CC ? iC(`menu open name=${vC(CC)}`) : null !== FC && null === CC && iC(`menu close name=${vC(FC)}`)
        },
        inGameMenuChanged: FC => {
          const zC = wC;
          if (wC = FC, "inventory" === FC) return void(gC = CC.chestOpen() || null !== kC && CC.now() - kC <= yC);
          const IC = "inventory" === zC && (gC || CC.chestOpen());
          gC = !1, IC && iC(`chest close to=${vC(FC)} menu=${vC(CC.everythingMenu())} alive=${nC(CC.alive())}`)
        },
        chestToggled: zC => {
          if (!zC) return void FC.set("serverClose", CC.now());
          kC = CC.now();
          iC(`chest open again=${nC("inventory"===wC)}`)
        }
      }
    }

    function NC(CC) {
      return "Escape" === CC.key ? "escape" : (0, IC.i)(CC.target) ? null : "Tab" === CC.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);