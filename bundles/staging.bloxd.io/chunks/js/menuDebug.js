export const id = 58;
export const ids = [58];
export const modules = {
  8396: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startMenuDebug: () => WK
    });
    var pK = iK(29),
      aK = iK(2742),
      AK = iK(2373),
      XK = iK(1353),
      VK = iK(1342),
      rK = iK(8405);

    function QK(KK, wK) {
      try {
        return KK()
      } catch {
        return wK
      }
    }

    function WK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const wK = KK.document,
        iK = (0, rK.d)({
          log: KK => {
            (0, AK.l)("menu", KK)
          },
          now: () => KK.performance.now(),
          page: () => ({
            locked: null !== wK.pointerLockElement,
            hidden: "hidden" === wK.visibilityState,
            focused: wK.hasFocus()
          }),
          chestOpen: () => QK((() => null !== aK.gameBridge.latest("inventory").chest), !1),
          alive: () => QK((() => aK.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, rK.g)(VK.h.stack()),
          inGameMenu: () => (0, XK.z)(VK.h.stack()),
          defer: KK => {
            queueMicrotask(KK)
          }
        });
      return KK.addEventListener("keydown", (KK => {
        const wK = KK.repeat ? null : (0, rK.h)(KK);
        null !== wK && iK.signal(wK)
      }), {
        capture: !0,
        passive: !0
      }), KK.addEventListener("pointerdown", (() => {
        iK.signal(null === wK.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), KK.addEventListener("blur", (() => {
        iK.signal("blur")
      })), wK.addEventListener("pointerlockchange", (() => {
        null === wK.pointerLockElement && iK.signal("lockLost")
      })), wK.addEventListener("fullscreenchange", (() => {
        null === wK.fullscreenElement && iK.signal("fullscreenExit")
      })), wK.addEventListener("visibilitychange", (() => {
        "hidden" === wK.visibilityState && iK.signal("hidden")
      })), pK.m.subscribe("appManagerUpdated|menuStack", (KK => {
        iK.everythingMenuChanged((0, rK.g)(KK)), iK.inGameMenuChanged((0, XK.z)(KK))
      })), aK.gameBridge.subscribe("chestToggled", (KK => {
        iK.chestToggled(KK)
      })), aK.gameBridge.subscribe("localPlayerAliveSet", (KK => {
        KK || iK.signal("death")
      })), iK
    }
  },
  8405: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      g: () => QK,
      h: () => sK
    });
    var pK = iK(7609),
      aK = iK(1353);
    const AK = 300,
      XK = 2e3,
      VK = 500,
      rK = 40;

    function QK(KK) {
      const wK = KK.findLast((KK => "dialog" !== KK.kind));
      return void 0 === wK ? null : (0, aK.v)(wK)
    }

    function WK(KK) {
      const wK = (null !== KK && void 0 !== KK ? KK : "").trim().replace(/[\s=,:]+/g, ".").slice(0, rK);
      return "" === wK ? "-" : wK
    }

    function UK(KK) {
      return KK ? "1" : "0"
    }

    function vK(KK) {
      const wK = new Map;
      let iK = 0,
        pK = KK.everythingMenu(),
        aK = KK.inGameMenu(),
        rK = "inventory" === aK && KK.chestOpen(),
        QK = null,
        vK = !1;
      const sK = pK => {
        KK.defer((() => {
          (wK => {
            if (!vK) {
              if (iK === AK) return vK = !0, void KK.log(`menu line cap reached: ${AK} lines logged this page load`);
              iK++, KK.log(wK)
            }
          })(`${pK} ${function(KK,wK){const iK=[...KK].filter((KK=>{let[,iK]=KK;return wK-iK<=XK})).sort(((KK,wK)=>wK[1]-KK[1])).map((KK=>{let[iK,pK]=KK;return`
            $ {
              iK
            }: $ {
              Math.max(0, Math.round(wK - pK))
            }
            `}));return iK.length>0?`
            recent = $ {
              iK.join(",")
            }
            `:"via=programmatic"}(wK,KK.now())} ${(()=>{const wK=KK.page();return`locked=${UK(wK.locked)} hidden=${UK(wK.hidden)} focus=${UK(wK.focused)}`})()}`)
        }))
      };
      return {
        signal: iK => {
          wK.set(iK, KK.now())
        },
        everythingMenuChanged: KK => {
          const wK = pK;
          pK = KK, null === wK && null !== KK ? sK(`menu open name=${WK(KK)}`) : null !== wK && null === KK && sK(`menu close name=${WK(wK)}`)
        },
        inGameMenuChanged: wK => {
          const iK = aK;
          if (aK = wK, "inventory" === wK) return void(rK = KK.chestOpen() || null !== QK && KK.now() - QK <= VK);
          const pK = "inventory" === iK && (rK || KK.chestOpen());
          rK = !1, pK && sK(`chest close to=${WK(wK)} menu=${WK(KK.everythingMenu())} alive=${UK(KK.alive())}`)
        },
        chestToggled: iK => {
          if (!iK) return void wK.set("serverClose", KK.now());
          QK = KK.now();
          sK(`chest open again=${UK("inventory"===aK)}`)
        }
      }
    }

    function sK(KK) {
      return "Escape" === KK.key ? "escape" : (0, pK.c)(KK.target) ? null : "Tab" === KK.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);