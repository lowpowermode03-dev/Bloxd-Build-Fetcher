export const id = 149;
export const ids = [149];
export const modules = {
  38320: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(7071),
      UE = XE(1412);

    function DE(EE) {
      let {
        locked: mE,
        children: XE
      } = EE;
      const uE = (0, pE.useRef)(null),
        DE = (0, lE.g)(uE, "y");
      return (0, UE.jsx)("div", {
        ref: uE,
        className: OE()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: DE.before,
          CreateCustomLobbyBodyMoreBelow: DE.after
        }),
        "data-pad-ignore": mE || void 0,
        children: XE
      })
    }
  },
  41630: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      showFirstWorldSetupPopup: () => PE
    });
    XE(8005), XE(38304);
    var uE = XE(7094),
      OE = XE(86),
      pE = XE(3071),
      lE = XE(1530),
      UE = XE(1850),
      DE = XE(38320),
      qE = XE(1897),
      CE = XE(8009),
      IE = XE(1991),
      cE = XE(1640),
      LE = XE(2978),
      ME = XE(38315),
      eE = XE(7091),
      AE = XE(1412);

    function PE(EE) {
      const mE = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      UE.NotificationProvider.showCustomPopup({
        body: XE => (0, AE.jsx)(oE, {
          flow: mE,
          close: XE,
          ...EE
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          mE.requestClose("x")
        },
        dismiss: () => {
          mE.requestClose("back")
        },
        onClose: () => {
          mE.closed = !0, mE.requested || (0, eE.n)("none")
        }
      })
    }

    function oE(EE) {
      let {
        flow: mE,
        close: XE,
        onCreating: UE,
        onCreated: PE,
        onFailedClosed: oE,
        join: JE
      } = EE;
      const {
        t: TE
      } = (0, lE.F)(), [yE, bE] = (0, OE.useState)(uE.n), [HE, hE] = (0, OE.useState)(!1), [jE, zE] = (0, OE.useState)(!1), [QE, SE] = (0, OE.useState)(""), iE = (0, OE.useRef)(performance.now()), sE = (0, LE.c)();
      (0, OE.useEffect)((() => {
        (0, eE.u)()
      }), []);
      const RE = () => (performance.now() - iE.current) / 1e3,
        BE = EE => ({
          isEnabled: () => yE.plugins[EE],
          kR: mE => {
            (0, eE.p)({
              plugin: EE,
              enabled: mE
            }), bE({
              ...yE,
              plugins: {
                ...yE.plugins,
                [EE]: mE
              }
            })
          }
        }),
        fE = EE => {
          (0, eE.j)(EE, RE()), mE.requested = !0, zE(!0), UE(!0), SE(""), (0, eE.q)(yE), pE.e.createPersonalWorld(yE).then((EE => {
            UE(!1);
            const uE = PE(EE);
            !mE.closed && sE.current ? (XE(), JE(EE)) : uE || (0, eE.n)("II")
          }), (EE => {
            if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !sE.current) return (0, eE.n)("none"), void oE(EE);
            SE(EE.message), zE(!1)
          }))
        };
      (0, OE.useLayoutEffect)((() => {
        mE.requestClose = EE => {
          if (mE.requested || QE) return (0, eE.j)(EE, RE()), void XE();
          fE(EE)
        }
      }));
      const KE = (0, eE.h)(yE, TE);
      return (0, AE.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, AE.jsx)(cE.b, {
          children: TE("homePage:myWorld")
        }), (0, AE.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, AE.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: KE
          }), (0, AE.jsx)(IE.o, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: jE,
            onClick: () => {
              fE("play")
            },
            children: TE("general:play")
          }), QE && (0, AE.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: QE
          }), (0, AE.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": HE,
            disabled: jE,
            onClick: () => {
              HE || (0, eE.m)(), hE(!HE)
            },
            children: [TE("general:customize"), (0, AE.jsx)(qE.d, {
              name: HE ? "caret-up" : "caret-down"
            })]
          })]
        }), HE && (0, AE.jsx)(DE.c, {
          locked: jE,
          children: (0, AE.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, AE.jsx)(ME.c, {
              value: yE.defaultGamemode,
              onChange: EE => {
                (0, uE.r)(EE) && EE !== yE.defaultGamemode && ((0, eE.p)({
                  defaultGamemode: EE
                }), bE({
                  ...yE,
                  defaultGamemode: EE
                }))
              },
              showAll: !1,
              disabled: jE
            }), (0, AE.jsx)(ME.e, {
              mapTypes: uE.f,
              value: yE.mapType,
              onChange: EE => {
                (0, uE.u)(EE) && EE !== yE.mapType && ((0, eE.p)({
                  mapType: EE
                }), bE({
                  ...yE,
                  mapType: EE
                }))
              },
              showAll: !1,
              disabled: jE
            }), (0, AE.jsx)(CE.b, {
              callbacks: {
                dayNight: BE("dayNight"),
                fallDamage: BE("fallDamage"),
                survivalGuns: BE("survivalGuns")
              },
              disabled: jE,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  8009: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7094),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(1412);
    const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function CE(EE) {
      const {
        disabled: mE,
        hideWrapper: XE
      } = EE, {
        t: uE
      } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
        let [XE, uE] = EE;
        return (0, DE.jsx)(IE, {
          plugin: XE,
          callbacks: uE,
          disabled: mE
        }, XE)
      }));
      return XE ? (0, DE.jsx)("div", {
        className: "PluginsGrid",
        children: OE
      }) : (0, DE.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, DE.jsx)("div", {
          className: "SectionTitle",
          children: uE("worldBuilder:pluginsSection")
        }), (0, DE.jsx)(UE.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: OE
        })]
      })
    }

    function IE(EE) {
      let {
        plugin: mE,
        callbacks: {
          isEnabled: XE,
          kR: uE
        },
        disabled: pE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)(), CE = XE();
      return (0, DE.jsxs)(UE.e, {
        level: 2,
        className: OE()("PluginCard", {
          PluginCardEnabled: CE,
          PluginCardDisabledForm: pE
        }),
        "data-pad-focusable": !0,
        "aria-disabled": pE || void 0,
        onClick: () => {
          pE || uE(!CE)
        },
        children: [(0, DE.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, DE.jsx)("img", {
            src: `/textures/games/classic/customGames/${mE}.png`,
            alt: mE
          })
        }), (0, DE.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, DE.jsx)("div", {
            className: "PluginCardTitle",
            children: qE(cE[mE])
          }), (0, DE.jsx)("div", {
            className: "PluginCardDescription",
            children: qE(LE[mE])
          })]
        }), (0, DE.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: qE(CE ? "general:on" : "general:off")
        })]
      })
    }
    const cE = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      LE = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38315: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      e: () => IE
    });
    var uE = XE(1607),
      OE = (XE(86), XE(1392)),
      pE = XE.n(OE),
      lE = XE(7094),
      UE = XE(452),
      DE = XE(1530),
      qE = XE(1412);

    function CE(EE) {
      let {
        value: mE,
        onChange: XE,
        showAll: OE,
        disabled: CE = !1
      } = EE;
      const {
        t: IE
      } = (0, DE.F)();
      return (0, qE.jsxs)("div", {
        className: pE()("BloxdForm GamemodeForm", {
          BasicOptions: !OE
        }),
        children: [(0, qE.jsx)("div", {
          className: "SectionTitle",
          children: IE("classic:defaultGamemode")
        }), (0, qE.jsx)(uE.e, {
          level: 2,
          className: "SectionBody",
          children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
            type: "button",
            className: pE()("WorldGamemode", {
              Selected: mE === EE
            }),
            disabled: CE,
            onClick: () => {
              XE(EE)
            },
            style: {
              "--background-image": `url(${UE.B[EE]})`
            },
            children: UE.y[EE]
          }, EE) : null))
        })]
      })
    }

    function IE(EE) {
      let {
        mapTypes: mE,
        value: XE,
        onChange: OE,
        showAll: CE,
        disabled: IE = !1,
        children: cE
      } = EE;
      const {
        t: LE
      } = (0, DE.F)();
      return (0, qE.jsxs)("div", {
        className: pE()("BloxdForm MapTypeForm", {
          BasicOptions: !CE
        }),
        children: [(0, qE.jsx)("div", {
          className: "SectionTitle",
          children: LE("customLobby:mapType")
        }), (0, qE.jsx)(uE.e, {
          level: 2,
          className: "SectionBody",
          children: mE.map((EE => CE || (0, lE.u)(EE) ? (0, qE.jsx)("button", {
            type: "button",
            className: pE()("MapType", {
              Selected: XE === EE
            }),
            disabled: IE,
            onClick: () => {
              OE(EE)
            },
            style: {
              "--background-image": `url(${UE.m[EE]})`
            },
            children: UE.k[EE]
          }, EE) : null))
        }), cE]
      })
    }
  },
  8005: () => {},
  38304: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);