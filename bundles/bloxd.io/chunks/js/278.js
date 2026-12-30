export const id = 278;
export const ids = [278];
export const modules = {
  42659: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      isMoreOptionsInFooter: () => Gw,
      isOnboardingShort: () => Fw,
      showOnboardingPopup: () => Zw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1666),
      Ww = xw(1897),
      Sw = xw(3159),
      Cw = xw(2053),
      Hw = xw(1685),
      bw = xw(1189),
      mw = xw(7340),
      Dw = xw(2185),
      Yw = xw(161),
      tw = xw(2179),
      Mw = xw(3770),
      nw = xw(1481),
      Vw = xw(39586),
      Iw = xw(3765),
      Nw = xw(3215),
      Pw = xw(1473),
      yw = xw(1943),
      Ew = xw(1446);
    const fw = "OnboardingMorePanel";

    function Jw(ww) {
      let {
        open: dw,
        onToggle: xw
      } = ww;
      const {
        t: sw
      } = (0, vw.I)();
      return (0, Ew.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": dw,
        "aria-controls": dw ? fw : void 0,
        onClick: () => {
          dw || (0, mw.m)("more"), xw()
        },
        children: [sw("homePage:onboardingMoreOptions"), (0, Ew.jsx)(yw.b, {
          name: dw ? "caret-up" : "caret-down"
        })]
      })
    }
    const pw = Object.entries(Dw.b).filter((ww => {
      let [, dw] = ww;
      return "default" === dw.cosmeticPack
    }));

    function Tw(ww) {
      return tw.b.default.colourGroups[ww].colours.map(((ww, dw) => {
        let {
          rbg: xw,
          order: sw
        } = ww;
        return {
          rbg: xw,
          order: sw,
          index: dw
        }
      })).sort(((ww, dw) => ww.order - dw.order))
    }
    const Uw = Tw("eyes"),
      iw = Tw("skin");

    function aw(ww, dw) {
      var xw;
      if (void 0 === dw || "default" !== (null === (xw = (0, Mw.j)(ww, dw)) || void 0 === xw ? void 0 : xw.cosmeticPack)) return null;
      const sw = (0, Mw.h)(dw);
      return sw && [sw[0], Number(sw[1])]
    }

    function Aw(ww, dw, xw) {
      return `${ww}_${dw}_${xw}`
    }

    function jw(ww) {
      let {
        label: dw,
        colours: xw,
        picked: sw,
        onPick: Kw
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)();
      return (0, Ew.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Ew.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: dw
        }), (0, Ew.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": dw,
          children: xw.map(((ww, dw) => {
            let {
              rbg: xw,
              index: vw
            } = ww;
            return (0, Ew.jsx)("button", {
              type: "button",
              className: ow()("OnboardingSwatch", {
                OnboardingSwatchSelected: vw === sw
              }),
              style: {
                backgroundColor: `rgb(${xw.join(",")})`
              },
              role: "radio",
              "aria-checked": vw === sw,
              "aria-label": Ow("homePage:onboardingColour", {
                number: dw + 1
              }),
              onClick: () => {
                Kw(vw)
              }
            }, vw)
          }))
        })]
      })
    }

    function hw(ww) {
      let {
        moreOptions: dw,
        onToggleMoreOptions: xw,
        moreOptionsBelowPresets: Kw
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)(), {
        userContext: Ww,
        isUserContextUpdating: Sw
      } = (0, Pw.b)(), [, Cw] = (0, sw.useReducer)((ww => ww + 1), 0), Hw = (0, sw.useRef)({}), bw = (0, sw.useRef)(null), Dw = (0, sw.useRef)({}), tw = (0, Nw.e)(), Mw = {
        ...Ww.getPlayerCosmetics(),
        ...bw.current
      }, yw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        var ww;
        dw && (null === (ww = yw.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }))
      }), [dw]);
      const Tw = (ww, dw) => {
          (0, Vw.e)(ww, Object.entries(dw)), tw.current ? Cw() : ww.publishUpdateIfCurrent()
        },
        hw = function(ww) {
          let {
            isDefault: dw = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const xw = {
            ...!Sw && Ww.isLoggedIn() ? Dw.current : bw.current,
            ...ww
          };
          if (!Sw) return bw.current = null, Dw.current = {}, void Tw(Ww, xw);
          bw.current = xw, dw || (Dw.current = {
            ...Dw.current,
            ...ww
          }), Cw(), nw.userContextManager.getCurrentUserContext().then((ww => {
            if (bw.current !== xw) return;
            bw.current = null;
            const dw = Dw.current;
            Dw.current = {};
            const sw = ww.isLoggedIn() ? dw : xw;
            0 !== Object.keys(sw).length ? Tw(ww, sw) : tw.current && Cw()
          })).catch((ww => {
            console.warn("Couldn't put on the onboarding look held for the account", ww), bw.current === xw && (bw.current = null, Dw.current = {}, tw.current && Cw())
          }))
        },
        qw = (0, sw.useRef)(!1);
      (0, sw.useEffect)((() => {
        qw.current || (qw.current = !0, !Sw && Ww.isLoggedIn() || hw((0, Yw.Rb)(pw)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, sw.useEffect)((() => () => {
        Ww.publishUpdateIfCurrent()
      }), [Ww]);
      const uw = aw("eyes", Mw.eyes),
        rw = aw("skin", Mw.skin);
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [(0, Ew.jsx)("div", {
          className: "OnboardingPresets",
          children: pw.map(((ww, dw) => {
            let [xw, {
              cosmetics: sw
            }] = ww;
            const Kw = function(ww, dw) {
              return Object.entries(dw).every((dw => {
                let [xw, sw] = dw;
                return "skin" === xw || ("eyes" === xw ? (null === (Kw = aw("eyes", ww.eyes)) || void 0 === Kw ? void 0 : Kw[0]) === (null === (ow = aw("eyes", sw)) || void 0 === ow ? void 0 : ow[0]) : ww[xw] === sw);
                var Kw, ow
              }))
            }(Mw, sw);
            return (0, Ew.jsx)("button", {
              type: "button",
              className: ow()("OnboardingPreset", {
                OnboardingPresetSelected: Kw
              }),
              "aria-label": Ow("homePage:onboardingPreset", {
                number: dw + 1
              }),
              "aria-pressed": Kw,
              onClick: () => {
                (0, mw.m)(`preset.${xw}`);
                const {
                  eyes: ww,
                  skin: dw
                } = Hw.current;
                hw({
                  ...sw,
                  ...void 0 !== ww && {
                    eyes: Aw("eyes", aw("eyes", sw.eyes)[0], ww)
                  },
                  ...void 0 !== dw && {
                    skin: Aw("skin", "0", dw)
                  }
                })
              },
              children: (0, Ew.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${xw}_preview.png)`
                }
              })
            }, xw)
          }))
        }), Kw && (0, Ew.jsx)(Jw, {
          open: dw,
          onToggle: xw
        }), dw && (0, Ew.jsxs)("div", {
          ref: yw,
          id: fw,
          className: "OnboardingMore",
          children: [(0, Ew.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Ew.jsx)(Iw.e, {
              cosmetics: Mw
            })
          }), (0, Ew.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Ew.jsx)(jw, {
              label: Ow("homePage:onboardingEyeColour"),
              colours: Uw,
              picked: null === uw || void 0 === uw ? void 0 : uw[1],
              onPick: ww => {
                var dw;
                (0, mw.m)("eyes"), Hw.current.eyes = ww, hw({
                  eyes: Aw("eyes", null !== (dw = null === uw || void 0 === uw ? void 0 : uw[0]) && void 0 !== dw ? dw : "0", ww)
                })
              }
            }), (0, Ew.jsx)(jw, {
              label: Ow("homePage:onboardingSkinColour"),
              colours: iw,
              picked: null === rw || void 0 === rw ? void 0 : rw[1],
              onPick: ww => {
                (0, mw.m)("skin"), Hw.current.skin = ww, hw({
                  skin: Aw("skin", "0", ww)
                })
              }
            })]
          })]
        })]
      })
    }
    var qw = xw(858),
      uw = xw(3138);

    function rw(ww) {
      let {
        disabled: dw,
        loading: xw,
        onPress: sw,
        held: Kw
      } = ww;
      const {
        t: Ow
      } = (0, vw.I)();
      return (0, Ew.jsxs)("div", {
        className: ow()("OnboardingSignIn", {
          OnboardingSignInHeld: Kw
        }),
        "aria-hidden": Kw || void 0,
        children: [(0, Ew.jsx)(yw.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Ew.jsx)("div", {
          className: "OnboardingSignInText",
          children: Ow("appPrompts:signInTitleOptional")
        }), (0, Ew.jsx)(Cw.f, {
          className: "OnboardingSignInButton",
          disabled: dw || Kw,
          loading: xw,
          onClick: sw,
          children: Ow("appPrompts:signInAction")
        })]
      })
    }
    var lw = xw(1635),
      kw = xw(14),
      Qw = xw(39584),
      Rw = xw(2059),
      zw = xw(2456);

    function ew(ww) {
      const {
        t: dw
      } = (0, vw.I)(), {
        userContext: xw,
        isUserContextUpdating: Kw
      } = (0, Pw.b)(), ow = Kw ? null : xw.getPlayerName(), Ow = (0, sw.useRef)(null), [Ww, Sw] = (0, sw.useState)((() => null === ow ? (0, lw.g)() : null)), [Hw, bw] = (0, sw.useState)(null), [Dw, Yw] = (0, sw.useState)(!1), [tw, Mw] = (0, sw.useState)(!1), nw = (0, sw.useRef)("Vb"), Vw = (0, Nw.e)(), Iw = (0, sw.useRef)(null !== Ww), fw = (0, sw.useRef)(!1), Jw = (0, sw.useRef)(null), pw = null !== Ww && void 0 !== Ww ? Ww : ow, Tw = (0, sw.useRef)(null), Uw = ww => {
        Ow.current && (Ow.current.value = ww), Sw(ww)
      }, iw = (0, sw.useRef)(!1);
      (0, sw.useEffect)((() => {
        var ww, dw;
        !tw && iw.current && (iw.current = !1, null === (ww = Ow.current) || void 0 === ww || ww.focus(), null === (dw = Ow.current) || void 0 === dw || dw.select())
      }), [tw]);
      const aw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        var ww;
        null !== Hw && (null === (ww = aw.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }))
      }), [Hw]);
      const Aw = (ww, dw) => {
        const xw = document.activeElement === Ow.current || iw.current;
        Mw(!0), bw(null), ww.then((ww => {
          Vw.current && (Mw(!1), iw.current = xw, dw(ww))
        }))
      };
      (0, sw.useEffect)((() => {
        var ww, dw;
        kw.c.get("isTouchScreen") || (null === (ww = Ow.current) || void 0 === ww || ww.focus(), null === (dw = Ow.current) || void 0 === dw || dw.select())
      }), []);
      const jw = () => {
          (0, mw.q)(nw.current), ww()
        },
        hw = (ww, dw) => {
          var xw, sw;
          if (Jw.current === ww) return nw.current = null !== (xw = null === (sw = Tw.current) || void 0 === sw ? void 0 : sw.outcome) && void 0 !== xw ? xw : "Vb", void jw();
          Jw.current = ww, bw(dw)
        },
        qw = ww => "refused" === ww.outcome ? ww.message : dw((0, Qw.f)(ww.failure)),
        uw = ww => !(ww.length >= lw.l) && (bw({
          kind: "error",
          message: dw("homePage:changeNameMinLengthError", {
            length: lw.l
          })
        }), !0),
        rw = ww => {
          var sw, Kw, vw;
          ww.toLowerCase() !== (null === (sw = null !== (Kw = null === (vw = Tw.current) || void 0 === vw ? void 0 : vw.name) && void 0 !== Kw ? Kw : ow) || void 0 === sw ? void 0 : sw.toLowerCase()) ? uw(ww) || Aw((0, Qw.d)(xw, ww), (xw => {
            "taken" !== xw.outcome ? "refused" !== xw.outcome && "failed" !== xw.outcome ? xw.name !== ww ? (nw.current = "suffixed", Tw.current = {
              name: xw.name,
              outcome: nw.current
            }, Uw(xw.name), bw({
              kind: "suffixed",
              taken: ww,
              name: xw.name
            })) : jw() : hw(ww, {
              kind: "error",
              message: qw(xw)
            }) : hw(ww, {
              kind: "error",
              message: dw("homePage:onboardingNameAllTaken")
            })
          })) : jw()
        };
      (0, sw.useEffect)((() => {
        if (!tw || null !== ow || !fw.current) return;
        const ww = setTimeout((() => {
          fw.current = !1, Mw(!1), hw(pw, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ww)
        }
      }), [tw, ow]), (0, sw.useEffect)((() => {
        if (null === ow) return;
        const ww = Iw.current && "Vb" === nw.current && xw.isLoggedIn();
        Iw.current = !1, Jw.current = null, "noAccount" === (null === Hw || void 0 === Hw ? void 0 : Hw.kind) && bw(null), ww && Uw(ow), fw.current && (fw.current = !1, Mw(!1), rw(ww ? ow : pw))
      }), [ow]);
      const ew = "error" === (null === Hw || void 0 === Hw ? void 0 : Hw.kind) ? Hw.message : "noAccount" === (null === Hw || void 0 === Hw ? void 0 : Hw.kind) ? dw("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Ew.jsxs)("div", {
          className: "OnboardingNameField",
          ref: aw,
          onFocus: ww => {
            ww.target === Ow.current && Yw(!0)
          },
          children: [(0, Ew.jsx)("div", {
            className: "OnboardingSubtitle",
            children: dw("general:name")
          }), null === pw && (0, Ew.jsx)(Rw.b, {}), null !== pw && (0, Ew.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Ew.jsx)(zw.b, {
              className: "OnboardingNameInput",
              ariaLabel: dw("general:name"),
              maxLength: lw.j,
              defaultValue: pw,
              domRef: Ow,
              forcedText: tw ? pw : null,
              onEnter: () => {
                var ww;
                null === (ww = Ow.current) || void 0 === ww || ww.blur()
              },
              onValueChange: ww => {
                const xw = (0, lw.o)(ww);
                xw !== ww && Ow.current && (Ow.current.value = xw), bw(xw !== ww ? {
                  kind: "error",
                  message: dw("homePage:nameCharacters")
                } : null), xw !== pw && (nw.current = "changed"), Sw(xw)
              }
            }), (0, Ew.jsx)(Cw.f, {
              className: "OnboardingRandomName",
              ariaLabel: dw("homePage:onboardingRandomName"),
              disabled: tw,
              onClick: () => {
                (() => {
                  if (bw(null), null === ow || xw.isLoggedIn()) return Uw((0, lw.g)()), void(nw.current = "rolled");
                  Aw((0, Qw.k)(xw), (ww => {
                    var dw, sw;
                    if ("refused" === ww.outcome || "failed" === ww.outcome) return Uw(xw.getPlayerName()), nw.current = null !== (dw = null === (sw = Tw.current) || void 0 === sw ? void 0 : sw.outcome) && void 0 !== dw ? dw : "Vb", void bw({
                      kind: "error",
                      message: qw(ww)
                    });
                    nw.current = "rolled", Tw.current = {
                      name: ww.name,
                      outcome: "rolled"
                    }, Uw(ww.name)
                  }))
                })()
              },
              children: (0, Ew.jsx)(yw.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Hw || void 0 === Hw ? void 0 : Hw.kind) && (0, Ew.jsx)("div", {
            className: "OnboardingNameNote",
            children: dw("homePage:onboardingNameSuffixed", {
              taken: Hw.taken,
              name: Hw.name
            })
          }), null !== ew && (0, Ew.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ew
          })]
        }),
        submit: () => {
          if (!tw && null !== pw) {
            if (null === ow) {
              if (uw(pw)) return;
              return iw.current = document.activeElement === Ow.current, fw.current = !0, Mw(!0), void bw(null)
            }
            rw(pw)
          }
        },
        busy: tw,
        ready: null !== pw,
        hadFocus: Dw
      }
    }

    function Gw(ww) {
      return ww < 500
    }

    function Fw(ww) {
      return ww < 320
    }

    function Zw() {
      const ww = {
          finished: !1,
          signIn: !1
        },
        dw = {
          press: null
        };
      return Ww.NotificationProvider.showCustomPopup({
        body: xw => (0, Ew.jsx)(Xw, {
          onFinish: dw => {
            ww.finished || ((0, mw.j)(), dw && (0, mw.A)(), ww.finished = !0, ww.signIn = dw, xw())
          },
          doneRef: dw
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ww;
          null === (ww = dw.press) || void 0 === ww || ww.call(dw)
        },
        onClose: () => {
          ww.finished || (0, mw.f)(), ww.signIn && (0, Sw.h)()
        }
      })
    }

    function Xw(ww) {
      let {
        onFinish: dw,
        doneRef: xw
      } = ww;
      const {
        t: Kw
      } = (0, vw.I)(), [Ww, Sw] = (0, sw.useState)(!1), Dw = (0, sw.useRef)(!1), Yw = ew((() => {
        dw(Dw.current)
      })), tw = ww => {
        Dw.current = ww, Sw(ww), Yw.submit()
      };
      (0, sw.useEffect)((() => {
        !Yw.busy && Ww && Sw(!1)
      }), [Yw.busy, Ww]);
      const Mw = Yw.busy ? Ww ? "signIn" : "done" : null,
        nw = ww => ({
          loading: Mw === ww,
          disabled: !Yw.ready || null !== Mw && Mw !== ww
        }),
        Vw = Yw.ready && !Yw.busy ? () => {
          tw(!1)
        } : null,
        Iw = function() {
          const ww = "one_screen_signin" === qw.c.onboarding_popup_v1,
            [dw, xw] = (0, sw.useState)(null),
            Kw = (0, Nw.e)();
          (0, sw.useEffect)((() => {
            ww && (0, uw.f)().then((ww => {
              Kw.current && xw(ww)
            }))
          }), [ww, Kw]);
          const {
            userContext: ow,
            isUserContextUpdating: vw
          } = (0, Pw.b)(), [Ow, Ww] = (0, sw.useState)(!vw);
          (0, sw.useEffect)((() => {
            vw || Ww(!0)
          }), [vw]);
          const Sw = Ow && ow.isLoggedIn(),
            Cw = ww && !0 === dw && Ow && !Sw,
            Hw = ww && !1 !== dw && !Sw && (null === dw || !Ow),
            bw = (0, sw.useRef)(!1);
          return (0, sw.useEffect)((() => {
            Cw && !bw.current && (bw.current = !0, (0, mw.w)())
          }), [Cw]), Cw ? "shown" : Hw ? "held" : null
        }();
      (0, sw.useEffect)((() => (xw.press = Vw, () => {
        xw.press = null
      })));
      const [yw, fw] = (0, sw.useState)(!1), pw = function(ww) {
        const [dw, xw] = (0, sw.useState)(!1);
        return (0, sw.useLayoutEffect)((() => {
          if (ww) return (0, Ow.b)((ww => {
            let {
              height: dw
            } = ww;
            xw(Fw(dw))
          }))
        }), [ww]), ww && dw
      }(Yw.hadFocus), Tw = (0, sw.useRef)(null);
      (0, sw.useLayoutEffect)((() => {
        pw && Tw.current && (Tw.current.scrollTop = 0)
      }), [pw]);
      const Uw = (0, bw.j)(((ww, dw) => Gw(dw))) || pw,
        iw = () => {
          fw(!yw)
        };
      return (0, sw.useEffect)((() => {
        (0, mw.u)()
      }), []), (0, Ew.jsxs)("div", {
        className: ow()("Onboarding", {
          OnboardingShort: pw
        }),
        children: [(0, Ew.jsx)(Hw.d, {
          children: Kw("homePage:onboardingTitle")
        }), (0, Ew.jsxs)("div", {
          className: "OnboardingBody",
          ref: Tw,
          children: [Yw.field, null !== Iw && (0, Ew.jsx)(rw, {
            ...nw("signIn"),
            onPress: () => {
              tw(!0)
            },
            held: "held" === Iw
          }), (0, Ew.jsx)(hw, {
            moreOptions: yw,
            onToggleMoreOptions: iw,
            moreOptionsBelowPresets: !Uw
          })]
        }), (0, Ew.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Uw && (0, Ew.jsx)(Jw, {
            open: yw,
            onToggle: iw
          }), (0, Ew.jsx)(Cw.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...nw("done"),
            onClick: () => {
              tw(!1)
            },
            children: Kw("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39586: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(2826),
      Kw = xw(2100);
    const ow = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ww, dw) {
        ww !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ww;
        for (const [sw, Kw] of dw) this.pending.set(sw, Kw);
        if (null !== this.timer) return;
        const xw = this.lastSentAt + 1100 - Date.now();
        xw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const dw = Array.from(this.pending, (ww => {
          let [dw, xw] = ww;
          return {
            nK: dw,
            VK: xw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const xw = ++this.sends;
        for (const {
            nK: Kw
          }
          of dw) this.latestSend.set(Kw, xw);
        const sw = ww => {
            for (const {
                nK: sw
              }
              of dw) this.latestSend.get(sw) === xw && (ww ? this.unsaved.delete(sw) : this.unsaved.set(sw, xw))
          },
          ow = this.heldWaiters;
        this.heldWaiters = [];
        const vw = Kw.d.updateCosmetics(ww, dw).then((() => (sw(!0), !0)), (ww => (console.error("Failed to update cosmetics", ww), sw(!1), !1))),
          Ow = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Ow, vw]).then((ww => {
          let [dw, xw] = ww;
          return this.sendsInFlight--, dw && xw
        })), this.inFlight.then((ww => {
          for (const dw of ow) dw(ww)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ww) {
        return [...this.unsaved.values()].some((dw => dw > ww))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function vw() {
      const ww = ow.sendCount;
      return {
        whenSaved: async () => {
          const dw = await ow.whenSaved();
          return ow.failedSince(ww) ? "failed" : dw ? "saved" : "unsaved"
        }
      }
    }

    function Ow(ww, dw) {
      for (const [xw, sw] of dw) ww.setPlayerCosmetics(xw, sw);
      if (null === sw.gameBridge.latest("connectedGame").websocketUrl) ow.save(ww, dw);
      else
        for (const [xw, Kw] of dw) sw.gameBridge.send("updateMyCosmetic", {
          nK: xw,
          VK: Kw
        })
    }
  },
  39584: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => nw,
      f: () => Sw,
      h: () => Yw,
      k: () => Dw
    });
    var sw = xw(456),
      Kw = xw(1635),
      ow = xw(1584),
      vw = xw(1481),
      Ow = xw(2572);
    const Ww = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sw(ww) {
      return Ww[ww]
    }

    function Cw(ww) {
      return (0, Ow.b)(ww) ? "outdated" : ww instanceof sw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function Hw(ww, dw, xw) {
      return (0, vw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}${dw}`, xw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", dw, ww), {
        outcome: "failed",
        failure: Cw(ww)
      })))
    }

    function bw(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function mw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function Dw(ww) {
      const dw = await Hw(ww, "/index/name/random", {});
      return bw(dw) ? dw : "err" in dw ? mw(dw.err) : (ww.setPlayerName(dw.name), {
        outcome: "changed",
        name: dw.name
      })
    }
    async function Yw(ww, dw) {
      const xw = await Hw(ww, "/index/name/update", {
        name: dw
      });
      return bw(xw) ? xw : "err" in xw ? mw(xw.err) : xw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(dw), {
        outcome: "changed",
        name: dw
      })
    }

    function tw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const sw = 1 === dw ? 1 : 10 ** (dw - 1),
        ow = String(sw + Math.floor(xw() * (10 ** dw - sw)));
      return `${ww.slice(0,Kw.j-dw)}${ow}`
    }
    const Mw = [1, 2, 3, 4];
    async function nw(ww, dw) {
      const xw = await Yw(ww, dw);
      if ("taken" !== xw.outcome) return xw;
      for (const sw of Mw) {
        const xw = tw(dw, sw),
          Kw = await Yw(ww, xw);
        if ("taken" !== Kw.outcome) return Kw
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);