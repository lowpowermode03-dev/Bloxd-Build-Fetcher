export const id = 148;
export const ids = [148];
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
  42021: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      showFirstWorldSetupV2Popup: () => JI
    });
    eI(7831), eI(38784);
    var AI = eI(6925),
      XI = eI(73),
      aI = eI(3015),
      KI = eI(1438),
      SI = eI(1736),
      fI = eI(38799),
      GI = eI(7835),
      uI = eI(1853),
      yI = eI(1559),
      TI = eI(2940),
      HI = eI(38790),
      vI = eI(6921),
      cI = eI(1336);

    function JI(II) {
      const LI = {
        requested: !1,
        closed: !1
      };
      SI.NotificationProvider.showCustomPopup({
        body: eI => (0, cI.jsx)(BI, {
          flow: LI,
          close: eI,
          ...II
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          LI.closed = !0, LI.requested || (0, vI.k)("none")
        }
      })
    }

    function BI(II) {
      let {
        flow: LI,
        close: eI,
        onCreating: SI,
        onCreated: JI,
        onFailedClosed: BI,
        join: hI
      } = II;
      const {
        t: pI
      } = (0, KI.C)(), [zI, dI] = (0, XI.useState)(AI.q), [CI, wI] = (0, XI.useState)(!1), [mI, UI] = (0, XI.useState)(""), sI = (0, TI.c)();
      (0, XI.useEffect)((() => {
        (0, vI.o)()
      }), []);
      const WI = II => ({
        isEnabled: () => zI.plugins[II],
        fW: LI => {
          (0, vI.m)({
            plugin: II,
            enabled: LI
          }), dI({
            ...zI,
            plugins: {
              ...zI.plugins,
              [II]: LI
            }
          })
        }
      });
      return (0, cI.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, cI.jsx)(yI.c, {
          children: pI("homePage:myWorld")
        }), (0, cI.jsx)(fI.c, {
          locked: CI,
          children: (0, cI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, cI.jsx)(HI.e, {
              value: zI.defaultGamemode,
              onChange: II => {
                (0, AI.u)(II) && II !== zI.defaultGamemode && ((0, vI.m)({
                  defaultGamemode: II
                }), dI({
                  ...zI,
                  defaultGamemode: II
                }))
              },
              showAll: !1,
              disabled: CI
            }), (0, cI.jsx)(HI.g, {
              mapTypes: AI.e,
              value: zI.mapType,
              onChange: II => {
                (0, AI.y)(II) && II !== zI.mapType && ((0, vI.m)({
                  mapType: II
                }), dI({
                  ...zI,
                  mapType: II
                }))
              },
              showAll: !1,
              disabled: CI
            }), (0, cI.jsx)(GI.d, {
              callbacks: {
                dayNight: WI("dayNight"),
                fallDamage: WI("fallDamage"),
                survivalGuns: WI("survivalGuns")
              },
              disabled: CI,
              advancedMode: !1
            })]
          })
        }), (0, cI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, cI.jsx)(uI.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: CI,
            onClick: () => {
              LI.requested = !0, wI(!0), SI(!0), UI(""), (0, vI.n)(zI), aI.e.createPersonalWorld(zI).then((II => {
                SI(!1);
                const AI = JI(II);
                !LI.closed && sI.current ? (eI(), hI(II)) : AI || (0, vI.k)("my")
              }), (II => {
                if (console.error("Failed to create personal world:", II), SI(!1), LI.requested = !1, LI.closed || !sI.current) return (0, vI.k)("none"), void BI(II);
                UI(II.message), wI(!1)
              }))
            },
            children: pI("general:play")
          }), mI && (0, cI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: mI
          })]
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