export const id = 150;
export const ids = [150, 151];
export const modules = {
  39647: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(2365),
      yC = zC(1449);

    function kC(CC) {
      let {
        locked: FC,
        children: zC
      } = CC;
      const IC = (0, cC.useRef)(null),
        kC = (0, gC.j)(IC, "y");
      return (0, yC.jsx)("div", {
        ref: IC,
        className: wC()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kC.before,
          CreateCustomLobbyBodyMoreBelow: kC.after
        }),
        "data-pad-ignore": FC || void 0,
        children: zC
      })
    }
  },
  42897: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      showFirstWorldSetupPopup: () => iC
    });
    zC(8850), zC(39630);
    var IC = zC(8861),
      wC = zC(81),
      cC = zC(3307),
      gC = zC(1598),
      yC = zC(1874),
      kC = zC(39647),
      GC = zC(8857),
      vC = zC(1992),
      pC = zC(1692),
      nC = zC(3209),
      MC = zC(39640),
      NC = zC(1449);

    function iC(CC) {
      const FC = {
        closed: !1
      };
      yC.NotificationProvider.showCustomPopup({
        body: zC => (0, NC.jsx)(tC, {
          flow: FC,
          close: zC,
          ...CC
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          FC.closed = !0
        }
      })
    }

    function tC(CC) {
      let {
        flow: FC,
        close: zC,
        onCreating: yC,
        onCreated: iC,
        onFailedClosed: tC,
        join: JC
      } = CC;
      const {
        t: fC
      } = (0, gC.D)(), [UC, SC] = (0, wC.useState)(IC.m), [PC, WC] = (0, wC.useState)(!1), [VC, aC] = (0, wC.useState)(""), HC = (0, nC.c)(), RC = CC => ({
        isEnabled: () => UC.plugins[CC],
        gR: FC => {
          SC({
            ...UC,
            plugins: {
              ...UC.plugins,
              [CC]: FC
            }
          })
        }
      });
      return (0, NC.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, NC.jsx)(pC.c, {
          children: fC("homePage:myWorld")
        }), (0, NC.jsx)(kC.b, {
          locked: PC,
          children: (0, NC.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, NC.jsx)(MC.b, {
              value: UC.defaultGamemode,
              onChange: CC => {
                (0, IC.n)(CC) && CC !== UC.defaultGamemode && SC({
                  ...UC,
                  defaultGamemode: CC
                })
              },
              showAll: !1,
              disabled: PC
            }), (0, NC.jsx)(MC.d, {
              mapTypes: IC.d,
              value: UC.mapType,
              onChange: CC => {
                (0, IC.o)(CC) && CC !== UC.mapType && SC({
                  ...UC,
                  mapType: CC
                })
              },
              showAll: !1,
              disabled: PC
            }), (0, NC.jsx)(GC.d, {
              callbacks: {
                dayNight: RC("dayNight"),
                fallDamage: RC("fallDamage"),
                survivalGuns: RC("survivalGuns")
              },
              disabled: PC,
              advancedMode: !1
            })]
          })
        }), (0, NC.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, NC.jsx)(vC.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: PC,
            onClick: () => {
              WC(!0), yC(!0), aC(""), cC.b.createPersonalWorld(UC).then((CC => {
                yC(!1), iC(CC), !FC.closed && HC.current && (zC(), JC(CC))
              }), (CC => {
                console.error("Failed to create personal world:", CC), yC(!1), !FC.closed && HC.current ? (aC(CC.message), WC(!1)) : tC(CC)
              }))
            },
            children: fC("general:play")
          }), VC && (0, NC.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: VC
          })]
        })]
      })
    }
  },
  8857: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8861),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(1449);
    const GC = [...cC.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vC(CC) {
      const {
        disabled: FC,
        hideWrapper: zC
      } = CC, {
        t: IC
      } = (0, gC.D)(), wC = (CC.advancedMode ? GC.map((FC => [FC, CC.callbacks[FC]])) : cC.h.map((FC => [FC, CC.callbacks[FC]]))).map((CC => {
        let [zC, IC] = CC;
        return (0, kC.jsx)(pC, {
          plugin: zC,
          callbacks: IC,
          disabled: FC
        }, zC)
      }));
      return zC ? (0, kC.jsx)("div", {
        className: "PluginsGrid",
        children: wC
      }) : (0, kC.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, kC.jsx)("div", {
          className: "SectionTitle",
          children: IC("worldBuilder:pluginsSection")
        }), (0, kC.jsx)(yC.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: wC
        })]
      })
    }

    function pC(CC) {
      let {
        plugin: FC,
        callbacks: {
          isEnabled: zC,
          gR: IC
        },
        disabled: cC
      } = CC;
      const {
        t: GC
      } = (0, gC.D)(), vC = zC();
      return (0, kC.jsxs)(yC.d, {
        level: 2,
        className: wC()("PluginCard", {
          PluginCardEnabled: vC,
          PluginCardDisabledForm: cC
        }),
        "data-pad-focusable": !0,
        "aria-disabled": cC || void 0,
        onClick: () => {
          cC || IC(!vC)
        },
        children: [(0, kC.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, kC.jsx)("img", {
            src: `/textures/games/classic/customGames/${FC}.png`,
            alt: FC
          })
        }), (0, kC.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, kC.jsx)("div", {
            className: "PluginCardTitle",
            children: GC(nC[FC])
          }), (0, kC.jsx)("div", {
            className: "PluginCardDescription",
            children: GC(MC[FC])
          })]
        }), (0, kC.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: GC(vC ? "general:on" : "general:off")
        })]
      })
    }
    const nC = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      MC = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39640: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => pC
    });
    var IC = zC(1644),
      wC = (zC(81), zC(1420)),
      cC = zC.n(wC),
      gC = zC(8861),
      yC = zC(481),
      kC = zC(1598),
      GC = zC(1449);

    function vC(CC) {
      let {
        value: FC,
        onChange: zC,
        showAll: wC,
        disabled: vC = !1
      } = CC;
      const {
        t: pC
      } = (0, kC.D)();
      return (0, GC.jsxs)("div", {
        className: cC()("BloxdForm GamemodeForm", {
          BasicOptions: !wC
        }),
        children: [(0, GC.jsx)("div", {
          className: "SectionTitle",
          children: pC("classic:defaultGamemode")
        }), (0, GC.jsx)(IC.d, {
          level: 2,
          className: "SectionBody",
          children: gC.t.map((CC => wC || (0, gC.n)(CC) ? (0, GC.jsx)("button", {
            type: "button",
            className: cC()("WorldGamemode", {
              Selected: FC === CC
            }),
            disabled: vC,
            onClick: () => {
              zC(CC)
            },
            style: {
              "--background-image": `url(${yC.B[CC]})`
            },
            children: yC.z[CC]
          }, CC) : null))
        })]
      })
    }

    function pC(CC) {
      let {
        mapTypes: FC,
        value: zC,
        onChange: wC,
        showAll: vC,
        disabled: pC = !1,
        children: nC
      } = CC;
      const {
        t: MC
      } = (0, kC.D)();
      return (0, GC.jsxs)("div", {
        className: cC()("BloxdForm MapTypeForm", {
          BasicOptions: !vC
        }),
        children: [(0, GC.jsx)("div", {
          className: "SectionTitle",
          children: MC("customLobby:mapType")
        }), (0, GC.jsx)(IC.d, {
          level: 2,
          className: "SectionBody",
          children: FC.map((CC => vC || (0, gC.o)(CC) ? (0, GC.jsx)("button", {
            type: "button",
            className: cC()("MapType", {
              Selected: zC === CC
            }),
            disabled: pC,
            onClick: () => {
              wC(CC)
            },
            style: {
              "--background-image": `url(${yC.r[CC]})`
            },
            children: yC.n[CC]
          }, CC) : null))
        }), nC]
      })
    }
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  },
  8850: () => {},
  39630: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);