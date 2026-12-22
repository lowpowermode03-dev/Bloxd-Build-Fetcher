export const id = 148;
export const ids = [148];
export const modules = {
  38886: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(7046),
      pF = yF(1343);

    function uF(FF) {
      let {
        locked: LF,
        children: yF
      } = FF;
      const EF = (0, UF.useRef)(null),
        uF = (0, ZF.d)(EF, "y");
      return (0, pF.jsx)("div", {
        ref: EF,
        className: VF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: uF.before,
          CreateCustomLobbyBodyMoreBelow: uF.after
        }),
        "data-pad-ignore": LF || void 0,
        children: yF
      })
    }
  },
  42145: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      showFirstWorldSetupV2Popup: () => eF
    });
    yF(7930), yF(38875);
    var EF = yF(7080),
      VF = yF(70),
      UF = yF(3086),
      ZF = yF(1469),
      pF = yF(1789),
      uF = yF(38886),
      HF = yF(7935),
      NF = yF(1936),
      rF = yF(1583),
      AF = yF(2992),
      CF = yF(38884),
      JF = yF(7074),
      GF = yF(1343);

    function eF(FF) {
      const LF = {
        requested: !1,
        closed: !1
      };
      pF.NotificationProvider.showCustomPopup({
        body: yF => (0, GF.jsx)(bF, {
          flow: LF,
          close: yF,
          ...FF
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          LF.closed = !0, LF.requested || (0, JF.q)("none")
        }
      })
    }

    function bF(FF) {
      let {
        flow: LF,
        close: yF,
        onCreating: pF,
        onCreated: eF,
        onFailedClosed: bF,
        join: vF
      } = FF;
      const {
        t: QF
      } = (0, ZF.H)(), [MF, wF] = (0, VF.useState)(EF.q), [aF, RF] = (0, VF.useState)(!1), [qF, gF] = (0, VF.useState)(""), fF = (0, AF.c)();
      (0, VF.useEffect)((() => {
        (0, JF.A)()
      }), []);
      const tF = FF => ({
        isEnabled: () => MF.plugins[FF],
        Xk: LF => {
          (0, JF.u)({
            plugin: FF,
            enabled: LF
          }), wF({
            ...MF,
            plugins: {
              ...MF.plugins,
              [FF]: LF
            }
          })
        }
      });
      return (0, GF.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, GF.jsx)(rF.e, {
          children: QF("homePage:myWorld")
        }), (0, GF.jsx)(uF.e, {
          locked: aF,
          children: (0, GF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, GF.jsx)(CF.b, {
              value: MF.defaultGamemode,
              onChange: FF => {
                (0, EF.u)(FF) && FF !== MF.defaultGamemode && ((0, JF.u)({
                  defaultGamemode: FF
                }), wF({
                  ...MF,
                  defaultGamemode: FF
                }))
              },
              showAll: !1,
              disabled: aF
            }), (0, GF.jsx)(CF.d, {
              mapTypes: EF.i,
              value: MF.mapType,
              onChange: FF => {
                (0, EF.x)(FF) && FF !== MF.mapType && ((0, JF.u)({
                  mapType: FF
                }), wF({
                  ...MF,
                  mapType: FF
                }))
              },
              showAll: !1,
              disabled: aF
            }), (0, GF.jsx)(HF.e, {
              callbacks: {
                dayNight: tF("dayNight"),
                fallDamage: tF("fallDamage"),
                survivalGuns: tF("survivalGuns")
              },
              disabled: aF,
              advancedMode: !1
            })]
          })
        }), (0, GF.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, GF.jsx)(NF.i, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: aF,
            onClick: () => {
              LF.requested = !0, RF(!0), pF(!0), gF(""), (0, JF.y)(MF), UF.e.createPersonalWorld(MF).then((FF => {
                pF(!1);
                const EF = eF(FF);
                !LF.closed && fF.current ? (yF(), vF(FF)) : EF || (0, JF.q)("Ar")
              }), (FF => {
                if (console.error("Failed to create personal world:", FF), pF(!1), LF.requested = !1, LF.closed || !fF.current) return (0, JF.q)("none"), void bF(FF);
                gF(FF.message), RF(!1)
              }))
            },
            children: QF("general:play")
          }), qF && (0, GF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: qF
          })]
        })]
      })
    }
  },
  7935: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7080),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(1343);
    const HF = [...UF.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function NF(FF) {
      const {
        disabled: LF,
        hideWrapper: yF
      } = FF, {
        t: EF
      } = (0, ZF.H)(), VF = (FF.advancedMode ? HF.map((LF => [LF, FF.callbacks[LF]])) : UF.j.map((LF => [LF, FF.callbacks[LF]]))).map((FF => {
        let [yF, EF] = FF;
        return (0, uF.jsx)(rF, {
          plugin: yF,
          callbacks: EF,
          disabled: LF
        }, yF)
      }));
      return yF ? (0, uF.jsx)("div", {
        className: "PluginsGrid",
        children: VF
      }) : (0, uF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, uF.jsx)("div", {
          className: "SectionTitle",
          children: EF("worldBuilder:pluginsSection")
        }), (0, uF.jsx)(pF.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: VF
        })]
      })
    }

    function rF(FF) {
      let {
        plugin: LF,
        callbacks: {
          isEnabled: yF,
          Xk: EF
        },
        disabled: UF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)(), NF = yF();
      return (0, uF.jsxs)(pF.d, {
        level: 2,
        className: VF()("PluginCard", {
          PluginCardEnabled: NF,
          PluginCardDisabledForm: UF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": UF || void 0,
        onClick: () => {
          UF || EF(!NF)
        },
        children: [(0, uF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, uF.jsx)("img", {
            src: `/textures/games/classic/customGames/${LF}.png`,
            alt: LF
          })
        }), (0, uF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, uF.jsx)("div", {
            className: "PluginCardTitle",
            children: HF(AF[LF])
          }), (0, uF.jsx)("div", {
            className: "PluginCardDescription",
            children: HF(CF[LF])
          })]
        }), (0, uF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HF(NF ? "general:on" : "general:off")
        })]
      })
    }
    const AF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      CF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38884: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      d: () => rF
    });
    var EF = yF(1546),
      VF = (yF(70), yF(1302)),
      UF = yF.n(VF),
      ZF = yF(7080),
      pF = yF(430),
      uF = yF(1469),
      HF = yF(1343);

    function NF(FF) {
      let {
        value: LF,
        onChange: yF,
        showAll: VF,
        disabled: NF = !1
      } = FF;
      const {
        t: rF
      } = (0, uF.H)();
      return (0, HF.jsxs)("div", {
        className: UF()("BloxdForm GamemodeForm", {
          BasicOptions: !VF
        }),
        children: [(0, HF.jsx)("div", {
          className: "SectionTitle",
          children: rF("classic:defaultGamemode")
        }), (0, HF.jsx)(EF.d, {
          level: 2,
          className: "SectionBody",
          children: ZF.D.map((FF => VF || (0, ZF.u)(FF) ? (0, HF.jsx)("button", {
            type: "button",
            className: UF()("WorldGamemode", {
              Selected: LF === FF
            }),
            disabled: NF,
            onClick: () => {
              yF(FF)
            },
            style: {
              "--background-image": `url(${pF.z[FF]})`
            },
            children: pF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function rF(FF) {
      let {
        mapTypes: LF,
        value: yF,
        onChange: VF,
        showAll: NF,
        disabled: rF = !1,
        children: AF
      } = FF;
      const {
        t: CF
      } = (0, uF.H)();
      return (0, HF.jsxs)("div", {
        className: UF()("BloxdForm MapTypeForm", {
          BasicOptions: !NF
        }),
        children: [(0, HF.jsx)("div", {
          className: "SectionTitle",
          children: CF("customLobby:mapType")
        }), (0, HF.jsx)(EF.d, {
          level: 2,
          className: "SectionBody",
          children: LF.map((FF => NF || (0, ZF.x)(FF) ? (0, HF.jsx)("button", {
            type: "button",
            className: UF()("MapType", {
              Selected: yF === FF
            }),
            disabled: rF,
            onClick: () => {
              VF(FF)
            },
            style: {
              "--background-image": `url(${pF.i[FF]})`
            },
            children: pF.g[FF]
          }, FF) : null))
        }), AF]
      })
    }
  },
  7930: () => {},
  38875: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);