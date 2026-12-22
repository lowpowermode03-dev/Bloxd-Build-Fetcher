export const id = 149;
export const ids = [149];
export const modules = {
  38799: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(6877),
      SI = eI(1336);

    function fI(II) {
      let {
        locked: LI,
        children: eI
      } = II;
      const AI = (0, aI.useRef)(null),
        fI = (0, KI.g)(AI, "y");
      return (0, SI.jsx)("div", {
        ref: AI,
        className: XI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fI.before,
          CreateCustomLobbyBodyMoreBelow: fI.after
        }),
        "data-pad-ignore": LI || void 0,
        children: eI
      })
    }
  },
  42024: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      showFirstWorldSetupPopup: () => BI
    });
    eI(7831), eI(38784);
    var AI = eI(6925),
      XI = eI(73),
      aI = eI(3015),
      KI = eI(1438),
      SI = eI(1736),
      fI = eI(38799),
      GI = eI(1771),
      uI = eI(7835),
      yI = eI(1853),
      TI = eI(1559),
      HI = eI(2940),
      vI = eI(38790),
      cI = eI(6921),
      JI = eI(1336);

    function BI(II) {
      const LI = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      SI.NotificationProvider.showCustomPopup({
        body: eI => (0, JI.jsx)(hI, {
          flow: LI,
          close: eI,
          ...II
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          LI.requestClose("x")
        },
        dismiss: () => {
          LI.requestClose("back")
        },
        onClose: () => {
          LI.closed = !0, LI.requested || (0, cI.k)("none")
        }
      })
    }

    function hI(II) {
      let {
        flow: LI,
        close: eI,
        onCreating: SI,
        onCreated: BI,
        onFailedClosed: hI,
        join: pI
      } = II;
      const {
        t: zI
      } = (0, KI.C)(), [dI, CI] = (0, XI.useState)(AI.q), [wI, mI] = (0, XI.useState)(!1), [UI, sI] = (0, XI.useState)(!1), [WI, FI] = (0, XI.useState)(""), lI = (0, XI.useRef)(performance.now()), nI = (0, HI.c)();
      (0, XI.useEffect)((() => {
        (0, cI.o)()
      }), []);
      const DI = () => (performance.now() - lI.current) / 1e3,
        OI = II => ({
          isEnabled: () => dI.plugins[II],
          fW: LI => {
            (0, cI.m)({
              plugin: II,
              enabled: LI
            }), CI({
              ...dI,
              plugins: {
                ...dI.plugins,
                [II]: LI
              }
            })
          }
        }),
        MI = II => {
          (0, cI.g)(II, DI()), LI.requested = !0, sI(!0), SI(!0), FI(""), (0, cI.n)(dI), aI.e.createPersonalWorld(dI).then((II => {
            SI(!1);
            const AI = BI(II);
            !LI.closed && nI.current ? (eI(), pI(II)) : AI || (0, cI.k)("my")
          }), (II => {
            if (console.error("Failed to create personal world:", II), SI(!1), LI.requested = !1, LI.closed || !nI.current) return (0, cI.k)("none"), void hI(II);
            FI(II.message), sI(!1)
          }))
        };
      (0, XI.useLayoutEffect)((() => {
        LI.requestClose = II => {
          if (LI.requested || WI) return (0, cI.g)(II, DI()), void eI();
          MI(II)
        }
      }));
      const NI = (0, cI.d)(dI, zI);
      return (0, JI.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, JI.jsx)(TI.c, {
          children: zI("homePage:myWorld")
        }), (0, JI.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, JI.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: NI
          }), (0, JI.jsx)(yI.k, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: UI,
            onClick: () => {
              MI("play")
            },
            children: zI("general:play")
          }), WI && (0, JI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: WI
          }), (0, JI.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": wI,
            disabled: UI,
            onClick: () => {
              wI || (0, cI.h)(), mI(!wI)
            },
            children: [zI("general:customize"), (0, JI.jsx)(GI.d, {
              name: wI ? "caret-up" : "caret-down"
            })]
          })]
        }), wI && (0, JI.jsx)(fI.c, {
          locked: UI,
          children: (0, JI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, JI.jsx)(vI.e, {
              value: dI.defaultGamemode,
              onChange: II => {
                (0, AI.u)(II) && II !== dI.defaultGamemode && ((0, cI.m)({
                  defaultGamemode: II
                }), CI({
                  ...dI,
                  defaultGamemode: II
                }))
              },
              showAll: !1,
              disabled: UI
            }), (0, JI.jsx)(vI.g, {
              mapTypes: AI.e,
              value: dI.mapType,
              onChange: II => {
                (0, AI.y)(II) && II !== dI.mapType && ((0, cI.m)({
                  mapType: II
                }), CI({
                  ...dI,
                  mapType: II
                }))
              },
              showAll: !1,
              disabled: UI
            }), (0, JI.jsx)(uI.d, {
              callbacks: {
                dayNight: OI("dayNight"),
                fallDamage: OI("fallDamage"),
                survivalGuns: OI("survivalGuns")
              },
              disabled: UI,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7835: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(6925),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(1336);
    const GI = [...aI.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function uI(II) {
      const {
        disabled: LI,
        hideWrapper: eI
      } = II, {
        t: AI
      } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
        let [eI, AI] = II;
        return (0, fI.jsx)(yI, {
          plugin: eI,
          callbacks: AI,
          disabled: LI
        }, eI)
      }));
      return eI ? (0, fI.jsx)("div", {
        className: "PluginsGrid",
        children: XI
      }) : (0, fI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, fI.jsx)("div", {
          className: "SectionTitle",
          children: AI("worldBuilder:pluginsSection")
        }), (0, fI.jsx)(SI.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: XI
        })]
      })
    }

    function yI(II) {
      let {
        plugin: LI,
        callbacks: {
          isEnabled: eI,
          fW: AI
        },
        disabled: aI
      } = II;
      const {
        t: GI
      } = (0, KI.C)(), uI = eI();
      return (0, fI.jsxs)(SI.b, {
        level: 2,
        className: XI()("PluginCard", {
          PluginCardEnabled: uI,
          PluginCardDisabledForm: aI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": aI || void 0,
        onClick: () => {
          aI || AI(!uI)
        },
        children: [(0, fI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, fI.jsx)("img", {
            src: `/textures/games/classic/customGames/${LI}.png`,
            alt: LI
          })
        }), (0, fI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, fI.jsx)("div", {
            className: "PluginCardTitle",
            children: GI(TI[LI])
          }), (0, fI.jsx)("div", {
            className: "PluginCardDescription",
            children: GI(HI[LI])
          })]
        }), (0, fI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: GI(uI ? "general:on" : "general:off")
        })]
      })
    }
    const TI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      HI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38790: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      g: () => yI
    });
    var AI = eI(1533),
      XI = (eI(73), eI(1309)),
      aI = eI.n(XI),
      KI = eI(6925),
      SI = eI(435),
      fI = eI(1438),
      GI = eI(1336);

    function uI(II) {
      let {
        value: LI,
        onChange: eI,
        showAll: XI,
        disabled: uI = !1
      } = II;
      const {
        t: yI
      } = (0, fI.C)();
      return (0, GI.jsxs)("div", {
        className: aI()("BloxdForm GamemodeForm", {
          BasicOptions: !XI
        }),
        children: [(0, GI.jsx)("div", {
          className: "SectionTitle",
          children: yI("classic:defaultGamemode")
        }), (0, GI.jsx)(AI.b, {
          level: 2,
          className: "SectionBody",
          children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
            type: "button",
            className: aI()("WorldGamemode", {
              Selected: LI === II
            }),
            disabled: uI,
            onClick: () => {
              eI(II)
            },
            style: {
              "--background-image": `url(${SI.D[II]})`
            },
            children: SI.B[II]
          }, II) : null))
        })]
      })
    }

    function yI(II) {
      let {
        mapTypes: LI,
        value: eI,
        onChange: XI,
        showAll: uI,
        disabled: yI = !1,
        children: TI
      } = II;
      const {
        t: HI
      } = (0, fI.C)();
      return (0, GI.jsxs)("div", {
        className: aI()("BloxdForm MapTypeForm", {
          BasicOptions: !uI
        }),
        children: [(0, GI.jsx)("div", {
          className: "SectionTitle",
          children: HI("customLobby:mapType")
        }), (0, GI.jsx)(AI.b, {
          level: 2,
          className: "SectionBody",
          children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
            type: "button",
            className: aI()("MapType", {
              Selected: eI === II
            }),
            disabled: yI,
            onClick: () => {
              XI(II)
            },
            style: {
              "--background-image": `url(${SI.n[II]})`
            },
            children: SI.k[II]
          }, II) : null))
        }), TI]
      })
    }
  },
  7831: () => {},
  38784: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);