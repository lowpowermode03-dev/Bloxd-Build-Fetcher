export const id = 226;
export const ids = [226];
export const modules = {
  42352: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => Yi,
      i: () => Di,
      l: () => si,
      p: () => Pi,
      t: () => di,
      w: () => zi
    });
    var ei = Ui(39285),
      Ri = Ui(4573),
      Wi = Ui(4575),
      mi = Ui(13175),
      li = Ui(1928),
      Gi = Ui(6951),
      Ii = Ui(80),
      vi = Ui(96),
      Si = Ui(1366);

    function Pi() {
      var ii;
      return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
        children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
      })
    }

    function Di(ii) {
      var ui;
      let {
        show: Ui
      } = ii;
      (0, li.i)(Ri.e, (0, Ri.u)());
      const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
      return (0, Ii.useEffect)((() => {
        var ii;
        Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
      }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
        showing: Ui,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gi || void 0 === Gi ? void 0 : Gi.content
      })
    }
    const Zi = new Map;

    function Xi(ii) {
      let ui = Zi.get(ii);
      return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
    }

    function Qi(ii) {
      let {
        placement: ui = "bottom"
      } = ii;
      const Ui = (0, Ii.useRef)(null);
      return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
        ref: Ui,
        id: `clientGameHud-${ui}`,
        style: {
          display: "contents"
        }
      })
    }

    function zi(ii) {
      return (0, Gi.g)(Xi(ii))
    }

    function Yi(ii) {
      let {
        children: ui,
        placement: Ui = "bottom"
      } = ii;
      const ei = zi(Ui);
      return ei ? (0, vi.createPortal)(ui, ei) : null
    }
    const di = new Gi.c;

    function si() {
      const ii = (0, Gi.g)(di);
      return (0, Si.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ii ? void 0 : {
          "--top-hud-floor": `${ii}px`
        },
        children: (0, Si.jsx)(Qi, {
          placement: "topCentre"
        })
      })
    }
  },
  39285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(7296),
      Ri = Ui(7288);

    function Wi(ii) {
      let {
        children: ui,
        showing: Ui,
        globallyUniqueKey: Wi,
        alwaysMountChildren: mi = !1,
        doGameplayStartStopOnShow: li = !0,
        keepsMovement: Gi = !1
      } = ii;
      return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
    }
  },
  42359: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Ri,
      h: () => Wi
    });
    var ei = Ui(80);

    function Ri(ii) {
      return li(ii, Gi)
    }

    function Wi(ii) {
      return li(ii, Ii)
    }

    function mi(ii) {
      return `${Math.floor(ii/60)}:${String(ii%60).padStart(2,"0")}`
    }

    function li(ii, ui) {
      const [, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        if (0 === ii) return;
        const ei = window.setInterval((() => {
          const ei = ui(ii);
          Ui((ui => (null === ui || void 0 === ui ? void 0 : ui.endsAt) === ii && ui.value === ei ? ui : {
            endsAt: ii,
            value: ei
          }))
        }), 250);
        return () => {
          window.clearInterval(ei)
        }
      }), [ii, ui]), ui(ii)
    }

    function Gi(ii) {
      return (ii - performance.now()) / 1e3
    }

    function Ii(ii) {
      return Math.max(0, Math.ceil(Gi(ii)))
    }
  },
  13175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => Ri
    });
    let ei = null;
    const Ri = function(ii) {
        const ui = {
          cycle: ii,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ei = ui, () => {
          ei === ui && (ei = null)
        }
      },
      Wi = () => {
        var ii;
        return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
      }
  },
  65367: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    const ei = 1e3;

    function Ri(ii, ui) {
      const Ui = performance.now() + ii;
      return 0 !== ui && Math.abs(Ui - ui) < ei ? ui : Ui
    }
  },
  65374: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(2659),
      Ri = Ui(65353),
      Wi = Ui(1366);

    function mi(ii) {
      let {
        status: ui,
        cards: Ui
      } = ii;
      const mi = (0, ei.j)("localPlayerAlive");
      return (0, Ri.m)() ? null : (0, Wi.jsxs)(Wi.Fragment, {
        children: [ui, mi && Ui]
      })
    }
  },
  65376: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Oi,
      h: () => Ti,
      j: () => di,
      n: () => ti
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1845),
      li = Ui(1557),
      Gi = Ui(6929),
      Ii = Ui(1390),
      vi = Ui(42359),
      Si = Ui(1148),
      Pi = Ui(22),
      Di = Ui(1470),
      Zi = Ui(31),
      Xi = Ui(65385),
      Qi = Ui(65399),
      zi = Ui(1366);
    const Yi = 10;

    function di(ii) {
      let {
        waiting: ui,
        waitingFor: Ui,
        startsAt: Ri,
        lead: Wi,
        children: mi
      } = ii;
      const [vi, Di] = (0, ei.useState)(null), [Yi, di] = (0, ei.useState)(null), {
        isTouchScreen: Oi
      } = (0, Pi.j)(["isTouchScreen"]), ti = (0, Si.n)(Ii.v) && Oi, {
        top: Ti,
        belowToasts: qi
      } = (0, Gi.M)(vi, Yi, !1, ti);
      (0, Xi.d)(ti ? null : vi, Ti);
      const gi = null === qi ? Ti : Math.max(null !== Ti && void 0 !== Ti ? Ti : 0, qi);
      return (0, ei.useLayoutEffect)((() => {
        Zi.h.dS(Qi.d)
      }), [gi]), (0, zi.jsx)("div", {
        ref: di,
        className: "LobbyStatusContainer",
        style: null === gi ? void 0 : {
          top: gi
        },
        children: (0, zi.jsxs)("div", {
          ref: Di,
          className: "LobbyStatus",
          children: [(0, zi.jsx)(si, {
            waiting: ui,
            waitingFor: Ui,
            startsAt: Ri,
            lead: Wi
          }), void 0 !== mi && (0, zi.jsx)(li.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: mi
          })]
        })
      })
    }

    function si(ii) {
      let {
        waiting: ui,
        waitingFor: Ui,
        startsAt: ei,
        lead: Ri
      } = ii;
      const {
        t: mi
      } = (0, Di.H)(), Gi = (0, vi.h)(ui ? 0 : ei);
      return (0, zi.jsxs)(li.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Ri && (0, zi.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Ri
        }), ui && (0, zi.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Ui ? mi("clientGameLobby:waiting") : mi(1 === Ui ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Ui
          })
        }), !ui && (0, zi.jsxs)(zi.Fragment, {
          children: [(0, zi.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: mi("clientGameLobby:startingIn")
          }), (0, zi.jsx)("span", {
            className: Wi()("LobbyCountdownTime", {
              Soon: Gi < Yi
            }),
            children: (0, vi.d)(Gi)
          })]
        })]
      })
    }

    function Oi(ii) {
      let {
        count: ui,
        cap: Ui,
        mine: ei,
        style: Ri,
        label: mi,
        className: li,
        title: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Di.H)();
      return (0, zi.jsxs)("span", {
        className: Wi()("LobbyPad", li, {
          Mine: ei,
          Full: ui >= Ui
        }),
        style: Ri,
        title: Gi,
        children: [mi, (0, zi.jsx)("span", {
          className: "LobbyPadCount",
          children: Ii("clientGameLobby:teamCount", {
            count: ui,
            cap: Ui
          })
        })]
      })
    }

    function ti(ii) {
      let {
        onPad: ui
      } = ii;
      const {
        t: Ui
      } = (0, Di.H)(), {
        isTouchScreen: ei
      } = (0, Pi.j)(["isTouchScreen"]);
      return (0, zi.jsx)("span", {
        className: "LobbyTeamHint",
        children: Ui(ei ? "clientGameLobby:teamHintTouch" : ui ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ti(ii) {
      let {
        count: ui,
        max: Ui
      } = ii;
      const {
        t: ei
      } = (0, Di.H)();
      return (0, zi.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, zi.jsx)(mi.e, {
          name: "user-group"
        }), ei("clientGameLobby:players", {
          count: ui,
          max: Ui
        })]
      })
    }
  },
  65399: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      e: () => zi
    });
    var ei = Ui(80),
      Ri = Ui(4681),
      Wi = Ui(2795),
      mi = Ui(6713),
      li = Ui(1390),
      Gi = Ui(31);
    const Ii = "lobbyStatusMoved",
      vi = 4,
      Si = 1e3,
      Pi = [".LobbyStatus"],
      Di = [...Pi, ".ChatIconWrapper", ".ChatInputWrapper"],
      Zi = [...Di, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xi = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Qi = [...Xi, ".HotBarContainer.Touch .TouchInventoryKey"];

    function zi(ii, ui) {
      const [Ui, zi] = (0, ei.useState)(null);
      return (0, ei.useLayoutEffect)((() => {
        if (!ii) return;
        const Ui = () => {
          const Ui = ii.getBoundingClientRect(),
            ei = ii => [...document.querySelectorAll(ii.join(","))].flatMap((ii => {
              const ui = ii.getBoundingClientRect(),
                ei = (ui.left + ui.right) / 2,
                Ri = (0, Wi.e)(ii) && !ii.closest(".HudPreviewStage");
              return ui.width > 0 && ui.height > 0 && ei > Ui.left && ei < Ui.right && Ri ? [ui] : []
            })),
            Ri = ui && matchMedia("(orientation: portrait)").matches,
            mi = ui && ((0, li.v)(window.innerWidth, window.innerHeight) || matchMedia(li.e).matches);
          let Gi = Ri ? Di : Pi;
          mi && (Gi = Zi);
          let Ii = 0;
          for (const ii of ei(Gi)) Ii = Math.max(Ii, ii.bottom);
          let Si = Ri && !mi ? window.innerHeight / 2 : window.innerHeight;
          for (const ii of ei(mi ? Xi : Qi)) Si = Math.min(Si, ii.top);
          const Yi = {
            top: Ii + vi,
            bottom: Math.max(Ii + vi, Si - vi)
          };
          zi((ii => (null === ii || void 0 === ii ? void 0 : ii.top) === Yi.top && ii.bottom === Yi.bottom ? ii : Yi))
        };
        let ei = 0;
        const Yi = () => {
          cancelAnimationFrame(ei), ei = requestAnimationFrame(Ui)
        };
        Ui();
        const di = setInterval(Ui, Si);
        window.addEventListener("resize", Yi);
        const si = [(0, Gi.k)(Ri.f, Yi), (0, Gi.k)(mi.d, Yi), (0, Gi.k)(Ii, Yi)];
        return () => {
          clearInterval(di), cancelAnimationFrame(ei), window.removeEventListener("resize", Yi);
          for (const ii of si) ii()
        }
      }), [ii, ui]), Ui
    }
  },
  65353: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      h: () => Qi,
      k: () => Xi,
      l: () => Di,
      m: () => Zi,
      p: () => Si
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(2659),
      li = Ui(4460),
      Gi = Ui(1557),
      Ii = Ui(1537),
      vi = Ui(1366);

    function Si() {
      const ii = (0, mi.j)("hiddenPlayerNames");
      return (0, ei.useCallback)((ui => "" === ui ? "" : (0, Ii.i)(ui, ii)), [ii])
    }

    function Pi(ii) {
      var ui;
      let {
        playerId: Ui
      } = ii;
      const ei = null === (ui = (0, mi.j)("players").byId[Ui]) || void 0 === ui ? void 0 : ui.cosmetics;
      return (0, vi.jsx)(li.b, {
        cosmetics: null !== ei && void 0 !== ei ? ei : {}
      })
    }

    function Di() {
      return (0, mi.i)("players", (ii => ii.localId))
    }

    function Zi() {
      return (0, mi.i)("connectedGame", (ii => ii.replay))
    }

    function Xi(ii) {
      let {
        icon: ui,
        value: Ui,
        label: ei,
        gold: Ri = !1,
        surface: mi
      } = ii;
      return (0, vi.jsxs)(Gi.e, {
        level: 2,
        surface: mi,
        className: "MatchStat",
        children: [(0, vi.jsxs)("b", {
          className: Wi()("FullyFancyText", {
            Gold: Ri
          }),
          children: [ui, Ui]
        }), (0, vi.jsx)("span", {
          className: "SmallTextBold",
          children: ei
        })]
      })
    }

    function Qi(ii) {
      let {
        children: ui
      } = ii;
      return (0, vi.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ui
      })
    }
  },
  65394: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(80),
      Ri = Ui(6929),
      Wi = Ui(31),
      mi = Ui(2365);

    function li(ii, ui, Ui, li) {
      const Gi = (0, ei.useRef)(li);
      Gi.current = li, (0, ei.useLayoutEffect)((() => {
        if (!ii) return;
        const {
          offsetVar: ui,
          gapRem: ei,
          find: li,
          watch: Ii
        } = Ui, vi = ii => {
          const Ui = null === ii ? "" : `${ii}px`;
          document.body.style.getPropertyValue(ui) !== Ui && (document.body.style.setProperty(ui, Ui), Wi.h.dS(Ri.d))
        }, Si = new ResizeObserver((() => {
          Di()
        }));
        Si.observe(ii);
        let Pi = [];
        const Di = () => {
          var ui;
          (() => {
            const ii = [Ri.g, ...void 0 === Ii ? [] : [Ii]].map((ii => document.querySelector(ii))).filter((ii => null !== ii));
            Pi = (0, Ri.E)(Si, Pi, ii)
          })();
          const Ui = ii.getBoundingClientRect(),
            Wi = li(Ui);
          if (null === (ui = Gi.current) || void 0 === ui || ui.call(Gi, Wi ? {
              part: Wi,
              rect: Ui
            } : null), !Wi) return void vi(null);
          const Di = ei * (0, mi.getRemInPx)(),
            Zi = Wi.getBoundingClientRect().top - parseFloat(getComputedStyle(Wi).marginTop);
          vi(Math.max(Math.ceil(Di), Math.ceil(Ui.bottom + Ri.l - Zi)))
        };
        Di(), window.addEventListener("resize", Di);
        const Zi = setInterval(Di, Ri.c);
        return () => {
          var ii;
          clearInterval(Zi), Si.disconnect(), window.removeEventListener("resize", Di), vi(null), null === (ii = Gi.current) || void 0 === ii || ii.call(Gi, null)
        }
      }), [ii, ui, Ui])
    }
  },
  65385: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(6929),
      Ri = Ui(65394);
    const Wi = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ii => {
        const ui = document.querySelector(ei.h);
        return ui && (0, ei.F)(ui, ii) ? ui : null
      },
      watch: ei.h
    };

    function mi(ii, ui, Ui) {
      (0, Ri.b)(ii, ui, Wi, Ui && (ii => {
        Ui(null !== ii && (0, ei.I)(ii.part, ii.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);