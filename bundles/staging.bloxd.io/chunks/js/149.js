export const id = 149;
export const ids = [149];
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
  42152: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      showFirstWorldSetupPopup: () => bF
    });
    yF(7930), yF(38875);
    var EF = yF(7080),
      VF = yF(70),
      UF = yF(3086),
      ZF = yF(1469),
      pF = yF(1789),
      uF = yF(38886),
      HF = yF(1824),
      NF = yF(7935),
      rF = yF(1936),
      AF = yF(1583),
      CF = yF(2992),
      JF = yF(38884),
      GF = yF(7074),
      eF = yF(1343);

    function bF(FF) {
      const LF = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      pF.NotificationProvider.showCustomPopup({
        body: yF => (0, eF.jsx)(vF, {
          flow: LF,
          close: yF,
          ...FF
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          LF.requestClose("x")
        },
        dismiss: () => {
          LF.requestClose("back")
        },
        onClose: () => {
          LF.closed = !0, LF.requested || (0, GF.q)("none")
        }
      })
    }

    function vF(FF) {
      let {
        flow: LF,
        close: yF,
        onCreating: pF,
        onCreated: bF,
        onFailedClosed: vF,
        join: QF
      } = FF;
      const {
        t: MF
      } = (0, ZF.H)(), [wF, aF] = (0, VF.useState)(EF.q), [RF, qF] = (0, VF.useState)(!1), [gF, fF] = (0, VF.useState)(!1), [tF, XF] = (0, VF.useState)(""), kF = (0, VF.useRef)(performance.now()), PF = (0, CF.c)();
      (0, VF.useEffect)((() => {
        (0, GF.A)()
      }), []);
      const nF = () => (performance.now() - kF.current) / 1e3,
        IF = FF => ({
          isEnabled: () => wF.plugins[FF],
          Xk: LF => {
            (0, GF.u)({
              plugin: FF,
              enabled: LF
            }), aF({
              ...wF,
              plugins: {
                ...wF.plugins,
                [FF]: LF
              }
            })
          }
        }),
        DF = FF => {
          (0, GF.j)(FF, nF()), LF.requested = !0, fF(!0), pF(!0), XF(""), (0, GF.y)(wF), UF.e.createPersonalWorld(wF).then((FF => {
            pF(!1);
            const EF = bF(FF);
            !LF.closed && PF.current ? (yF(), QF(FF)) : EF || (0, GF.q)("Ar")
          }), (FF => {
            if (console.error("Failed to create personal world:", FF), pF(!1), LF.requested = !1, LF.closed || !PF.current) return (0, GF.q)("none"), void vF(FF);
            XF(FF.message), fF(!1)
          }))
        };
      (0, VF.useLayoutEffect)((() => {
        LF.requestClose = FF => {
          if (LF.requested || tF) return (0, GF.j)(FF, nF()), void yF();
          DF(FF)
        }
      }));
      const WF = (0, GF.f)(wF, MF);
      return (0, eF.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, eF.jsx)(AF.e, {
          children: MF("homePage:myWorld")
        }), (0, eF.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, eF.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: WF
          }), (0, eF.jsx)(rF.i, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: gF,
            onClick: () => {
              DF("play")
            },
            children: MF("general:play")
          }), tF && (0, eF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: tF
          }), (0, eF.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": RF,
            disabled: gF,
            onClick: () => {
              RF || (0, GF.n)(), qF(!RF)
            },
            children: [MF("general:customize"), (0, eF.jsx)(HF.b, {
              name: RF ? "caret-up" : "caret-down"
            })]
          })]
        }), RF && (0, eF.jsx)(uF.e, {
          locked: gF,
          children: (0, eF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, eF.jsx)(JF.b, {
              value: wF.defaultGamemode,
              onChange: FF => {
                (0, EF.u)(FF) && FF !== wF.defaultGamemode && ((0, GF.u)({
                  defaultGamemode: FF
                }), aF({
                  ...wF,
                  defaultGamemode: FF
                }))
              },
              showAll: !1,
              disabled: gF
            }), (0, eF.jsx)(JF.d, {
              mapTypes: EF.i,
              value: wF.mapType,
              onChange: FF => {
                (0, EF.x)(FF) && FF !== wF.mapType && ((0, GF.u)({
                  mapType: FF
                }), aF({
                  ...wF,
                  mapType: FF
                }))
              },
              showAll: !1,
              disabled: gF
            }), (0, eF.jsx)(NF.e, {
              callbacks: {
                dayNight: IF("dayNight"),
                fallDamage: IF("fallDamage"),
                survivalGuns: IF("survivalGuns")
              },
              disabled: gF,
              advancedMode: !1
            })]
          })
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