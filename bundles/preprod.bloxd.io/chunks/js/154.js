export const id = 154;
export const ids = [154];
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
  42128: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      showFirstWorldSetupPopup: () => zi
    });
    Ui(8293), Ui(38891);
    var ei = Ui(7387),
      Ri = Ui(80),
      Wi = Ui(3097),
      mi = Ui(1470),
      li = Ui(1803),
      Gi = Ui(38911),
      Ii = Ui(1845),
      vi = Ui(8298),
      Si = Ui(1939),
      Pi = Ui(1590),
      Di = Ui(3028),
      Zi = Ui(38902),
      Xi = Ui(7384),
      Qi = Ui(1366);

    function zi(ii) {
      const ui = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      li.NotificationProvider.showCustomPopup({
        body: Ui => (0, Qi.jsx)(Yi, {
          flow: ui,
          close: Ui,
          ...ii
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          ui.requestClose("x")
        },
        dismiss: () => {
          ui.requestClose("back")
        },
        onClose: () => {
          ui.closed = !0, ui.requested || (0, Xi.l)("none")
        }
      })
    }

    function Yi(ii) {
      let {
        flow: ui,
        close: Ui,
        onCreating: li,
        onCreated: zi,
        onFailedClosed: Yi,
        join: di
      } = ii;
      const {
        t: si
      } = (0, mi.H)(), [Oi, ti] = (0, Ri.useState)(ei.t), [Ti, qi] = (0, Ri.useState)(!1), [gi, ri] = (0, Ri.useState)(!1), [ki, ji] = (0, Ri.useState)(""), ni = (0, Ri.useRef)(performance.now()), Vi = (0, Di.d)();
      (0, Ri.useEffect)((() => {
        (0, Xi.q)()
      }), []);
      const Hi = () => (performance.now() - ni.current) / 1e3,
        Ei = ii => ({
          isEnabled: () => Oi.plugins[ii],
          GV: ui => {
            (0, Xi.m)({
              plugin: ii,
              enabled: ui
            }), ti({
              ...Oi,
              plugins: {
                ...Oi.plugins,
                [ii]: ui
              }
            })
          }
        }),
        fi = ii => {
          (0, Xi.h)(ii, Hi()), ui.requested = !0, ri(!0), li(!0), ji(""), (0, Xi.n)(Oi), Wi.e.createPersonalWorld(Oi).then((ii => {
            li(!1);
            const ei = zi(ii);
            !ui.closed && Vi.current ? (Ui(), di(ii)) : ei || (0, Xi.l)("OS")
          }), (ii => {
            if (console.error("Failed to create personal world:", ii), li(!1), ui.requested = !1, ui.closed || !Vi.current) return (0, Xi.l)("none"), void Yi(ii);
            ji(ii.message), ri(!1)
          }))
        };
      (0, Ri.useLayoutEffect)((() => {
        ui.requestClose = ii => {
          if (ui.requested || ki) return (0, Xi.h)(ii, Hi()), void Ui();
          fi(ii)
        }
      }));
      const Ni = (0, Xi.f)(Oi, si);
      return (0, Qi.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Qi.jsx)(Pi.c, {
          children: si("homePage:myWorld")
        }), (0, Qi.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Qi.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Ni
          }), (0, Qi.jsx)(Si.j, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: gi,
            onClick: () => {
              fi("play")
            },
            children: si("general:play")
          }), ki && (0, Qi.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ki
          }), (0, Qi.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Ti,
            disabled: gi,
            onClick: () => {
              Ti || (0, Xi.j)(), qi(!Ti)
            },
            children: [si("general:customize"), (0, Qi.jsx)(Ii.e, {
              name: Ti ? "caret-up" : "caret-down"
            })]
          })]
        }), Ti && (0, Qi.jsx)(Gi.b, {
          locked: gi,
          children: (0, Qi.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Qi.jsx)(Zi.e, {
              value: Oi.defaultGamemode,
              onChange: ii => {
                (0, ei.v)(ii) && ii !== Oi.defaultGamemode && ((0, Xi.m)({
                  defaultGamemode: ii
                }), ti({
                  ...Oi,
                  defaultGamemode: ii
                }))
              },
              showAll: !1,
              disabled: gi
            }), (0, Qi.jsx)(Zi.f, {
              mapTypes: ei.h,
              value: Oi.mapType,
              onChange: ii => {
                (0, ei.z)(ii) && ii !== Oi.mapType && ((0, Xi.m)({
                  mapType: ii
                }), ti({
                  ...Oi,
                  mapType: ii
                }))
              },
              showAll: !1,
              disabled: gi
            }), (0, Qi.jsx)(vi.e, {
              callbacks: {
                dayNight: Ei("dayNight"),
                fallDamage: Ei("fallDamage"),
                survivalGuns: Ei("survivalGuns")
              },
              disabled: gi,
              advancedMode: !1
            })]
          })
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