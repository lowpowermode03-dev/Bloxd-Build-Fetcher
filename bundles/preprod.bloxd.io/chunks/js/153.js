export const id = 153;
export const ids = [153];
export const modules = {
  38911: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(7335),
      li = Ui(1366);

    function Gi(ii) {
      let {
        locked: ui,
        children: Ui
      } = ii;
      const ei = (0, Wi.useRef)(null),
        Gi = (0, mi.e)(ei, "y");
      return (0, li.jsx)("div", {
        ref: ei,
        className: Ri()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gi.before,
          CreateCustomLobbyBodyMoreBelow: Gi.after
        }),
        "data-pad-ignore": ui || void 0,
        children: Ui
      })
    }
  },
  42121: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      showFirstWorldSetupV2Popup: () => Qi
    });
    Ui(8293), Ui(38891);
    var ei = Ui(7387),
      Ri = Ui(80),
      Wi = Ui(3097),
      mi = Ui(1470),
      li = Ui(1803),
      Gi = Ui(38911),
      Ii = Ui(8298),
      vi = Ui(1939),
      Si = Ui(1590),
      Pi = Ui(3028),
      Di = Ui(38902),
      Zi = Ui(7384),
      Xi = Ui(1366);

    function Qi(ii) {
      const ui = {
        requested: !1,
        closed: !1
      };
      li.NotificationProvider.showCustomPopup({
        body: Ui => (0, Xi.jsx)(zi, {
          flow: ui,
          close: Ui,
          ...ii
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          ui.closed = !0, ui.requested || (0, Zi.l)("none")
        }
      })
    }

    function zi(ii) {
      let {
        flow: ui,
        close: Ui,
        onCreating: li,
        onCreated: Qi,
        onFailedClosed: zi,
        join: Yi
      } = ii;
      const {
        t: di
      } = (0, mi.H)(), [si, Oi] = (0, Ri.useState)(ei.t), [ti, Ti] = (0, Ri.useState)(!1), [qi, gi] = (0, Ri.useState)(""), ri = (0, Pi.d)();
      (0, Ri.useEffect)((() => {
        (0, Zi.q)()
      }), []);
      const ki = ii => ({
        isEnabled: () => si.plugins[ii],
        GV: ui => {
          (0, Zi.m)({
            plugin: ii,
            enabled: ui
          }), Oi({
            ...si,
            plugins: {
              ...si.plugins,
              [ii]: ui
            }
          })
        }
      });
      return (0, Xi.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Xi.jsx)(Si.c, {
          children: di("homePage:myWorld")
        }), (0, Xi.jsx)(Gi.b, {
          locked: ti,
          children: (0, Xi.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Xi.jsx)(Di.e, {
              value: si.defaultGamemode,
              onChange: ii => {
                (0, ei.v)(ii) && ii !== si.defaultGamemode && ((0, Zi.m)({
                  defaultGamemode: ii
                }), Oi({
                  ...si,
                  defaultGamemode: ii
                }))
              },
              showAll: !1,
              disabled: ti
            }), (0, Xi.jsx)(Di.f, {
              mapTypes: ei.h,
              value: si.mapType,
              onChange: ii => {
                (0, ei.z)(ii) && ii !== si.mapType && ((0, Zi.m)({
                  mapType: ii
                }), Oi({
                  ...si,
                  mapType: ii
                }))
              },
              showAll: !1,
              disabled: ti
            }), (0, Xi.jsx)(Ii.e, {
              callbacks: {
                dayNight: ki("dayNight"),
                fallDamage: ki("fallDamage"),
                survivalGuns: ki("survivalGuns")
              },
              disabled: ti,
              advancedMode: !1
            })]
          })
        }), (0, Xi.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Xi.jsx)(vi.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: ti,
            onClick: () => {
              ui.requested = !0, Ti(!0), li(!0), gi(""), (0, Zi.n)(si), Wi.e.createPersonalWorld(si).then((ii => {
                li(!1);
                const ei = Qi(ii);
                !ui.closed && ri.current ? (Ui(), Yi(ii)) : ei || (0, Zi.l)("OS")
              }), (ii => {
                if (console.error("Failed to create personal world:", ii), li(!1), ui.requested = !1, ui.closed || !ri.current) return (0, Zi.l)("none"), void zi(ii);
                gi(ii.message), Ti(!1)
              }))
            },
            children: di("general:play")
          }), qi && (0, Xi.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: qi
          })]
        })]
      })
    }
  },
  8298: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(7387),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(1366);
    const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vi(ii) {
      const {
        disabled: ui,
        hideWrapper: Ui
      } = ii, {
        t: ei
      } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
        let [Ui, ei] = ii;
        return (0, Gi.jsx)(Si, {
          plugin: Ui,
          callbacks: ei,
          disabled: ui
        }, Ui)
      }));
      return Ui ? (0, Gi.jsx)("div", {
        className: "PluginsGrid",
        children: Ri
      }) : (0, Gi.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Gi.jsx)("div", {
          className: "SectionTitle",
          children: ei("worldBuilder:pluginsSection")
        }), (0, Gi.jsx)(li.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Ri
        })]
      })
    }

    function Si(ii) {
      let {
        plugin: ui,
        callbacks: {
          isEnabled: Ui,
          GV: ei
        },
        disabled: Wi
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)(), vi = Ui();
      return (0, Gi.jsxs)(li.e, {
        level: 2,
        className: Ri()("PluginCard", {
          PluginCardEnabled: vi,
          PluginCardDisabledForm: Wi
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Wi || void 0,
        onClick: () => {
          Wi || ei(!vi)
        },
        children: [(0, Gi.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Gi.jsx)("img", {
            src: `/textures/games/classic/customGames/${ui}.png`,
            alt: ui
          })
        }), (0, Gi.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Gi.jsx)("div", {
            className: "PluginCardTitle",
            children: Ii(Pi[ui])
          }), (0, Gi.jsx)("div", {
            className: "PluginCardDescription",
            children: Ii(Di[ui])
          })]
        }), (0, Gi.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Ii(vi ? "general:on" : "general:off")
        })]
      })
    }
    const Pi = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Di = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38902: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      f: () => Si
    });
    var ei = Ui(1557),
      Ri = (Ui(80), Ui(1320)),
      Wi = Ui.n(Ri),
      mi = Ui(7387),
      li = Ui(476),
      Gi = Ui(1470),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        value: ui,
        onChange: Ui,
        showAll: Ri,
        disabled: vi = !1
      } = ii;
      const {
        t: Si
      } = (0, Gi.H)();
      return (0, Ii.jsxs)("div", {
        className: Wi()("BloxdForm GamemodeForm", {
          BasicOptions: !Ri
        }),
        children: [(0, Ii.jsx)("div", {
          className: "SectionTitle",
          children: Si("classic:defaultGamemode")
        }), (0, Ii.jsx)(ei.e, {
          level: 2,
          className: "SectionBody",
          children: mi.D.map((ii => Ri || (0, mi.v)(ii) ? (0, Ii.jsx)("button", {
            type: "button",
            className: Wi()("WorldGamemode", {
              Selected: ui === ii
            }),
            disabled: vi,
            onClick: () => {
              Ui(ii)
            },
            style: {
              "--background-image": `url(${li.I[ii]})`
            },
            children: li.E[ii]
          }, ii) : null))
        })]
      })
    }

    function Si(ii) {
      let {
        mapTypes: ui,
        value: Ui,
        onChange: Ri,
        showAll: vi,
        disabled: Si = !1,
        children: Pi
      } = ii;
      const {
        t: Di
      } = (0, Gi.H)();
      return (0, Ii.jsxs)("div", {
        className: Wi()("BloxdForm MapTypeForm", {
          BasicOptions: !vi
        }),
        children: [(0, Ii.jsx)("div", {
          className: "SectionTitle",
          children: Di("customLobby:mapType")
        }), (0, Ii.jsx)(ei.e, {
          level: 2,
          className: "SectionBody",
          children: ui.map((ii => vi || (0, mi.z)(ii) ? (0, Ii.jsx)("button", {
            type: "button",
            className: Wi()("MapType", {
              Selected: Ui === ii
            }),
            disabled: Si,
            onClick: () => {
              Ri(ii)
            },
            style: {
              "--background-image": `url(${li.n[ii]})`
            },
            children: li.k[ii]
          }, ii) : null))
        }), Pi]
      })
    }
  },
  8293: () => {},
  38891: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);