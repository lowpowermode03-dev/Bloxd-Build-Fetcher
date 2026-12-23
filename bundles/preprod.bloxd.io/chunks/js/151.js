export const id = 151;
export const ids = [151];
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
  42036: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      showFirstWorldSetupPopup: () => gV
    });
    FV(8027), FV(38864);
    var kV = FV(7126),
      iV = FV(76),
      lV = FV(3108),
      fV = FV(1565),
      KV = FV(1863),
      yV = FV(38885),
      IV = FV(1897),
      dV = FV(8036),
      XV = FV(1979),
      MV = FV(1683),
      LV = FV(3024),
      jV = FV(38876),
      RV = FV(7124),
      eV = FV(1444);

    function gV(VV) {
      const GV = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      KV.NotificationProvider.showCustomPopup({
        body: FV => (0, eV.jsx)(YV, {
          flow: GV,
          close: FV,
          ...VV
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          GV.requestClose("x")
        },
        dismiss: () => {
          GV.requestClose("back")
        },
        onClose: () => {
          GV.closed = !0, GV.requested || (0, RV.m)("none")
        }
      })
    }

    function YV(VV) {
      let {
        flow: GV,
        close: FV,
        onCreating: KV,
        onCreated: gV,
        onFailedClosed: YV,
        join: wV
      } = VV;
      const {
        t: oV
      } = (0, fV.D)(), [OV, tV] = (0, iV.useState)(kV.u), [qV, AV] = (0, iV.useState)(!1), [TV, cV] = (0, iV.useState)(!1), [pV, aV] = (0, iV.useState)(""), BV = (0, iV.useRef)(performance.now()), mV = (0, LV.d)();
      (0, iV.useEffect)((() => {
        (0, RV.w)()
      }), []);
      const DV = () => (performance.now() - BV.current) / 1e3,
        CV = VV => ({
          isEnabled: () => OV.plugins[VV],
          Um: GV => {
            (0, RV.p)({
              plugin: VV,
              enabled: GV
            }), tV({
              ...OV,
              plugins: {
                ...OV.plugins,
                [VV]: GV
              }
            })
          }
        }),
        UV = VV => {
          (0, RV.h)(VV, DV()), GV.requested = !0, cV(!0), KV(!0), aV(""), (0, RV.s)(OV), lV.d.createPersonalWorld(OV).then((VV => {
            KV(!1);
            const kV = gV(VV);
            !GV.closed && mV.current ? (FV(), wV(VV)) : kV || (0, RV.m)("tX")
          }), (VV => {
            if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !mV.current) return (0, RV.m)("none"), void YV(VV);
            aV(VV.message), cV(!1)
          }))
        };
      (0, iV.useLayoutEffect)((() => {
        GV.requestClose = VV => {
          if (GV.requested || pV) return (0, RV.h)(VV, DV()), void FV();
          UV(VV)
        }
      }));
      const JV = (0, RV.e)(OV, oV);
      return (0, eV.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, eV.jsx)(MV.d, {
          children: oV("homePage:myWorld")
        }), (0, eV.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, eV.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: JV
          }), (0, eV.jsx)(XV.h, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: TV,
            onClick: () => {
              UV("play")
            },
            children: oV("general:play")
          }), pV && (0, eV.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: pV
          }), (0, eV.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": qV,
            disabled: TV,
            onClick: () => {
              qV || (0, RV.k)(), AV(!qV)
            },
            children: [oV("general:customize"), (0, eV.jsx)(IV.e, {
              name: qV ? "caret-up" : "caret-down"
            })]
          })]
        }), qV && (0, eV.jsx)(yV.e, {
          locked: TV,
          children: (0, eV.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, eV.jsx)(jV.d, {
              value: OV.defaultGamemode,
              onChange: VV => {
                (0, kV.x)(VV) && VV !== OV.defaultGamemode && ((0, RV.p)({
                  defaultGamemode: VV
                }), tV({
                  ...OV,
                  defaultGamemode: VV
                }))
              },
              showAll: !1,
              disabled: TV
            }), (0, eV.jsx)(jV.f, {
              mapTypes: kV.i,
              value: OV.mapType,
              onChange: VV => {
                (0, kV.y)(VV) && VV !== OV.mapType && ((0, RV.p)({
                  mapType: VV
                }), tV({
                  ...OV,
                  mapType: VV
                }))
              },
              showAll: !1,
              disabled: TV
            }), (0, eV.jsx)(dV.e, {
              callbacks: {
                dayNight: CV("dayNight"),
                fallDamage: CV("fallDamage"),
                survivalGuns: CV("survivalGuns")
              },
              disabled: TV,
              advancedMode: !1
            })]
          })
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