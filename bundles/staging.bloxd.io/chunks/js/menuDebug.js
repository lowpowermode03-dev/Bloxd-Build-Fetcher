export const id = 57;
export const ids = [57];
export const modules = {
  7849: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startMenuDebug: () => dt
    });
    var kt = Bt(19),
      St = Bt(2571),
      Nt = Bt(1652),
      gt = Bt(1326),
      Lt = Bt(1316),
      Yt = Bt(7857);

    function Dt(tt, rt) {
      try {
        return tt()
      } catch {
        return rt
      }
    }

    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const rt = tt.document,
        Bt = (0, Yt.e)({
          log: tt => {
            (0, Nt.l)("menu", tt)
          },
          now: () => tt.performance.now(),
          page: () => ({
            locked: null !== rt.pointerLockElement,
            hidden: "hidden" === rt.visibilityState,
            focused: rt.hasFocus()
          }),
          chestOpen: () => Dt((() => null !== St.gameBridge.latest("inventory").chest), !1),
          alive: () => Dt((() => St.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Yt.h)(Lt.g.stack()),
          inGameMenu: () => (0, gt.A)(Lt.g.stack()),
          defer: tt => {
            queueMicrotask(tt)
          }
        });
      return tt.addEventListener("keydown", (tt => {
        const rt = tt.repeat ? null : (0, Yt.l)(tt);
        null !== rt && Bt.signal(rt)
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("pointerdown", (() => {
        Bt.signal(null === rt.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), tt.addEventListener("blur", (() => {
        Bt.signal("blur")
      })), rt.addEventListener("pointerlockchange", (() => {
        null === rt.pointerLockElement && Bt.signal("lockLost")
      })), rt.addEventListener("fullscreenchange", (() => {
        null === rt.fullscreenElement && Bt.signal("fullscreenExit")
      })), rt.addEventListener("visibilitychange", (() => {
        "hidden" === rt.visibilityState && Bt.signal("hidden")
      })), kt.g.subscribe("appManagerUpdated|menuStack", (tt => {
        Bt.everythingMenuChanged((0, Yt.h)(tt)), Bt.inGameMenuChanged((0, gt.A)(tt))
      })), St.gameBridge.subscribe("chestToggled", (tt => {
        Bt.chestToggled(tt)
      })), St.gameBridge.subscribe("localPlayerAliveSet", (tt => {
        tt || Bt.signal("death")
      })), Bt
    }
  },
  7857: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      h: () => Dt,
      l: () => Ut
    });
    var kt = Bt(7030),
      St = Bt(1326);
    const Nt = 300,
      gt = 2e3,
      Lt = 500,
      Yt = 40;

    function Dt(tt) {
      const rt = tt.findLast((tt => "dialog" !== tt.kind));
      return void 0 === rt ? null : (0, St.x)(rt)
    }

    function dt(tt) {
      const rt = (null !== tt && void 0 !== tt ? tt : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Yt);
      return "" === rt ? "-" : rt
    }

    function xt(tt) {
      return tt ? "1" : "0"
    }

    function nt(tt) {
      const rt = new Map;
      let Bt = 0,
        kt = tt.everythingMenu(),
        St = tt.inGameMenu(),
        Yt = "inventory" === St && tt.chestOpen(),
        Dt = null,
        nt = !1;
      const Ut = kt => {
        tt.defer((() => {
          (rt => {
            if (!nt) {
              if (Bt === Nt) return nt = !0, void tt.log(`menu line cap reached: ${Nt} lines logged this page load`);
              Bt++, tt.log(rt)
            }
          })(`${kt} ${function(tt,rt){const Bt=[...tt].filter((tt=>{let[,Bt]=tt;return rt-Bt<=gt})).sort(((tt,rt)=>rt[1]-tt[1])).map((tt=>{let[Bt,kt]=tt;return`
            $ {
              Bt
            }: $ {
              Math.max(0, Math.round(rt - kt))
            }
            `}));return Bt.length>0?`
            recent = $ {
              Bt.join(",")
            }
            `:"via=programmatic"}(rt,tt.now())} ${(()=>{const rt=tt.page();return`locked=${xt(rt.locked)} hidden=${xt(rt.hidden)} focus=${xt(rt.focused)}`})()}`)
        }))
      };
      return {
        signal: Bt => {
          rt.set(Bt, tt.now())
        },
        everythingMenuChanged: tt => {
          const rt = kt;
          kt = tt, null === rt && null !== tt ? Ut(`menu open name=${dt(tt)}`) : null !== rt && null === tt && Ut(`menu close name=${dt(rt)}`)
        },
        inGameMenuChanged: rt => {
          const Bt = St;
          if (St = rt, "inventory" === rt) return void(Yt = tt.chestOpen() || null !== Dt && tt.now() - Dt <= Lt);
          const kt = "inventory" === Bt && (Yt || tt.chestOpen());
          Yt = !1, kt && Ut(`chest close to=${dt(rt)} menu=${dt(tt.everythingMenu())} alive=${xt(tt.alive())}`)
        },
        chestToggled: Bt => {
          if (!Bt) return void rt.set("serverClose", tt.now());
          Dt = tt.now();
          Ut(`chest open again=${xt("inventory"===St)}`)
        }
      }
    }

    function Ut(tt) {
      return "Escape" === tt.key ? "escape" : (0, kt.f)(tt.target) ? null : "Tab" === tt.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);