export const id = 149;
export const ids = [149, 150];
export const modules = {
  39694: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(2333),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        locked: Hm,
        children: Um
      } = mm;
      const dm = (0, Am.useRef)(null),
        Pm = (0, Dm.l)(dm, "y");
      return (0, Bm.jsx)("div", {
        ref: dm,
        className: xm()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Pm.before,
          CreateCustomLobbyBodyMoreBelow: Pm.after
        }),
        "data-pad-ignore": Hm || void 0,
        children: Um
      })
    }
  },
  42952: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      showFirstWorldSetupPopup: () => Rm
    });
    Um(8717), Um(39679);
    var dm = Um(8729),
      xm = Um(50),
      Am = Um(3240),
      Dm = Um(1471),
      Bm = Um(1814),
      Pm = Um(39694),
      Lm = Um(8726),
      Fm = Um(1946),
      hm = Um(1585),
      bm = Um(3135),
      am = Um(39690),
      km = Um(1361);

    function Rm(mm) {
      const Hm = {
        closed: !1
      };
      Bm.NotificationProvider.showCustomPopup({
        body: Um => (0, km.jsx)(lm, {
          flow: Hm,
          close: Um,
          ...mm
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Hm.closed = !0
        }
      })
    }

    function lm(mm) {
      let {
        flow: Hm,
        close: Um,
        onCreating: Bm,
        onCreated: Rm,
        onFailedClosed: lm,
        join: Im
      } = mm;
      const {
        t: Nm
      } = (0, Dm.I)(), [sm, pm] = (0, xm.useState)(dm.v), [Mm, Km] = (0, xm.useState)(!1), [Qm, qm] = (0, xm.useState)(""), cm = (0, bm.b)(), Xm = mm => ({
        isEnabled: () => sm.plugins[mm],
        Mq: Hm => {
          pm({
            ...sm,
            plugins: {
              ...sm.plugins,
              [mm]: Hm
            }
          })
        }
      });
      return (0, km.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, km.jsx)(hm.b, {
          children: Nm("homePage:myWorld")
        }), (0, km.jsx)(Pm.b, {
          locked: Mm,
          children: (0, km.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, km.jsx)(am.c, {
              value: sm.defaultGamemode,
              onChange: mm => {
                (0, dm.x)(mm) && mm !== sm.defaultGamemode && pm({
                  ...sm,
                  defaultGamemode: mm
                })
              },
              showAll: !1,
              disabled: Mm
            }), (0, km.jsx)(am.d, {
              mapTypes: dm.i,
              value: sm.mapType,
              onChange: mm => {
                (0, dm.A)(mm) && mm !== sm.mapType && pm({
                  ...sm,
                  mapType: mm
                })
              },
              showAll: !1,
              disabled: Mm
            }), (0, km.jsx)(Lm.d, {
              callbacks: {
                dayNight: Xm("dayNight"),
                fallDamage: Xm("fallDamage"),
                survivalGuns: Xm("survivalGuns")
              },
              disabled: Mm,
              advancedMode: !1
            })]
          })
        }), (0, km.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, km.jsx)(Fm.h, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Mm,
            onClick: () => {
              Km(!0), Bm(!0), qm(""), Am.c.createPersonalWorld(sm).then((mm => {
                Bm(!1), Rm(mm), !Hm.closed && cm.current && (Um(), Im(mm))
              }), (mm => {
                console.error("Failed to create personal world:", mm), Bm(!1), !Hm.closed && cm.current ? (qm(mm.message), Km(!1)) : lm(mm)
              }))
            },
            children: Nm("general:play")
          }), Qm && (0, km.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Qm
          })]
        })]
      })
    }
  },
  8726: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(8729),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(1361);
    const Lm = [...Am.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Fm(mm) {
      const {
        disabled: Hm,
        hideWrapper: Um
      } = mm, {
        t: dm
      } = (0, Dm.I)(), xm = (mm.advancedMode ? Lm.map((Hm => [Hm, mm.callbacks[Hm]])) : Am.k.map((Hm => [Hm, mm.callbacks[Hm]]))).map((mm => {
        let [Um, dm] = mm;
        return (0, Pm.jsx)(hm, {
          plugin: Um,
          callbacks: dm,
          disabled: Hm
        }, Um)
      }));
      return Um ? (0, Pm.jsx)("div", {
        className: "PluginsGrid",
        children: xm
      }) : (0, Pm.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Pm.jsx)("div", {
          className: "SectionTitle",
          children: dm("worldBuilder:pluginsSection")
        }), (0, Pm.jsx)(Bm.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: xm
        })]
      })
    }

    function hm(mm) {
      let {
        plugin: Hm,
        callbacks: {
          isEnabled: Um,
          Mq: dm
        },
        disabled: Am
      } = mm;
      const {
        t: Lm
      } = (0, Dm.I)(), Fm = Um();
      return (0, Pm.jsxs)(Bm.d, {
        level: 2,
        className: xm()("PluginCard", {
          PluginCardEnabled: Fm,
          PluginCardDisabledForm: Am
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Am || void 0,
        onClick: () => {
          Am || dm(!Fm)
        },
        children: [(0, Pm.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Pm.jsx)("img", {
            src: `/textures/games/classic/customGames/${Hm}.png`,
            alt: Hm
          })
        }), (0, Pm.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Pm.jsx)("div", {
            className: "PluginCardTitle",
            children: Lm(bm[Hm])
          }), (0, Pm.jsx)("div", {
            className: "PluginCardDescription",
            children: Lm(am[Hm])
          })]
        }), (0, Pm.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Lm(Fm ? "general:on" : "general:off")
        })]
      })
    }
    const bm = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      am = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39690: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => hm
    });
    var dm = Um(1544),
      xm = (Um(50), Um(1319)),
      Am = Um.n(xm),
      Dm = Um(8729),
      Bm = Um(483),
      Pm = Um(1471),
      Lm = Um(1361);

    function Fm(mm) {
      let {
        value: Hm,
        onChange: Um,
        showAll: xm,
        disabled: Fm = !1
      } = mm;
      const {
        t: hm
      } = (0, Pm.I)();
      return (0, Lm.jsxs)("div", {
        className: Am()("BloxdForm GamemodeForm", {
          BasicOptions: !xm
        }),
        children: [(0, Lm.jsx)("div", {
          className: "SectionTitle",
          children: hm("classic:defaultGamemode")
        }), (0, Lm.jsx)(dm.d, {
          level: 2,
          className: "SectionBody",
          children: Dm.D.map((mm => xm || (0, Dm.x)(mm) ? (0, Lm.jsx)("button", {
            type: "button",
            className: Am()("WorldGamemode", {
              Selected: Hm === mm
            }),
            disabled: Fm,
            onClick: () => {
              Um(mm)
            },
            style: {
              "--background-image": `url(${Bm.D[mm]})`
            },
            children: Bm.A[mm]
          }, mm) : null))
        })]
      })
    }

    function hm(mm) {
      let {
        mapTypes: Hm,
        value: Um,
        onChange: xm,
        showAll: Fm,
        disabled: hm = !1,
        children: bm
      } = mm;
      const {
        t: am
      } = (0, Pm.I)();
      return (0, Lm.jsxs)("div", {
        className: Am()("BloxdForm MapTypeForm", {
          BasicOptions: !Fm
        }),
        children: [(0, Lm.jsx)("div", {
          className: "SectionTitle",
          children: am("customLobby:mapType")
        }), (0, Lm.jsx)(dm.d, {
          level: 2,
          className: "SectionBody",
          children: Hm.map((mm => Fm || (0, Dm.A)(mm) ? (0, Lm.jsx)("button", {
            type: "button",
            className: Am()("MapType", {
              Selected: Um === mm
            }),
            disabled: hm,
            onClick: () => {
              xm(mm)
            },
            style: {
              "--background-image": `url(${Bm.m[mm]})`
            },
            children: Bm.l[mm]
          }, mm) : null))
        }), bm]
      })
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  },
  8717: () => {},
  39679: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);