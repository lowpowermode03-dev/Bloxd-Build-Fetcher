export const id = 58;
export const ids = [58];
export const modules = {
  8165: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startMenuDebug: () => nh
    });
    var xh = Bh(23),
      Vh = Bh(2639),
      kh = Bh(2275),
      Oh = Bh(1342),
      vh = Bh(1334),
      Zh = Bh(8170);

    function Rh(hh, bh) {
      try {
        return hh()
      } catch {
        return bh
      }
    }

    function nh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const bh = hh.document,
        Bh = (0, Zh.c)({
          log: hh => {
            (0, kh.h)("menu", hh)
          },
          now: () => hh.performance.now(),
          page: () => ({
            locked: null !== bh.pointerLockElement,
            hidden: "hidden" === bh.visibilityState,
            focused: bh.hasFocus()
          }),
          chestOpen: () => Rh((() => null !== Vh.gameBridge.latest("inventory").chest), !1),
          alive: () => Rh((() => Vh.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, Zh.g)(vh.f.stack()),
          inGameMenu: () => (0, Oh.w)(vh.f.stack()),
          defer: hh => {
            queueMicrotask(hh)
          }
        });
      return hh.addEventListener("keydown", (hh => {
        const bh = hh.repeat ? null : (0, Zh.h)(hh);
        null !== bh && Bh.signal(bh)
      }), {
        capture: !0,
        passive: !0
      }), hh.addEventListener("pointerdown", (() => {
        Bh.signal(null === bh.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), hh.addEventListener("blur", (() => {
        Bh.signal("blur")
      })), bh.addEventListener("pointerlockchange", (() => {
        null === bh.pointerLockElement && Bh.signal("lockLost")
      })), bh.addEventListener("fullscreenchange", (() => {
        null === bh.fullscreenElement && Bh.signal("fullscreenExit")
      })), bh.addEventListener("visibilitychange", (() => {
        "hidden" === bh.visibilityState && Bh.signal("hidden")
      })), xh.i.subscribe("appManagerUpdated|menuStack", (hh => {
        Bh.everythingMenuChanged((0, Zh.g)(hh)), Bh.inGameMenuChanged((0, Oh.w)(hh))
      })), Vh.gameBridge.subscribe("chestToggled", (hh => {
        Bh.chestToggled(hh)
      })), Vh.gameBridge.subscribe("localPlayerAliveSet", (hh => {
        hh || Bh.signal("death")
      })), Bh
    }
  },
  8170: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => Rh,
      h: () => Th
    });
    var xh = Bh(7411),
      Vh = Bh(1342);
    const kh = 300,
      Oh = 2e3,
      vh = 500,
      Zh = 40;

    function Rh(hh) {
      const bh = hh.findLast((hh => "dialog" !== hh.kind));
      return void 0 === bh ? null : (0, Vh.s)(bh)
    }

    function nh(hh) {
      const bh = (null !== hh && void 0 !== hh ? hh : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Zh);
      return "" === bh ? "-" : bh
    }

    function oh(hh) {
      return hh ? "1" : "0"
    }

    function Wh(hh) {
      const bh = new Map;
      let Bh = 0,
        xh = hh.everythingMenu(),
        Vh = hh.inGameMenu(),
        Zh = "inventory" === Vh && hh.chestOpen(),
        Rh = null,
        Wh = !1;
      const Th = xh => {
        hh.defer((() => {
          (bh => {
            if (!Wh) {
              if (Bh === kh) return Wh = !0, void hh.log(`menu line cap reached: ${kh} lines logged this page load`);
              Bh++, hh.log(bh)
            }
          })(`${xh} ${function(hh,bh){const Bh=[...hh].filter((hh=>{let[,Bh]=hh;return bh-Bh<=Oh})).sort(((hh,bh)=>bh[1]-hh[1])).map((hh=>{let[Bh,xh]=hh;return`
            $ {
              Bh
            }: $ {
              Math.max(0, Math.round(bh - xh))
            }
            `}));return Bh.length>0?`
            recent = $ {
              Bh.join(",")
            }
            `:"via=programmatic"}(bh,hh.now())} ${(()=>{const bh=hh.page();return`locked=${oh(bh.locked)} hidden=${oh(bh.hidden)} focus=${oh(bh.focused)}`})()}`)
        }))
      };
      return {
        signal: Bh => {
          bh.set(Bh, hh.now())
        },
        everythingMenuChanged: hh => {
          const bh = xh;
          xh = hh, null === bh && null !== hh ? Th(`menu open name=${nh(hh)}`) : null !== bh && null === hh && Th(`menu close name=${nh(bh)}`)
        },
        inGameMenuChanged: bh => {
          const Bh = Vh;
          if (Vh = bh, "inventory" === bh) return void(Zh = hh.chestOpen() || null !== Rh && hh.now() - Rh <= vh);
          const xh = "inventory" === Bh && (Zh || hh.chestOpen());
          Zh = !1, xh && Th(`chest close to=${nh(bh)} menu=${nh(hh.everythingMenu())} alive=${oh(hh.alive())}`)
        },
        chestToggled: Bh => {
          if (!Bh) return void bh.set("serverClose", hh.now());
          Rh = hh.now();
          Th(`chest open again=${oh("inventory"===Vh)}`)
        }
      }
    }

    function Th(hh) {
      return "Escape" === hh.key ? "escape" : (0, xh.i)(hh.target) ? null : "Tab" === hh.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);