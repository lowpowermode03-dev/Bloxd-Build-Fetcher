export const id = 56;
export const ids = [56];
export const modules = {
  7626: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startMenuDebug: () => NF
    });
    var EF = yF(22),
      VF = yF(2639),
      UF = yF(1669),
      ZF = yF(1325),
      pF = yF(1309),
      uF = yF(7630);

    function HF(FF, LF) {
      try {
        return FF()
      } catch {
        return LF
      }
    }

    function NF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const LF = FF.document,
        yF = (0, uF.b)({
          log: FF => {
            (0, UF.i)("menu", FF)
          },
          now: () => FF.performance.now(),
          page: () => ({
            locked: null !== LF.pointerLockElement,
            hidden: "hidden" === LF.visibilityState,
            focused: LF.hasFocus()
          }),
          chestOpen: () => HF((() => null !== VF.gameBridge.latest("inventory").chest), !1),
          alive: () => HF((() => VF.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, uF.f)(pF.e.stack()),
          inGameMenu: () => (0, ZF.w)(pF.e.stack()),
          defer: FF => {
            queueMicrotask(FF)
          }
        });
      return FF.addEventListener("keydown", (FF => {
        const LF = FF.repeat ? null : (0, uF.g)(FF);
        null !== LF && yF.signal(LF)
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("pointerdown", (() => {
        yF.signal(null === LF.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), FF.addEventListener("blur", (() => {
        yF.signal("blur")
      })), LF.addEventListener("pointerlockchange", (() => {
        null === LF.pointerLockElement && yF.signal("lockLost")
      })), LF.addEventListener("fullscreenchange", (() => {
        null === LF.fullscreenElement && yF.signal("fullscreenExit")
      })), LF.addEventListener("visibilitychange", (() => {
        "hidden" === LF.visibilityState && yF.signal("hidden")
      })), EF.j.subscribe("appManagerUpdated|menuStack", (FF => {
        yF.everythingMenuChanged((0, uF.f)(FF)), yF.inGameMenuChanged((0, ZF.w)(FF))
      })), VF.gameBridge.subscribe("chestToggled", (FF => {
        yF.chestToggled(FF)
      })), VF.gameBridge.subscribe("localPlayerAliveSet", (FF => {
        FF || yF.signal("death")
      })), yF
    }
  },
  7630: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      f: () => HF,
      g: () => CF
    });
    var EF = yF(2384),
      VF = yF(1325);
    const UF = 300,
      ZF = 2e3,
      pF = 500,
      uF = 40;

    function HF(FF) {
      const LF = FF.findLast((FF => "dialog" !== FF.kind));
      return void 0 === LF ? null : (0, VF.u)(LF)
    }

    function NF(FF) {
      const LF = (null !== FF && void 0 !== FF ? FF : "").trim().replace(/[\s=,:]+/g, ".").slice(0, uF);
      return "" === LF ? "-" : LF
    }

    function rF(FF) {
      return FF ? "1" : "0"
    }

    function AF(FF) {
      const LF = new Map;
      let yF = 0,
        EF = FF.everythingMenu(),
        VF = FF.inGameMenu(),
        uF = "inventory" === VF && FF.chestOpen(),
        HF = null,
        AF = !1;
      const CF = EF => {
        FF.defer((() => {
          (LF => {
            if (!AF) {
              if (yF === UF) return AF = !0, void FF.log(`menu line cap reached: ${UF} lines logged this page load`);
              yF++, FF.log(LF)
            }
          })(`${EF} ${function(FF,LF){const yF=[...FF].filter((FF=>{let[,yF]=FF;return LF-yF<=ZF})).sort(((FF,LF)=>LF[1]-FF[1])).map((FF=>{let[yF,EF]=FF;return`
            $ {
              yF
            }: $ {
              Math.max(0, Math.round(LF - EF))
            }
            `}));return yF.length>0?`
            recent = $ {
              yF.join(",")
            }
            `:"via=programmatic"}(LF,FF.now())} ${(()=>{const LF=FF.page();return`locked=${rF(LF.locked)} hidden=${rF(LF.hidden)} focus=${rF(LF.focused)}`})()}`)
        }))
      };
      return {
        signal: yF => {
          LF.set(yF, FF.now())
        },
        everythingMenuChanged: FF => {
          const LF = EF;
          EF = FF, null === LF && null !== FF ? CF(`menu open name=${NF(FF)}`) : null !== LF && null === FF && CF(`menu close name=${NF(LF)}`)
        },
        inGameMenuChanged: LF => {
          const yF = VF;
          if (VF = LF, "inventory" === LF) return void(uF = FF.chestOpen() || null !== HF && FF.now() - HF <= pF);
          const EF = "inventory" === yF && (uF || FF.chestOpen());
          uF = !1, EF && CF(`chest close to=${NF(LF)} menu=${NF(FF.everythingMenu())} alive=${rF(FF.alive())}`)
        },
        chestToggled: yF => {
          if (!yF) return void LF.set("serverClose", FF.now());
          HF = FF.now();
          CF(`chest open again=${rF("inventory"===VF)}`)
        }
      }
    }

    function CF(FF) {
      return "Escape" === FF.key ? "escape" : (0, EF.g)(FF.target) ? null : "Tab" === FF.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);