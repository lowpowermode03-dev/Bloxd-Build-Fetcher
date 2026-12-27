export const id = 148;
export const ids = [148, 149];
export const modules = {
  39468: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(2269),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        locked: fZ,
        children: QZ
      } = ZZ;
      const aZ = (0, GZ.useRef)(null),
        rZ = (0, pZ.k)(aZ, "y");
      return (0, yZ.jsx)("div", {
        ref: aZ,
        className: sZ()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rZ.before,
          CreateCustomLobbyBodyMoreBelow: rZ.after
        }),
        "data-pad-ignore": fZ || void 0,
        children: QZ
      })
    }
  },
  42667: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      showFirstWorldSetupPopup: () => uZ
    });
    QZ(8514), QZ(39451);
    var aZ = QZ(8518),
      sZ = QZ(74),
      GZ = QZ(3127),
      pZ = QZ(1509),
      yZ = QZ(1782),
      rZ = QZ(39468),
      NZ = QZ(8516),
      gZ = QZ(1909),
      IZ = QZ(1599),
      CZ = QZ(3040),
      KZ = QZ(39461),
      vZ = QZ(1395);

    function uZ(ZZ) {
      const fZ = {
        closed: !1
      };
      yZ.NotificationProvider.showCustomPopup({
        body: QZ => (0, vZ.jsx)(qZ, {
          flow: fZ,
          close: QZ,
          ...ZZ
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          fZ.closed = !0
        }
      })
    }

    function qZ(ZZ) {
      let {
        flow: fZ,
        close: QZ,
        onCreating: yZ,
        onCreated: uZ,
        onFailedClosed: qZ,
        join: zZ
      } = ZZ;
      const {
        t: hZ
      } = (0, pZ.J)(), [oZ, nZ] = (0, sZ.useState)(aZ.p), [JZ, cZ] = (0, sZ.useState)(!1), [bZ, AZ] = (0, sZ.useState)(""), WZ = (0, CZ.b)(), SZ = ZZ => ({
        isEnabled: () => oZ.plugins[ZZ],
        yE: fZ => {
          nZ({
            ...oZ,
            plugins: {
              ...oZ.plugins,
              [ZZ]: fZ
            }
          })
        }
      });
      return (0, vZ.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, vZ.jsx)(IZ.d, {
          children: hZ("homePage:myWorld")
        }), (0, vZ.jsx)(rZ.c, {
          locked: JZ,
          children: (0, vZ.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, vZ.jsx)(KZ.d, {
              value: oZ.defaultGamemode,
              onChange: ZZ => {
                (0, aZ.q)(ZZ) && ZZ !== oZ.defaultGamemode && nZ({
                  ...oZ,
                  defaultGamemode: ZZ
                })
              },
              showAll: !1,
              disabled: JZ
            }), (0, vZ.jsx)(KZ.g, {
              mapTypes: aZ.g,
              value: oZ.mapType,
              onChange: ZZ => {
                (0, aZ.s)(ZZ) && ZZ !== oZ.mapType && nZ({
                  ...oZ,
                  mapType: ZZ
                })
              },
              showAll: !1,
              disabled: JZ
            }), (0, vZ.jsx)(NZ.b, {
              callbacks: {
                dayNight: SZ("dayNight"),
                fallDamage: SZ("fallDamage"),
                survivalGuns: SZ("survivalGuns")
              },
              disabled: JZ,
              advancedMode: !1
            })]
          })
        }), (0, vZ.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, vZ.jsx)(gZ.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: JZ,
            onClick: () => {
              cZ(!0), yZ(!0), AZ(""), GZ.c.createPersonalWorld(oZ).then((ZZ => {
                yZ(!1), uZ(ZZ), !fZ.closed && WZ.current && (QZ(), zZ(ZZ))
              }), (ZZ => {
                console.error("Failed to create personal world:", ZZ), yZ(!1), !fZ.closed && WZ.current ? (AZ(ZZ.message), cZ(!1)) : qZ(ZZ)
              }))
            },
            children: hZ("general:play")
          }), bZ && (0, vZ.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: bZ
          })]
        })]
      })
    }
  },
  8516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(8518),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(1395);
    const NZ = [...GZ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function gZ(ZZ) {
      const {
        disabled: fZ,
        hideWrapper: QZ
      } = ZZ, {
        t: aZ
      } = (0, pZ.J)(), sZ = (ZZ.advancedMode ? NZ.map((fZ => [fZ, ZZ.callbacks[fZ]])) : GZ.i.map((fZ => [fZ, ZZ.callbacks[fZ]]))).map((ZZ => {
        let [QZ, aZ] = ZZ;
        return (0, rZ.jsx)(IZ, {
          plugin: QZ,
          callbacks: aZ,
          disabled: fZ
        }, QZ)
      }));
      return QZ ? (0, rZ.jsx)("div", {
        className: "PluginsGrid",
        children: sZ
      }) : (0, rZ.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rZ.jsx)("div", {
          className: "SectionTitle",
          children: aZ("worldBuilder:pluginsSection")
        }), (0, rZ.jsx)(yZ.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: sZ
        })]
      })
    }

    function IZ(ZZ) {
      let {
        plugin: fZ,
        callbacks: {
          isEnabled: QZ,
          yE: aZ
        },
        disabled: GZ
      } = ZZ;
      const {
        t: NZ
      } = (0, pZ.J)(), gZ = QZ();
      return (0, rZ.jsxs)(yZ.d, {
        level: 2,
        className: sZ()("PluginCard", {
          PluginCardEnabled: gZ,
          PluginCardDisabledForm: GZ
        }),
        "data-pad-focusable": !0,
        "aria-disabled": GZ || void 0,
        onClick: () => {
          GZ || aZ(!gZ)
        },
        children: [(0, rZ.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rZ.jsx)("img", {
            src: `/textures/games/classic/customGames/${fZ}.png`,
            alt: fZ
          })
        }), (0, rZ.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rZ.jsx)("div", {
            className: "PluginCardTitle",
            children: NZ(CZ[fZ])
          }), (0, rZ.jsx)("div", {
            className: "PluginCardDescription",
            children: NZ(KZ[fZ])
          })]
        }), (0, rZ.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: NZ(gZ ? "general:on" : "general:off")
        })]
      })
    }
    const CZ = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      KZ = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39461: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      g: () => IZ
    });
    var aZ = QZ(1581),
      sZ = (QZ(74), QZ(1360)),
      GZ = QZ.n(sZ),
      pZ = QZ(8518),
      yZ = QZ(481),
      rZ = QZ(1509),
      NZ = QZ(1395);

    function gZ(ZZ) {
      let {
        value: fZ,
        onChange: QZ,
        showAll: sZ,
        disabled: gZ = !1
      } = ZZ;
      const {
        t: IZ
      } = (0, rZ.J)();
      return (0, NZ.jsxs)("div", {
        className: GZ()("BloxdForm GamemodeForm", {
          BasicOptions: !sZ
        }),
        children: [(0, NZ.jsx)("div", {
          className: "SectionTitle",
          children: IZ("classic:defaultGamemode")
        }), (0, NZ.jsx)(aZ.d, {
          level: 2,
          className: "SectionBody",
          children: pZ.x.map((ZZ => sZ || (0, pZ.q)(ZZ) ? (0, NZ.jsx)("button", {
            type: "button",
            className: GZ()("WorldGamemode", {
              Selected: fZ === ZZ
            }),
            disabled: gZ,
            onClick: () => {
              QZ(ZZ)
            },
            style: {
              "--background-image": `url(${yZ.B[ZZ]})`
            },
            children: yZ.z[ZZ]
          }, ZZ) : null))
        })]
      })
    }

    function IZ(ZZ) {
      let {
        mapTypes: fZ,
        value: QZ,
        onChange: sZ,
        showAll: gZ,
        disabled: IZ = !1,
        children: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, rZ.J)();
      return (0, NZ.jsxs)("div", {
        className: GZ()("BloxdForm MapTypeForm", {
          BasicOptions: !gZ
        }),
        children: [(0, NZ.jsx)("div", {
          className: "SectionTitle",
          children: KZ("customLobby:mapType")
        }), (0, NZ.jsx)(aZ.d, {
          level: 2,
          className: "SectionBody",
          children: fZ.map((ZZ => gZ || (0, pZ.s)(ZZ) ? (0, NZ.jsx)("button", {
            type: "button",
            className: GZ()("MapType", {
              Selected: QZ === ZZ
            }),
            disabled: IZ,
            onClick: () => {
              sZ(ZZ)
            },
            style: {
              "--background-image": `url(${yZ.p[ZZ]})`
            },
            children: yZ.m[ZZ]
          }, ZZ) : null))
        }), CZ]
      })
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  },
  8514: () => {},
  39451: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);