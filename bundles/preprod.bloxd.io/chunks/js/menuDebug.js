export const id = 56;
export const ids = [56];
export const modules = {
  7689: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startMenuDebug: () => CE
    });
    var uE = XE(33),
      OE = XE(2630),
      pE = XE(1726),
      lE = XE(1401),
      UE = XE(1394),
      DE = XE(7693);

    function qE(EE, mE) {
      try {
        return EE()
      } catch {
        return mE
      }
    }

    function CE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mE = EE.document,
        XE = (0, DE.c)({
          log: EE => {
            (0, pE.f)("menu", EE)
          },
          now: () => EE.performance.now(),
          page: () => ({
            locked: null !== mE.pointerLockElement,
            hidden: "hidden" === mE.visibilityState,
            focused: mE.hasFocus()
          }),
          chestOpen: () => qE((() => null !== OE.gameBridge.latest("inventory").chest), !1),
          alive: () => qE((() => OE.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, DE.g)(UE.f.stack()),
          inGameMenu: () => (0, lE.u)(UE.f.stack()),
          defer: EE => {
            queueMicrotask(EE)
          }
        });
      return EE.addEventListener("keydown", (EE => {
        const mE = EE.repeat ? null : (0, DE.j)(EE);
        null !== mE && XE.signal(mE)
      }), {
        capture: !0,
        passive: !0
      }), EE.addEventListener("pointerdown", (() => {
        XE.signal(null === mE.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), EE.addEventListener("blur", (() => {
        XE.signal("blur")
      })), mE.addEventListener("pointerlockchange", (() => {
        null === mE.pointerLockElement && XE.signal("lockLost")
      })), mE.addEventListener("fullscreenchange", (() => {
        null === mE.fullscreenElement && XE.signal("fullscreenExit")
      })), mE.addEventListener("visibilitychange", (() => {
        "hidden" === mE.visibilityState && XE.signal("hidden")
      })), uE.n.subscribe("appManagerUpdated|menuStack", (EE => {
        XE.everythingMenuChanged((0, DE.g)(EE)), XE.inGameMenuChanged((0, lE.u)(EE))
      })), OE.gameBridge.subscribe("chestToggled", (EE => {
        XE.chestToggled(EE)
      })), OE.gameBridge.subscribe("localPlayerAliveSet", (EE => {
        EE || XE.signal("death")
      })), XE
    }
  },
  7693: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => qE,
      j: () => LE
    });
    var uE = XE(2394),
      OE = XE(1401);
    const pE = 300,
      lE = 2e3,
      UE = 500,
      DE = 40;

    function qE(EE) {
      const mE = EE.findLast((EE => "dialog" !== EE.kind));
      return void 0 === mE ? null : (0, OE.t)(mE)
    }

    function CE(EE) {
      const mE = (null !== EE && void 0 !== EE ? EE : "").trim().replace(/[\s=,:]+/g, ".").slice(0, DE);
      return "" === mE ? "-" : mE
    }

    function IE(EE) {
      return EE ? "1" : "0"
    }

    function cE(EE) {
      const mE = new Map;
      let XE = 0,
        uE = EE.everythingMenu(),
        OE = EE.inGameMenu(),
        DE = "inventory" === OE && EE.chestOpen(),
        qE = null,
        cE = !1;
      const LE = uE => {
        EE.defer((() => {
          (mE => {
            if (!cE) {
              if (XE === pE) return cE = !0, void EE.log(`menu line cap reached: ${pE} lines logged this page load`);
              XE++, EE.log(mE)
            }
          })(`${uE} ${function(EE,mE){const XE=[...EE].filter((EE=>{let[,XE]=EE;return mE-XE<=lE})).sort(((EE,mE)=>mE[1]-EE[1])).map((EE=>{let[XE,uE]=EE;return`
            $ {
              XE
            }: $ {
              Math.max(0, Math.round(mE - uE))
            }
            `}));return XE.length>0?`
            recent = $ {
              XE.join(",")
            }
            `:"via=programmatic"}(mE,EE.now())} ${(()=>{const mE=EE.page();return`locked=${IE(mE.locked)} hidden=${IE(mE.hidden)} focus=${IE(mE.focused)}`})()}`)
        }))
      };
      return {
        signal: XE => {
          mE.set(XE, EE.now())
        },
        everythingMenuChanged: EE => {
          const mE = uE;
          uE = EE, null === mE && null !== EE ? LE(`menu open name=${CE(EE)}`) : null !== mE && null === EE && LE(`menu close name=${CE(mE)}`)
        },
        inGameMenuChanged: mE => {
          const XE = OE;
          if (OE = mE, "inventory" === mE) return void(DE = EE.chestOpen() || null !== qE && EE.now() - qE <= UE);
          const uE = "inventory" === XE && (DE || EE.chestOpen());
          DE = !1, uE && LE(`chest close to=${CE(mE)} menu=${CE(EE.everythingMenu())} alive=${IE(EE.alive())}`)
        },
        chestToggled: XE => {
          if (!XE) return void mE.set("serverClose", EE.now());
          qE = EE.now();
          LE(`chest open again=${IE("inventory"===OE)}`)
        }
      }
    }

    function LE(EE) {
      return "Escape" === EE.key ? "escape" : (0, uE.f)(EE.target) ? null : "Tab" === EE.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);