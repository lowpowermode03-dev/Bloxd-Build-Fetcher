export const id = 150;
export const ids = [150, 151];
export const modules = {
  39381: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(2325),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        locked: xm,
        children: Qm
      } = mm;
      const am = (0, Om.useRef)(null),
        Ym = (0, nm.i)(am, "y");
      return (0, gm.jsx)("div", {
        ref: am,
        className: Xm()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ym.before,
          CreateCustomLobbyBodyMoreBelow: Ym.after
        }),
        "data-pad-ignore": xm || void 0,
        children: Qm
      })
    }
  },
  42531: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      showFirstWorldSetupPopup: () => Vm
    });
    Qm(8673), Qm(39370);
    var am = Qm(8682),
      Xm = Qm(54),
      Om = Qm(3216),
      nm = Qm(1469),
      gm = Qm(1805),
      Ym = Qm(39381),
      cm = Qm(8677),
      Km = Qm(1934),
      ym = Qm(1577),
      em = Qm(3112),
      Fm = Qm(39377),
      bm = Qm(1375);

    function Vm(mm) {
      const xm = {
        closed: !1
      };
      gm.NotificationProvider.showCustomPopup({
        body: Qm => (0, bm.jsx)(Dm, {
          flow: xm,
          close: Qm,
          ...mm
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          xm.closed = !0
        }
      })
    }

    function Dm(mm) {
      let {
        flow: xm,
        close: Qm,
        onCreating: gm,
        onCreated: Vm,
        onFailedClosed: Dm,
        join: um
      } = mm;
      const {
        t: Pm
      } = (0, nm.A)(), [tm, Jm] = (0, Xm.useState)(am.x), [Am, Zm] = (0, Xm.useState)(!1), [km, om] = (0, Xm.useState)(""), Sm = (0, em.d)(), Tm = mm => ({
        isEnabled: () => tm.plugins[mm],
        kS: xm => {
          Jm({
            ...tm,
            plugins: {
              ...tm.plugins,
              [mm]: xm
            }
          })
        }
      });
      return (0, bm.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, bm.jsx)(ym.c, {
          children: Pm("homePage:myWorld")
        }), (0, bm.jsx)(Ym.c, {
          locked: Am,
          children: (0, bm.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, bm.jsx)(Fm.b, {
              value: tm.defaultGamemode,
              onChange: mm => {
                (0, am.y)(mm) && mm !== tm.defaultGamemode && Jm({
                  ...tm,
                  defaultGamemode: mm
                })
              },
              showAll: !1,
              disabled: Am
            }), (0, bm.jsx)(Fm.e, {
              mapTypes: am.j,
              value: tm.mapType,
              onChange: mm => {
                (0, am.C)(mm) && mm !== tm.mapType && Jm({
                  ...tm,
                  mapType: mm
                })
              },
              showAll: !1,
              disabled: Am
            }), (0, bm.jsx)(cm.e, {
              callbacks: {
                dayNight: Tm("dayNight"),
                fallDamage: Tm("fallDamage"),
                survivalGuns: Tm("survivalGuns")
              },
              disabled: Am,
              advancedMode: !1
            })]
          })
        }), (0, bm.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, bm.jsx)(Km.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Am,
            onClick: () => {
              Zm(!0), gm(!0), om(""), Om.b.createPersonalWorld(tm).then((mm => {
                gm(!1), Vm(mm), !xm.closed && Sm.current && (Qm(), um(mm))
              }), (mm => {
                console.error("Failed to create personal world:", mm), gm(!1), !xm.closed && Sm.current ? (om(mm.message), Zm(!1)) : Dm(mm)
              }))
            },
            children: Pm("general:play")
          }), km && (0, bm.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: km
          })]
        })]
      })
    }
  },
  8677: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(8682),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(1375);
    const cm = [...Om.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Km(mm) {
      const {
        disabled: xm,
        hideWrapper: Qm
      } = mm, {
        t: am
      } = (0, nm.A)(), Xm = (mm.advancedMode ? cm.map((xm => [xm, mm.callbacks[xm]])) : Om.m.map((xm => [xm, mm.callbacks[xm]]))).map((mm => {
        let [Qm, am] = mm;
        return (0, Ym.jsx)(ym, {
          plugin: Qm,
          callbacks: am,
          disabled: xm
        }, Qm)
      }));
      return Qm ? (0, Ym.jsx)("div", {
        className: "PluginsGrid",
        children: Xm
      }) : (0, Ym.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ym.jsx)("div", {
          className: "SectionTitle",
          children: am("worldBuilder:pluginsSection")
        }), (0, Ym.jsx)(gm.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Xm
        })]
      })
    }

    function ym(mm) {
      let {
        plugin: xm,
        callbacks: {
          isEnabled: Qm,
          kS: am
        },
        disabled: Om
      } = mm;
      const {
        t: cm
      } = (0, nm.A)(), Km = Qm();
      return (0, Ym.jsxs)(gm.e, {
        level: 2,
        className: Xm()("PluginCard", {
          PluginCardEnabled: Km,
          PluginCardDisabledForm: Om
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Om || void 0,
        onClick: () => {
          Om || am(!Km)
        },
        children: [(0, Ym.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ym.jsx)("img", {
            src: `/textures/games/classic/customGames/${xm}.png`,
            alt: xm
          })
        }), (0, Ym.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ym.jsx)("div", {
            className: "PluginCardTitle",
            children: cm(em[xm])
          }), (0, Ym.jsx)("div", {
            className: "PluginCardDescription",
            children: cm(Fm[xm])
          })]
        }), (0, Ym.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: cm(Km ? "general:on" : "general:off")
        })]
      })
    }
    const em = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Fm = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39377: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      e: () => ym
    });
    var am = Qm(1523),
      Xm = (Qm(54), Qm(1349)),
      Om = Qm.n(Xm),
      nm = Qm(8682),
      gm = Qm(454),
      Ym = Qm(1469),
      cm = Qm(1375);

    function Km(mm) {
      let {
        value: xm,
        onChange: Qm,
        showAll: Xm,
        disabled: Km = !1
      } = mm;
      const {
        t: ym
      } = (0, Ym.A)();
      return (0, cm.jsxs)("div", {
        className: Om()("BloxdForm GamemodeForm", {
          BasicOptions: !Xm
        }),
        children: [(0, cm.jsx)("div", {
          className: "SectionTitle",
          children: ym("classic:defaultGamemode")
        }), (0, cm.jsx)(am.e, {
          level: 2,
          className: "SectionBody",
          children: nm.H.map((mm => Xm || (0, nm.y)(mm) ? (0, cm.jsx)("button", {
            type: "button",
            className: Om()("WorldGamemode", {
              Selected: xm === mm
            }),
            disabled: Km,
            onClick: () => {
              Qm(mm)
            },
            style: {
              "--background-image": `url(${gm.E[mm]})`
            },
            children: gm.B[mm]
          }, mm) : null))
        })]
      })
    }

    function ym(mm) {
      let {
        mapTypes: xm,
        value: Qm,
        onChange: Xm,
        showAll: Km,
        disabled: ym = !1,
        children: em
      } = mm;
      const {
        t: Fm
      } = (0, Ym.A)();
      return (0, cm.jsxs)("div", {
        className: Om()("BloxdForm MapTypeForm", {
          BasicOptions: !Km
        }),
        children: [(0, cm.jsx)("div", {
          className: "SectionTitle",
          children: Fm("customLobby:mapType")
        }), (0, cm.jsx)(am.e, {
          level: 2,
          className: "SectionBody",
          children: xm.map((mm => Km || (0, nm.C)(mm) ? (0, cm.jsx)("button", {
            type: "button",
            className: Om()("MapType", {
              Selected: Qm === mm
            }),
            disabled: ym,
            onClick: () => {
              Xm(mm)
            },
            style: {
              "--background-image": `url(${gm.n[mm]})`
            },
            children: gm.l[mm]
          }, mm) : null))
        }), em]
      })
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  },
  8673: () => {},
  39370: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);