export const id = 149;
export const ids = [149, 150];
export const modules = {
  39416: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(2260),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        locked: bh,
        children: Bh
      } = hh;
      const xh = (0, kh.useRef)(null),
        Zh = (0, Oh.k)(xh, "y");
      return (0, vh.jsx)("div", {
        ref: xh,
        className: Vh()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Zh.before,
          CreateCustomLobbyBodyMoreBelow: Zh.after
        }),
        "data-pad-ignore": bh || void 0,
        children: Bh
      })
    }
  },
  42627: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      showFirstWorldSetupPopup: () => th
    });
    Bh(8527), Bh(39396);
    var xh = Bh(8533),
      Vh = Bh(52),
      kh = Bh(3127),
      Oh = Bh(1467),
      vh = Bh(1804),
      Zh = Bh(39416),
      Rh = Bh(8530),
      nh = Bh(1924),
      oh = Bh(1569),
      Wh = Bh(3026),
      Th = Bh(39413),
      Hh = Bh(1364);

    function th(hh) {
      const bh = {
        closed: !1
      };
      vh.NotificationProvider.showCustomPopup({
        body: Bh => (0, Hh.jsx)(fh, {
          flow: bh,
          close: Bh,
          ...hh
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          bh.closed = !0
        }
      })
    }

    function fh(hh) {
      let {
        flow: bh,
        close: Bh,
        onCreating: vh,
        onCreated: th,
        onFailedClosed: fh,
        join: Xh
      } = hh;
      const {
        t: Kh
      } = (0, Oh.D)(), [mh, wh] = (0, Vh.useState)(xh.y), [lh, Ch] = (0, Vh.useState)(!1), [ih, Yh] = (0, Vh.useState)(""), Qh = (0, Wh.b)(), Lh = hh => ({
        isEnabled: () => mh.plugins[hh],
        vI: bh => {
          wh({
            ...mh,
            plugins: {
              ...mh.plugins,
              [hh]: bh
            }
          })
        }
      });
      return (0, Hh.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Hh.jsx)(oh.e, {
          children: Kh("homePage:myWorld")
        }), (0, Hh.jsx)(Zh.d, {
          locked: lh,
          children: (0, Hh.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Hh.jsx)(Th.b, {
              value: mh.defaultGamemode,
              onChange: hh => {
                (0, xh.B)(hh) && hh !== mh.defaultGamemode && wh({
                  ...mh,
                  defaultGamemode: hh
                })
              },
              showAll: !1,
              disabled: lh
            }), (0, Hh.jsx)(Th.f, {
              mapTypes: xh.j,
              value: mh.mapType,
              onChange: hh => {
                (0, xh.C)(hh) && hh !== mh.mapType && wh({
                  ...mh,
                  mapType: hh
                })
              },
              showAll: !1,
              disabled: lh
            }), (0, Hh.jsx)(Rh.b, {
              callbacks: {
                dayNight: Lh("dayNight"),
                fallDamage: Lh("fallDamage"),
                survivalGuns: Lh("survivalGuns")
              },
              disabled: lh,
              advancedMode: !1
            })]
          })
        }), (0, Hh.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Hh.jsx)(nh.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: lh,
            onClick: () => {
              Ch(!0), vh(!0), Yh(""), kh.e.createPersonalWorld(mh).then((hh => {
                vh(!1), th(hh), !bh.closed && Qh.current && (Bh(), Xh(hh))
              }), (hh => {
                console.error("Failed to create personal world:", hh), vh(!1), !bh.closed && Qh.current ? (Yh(hh.message), Ch(!1)) : fh(hh)
              }))
            },
            children: Kh("general:play")
          }), ih && (0, Hh.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ih
          })]
        })]
      })
    }
  },
  8530: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(8533),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(1364);
    const Rh = [...kh.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function nh(hh) {
      const {
        disabled: bh,
        hideWrapper: Bh
      } = hh, {
        t: xh
      } = (0, Oh.D)(), Vh = (hh.advancedMode ? Rh.map((bh => [bh, hh.callbacks[bh]])) : kh.l.map((bh => [bh, hh.callbacks[bh]]))).map((hh => {
        let [Bh, xh] = hh;
        return (0, Zh.jsx)(oh, {
          plugin: Bh,
          callbacks: xh,
          disabled: bh
        }, Bh)
      }));
      return Bh ? (0, Zh.jsx)("div", {
        className: "PluginsGrid",
        children: Vh
      }) : (0, Zh.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Zh.jsx)("div", {
          className: "SectionTitle",
          children: xh("worldBuilder:pluginsSection")
        }), (0, Zh.jsx)(vh.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Vh
        })]
      })
    }

    function oh(hh) {
      let {
        plugin: bh,
        callbacks: {
          isEnabled: Bh,
          vI: xh
        },
        disabled: kh
      } = hh;
      const {
        t: Rh
      } = (0, Oh.D)(), nh = Bh();
      return (0, Zh.jsxs)(vh.c, {
        level: 2,
        className: Vh()("PluginCard", {
          PluginCardEnabled: nh,
          PluginCardDisabledForm: kh
        }),
        "data-pad-focusable": !0,
        "aria-disabled": kh || void 0,
        onClick: () => {
          kh || xh(!nh)
        },
        children: [(0, Zh.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Zh.jsx)("img", {
            src: `/textures/games/classic/customGames/${bh}.png`,
            alt: bh
          })
        }), (0, Zh.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Zh.jsx)("div", {
            className: "PluginCardTitle",
            children: Rh(Wh[bh])
          }), (0, Zh.jsx)("div", {
            className: "PluginCardDescription",
            children: Rh(Th[bh])
          })]
        }), (0, Zh.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Rh(nh ? "general:on" : "general:off")
        })]
      })
    }
    const Wh = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Th = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39413: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      f: () => oh
    });
    var xh = Bh(1546),
      Vh = (Bh(52), Bh(1326)),
      kh = Bh.n(Vh),
      Oh = Bh(8533),
      vh = Bh(429),
      Zh = Bh(1467),
      Rh = Bh(1364);

    function nh(hh) {
      let {
        value: bh,
        onChange: Bh,
        showAll: Vh,
        disabled: nh = !1
      } = hh;
      const {
        t: oh
      } = (0, Zh.D)();
      return (0, Rh.jsxs)("div", {
        className: kh()("BloxdForm GamemodeForm", {
          BasicOptions: !Vh
        }),
        children: [(0, Rh.jsx)("div", {
          className: "SectionTitle",
          children: oh("classic:defaultGamemode")
        }), (0, Rh.jsx)(xh.c, {
          level: 2,
          className: "SectionBody",
          children: Oh.E.map((hh => Vh || (0, Oh.B)(hh) ? (0, Rh.jsx)("button", {
            type: "button",
            className: kh()("WorldGamemode", {
              Selected: bh === hh
            }),
            disabled: nh,
            onClick: () => {
              Bh(hh)
            },
            style: {
              "--background-image": `url(${vh.E[hh]})`
            },
            children: vh.A[hh]
          }, hh) : null))
        })]
      })
    }

    function oh(hh) {
      let {
        mapTypes: bh,
        value: Bh,
        onChange: Vh,
        showAll: nh,
        disabled: oh = !1,
        children: Wh
      } = hh;
      const {
        t: Th
      } = (0, Zh.D)();
      return (0, Rh.jsxs)("div", {
        className: kh()("BloxdForm MapTypeForm", {
          BasicOptions: !nh
        }),
        children: [(0, Rh.jsx)("div", {
          className: "SectionTitle",
          children: Th("customLobby:mapType")
        }), (0, Rh.jsx)(xh.c, {
          level: 2,
          className: "SectionBody",
          children: bh.map((hh => nh || (0, Oh.C)(hh) ? (0, Rh.jsx)("button", {
            type: "button",
            className: kh()("MapType", {
              Selected: Bh === hh
            }),
            disabled: oh,
            onClick: () => {
              Vh(hh)
            },
            style: {
              "--background-image": `url(${vh.m[hh]})`
            },
            children: vh.l[hh]
          }, hh) : null))
        }), Wh]
      })
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  },
  8527: () => {},
  39396: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);