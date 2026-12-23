export const id = 150;
export const ids = [150];
export const modules = {
  38885: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(7080),
      KV = FV(1444);

    function yV(VV) {
      let {
        locked: GV,
        children: FV
      } = VV;
      const kV = (0, lV.useRef)(null),
        yV = (0, fV.g)(kV, "y");
      return (0, KV.jsx)("div", {
        ref: kV,
        className: iV()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: yV.before,
          CreateCustomLobbyBodyMoreBelow: yV.after
        }),
        "data-pad-ignore": GV || void 0,
        children: FV
      })
    }
  },
  42032: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      showFirstWorldSetupV2Popup: () => eV
    });
    FV(8027), FV(38864);
    var kV = FV(7126),
      iV = FV(76),
      lV = FV(3108),
      fV = FV(1565),
      KV = FV(1863),
      yV = FV(38885),
      IV = FV(8036),
      dV = FV(1979),
      XV = FV(1683),
      MV = FV(3024),
      LV = FV(38876),
      jV = FV(7124),
      RV = FV(1444);

    function eV(VV) {
      const GV = {
        requested: !1,
        closed: !1
      };
      KV.NotificationProvider.showCustomPopup({
        body: FV => (0, RV.jsx)(gV, {
          flow: GV,
          close: FV,
          ...VV
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          GV.closed = !0, GV.requested || (0, jV.m)("none")
        }
      })
    }

    function gV(VV) {
      let {
        flow: GV,
        close: FV,
        onCreating: KV,
        onCreated: eV,
        onFailedClosed: gV,
        join: YV
      } = VV;
      const {
        t: wV
      } = (0, fV.D)(), [oV, OV] = (0, iV.useState)(kV.u), [tV, qV] = (0, iV.useState)(!1), [AV, TV] = (0, iV.useState)(""), cV = (0, MV.d)();
      (0, iV.useEffect)((() => {
        (0, jV.w)()
      }), []);
      const pV = VV => ({
        isEnabled: () => oV.plugins[VV],
        Um: GV => {
          (0, jV.p)({
            plugin: VV,
            enabled: GV
          }), OV({
            ...oV,
            plugins: {
              ...oV.plugins,
              [VV]: GV
            }
          })
        }
      });
      return (0, RV.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, RV.jsx)(XV.d, {
          children: wV("homePage:myWorld")
        }), (0, RV.jsx)(yV.e, {
          locked: tV,
          children: (0, RV.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, RV.jsx)(LV.d, {
              value: oV.defaultGamemode,
              onChange: VV => {
                (0, kV.x)(VV) && VV !== oV.defaultGamemode && ((0, jV.p)({
                  defaultGamemode: VV
                }), OV({
                  ...oV,
                  defaultGamemode: VV
                }))
              },
              showAll: !1,
              disabled: tV
            }), (0, RV.jsx)(LV.f, {
              mapTypes: kV.i,
              value: oV.mapType,
              onChange: VV => {
                (0, kV.y)(VV) && VV !== oV.mapType && ((0, jV.p)({
                  mapType: VV
                }), OV({
                  ...oV,
                  mapType: VV
                }))
              },
              showAll: !1,
              disabled: tV
            }), (0, RV.jsx)(IV.e, {
              callbacks: {
                dayNight: pV("dayNight"),
                fallDamage: pV("fallDamage"),
                survivalGuns: pV("survivalGuns")
              },
              disabled: tV,
              advancedMode: !1
            })]
          })
        }), (0, RV.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, RV.jsx)(dV.h, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: tV,
            onClick: () => {
              GV.requested = !0, qV(!0), KV(!0), TV(""), (0, jV.s)(oV), lV.d.createPersonalWorld(oV).then((VV => {
                KV(!1);
                const kV = eV(VV);
                !GV.closed && cV.current ? (FV(), YV(VV)) : kV || (0, jV.m)("tX")
              }), (VV => {
                if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !cV.current) return (0, jV.m)("none"), void gV(VV);
                TV(VV.message), qV(!1)
              }))
            },
            children: wV("general:play")
          }), AV && (0, RV.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: AV
          })]
        })]
      })
    }
  },
  8036: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7126),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(1444);
    const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dV(VV) {
      const {
        disabled: GV,
        hideWrapper: FV
      } = VV, {
        t: kV
      } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
        let [FV, kV] = VV;
        return (0, yV.jsx)(XV, {
          plugin: FV,
          callbacks: kV,
          disabled: GV
        }, FV)
      }));
      return FV ? (0, yV.jsx)("div", {
        className: "PluginsGrid",
        children: iV
      }) : (0, yV.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, yV.jsx)("div", {
          className: "SectionTitle",
          children: kV("worldBuilder:pluginsSection")
        }), (0, yV.jsx)(KV.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: iV
        })]
      })
    }

    function XV(VV) {
      let {
        plugin: GV,
        callbacks: {
          isEnabled: FV,
          Um: kV
        },
        disabled: lV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)(), dV = FV();
      return (0, yV.jsxs)(KV.e, {
        level: 2,
        className: iV()("PluginCard", {
          PluginCardEnabled: dV,
          PluginCardDisabledForm: lV
        }),
        "data-pad-focusable": !0,
        "aria-disabled": lV || void 0,
        onClick: () => {
          lV || kV(!dV)
        },
        children: [(0, yV.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, yV.jsx)("img", {
            src: `/textures/games/classic/customGames/${GV}.png`,
            alt: GV
          })
        }), (0, yV.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, yV.jsx)("div", {
            className: "PluginCardTitle",
            children: IV(MV[GV])
          }), (0, yV.jsx)("div", {
            className: "PluginCardDescription",
            children: IV(LV[GV])
          })]
        }), (0, yV.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: IV(dV ? "general:on" : "general:off")
        })]
      })
    }
    const MV = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      LV = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38876: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => XV
    });
    var kV = FV(1649),
      iV = (FV(76), FV(1414)),
      lV = FV.n(iV),
      fV = FV(7126),
      KV = FV(481),
      yV = FV(1565),
      IV = FV(1444);

    function dV(VV) {
      let {
        value: GV,
        onChange: FV,
        showAll: iV,
        disabled: dV = !1
      } = VV;
      const {
        t: XV
      } = (0, yV.D)();
      return (0, IV.jsxs)("div", {
        className: lV()("BloxdForm GamemodeForm", {
          BasicOptions: !iV
        }),
        children: [(0, IV.jsx)("div", {
          className: "SectionTitle",
          children: XV("classic:defaultGamemode")
        }), (0, IV.jsx)(kV.e, {
          level: 2,
          className: "SectionBody",
          children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
            type: "button",
            className: lV()("WorldGamemode", {
              Selected: GV === VV
            }),
            disabled: dV,
            onClick: () => {
              FV(VV)
            },
            style: {
              "--background-image": `url(${KV.y[VV]})`
            },
            children: KV.u[VV]
          }, VV) : null))
        })]
      })
    }

    function XV(VV) {
      let {
        mapTypes: GV,
        value: FV,
        onChange: iV,
        showAll: dV,
        disabled: XV = !1,
        children: MV
      } = VV;
      const {
        t: LV
      } = (0, yV.D)();
      return (0, IV.jsxs)("div", {
        className: lV()("BloxdForm MapTypeForm", {
          BasicOptions: !dV
        }),
        children: [(0, IV.jsx)("div", {
          className: "SectionTitle",
          children: LV("customLobby:mapType")
        }), (0, IV.jsx)(kV.e, {
          level: 2,
          className: "SectionBody",
          children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
            type: "button",
            className: lV()("MapType", {
              Selected: FV === VV
            }),
            disabled: XV,
            onClick: () => {
              iV(VV)
            },
            style: {
              "--background-image": `url(${KV.i[VV]})`
            },
            children: KV.g[VV]
          }, VV) : null))
        }), MV]
      })
    }
  },
  8027: () => {},
  38864: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);