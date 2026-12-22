export const id = 149;
export const ids = [149];
export const modules = {
  38766: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(7014),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        locked: mk,
        children: Gk
      } = kk;
      const Qk = (0, ck.useRef)(null),
        Jk = (0, xk.d)(Qk, "y");
      return (0, Hk.jsx)("div", {
        ref: Qk,
        className: hk()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Jk.before,
          CreateCustomLobbyBodyMoreBelow: Jk.after
        }),
        "data-pad-ignore": mk || void 0,
        children: Gk
      })
    }
  },
  42016: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      showFirstWorldSetupPopup: () => gk
    });
    Gk(7945), Gk(38751);
    var Qk = Gk(7066),
      hk = Gk(68),
      ck = Gk(3070),
      xk = Gk(1424),
      Hk = Gk(1757),
      Jk = Gk(38766),
      dk = Gk(1807),
      Zk = Gk(7949),
      jk = Gk(1913),
      Mk = Gk(1533),
      nk = Gk(2983),
      ek = Gk(38760),
      Xk = Gk(7064),
      Uk = Gk(1322);

    function gk(kk) {
      const mk = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Hk.NotificationProvider.showCustomPopup({
        body: Gk => (0, Uk.jsx)(lk, {
          flow: mk,
          close: Gk,
          ...kk
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          mk.requestClose("x")
        },
        dismiss: () => {
          mk.requestClose("back")
        },
        onClose: () => {
          mk.closed = !0, mk.requested || (0, Xk.m)("none")
        }
      })
    }

    function lk(kk) {
      let {
        flow: mk,
        close: Gk,
        onCreating: Hk,
        onCreated: gk,
        onFailedClosed: lk,
        join: pk
      } = kk;
      const {
        t: qk
      } = (0, xk.F)(), [Ck, Rk] = (0, hk.useState)(Qk.n), [Pk, Lk] = (0, hk.useState)(!1), [ik, Ik] = (0, hk.useState)(!1), [Tk, vk] = (0, hk.useState)(""), Sk = (0, hk.useRef)(performance.now()), uk = (0, nk.b)();
      (0, hk.useEffect)((() => {
        (0, Xk.y)()
      }), []);
      const Dk = () => (performance.now() - Sk.current) / 1e3,
        ak = kk => ({
          isEnabled: () => Ck.plugins[kk],
          pT: mk => {
            (0, Xk.q)({
              plugin: kk,
              enabled: mk
            }), Rk({
              ...Ck,
              plugins: {
                ...Ck.plugins,
                [kk]: mk
              }
            })
          }
        }),
        wk = kk => {
          (0, Xk.h)(kk, Dk()), mk.requested = !0, Ik(!0), Hk(!0), vk(""), (0, Xk.u)(Ck), ck.b.createPersonalWorld(Ck).then((kk => {
            Hk(!1);
            const Qk = gk(kk);
            !mk.closed && uk.current ? (Gk(), pk(kk)) : Qk || (0, Xk.m)("Sj")
          }), (kk => {
            if (console.error("Failed to create personal world:", kk), Hk(!1), mk.requested = !1, mk.closed || !uk.current) return (0, Xk.m)("none"), void lk(kk);
            vk(kk.message), Ik(!1)
          }))
        };
      (0, hk.useLayoutEffect)((() => {
        mk.requestClose = kk => {
          if (mk.requested || Tk) return (0, Xk.h)(kk, Dk()), void Gk();
          wk(kk)
        }
      }));
      const Ek = (0, Xk.g)(Ck, qk);
      return (0, Uk.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Uk.jsx)(Mk.d, {
          children: qk("homePage:myWorld")
        }), (0, Uk.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Uk.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Ek
          }), (0, Uk.jsx)(jk.k, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: ik,
            onClick: () => {
              wk("play")
            },
            children: qk("general:play")
          }), Tk && (0, Uk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Tk
          }), (0, Uk.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Pk,
            disabled: ik,
            onClick: () => {
              Pk || (0, Xk.i)(), Lk(!Pk)
            },
            children: [qk("general:customize"), (0, Uk.jsx)(dk.c, {
              name: Pk ? "caret-up" : "caret-down"
            })]
          })]
        }), Pk && (0, Uk.jsx)(Jk.b, {
          locked: ik,
          children: (0, Uk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Uk.jsx)(ek.e, {
              value: Ck.defaultGamemode,
              onChange: kk => {
                (0, Qk.o)(kk) && kk !== Ck.defaultGamemode && ((0, Xk.q)({
                  defaultGamemode: kk
                }), Rk({
                  ...Ck,
                  defaultGamemode: kk
                }))
              },
              showAll: !1,
              disabled: ik
            }), (0, Uk.jsx)(ek.g, {
              mapTypes: Qk.g,
              value: Ck.mapType,
              onChange: kk => {
                (0, Qk.q)(kk) && kk !== Ck.mapType && ((0, Xk.q)({
                  mapType: kk
                }), Rk({
                  ...Ck,
                  mapType: kk
                }))
              },
              showAll: !1,
              disabled: ik
            }), (0, Uk.jsx)(Zk.e, {
              callbacks: {
                dayNight: ak("dayNight"),
                fallDamage: ak("fallDamage"),
                survivalGuns: ak("survivalGuns")
              },
              disabled: ik,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7949: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7066),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(1322);
    const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Zk(kk) {
      const {
        disabled: mk,
        hideWrapper: Gk
      } = kk, {
        t: Qk
      } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
        let [Gk, Qk] = kk;
        return (0, Jk.jsx)(jk, {
          plugin: Gk,
          callbacks: Qk,
          disabled: mk
        }, Gk)
      }));
      return Gk ? (0, Jk.jsx)("div", {
        className: "PluginsGrid",
        children: hk
      }) : (0, Jk.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Jk.jsx)("div", {
          className: "SectionTitle",
          children: Qk("worldBuilder:pluginsSection")
        }), (0, Jk.jsx)(Hk.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: hk
        })]
      })
    }

    function jk(kk) {
      let {
        plugin: mk,
        callbacks: {
          isEnabled: Gk,
          pT: Qk
        },
        disabled: ck
      } = kk;
      const {
        t: dk
      } = (0, xk.F)(), Zk = Gk();
      return (0, Jk.jsxs)(Hk.c, {
        level: 2,
        className: hk()("PluginCard", {
          PluginCardEnabled: Zk,
          PluginCardDisabledForm: ck
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ck || void 0,
        onClick: () => {
          ck || Qk(!Zk)
        },
        children: [(0, Jk.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Jk.jsx)("img", {
            src: `/textures/games/classic/customGames/${mk}.png`,
            alt: mk
          })
        }), (0, Jk.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Jk.jsx)("div", {
            className: "PluginCardTitle",
            children: dk(Mk[mk])
          }), (0, Jk.jsx)("div", {
            className: "PluginCardDescription",
            children: dk(nk[mk])
          })]
        }), (0, Jk.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: dk(Zk ? "general:on" : "general:off")
        })]
      })
    }
    const Mk = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      nk = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38760: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      g: () => jk
    });
    var Qk = Gk(1500),
      hk = (Gk(68), Gk(1291)),
      ck = Gk.n(hk),
      xk = Gk(7066),
      Hk = Gk(439),
      Jk = Gk(1424),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        value: mk,
        onChange: Gk,
        showAll: hk,
        disabled: Zk = !1
      } = kk;
      const {
        t: jk
      } = (0, Jk.F)();
      return (0, dk.jsxs)("div", {
        className: ck()("BloxdForm GamemodeForm", {
          BasicOptions: !hk
        }),
        children: [(0, dk.jsx)("div", {
          className: "SectionTitle",
          children: jk("classic:defaultGamemode")
        }), (0, dk.jsx)(Qk.c, {
          level: 2,
          className: "SectionBody",
          children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
            type: "button",
            className: ck()("WorldGamemode", {
              Selected: mk === kk
            }),
            disabled: Zk,
            onClick: () => {
              Gk(kk)
            },
            style: {
              "--background-image": `url(${Hk.z[kk]})`
            },
            children: Hk.y[kk]
          }, kk) : null))
        })]
      })
    }

    function jk(kk) {
      let {
        mapTypes: mk,
        value: Gk,
        onChange: hk,
        showAll: Zk,
        disabled: jk = !1,
        children: Mk
      } = kk;
      const {
        t: nk
      } = (0, Jk.F)();
      return (0, dk.jsxs)("div", {
        className: ck()("BloxdForm MapTypeForm", {
          BasicOptions: !Zk
        }),
        children: [(0, dk.jsx)("div", {
          className: "SectionTitle",
          children: nk("customLobby:mapType")
        }), (0, dk.jsx)(Qk.c, {
          level: 2,
          className: "SectionBody",
          children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
            type: "button",
            className: ck()("MapType", {
              Selected: Gk === kk
            }),
            disabled: jk,
            onClick: () => {
              hk(kk)
            },
            style: {
              "--background-image": `url(${Hk.o[kk]})`
            },
            children: Hk.k[kk]
          }, kk) : null))
        }), Mk]
      })
    }
  },
  7945: () => {},
  38751: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);