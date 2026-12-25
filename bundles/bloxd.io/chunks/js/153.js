export const id = 153;
export const ids = [153];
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
  42209: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      showFirstWorldSetupV2Popup: () => Wt
    });
    Bt(8237), Bt(38954);
    var kt = Bt(7251),
      St = Bt(69),
      Nt = Bt(3063),
      gt = Bt(1452),
      Lt = Bt(1781),
      Yt = Bt(38970),
      Dt = Bt(8241),
      dt = Bt(1902),
      xt = Bt(1577),
      nt = Bt(2976),
      Ut = Bt(38962),
      Mt = Bt(7243),
      it = Bt(1338);

    function Wt(tt) {
      const rt = {
        requested: !1,
        closed: !1
      };
      Lt.NotificationProvider.showCustomPopup({
        body: Bt => (0, it.jsx)(ft, {
          flow: rt,
          close: Bt,
          ...tt
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          rt.closed = !0, rt.requested || (0, Mt.m)("none")
        }
      })
    }

    function ft(tt) {
      let {
        flow: rt,
        close: Bt,
        onCreating: Lt,
        onCreated: Wt,
        onFailedClosed: ft,
        join: Kt
      } = tt;
      const {
        t: Zt
      } = (0, gt.B)(), [Xt, Qt] = (0, St.useState)(kt.r), [wt, ht] = (0, St.useState)(!1), [Ot, jt] = (0, St.useState)(""), Pt = (0, nt.d)();
      (0, St.useEffect)((() => {
        (0, Mt.v)()
      }), []);
      const ct = tt => ({
        isEnabled: () => Xt.plugins[tt],
        Wy: rt => {
          (0, Mt.o)({
            plugin: tt,
            enabled: rt
          }), Qt({
            ...Xt,
            plugins: {
              ...Xt.plugins,
              [tt]: rt
            }
          })
        }
      });
      return (0, it.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, it.jsx)(xt.e, {
          children: Zt("homePage:myWorld")
        }), (0, it.jsx)(Yt.b, {
          locked: wt,
          children: (0, it.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, it.jsx)(Ut.e, {
              value: Xt.defaultGamemode,
              onChange: tt => {
                (0, kt.t)(tt) && tt !== Xt.defaultGamemode && ((0, Mt.o)({
                  defaultGamemode: tt
                }), Qt({
                  ...Xt,
                  defaultGamemode: tt
                }))
              },
              showAll: !1,
              disabled: wt
            }), (0, it.jsx)(Ut.f, {
              mapTypes: kt.j,
              value: Xt.mapType,
              onChange: tt => {
                (0, kt.u)(tt) && tt !== Xt.mapType && ((0, Mt.o)({
                  mapType: tt
                }), Qt({
                  ...Xt,
                  mapType: tt
                }))
              },
              showAll: !1,
              disabled: wt
            }), (0, it.jsx)(Dt.b, {
              callbacks: {
                dayNight: ct("dayNight"),
                fallDamage: ct("fallDamage"),
                survivalGuns: ct("survivalGuns")
              },
              disabled: wt,
              advancedMode: !1
            })]
          })
        }), (0, it.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, it.jsx)(dt.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: wt,
            onClick: () => {
              rt.requested = !0, ht(!0), Lt(!0), jt(""), (0, Mt.r)(Xt), Nt.d.createPersonalWorld(Xt).then((tt => {
                Lt(!1);
                const kt = Wt(tt);
                !rt.closed && Pt.current ? (Bt(), Kt(tt)) : kt || (0, Mt.m)("Vx")
              }), (tt => {
                if (console.error("Failed to create personal world:", tt), Lt(!1), rt.requested = !1, rt.closed || !Pt.current) return (0, Mt.m)("none"), void ft(tt);
                jt(tt.message), ht(!1)
              }))
            },
            children: Zt("general:play")
          }), Ot && (0, it.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ot
          })]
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