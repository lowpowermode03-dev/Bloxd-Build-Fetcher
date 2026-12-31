export const id = 231;
export const ids = [231];
export const modules = {
  43370: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => CU,
      e: () => nU,
      g: () => TU,
      j: () => AU,
      k: () => rU,
      l: () => bU
    });
    var EU = aU(40325),
      cU = aU(5128),
      XU = aU(5131),
      dU = aU(13782),
      HU = aU(2010),
      sU = aU(3955),
      hU = aU(76),
      DU = aU(89),
      vU = aU(1455);

    function AU() {
      var UU;
      return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
        children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function nU(UU) {
      var pU;
      let {
        show: aU
      } = UU;
      (0, HU.e)(cU.h, (0, cU.B)());
      const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
      return (0, hU.useEffect)((() => {
        var UU;
        aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
      }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
        showing: aU,
        globallyUniqueKey: "clientGameMenu",
        children: null === sU || void 0 === sU ? void 0 : sU.content
      })
    }
    const MU = new Map;

    function KU(UU) {
      let pU = MU.get(UU);
      return pU || (pU = new sU.b, MU.set(UU, pU)), pU
    }

    function VU(UU) {
      let {
        placement: pU = "bottom"
      } = UU;
      const aU = (0, hU.useRef)(null);
      return (0, hU.useLayoutEffect)((() => KU(pU).claim(aU.current)), [pU]), (0, vU.jsx)("div", {
        ref: aU,
        id: `clientGameHud-${pU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      return (0, sU.d)(KU(UU))
    }

    function CU(UU) {
      let {
        children: pU,
        placement: aU = "bottom"
      } = UU;
      const EU = bU(aU);
      return EU ? (0, DU.createPortal)(pU, EU) : null
    }
    const rU = new sU.b;

    function TU() {
      const UU = (0, sU.d)(rU);
      return (0, vU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, vU.jsx)(VU, {
          placement: "topCentre"
        })
      })
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  43388: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      d: () => cU,
      g: () => XU
    });
    var EU = aU(76);

    function cU(UU) {
      return HU(UU, sU)
    }

    function XU(UU) {
      return HU(UU, hU)
    }

    function dU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function HU(UU, pU) {
      const [, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (0 === UU) return;
        const EU = window.setInterval((() => {
          const EU = pU(UU);
          aU((pU => (null === pU || void 0 === pU ? void 0 : pU.endsAt) === UU && pU.value === EU ? pU : {
            endsAt: UU,
            value: EU
          }))
        }), 250);
        return () => {
          window.clearInterval(EU)
        }
      }), [UU, pU]), pU(UU)
    }

    function sU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function hU(UU) {
      return Math.max(0, Math.ceil(sU(UU)))
    }
  },
  13782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => cU
    });
    let EU = null;
    const cU = function(UU) {
        const pU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EU = pU, () => {
          EU === pU && (EU = null)
        }
      },
      XU = () => {
        var UU;
        return null !== (UU = EU) && void 0 !== UU && UU.canCycle() ? EU.cycle : null
      }
  },
  66706: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    const EU = 1e3;

    function cU(UU, pU) {
      const aU = performance.now() + UU;
      return 0 !== pU && Math.abs(aU - pU) < EU ? pU : aU
    }
  },
  66714: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(2820),
      cU = aU(66694),
      XU = aU(1455);

    function dU(UU) {
      let {
        status: pU,
        cards: aU
      } = UU;
      const dU = (0, EU.l)("localPlayerAlive");
      return (0, cU.q)() ? null : (0, XU.jsxs)(XU.Fragment, {
        children: [pU, dU && aU]
      })
    }
  },
  66717: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => fU,
      g: () => qU,
      j: () => rU,
      l: () => WU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1932),
      HU = aU(1651),
      sU = aU(7462),
      hU = aU(1473),
      DU = aU(43388),
      vU = aU(1199),
      AU = aU(28),
      nU = aU(1609),
      MU = aU(31),
      KU = aU(66721),
      VU = aU(66732),
      bU = aU(1455);
    const CU = 10;

    function rU(UU) {
      let {
        waiting: pU,
        waitingFor: aU,
        startsAt: cU,
        lead: XU,
        children: dU
      } = UU;
      const [DU, nU] = (0, EU.useState)(null), [CU, rU] = (0, EU.useState)(null), {
        isTouchScreen: fU
      } = (0, AU.o)(["isTouchScreen"]), WU = (0, vU.m)(hU.v) && fU, {
        top: qU,
        belowToasts: lU
      } = (0, sU.N)(DU, CU, !1, WU);
      (0, KU.e)(WU ? null : DU, qU);
      const RU = null === lU ? qU : Math.max(null !== qU && void 0 !== qU ? qU : 0, lU);
      return (0, EU.useLayoutEffect)((() => {
        MU.n.Ov(VU.d)
      }), [RU]), (0, bU.jsx)("div", {
        ref: rU,
        className: "LobbyStatusContainer",
        style: null === RU ? void 0 : {
          top: RU
        },
        children: (0, bU.jsxs)("div", {
          ref: nU,
          className: "LobbyStatus",
          children: [(0, bU.jsx)(TU, {
            waiting: pU,
            waitingFor: aU,
            startsAt: cU,
            lead: XU
          }), void 0 !== dU && (0, bU.jsx)(HU.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: dU
          })]
        })
      })
    }

    function TU(UU) {
      let {
        waiting: pU,
        waitingFor: aU,
        startsAt: EU,
        lead: cU
      } = UU;
      const {
        t: dU
      } = (0, nU.J)(), sU = (0, DU.g)(pU ? 0 : EU);
      return (0, bU.jsxs)(HU.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== cU && (0, bU.jsx)("span", {
          className: "LobbyCountdownLead",
          children: cU
        }), pU && (0, bU.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === aU ? dU("clientGameLobby:waiting") : dU(1 === aU ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: aU
          })
        }), !pU && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: dU("clientGameLobby:startingIn")
          }), (0, bU.jsx)("span", {
            className: XU()("LobbyCountdownTime", {
              Soon: sU < CU
            }),
            children: (0, DU.c)(sU)
          })]
        })]
      })
    }

    function fU(UU) {
      let {
        count: pU,
        cap: aU,
        mine: EU,
        style: cU,
        label: dU,
        className: HU,
        title: sU
      } = UU;
      const {
        t: hU
      } = (0, nU.J)();
      return (0, bU.jsxs)("span", {
        className: XU()("LobbyPad", HU, {
          Mine: EU,
          Full: pU >= aU
        }),
        style: cU,
        title: sU,
        children: [dU, (0, bU.jsx)("span", {
          className: "LobbyPadCount",
          children: hU("clientGameLobby:teamCount", {
            count: pU,
            cap: aU
          })
        })]
      })
    }

    function WU(UU) {
      let {
        onPad: pU
      } = UU;
      const {
        t: aU
      } = (0, nU.J)(), {
        isTouchScreen: EU
      } = (0, AU.o)(["isTouchScreen"]);
      return (0, bU.jsx)("span", {
        className: "LobbyTeamHint",
        children: aU(EU ? "clientGameLobby:teamHintTouch" : pU ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function qU(UU) {
      let {
        count: pU,
        max: aU
      } = UU;
      const {
        t: EU
      } = (0, nU.J)();
      return (0, bU.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bU.jsx)(dU.d, {
          name: "user-group"
        }), EU("clientGameLobby:players", {
          count: pU,
          max: aU
        })]
      })
    }
  },
  66732: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => rU
    });
    var EU = aU(76),
      cU = aU(5271),
      XU = aU(2938),
      dU = aU(7209),
      HU = aU(4855),
      sU = aU(7462),
      hU = aU(1473),
      DU = aU(31);
    const vU = "lobbyStatusMoved",
      AU = 4,
      nU = 1e3,
      MU = [".LobbyStatus"],
      KU = [...MU, ".ChatIconWrapper", ".ChatInputWrapper"],
      VU = [...KU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      bU = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      CU = [...bU, ".HotBarContainer.Touch .TouchInventoryKey"];

    function rU(UU, pU) {
      const [aU, rU] = (0, EU.useState)(null), TU = (0, EU.useRef)(!1);
      TU.current = null !== aU;
      const fU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        if (!UU) return;
        let aU = !1;
        const EU = () => {
            const pU = document.querySelector(sU.k);
            return TU.current && null !== pU && (0, sU.G)(pU, UU.getBoundingClientRect(), AU)
          },
          WU = () => {
            const UU = document.querySelector(sU.k),
              pU = UU && (0, sU.F)(UU);
            return aU = null !== pU && (aU || EU()), aU ? pU : null
          };
        let qU = [];
        const lU = () => {
          var aU;
          qU = (0, sU.y)(PU, qU, [...document.querySelectorAll(`${sU.i}, ${sU.k}`)]);
          const EU = UU.getBoundingClientRect(),
            cU = UU => [...document.querySelectorAll(UU.join(","))].flatMap((UU => {
              const pU = UU.getBoundingClientRect(),
                aU = (pU.left + pU.right) / 2,
                cU = (0, XU.b)(UU) && !UU.closest(".HudPreviewStage");
              return pU.width > 0 && pU.height > 0 && aU > EU.left && aU < EU.right && cU ? [pU] : []
            })),
            dU = pU && matchMedia("(orientation: portrait)").matches,
            HU = pU && ((0, hU.v)(window.innerWidth, window.innerHeight) || matchMedia(hU.c).matches);
          let DU = dU ? KU : MU;
          HU && (DU = VU);
          let vU = null !== (aU = WU()) && void 0 !== aU ? aU : 0;
          for (const UU of cU(DU)) vU = Math.max(vU, UU.bottom);
          let nU = dU && !HU ? window.innerHeight / 2 : window.innerHeight;
          for (const UU of cU(HU ? bU : CU)) nU = Math.min(nU, UU.top);
          const TU = {
            top: vU + AU,
            bottom: Math.max(vU + AU, nU - AU)
          };
          rU((UU => (null === UU || void 0 === UU ? void 0 : UU.top) === TU.top && UU.bottom === TU.bottom ? UU : TU))
        };
        let RU = 0;
        const FU = () => {
            cancelAnimationFrame(RU), RU = requestAnimationFrame(lU)
          },
          PU = new ResizeObserver(FU);
        lU(), fU.current = () => {
          !aU && EU() && lU()
        };
        const IU = (0, HU.d)(nU, lU),
          ZU = (0, HU.k)(FU),
          xU = [(0, DU.o)(cU.c, FU), (0, DU.o)(dU.d, FU), (0, DU.o)(vU, FU), (0, DU.o)(sU.f, FU)];
        return () => {
          fU.current = null, PU.disconnect(), IU(), cancelAnimationFrame(RU), ZU();
          for (const UU of xU) UU()
        }
      }), [UU, pU]), (0, EU.useLayoutEffect)((() => {
        var UU;
        null === (UU = fU.current) || void 0 === UU || UU.call(fU)
      }), [aU]), aU
    }
  },
  66694: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      i: () => VU,
      j: () => KU,
      m: () => nU,
      q: () => MU,
      u: () => vU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2820),
      HU = aU(3787),
      sU = aU(1651),
      hU = aU(1639),
      DU = aU(1455);

    function vU() {
      const UU = (0, dU.l)("hiddenPlayerNames");
      return (0, EU.useCallback)((pU => "" === pU ? "" : (0, hU.d)(pU, UU)), [UU])
    }

    function AU(UU) {
      var pU;
      let {
        playerId: aU
      } = UU;
      const EU = null === (pU = (0, dU.l)("players").byId[aU]) || void 0 === pU ? void 0 : pU.cosmetics;
      return (0, DU.jsx)(HU.e, {
        cosmetics: null !== EU && void 0 !== EU ? EU : {}
      })
    }

    function nU() {
      return (0, dU.j)("players", (UU => UU.localId))
    }

    function MU() {
      return (0, dU.j)("connectedGame", (UU => UU.replay))
    }

    function KU(UU) {
      let {
        icon: pU,
        value: aU,
        label: EU,
        gold: cU = !1,
        surface: dU
      } = UU;
      return (0, DU.jsxs)(sU.e, {
        level: 2,
        surface: dU,
        className: "MatchStat",
        children: [(0, DU.jsxs)("b", {
          className: XU()("FullyFancyText", {
            Gold: cU
          }),
          children: [pU, aU]
        }), (0, DU.jsx)("span", {
          className: "SmallTextBold",
          children: EU
        })]
      })
    }

    function VU(UU) {
      let {
        children: pU
      } = UU;
      return (0, DU.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: pU
      })
    }
  },
  66725: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(76),
      cU = aU(7462),
      XU = aU(31),
      dU = aU(2485),
      HU = aU(4855);

    function sU(UU, pU, aU, sU) {
      const hU = (0, EU.useRef)(sU);
      hU.current = sU, (0, EU.useLayoutEffect)((() => {
        if (!UU) return;
        const {
          offsetVar: pU,
          gapRem: EU,
          find: sU,
          watch: DU
        } = aU, vU = UU => {
          const aU = null === UU ? "" : `${UU}px`;
          document.body.style.getPropertyValue(pU) !== aU && (document.body.style.setProperty(pU, aU), XU.n.Ov(cU.f))
        }, AU = new ResizeObserver((() => {
          KU()
        }));
        AU.observe(UU);
        let nU = [];
        const MU = () => {
            const UU = [cU.i, ...void 0 === DU ? [] : [DU]].map((UU => document.querySelector(UU))).filter((UU => null !== UU));
            nU = (0, cU.y)(AU, nU, UU)
          },
          KU = () => {
            var pU;
            MU();
            const aU = UU.getBoundingClientRect(),
              XU = sU(aU);
            if (null === (pU = hU.current) || void 0 === pU || pU.call(hU, XU ? {
                part: XU,
                rect: aU
              } : null), !XU) return void vU(null);
            const HU = EU * (0, dU.getRemInPx)(),
              DU = XU.getBoundingClientRect().top - parseFloat(getComputedStyle(XU).marginTop);
            vU(Math.max(Math.ceil(HU), Math.ceil(aU.bottom + cU.n - DU)))
          };
        KU();
        const VU = (0, HU.k)(KU),
          bU = (0, HU.d)(cU.d, KU);
        return () => {
          var UU;
          bU(), AU.disconnect(), VU(), vU(null), null === (UU = hU.current) || void 0 === UU || UU.call(hU, null)
        }
      }), [UU, pU, aU])
    }
  },
  66721: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(7462),
      cU = aU(66725);
    const XU = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: UU => {
        const pU = document.querySelector(EU.k);
        return pU && (0, EU.B)(pU, UU) ? pU : null
      },
      watch: EU.k
    };

    function dU(UU, pU, aU) {
      (0, cU.d)(UU, pU, XU, aU && (UU => {
        aU(null !== UU && (0, EU.I)(UU.part, UU.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);