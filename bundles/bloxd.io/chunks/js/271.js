export const id = 271;
export const ids = [271];
export const modules = {
  41982: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      isMoreOptionsInFooter: () => zk,
      isOnboardingShort: () => Ak,
      showOnboardingPopup: () => yk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1520),
      Jk = Gk(1757),
      dk = Gk(2934),
      Zk = Gk(1913),
      jk = Gk(1533),
      Mk = Gk(1111),
      nk = Gk(6699),
      ek = Gk(2024),
      Xk = Gk(450),
      Uk = Gk(2019),
      gk = Gk(3305),
      lk = Gk(1362),
      pk = Gk(38809),
      qk = Gk(4191),
      Ck = Gk(2983),
      Rk = Gk(1355),
      Pk = Gk(1807),
      Lk = Gk(1322);
    const ik = "OnboardingMorePanel";

    function Ik(kk) {
      let {
        open: mk,
        onToggle: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)();
      return (0, Lk.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": mk,
        "aria-controls": mk ? ik : void 0,
        onClick: () => {
          mk || (0, nk.k)("more"), Gk()
        },
        children: [Qk("homePage:onboardingMoreOptions"), (0, Lk.jsx)(Pk.c, {
          name: mk ? "caret-up" : "caret-down"
        })]
      })
    }
    const Tk = Object.entries(ek.c).filter((kk => {
      let [, mk] = kk;
      return "default" === mk.cosmeticPack
    }));

    function vk(kk) {
      return Uk.b.default.colourGroups[kk].colours.map(((kk, mk) => {
        let {
          rbg: Gk,
          order: Qk
        } = kk;
        return {
          rbg: Gk,
          order: Qk,
          index: mk
        }
      })).sort(((kk, mk) => kk.order - mk.order))
    }
    const Sk = vk("eyes"),
      uk = vk("skin");

    function Dk(kk, mk) {
      var Gk;
      if (void 0 === mk || "default" !== (null === (Gk = (0, gk.h)(kk, mk)) || void 0 === Gk ? void 0 : Gk.cosmeticPack)) return null;
      const Qk = (0, gk.e)(mk);
      return Qk && [Qk[0], Number(Qk[1])]
    }

    function ak(kk, mk, Gk) {
      return `${kk}_${mk}_${Gk}`
    }

    function wk(kk) {
      let {
        label: mk,
        colours: Gk,
        picked: Qk,
        onPick: hk
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)();
      return (0, Lk.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Lk.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: mk
        }), (0, Lk.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": mk,
          children: Gk.map(((kk, mk) => {
            let {
              rbg: Gk,
              index: xk
            } = kk;
            return (0, Lk.jsx)("button", {
              type: "button",
              className: ck()("OnboardingSwatch", {
                OnboardingSwatchSelected: xk === Qk
              }),
              style: {
                backgroundColor: `rgb(${Gk.join(",")})`
              },
              role: "radio",
              "aria-checked": xk === Qk,
              "aria-label": Hk("homePage:onboardingColour", {
                number: mk + 1
              }),
              onClick: () => {
                hk(xk)
              }
            }, xk)
          }))
        })]
      })
    }

    function Ek(kk) {
      let {
        moreOptions: mk,
        onToggleMoreOptions: Gk,
        moreOptionsBelowPresets: hk
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)(), {
        userContext: Jk,
        isUserContextUpdating: dk
      } = (0, Rk.b)(), [, Zk] = (0, Qk.useReducer)((kk => kk + 1), 0), jk = (0, Qk.useRef)({}), Mk = (0, Qk.useRef)(null), ek = (0, Qk.useRef)({}), Uk = (0, Ck.b)(), gk = {
        ...Jk.getPlayerCosmetics(),
        ...Mk.current
      }, Pk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        var kk;
        mk && (null === (kk = Pk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [mk]);
      const vk = (kk, mk) => {
          (0, pk.c)(kk, Object.entries(mk)), Uk.current ? Zk() : kk.publishUpdateIfCurrent()
        },
        Ek = function(kk) {
          let {
            isDefault: mk = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Gk = {
            ...!dk && Jk.isLoggedIn() ? ek.current : Mk.current,
            ...kk
          };
          if (!dk) return Mk.current = null, ek.current = {}, void vk(Jk, Gk);
          Mk.current = Gk, mk || (ek.current = {
            ...ek.current,
            ...kk
          }), Zk(), lk.userContextManager.getCurrentUserContext().then((kk => {
            if (Mk.current !== Gk) return;
            Mk.current = null;
            const mk = ek.current;
            ek.current = {};
            const Qk = kk.isLoggedIn() ? mk : Gk;
            0 !== Object.keys(Qk).length ? vk(kk, Qk) : Uk.current && Zk()
          })).catch((kk => {
            console.warn("Couldn't put on the onboarding look held for the account", kk), Mk.current === Gk && (Mk.current = null, ek.current = {}, Uk.current && Zk())
          }))
        },
        Yk = (0, Qk.useRef)(!1);
      (0, Qk.useEffect)((() => {
        Yk.current || (Yk.current = !0, !dk && Jk.isLoggedIn() || Ek((0, Xk.Ob)(Tk)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Qk.useEffect)((() => () => {
        Jk.publishUpdateIfCurrent()
      }), [Jk]);
      const Ok = Dk("eyes", gk.eyes),
        Kk = Dk("skin", gk.skin);
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [(0, Lk.jsx)("div", {
          className: "OnboardingPresets",
          children: Tk.map(((kk, mk) => {
            let [Gk, {
              cosmetics: Qk
            }] = kk;
            const hk = function(kk, mk) {
              return Object.entries(mk).every((mk => {
                let [Gk, Qk] = mk;
                return "skin" === Gk || ("eyes" === Gk ? (null === (hk = Dk("eyes", kk.eyes)) || void 0 === hk ? void 0 : hk[0]) === (null === (ck = Dk("eyes", Qk)) || void 0 === ck ? void 0 : ck[0]) : kk[Gk] === Qk);
                var hk, ck
              }))
            }(gk, Qk);
            return (0, Lk.jsx)("button", {
              type: "button",
              className: ck()("OnboardingPreset", {
                OnboardingPresetSelected: hk
              }),
              "aria-label": Hk("homePage:onboardingPreset", {
                number: mk + 1
              }),
              "aria-pressed": hk,
              onClick: () => {
                (0, nk.k)(`preset.${Gk}`);
                const {
                  eyes: kk,
                  skin: mk
                } = jk.current;
                Ek({
                  ...Qk,
                  ...void 0 !== kk && {
                    eyes: ak("eyes", Dk("eyes", Qk.eyes)[0], kk)
                  },
                  ...void 0 !== mk && {
                    skin: ak("skin", "0", mk)
                  }
                })
              },
              children: (0, Lk.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Gk}_preview.png)`
                }
              })
            }, Gk)
          }))
        }), hk && (0, Lk.jsx)(Ik, {
          open: mk,
          onToggle: Gk
        }), mk && (0, Lk.jsxs)("div", {
          ref: Pk,
          id: ik,
          className: "OnboardingMore",
          children: [(0, Lk.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Lk.jsx)(qk.c, {
              cosmetics: gk
            })
          }), (0, Lk.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Lk.jsx)(wk, {
              label: Hk("homePage:onboardingEyeColour"),
              colours: Sk,
              picked: null === Ok || void 0 === Ok ? void 0 : Ok[1],
              onPick: kk => {
                var mk;
                (0, nk.k)("eyes"), jk.current.eyes = kk, Ek({
                  eyes: ak("eyes", null !== (mk = null === Ok || void 0 === Ok ? void 0 : Ok[0]) && void 0 !== mk ? mk : "0", kk)
                })
              }
            }), (0, Lk.jsx)(wk, {
              label: Hk("homePage:onboardingSkinColour"),
              colours: uk,
              picked: null === Kk || void 0 === Kk ? void 0 : Kk[1],
              onPick: kk => {
                (0, nk.k)("skin"), jk.current.skin = kk, Ek({
                  skin: ak("skin", "0", kk)
                })
              }
            })]
          })]
        })]
      })
    }
    var Yk = Gk(808),
      Ok = Gk(2913);

    function Kk(kk) {
      let {
        disabled: mk,
        loading: Gk,
        onPress: Qk,
        held: hk
      } = kk;
      const {
        t: Hk
      } = (0, xk.F)();
      return (0, Lk.jsxs)("div", {
        className: ck()("OnboardingSignIn", {
          OnboardingSignInHeld: hk
        }),
        "aria-hidden": hk || void 0,
        children: [(0, Lk.jsx)(Pk.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Lk.jsx)("div", {
          className: "OnboardingSignInText",
          children: Hk("appPrompts:signInTitleOptional")
        }), (0, Lk.jsx)(Zk.d, {
          className: "OnboardingSignInButton",
          disabled: mk || hk,
          loading: Gk,
          onClick: Qk,
          children: Hk("appPrompts:signInAction")
        })]
      })
    }
    var bk = Gk(1494),
      tk = Gk(19),
      Bk = Gk(38807),
      Nk = Gk(1922),
      Wk = Gk(2214);

    function Vk(kk) {
      const {
        t: mk
      } = (0, xk.F)(), {
        userContext: Gk,
        isUserContextUpdating: hk
      } = (0, Rk.b)(), ck = hk ? null : Gk.getPlayerName(), Hk = (0, Qk.useRef)(null), [Jk, dk] = (0, Qk.useState)((() => null === ck ? (0, bk.d)() : null)), [jk, Mk] = (0, Qk.useState)(null), [ek, Xk] = (0, Qk.useState)(!1), [Uk, gk] = (0, Qk.useState)(!1), lk = (0, Qk.useRef)("Sj"), pk = (0, Ck.b)(), qk = (0, Qk.useRef)(null !== Jk), ik = (0, Qk.useRef)(!1), Ik = (0, Qk.useRef)(null), Tk = null !== Jk && void 0 !== Jk ? Jk : ck, vk = (0, Qk.useRef)(null), Sk = kk => {
        Hk.current && (Hk.current.value = kk), dk(kk)
      }, uk = (0, Qk.useRef)(!1);
      (0, Qk.useEffect)((() => {
        var kk, mk;
        !Uk && uk.current && (uk.current = !1, null === (kk = Hk.current) || void 0 === kk || kk.focus(), null === (mk = Hk.current) || void 0 === mk || mk.select())
      }), [Uk]);
      const Dk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        var kk;
        null !== jk && (null === (kk = Dk.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }))
      }), [jk]);
      const ak = (kk, mk) => {
        const Gk = document.activeElement === Hk.current || uk.current;
        gk(!0), Mk(null), kk.then((kk => {
          pk.current && (gk(!1), uk.current = Gk, mk(kk))
        }))
      };
      (0, Qk.useEffect)((() => {
        var kk, mk;
        tk.b.get("isTouchScreen") || (null === (kk = Hk.current) || void 0 === kk || kk.focus(), null === (mk = Hk.current) || void 0 === mk || mk.select())
      }), []);
      const wk = () => {
          (0, nk.l)(lk.current), kk()
        },
        Ek = (kk, mk) => {
          var Gk, Qk;
          if (Ik.current === kk) return lk.current = null !== (Gk = null === (Qk = vk.current) || void 0 === Qk ? void 0 : Qk.outcome) && void 0 !== Gk ? Gk : "Sj", void wk();
          Ik.current = kk, Mk(mk)
        },
        Yk = kk => "refused" === kk.outcome ? kk.message : mk((0, Bk.g)(kk.failure)),
        Ok = kk => !(kk.length >= bk.i) && (Mk({
          kind: "error",
          message: mk("homePage:changeNameMinLengthError", {
            length: bk.i
          })
        }), !0),
        Kk = kk => {
          var Qk, hk, xk;
          kk.toLowerCase() !== (null === (Qk = null !== (hk = null === (xk = vk.current) || void 0 === xk ? void 0 : xk.name) && void 0 !== hk ? hk : ck) || void 0 === Qk ? void 0 : Qk.toLowerCase()) ? Ok(kk) || ak((0, Bk.e)(Gk, kk), (Gk => {
            "taken" !== Gk.outcome ? "refused" !== Gk.outcome && "failed" !== Gk.outcome ? Gk.name !== kk ? (lk.current = "suffixed", vk.current = {
              name: Gk.name,
              outcome: lk.current
            }, Sk(Gk.name), Mk({
              kind: "suffixed",
              taken: kk,
              name: Gk.name
            })) : wk() : Ek(kk, {
              kind: "error",
              message: Yk(Gk)
            }) : Ek(kk, {
              kind: "error",
              message: mk("homePage:onboardingNameAllTaken")
            })
          })) : wk()
        };
      (0, Qk.useEffect)((() => {
        if (!Uk || null !== ck || !ik.current) return;
        const kk = setTimeout((() => {
          ik.current = !1, gk(!1), Ek(Tk, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(kk)
        }
      }), [Uk, ck]), (0, Qk.useEffect)((() => {
        if (null === ck) return;
        const kk = qk.current && "Sj" === lk.current && Gk.isLoggedIn();
        qk.current = !1, Ik.current = null, "noAccount" === (null === jk || void 0 === jk ? void 0 : jk.kind) && Mk(null), kk && Sk(ck), ik.current && (ik.current = !1, gk(!1), Kk(kk ? ck : Tk))
      }), [ck]);
      const Vk = "error" === (null === jk || void 0 === jk ? void 0 : jk.kind) ? jk.message : "noAccount" === (null === jk || void 0 === jk ? void 0 : jk.kind) ? mk("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Lk.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Dk,
          onFocus: kk => {
            kk.target === Hk.current && Xk(!0)
          },
          children: [(0, Lk.jsx)("div", {
            className: "OnboardingSubtitle",
            children: mk("general:name")
          }), null === Tk && (0, Lk.jsx)(Nk.b, {}), null !== Tk && (0, Lk.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Lk.jsx)(Wk.d, {
              className: "OnboardingNameInput",
              ariaLabel: mk("general:name"),
              maxLength: bk.h,
              defaultValue: Tk,
              domRef: Hk,
              forcedText: Uk ? Tk : null,
              onEnter: () => {
                var kk;
                null === (kk = Hk.current) || void 0 === kk || kk.blur()
              },
              onValueChange: kk => {
                const Gk = (0, bk.l)(kk);
                Gk !== kk && Hk.current && (Hk.current.value = Gk), Mk(Gk !== kk ? {
                  kind: "error",
                  message: mk("homePage:nameCharacters")
                } : null), Gk !== Tk && (lk.current = "changed"), dk(Gk)
              }
            }), (0, Lk.jsx)(Zk.d, {
              className: "OnboardingRandomName",
              ariaLabel: mk("homePage:onboardingRandomName"),
              disabled: Uk,
              onClick: () => {
                (() => {
                  if (Mk(null), null === ck || Gk.isLoggedIn()) return Sk((0, bk.d)()), void(lk.current = "rolled");
                  ak((0, Bk.l)(Gk), (kk => {
                    var mk, Qk;
                    if ("refused" === kk.outcome || "failed" === kk.outcome) return Sk(Gk.getPlayerName()), lk.current = null !== (mk = null === (Qk = vk.current) || void 0 === Qk ? void 0 : Qk.outcome) && void 0 !== mk ? mk : "Sj", void Mk({
                      kind: "error",
                      message: Yk(kk)
                    });
                    lk.current = "rolled", vk.current = {
                      name: kk.name,
                      outcome: "rolled"
                    }, Sk(kk.name)
                  }))
                })()
              },
              children: (0, Lk.jsx)(Pk.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === jk || void 0 === jk ? void 0 : jk.kind) && (0, Lk.jsx)("div", {
            className: "OnboardingNameNote",
            children: mk("homePage:onboardingNameSuffixed", {
              taken: jk.taken,
              name: jk.name
            })
          }), null !== Vk && (0, Lk.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Vk
          })]
        }),
        submit: () => {
          if (!Uk && null !== Tk) {
            if (null === ck) {
              if (Ok(Tk)) return;
              return uk.current = document.activeElement === Hk.current, ik.current = !0, gk(!0), void Mk(null)
            }
            Kk(Tk)
          }
        },
        busy: Uk,
        ready: null !== Tk,
        hadFocus: ek
      }
    }

    function zk(kk) {
      return kk < 500
    }

    function Ak(kk) {
      return kk < 320
    }

    function yk() {
      const kk = {
          finished: !1,
          signIn: !1
        },
        mk = {
          press: null
        };
      return Jk.NotificationProvider.showCustomPopup({
        body: Gk => (0, Lk.jsx)(Fk, {
          onFinish: mk => {
            kk.finished || ((0, nk.j)(), mk && (0, nk.t)(), kk.finished = !0, kk.signIn = mk, Gk())
          },
          doneRef: mk
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var kk;
          null === (kk = mk.press) || void 0 === kk || kk.call(mk)
        },
        onClose: () => {
          kk.finished || (0, nk.f)(), kk.signIn && (0, dk.e)()
        }
      })
    }

    function Fk(kk) {
      let {
        onFinish: mk,
        doneRef: Gk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), [Jk, dk] = (0, Qk.useState)(!1), ek = (0, Qk.useRef)(!1), Xk = Vk((() => {
        mk(ek.current)
      })), Uk = kk => {
        ek.current = kk, dk(kk), Xk.submit()
      };
      (0, Qk.useEffect)((() => {
        !Xk.busy && Jk && dk(!1)
      }), [Xk.busy, Jk]);
      const gk = Xk.busy ? Jk ? "signIn" : "done" : null,
        lk = kk => ({
          loading: gk === kk,
          disabled: !Xk.ready || null !== gk && gk !== kk
        }),
        pk = Xk.ready && !Xk.busy ? () => {
          Uk(!1)
        } : null,
        qk = function() {
          const kk = "one_screen_signin" === Yk.d.onboarding_popup_v1,
            [mk, Gk] = (0, Qk.useState)(null),
            hk = (0, Ck.b)();
          (0, Qk.useEffect)((() => {
            kk && (0, Ok.e)().then((kk => {
              hk.current && Gk(kk)
            }))
          }), [kk, hk]);
          const {
            userContext: ck,
            isUserContextUpdating: xk
          } = (0, Rk.b)(), [Hk, Jk] = (0, Qk.useState)(!xk);
          (0, Qk.useEffect)((() => {
            xk || Jk(!0)
          }), [xk]);
          const dk = Hk && ck.isLoggedIn(),
            Zk = kk && !0 === mk && Hk && !dk,
            jk = kk && !1 !== mk && !dk && (null === mk || !Hk),
            Mk = (0, Qk.useRef)(!1);
          return (0, Qk.useEffect)((() => {
            Zk && !Mk.current && (Mk.current = !0, (0, nk.r)())
          }), [Zk]), Zk ? "shown" : jk ? "held" : null
        }();
      (0, Qk.useEffect)((() => (Gk.press = pk, () => {
        Gk.press = null
      })));
      const [Pk, ik] = (0, Qk.useState)(!1), Tk = function(kk) {
        const [mk, Gk] = (0, Qk.useState)(!1);
        return (0, Qk.useLayoutEffect)((() => {
          if (kk) return (0, Hk.d)((kk => {
            let {
              height: mk
            } = kk;
            Gk(Ak(mk))
          }))
        }), [kk]), kk && mk
      }(Xk.hadFocus), vk = (0, Qk.useRef)(null);
      (0, Qk.useLayoutEffect)((() => {
        Tk && vk.current && (vk.current.scrollTop = 0)
      }), [Tk]);
      const Sk = (0, Mk.i)(((kk, mk) => zk(mk))) || Tk,
        uk = () => {
          ik(!Pk)
        };
      return (0, Qk.useEffect)((() => {
        (0, nk.n)()
      }), []), (0, Lk.jsxs)("div", {
        className: ck()("Onboarding", {
          OnboardingShort: Tk
        }),
        children: [(0, Lk.jsx)(jk.d, {
          children: hk("homePage:onboardingTitle")
        }), (0, Lk.jsxs)("div", {
          className: "OnboardingBody",
          ref: vk,
          children: [Xk.field, null !== qk && (0, Lk.jsx)(Kk, {
            ...lk("signIn"),
            onPress: () => {
              Uk(!0)
            },
            held: "held" === qk
          }), (0, Lk.jsx)(Ek, {
            moreOptions: Pk,
            onToggleMoreOptions: uk,
            moreOptionsBelowPresets: !Sk
          })]
        }), (0, Lk.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Sk && (0, Lk.jsx)(Ik, {
            open: Pk,
            onToggle: uk
          }), (0, Lk.jsx)(Zk.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...lk("done"),
            onClick: () => {
              Uk(!1)
            },
            children: hk("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38809: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => xk
    });
    var Qk = Gk(2579),
      hk = Gk(1958);
    const ck = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, mk) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Qk, hk] of mk) this.pending.set(Qk, hk);
        if (null !== this.timer) return;
        const Gk = this.lastSentAt + 1100 - Date.now();
        Gk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const mk = Array.from(this.pending, (kk => {
          let [mk, Gk] = kk;
          return {
            Vk: mk,
            zk: Gk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Gk = ++this.sends;
        for (const {
            Vk: hk
          }
          of mk) this.latestSend.set(hk, Gk);
        const Qk = kk => {
            for (const {
                Vk: Qk
              }
              of mk) this.latestSend.get(Qk) === Gk && (kk ? this.unsaved.delete(Qk) : this.unsaved.set(Qk, Gk))
          },
          ck = this.heldWaiters;
        this.heldWaiters = [];
        const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
          Hk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Hk, xk]).then((kk => {
          let [mk, Gk] = kk;
          return this.sendsInFlight--, mk && Gk
        })), this.inFlight.then((kk => {
          for (const mk of ck) mk(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((mk => mk > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function xk() {
      const kk = ck.sendCount;
      return {
        whenSaved: async () => {
          const mk = await ck.whenSaved();
          return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
        }
      }
    }

    function Hk(kk, mk) {
      for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
      if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
      else
        for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
          Vk: Gk,
          zk: hk
        })
    }
  },
  38807: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk,
      g: () => dk,
      h: () => Xk,
      l: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(1494),
      ck = Gk(1439),
      xk = Gk(1362),
      Hk = Gk(2291);
    const Jk = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function dk(kk) {
      return Jk[kk]
    }

    function Zk(kk) {
      return (0, Hk.b)(kk) ? "outdated" : kk instanceof Qk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function jk(kk, mk, Gk) {
      return (0, xk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}${mk}`, Gk, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", mk, kk), {
        outcome: "failed",
        failure: Zk(kk)
      })))
    }

    function Mk(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function nk(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function ek(kk) {
      const mk = await jk(kk, "/index/name/random", {});
      return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
        outcome: "changed",
        name: mk.name
      })
    }
    async function Xk(kk, mk) {
      const Gk = await jk(kk, "/index/name/update", {
        name: mk
      });
      return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(mk), {
        outcome: "changed",
        name: mk
      })
    }

    function Uk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Qk = 1 === mk ? 1 : 10 ** (mk - 1),
        ck = String(Qk + Math.floor(Gk() * (10 ** mk - Qk)));
      return `${kk.slice(0,hk.h-mk)}${ck}`
    }
    const gk = [1, 2, 3, 4];
    async function lk(kk, mk) {
      const Gk = await Xk(kk, mk);
      if ("taken" !== Gk.outcome) return Gk;
      for (const Qk of gk) {
        const Gk = Uk(mk, Qk),
          hk = await Xk(kk, Gk);
        if ("taken" !== hk.outcome) return hk
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);