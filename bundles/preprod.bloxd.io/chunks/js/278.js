export const id = 278;
export const ids = [278];
export const modules = {
  42597: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      isMoreOptionsInFooter: () => yh,
      isOnboardingShort: () => Ph,
      showOnboardingPopup: () => rh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1561),
      Zh = Bh(1804),
      Rh = Bh(2973),
      nh = Bh(1924),
      oh = Bh(1569),
      Wh = Bh(1114),
      Th = Bh(7231),
      Hh = Bh(2022),
      th = Bh(133),
      fh = Bh(2017),
      Xh = Bh(3643),
      Kh = Bh(1391),
      mh = Bh(39464),
      wh = Bh(3636),
      lh = Bh(3026),
      Ch = Bh(1388),
      ih = Bh(1835),
      Yh = Bh(1364);
    const Qh = "OnboardingMorePanel";

    function Lh(hh) {
      let {
        open: bh,
        onToggle: Bh
      } = hh;
      const {
        t: xh
      } = (0, Oh.D)();
      return (0, Yh.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": bh,
        "aria-controls": bh ? Qh : void 0,
        onClick: () => {
          bh || (0, Th.j)("more"), Bh()
        },
        children: [xh("homePage:onboardingMoreOptions"), (0, Yh.jsx)(ih.b, {
          name: bh ? "caret-up" : "caret-down"
        })]
      })
    }
    const ph = Object.entries(Hh.d).filter((hh => {
      let [, bh] = hh;
      return "default" === bh.cosmeticPack
    }));

    function dh(hh) {
      return fh.c.default.colourGroups[hh].colours.map(((hh, bh) => {
        let {
          rbg: Bh,
          order: xh
        } = hh;
        return {
          rbg: Bh,
          order: xh,
          index: bh
        }
      })).sort(((hh, bh) => hh.order - bh.order))
    }
    const Ih = dh("eyes"),
      Jh = dh("skin");

    function Sh(hh, bh) {
      var Bh;
      if (void 0 === bh || "default" !== (null === (Bh = (0, Xh.j)(hh, bh)) || void 0 === Bh ? void 0 : Bh.cosmeticPack)) return null;
      const xh = (0, Xh.f)(bh);
      return xh && [xh[0], Number(xh[1])]
    }

    function ah(hh, bh, Bh) {
      return `${hh}_${bh}_${Bh}`
    }

    function Nh(hh) {
      let {
        label: bh,
        colours: Bh,
        picked: xh,
        onPick: Vh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)();
      return (0, Yh.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Yh.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: bh
        }), (0, Yh.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": bh,
          children: Bh.map(((hh, bh) => {
            let {
              rbg: Bh,
              index: Oh
            } = hh;
            return (0, Yh.jsx)("button", {
              type: "button",
              className: kh()("OnboardingSwatch", {
                OnboardingSwatchSelected: Oh === xh
              }),
              style: {
                backgroundColor: `rgb(${Bh.join(",")})`
              },
              role: "radio",
              "aria-checked": Oh === xh,
              "aria-label": vh("homePage:onboardingColour", {
                number: bh + 1
              }),
              onClick: () => {
                Vh(Oh)
              }
            }, Oh)
          }))
        })]
      })
    }

    function gh(hh) {
      let {
        moreOptions: bh,
        onToggleMoreOptions: Bh,
        moreOptionsBelowPresets: Vh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)(), {
        userContext: Zh,
        isUserContextUpdating: Rh
      } = (0, Ch.e)(), [, nh] = (0, xh.useReducer)((hh => hh + 1), 0), oh = (0, xh.useRef)({}), Wh = (0, xh.useRef)(null), Hh = (0, xh.useRef)({}), fh = (0, lh.b)(), Xh = {
        ...Zh.getPlayerCosmetics(),
        ...Wh.current
      }, ih = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        var hh;
        bh && (null === (hh = ih.current) || void 0 === hh || hh.scrollIntoView({
          block: "nearest"
        }))
      }), [bh]);
      const dh = (hh, bh) => {
          (0, mh.d)(hh, Object.entries(bh)), fh.current ? nh() : hh.publishUpdateIfCurrent()
        },
        gh = function(hh) {
          let {
            isDefault: bh = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Bh = {
            ...!Rh && Zh.isLoggedIn() ? Hh.current : Wh.current,
            ...hh
          };
          if (!Rh) return Wh.current = null, Hh.current = {}, void dh(Zh, Bh);
          Wh.current = Bh, bh || (Hh.current = {
            ...Hh.current,
            ...hh
          }), nh(), Kh.userContextManager.getCurrentUserContext().then((hh => {
            if (Wh.current !== Bh) return;
            Wh.current = null;
            const bh = Hh.current;
            Hh.current = {};
            const xh = hh.isLoggedIn() ? bh : Bh;
            0 !== Object.keys(xh).length ? dh(hh, xh) : fh.current && nh()
          })).catch((hh => {
            console.warn("Couldn't put on the onboarding look held for the account", hh), Wh.current === Bh && (Wh.current = null, Hh.current = {}, fh.current && nh())
          }))
        },
        Fh = (0, xh.useRef)(!1);
      (0, xh.useEffect)((() => {
        Fh.current || (Fh.current = !0, !Rh && Zh.isLoggedIn() || gh((0, th.Hb)(ph)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, xh.useEffect)((() => () => {
        Zh.publishUpdateIfCurrent()
      }), [Zh]);
      const sh = Sh("eyes", Xh.eyes),
        qh = Sh("skin", Xh.skin);
      return (0, Yh.jsxs)(Yh.Fragment, {
        children: [(0, Yh.jsx)("div", {
          className: "OnboardingPresets",
          children: ph.map(((hh, bh) => {
            let [Bh, {
              cosmetics: xh
            }] = hh;
            const Vh = function(hh, bh) {
              return Object.entries(bh).every((bh => {
                let [Bh, xh] = bh;
                return "skin" === Bh || ("eyes" === Bh ? (null === (Vh = Sh("eyes", hh.eyes)) || void 0 === Vh ? void 0 : Vh[0]) === (null === (kh = Sh("eyes", xh)) || void 0 === kh ? void 0 : kh[0]) : hh[Bh] === xh);
                var Vh, kh
              }))
            }(Xh, xh);
            return (0, Yh.jsx)("button", {
              type: "button",
              className: kh()("OnboardingPreset", {
                OnboardingPresetSelected: Vh
              }),
              "aria-label": vh("homePage:onboardingPreset", {
                number: bh + 1
              }),
              "aria-pressed": Vh,
              onClick: () => {
                (0, Th.j)(`preset.${Bh}`);
                const {
                  eyes: hh,
                  skin: bh
                } = oh.current;
                gh({
                  ...xh,
                  ...void 0 !== hh && {
                    eyes: ah("eyes", Sh("eyes", xh.eyes)[0], hh)
                  },
                  ...void 0 !== bh && {
                    skin: ah("skin", "0", bh)
                  }
                })
              },
              children: (0, Yh.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Bh}_preview.png)`
                }
              })
            }, Bh)
          }))
        }), Vh && (0, Yh.jsx)(Lh, {
          open: bh,
          onToggle: Bh
        }), bh && (0, Yh.jsxs)("div", {
          ref: ih,
          id: Qh,
          className: "OnboardingMore",
          children: [(0, Yh.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Yh.jsx)(wh.e, {
              cosmetics: Xh
            })
          }), (0, Yh.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Yh.jsx)(Nh, {
              label: vh("homePage:onboardingEyeColour"),
              colours: Ih,
              picked: null === sh || void 0 === sh ? void 0 : sh[1],
              onPick: hh => {
                var bh;
                (0, Th.j)("eyes"), oh.current.eyes = hh, gh({
                  eyes: ah("eyes", null !== (bh = null === sh || void 0 === sh ? void 0 : sh[0]) && void 0 !== bh ? bh : "0", hh)
                })
              }
            }), (0, Yh.jsx)(Nh, {
              label: vh("homePage:onboardingSkinColour"),
              colours: Jh,
              picked: null === qh || void 0 === qh ? void 0 : qh[1],
              onPick: hh => {
                (0, Th.j)("skin"), oh.current.skin = hh, gh({
                  skin: ah("skin", "0", hh)
                })
              }
            })]
          })]
        })]
      })
    }
    var Fh = Bh(790),
      sh = Bh(2956);

    function qh(hh) {
      let {
        disabled: bh,
        loading: Bh,
        onPress: xh,
        held: Vh
      } = hh;
      const {
        t: vh
      } = (0, Oh.D)();
      return (0, Yh.jsxs)("div", {
        className: kh()("OnboardingSignIn", {
          OnboardingSignInHeld: Vh
        }),
        "aria-hidden": Vh || void 0,
        children: [(0, Yh.jsx)(ih.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Yh.jsx)("div", {
          className: "OnboardingSignInText",
          children: vh("appPrompts:signInTitleOptional")
        }), (0, Yh.jsx)(nh.c, {
          className: "OnboardingSignInButton",
          disabled: bh || Vh,
          loading: Bh,
          onClick: xh,
          children: vh("appPrompts:signInAction")
        })]
      })
    }
    var zh = Bh(1535),
      ch = Bh(19),
      Dh = Bh(39456),
      jh = Bh(1937),
      eh = Bh(2240);

    function Gh(hh) {
      const {
        t: bh
      } = (0, Oh.D)(), {
        userContext: Bh,
        isUserContextUpdating: Vh
      } = (0, Ch.e)(), kh = Vh ? null : Bh.getPlayerName(), vh = (0, xh.useRef)(null), [Zh, Rh] = (0, xh.useState)((() => null === kh ? (0, zh.e)() : null)), [oh, Wh] = (0, xh.useState)(null), [Hh, th] = (0, xh.useState)(!1), [fh, Xh] = (0, xh.useState)(!1), Kh = (0, xh.useRef)("ZW"), mh = (0, lh.b)(), wh = (0, xh.useRef)(null !== Zh), Qh = (0, xh.useRef)(!1), Lh = (0, xh.useRef)(null), ph = null !== Zh && void 0 !== Zh ? Zh : kh, dh = (0, xh.useRef)(null), Ih = hh => {
        vh.current && (vh.current.value = hh), Rh(hh)
      }, Jh = (0, xh.useRef)(!1);
      (0, xh.useEffect)((() => {
        var hh, bh;
        !fh && Jh.current && (Jh.current = !1, null === (hh = vh.current) || void 0 === hh || hh.focus(), null === (bh = vh.current) || void 0 === bh || bh.select())
      }), [fh]);
      const Sh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        var hh;
        null !== oh && (null === (hh = Sh.current) || void 0 === hh || hh.scrollIntoView({
          block: "nearest"
        }))
      }), [oh]);
      const ah = (hh, bh) => {
        const Bh = document.activeElement === vh.current || Jh.current;
        Xh(!0), Wh(null), hh.then((hh => {
          mh.current && (Xh(!1), Jh.current = Bh, bh(hh))
        }))
      };
      (0, xh.useEffect)((() => {
        var hh, bh;
        ch.d.get("isTouchScreen") || (null === (hh = vh.current) || void 0 === hh || hh.focus(), null === (bh = vh.current) || void 0 === bh || bh.select())
      }), []);
      const Nh = () => {
          (0, Th.l)(Kh.current), hh()
        },
        gh = (hh, bh) => {
          var Bh, xh;
          if (Lh.current === hh) return Kh.current = null !== (Bh = null === (xh = dh.current) || void 0 === xh ? void 0 : xh.outcome) && void 0 !== Bh ? Bh : "ZW", void Nh();
          Lh.current = hh, Wh(bh)
        },
        Fh = hh => "refused" === hh.outcome ? hh.message : bh((0, Dh.d)(hh.failure)),
        sh = hh => !(hh.length >= zh.l) && (Wh({
          kind: "error",
          message: bh("homePage:changeNameMinLengthError", {
            length: zh.l
          })
        }), !0),
        qh = hh => {
          var xh, Vh, Oh;
          hh.toLowerCase() !== (null === (xh = null !== (Vh = null === (Oh = dh.current) || void 0 === Oh ? void 0 : Oh.name) && void 0 !== Vh ? Vh : kh) || void 0 === xh ? void 0 : xh.toLowerCase()) ? sh(hh) || ah((0, Dh.c)(Bh, hh), (Bh => {
            "taken" !== Bh.outcome ? "refused" !== Bh.outcome && "failed" !== Bh.outcome ? Bh.name !== hh ? (Kh.current = "suffixed", dh.current = {
              name: Bh.name,
              outcome: Kh.current
            }, Ih(Bh.name), Wh({
              kind: "suffixed",
              taken: hh,
              name: Bh.name
            })) : Nh() : gh(hh, {
              kind: "error",
              message: Fh(Bh)
            }) : gh(hh, {
              kind: "error",
              message: bh("homePage:onboardingNameAllTaken")
            })
          })) : Nh()
        };
      (0, xh.useEffect)((() => {
        if (!fh || null !== kh || !Qh.current) return;
        const hh = setTimeout((() => {
          Qh.current = !1, Xh(!1), gh(ph, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(hh)
        }
      }), [fh, kh]), (0, xh.useEffect)((() => {
        if (null === kh) return;
        const hh = wh.current && "ZW" === Kh.current && Bh.isLoggedIn();
        wh.current = !1, Lh.current = null, "noAccount" === (null === oh || void 0 === oh ? void 0 : oh.kind) && Wh(null), hh && Ih(kh), Qh.current && (Qh.current = !1, Xh(!1), qh(hh ? kh : ph))
      }), [kh]);
      const Gh = "error" === (null === oh || void 0 === oh ? void 0 : oh.kind) ? oh.message : "noAccount" === (null === oh || void 0 === oh ? void 0 : oh.kind) ? bh("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Yh.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Sh,
          onFocus: hh => {
            hh.target === vh.current && th(!0)
          },
          children: [(0, Yh.jsx)("div", {
            className: "OnboardingSubtitle",
            children: bh("general:name")
          }), null === ph && (0, Yh.jsx)(jh.c, {}), null !== ph && (0, Yh.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Yh.jsx)(eh.b, {
              className: "OnboardingNameInput",
              ariaLabel: bh("general:name"),
              maxLength: zh.h,
              defaultValue: ph,
              domRef: vh,
              forcedText: fh ? ph : null,
              onEnter: () => {
                var hh;
                null === (hh = vh.current) || void 0 === hh || hh.blur()
              },
              onValueChange: hh => {
                const Bh = (0, zh.t)(hh);
                Bh !== hh && vh.current && (vh.current.value = Bh), Wh(Bh !== hh ? {
                  kind: "error",
                  message: bh("homePage:nameCharacters")
                } : null), Bh !== ph && (Kh.current = "changed"), Rh(Bh)
              }
            }), (0, Yh.jsx)(nh.c, {
              className: "OnboardingRandomName",
              ariaLabel: bh("homePage:onboardingRandomName"),
              disabled: fh,
              onClick: () => {
                (() => {
                  if (Wh(null), null === kh || Bh.isLoggedIn()) return Ih((0, zh.e)()), void(Kh.current = "rolled");
                  ah((0, Dh.h)(Bh), (hh => {
                    var bh, xh;
                    if ("refused" === hh.outcome || "failed" === hh.outcome) return Ih(Bh.getPlayerName()), Kh.current = null !== (bh = null === (xh = dh.current) || void 0 === xh ? void 0 : xh.outcome) && void 0 !== bh ? bh : "ZW", void Wh({
                      kind: "error",
                      message: Fh(hh)
                    });
                    Kh.current = "rolled", dh.current = {
                      name: hh.name,
                      outcome: "rolled"
                    }, Ih(hh.name)
                  }))
                })()
              },
              children: (0, Yh.jsx)(ih.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === oh || void 0 === oh ? void 0 : oh.kind) && (0, Yh.jsx)("div", {
            className: "OnboardingNameNote",
            children: bh("homePage:onboardingNameSuffixed", {
              taken: oh.taken,
              name: oh.name
            })
          }), null !== Gh && (0, Yh.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Gh
          })]
        }),
        submit: () => {
          if (!fh && null !== ph) {
            if (null === kh) {
              if (sh(ph)) return;
              return Jh.current = document.activeElement === vh.current, Qh.current = !0, Xh(!0), void Wh(null)
            }
            qh(ph)
          }
        },
        busy: fh,
        ready: null !== ph,
        hadFocus: Hh
      }
    }

    function yh(hh) {
      return hh < 500
    }

    function Ph(hh) {
      return hh < 320
    }

    function rh() {
      const hh = {
          finished: !1,
          signIn: !1
        },
        bh = {
          press: null
        };
      return Zh.NotificationProvider.showCustomPopup({
        body: Bh => (0, Yh.jsx)(Uh, {
          onFinish: bh => {
            hh.finished || ((0, Th.h)(), bh && (0, Th.u)(), hh.finished = !0, hh.signIn = bh, Bh())
          },
          doneRef: bh
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var hh;
          null === (hh = bh.press) || void 0 === hh || hh.call(bh)
        },
        onClose: () => {
          hh.finished || (0, Th.g)(), hh.signIn && (0, Rh.e)()
        }
      })
    }

    function Uh(hh) {
      let {
        onFinish: bh,
        doneRef: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Oh.D)(), [Zh, Rh] = (0, xh.useState)(!1), Hh = (0, xh.useRef)(!1), th = Gh((() => {
        bh(Hh.current)
      })), fh = hh => {
        Hh.current = hh, Rh(hh), th.submit()
      };
      (0, xh.useEffect)((() => {
        !th.busy && Zh && Rh(!1)
      }), [th.busy, Zh]);
      const Xh = th.busy ? Zh ? "signIn" : "done" : null,
        Kh = hh => ({
          loading: Xh === hh,
          disabled: !th.ready || null !== Xh && Xh !== hh
        }),
        mh = th.ready && !th.busy ? () => {
          fh(!1)
        } : null,
        wh = function() {
          const hh = "one_screen_signin" === Fh.d.onboarding_popup_v1,
            [bh, Bh] = (0, xh.useState)(null),
            Vh = (0, lh.b)();
          (0, xh.useEffect)((() => {
            hh && (0, sh.d)().then((hh => {
              Vh.current && Bh(hh)
            }))
          }), [hh, Vh]);
          const {
            userContext: kh,
            isUserContextUpdating: Oh
          } = (0, Ch.e)(), [vh, Zh] = (0, xh.useState)(!Oh);
          (0, xh.useEffect)((() => {
            Oh || Zh(!0)
          }), [Oh]);
          const Rh = vh && kh.isLoggedIn(),
            nh = hh && !0 === bh && vh && !Rh,
            oh = hh && !1 !== bh && !Rh && (null === bh || !vh),
            Wh = (0, xh.useRef)(!1);
          return (0, xh.useEffect)((() => {
            nh && !Wh.current && (Wh.current = !0, (0, Th.q)())
          }), [nh]), nh ? "shown" : oh ? "held" : null
        }();
      (0, xh.useEffect)((() => (Bh.press = mh, () => {
        Bh.press = null
      })));
      const [ih, Qh] = (0, xh.useState)(!1), ph = function(hh) {
        const [bh, Bh] = (0, xh.useState)(!1);
        return (0, xh.useLayoutEffect)((() => {
          if (hh) return (0, vh.e)((hh => {
            let {
              height: bh
            } = hh;
            Bh(Ph(bh))
          }))
        }), [hh]), hh && bh
      }(th.hadFocus), dh = (0, xh.useRef)(null);
      (0, xh.useLayoutEffect)((() => {
        ph && dh.current && (dh.current.scrollTop = 0)
      }), [ph]);
      const Ih = (0, Wh.k)(((hh, bh) => yh(bh))) || ph,
        Jh = () => {
          Qh(!ih)
        };
      return (0, xh.useEffect)((() => {
        (0, Th.n)()
      }), []), (0, Yh.jsxs)("div", {
        className: kh()("Onboarding", {
          OnboardingShort: ph
        }),
        children: [(0, Yh.jsx)(oh.e, {
          children: Vh("homePage:onboardingTitle")
        }), (0, Yh.jsxs)("div", {
          className: "OnboardingBody",
          ref: dh,
          children: [th.field, null !== wh && (0, Yh.jsx)(qh, {
            ...Kh("signIn"),
            onPress: () => {
              fh(!0)
            },
            held: "held" === wh
          }), (0, Yh.jsx)(gh, {
            moreOptions: ih,
            onToggleMoreOptions: Jh,
            moreOptionsBelowPresets: !Ih
          })]
        }), (0, Yh.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Ih && (0, Yh.jsx)(Lh, {
            open: ih,
            onToggle: Jh
          }), (0, Yh.jsx)(nh.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Kh("done"),
            onClick: () => {
              fh(!1)
            },
            children: Vh("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39464: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Oh
    });
    var xh = Bh(2639),
      Vh = Bh(1965);
    const kh = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(hh, bh) {
        hh !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = hh;
        for (const [xh, Vh] of bh) this.pending.set(xh, Vh);
        if (null !== this.timer) return;
        const Bh = this.lastSentAt + 1100 - Date.now();
        Bh <= 0 ? this.send(hh) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bh), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(hh) {
        const bh = Array.from(this.pending, (hh => {
          let [bh, Bh] = hh;
          return {
            RV: bh,
            nV: Bh
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bh = ++this.sends;
        for (const {
            RV: Vh
          }
          of bh) this.latestSend.set(Vh, Bh);
        const xh = hh => {
            for (const {
                RV: xh
              }
              of bh) this.latestSend.get(xh) === Bh && (hh ? this.unsaved.delete(xh) : this.unsaved.set(xh, Bh))
          },
          kh = this.heldWaiters;
        this.heldWaiters = [];
        const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
          vh = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vh, Oh]).then((hh => {
          let [bh, Bh] = hh;
          return this.sendsInFlight--, bh && Bh
        })), this.inFlight.then((hh => {
          for (const bh of kh) bh(hh)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(hh) {
        return [...this.unsaved.values()].some((bh => bh > hh))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((hh => {
          this.heldWaiters.push(hh)
        }))
      }
    };

    function Oh() {
      const hh = kh.sendCount;
      return {
        whenSaved: async () => {
          const bh = await kh.whenSaved();
          return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
        }
      }
    }

    function vh(hh, bh) {
      for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
      if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
      else
        for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
          RV: Bh,
          nV: Vh
        })
    }
  },
  39456: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Kh,
      d: () => Rh,
      e: () => th,
      h: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(1535),
      kh = Bh(1473),
      Oh = Bh(1391),
      vh = Bh(2372);
    const Zh = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Rh(hh) {
      return Zh[hh]
    }

    function nh(hh) {
      return (0, vh.b)(hh) ? "outdated" : hh instanceof xh.d ? 429 === hh.httpCode ? "busy" : "server" : "offline"
    }

    function oh(hh, bh, Bh) {
      return (0, Oh.postJsonWithMetricsCookiesAndJsonResponse)(`${kh.clientSideServerUrls.indexUrl}${bh}`, Bh, {
        retries: 3
      }, hh.getMetricsCookies()).catch((hh => (console.error("Bad response from the server when trying to change name:", bh, hh), {
        outcome: "failed",
        failure: nh(hh)
      })))
    }

    function Wh(hh) {
      return "outcome" in hh && "failed" === hh.outcome
    }

    function Th(hh) {
      return console.error("Error when trying to get with new name from DB", hh), {
        outcome: "refused",
        message: hh
      }
    }
    async function Hh(hh) {
      const bh = await oh(hh, "/index/name/random", {});
      return Wh(bh) ? bh : "err" in bh ? Th(bh.err) : (hh.setPlayerName(bh.name), {
        outcome: "changed",
        name: bh.name
      })
    }
    async function th(hh, bh) {
      const Bh = await oh(hh, "/index/name/update", {
        name: bh
      });
      return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
        outcome: "taken"
      } : (hh.setPlayerName(bh), {
        outcome: "changed",
        name: bh
      })
    }

    function fh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const xh = 1 === bh ? 1 : 10 ** (bh - 1),
        kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
      return `${hh.slice(0,Vh.h-bh)}${kh}`
    }
    const Xh = [1, 2, 3, 4];
    async function Kh(hh, bh) {
      const Bh = await th(hh, bh);
      if ("taken" !== Bh.outcome) return Bh;
      for (const xh of Xh) {
        const Bh = fh(bh, xh),
          Vh = await th(hh, Bh);
        if ("taken" !== Vh.outcome) return Vh
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);