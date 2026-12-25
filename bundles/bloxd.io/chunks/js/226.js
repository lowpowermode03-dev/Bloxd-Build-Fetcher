export const id = 226;
export const ids = [226];
export const modules = {
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  42459: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Nt
    });
    var kt = Bt(69);

    function St(tt) {
      return Lt(tt, Yt)
    }

    function Nt(tt) {
      return Lt(tt, Dt)
    }

    function gt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Lt(tt, rt) {
      const [, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (0 === tt) return;
        const kt = window.setInterval((() => {
          const kt = rt(tt);
          Bt((rt => (null === rt || void 0 === rt ? void 0 : rt.endsAt) === tt && rt.value === kt ? rt : {
            endsAt: tt,
            value: kt
          }))
        }), 250);
        return () => {
          window.clearInterval(kt)
        }
      }), [tt, rt]), rt(tt)
    }

    function Yt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Dt(tt) {
      return Math.max(0, Math.ceil(Yt(tt)))
    }
  },
  13063: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => St
    });
    let kt = null;
    const St = function(tt) {
        const rt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kt = rt, () => {
          kt === rt && (kt = null)
        }
      },
      Nt = () => {
        var tt;
        return null !== (tt = kt) && void 0 !== tt && tt.canCycle() ? kt.cycle : null
      }
  },
  65263: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    const kt = 1e3;

    function St(tt, rt) {
      const Bt = performance.now() + tt;
      return 0 !== rt && Math.abs(Bt - rt) < kt ? rt : Bt
    }
  },
  65271: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(2625),
      St = Bt(65246),
      Nt = Bt(1338);

    function gt(tt) {
      let {
        status: rt,
        cards: Bt
      } = tt;
      const gt = (0, kt.h)("localPlayerAlive");
      return (0, St.n)() ? null : (0, Nt.jsxs)(Nt.Fragment, {
        children: [rt, gt && Bt]
      })
    }
  },
  65275: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Qt,
      e: () => ht,
      h: () => Zt,
      l: () => wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1815),
      Lt = Bt(1540),
      Yt = Bt(6755),
      Dt = Bt(1357),
      dt = Bt(42459),
      xt = Bt(1117),
      nt = Bt(13),
      Ut = Bt(1452),
      Mt = Bt(19),
      it = Bt(65279),
      Wt = Bt(65293),
      ft = Bt(1338);
    const Kt = 10;

    function Zt(tt) {
      let {
        waiting: rt,
        waitingFor: Bt,
        startsAt: St,
        lead: Nt,
        children: gt
      } = tt;
      const [dt, Ut] = (0, kt.useState)(null), [Kt, Zt] = (0, kt.useState)(null), {
        isTouchScreen: Qt
      } = (0, nt.j)(["isTouchScreen"]), wt = (0, xt.n)(Dt.v) && Qt, {
        top: ht,
        belowToasts: Ot
      } = (0, Yt.L)(dt, Kt, !1, wt);
      (0, it.c)(wt ? null : dt, ht);
      const jt = null === Ot ? ht : Math.max(null !== ht && void 0 !== ht ? ht : 0, Ot);
      return (0, kt.useLayoutEffect)((() => {
        Mt.g.Fx(Wt.c)
      }), [jt]), (0, ft.jsx)("div", {
        ref: Zt,
        className: "LobbyStatusContainer",
        style: null === jt ? void 0 : {
          top: jt
        },
        children: (0, ft.jsxs)("div", {
          ref: Ut,
          className: "LobbyStatus",
          children: [(0, ft.jsx)(Xt, {
            waiting: rt,
            waitingFor: Bt,
            startsAt: St,
            lead: Nt
          }), void 0 !== gt && (0, ft.jsx)(Lt.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: gt
          })]
        })
      })
    }

    function Xt(tt) {
      let {
        waiting: rt,
        waitingFor: Bt,
        startsAt: kt,
        lead: St
      } = tt;
      const {
        t: gt
      } = (0, Ut.B)(), Yt = (0, dt.j)(rt ? 0 : kt);
      return (0, ft.jsxs)(Lt.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== St && (0, ft.jsx)("span", {
          className: "LobbyCountdownLead",
          children: St
        }), rt && (0, ft.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Bt ? gt("clientGameLobby:waiting") : gt(1 === Bt ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Bt
          })
        }), !rt && (0, ft.jsxs)(ft.Fragment, {
          children: [(0, ft.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: gt("clientGameLobby:startingIn")
          }), (0, ft.jsx)("span", {
            className: Nt()("LobbyCountdownTime", {
              Soon: Yt < Kt
            }),
            children: (0, dt.e)(Yt)
          })]
        })]
      })
    }

    function Qt(tt) {
      let {
        count: rt,
        cap: Bt,
        mine: kt,
        style: St,
        label: gt,
        className: Lt,
        title: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Ut.B)();
      return (0, ft.jsxs)("span", {
        className: Nt()("LobbyPad", Lt, {
          Mine: kt,
          Full: rt >= Bt
        }),
        style: St,
        title: Yt,
        children: [gt, (0, ft.jsx)("span", {
          className: "LobbyPadCount",
          children: Dt("clientGameLobby:teamCount", {
            count: rt,
            cap: Bt
          })
        })]
      })
    }

    function wt(tt) {
      let {
        onPad: rt
      } = tt;
      const {
        t: Bt
      } = (0, Ut.B)(), {
        isTouchScreen: kt
      } = (0, nt.j)(["isTouchScreen"]);
      return (0, ft.jsx)("span", {
        className: "LobbyTeamHint",
        children: Bt(kt ? "clientGameLobby:teamHintTouch" : rt ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function ht(tt) {
      let {
        count: rt,
        max: Bt
      } = tt;
      const {
        t: kt
      } = (0, Ut.B)();
      return (0, ft.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, ft.jsx)(gt.b, {
          name: "user-group"
        }), kt("clientGameLobby:players", {
          count: rt,
          max: Bt
        })]
      })
    }
  },
  65293: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      g: () => ft
    });
    var kt = Bt(69),
      St = Bt(4574),
      Nt = Bt(2771),
      gt = Bt(6548),
      Lt = Bt(1357),
      Yt = Bt(19);
    const Dt = "lobbyStatusMoved",
      dt = 4,
      xt = 1e3,
      nt = [".LobbyStatus"],
      Ut = [...nt, ".ChatIconWrapper", ".ChatInputWrapper"],
      Mt = [...Ut, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      it = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Wt = [...it, ".HotBarContainer.Touch .TouchInventoryKey"];

    function ft(tt, rt) {
      const [Bt, ft] = (0, kt.useState)(null);
      return (0, kt.useLayoutEffect)((() => {
        if (!tt) return;
        const Bt = () => {
          const Bt = tt.getBoundingClientRect(),
            kt = tt => [...document.querySelectorAll(tt.join(","))].flatMap((tt => {
              const rt = tt.getBoundingClientRect(),
                kt = (rt.left + rt.right) / 2,
                St = (0, Nt.e)(tt) && !tt.closest(".HudPreviewStage");
              return rt.width > 0 && rt.height > 0 && kt > Bt.left && kt < Bt.right && St ? [rt] : []
            })),
            St = rt && matchMedia("(orientation: portrait)").matches,
            gt = rt && ((0, Lt.v)(window.innerWidth, window.innerHeight) || matchMedia(Lt.b).matches);
          let Yt = St ? Ut : nt;
          gt && (Yt = Mt);
          let Dt = 0;
          for (const tt of kt(Yt)) Dt = Math.max(Dt, tt.bottom);
          let xt = St && !gt ? window.innerHeight / 2 : window.innerHeight;
          for (const tt of kt(gt ? it : Wt)) xt = Math.min(xt, tt.top);
          const Kt = {
            top: Dt + dt,
            bottom: Math.max(Dt + dt, xt - dt)
          };
          ft((tt => (null === tt || void 0 === tt ? void 0 : tt.top) === Kt.top && tt.bottom === Kt.bottom ? tt : Kt))
        };
        let kt = 0;
        const Kt = () => {
          cancelAnimationFrame(kt), kt = requestAnimationFrame(Bt)
        };
        Bt();
        const Zt = setInterval(Bt, xt);
        window.addEventListener("resize", Kt);
        const Xt = [(0, Yt.j)(St.g, Kt), (0, Yt.j)(gt.c, Kt), (0, Yt.j)(Dt, Kt)];
        return () => {
          clearInterval(Zt), cancelAnimationFrame(kt), window.removeEventListener("resize", Kt);
          for (const tt of Xt) tt()
        }
      }), [tt, rt]), Bt
    }
  },
  65246: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      e: () => Wt,
      i: () => it,
      j: () => Ut,
      n: () => Mt,
      r: () => xt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(2625),
      Lt = Bt(4343),
      Yt = Bt(1540),
      Dt = Bt(1518),
      dt = Bt(1338);

    function xt() {
      const tt = (0, gt.h)("hiddenPlayerNames");
      return (0, kt.useCallback)((rt => "" === rt ? "" : (0, Dt.e)(rt, tt)), [tt])
    }

    function nt(tt) {
      var rt;
      let {
        playerId: Bt
      } = tt;
      const kt = null === (rt = (0, gt.h)("players").byId[Bt]) || void 0 === rt ? void 0 : rt.cosmetics;
      return (0, dt.jsx)(Lt.c, {
        cosmetics: null !== kt && void 0 !== kt ? kt : {}
      })
    }

    function Ut() {
      return (0, gt.e)("players", (tt => tt.localId))
    }

    function Mt() {
      return (0, gt.e)("connectedGame", (tt => tt.replay))
    }

    function it(tt) {
      let {
        icon: rt,
        value: Bt,
        label: kt,
        gold: St = !1,
        surface: gt
      } = tt;
      return (0, dt.jsxs)(Yt.d, {
        level: 2,
        surface: gt,
        className: "MatchStat",
        children: [(0, dt.jsxs)("b", {
          className: Nt()("FullyFancyText", {
            Gold: St
          }),
          children: [rt, Bt]
        }), (0, dt.jsx)("span", {
          className: "SmallTextBold",
          children: kt
        })]
      })
    }

    function Wt(tt) {
      let {
        children: rt
      } = tt;
      return (0, dt.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: rt
      })
    }
  },
  65286: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(69),
      St = Bt(6755),
      Nt = Bt(19),
      gt = Bt(2320);

    function Lt(tt, rt, Bt, Lt) {
      const Yt = (0, kt.useRef)(Lt);
      Yt.current = Lt, (0, kt.useLayoutEffect)((() => {
        if (!tt) return;
        const {
          offsetVar: rt,
          gapRem: kt,
          find: Lt,
          watch: Dt
        } = Bt, dt = tt => {
          const Bt = null === tt ? "" : `${tt}px`;
          document.body.style.getPropertyValue(rt) !== Bt && (document.body.style.setProperty(rt, Bt), Nt.g.Fx(St.e))
        }, xt = new ResizeObserver((() => {
          Ut()
        }));
        xt.observe(tt);
        let nt = [];
        const Ut = () => {
          var rt;
          (() => {
            const tt = [St.h, ...void 0 === Dt ? [] : [Dt]].map((tt => document.querySelector(tt))).filter((tt => null !== tt));
            nt = (0, St.C)(xt, nt, tt)
          })();
          const Bt = tt.getBoundingClientRect(),
            Nt = Lt(Bt);
          if (null === (rt = Yt.current) || void 0 === rt || rt.call(Yt, Nt ? {
              part: Nt,
              rect: Bt
            } : null), !Nt) return void dt(null);
          const Ut = kt * (0, gt.getRemInPx)(),
            Mt = Nt.getBoundingClientRect().top - parseFloat(getComputedStyle(Nt).marginTop);
          dt(Math.max(Math.ceil(Ut), Math.ceil(Bt.bottom + St.m - Mt)))
        };
        Ut(), window.addEventListener("resize", Ut);
        const Mt = setInterval(Ut, St.c);
        return () => {
          var tt;
          clearInterval(Mt), xt.disconnect(), window.removeEventListener("resize", Ut), dt(null), null === (tt = Yt.current) || void 0 === tt || tt.call(Yt, null)
        }
      }), [tt, rt, Bt])
    }
  },
  65279: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(6755),
      St = Bt(65286);
    const Nt = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: tt => {
        const rt = document.querySelector(kt.i);
        return rt && (0, kt.E)(rt, tt) ? rt : null
      },
      watch: kt.i
    };

    function gt(tt, rt, Bt) {
      (0, St.d)(tt, rt, Nt, Bt && (tt => {
        Bt(null !== tt && (0, kt.H)(tt.part, tt.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);