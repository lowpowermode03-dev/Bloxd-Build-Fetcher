export const id = 150;
export const ids = [150, 151];
export const modules = {
  39959: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(2378),
      HU = aU(1455);

    function sU(UU) {
      let {
        locked: pU,
        children: aU
      } = UU;
      const EU = (0, XU.useRef)(null),
        sU = (0, dU.i)(EU, "y");
      return (0, HU.jsx)("div", {
        ref: EU,
        className: cU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: sU.before,
          CreateCustomLobbyBodyMoreBelow: sU.after
        }),
        "data-pad-ignore": pU || void 0,
        children: aU
      })
    }
  },
  43162: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      showFirstWorldSetupPopup: () => KU
    });
    aU(8794), aU(39949);
    var EU = aU(8806),
      cU = aU(76),
      XU = aU(3308),
      dU = aU(1609),
      HU = aU(1897),
      sU = aU(39959),
      hU = aU(8801),
      DU = aU(2018),
      vU = aU(1702),
      AU = aU(3212),
      nU = aU(39955),
      MU = aU(1455);

    function KU(UU) {
      const pU = {
        closed: !1
      };
      HU.NotificationProvider.showCustomPopup({
        body: aU => (0, MU.jsx)(VU, {
          flow: pU,
          close: aU,
          ...UU
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          pU.closed = !0
        }
      })
    }

    function VU(UU) {
      let {
        flow: pU,
        close: aU,
        onCreating: HU,
        onCreated: KU,
        onFailedClosed: VU,
        join: bU
      } = UU;
      const {
        t: CU
      } = (0, dU.J)(), [rU, TU] = (0, cU.useState)(EU.x), [fU, WU] = (0, cU.useState)(!1), [qU, lU] = (0, cU.useState)(""), RU = (0, AU.b)(), FU = UU => ({
        isEnabled: () => rU.plugins[UU],
        mq: pU => {
          TU({
            ...rU,
            plugins: {
              ...rU.plugins,
              [UU]: pU
            }
          })
        }
      });
      return (0, MU.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, MU.jsx)(vU.c, {
          children: CU("homePage:myWorld")
        }), (0, MU.jsx)(sU.c, {
          locked: fU,
          children: (0, MU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, MU.jsx)(nU.d, {
              value: rU.defaultGamemode,
              onChange: UU => {
                (0, EU.z)(UU) && UU !== rU.defaultGamemode && TU({
                  ...rU,
                  defaultGamemode: UU
                })
              },
              showAll: !1,
              disabled: fU
            }), (0, MU.jsx)(nU.f, {
              mapTypes: EU.i,
              value: rU.mapType,
              onChange: UU => {
                (0, EU.B)(UU) && UU !== rU.mapType && TU({
                  ...rU,
                  mapType: UU
                })
              },
              showAll: !1,
              disabled: fU
            }), (0, MU.jsx)(hU.d, {
              callbacks: {
                dayNight: FU("dayNight"),
                fallDamage: FU("fallDamage"),
                survivalGuns: FU("survivalGuns")
              },
              disabled: fU,
              advancedMode: !1
            })]
          })
        }), (0, MU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, MU.jsx)(DU.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: fU,
            onClick: () => {
              WU(!0), HU(!0), lU(""), XU.d.createPersonalWorld(rU).then((UU => {
                HU(!1), KU(UU), !pU.closed && RU.current && (aU(), bU(UU))
              }), (UU => {
                console.error("Failed to create personal world:", UU), HU(!1), !pU.closed && RU.current ? (lU(UU.message), WU(!1)) : VU(UU)
              }))
            },
            children: CU("general:play")
          }), qU && (0, MU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: qU
          })]
        })]
      })
    }
  },
  8801: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8806),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(1455);
    const hU = [...XU.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function DU(UU) {
      const {
        disabled: pU,
        hideWrapper: aU
      } = UU, {
        t: EU
      } = (0, dU.J)(), cU = (UU.advancedMode ? hU.map((pU => [pU, UU.callbacks[pU]])) : XU.m.map((pU => [pU, UU.callbacks[pU]]))).map((UU => {
        let [aU, EU] = UU;
        return (0, sU.jsx)(vU, {
          plugin: aU,
          callbacks: EU,
          disabled: pU
        }, aU)
      }));
      return aU ? (0, sU.jsx)("div", {
        className: "PluginsGrid",
        children: cU
      }) : (0, sU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, sU.jsx)("div", {
          className: "SectionTitle",
          children: EU("worldBuilder:pluginsSection")
        }), (0, sU.jsx)(HU.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: cU
        })]
      })
    }

    function vU(UU) {
      let {
        plugin: pU,
        callbacks: {
          isEnabled: aU,
          mq: EU
        },
        disabled: XU
      } = UU;
      const {
        t: hU
      } = (0, dU.J)(), DU = aU();
      return (0, sU.jsxs)(HU.e, {
        level: 2,
        className: cU()("PluginCard", {
          PluginCardEnabled: DU,
          PluginCardDisabledForm: XU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": XU || void 0,
        onClick: () => {
          XU || EU(!DU)
        },
        children: [(0, sU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, sU.jsx)("img", {
            src: `/textures/games/classic/customGames/${pU}.png`,
            alt: pU
          })
        }), (0, sU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, sU.jsx)("div", {
            className: "PluginCardTitle",
            children: hU(AU[pU])
          }), (0, sU.jsx)("div", {
            className: "PluginCardDescription",
            children: hU(nU[pU])
          })]
        }), (0, sU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: hU(DU ? "general:on" : "general:off")
        })]
      })
    }
    const AU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      nU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39955: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      f: () => vU
    });
    var EU = aU(1651),
      cU = (aU(76), aU(1423)),
      XU = aU.n(cU),
      dU = aU(8806),
      HU = aU(467),
      sU = aU(1609),
      hU = aU(1455);

    function DU(UU) {
      let {
        value: pU,
        onChange: aU,
        showAll: cU,
        disabled: DU = !1
      } = UU;
      const {
        t: vU
      } = (0, sU.J)();
      return (0, hU.jsxs)("div", {
        className: XU()("BloxdForm GamemodeForm", {
          BasicOptions: !cU
        }),
        children: [(0, hU.jsx)("div", {
          className: "SectionTitle",
          children: vU("classic:defaultGamemode")
        }), (0, hU.jsx)(EU.e, {
          level: 2,
          className: "SectionBody",
          children: dU.F.map((UU => cU || (0, dU.z)(UU) ? (0, hU.jsx)("button", {
            type: "button",
            className: XU()("WorldGamemode", {
              Selected: pU === UU
            }),
            disabled: DU,
            onClick: () => {
              aU(UU)
            },
            style: {
              "--background-image": `url(${HU.F[UU]})`
            },
            children: HU.E[UU]
          }, UU) : null))
        })]
      })
    }

    function vU(UU) {
      let {
        mapTypes: pU,
        value: aU,
        onChange: cU,
        showAll: DU,
        disabled: vU = !1,
        children: AU
      } = UU;
      const {
        t: nU
      } = (0, sU.J)();
      return (0, hU.jsxs)("div", {
        className: XU()("BloxdForm MapTypeForm", {
          BasicOptions: !DU
        }),
        children: [(0, hU.jsx)("div", {
          className: "SectionTitle",
          children: nU("customLobby:mapType")
        }), (0, hU.jsx)(EU.e, {
          level: 2,
          className: "SectionBody",
          children: pU.map((UU => DU || (0, dU.B)(UU) ? (0, hU.jsx)("button", {
            type: "button",
            className: XU()("MapType", {
              Selected: aU === UU
            }),
            disabled: vU,
            onClick: () => {
              cU(UU)
            },
            style: {
              "--background-image": `url(${HU.p[UU]})`
            },
            children: HU.n[UU]
          }, UU) : null))
        }), AU]
      })
    }
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  },
  8794: () => {},
  39949: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);