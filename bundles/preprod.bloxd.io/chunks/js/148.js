export const id = 148;
export const ids = [148];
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
  41622: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      showFirstWorldSetupV2Popup: () => AE
    });
    XE(8005), XE(38304);
    var uE = XE(7094),
      OE = XE(86),
      pE = XE(3071),
      lE = XE(1530),
      UE = XE(1850),
      DE = XE(38320),
      qE = XE(8009),
      CE = XE(1991),
      IE = XE(1640),
      cE = XE(2978),
      LE = XE(38315),
      ME = XE(7091),
      eE = XE(1412);

    function AE(EE) {
      const mE = {
        requested: !1,
        closed: !1
      };
      UE.NotificationProvider.showCustomPopup({
        body: XE => (0, eE.jsx)(PE, {
          flow: mE,
          close: XE,
          ...EE
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          mE.closed = !0, mE.requested || (0, ME.n)("none")
        }
      })
    }

    function PE(EE) {
      let {
        flow: mE,
        close: XE,
        onCreating: UE,
        onCreated: AE,
        onFailedClosed: PE,
        join: oE
      } = EE;
      const {
        t: JE
      } = (0, lE.F)(), [TE, yE] = (0, OE.useState)(uE.n), [bE, HE] = (0, OE.useState)(!1), [hE, jE] = (0, OE.useState)(""), zE = (0, cE.c)();
      (0, OE.useEffect)((() => {
        (0, ME.u)()
      }), []);
      const QE = EE => ({
        isEnabled: () => TE.plugins[EE],
        kR: mE => {
          (0, ME.p)({
            plugin: EE,
            enabled: mE
          }), yE({
            ...TE,
            plugins: {
              ...TE.plugins,
              [EE]: mE
            }
          })
        }
      });
      return (0, eE.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, eE.jsx)(IE.b, {
          children: JE("homePage:myWorld")
        }), (0, eE.jsx)(DE.c, {
          locked: bE,
          children: (0, eE.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, eE.jsx)(LE.c, {
              value: TE.defaultGamemode,
              onChange: EE => {
                (0, uE.r)(EE) && EE !== TE.defaultGamemode && ((0, ME.p)({
                  defaultGamemode: EE
                }), yE({
                  ...TE,
                  defaultGamemode: EE
                }))
              },
              showAll: !1,
              disabled: bE
            }), (0, eE.jsx)(LE.e, {
              mapTypes: uE.f,
              value: TE.mapType,
              onChange: EE => {
                (0, uE.u)(EE) && EE !== TE.mapType && ((0, ME.p)({
                  mapType: EE
                }), yE({
                  ...TE,
                  mapType: EE
                }))
              },
              showAll: !1,
              disabled: bE
            }), (0, eE.jsx)(qE.b, {
              callbacks: {
                dayNight: QE("dayNight"),
                fallDamage: QE("fallDamage"),
                survivalGuns: QE("survivalGuns")
              },
              disabled: bE,
              advancedMode: !1
            })]
          })
        }), (0, eE.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, eE.jsx)(CE.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: bE,
            onClick: () => {
              mE.requested = !0, HE(!0), UE(!0), jE(""), (0, ME.q)(TE), pE.e.createPersonalWorld(TE).then((EE => {
                UE(!1);
                const uE = AE(EE);
                !mE.closed && zE.current ? (XE(), oE(EE)) : uE || (0, ME.n)("II")
              }), (EE => {
                if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !zE.current) return (0, ME.n)("none"), void PE(EE);
                jE(EE.message), HE(!1)
              }))
            },
            children: JE("general:play")
          }), hE && (0, eE.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: hE
          })]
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