export const id = 56;
export const ids = [56];
export const modules = {
  7619: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startMenuDebug: () => Zk
    });
    var Qk = Gk(27),
      hk = Gk(2579),
      ck = Gk(1612),
      xk = Gk(1307),
      Hk = Gk(1298),
      Jk = Gk(7625);

    function dk(kk, mk) {
      try {
        return kk()
      } catch {
        return mk
      }
    }

    function Zk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const mk = kk.document,
        Gk = (0, Jk.b)({
          log: kk => {
            (0, ck.m)("menu", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== mk.pointerLockElement,
            hidden: "hidden" === mk.visibilityState,
            focused: mk.hasFocus()
          }),
          chestOpen: () => dk((() => null !== hk.gameBridge.latest("inventory").chest), !1),
          alive: () => dk((() => hk.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Jk.c)(Hk.f.stack()),
          inGameMenu: () => (0, xk.p)(Hk.f.stack()),
          defer: kk => {
            queueMicrotask(kk)
          }
        });
      return kk.addEventListener("keydown", (kk => {
        const mk = kk.repeat ? null : (0, Jk.d)(kk);
        null !== mk && Gk.signal(mk)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (() => {
        Gk.signal(null === mk.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        Gk.signal("blur")
      })), mk.addEventListener("pointerlockchange", (() => {
        null === mk.pointerLockElement && Gk.signal("lockLost")
      })), mk.addEventListener("fullscreenchange", (() => {
        null === mk.fullscreenElement && Gk.signal("fullscreenExit")
      })), mk.addEventListener("visibilitychange", (() => {
        "hidden" === mk.visibilityState && Gk.signal("hidden")
      })), Qk.l.subscribe("appManagerUpdated|menuStack", (kk => {
        Gk.everythingMenuChanged((0, Jk.c)(kk)), Gk.inGameMenuChanged((0, xk.p)(kk))
      })), hk.gameBridge.subscribe("chestToggled", (kk => {
        Gk.chestToggled(kk)
      })), hk.gameBridge.subscribe("localPlayerAliveSet", (kk => {
        kk || Gk.signal("death")
      })), Gk
    }
  },
  7625: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk,
      c: () => dk,
      d: () => nk
    });
    var Qk = Gk(2308),
      hk = Gk(1307);
    const ck = 300,
      xk = 2e3,
      Hk = 500,
      Jk = 40;

    function dk(kk) {
      const mk = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === mk ? null : (0, hk.o)(mk)
    }

    function Zk(kk) {
      const mk = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Jk);
      return "" === mk ? "-" : mk
    }

    function jk(kk) {
      return kk ? "1" : "0"
    }

    function Mk(kk) {
      const mk = new Map;
      let Gk = 0,
        Qk = kk.everythingMenu(),
        hk = kk.inGameMenu(),
        Jk = "inventory" === hk && kk.chestOpen(),
        dk = null,
        Mk = !1;
      const nk = Qk => {
        kk.defer((() => {
          (mk => {
            if (!Mk) {
              if (Gk === ck) return Mk = !0, void kk.log(`menu line cap reached: ${ck} lines logged this page load`);
              Gk++, kk.log(mk)
            }
          })(`${Qk} ${function(kk,mk){const Gk=[...kk].filter((kk=>{let[,Gk]=kk;return mk-Gk<=xk})).sort(((kk,mk)=>mk[1]-kk[1])).map((kk=>{let[Gk,Qk]=kk;return`
            $ {
              Gk
            }: $ {
              Math.max(0, Math.round(mk - Qk))
            }
            `}));return Gk.length>0?`
            recent = $ {
              Gk.join(",")
            }
            `:"via=programmatic"}(mk,kk.now())} ${(()=>{const mk=kk.page();return`locked=${jk(mk.locked)} hidden=${jk(mk.hidden)} focus=${jk(mk.focused)}`})()}`)
        }))
      };
      return {
        signal: Gk => {
          mk.set(Gk, kk.now())
        },
        everythingMenuChanged: kk => {
          const mk = Qk;
          Qk = kk, null === mk && null !== kk ? nk(`menu open name=${Zk(kk)}`) : null !== mk && null === kk && nk(`menu close name=${Zk(mk)}`)
        },
        inGameMenuChanged: mk => {
          const Gk = hk;
          if (hk = mk, "inventory" === mk) return void(Jk = kk.chestOpen() || null !== dk && kk.now() - dk <= Hk);
          const Qk = "inventory" === Gk && (Jk || kk.chestOpen());
          Jk = !1, Qk && nk(`chest close to=${Zk(mk)} menu=${Zk(kk.everythingMenu())} alive=${jk(kk.alive())}`)
        },
        chestToggled: Gk => {
          if (!Gk) return void mk.set("serverClose", kk.now());
          dk = kk.now();
          nk(`chest open again=${jk("inventory"===hk)}`)
        }
      }
    }

    function nk(kk) {
      return "Escape" === kk.key ? "escape" : (0, Qk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);