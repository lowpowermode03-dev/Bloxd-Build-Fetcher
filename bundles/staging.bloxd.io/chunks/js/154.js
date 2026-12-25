export const id = 154;
export const ids = [154];
export const modules = {
  38970: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(7197),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        locked: rt,
        children: Bt
      } = tt;
      const kt = (0, Nt.useRef)(null),
        Yt = (0, gt.g)(kt, "y");
      return (0, Lt.jsx)("div", {
        ref: kt,
        className: St()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Yt.before,
          CreateCustomLobbyBodyMoreBelow: Yt.after
        }),
        "data-pad-ignore": rt || void 0,
        children: Bt
      })
    }
  },
  42212: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      showFirstWorldSetupPopup: () => ft
    });
    Bt(8237), Bt(38954);
    var kt = Bt(7251),
      St = Bt(69),
      Nt = Bt(3063),
      gt = Bt(1452),
      Lt = Bt(1781),
      Yt = Bt(38970),
      Dt = Bt(1815),
      dt = Bt(8241),
      xt = Bt(1902),
      nt = Bt(1577),
      Ut = Bt(2976),
      Mt = Bt(38962),
      it = Bt(7243),
      Wt = Bt(1338);

    function ft(tt) {
      const rt = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Lt.NotificationProvider.showCustomPopup({
        body: Bt => (0, Wt.jsx)(Kt, {
          flow: rt,
          close: Bt,
          ...tt
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          rt.requestClose("x")
        },
        dismiss: () => {
          rt.requestClose("back")
        },
        onClose: () => {
          rt.closed = !0, rt.requested || (0, it.m)("none")
        }
      })
    }

    function Kt(tt) {
      let {
        flow: rt,
        close: Bt,
        onCreating: Lt,
        onCreated: ft,
        onFailedClosed: Kt,
        join: Zt
      } = tt;
      const {
        t: Xt
      } = (0, gt.B)(), [Qt, wt] = (0, St.useState)(kt.r), [ht, Ot] = (0, St.useState)(!1), [jt, Pt] = (0, St.useState)(!1), [ct, bt] = (0, St.useState)(""), mt = (0, St.useRef)(performance.now()), yt = (0, Ut.d)();
      (0, St.useEffect)((() => {
        (0, it.v)()
      }), []);
      const Ft = () => (performance.now() - mt.current) / 1e3,
        pt = tt => ({
          isEnabled: () => Qt.plugins[tt],
          Wy: rt => {
            (0, it.o)({
              plugin: tt,
              enabled: rt
            }), wt({
              ...Qt,
              plugins: {
                ...Qt.plugins,
                [tt]: rt
              }
            })
          }
        }),
        st = tt => {
          (0, it.j)(tt, Ft()), rt.requested = !0, Pt(!0), Lt(!0), bt(""), (0, it.r)(Qt), Nt.d.createPersonalWorld(Qt).then((tt => {
            Lt(!1);
            const kt = ft(tt);
            !rt.closed && yt.current ? (Bt(), Zt(tt)) : kt || (0, it.m)("Vx")
          }), (tt => {
            if (console.error("Failed to create personal world:", tt), Lt(!1), rt.requested = !1, rt.closed || !yt.current) return (0, it.m)("none"), void Kt(tt);
            bt(tt.message), Pt(!1)
          }))
        };
      (0, St.useLayoutEffect)((() => {
        rt.requestClose = tt => {
          if (rt.requested || ct) return (0, it.j)(tt, Ft()), void Bt();
          st(tt)
        }
      }));
      const Ct = (0, it.f)(Qt, Xt);
      return (0, Wt.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Wt.jsx)(nt.e, {
          children: Xt("homePage:myWorld")
        }), (0, Wt.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Wt.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Ct
          }), (0, Wt.jsx)(xt.l, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: jt,
            onClick: () => {
              st("play")
            },
            children: Xt("general:play")
          }), ct && (0, Wt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ct
          }), (0, Wt.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": ht,
            disabled: jt,
            onClick: () => {
              ht || (0, it.k)(), Ot(!ht)
            },
            children: [Xt("general:customize"), (0, Wt.jsx)(Dt.b, {
              name: ht ? "caret-up" : "caret-down"
            })]
          })]
        }), ht && (0, Wt.jsx)(Yt.b, {
          locked: jt,
          children: (0, Wt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Wt.jsx)(Mt.e, {
              value: Qt.defaultGamemode,
              onChange: tt => {
                (0, kt.t)(tt) && tt !== Qt.defaultGamemode && ((0, it.o)({
                  defaultGamemode: tt
                }), wt({
                  ...Qt,
                  defaultGamemode: tt
                }))
              },
              showAll: !1,
              disabled: jt
            }), (0, Wt.jsx)(Mt.f, {
              mapTypes: kt.j,
              value: Qt.mapType,
              onChange: tt => {
                (0, kt.u)(tt) && tt !== Qt.mapType && ((0, it.o)({
                  mapType: tt
                }), wt({
                  ...Qt,
                  mapType: tt
                }))
              },
              showAll: !1,
              disabled: jt
            }), (0, Wt.jsx)(dt.b, {
              callbacks: {
                dayNight: pt("dayNight"),
                fallDamage: pt("fallDamage"),
                survivalGuns: pt("survivalGuns")
              },
              disabled: jt,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  8241: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(7251),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(1338);
    const Dt = [...Nt.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dt(tt) {
      const {
        disabled: rt,
        hideWrapper: Bt
      } = tt, {
        t: kt
      } = (0, gt.B)(), St = (tt.advancedMode ? Dt.map((rt => [rt, tt.callbacks[rt]])) : Nt.l.map((rt => [rt, tt.callbacks[rt]]))).map((tt => {
        let [Bt, kt] = tt;
        return (0, Yt.jsx)(xt, {
          plugin: Bt,
          callbacks: kt,
          disabled: rt
        }, Bt)
      }));
      return Bt ? (0, Yt.jsx)("div", {
        className: "PluginsGrid",
        children: St
      }) : (0, Yt.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Yt.jsx)("div", {
          className: "SectionTitle",
          children: kt("worldBuilder:pluginsSection")
        }), (0, Yt.jsx)(Lt.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: St
        })]
      })
    }

    function xt(tt) {
      let {
        plugin: rt,
        callbacks: {
          isEnabled: Bt,
          Wy: kt
        },
        disabled: Nt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)(), dt = Bt();
      return (0, Yt.jsxs)(Lt.d, {
        level: 2,
        className: St()("PluginCard", {
          PluginCardEnabled: dt,
          PluginCardDisabledForm: Nt
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Nt || void 0,
        onClick: () => {
          Nt || kt(!dt)
        },
        children: [(0, Yt.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Yt.jsx)("img", {
            src: `/textures/games/classic/customGames/${rt}.png`,
            alt: rt
          })
        }), (0, Yt.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Yt.jsx)("div", {
            className: "PluginCardTitle",
            children: Dt(nt[rt])
          }), (0, Yt.jsx)("div", {
            className: "PluginCardDescription",
            children: Dt(Ut[rt])
          })]
        }), (0, Yt.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Dt(dt ? "general:on" : "general:off")
        })]
      })
    }
    const nt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ut = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38962: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => xt
    });
    var kt = Bt(1540),
      St = (Bt(69), Bt(1313)),
      Nt = Bt.n(St),
      gt = Bt(7251),
      Lt = Bt(471),
      Yt = Bt(1452),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        value: rt,
        onChange: Bt,
        showAll: St,
        disabled: dt = !1
      } = tt;
      const {
        t: xt
      } = (0, Yt.B)();
      return (0, Dt.jsxs)("div", {
        className: Nt()("BloxdForm GamemodeForm", {
          BasicOptions: !St
        }),
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: xt("classic:defaultGamemode")
        }), (0, Dt.jsx)(kt.d, {
          level: 2,
          className: "SectionBody",
          children: gt.x.map((tt => St || (0, gt.t)(tt) ? (0, Dt.jsx)("button", {
            type: "button",
            className: Nt()("WorldGamemode", {
              Selected: rt === tt
            }),
            disabled: dt,
            onClick: () => {
              Bt(tt)
            },
            style: {
              "--background-image": `url(${Lt.w[tt]})`
            },
            children: Lt.v[tt]
          }, tt) : null))
        })]
      })
    }

    function xt(tt) {
      let {
        mapTypes: rt,
        value: Bt,
        onChange: St,
        showAll: dt,
        disabled: xt = !1,
        children: nt
      } = tt;
      const {
        t: Ut
      } = (0, Yt.B)();
      return (0, Dt.jsxs)("div", {
        className: Nt()("BloxdForm MapTypeForm", {
          BasicOptions: !dt
        }),
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: Ut("customLobby:mapType")
        }), (0, Dt.jsx)(kt.d, {
          level: 2,
          className: "SectionBody",
          children: rt.map((tt => dt || (0, gt.u)(tt) ? (0, Dt.jsx)("button", {
            type: "button",
            className: Nt()("MapType", {
              Selected: Bt === tt
            }),
            disabled: xt,
            onClick: () => {
              St(tt)
            },
            style: {
              "--background-image": `url(${Lt.h[tt]})`
            },
            children: Lt.g[tt]
          }, tt) : null))
        }), nt]
      })
    }
  },
  8237: () => {},
  38954: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);