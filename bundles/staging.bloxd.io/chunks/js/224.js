export const id = 224;
export const ids = [224];
export const modules = {
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  42374: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => iV,
      j: () => lV
    });
    var kV = FV(76);

    function iV(VV) {
      return KV(VV, yV)
    }

    function lV(VV) {
      return KV(VV, IV)
    }

    function fV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function KV(VV, GV) {
      const [, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (0 === VV) return;
        const kV = window.setInterval((() => {
          const kV = GV(VV);
          FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
            endsAt: VV,
            value: kV
          }))
        }), 250);
        return () => {
          window.clearInterval(kV)
        }
      }), [VV, GV]), GV(VV)
    }

    function yV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function IV(VV) {
      return Math.max(0, Math.ceil(yV(VV)))
    }
  },
  12809: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      h: () => iV
    });
    let kV = null;
    const iV = function(VV) {
        const GV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kV = GV, () => {
          kV === GV && (kV = null)
        }
      },
      lV = () => {
        var VV;
        return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
      }
  },
  65278: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    const kV = 1e3;

    function iV(VV, GV) {
      const FV = performance.now() + VV;
      return 0 !== GV && Math.abs(FV - GV) < kV ? GV : FV
    }
  },
  65282: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(2696),
      iV = FV(65271),
      lV = FV(1444);

    function fV(VV) {
      let {
        status: GV,
        cards: FV
      } = VV;
      const fV = (0, kV.i)("localPlayerAlive");
      return (0, iV.o)() ? null : (0, lV.jsxs)(lV.Fragment, {
        children: [GV, fV && FV]
      })
    }
  },
  65290: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => OV,
      g: () => qV,
      j: () => wV,
      m: () => tV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1897),
      KV = FV(1649),
      yV = FV(6669),
      IV = FV(1463),
      dV = FV(42374),
      XV = FV(1186),
      MV = FV(21),
      LV = FV(1565),
      jV = FV(27),
      RV = FV(65299),
      eV = FV(65309),
      gV = FV(1444);
    const YV = 10;

    function wV(VV) {
      let {
        waiting: GV,
        waitingFor: FV,
        startsAt: iV,
        lead: lV,
        children: fV
      } = VV;
      const [dV, LV] = (0, kV.useState)(null), [YV, wV] = (0, kV.useState)(null), {
        isTouchScreen: OV
      } = (0, MV.l)(["isTouchScreen"]), tV = (0, XV.g)(IV.v) && OV, {
        top: qV,
        belowToasts: AV
      } = (0, yV.J)(dV, YV, !1, tV);
      (0, RV.e)(tV ? null : dV, qV);
      const TV = null === AV ? qV : Math.max(null !== qV && void 0 !== qV ? qV : 0, AV);
      return (0, kV.useLayoutEffect)((() => {
        jV.i.wX(eV.c)
      }), [TV]), (0, gV.jsx)("div", {
        ref: wV,
        className: "LobbyStatusContainer",
        style: null === TV ? void 0 : {
          top: TV
        },
        children: (0, gV.jsxs)("div", {
          ref: LV,
          className: "LobbyStatus",
          children: [(0, gV.jsx)(oV, {
            waiting: GV,
            waitingFor: FV,
            startsAt: iV,
            lead: lV
          }), void 0 !== fV && (0, gV.jsx)(KV.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: fV
          })]
        })
      })
    }

    function oV(VV) {
      let {
        waiting: GV,
        waitingFor: FV,
        startsAt: kV,
        lead: iV
      } = VV;
      const {
        t: fV
      } = (0, LV.D)(), yV = (0, dV.j)(GV ? 0 : kV);
      return (0, gV.jsxs)(KV.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== iV && (0, gV.jsx)("span", {
          className: "LobbyCountdownLead",
          children: iV
        }), GV && (0, gV.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === FV ? fV("clientGameLobby:waiting") : fV(1 === FV ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: FV
          })
        }), !GV && (0, gV.jsxs)(gV.Fragment, {
          children: [(0, gV.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: fV("clientGameLobby:startingIn")
          }), (0, gV.jsx)("span", {
            className: lV()("LobbyCountdownTime", {
              Soon: yV < YV
            }),
            children: (0, dV.d)(yV)
          })]
        })]
      })
    }

    function OV(VV) {
      let {
        count: GV,
        cap: FV,
        mine: kV,
        style: iV,
        label: fV,
        className: KV,
        title: yV
      } = VV;
      const {
        t: IV
      } = (0, LV.D)();
      return (0, gV.jsxs)("span", {
        className: lV()("LobbyPad", KV, {
          Mine: kV,
          Full: GV >= FV
        }),
        style: iV,
        title: yV,
        children: [fV, (0, gV.jsx)("span", {
          className: "LobbyPadCount",
          children: IV("clientGameLobby:teamCount", {
            count: GV,
            cap: FV
          })
        })]
      })
    }

    function tV(VV) {
      let {
        onPad: GV
      } = VV;
      const {
        t: FV
      } = (0, LV.D)(), {
        isTouchScreen: kV
      } = (0, MV.l)(["isTouchScreen"]);
      return (0, gV.jsx)("span", {
        className: "LobbyTeamHint",
        children: FV(kV ? "clientGameLobby:teamHintTouch" : GV ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function qV(VV) {
      let {
        count: GV,
        max: FV
      } = VV;
      const {
        t: kV
      } = (0, LV.D)();
      return (0, gV.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, gV.jsx)(fV.e, {
          name: "user-group"
        }), kV("clientGameLobby:players", {
          count: GV,
          max: FV
        })]
      })
    }
  },
  65309: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      e: () => gV
    });
    var kV = FV(76),
      iV = FV(4455),
      lV = FV(2830),
      fV = FV(6425),
      KV = FV(1463),
      yV = FV(27);
    const IV = "lobbyStatusMoved",
      dV = 4,
      XV = 1e3,
      MV = [".LobbyStatus"],
      LV = [...MV, ".ChatIconWrapper", ".ChatInputWrapper"],
      jV = [...LV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RV = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      eV = [...RV, ".HotBarContainer.Touch .TouchInventoryKey"];

    function gV(VV, GV) {
      const [FV, gV] = (0, kV.useState)(null);
      return (0, kV.useLayoutEffect)((() => {
        if (!VV) return;
        const FV = () => {
          const FV = VV.getBoundingClientRect(),
            kV = VV => [...document.querySelectorAll(VV.join(","))].flatMap((VV => {
              const GV = VV.getBoundingClientRect(),
                kV = (GV.left + GV.right) / 2,
                iV = (0, lV.e)(VV) && !VV.closest(".HudPreviewStage");
              return GV.width > 0 && GV.height > 0 && kV > FV.left && kV < FV.right && iV ? [GV] : []
            })),
            iV = GV && matchMedia("(orientation: portrait)").matches,
            fV = GV && ((0, KV.v)(window.innerWidth, window.innerHeight) || matchMedia(KV.e).matches);
          let yV = iV ? LV : MV;
          fV && (yV = jV);
          let IV = 0;
          for (const VV of kV(yV)) IV = Math.max(IV, VV.bottom);
          let XV = iV && !fV ? window.innerHeight / 2 : window.innerHeight;
          for (const VV of kV(fV ? RV : eV)) XV = Math.min(XV, VV.top);
          const YV = {
            top: IV + dV,
            bottom: Math.max(IV + dV, XV - dV)
          };
          gV((VV => (null === VV || void 0 === VV ? void 0 : VV.top) === YV.top && VV.bottom === YV.bottom ? VV : YV))
        };
        let kV = 0;
        const YV = () => {
          cancelAnimationFrame(kV), kV = requestAnimationFrame(FV)
        };
        FV();
        const wV = setInterval(FV, XV);
        window.addEventListener("resize", YV);
        const oV = [(0, yV.m)(iV.i, YV), (0, yV.m)(fV.c, YV), (0, yV.m)(IV, YV)];
        return () => {
          clearInterval(wV), cancelAnimationFrame(kV), window.removeEventListener("resize", YV);
          for (const VV of oV) VV()
        }
      }), [VV, GV]), FV
    }
  },
  65271: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      f: () => eV,
      i: () => RV,
      l: () => LV,
      o: () => jV,
      s: () => XV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(2696),
      KV = FV(4254),
      yV = FV(1649),
      IV = FV(1628),
      dV = FV(1444);

    function XV() {
      const VV = (0, fV.i)("hiddenPlayerNames");
      return (0, kV.useCallback)((GV => "" === GV ? "" : (0, IV.g)(GV, VV)), [VV])
    }

    function MV(VV) {
      var GV;
      let {
        playerId: FV
      } = VV;
      const kV = null === (GV = (0, fV.i)("players").byId[FV]) || void 0 === GV ? void 0 : GV.cosmetics;
      return (0, dV.jsx)(KV.d, {
        cosmetics: null !== kV && void 0 !== kV ? kV : {}
      })
    }

    function LV() {
      return (0, fV.g)("players", (VV => VV.localId))
    }

    function jV() {
      return (0, fV.g)("connectedGame", (VV => VV.replay))
    }

    function RV(VV) {
      let {
        icon: GV,
        value: FV,
        label: kV,
        gold: iV = !1,
        surface: fV
      } = VV;
      return (0, dV.jsxs)(yV.e, {
        level: 2,
        surface: fV,
        className: "MatchStat",
        children: [(0, dV.jsxs)("b", {
          className: lV()("FullyFancyText", {
            Gold: iV
          }),
          children: [GV, FV]
        }), (0, dV.jsx)("span", {
          className: "SmallTextBold",
          children: kV
        })]
      })
    }

    function eV(VV) {
      let {
        children: GV
      } = VV;
      return (0, dV.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: GV
      })
    }
  },
  65304: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(76),
      iV = FV(6669),
      lV = FV(27),
      fV = FV(2423);

    function KV(VV, GV, FV, KV) {
      const yV = (0, kV.useRef)(KV);
      yV.current = KV, (0, kV.useLayoutEffect)((() => {
        if (!VV) return;
        const {
          offsetVar: GV,
          gapRem: kV,
          find: KV,
          watch: IV
        } = FV, dV = VV => {
          const FV = null === VV ? "" : `${VV}px`;
          document.body.style.getPropertyValue(GV) !== FV && (document.body.style.setProperty(GV, FV), lV.i.wX(iV.d))
        }, XV = new ResizeObserver((() => {
          LV()
        }));
        XV.observe(VV);
        let MV = [];
        const LV = () => {
          var GV;
          (() => {
            const VV = [iV.h, ...void 0 === IV ? [] : [IV]].map((VV => document.querySelector(VV))).filter((VV => null !== VV));
            MV = (0, iV.A)(XV, MV, VV)
          })();
          const FV = VV.getBoundingClientRect(),
            lV = KV(FV);
          if (null === (GV = yV.current) || void 0 === GV || GV.call(yV, lV ? {
              part: lV,
              rect: FV
            } : null), !lV) return void dV(null);
          const LV = kV * (0, fV.getRemInPx)(),
            jV = lV.getBoundingClientRect().top - parseFloat(getComputedStyle(lV).marginTop);
          dV(Math.max(Math.ceil(LV), Math.ceil(FV.bottom + iV.n - jV)))
        };
        LV(), window.addEventListener("resize", LV);
        const jV = setInterval(LV, iV.b);
        return () => {
          var VV;
          clearInterval(jV), XV.disconnect(), window.removeEventListener("resize", LV), dV(null), null === (VV = yV.current) || void 0 === VV || VV.call(yV, null)
        }
      }), [VV, GV, FV])
    }
  },
  65299: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(6669),
      iV = FV(65304);
    const lV = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: VV => {
        const GV = document.querySelector(kV.k);
        return GV && (0, kV.B)(GV, VV) ? GV : null
      },
      watch: kV.k
    };

    function fV(VV, GV, FV) {
      (0, iV.d)(VV, GV, lV, FV && (VV => {
        FV(null !== VV && (0, kV.E)(VV.part, VV.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);