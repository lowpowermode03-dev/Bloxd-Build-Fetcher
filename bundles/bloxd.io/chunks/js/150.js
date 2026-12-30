export const id = 150;
export const ids = [150, 151];
export const modules = {
  39703: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(2371),
      vD = aD(1435);

    function nD(DD) {
      let {
        locked: ED,
        children: aD
      } = DD;
      const cD = (0, kD.useRef)(null),
        nD = (0, TD.j)(cD, "y");
      return (0, vD.jsx)("div", {
        ref: cD,
        className: mD()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: nD.before,
          CreateCustomLobbyBodyMoreBelow: nD.after
        }),
        "data-pad-ignore": ED || void 0,
        children: aD
      })
    }
  },
  42908: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      showFirstWorldSetupPopup: () => FD
    });
    aD(8716), aD(39693);
    var cD = aD(8726),
      mD = aD(70),
      kD = aD(3259),
      TD = aD(1522),
      vD = aD(1870),
      nD = aD(39703),
      sD = aD(8719),
      ID = aD(2012),
      uD = aD(1642),
      yD = aD(3166),
      SD = aD(39700),
      CD = aD(1435);

    function FD(DD) {
      const ED = {
        closed: !1
      };
      vD.NotificationProvider.showCustomPopup({
        body: aD => (0, CD.jsx)(jD, {
          flow: ED,
          close: aD,
          ...DD
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          ED.closed = !0
        }
      })
    }

    function jD(DD) {
      let {
        flow: ED,
        close: aD,
        onCreating: vD,
        onCreated: FD,
        onFailedClosed: jD,
        join: VD
      } = DD;
      const {
        t: eD
      } = (0, TD.H)(), [bD, WD] = (0, mD.useState)(cD.v), [wD, MD] = (0, mD.useState)(!1), [AD, PD] = (0, mD.useState)(""), ND = (0, yD.e)(), GD = DD => ({
        isEnabled: () => bD.plugins[DD],
        nG: ED => {
          WD({
            ...bD,
            plugins: {
              ...bD.plugins,
              [DD]: ED
            }
          })
        }
      });
      return (0, CD.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, CD.jsx)(uD.e, {
          children: eD("homePage:myWorld")
        }), (0, CD.jsx)(nD.d, {
          locked: wD,
          children: (0, CD.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, CD.jsx)(SD.c, {
              value: bD.defaultGamemode,
              onChange: DD => {
                (0, cD.z)(DD) && DD !== bD.defaultGamemode && WD({
                  ...bD,
                  defaultGamemode: DD
                })
              },
              showAll: !1,
              disabled: wD
            }), (0, CD.jsx)(SD.f, {
              mapTypes: cD.j,
              value: bD.mapType,
              onChange: DD => {
                (0, cD.A)(DD) && DD !== bD.mapType && WD({
                  ...bD,
                  mapType: DD
                })
              },
              showAll: !1,
              disabled: wD
            }), (0, CD.jsx)(sD.c, {
              callbacks: {
                dayNight: GD("dayNight"),
                fallDamage: GD("fallDamage"),
                survivalGuns: GD("survivalGuns")
              },
              disabled: wD,
              advancedMode: !1
            })]
          })
        }), (0, CD.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, CD.jsx)(ID.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: wD,
            onClick: () => {
              MD(!0), vD(!0), PD(""), kD.b.createPersonalWorld(bD).then((DD => {
                vD(!1), FD(DD), !ED.closed && ND.current && (aD(), VD(DD))
              }), (DD => {
                console.error("Failed to create personal world:", DD), vD(!1), !ED.closed && ND.current ? (PD(DD.message), MD(!1)) : jD(DD)
              }))
            },
            children: eD("general:play")
          }), AD && (0, CD.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: AD
          })]
        })]
      })
    }
  },
  8719: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(8726),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(1435);
    const sD = [...kD.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function ID(DD) {
      const {
        disabled: ED,
        hideWrapper: aD
      } = DD, {
        t: cD
      } = (0, TD.H)(), mD = (DD.advancedMode ? sD.map((ED => [ED, DD.callbacks[ED]])) : kD.m.map((ED => [ED, DD.callbacks[ED]]))).map((DD => {
        let [aD, cD] = DD;
        return (0, nD.jsx)(uD, {
          plugin: aD,
          callbacks: cD,
          disabled: ED
        }, aD)
      }));
      return aD ? (0, nD.jsx)("div", {
        className: "PluginsGrid",
        children: mD
      }) : (0, nD.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, nD.jsx)("div", {
          className: "SectionTitle",
          children: cD("worldBuilder:pluginsSection")
        }), (0, nD.jsx)(vD.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: mD
        })]
      })
    }

    function uD(DD) {
      let {
        plugin: ED,
        callbacks: {
          isEnabled: aD,
          nG: cD
        },
        disabled: kD
      } = DD;
      const {
        t: sD
      } = (0, TD.H)(), ID = aD();
      return (0, nD.jsxs)(vD.c, {
        level: 2,
        className: mD()("PluginCard", {
          PluginCardEnabled: ID,
          PluginCardDisabledForm: kD
        }),
        "data-pad-focusable": !0,
        "aria-disabled": kD || void 0,
        onClick: () => {
          kD || cD(!ID)
        },
        children: [(0, nD.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, nD.jsx)("img", {
            src: `/textures/games/classic/customGames/${ED}.png`,
            alt: ED
          })
        }), (0, nD.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, nD.jsx)("div", {
            className: "PluginCardTitle",
            children: sD(yD[ED])
          }), (0, nD.jsx)("div", {
            className: "PluginCardDescription",
            children: sD(SD[ED])
          })]
        }), (0, nD.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: sD(ID ? "general:on" : "general:off")
        })]
      })
    }
    const yD = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      SD = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39700: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      f: () => uD
    });
    var cD = aD(1583),
      mD = (aD(70), aD(1399)),
      kD = aD.n(mD),
      TD = aD(8726),
      vD = aD(442),
      nD = aD(1522),
      sD = aD(1435);

    function ID(DD) {
      let {
        value: ED,
        onChange: aD,
        showAll: mD,
        disabled: ID = !1
      } = DD;
      const {
        t: uD
      } = (0, nD.H)();
      return (0, sD.jsxs)("div", {
        className: kD()("BloxdForm GamemodeForm", {
          BasicOptions: !mD
        }),
        children: [(0, sD.jsx)("div", {
          className: "SectionTitle",
          children: uD("classic:defaultGamemode")
        }), (0, sD.jsx)(cD.c, {
          level: 2,
          className: "SectionBody",
          children: TD.E.map((DD => mD || (0, TD.z)(DD) ? (0, sD.jsx)("button", {
            type: "button",
            className: kD()("WorldGamemode", {
              Selected: ED === DD
            }),
            disabled: ID,
            onClick: () => {
              aD(DD)
            },
            style: {
              "--background-image": `url(${vD.C[DD]})`
            },
            children: vD.B[DD]
          }, DD) : null))
        })]
      })
    }

    function uD(DD) {
      let {
        mapTypes: ED,
        value: aD,
        onChange: mD,
        showAll: ID,
        disabled: uD = !1,
        children: yD
      } = DD;
      const {
        t: SD
      } = (0, nD.H)();
      return (0, sD.jsxs)("div", {
        className: kD()("BloxdForm MapTypeForm", {
          BasicOptions: !ID
        }),
        children: [(0, sD.jsx)("div", {
          className: "SectionTitle",
          children: SD("customLobby:mapType")
        }), (0, sD.jsx)(cD.c, {
          level: 2,
          className: "SectionBody",
          children: ED.map((DD => ID || (0, TD.A)(DD) ? (0, sD.jsx)("button", {
            type: "button",
            className: kD()("MapType", {
              Selected: aD === DD
            }),
            disabled: uD,
            onClick: () => {
              mD(DD)
            },
            style: {
              "--background-image": `url(${vD.l[DD]})`
            },
            children: vD.k[DD]
          }, DD) : null))
        }), yD]
      })
    }
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  },
  8716: () => {},
  39693: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);