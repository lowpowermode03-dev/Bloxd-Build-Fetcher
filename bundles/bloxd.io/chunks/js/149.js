export const id = 149;
export const ids = [149, 150];
export const modules = {
  39444: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(2357),
      VK = iK(1368);

    function rK(KK) {
      let {
        locked: wK,
        children: iK
      } = KK;
      const pK = (0, AK.useRef)(null),
        rK = (0, XK.f)(pK, "y");
      return (0, VK.jsx)("div", {
        ref: pK,
        className: aK()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rK.before,
          CreateCustomLobbyBodyMoreBelow: rK.after
        }),
        "data-pad-ignore": wK || void 0,
        children: iK
      })
    }
  },
  42599: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      showFirstWorldSetupPopup: () => tK
    });
    iK(8767), iK(39422);
    var pK = iK(8773),
      aK = iK(59),
      AK = iK(3254),
      XK = iK(1496),
      VK = iK(1854),
      rK = iK(39444),
      QK = iK(8770),
      WK = iK(1974),
      UK = iK(1606),
      vK = iK(3165),
      sK = iK(39435),
      jK = iK(1368);

    function tK(KK) {
      const wK = {
        closed: !1
      };
      VK.NotificationProvider.showCustomPopup({
        body: iK => (0, jK.jsx)(RK, {
          flow: wK,
          close: iK,
          ...KK
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          wK.closed = !0
        }
      })
    }

    function RK(KK) {
      let {
        flow: wK,
        close: iK,
        onCreating: VK,
        onCreated: tK,
        onFailedClosed: RK,
        join: cK
      } = KK;
      const {
        t: PK
      } = (0, XK.C)(), [uK, YK] = (0, aK.useState)(pK.x), [qK, gK] = (0, aK.useState)(!1), [IK, LK] = (0, aK.useState)(""), HK = (0, vK.e)(), hK = KK => ({
        isEnabled: () => uK.plugins[KK],
        kN: wK => {
          YK({
            ...uK,
            plugins: {
              ...uK.plugins,
              [KK]: wK
            }
          })
        }
      });
      return (0, jK.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, jK.jsx)(UK.d, {
          children: PK("homePage:myWorld")
        }), (0, jK.jsx)(rK.d, {
          locked: qK,
          children: (0, jK.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, jK.jsx)(sK.b, {
              value: uK.defaultGamemode,
              onChange: KK => {
                (0, pK.A)(KK) && KK !== uK.defaultGamemode && YK({
                  ...uK,
                  defaultGamemode: KK
                })
              },
              showAll: !1,
              disabled: qK
            }), (0, jK.jsx)(sK.d, {
              mapTypes: pK.i,
              value: uK.mapType,
              onChange: KK => {
                (0, pK.E)(KK) && KK !== uK.mapType && YK({
                  ...uK,
                  mapType: KK
                })
              },
              showAll: !1,
              disabled: qK
            }), (0, jK.jsx)(QK.b, {
              callbacks: {
                dayNight: hK("dayNight"),
                fallDamage: hK("fallDamage"),
                survivalGuns: hK("survivalGuns")
              },
              disabled: qK,
              advancedMode: !1
            })]
          })
        }), (0, jK.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, jK.jsx)(WK.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: qK,
            onClick: () => {
              gK(!0), VK(!0), LK(""), AK.d.createPersonalWorld(uK).then((KK => {
                VK(!1), tK(KK), !wK.closed && HK.current && (iK(), cK(KK))
              }), (KK => {
                console.error("Failed to create personal world:", KK), VK(!1), !wK.closed && HK.current ? (LK(KK.message), gK(!1)) : RK(KK)
              }))
            },
            children: PK("general:play")
          }), IK && (0, jK.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: IK
          })]
        })]
      })
    }
  },
  8770: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(8773),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(1368);
    const QK = [...AK.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function WK(KK) {
      const {
        disabled: wK,
        hideWrapper: iK
      } = KK, {
        t: pK
      } = (0, XK.C)(), aK = (KK.advancedMode ? QK.map((wK => [wK, KK.callbacks[wK]])) : AK.m.map((wK => [wK, KK.callbacks[wK]]))).map((KK => {
        let [iK, pK] = KK;
        return (0, rK.jsx)(UK, {
          plugin: iK,
          callbacks: pK,
          disabled: wK
        }, iK)
      }));
      return iK ? (0, rK.jsx)("div", {
        className: "PluginsGrid",
        children: aK
      }) : (0, rK.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rK.jsx)("div", {
          className: "SectionTitle",
          children: pK("worldBuilder:pluginsSection")
        }), (0, rK.jsx)(VK.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: aK
        })]
      })
    }

    function UK(KK) {
      let {
        plugin: wK,
        callbacks: {
          isEnabled: iK,
          kN: pK
        },
        disabled: AK
      } = KK;
      const {
        t: QK
      } = (0, XK.C)(), WK = iK();
      return (0, rK.jsxs)(VK.d, {
        level: 2,
        className: aK()("PluginCard", {
          PluginCardEnabled: WK,
          PluginCardDisabledForm: AK
        }),
        "data-pad-focusable": !0,
        "aria-disabled": AK || void 0,
        onClick: () => {
          AK || pK(!WK)
        },
        children: [(0, rK.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rK.jsx)("img", {
            src: `/textures/games/classic/customGames/${wK}.png`,
            alt: wK
          })
        }), (0, rK.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rK.jsx)("div", {
            className: "PluginCardTitle",
            children: QK(vK[wK])
          }), (0, rK.jsx)("div", {
            className: "PluginCardDescription",
            children: QK(sK[wK])
          })]
        }), (0, rK.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: QK(WK ? "general:on" : "general:off")
        })]
      })
    }
    const vK = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      sK = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39435: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      d: () => UK
    });
    var pK = iK(1574),
      aK = (iK(59), iK(1340)),
      AK = iK.n(aK),
      XK = iK(8773),
      VK = iK(438),
      rK = iK(1496),
      QK = iK(1368);

    function WK(KK) {
      let {
        value: wK,
        onChange: iK,
        showAll: aK,
        disabled: WK = !1
      } = KK;
      const {
        t: UK
      } = (0, rK.C)();
      return (0, QK.jsxs)("div", {
        className: AK()("BloxdForm GamemodeForm", {
          BasicOptions: !aK
        }),
        children: [(0, QK.jsx)("div", {
          className: "SectionTitle",
          children: UK("classic:defaultGamemode")
        }), (0, QK.jsx)(pK.d, {
          level: 2,
          className: "SectionBody",
          children: XK.L.map((KK => aK || (0, XK.A)(KK) ? (0, QK.jsx)("button", {
            type: "button",
            className: AK()("WorldGamemode", {
              Selected: wK === KK
            }),
            disabled: WK,
            onClick: () => {
              iK(KK)
            },
            style: {
              "--background-image": `url(${VK.H[KK]})`
            },
            children: VK.D[KK]
          }, KK) : null))
        })]
      })
    }

    function UK(KK) {
      let {
        mapTypes: wK,
        value: iK,
        onChange: aK,
        showAll: WK,
        disabled: UK = !1,
        children: vK
      } = KK;
      const {
        t: sK
      } = (0, rK.C)();
      return (0, QK.jsxs)("div", {
        className: AK()("BloxdForm MapTypeForm", {
          BasicOptions: !WK
        }),
        children: [(0, QK.jsx)("div", {
          className: "SectionTitle",
          children: sK("customLobby:mapType")
        }), (0, QK.jsx)(pK.d, {
          level: 2,
          className: "SectionBody",
          children: wK.map((KK => WK || (0, XK.E)(KK) ? (0, QK.jsx)("button", {
            type: "button",
            className: AK()("MapType", {
              Selected: iK === KK
            }),
            disabled: UK,
            onClick: () => {
              aK(KK)
            },
            style: {
              "--background-image": `url(${VK.m[KK]})`
            },
            children: VK.l[KK]
          }, KK) : null))
        }), vK]
      })
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  },
  8767: () => {},
  39422: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);