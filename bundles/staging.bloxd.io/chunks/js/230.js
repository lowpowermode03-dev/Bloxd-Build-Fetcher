export const id = 230;
export const ids = [230];
export const modules = {
  42764: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => Pm,
      f: () => Fm,
      h: () => Jm,
      i: () => em,
      l: () => tm,
      o: () => um
    });
    var am = Qm(39728),
      Xm = Qm(5094),
      Om = Qm(5102),
      nm = Qm(13482),
      gm = Qm(1920),
      Ym = Qm(7331),
      cm = Qm(54),
      Km = Qm(63),
      ym = Qm(1375);

    function em() {
      var mm;
      return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
        children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function Fm(mm) {
      var xm;
      let {
        show: Qm
      } = mm;
      (0, gm.h)(Xm.f, (0, Xm.D)());
      const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
      return (0, cm.useEffect)((() => {
        var mm;
        Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
      }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
        showing: Qm,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ym || void 0 === Ym ? void 0 : Ym.content
      })
    }
    const bm = new Map;

    function Vm(mm) {
      let xm = bm.get(mm);
      return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
    }

    function Dm(mm) {
      let {
        placement: xm = "bottom"
      } = mm;
      const Qm = (0, cm.useRef)(null);
      return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
        ref: Qm,
        id: `clientGameHud-${xm}`,
        style: {
          display: "contents"
        }
      })
    }

    function um(mm) {
      return (0, Ym.d)(Vm(mm))
    }

    function Pm(mm) {
      let {
        children: xm,
        placement: Qm = "bottom"
      } = mm;
      const am = um(Qm);
      return am ? (0, Km.createPortal)(xm, am) : null
    }
    const tm = new Ym.b;

    function Jm() {
      const mm = (0, Ym.d)(tm);
      return (0, ym.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, ym.jsx)(Dm, {
          placement: "topCentre"
        })
      })
    }
  },
  39728: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(7666),
      Xm = Qm(7656);

    function Om(mm) {
      let {
        children: xm,
        showing: Qm,
        globallyUniqueKey: Om,
        alwaysMountChildren: nm = !1,
        doGameplayStartStopOnShow: gm = !0,
        keepsMovement: Ym = !1
      } = mm;
      return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
    }
  },
  42781: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Xm,
      e: () => Om
    });
    var am = Qm(54);

    function Xm(mm) {
      return gm(mm, Ym)
    }

    function Om(mm) {
      return gm(mm, cm)
    }

    function nm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function gm(mm, xm) {
      const [, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        if (0 === mm) return;
        const am = window.setInterval((() => {
          const am = xm(mm);
          Qm((xm => (null === xm || void 0 === xm ? void 0 : xm.endsAt) === mm && xm.value === am ? xm : {
            endsAt: mm,
            value: am
          }))
        }), 250);
        return () => {
          window.clearInterval(am)
        }
      }), [mm, xm]), xm(mm)
    }

    function Ym(mm) {
      return (mm - performance.now()) / 1e3
    }

    function cm(mm) {
      return Math.max(0, Math.ceil(Ym(mm)))
    }
  },
  13482: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    let am = null;
    const Xm = function(mm) {
        const xm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return am = xm, () => {
          am === xm && (am = null)
        }
      },
      Om = () => {
        var mm;
        return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
      }
  },
  65866: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    const am = 1e3;

    function Xm(mm, xm) {
      const Qm = performance.now() + mm;
      return 0 !== xm && Math.abs(Qm - xm) < am ? xm : Qm
    }
  },
  65873: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(2762),
      Xm = Qm(65855),
      Om = Qm(1375);

    function nm(mm) {
      let {
        status: xm,
        cards: Qm
      } = mm;
      const nm = (0, am.k)("localPlayerAlive");
      return (0, Xm.m)() ? null : (0, Om.jsxs)(Om.Fragment, {
        children: [xm, nm && Qm]
      })
    }
  },
  65875: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Am,
      c: () => km,
      e: () => tm,
      g: () => Zm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1835),
      gm = Qm(1523),
      Ym = Qm(7309),
      cm = Qm(1391),
      Km = Qm(42781),
      ym = Qm(1136),
      em = Qm(16),
      Fm = Qm(1469),
      bm = Qm(23),
      Vm = Qm(65877),
      Dm = Qm(65885),
      um = Qm(1375);
    const Pm = 10;

    function tm(mm) {
      let {
        waiting: xm,
        waitingFor: Qm,
        startsAt: Xm,
        lead: Om,
        children: nm
      } = mm;
      const [Km, Fm] = (0, am.useState)(null), [Pm, tm] = (0, am.useState)(null), {
        isTouchScreen: Am
      } = (0, em.s)(["isTouchScreen"]), Zm = (0, ym.k)(cm.v) && Am, {
        top: km,
        belowToasts: om
      } = (0, Ym.N)(Km, Pm, !1, Zm);
      (0, Vm.d)(Zm ? null : Km, km);
      const Sm = null === om ? km : Math.max(null !== km && void 0 !== km ? km : 0, om);
      return (0, am.useLayoutEffect)((() => {
        bm.k.LK(Dm.c)
      }), [Sm]), (0, um.jsx)("div", {
        ref: tm,
        className: "LobbyStatusContainer",
        style: null === Sm ? void 0 : {
          top: Sm
        },
        children: (0, um.jsxs)("div", {
          ref: Fm,
          className: "LobbyStatus",
          children: [(0, um.jsx)(Jm, {
            waiting: xm,
            waitingFor: Qm,
            startsAt: Xm,
            lead: Om
          }), void 0 !== nm && (0, um.jsx)(gm.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: nm
          })]
        })
      })
    }

    function Jm(mm) {
      let {
        waiting: xm,
        waitingFor: Qm,
        startsAt: am,
        lead: Xm
      } = mm;
      const {
        t: nm
      } = (0, Fm.A)(), Ym = (0, Km.e)(xm ? 0 : am);
      return (0, um.jsxs)(gm.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Xm && (0, um.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Xm
        }), xm && (0, um.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Qm ? nm("clientGameLobby:waiting") : nm(1 === Qm ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Qm
          })
        }), !xm && (0, um.jsxs)(um.Fragment, {
          children: [(0, um.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: nm("clientGameLobby:startingIn")
          }), (0, um.jsx)("span", {
            className: Om()("LobbyCountdownTime", {
              Soon: Ym < Pm
            }),
            children: (0, Km.b)(Ym)
          })]
        })]
      })
    }

    function Am(mm) {
      let {
        count: xm,
        cap: Qm,
        mine: am,
        style: Xm,
        label: nm,
        className: gm,
        title: Ym
      } = mm;
      const {
        t: cm
      } = (0, Fm.A)();
      return (0, um.jsxs)("span", {
        className: Om()("LobbyPad", gm, {
          Mine: am,
          Full: xm >= Qm
        }),
        style: Xm,
        title: Ym,
        children: [nm, (0, um.jsx)("span", {
          className: "LobbyPadCount",
          children: cm("clientGameLobby:teamCount", {
            count: xm,
            cap: Qm
          })
        })]
      })
    }

    function Zm(mm) {
      let {
        onPad: xm
      } = mm;
      const {
        t: Qm
      } = (0, Fm.A)(), {
        isTouchScreen: am
      } = (0, em.s)(["isTouchScreen"]);
      return (0, um.jsx)("span", {
        className: "LobbyTeamHint",
        children: Qm(am ? "clientGameLobby:teamHintTouch" : xm ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function km(mm) {
      let {
        count: xm,
        max: Qm
      } = mm;
      const {
        t: am
      } = (0, Fm.A)();
      return (0, um.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, um.jsx)(nm.d, {
          name: "user-group"
        }), am("clientGameLobby:players", {
          count: xm,
          max: Qm
        })]
      })
    }
  },
  65885: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      d: () => Pm
    });
    var am = Qm(54),
      Xm = Qm(5222),
      Om = Qm(2884),
      nm = Qm(7065),
      gm = Qm(7309),
      Ym = Qm(1391),
      cm = Qm(23);
    const Km = "lobbyStatusMoved",
      ym = 4,
      em = 1e3,
      Fm = [".LobbyStatus"],
      bm = [...Fm, ".ChatIconWrapper", ".ChatInputWrapper"],
      Vm = [...bm, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Dm = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      um = [...Dm, ".HotBarContainer.Touch .TouchInventoryKey"];

    function Pm(mm, xm) {
      const [Qm, Pm] = (0, am.useState)(null), tm = (0, am.useRef)(!1);
      tm.current = null !== Qm;
      const Jm = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => {
        if (!mm) return;
        let Qm = !1;
        const am = () => {
          const xm = document.querySelector(gm.j);
          return tm.current && null !== xm && (0, gm.E)(xm, mm.getBoundingClientRect(), ym)
        };
        let Am = [];
        const Zm = () => {
          var Xm;
          Am = (0, gm.B)(Sm, Am, [...document.querySelectorAll(`${gm.f}, ${gm.j}`)]);
          const nm = mm.getBoundingClientRect(),
            cm = mm => [...document.querySelectorAll(mm.join(","))].flatMap((mm => {
              const xm = mm.getBoundingClientRect(),
                Qm = (xm.left + xm.right) / 2,
                am = (0, Om.d)(mm) && !mm.closest(".HudPreviewStage");
              return xm.width > 0 && xm.height > 0 && Qm > nm.left && Qm < nm.right && am ? [xm] : []
            })),
            Km = xm && matchMedia("(orientation: portrait)").matches,
            em = xm && ((0, Ym.v)(window.innerWidth, window.innerHeight) || matchMedia(Ym.e).matches);
          let tm = Km ? bm : Fm;
          em && (tm = Vm);
          let Jm = null !== (Xm = (() => {
            const mm = document.querySelector(gm.j),
              xm = mm && (0, gm.D)(mm);
            return Qm = null !== xm && (Qm || am()), Qm ? xm : null
          })()) && void 0 !== Xm ? Xm : 0;
          for (const mm of cm(tm)) Jm = Math.max(Jm, mm.bottom);
          let Zm = Km && !em ? window.innerHeight / 2 : window.innerHeight;
          for (const mm of cm(em ? Dm : um)) Zm = Math.min(Zm, mm.top);
          const km = {
            top: Jm + ym,
            bottom: Math.max(Jm + ym, Zm - ym)
          };
          Pm((mm => (null === mm || void 0 === mm ? void 0 : mm.top) === km.top && mm.bottom === km.bottom ? mm : km))
        };
        let km = 0;
        const om = () => {
            cancelAnimationFrame(km), km = requestAnimationFrame(Zm)
          },
          Sm = new ResizeObserver(om);
        Zm(), Jm.current = () => {
          !Qm && am() && Zm()
        };
        const Tm = setInterval(Zm, em);
        window.addEventListener("resize", om);
        const rm = [(0, cm.n)(Xm.g, om), (0, cm.n)(nm.e, om), (0, cm.n)(Km, om), (0, cm.n)(gm.d, om)];
        return () => {
          Jm.current = null, Sm.disconnect(), clearInterval(Tm), cancelAnimationFrame(km), window.removeEventListener("resize", om);
          for (const mm of rm) mm()
        }
      }), [mm, xm]), (0, am.useLayoutEffect)((() => {
        var mm;
        null === (mm = Jm.current) || void 0 === mm || mm.call(Jm)
      }), [Qm]), Qm
    }
  },
  65855: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      c: () => Dm,
      g: () => Vm,
      i: () => Fm,
      m: () => bm,
      q: () => ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2762),
      gm = Qm(3758),
      Ym = Qm(1523),
      cm = Qm(1513),
      Km = Qm(1375);

    function ym() {
      const mm = (0, nm.k)("hiddenPlayerNames");
      return (0, am.useCallback)((xm => "" === xm ? "" : (0, cm.h)(xm, mm)), [mm])
    }

    function em(mm) {
      var xm;
      let {
        playerId: Qm
      } = mm;
      const am = null === (xm = (0, nm.k)("players").byId[Qm]) || void 0 === xm ? void 0 : xm.cosmetics;
      return (0, Km.jsx)(gm.d, {
        cosmetics: null !== am && void 0 !== am ? am : {}
      })
    }

    function Fm() {
      return (0, nm.h)("players", (mm => mm.localId))
    }

    function bm() {
      return (0, nm.h)("connectedGame", (mm => mm.replay))
    }

    function Vm(mm) {
      let {
        icon: xm,
        value: Qm,
        label: am,
        gold: Xm = !1,
        surface: nm
      } = mm;
      return (0, Km.jsxs)(Ym.e, {
        level: 2,
        surface: nm,
        className: "MatchStat",
        children: [(0, Km.jsxs)("b", {
          className: Om()("FullyFancyText", {
            Gold: Xm
          }),
          children: [xm, Qm]
        }), (0, Km.jsx)("span", {
          className: "SmallTextBold",
          children: am
        })]
      })
    }

    function Dm(mm) {
      let {
        children: xm
      } = mm;
      return (0, Km.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: xm
      })
    }
  },
  65879: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(7309),
      Om = Qm(23),
      nm = Qm(2403);

    function gm(mm, xm, Qm, gm) {
      const Ym = (0, am.useRef)(gm);
      Ym.current = gm, (0, am.useLayoutEffect)((() => {
        if (!mm) return;
        const {
          offsetVar: xm,
          gapRem: am,
          find: gm,
          watch: cm
        } = Qm, Km = mm => {
          const Qm = null === mm ? "" : `${mm}px`;
          document.body.style.getPropertyValue(xm) !== Qm && (document.body.style.setProperty(xm, Qm), Om.k.LK(Xm.d))
        }, ym = new ResizeObserver((() => {
          Fm()
        }));
        ym.observe(mm);
        let em = [];
        const Fm = () => {
          var xm;
          (() => {
            const mm = [Xm.f, ...void 0 === cm ? [] : [cm]].map((mm => document.querySelector(mm))).filter((mm => null !== mm));
            em = (0, Xm.B)(ym, em, mm)
          })();
          const Qm = mm.getBoundingClientRect(),
            Om = gm(Qm);
          if (null === (xm = Ym.current) || void 0 === xm || xm.call(Ym, Om ? {
              part: Om,
              rect: Qm
            } : null), !Om) return void Km(null);
          const Fm = am * (0, nm.getRemInPx)(),
            bm = Om.getBoundingClientRect().top - parseFloat(getComputedStyle(Om).marginTop);
          Km(Math.max(Math.ceil(Fm), Math.ceil(Qm.bottom + Xm.o - bm)))
        };
        Fm(), window.addEventListener("resize", Fm);
        const bm = setInterval(Fm, Xm.c);
        return () => {
          var mm;
          clearInterval(bm), ym.disconnect(), window.removeEventListener("resize", Fm), Km(null), null === (mm = Ym.current) || void 0 === mm || mm.call(Ym, null)
        }
      }), [mm, xm, Qm])
    }
  },
  65877: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(7309),
      Xm = Qm(65879);
    const Om = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: mm => {
        const xm = document.querySelector(am.j);
        return xm && (0, am.C)(xm, mm) ? xm : null
      },
      watch: am.j
    };

    function nm(mm, xm, Qm) {
      (0, Xm.c)(mm, xm, Om, Qm && (mm => {
        Qm(null !== mm && (0, am.I)(mm.part, mm.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);