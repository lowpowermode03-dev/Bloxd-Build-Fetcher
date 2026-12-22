export const id = 148;
export const ids = [148];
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
  42014: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      showFirstWorldSetupV2Popup: () => Uk
    });
    Gk(7945), Gk(38751);
    var Qk = Gk(7066),
      hk = Gk(68),
      ck = Gk(3070),
      xk = Gk(1424),
      Hk = Gk(1757),
      Jk = Gk(38766),
      dk = Gk(7949),
      Zk = Gk(1913),
      jk = Gk(1533),
      Mk = Gk(2983),
      nk = Gk(38760),
      ek = Gk(7064),
      Xk = Gk(1322);

    function Uk(kk) {
      const mk = {
        requested: !1,
        closed: !1
      };
      Hk.NotificationProvider.showCustomPopup({
        body: Gk => (0, Xk.jsx)(gk, {
          flow: mk,
          close: Gk,
          ...kk
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          mk.closed = !0, mk.requested || (0, ek.m)("none")
        }
      })
    }

    function gk(kk) {
      let {
        flow: mk,
        close: Gk,
        onCreating: Hk,
        onCreated: Uk,
        onFailedClosed: gk,
        join: lk
      } = kk;
      const {
        t: pk
      } = (0, xk.F)(), [qk, Ck] = (0, hk.useState)(Qk.n), [Rk, Pk] = (0, hk.useState)(!1), [Lk, ik] = (0, hk.useState)(""), Ik = (0, Mk.b)();
      (0, hk.useEffect)((() => {
        (0, ek.y)()
      }), []);
      const Tk = kk => ({
        isEnabled: () => qk.plugins[kk],
        pT: mk => {
          (0, ek.q)({
            plugin: kk,
            enabled: mk
          }), Ck({
            ...qk,
            plugins: {
              ...qk.plugins,
              [kk]: mk
            }
          })
        }
      });
      return (0, Xk.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Xk.jsx)(jk.d, {
          children: pk("homePage:myWorld")
        }), (0, Xk.jsx)(Jk.b, {
          locked: Rk,
          children: (0, Xk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Xk.jsx)(nk.e, {
              value: qk.defaultGamemode,
              onChange: kk => {
                (0, Qk.o)(kk) && kk !== qk.defaultGamemode && ((0, ek.q)({
                  defaultGamemode: kk
                }), Ck({
                  ...qk,
                  defaultGamemode: kk
                }))
              },
              showAll: !1,
              disabled: Rk
            }), (0, Xk.jsx)(nk.g, {
              mapTypes: Qk.g,
              value: qk.mapType,
              onChange: kk => {
                (0, Qk.q)(kk) && kk !== qk.mapType && ((0, ek.q)({
                  mapType: kk
                }), Ck({
                  ...qk,
                  mapType: kk
                }))
              },
              showAll: !1,
              disabled: Rk
            }), (0, Xk.jsx)(dk.e, {
              callbacks: {
                dayNight: Tk("dayNight"),
                fallDamage: Tk("fallDamage"),
                survivalGuns: Tk("survivalGuns")
              },
              disabled: Rk,
              advancedMode: !1
            })]
          })
        }), (0, Xk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Xk.jsx)(Zk.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Rk,
            onClick: () => {
              mk.requested = !0, Pk(!0), Hk(!0), ik(""), (0, ek.u)(qk), ck.b.createPersonalWorld(qk).then((kk => {
                Hk(!1);
                const Qk = Uk(kk);
                !mk.closed && Ik.current ? (Gk(), lk(kk)) : Qk || (0, ek.m)("Sj")
              }), (kk => {
                if (console.error("Failed to create personal world:", kk), Hk(!1), mk.requested = !1, mk.closed || !Ik.current) return (0, ek.m)("none"), void gk(kk);
                ik(kk.message), Pk(!1)
              }))
            },
            children: pk("general:play")
          }), Lk && (0, Xk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Lk
          })]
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