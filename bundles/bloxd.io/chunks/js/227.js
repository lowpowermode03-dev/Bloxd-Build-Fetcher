export const id = 227;
export const ids = [227];
export const modules = {
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  42908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      return yZ(ZZ, rZ)
    }

    function GZ(ZZ) {
      return yZ(ZZ, NZ)
    }

    function pZ(ZZ) {
      return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
    }

    function yZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (0 === ZZ) return;
        const aZ = window.setInterval((() => {
          const aZ = fZ(ZZ);
          QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
            endsAt: ZZ,
            value: aZ
          }))
        }), 250);
        return () => {
          window.clearInterval(aZ)
        }
      }), [ZZ, fZ]), fZ(ZZ)
    }

    function rZ(ZZ) {
      return (ZZ - performance.now()) / 1e3
    }

    function NZ(ZZ) {
      return Math.max(0, Math.ceil(rZ(ZZ)))
    }
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  66083: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    const aZ = 1e3;

    function sZ(ZZ, fZ) {
      const QZ = performance.now() + ZZ;
      return 0 !== fZ && Math.abs(QZ - fZ) < aZ ? fZ : QZ
    }
  },
  66087: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(2696),
      sZ = QZ(66072),
      GZ = QZ(1395);

    function pZ(ZZ) {
      let {
        status: fZ,
        cards: QZ
      } = ZZ;
      const pZ = (0, aZ.i)("localPlayerAlive");
      return (0, sZ.p)() ? null : (0, GZ.jsxs)(GZ.Fragment, {
        children: [fZ, pZ && QZ]
      })
    }
  },
  66091: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => JZ,
      h: () => bZ,
      i: () => oZ,
      m: () => cZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1829),
      yZ = QZ(1581),
      rZ = QZ(7076),
      NZ = QZ(1415),
      gZ = QZ(42908),
      IZ = QZ(1167),
      CZ = QZ(20),
      KZ = QZ(1509),
      vZ = QZ(23),
      uZ = QZ(66098),
      qZ = QZ(66116),
      zZ = QZ(1395);
    const hZ = 10;

    function oZ(ZZ) {
      let {
        waiting: fZ,
        waitingFor: QZ,
        startsAt: sZ,
        lead: GZ,
        children: pZ
      } = ZZ;
      const [gZ, KZ] = (0, aZ.useState)(null), [hZ, oZ] = (0, aZ.useState)(null), {
        isTouchScreen: JZ
      } = (0, CZ.p)(["isTouchScreen"]), cZ = (0, IZ.o)(NZ.r) && JZ, {
        top: bZ,
        belowToasts: AZ
      } = (0, rZ.$)(gZ, hZ, !1, cZ);
      (0, uZ.d)(cZ ? null : gZ, bZ);
      const WZ = null === AZ ? bZ : Math.max(null !== bZ && void 0 !== bZ ? bZ : 0, AZ);
      return (0, aZ.useLayoutEffect)((() => {
        vZ.l.jI(qZ.c)
      }), [WZ]), (0, zZ.jsx)("div", {
        ref: oZ,
        className: "LobbyStatusContainer",
        style: null === WZ ? void 0 : {
          top: WZ
        },
        children: (0, zZ.jsxs)("div", {
          ref: KZ,
          className: "LobbyStatus",
          children: [(0, zZ.jsx)(nZ, {
            waiting: fZ,
            waitingFor: QZ,
            startsAt: sZ,
            lead: GZ
          }), void 0 !== pZ && (0, zZ.jsx)(yZ.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: pZ
          })]
        })
      })
    }

    function nZ(ZZ) {
      let {
        waiting: fZ,
        waitingFor: QZ,
        startsAt: aZ,
        lead: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, KZ.J)(), rZ = (0, gZ.h)(fZ ? 0 : aZ);
      return (0, zZ.jsxs)(yZ.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== sZ && (0, zZ.jsx)("span", {
          className: "LobbyCountdownLead",
          children: sZ
        }), fZ && (0, zZ.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === QZ ? pZ("clientGameLobby:waiting") : pZ(1 === QZ ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: QZ
          })
        }), !fZ && (0, zZ.jsxs)(zZ.Fragment, {
          children: [(0, zZ.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: pZ("clientGameLobby:startingIn")
          }), (0, zZ.jsx)("span", {
            className: GZ()("LobbyCountdownTime", {
              Soon: rZ < hZ
            }),
            children: (0, gZ.d)(rZ)
          })]
        })]
      })
    }

    function JZ(ZZ) {
      let {
        count: fZ,
        cap: QZ,
        mine: aZ,
        style: sZ,
        label: pZ,
        className: yZ,
        title: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, KZ.J)();
      return (0, zZ.jsxs)("span", {
        className: GZ()("LobbyPad", yZ, {
          Mine: aZ,
          Full: fZ >= QZ
        }),
        style: sZ,
        title: rZ,
        children: [pZ, (0, zZ.jsx)("span", {
          className: "LobbyPadCount",
          children: NZ("clientGameLobby:teamCount", {
            count: fZ,
            cap: QZ
          })
        })]
      })
    }

    function cZ(ZZ) {
      let {
        onPad: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, KZ.J)(), {
        isTouchScreen: aZ
      } = (0, CZ.p)(["isTouchScreen"]);
      return (0, zZ.jsx)("span", {
        className: "LobbyTeamHint",
        children: QZ(aZ ? "clientGameLobby:teamHintTouch" : fZ ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function bZ(ZZ) {
      let {
        count: fZ,
        max: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, KZ.J)();
      return (0, zZ.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, zZ.jsx)(pZ.d, {
          name: "user-group"
        }), aZ("clientGameLobby:players", {
          count: fZ,
          max: QZ
        })]
      })
    }
  },
  66116: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      d: () => hZ
    });
    var aZ = QZ(74),
      sZ = QZ(4719),
      GZ = QZ(2828),
      pZ = QZ(6829),
      yZ = QZ(7076),
      rZ = QZ(1415),
      NZ = QZ(23);
    const gZ = "lobbyStatusMoved",
      IZ = 4,
      CZ = 1e3,
      KZ = [".LobbyStatus"],
      vZ = [...KZ, ".ChatIconWrapper", ".ChatInputWrapper"],
      uZ = [...vZ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qZ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      zZ = [...qZ, ".HotBarContainer.Touch .TouchInventoryKey"];

    function hZ(ZZ, fZ) {
      const [QZ, hZ] = (0, aZ.useState)(null), oZ = (0, aZ.useRef)(!1);
      oZ.current = null !== QZ;
      const nZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => {
        if (!ZZ) return;
        let QZ = !1;
        const aZ = () => {
          const fZ = document.querySelector(yZ.n);
          return oZ.current && null !== fZ && (0, yZ.R)(fZ, ZZ.getBoundingClientRect(), IZ)
        };
        let JZ = [];
        const cZ = () => {
          var sZ;
          JZ = (0, yZ.J)(WZ, JZ, [...document.querySelectorAll(`${yZ.m}, ${yZ.n}`)]);
          const pZ = ZZ.getBoundingClientRect(),
            NZ = ZZ => [...document.querySelectorAll(ZZ.join(","))].flatMap((ZZ => {
              const fZ = ZZ.getBoundingClientRect(),
                QZ = (fZ.left + fZ.right) / 2,
                aZ = (0, GZ.c)(ZZ) && !ZZ.closest(".HudPreviewStage");
              return fZ.width > 0 && fZ.height > 0 && QZ > pZ.left && QZ < pZ.right && aZ ? [fZ] : []
            })),
            gZ = fZ && matchMedia("(orientation: portrait)").matches,
            CZ = fZ && ((0, rZ.r)(window.innerWidth, window.innerHeight) || matchMedia(rZ.d).matches);
          let oZ = gZ ? vZ : KZ;
          CZ && (oZ = uZ);
          let nZ = null !== (sZ = (() => {
            const ZZ = document.querySelector(yZ.n),
              fZ = ZZ && (0, yZ.P)(ZZ);
            return QZ = null !== fZ && (QZ || aZ()), QZ ? fZ : null
          })()) && void 0 !== sZ ? sZ : 0;
          for (const ZZ of NZ(oZ)) nZ = Math.max(nZ, ZZ.bottom);
          let cZ = gZ && !CZ ? window.innerHeight / 2 : window.innerHeight;
          for (const ZZ of NZ(CZ ? qZ : zZ)) cZ = Math.min(cZ, ZZ.top);
          const bZ = {
            top: nZ + IZ,
            bottom: Math.max(nZ + IZ, cZ - IZ)
          };
          hZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.top) === bZ.top && ZZ.bottom === bZ.bottom ? ZZ : bZ))
        };
        let bZ = 0;
        const AZ = () => {
            cancelAnimationFrame(bZ), bZ = requestAnimationFrame(cZ)
          },
          WZ = new ResizeObserver(AZ);
        cZ(), nZ.current = () => {
          !QZ && aZ() && cZ()
        };
        const SZ = setInterval(cZ, CZ);
        window.addEventListener("resize", AZ);
        const LZ = [(0, NZ.p)(sZ.f, AZ), (0, NZ.p)(pZ.c, AZ), (0, NZ.p)(gZ, AZ), (0, NZ.p)(yZ.h, AZ)];
        return () => {
          nZ.current = null, WZ.disconnect(), clearInterval(SZ), cancelAnimationFrame(bZ), window.removeEventListener("resize", AZ);
          for (const ZZ of LZ) ZZ()
        }
      }), [ZZ, fZ]), (0, aZ.useLayoutEffect)((() => {
        var ZZ;
        null === (ZZ = nZ.current) || void 0 === ZZ || ZZ.call(nZ)
      }), [QZ]), QZ
    }
  },
  66072: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      f: () => qZ,
      i: () => uZ,
      l: () => KZ,
      p: () => vZ,
      q: () => IZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2696),
      yZ = QZ(4500),
      rZ = QZ(1581),
      NZ = QZ(1571),
      gZ = QZ(1395);

    function IZ() {
      const ZZ = (0, pZ.i)("hiddenPlayerNames");
      return (0, aZ.useCallback)((fZ => "" === fZ ? "" : (0, NZ.h)(fZ, ZZ)), [ZZ])
    }

    function CZ(ZZ) {
      var fZ;
      let {
        playerId: QZ
      } = ZZ;
      const aZ = null === (fZ = (0, pZ.i)("players").byId[QZ]) || void 0 === fZ ? void 0 : fZ.cosmetics;
      return (0, gZ.jsx)(yZ.d, {
        cosmetics: null !== aZ && void 0 !== aZ ? aZ : {}
      })
    }

    function KZ() {
      return (0, pZ.f)("players", (ZZ => ZZ.localId))
    }

    function vZ() {
      return (0, pZ.f)("connectedGame", (ZZ => ZZ.replay))
    }

    function uZ(ZZ) {
      let {
        icon: fZ,
        value: QZ,
        label: aZ,
        gold: sZ = !1,
        surface: pZ
      } = ZZ;
      return (0, gZ.jsxs)(rZ.d, {
        level: 2,
        surface: pZ,
        className: "MatchStat",
        children: [(0, gZ.jsxs)("b", {
          className: GZ()("FullyFancyText", {
            Gold: sZ
          }),
          children: [fZ, QZ]
        }), (0, gZ.jsx)("span", {
          className: "SmallTextBold",
          children: aZ
        })]
      })
    }

    function qZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, gZ.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: fZ
      })
    }
  },
  66107: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(7076),
      GZ = QZ(23),
      pZ = QZ(2333);

    function yZ(ZZ, fZ, QZ, yZ) {
      const rZ = (0, aZ.useRef)(yZ);
      rZ.current = yZ, (0, aZ.useLayoutEffect)((() => {
        if (!ZZ) return;
        const {
          offsetVar: fZ,
          gapRem: aZ,
          find: yZ,
          watch: NZ
        } = QZ, gZ = ZZ => {
          const QZ = null === ZZ ? "" : `${ZZ}px`;
          document.body.style.getPropertyValue(fZ) !== QZ && (document.body.style.setProperty(fZ, QZ), GZ.l.jI(sZ.h))
        }, IZ = new ResizeObserver((() => {
          KZ()
        }));
        IZ.observe(ZZ);
        let CZ = [];
        const KZ = () => {
          var fZ;
          (() => {
            const ZZ = [sZ.m, ...void 0 === NZ ? [] : [NZ]].map((ZZ => document.querySelector(ZZ))).filter((ZZ => null !== ZZ));
            CZ = (0, sZ.J)(IZ, CZ, ZZ)
          })();
          const QZ = ZZ.getBoundingClientRect(),
            GZ = yZ(QZ);
          if (null === (fZ = rZ.current) || void 0 === fZ || fZ.call(rZ, GZ ? {
              part: GZ,
              rect: QZ
            } : null), !GZ) return void gZ(null);
          const KZ = aZ * (0, pZ.getRemInPx)(),
            vZ = GZ.getBoundingClientRect().top - parseFloat(getComputedStyle(GZ).marginTop);
          gZ(Math.max(Math.ceil(KZ), Math.ceil(QZ.bottom + sZ.u - vZ)))
        };
        KZ(), window.addEventListener("resize", KZ);
        const vZ = setInterval(KZ, sZ.e);
        return () => {
          var ZZ;
          clearInterval(vZ), IZ.disconnect(), window.removeEventListener("resize", KZ), gZ(null), null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.call(rZ, null)
        }
      }), [ZZ, fZ, QZ])
    }
  },
  66098: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(7076),
      sZ = QZ(66107);
    const GZ = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: ZZ => {
        const fZ = document.querySelector(aZ.n);
        return fZ && (0, aZ.N)(fZ, ZZ) ? fZ : null
      },
      watch: aZ.n
    };

    function pZ(ZZ, fZ, QZ) {
      (0, sZ.c)(ZZ, fZ, GZ, QZ && (ZZ => {
        QZ(null !== ZZ && (0, aZ.V)(ZZ.part, ZZ.rect))
      }))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);