export const id = 149;
export const ids = [149, 150];
export const modules = {
  39530: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(2470),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        locked: dw,
        children: xw
      } = ww;
      const sw = (0, ow.useRef)(null),
        Ww = (0, vw.e)(sw, "y");
      return (0, Ow.jsx)("div", {
        ref: sw,
        className: Kw()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ww.before,
          CreateCustomLobbyBodyMoreBelow: Ww.after
        }),
        "data-pad-ignore": dw || void 0,
        children: xw
      })
    }
  },
  42679: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      showFirstWorldSetupPopup: () => Yw
    });
    xw(8660), xw(39523);
    var sw = xw(8669),
      Kw = xw(66),
      ow = xw(3292),
      vw = xw(1567),
      Ow = xw(1897),
      Ww = xw(39530),
      Sw = xw(8663),
      Cw = xw(2053),
      Hw = xw(1685),
      bw = xw(3215),
      mw = xw(39528),
      Dw = xw(1446);

    function Yw(ww) {
      const dw = {
        closed: !1
      };
      Ow.NotificationProvider.showCustomPopup({
        body: xw => (0, Dw.jsx)(tw, {
          flow: dw,
          close: xw,
          ...ww
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          dw.closed = !0
        }
      })
    }

    function tw(ww) {
      let {
        flow: dw,
        close: xw,
        onCreating: Ow,
        onCreated: Yw,
        onFailedClosed: tw,
        join: Mw
      } = ww;
      const {
        t: nw
      } = (0, vw.I)(), [Vw, Iw] = (0, Kw.useState)(sw.t), [Nw, Pw] = (0, Kw.useState)(!1), [yw, Ew] = (0, Kw.useState)(""), fw = (0, bw.e)(), Jw = ww => ({
        isEnabled: () => Vw.plugins[ww],
        yE: dw => {
          Iw({
            ...Vw,
            plugins: {
              ...Vw.plugins,
              [ww]: dw
            }
          })
        }
      });
      return (0, Dw.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Dw.jsx)(Hw.d, {
          children: nw("homePage:myWorld")
        }), (0, Dw.jsx)(Ww.b, {
          locked: Nw,
          children: (0, Dw.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Dw.jsx)(mw.b, {
              value: Vw.defaultGamemode,
              onChange: ww => {
                (0, sw.x)(ww) && ww !== Vw.defaultGamemode && Iw({
                  ...Vw,
                  defaultGamemode: ww
                })
              },
              showAll: !1,
              disabled: Nw
            }), (0, Dw.jsx)(mw.c, {
              mapTypes: sw.j,
              value: Vw.mapType,
              onChange: ww => {
                (0, sw.z)(ww) && ww !== Vw.mapType && Iw({
                  ...Vw,
                  mapType: ww
                })
              },
              showAll: !1,
              disabled: Nw
            }), (0, Dw.jsx)(Sw.d, {
              callbacks: {
                dayNight: Jw("dayNight"),
                fallDamage: Jw("fallDamage"),
                survivalGuns: Jw("survivalGuns")
              },
              disabled: Nw,
              advancedMode: !1
            })]
          })
        }), (0, Dw.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Dw.jsx)(Cw.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Nw,
            onClick: () => {
              Pw(!0), Ow(!0), Ew(""), ow.c.createPersonalWorld(Vw).then((ww => {
                Ow(!1), Yw(ww), !dw.closed && fw.current && (xw(), Mw(ww))
              }), (ww => {
                console.error("Failed to create personal world:", ww), Ow(!1), !dw.closed && fw.current ? (Ew(ww.message), Pw(!1)) : tw(ww)
              }))
            },
            children: nw("general:play")
          }), yw && (0, Dw.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: yw
          })]
        })]
      })
    }
  },
  8663: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(8669),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(1446);
    const Sw = [...ow.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Cw(ww) {
      const {
        disabled: dw,
        hideWrapper: xw
      } = ww, {
        t: sw
      } = (0, vw.I)(), Kw = (ww.advancedMode ? Sw.map((dw => [dw, ww.callbacks[dw]])) : ow.l.map((dw => [dw, ww.callbacks[dw]]))).map((ww => {
        let [xw, sw] = ww;
        return (0, Ww.jsx)(Hw, {
          plugin: xw,
          callbacks: sw,
          disabled: dw
        }, xw)
      }));
      return xw ? (0, Ww.jsx)("div", {
        className: "PluginsGrid",
        children: Kw
      }) : (0, Ww.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ww.jsx)("div", {
          className: "SectionTitle",
          children: sw("worldBuilder:pluginsSection")
        }), (0, Ww.jsx)(Ow.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Kw
        })]
      })
    }

    function Hw(ww) {
      let {
        plugin: dw,
        callbacks: {
          isEnabled: xw,
          yE: sw
        },
        disabled: ow
      } = ww;
      const {
        t: Sw
      } = (0, vw.I)(), Cw = xw();
      return (0, Ww.jsxs)(Ow.e, {
        level: 2,
        className: Kw()("PluginCard", {
          PluginCardEnabled: Cw,
          PluginCardDisabledForm: ow
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ow || void 0,
        onClick: () => {
          ow || sw(!Cw)
        },
        children: [(0, Ww.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ww.jsx)("img", {
            src: `/textures/games/classic/customGames/${dw}.png`,
            alt: dw
          })
        }), (0, Ww.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ww.jsx)("div", {
            className: "PluginCardTitle",
            children: Sw(bw[dw])
          }), (0, Ww.jsx)("div", {
            className: "PluginCardDescription",
            children: Sw(mw[dw])
          })]
        }), (0, Ww.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Sw(Cw ? "general:on" : "general:off")
        })]
      })
    }
    const bw = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      mw = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39528: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      c: () => Hw
    });
    var sw = xw(1649),
      Kw = (xw(66), xw(1412)),
      ow = xw.n(Kw),
      vw = xw(8669),
      Ow = xw(486),
      Ww = xw(1567),
      Sw = xw(1446);

    function Cw(ww) {
      let {
        value: dw,
        onChange: xw,
        showAll: Kw,
        disabled: Cw = !1
      } = ww;
      const {
        t: Hw
      } = (0, Ww.I)();
      return (0, Sw.jsxs)("div", {
        className: ow()("BloxdForm GamemodeForm", {
          BasicOptions: !Kw
        }),
        children: [(0, Sw.jsx)("div", {
          className: "SectionTitle",
          children: Hw("classic:defaultGamemode")
        }), (0, Sw.jsx)(sw.e, {
          level: 2,
          className: "SectionBody",
          children: vw.E.map((ww => Kw || (0, vw.x)(ww) ? (0, Sw.jsx)("button", {
            type: "button",
            className: ow()("WorldGamemode", {
              Selected: dw === ww
            }),
            disabled: Cw,
            onClick: () => {
              xw(ww)
            },
            style: {
              "--background-image": `url(${Ow.F[ww]})`
            },
            children: Ow.C[ww]
          }, ww) : null))
        })]
      })
    }

    function Hw(ww) {
      let {
        mapTypes: dw,
        value: xw,
        onChange: Kw,
        showAll: Cw,
        disabled: Hw = !1,
        children: bw
      } = ww;
      const {
        t: mw
      } = (0, Ww.I)();
      return (0, Sw.jsxs)("div", {
        className: ow()("BloxdForm MapTypeForm", {
          BasicOptions: !Cw
        }),
        children: [(0, Sw.jsx)("div", {
          className: "SectionTitle",
          children: mw("customLobby:mapType")
        }), (0, Sw.jsx)(sw.e, {
          level: 2,
          className: "SectionBody",
          children: dw.map((ww => Cw || (0, vw.z)(ww) ? (0, Sw.jsx)("button", {
            type: "button",
            className: ow()("MapType", {
              Selected: xw === ww
            }),
            disabled: Hw,
            onClick: () => {
              Kw(ww)
            },
            style: {
              "--background-image": `url(${Ow.q[ww]})`
            },
            children: Ow.n[ww]
          }, ww) : null))
        }), bw]
      })
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  },
  8660: () => {},
  39523: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);