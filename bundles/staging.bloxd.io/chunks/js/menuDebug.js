export const id = 56;
export const ids = [56];
export const modules = {
  7716: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startMenuDebug: () => dV
    });
    var kV = FV(27),
      iV = FV(2645),
      lV = FV(1754),
      fV = FV(1428),
      KV = FV(1422),
      yV = FV(7724);

    function IV(VV, GV) {
      try {
        return VV()
      } catch {
        return GV
      }
    }

    function dV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const GV = VV.document,
        FV = (0, yV.c)({
          log: VV => {
            (0, lV.l)("menu", VV)
          },
          now: () => VV.performance.now(),
          page: () => ({
            locked: null !== GV.pointerLockElement,
            hidden: "hidden" === GV.visibilityState,
            focused: GV.hasFocus()
          }),
          chestOpen: () => IV((() => null !== iV.gameBridge.latest("inventory").chest), !1),
          alive: () => IV((() => iV.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, yV.d)(KV.f.stack()),
          inGameMenu: () => (0, fV.x)(KV.f.stack()),
          defer: VV => {
            queueMicrotask(VV)
          }
        });
      return VV.addEventListener("keydown", (VV => {
        const GV = VV.repeat ? null : (0, yV.h)(VV);
        null !== GV && FV.signal(GV)
      }), {
        capture: !0,
        passive: !0
      }), VV.addEventListener("pointerdown", (() => {
        FV.signal(null === GV.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), VV.addEventListener("blur", (() => {
        FV.signal("blur")
      })), GV.addEventListener("pointerlockchange", (() => {
        null === GV.pointerLockElement && FV.signal("lockLost")
      })), GV.addEventListener("fullscreenchange", (() => {
        null === GV.fullscreenElement && FV.signal("fullscreenExit")
      })), GV.addEventListener("visibilitychange", (() => {
        "hidden" === GV.visibilityState && FV.signal("hidden")
      })), kV.i.subscribe("appManagerUpdated|menuStack", (VV => {
        FV.everythingMenuChanged((0, yV.d)(VV)), FV.inGameMenuChanged((0, fV.x)(VV))
      })), iV.gameBridge.subscribe("chestToggled", (VV => {
        FV.chestToggled(VV)
      })), iV.gameBridge.subscribe("localPlayerAliveSet", (VV => {
        VV || FV.signal("death")
      })), FV
    }
  },
  7724: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV,
      d: () => IV,
      h: () => LV
    });
    var kV = FV(2429),
      iV = FV(1428);
    const lV = 300,
      fV = 2e3,
      KV = 500,
      yV = 40;

    function IV(VV) {
      const GV = VV.findLast((VV => "dialog" !== VV.kind));
      return void 0 === GV ? null : (0, iV.t)(GV)
    }

    function dV(VV) {
      const GV = (null !== VV && void 0 !== VV ? VV : "").trim().replace(/[\s=,:]+/g, ".").slice(0, yV);
      return "" === GV ? "-" : GV
    }

    function XV(VV) {
      return VV ? "1" : "0"
    }

    function MV(VV) {
      const GV = new Map;
      let FV = 0,
        kV = VV.everythingMenu(),
        iV = VV.inGameMenu(),
        yV = "inventory" === iV && VV.chestOpen(),
        IV = null,
        MV = !1;
      const LV = kV => {
        VV.defer((() => {
          (GV => {
            if (!MV) {
              if (FV === lV) return MV = !0, void VV.log(`menu line cap reached: ${lV} lines logged this page load`);
              FV++, VV.log(GV)
            }
          })(`${kV} ${function(VV,GV){const FV=[...VV].filter((VV=>{let[,FV]=VV;return GV-FV<=fV})).sort(((VV,GV)=>GV[1]-VV[1])).map((VV=>{let[FV,kV]=VV;return`
            $ {
              FV
            }: $ {
              Math.max(0, Math.round(GV - kV))
            }
            `}));return FV.length>0?`
            recent = $ {
              FV.join(",")
            }
            `:"via=programmatic"}(GV,VV.now())} ${(()=>{const GV=VV.page();return`locked=${XV(GV.locked)} hidden=${XV(GV.hidden)} focus=${XV(GV.focused)}`})()}`)
        }))
      };
      return {
        signal: FV => {
          GV.set(FV, VV.now())
        },
        everythingMenuChanged: VV => {
          const GV = kV;
          kV = VV, null === GV && null !== VV ? LV(`menu open name=${dV(VV)}`) : null !== GV && null === VV && LV(`menu close name=${dV(GV)}`)
        },
        inGameMenuChanged: GV => {
          const FV = iV;
          if (iV = GV, "inventory" === GV) return void(yV = VV.chestOpen() || null !== IV && VV.now() - IV <= KV);
          const kV = "inventory" === FV && (yV || VV.chestOpen());
          yV = !1, kV && LV(`chest close to=${dV(GV)} menu=${dV(VV.everythingMenu())} alive=${XV(VV.alive())}`)
        },
        chestToggled: FV => {
          if (!FV) return void GV.set("serverClose", VV.now());
          IV = VV.now();
          LV(`chest open again=${XV("inventory"===iV)}`)
        }
      }
    }

    function LV(VV) {
      return "Escape" === VV.key ? "escape" : (0, kV.e)(VV.target) ? null : "Tab" === VV.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);