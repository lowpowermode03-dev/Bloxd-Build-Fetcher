export const id = 229;
export const ids = [229];
export const modules = {
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  43173: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      g: () => xm,
      k: () => Am
    });
    var dm = Um(50);

    function xm(mm) {
      return Bm(mm, Pm)
    }

    function Am(mm) {
      return Bm(mm, Lm)
    }

    function Dm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function Bm(mm, Hm) {
      const [, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if (0 === mm) return;
        const dm = window.setInterval((() => {
          const dm = Hm(mm);
          Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
            endsAt: mm,
            value: dm
          }))
        }), 250);
        return () => {
          window.clearInterval(dm)
        }
      }), [mm, Hm]), Hm(mm)
    }

    function Pm(mm) {
      return (mm - performance.now()) / 1e3
    }

    function Lm(mm) {
      return Math.max(0, Math.ceil(Pm(mm)))
    }
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  66143: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    const dm = 1e3;

    function xm(mm, Hm) {
      const Um = performance.now() + mm;
      return 0 !== Hm && Math.abs(Um - Hm) < dm ? Hm : Um
    }
  },
  66149: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(2755),
      xm = Um(66132),
      Am = Um(1361);

    function Dm(mm) {
      let {
        status: Hm,
        cards: Um
      } = mm;
      const Dm = (0, dm.h)("localPlayerAlive");
      return (0, xm.l)() ? null : (0, Am.jsxs)(Am.Fragment, {
        children: [Hm, Dm && Um]
      })
    }
  },
  66155: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Mm,
      f: () => Qm,
      i: () => sm,
      l: () => Km
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1844),
      Bm = Um(1544),
      Pm = Um(7279),
      Lm = Um(1373),
      Fm = Um(43173),
      hm = Um(1140),
      bm = Um(14),
      am = Um(1471),
      km = Um(17),
      Rm = Um(66162),
      lm = Um(66173),
      Im = Um(1361);
    const Nm = 10;

    function sm(mm) {
      let {
        waiting: Hm,
        waitingFor: Um,
        startsAt: xm,
        lead: Am,
        children: Dm
      } = mm;
      const [Fm, am] = (0, dm.useState)(null), [Nm, sm] = (0, dm.useState)(null), {
        isTouchScreen: Mm
      } = (0, bm.l)(["isTouchScreen"]), Km = (0, hm.l)(Lm.t) && Mm, {
        top: Qm,
        belowToasts: qm
      } = (0, Pm.T)(Fm, Nm, !1, Km);
      (0, Rm.c)(Km ? null : Fm, Qm);
      const cm = null === qm ? Qm : Math.max(null !== Qm && void 0 !== Qm ? Qm : 0, qm);
      return (0, dm.useLayoutEffect)((() => {
        km.l.Oh(lm.e)
      }), [cm]), (0, Im.jsx)("div", {
        ref: sm,
        className: "LobbyStatusContainer",
        style: null === cm ? void 0 : {
          top: cm
        },
        children: (0, Im.jsxs)("div", {
          ref: am,
          className: "LobbyStatus",
          children: [(0, Im.jsx)(pm, {
            waiting: Hm,
            waitingFor: Um,
            startsAt: xm,
            lead: Am
          }), void 0 !== Dm && (0, Im.jsx)(Bm.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Dm
          })]
        })
      })
    }

    function pm(mm) {
      let {
        waiting: Hm,
        waitingFor: Um,
        startsAt: dm,
        lead: xm
      } = mm;
      const {
        t: Dm
      } = (0, am.I)(), Pm = (0, Fm.k)(Hm ? 0 : dm);
      return (0, Im.jsxs)(Bm.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== xm && (0, Im.jsx)("span", {
          className: "LobbyCountdownLead",
          children: xm
        }), Hm && (0, Im.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Um ? Dm("clientGameLobby:waiting") : Dm(1 === Um ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Um
          })
        }), !Hm && (0, Im.jsxs)(Im.Fragment, {
          children: [(0, Im.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Dm("clientGameLobby:startingIn")
          }), (0, Im.jsx)("span", {
            className: Am()("LobbyCountdownTime", {
              Soon: Pm < Nm
            }),
            children: (0, Fm.e)(Pm)
          })]
        })]
      })
    }

    function Mm(mm) {
      let {
        count: Hm,
        cap: Um,
        mine: dm,
        style: xm,
        label: Dm,
        className: Bm,
        title: Pm
      } = mm;
      const {
        t: Lm
      } = (0, am.I)();
      return (0, Im.jsxs)("span", {
        className: Am()("LobbyPad", Bm, {
          Mine: dm,
          Full: Hm >= Um
        }),
        style: xm,
        title: Pm,
        children: [Dm, (0, Im.jsx)("span", {
          className: "LobbyPadCount",
          children: Lm("clientGameLobby:teamCount", {
            count: Hm,
            cap: Um
          })
        })]
      })
    }

    function Km(mm) {
      let {
        onPad: Hm
      } = mm;
      const {
        t: Um
      } = (0, am.I)(), {
        isTouchScreen: dm
      } = (0, bm.l)(["isTouchScreen"]);
      return (0, Im.jsx)("span", {
        className: "LobbyTeamHint",
        children: Um(dm ? "clientGameLobby:teamHintTouch" : Hm ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Qm(mm) {
      let {
        count: Hm,
        max: Um
      } = mm;
      const {
        t: dm
      } = (0, am.I)();
      return (0, Im.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Im.jsx)(Dm.d, {
          name: "user-group"
        }), dm("clientGameLobby:players", {
          count: Hm,
          max: Um
        })]
      })
    }
  },
  66173: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => Nm
    });
    var dm = Um(50),
      xm = Um(5096),
      Am = Um(2911),
      Dm = Um(7033),
      Bm = Um(7279),
      Pm = Um(1373),
      Lm = Um(17);
    const Fm = "lobbyStatusMoved",
      hm = 4,
      bm = 1e3,
      am = [".LobbyStatus"],
      km = [...am, ".ChatIconWrapper", ".ChatInputWrapper"],
      Rm = [...km, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lm = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Im = [...lm, ".HotBarContainer.Touch .TouchInventoryKey"];

    function Nm(mm, Hm) {
      const [Um, Nm] = (0, dm.useState)(null), sm = (0, dm.useRef)(!1);
      sm.current = null !== Um;
      const pm = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => {
        if (!mm) return;
        let Um = !1;
        const dm = () => {
          const Hm = document.querySelector(Bm.m);
          return sm.current && null !== Hm && (0, Bm.L)(Hm, mm.getBoundingClientRect(), hm)
        };
        let Mm = [];
        const Km = () => {
          var xm;
          Mm = (0, Bm.C)(cm, Mm, [...document.querySelectorAll(`${Bm.k}, ${Bm.m}`)]);
          const Dm = mm.getBoundingClientRect(),
            Lm = mm => [...document.querySelectorAll(mm.join(","))].flatMap((mm => {
              const Hm = mm.getBoundingClientRect(),
                Um = (Hm.left + Hm.right) / 2,
                dm = (0, Am.c)(mm) && !mm.closest(".HudPreviewStage");
              return Hm.width > 0 && Hm.height > 0 && Um > Dm.left && Um < Dm.right && dm ? [Hm] : []
            })),
            Fm = Hm && matchMedia("(orientation: portrait)").matches,
            bm = Hm && ((0, Pm.t)(window.innerWidth, window.innerHeight) || matchMedia(Pm.c).matches);
          let sm = Fm ? km : am;
          bm && (sm = Rm);
          let pm = null !== (xm = (() => {
            const mm = document.querySelector(Bm.m),
              Hm = mm && (0, Bm.H)(mm);
            return Um = null !== Hm && (Um || dm()), Um ? Hm : null
          })()) && void 0 !== xm ? xm : 0;
          for (const mm of Lm(sm)) pm = Math.max(pm, mm.bottom);
          let Km = Fm && !bm ? window.innerHeight / 2 : window.innerHeight;
          for (const mm of Lm(bm ? lm : Im)) Km = Math.min(Km, mm.top);
          const Qm = {
            top: pm + hm,
            bottom: Math.max(pm + hm, Km - hm)
          };
          Nm((mm => (null === mm || void 0 === mm ? void 0 : mm.top) === Qm.top && mm.bottom === Qm.bottom ? mm : Qm))
        };
        let Qm = 0;
        const qm = () => {
            cancelAnimationFrame(Qm), Qm = requestAnimationFrame(Km)
          },
          cm = new ResizeObserver(qm);
        Km(), pm.current = () => {
          !Um && dm() && Km()
        };
        const Xm = setInterval(Km, bm);
        window.addEventListener("resize", qm);
        const tm = [(0, Lm.p)(xm.f, qm), (0, Lm.p)(Dm.e, qm), (0, Lm.p)(Fm, qm), (0, Lm.p)(Bm.f, qm)];
        return () => {
          pm.current = null, cm.disconnect(), clearInterval(Xm), cancelAnimationFrame(Qm), window.removeEventListener("resize", qm);
          for (const mm of tm) mm()
        }
      }), [mm, Hm]), (0, dm.useLayoutEffect)((() => {
        var mm;
        null === (mm = pm.current) || void 0 === mm || mm.call(pm)
      }), [Um]), Um
    }
  },
  66132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      h: () => lm,
      j: () => Rm,
      k: () => am,
      l: () => km,
      p: () => hm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2755),
      Bm = Um(3734),
      Pm = Um(1544),
      Lm = Um(1526),
      Fm = Um(1361);

    function hm() {
      const mm = (0, Dm.h)("hiddenPlayerNames");
      return (0, dm.useCallback)((Hm => "" === Hm ? "" : (0, Lm.f)(Hm, mm)), [mm])
    }

    function bm(mm) {
      var Hm;
      let {
        playerId: Um
      } = mm;
      const dm = null === (Hm = (0, Dm.h)("players").byId[Um]) || void 0 === Hm ? void 0 : Hm.cosmetics;
      return (0, Fm.jsx)(Bm.c, {
        cosmetics: null !== dm && void 0 !== dm ? dm : {}
      })
    }

    function am() {
      return (0, Dm.g)("players", (mm => mm.localId))
    }

    function km() {
      return (0, Dm.g)("connectedGame", (mm => mm.replay))
    }

    function Rm(mm) {
      let {
        icon: Hm,
        value: Um,
        label: dm,
        gold: xm = !1,
        surface: Dm
      } = mm;
      return (0, Fm.jsxs)(Pm.d, {
        level: 2,
        surface: Dm,
        className: "MatchStat",
        children: [(0, Fm.jsxs)("b", {
          className: Am()("FullyFancyText", {
            Gold: xm
          }),
          children: [Hm, Um]
        }), (0, Fm.jsx)("span", {
          className: "SmallTextBold",
          children: dm
        })]
      })
    }

    function lm(mm) {
      let {
        children: Hm
      } = mm;
      return (0, Fm.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Hm
      })
    }
  },
  66165: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(50),
      xm = Um(7279),
      Am = Um(17),
      Dm = Um(2438);

    function Bm(mm, Hm, Um, Bm) {
      const Pm = (0, dm.useRef)(Bm);
      Pm.current = Bm, (0, dm.useLayoutEffect)((() => {
        if (!mm) return;
        const {
          offsetVar: Hm,
          gapRem: dm,
          find: Bm,
          watch: Lm
        } = Um, Fm = mm => {
          const Um = null === mm ? "" : `${mm}px`;
          document.body.style.getPropertyValue(Hm) !== Um && (document.body.style.setProperty(Hm, Um), Am.l.Oh(xm.f))
        }, hm = new ResizeObserver((() => {
          am()
        }));
        hm.observe(mm);
        let bm = [];
        const am = () => {
          var Hm;
          (() => {
            const mm = [xm.k, ...void 0 === Lm ? [] : [Lm]].map((mm => document.querySelector(mm))).filter((mm => null !== mm));
            bm = (0, xm.C)(hm, bm, mm)
          })();
          const Um = mm.getBoundingClientRect(),
            Am = Bm(Um);
          if (null === (Hm = Pm.current) || void 0 === Hm || Hm.call(Pm, Am ? {
              part: Am,
              rect: Um
            } : null), !Am) return void Fm(null);
          const am = dm * (0, Dm.getRemInPx)(),
            km = Am.getBoundingClientRect().top - parseFloat(getComputedStyle(Am).marginTop);
          Fm(Math.max(Math.ceil(am), Math.ceil(Um.bottom + xm.s - km)))
        };
        am(), window.addEventListener("resize", am);
        const km = setInterval(am, xm.b);
        return () => {
          var mm;
          clearInterval(km), hm.disconnect(), window.removeEventListener("resize", am), Fm(null), null === (mm = Pm.current) || void 0 === mm || mm.call(Pm, null)
        }
      }), [mm, Hm, Um])
    }
  },
  66162: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(7279),
      xm = Um(66165);
    const Am = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: mm => {
        const Hm = document.querySelector(dm.m);
        return Hm && (0, dm.F)(Hm, mm) ? Hm : null
      },
      watch: dm.m
    };

    function Dm(mm, Hm, Um) {
      (0, xm.d)(mm, Hm, Am, Um && (mm => {
        Um(null !== mm && (0, dm.O)(mm.part, mm.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);