export const id = 273;
export const ids = [273];
export const modules = {
  42001: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      isMoreOptionsInFooter: () => nV,
      isOnboardingShort: () => xV,
      showOnboardingPopup: () => sV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1669),
      yV = FV(1863),
      IV = FV(2972),
      dV = FV(1979),
      XV = FV(1683),
      MV = FV(1186),
      LV = FV(6732),
      jV = FV(2099),
      RV = FV(169),
      eV = FV(2091),
      gV = FV(3315),
      YV = FV(1475),
      wV = FV(38945),
      oV = FV(4254),
      OV = FV(3024),
      tV = FV(1472),
      qV = FV(1897),
      AV = FV(1444);
    const TV = "OnboardingMorePanel";

    function cV(VV) {
      let {
        open: GV,
        onToggle: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)();
      return (0, AV.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": GV,
        "aria-controls": GV ? TV : void 0,
        onClick: () => {
          GV || (0, LV.m)("more"), FV()
        },
        children: [kV("homePage:onboardingMoreOptions"), (0, AV.jsx)(qV.e, {
          name: GV ? "caret-up" : "caret-down"
        })]
      })
    }
    const pV = Object.entries(jV.b).filter((VV => {
      let [, GV] = VV;
      return "default" === GV.cosmeticPack
    }));

    function aV(VV) {
      return eV.b.default.colourGroups[VV].colours.map(((VV, GV) => {
        let {
          rbg: FV,
          order: kV
        } = VV;
        return {
          rbg: FV,
          order: kV,
          index: GV
        }
      })).sort(((VV, GV) => VV.order - GV.order))
    }
    const BV = aV("eyes"),
      mV = aV("skin");

    function DV(VV, GV) {
      var FV;
      if (void 0 === GV || "default" !== (null === (FV = (0, gV.f)(VV, GV)) || void 0 === FV ? void 0 : FV.cosmeticPack)) return null;
      const kV = (0, gV.e)(GV);
      return kV && [kV[0], Number(kV[1])]
    }

    function CV(VV, GV, FV) {
      return `${VV}_${GV}_${FV}`
    }

    function UV(VV) {
      let {
        label: GV,
        colours: FV,
        picked: kV,
        onPick: iV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)();
      return (0, AV.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, AV.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: GV
        }), (0, AV.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": GV,
          children: FV.map(((VV, GV) => {
            let {
              rbg: FV,
              index: fV
            } = VV;
            return (0, AV.jsx)("button", {
              type: "button",
              className: lV()("OnboardingSwatch", {
                OnboardingSwatchSelected: fV === kV
              }),
              style: {
                backgroundColor: `rgb(${FV.join(",")})`
              },
              role: "radio",
              "aria-checked": fV === kV,
              "aria-label": KV("homePage:onboardingColour", {
                number: GV + 1
              }),
              onClick: () => {
                iV(fV)
              }
            }, fV)
          }))
        })]
      })
    }

    function JV(VV) {
      let {
        moreOptions: GV,
        onToggleMoreOptions: FV,
        moreOptionsBelowPresets: iV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)(), {
        userContext: yV,
        isUserContextUpdating: IV
      } = (0, tV.e)(), [, dV] = (0, kV.useReducer)((VV => VV + 1), 0), XV = (0, kV.useRef)({}), MV = (0, kV.useRef)(null), jV = (0, kV.useRef)({}), eV = (0, OV.d)(), gV = {
        ...yV.getPlayerCosmetics(),
        ...MV.current
      }, qV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        var VV;
        GV && (null === (VV = qV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }))
      }), [GV]);
      const aV = (VV, GV) => {
          (0, wV.e)(VV, Object.entries(GV)), eV.current ? dV() : VV.publishUpdateIfCurrent()
        },
        JV = function(VV) {
          let {
            isDefault: GV = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FV = {
            ...!IV && yV.isLoggedIn() ? jV.current : MV.current,
            ...VV
          };
          if (!IV) return MV.current = null, jV.current = {}, void aV(yV, FV);
          MV.current = FV, GV || (jV.current = {
            ...jV.current,
            ...VV
          }), dV(), YV.userContextManager.getCurrentUserContext().then((VV => {
            if (MV.current !== FV) return;
            MV.current = null;
            const GV = jV.current;
            jV.current = {};
            const kV = VV.isLoggedIn() ? GV : FV;
            0 !== Object.keys(kV).length ? aV(VV, kV) : eV.current && dV()
          })).catch((VV => {
            console.warn("Couldn't put on the onboarding look held for the account", VV), MV.current === FV && (MV.current = null, jV.current = {}, eV.current && dV())
          }))
        },
        EV = (0, kV.useRef)(!1);
      (0, kV.useEffect)((() => {
        EV.current || (EV.current = !0, !IV && yV.isLoggedIn() || JV((0, RV.Rb)(pV)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, kV.useEffect)((() => () => {
        yV.publishUpdateIfCurrent()
      }), [yV]);
      const uV = DV("eyes", gV.eyes),
        rV = DV("skin", gV.skin);
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)("div", {
          className: "OnboardingPresets",
          children: pV.map(((VV, GV) => {
            let [FV, {
              cosmetics: kV
            }] = VV;
            const iV = function(VV, GV) {
              return Object.entries(GV).every((GV => {
                let [FV, kV] = GV;
                return "skin" === FV || ("eyes" === FV ? (null === (iV = DV("eyes", VV.eyes)) || void 0 === iV ? void 0 : iV[0]) === (null === (lV = DV("eyes", kV)) || void 0 === lV ? void 0 : lV[0]) : VV[FV] === kV);
                var iV, lV
              }))
            }(gV, kV);
            return (0, AV.jsx)("button", {
              type: "button",
              className: lV()("OnboardingPreset", {
                OnboardingPresetSelected: iV
              }),
              "aria-label": KV("homePage:onboardingPreset", {
                number: GV + 1
              }),
              "aria-pressed": iV,
              onClick: () => {
                (0, LV.m)(`preset.${FV}`);
                const {
                  eyes: VV,
                  skin: GV
                } = XV.current;
                JV({
                  ...kV,
                  ...void 0 !== VV && {
                    eyes: CV("eyes", DV("eyes", kV.eyes)[0], VV)
                  },
                  ...void 0 !== GV && {
                    skin: CV("skin", "0", GV)
                  }
                })
              },
              children: (0, AV.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${FV}_preview.png)`
                }
              })
            }, FV)
          }))
        }), iV && (0, AV.jsx)(cV, {
          open: GV,
          onToggle: FV
        }), GV && (0, AV.jsxs)("div", {
          ref: qV,
          id: TV,
          className: "OnboardingMore",
          children: [(0, AV.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, AV.jsx)(oV.d, {
              cosmetics: gV
            })
          }), (0, AV.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, AV.jsx)(UV, {
              label: KV("homePage:onboardingEyeColour"),
              colours: BV,
              picked: null === uV || void 0 === uV ? void 0 : uV[1],
              onPick: VV => {
                var GV;
                (0, LV.m)("eyes"), XV.current.eyes = VV, JV({
                  eyes: CV("eyes", null !== (GV = null === uV || void 0 === uV ? void 0 : uV[0]) && void 0 !== GV ? GV : "0", VV)
                })
              }
            }), (0, AV.jsx)(UV, {
              label: KV("homePage:onboardingSkinColour"),
              colours: mV,
              picked: null === rV || void 0 === rV ? void 0 : rV[1],
              onPick: VV => {
                (0, LV.m)("skin"), XV.current.skin = VV, JV({
                  skin: CV("skin", "0", VV)
                })
              }
            })]
          })]
        })]
      })
    }
    var EV = FV(838),
      uV = FV(2954);

    function rV(VV) {
      let {
        disabled: GV,
        loading: FV,
        onPress: kV,
        held: iV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)();
      return (0, AV.jsxs)("div", {
        className: lV()("OnboardingSignIn", {
          OnboardingSignInHeld: iV
        }),
        "aria-hidden": iV || void 0,
        children: [(0, AV.jsx)(qV.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, AV.jsx)("div", {
          className: "OnboardingSignInText",
          children: KV("appPrompts:signInTitleOptional")
        }), (0, AV.jsx)(dV.d, {
          className: "OnboardingSignInButton",
          disabled: GV || iV,
          loading: FV,
          onClick: kV,
          children: KV("appPrompts:signInAction")
        })]
      })
    }
    var ZV = FV(1634),
      WV = FV(21),
      vV = FV(38937),
      SV = FV(1988),
      PV = FV(2351);

    function HV(VV) {
      const {
        t: GV
      } = (0, fV.D)(), {
        userContext: FV,
        isUserContextUpdating: iV
      } = (0, tV.e)(), lV = iV ? null : FV.getPlayerName(), KV = (0, kV.useRef)(null), [yV, IV] = (0, kV.useState)((() => null === lV ? (0, ZV.g)() : null)), [XV, MV] = (0, kV.useState)(null), [jV, RV] = (0, kV.useState)(!1), [eV, gV] = (0, kV.useState)(!1), YV = (0, kV.useRef)("tX"), wV = (0, OV.d)(), oV = (0, kV.useRef)(null !== yV), TV = (0, kV.useRef)(!1), cV = (0, kV.useRef)(null), pV = null !== yV && void 0 !== yV ? yV : lV, aV = (0, kV.useRef)(null), BV = VV => {
        KV.current && (KV.current.value = VV), IV(VV)
      }, mV = (0, kV.useRef)(!1);
      (0, kV.useEffect)((() => {
        var VV, GV;
        !eV && mV.current && (mV.current = !1, null === (VV = KV.current) || void 0 === VV || VV.focus(), null === (GV = KV.current) || void 0 === GV || GV.select())
      }), [eV]);
      const DV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        var VV;
        null !== XV && (null === (VV = DV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }))
      }), [XV]);
      const CV = (VV, GV) => {
        const FV = document.activeElement === KV.current || mV.current;
        gV(!0), MV(null), VV.then((VV => {
          wV.current && (gV(!1), mV.current = FV, GV(VV))
        }))
      };
      (0, kV.useEffect)((() => {
        var VV, GV;
        WV.e.get("isTouchScreen") || (null === (VV = KV.current) || void 0 === VV || VV.focus(), null === (GV = KV.current) || void 0 === GV || GV.select())
      }), []);
      const UV = () => {
          (0, LV.n)(YV.current), VV()
        },
        JV = (VV, GV) => {
          var FV, kV;
          if (cV.current === VV) return YV.current = null !== (FV = null === (kV = aV.current) || void 0 === kV ? void 0 : kV.outcome) && void 0 !== FV ? FV : "tX", void UV();
          cV.current = VV, MV(GV)
        },
        EV = VV => "refused" === VV.outcome ? VV.message : GV((0, vV.e)(VV.failure)),
        uV = VV => !(VV.length >= ZV.o) && (MV({
          kind: "error",
          message: GV("homePage:changeNameMinLengthError", {
            length: ZV.o
          })
        }), !0),
        rV = VV => {
          var kV, iV, fV;
          VV.toLowerCase() !== (null === (kV = null !== (iV = null === (fV = aV.current) || void 0 === fV ? void 0 : fV.name) && void 0 !== iV ? iV : lV) || void 0 === kV ? void 0 : kV.toLowerCase()) ? uV(VV) || CV((0, vV.d)(FV, VV), (FV => {
            "taken" !== FV.outcome ? "refused" !== FV.outcome && "failed" !== FV.outcome ? FV.name !== VV ? (YV.current = "suffixed", aV.current = {
              name: FV.name,
              outcome: YV.current
            }, BV(FV.name), MV({
              kind: "suffixed",
              taken: VV,
              name: FV.name
            })) : UV() : JV(VV, {
              kind: "error",
              message: EV(FV)
            }) : JV(VV, {
              kind: "error",
              message: GV("homePage:onboardingNameAllTaken")
            })
          })) : UV()
        };
      (0, kV.useEffect)((() => {
        if (!eV || null !== lV || !TV.current) return;
        const VV = setTimeout((() => {
          TV.current = !1, gV(!1), JV(pV, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(VV)
        }
      }), [eV, lV]), (0, kV.useEffect)((() => {
        if (null === lV) return;
        const VV = oV.current && "tX" === YV.current && FV.isLoggedIn();
        oV.current = !1, cV.current = null, "noAccount" === (null === XV || void 0 === XV ? void 0 : XV.kind) && MV(null), VV && BV(lV), TV.current && (TV.current = !1, gV(!1), rV(VV ? lV : pV))
      }), [lV]);
      const HV = "error" === (null === XV || void 0 === XV ? void 0 : XV.kind) ? XV.message : "noAccount" === (null === XV || void 0 === XV ? void 0 : XV.kind) ? GV("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, AV.jsxs)("div", {
          className: "OnboardingNameField",
          ref: DV,
          onFocus: VV => {
            VV.target === KV.current && RV(!0)
          },
          children: [(0, AV.jsx)("div", {
            className: "OnboardingSubtitle",
            children: GV("general:name")
          }), null === pV && (0, AV.jsx)(SV.c, {}), null !== pV && (0, AV.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, AV.jsx)(PV.c, {
              className: "OnboardingNameInput",
              ariaLabel: GV("general:name"),
              maxLength: ZV.k,
              defaultValue: pV,
              domRef: KV,
              forcedText: eV ? pV : null,
              onEnter: () => {
                var VV;
                null === (VV = KV.current) || void 0 === VV || VV.blur()
              },
              onValueChange: VV => {
                const FV = (0, ZV.u)(VV);
                FV !== VV && KV.current && (KV.current.value = FV), MV(FV !== VV ? {
                  kind: "error",
                  message: GV("homePage:nameCharacters")
                } : null), FV !== pV && (YV.current = "changed"), IV(FV)
              }
            }), (0, AV.jsx)(dV.d, {
              className: "OnboardingRandomName",
              ariaLabel: GV("homePage:onboardingRandomName"),
              disabled: eV,
              onClick: () => {
                (() => {
                  if (MV(null), null === lV || FV.isLoggedIn()) return BV((0, ZV.g)()), void(YV.current = "rolled");
                  CV((0, vV.j)(FV), (VV => {
                    var GV, kV;
                    if ("refused" === VV.outcome || "failed" === VV.outcome) return BV(FV.getPlayerName()), YV.current = null !== (GV = null === (kV = aV.current) || void 0 === kV ? void 0 : kV.outcome) && void 0 !== GV ? GV : "tX", void MV({
                      kind: "error",
                      message: EV(VV)
                    });
                    YV.current = "rolled", aV.current = {
                      name: VV.name,
                      outcome: "rolled"
                    }, BV(VV.name)
                  }))
                })()
              },
              children: (0, AV.jsx)(qV.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === XV || void 0 === XV ? void 0 : XV.kind) && (0, AV.jsx)("div", {
            className: "OnboardingNameNote",
            children: GV("homePage:onboardingNameSuffixed", {
              taken: XV.taken,
              name: XV.name
            })
          }), null !== HV && (0, AV.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: HV
          })]
        }),
        submit: () => {
          if (!eV && null !== pV) {
            if (null === lV) {
              if (uV(pV)) return;
              return mV.current = document.activeElement === KV.current, TV.current = !0, gV(!0), void MV(null)
            }
            rV(pV)
          }
        },
        busy: eV,
        ready: null !== pV,
        hadFocus: jV
      }
    }

    function nV(VV) {
      return VV < 500
    }

    function xV(VV) {
      return VV < 320
    }

    function sV() {
      const VV = {
          finished: !1,
          signIn: !1
        },
        GV = {
          press: null
        };
      return yV.NotificationProvider.showCustomPopup({
        body: FV => (0, AV.jsx)(NV, {
          onFinish: GV => {
            VV.finished || ((0, LV.i)(), GV && (0, LV.y)(), VV.finished = !0, VV.signIn = GV, FV())
          },
          doneRef: GV
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var VV;
          null === (VV = GV.press) || void 0 === VV || VV.call(GV)
        },
        onClose: () => {
          VV.finished || (0, LV.f)(), VV.signIn && (0, IV.d)()
        }
      })
    }

    function NV(VV) {
      let {
        onFinish: GV,
        doneRef: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), jV = (0, kV.useRef)(!1), RV = HV((() => {
        GV(jV.current)
      })), eV = VV => {
        jV.current = VV, IV(VV), RV.submit()
      };
      (0, kV.useEffect)((() => {
        !RV.busy && yV && IV(!1)
      }), [RV.busy, yV]);
      const gV = RV.busy ? yV ? "signIn" : "done" : null,
        YV = VV => ({
          loading: gV === VV,
          disabled: !RV.ready || null !== gV && gV !== VV
        }),
        wV = RV.ready && !RV.busy ? () => {
          eV(!1)
        } : null,
        oV = function() {
          const VV = "one_screen_signin" === EV.e.onboarding_popup_v1,
            [GV, FV] = (0, kV.useState)(null),
            iV = (0, OV.d)();
          (0, kV.useEffect)((() => {
            VV && (0, uV.h)().then((VV => {
              iV.current && FV(VV)
            }))
          }), [VV, iV]);
          const {
            userContext: lV,
            isUserContextUpdating: fV
          } = (0, tV.e)(), [KV, yV] = (0, kV.useState)(!fV);
          (0, kV.useEffect)((() => {
            fV || yV(!0)
          }), [fV]);
          const IV = KV && lV.isLoggedIn(),
            dV = VV && !0 === GV && KV && !IV,
            XV = VV && !1 !== GV && !IV && (null === GV || !KV),
            MV = (0, kV.useRef)(!1);
          return (0, kV.useEffect)((() => {
            dV && !MV.current && (MV.current = !0, (0, LV.u)())
          }), [dV]), dV ? "shown" : XV ? "held" : null
        }();
      (0, kV.useEffect)((() => (FV.press = wV, () => {
        FV.press = null
      })));
      const [qV, TV] = (0, kV.useState)(!1), pV = function(VV) {
        const [GV, FV] = (0, kV.useState)(!1);
        return (0, kV.useLayoutEffect)((() => {
          if (VV) return (0, KV.c)((VV => {
            let {
              height: GV
            } = VV;
            FV(xV(GV))
          }))
        }), [VV]), VV && GV
      }(RV.hadFocus), aV = (0, kV.useRef)(null);
      (0, kV.useLayoutEffect)((() => {
        pV && aV.current && (aV.current.scrollTop = 0)
      }), [pV]);
      const BV = (0, MV.g)(((VV, GV) => nV(GV))) || pV,
        mV = () => {
          TV(!qV)
        };
      return (0, kV.useEffect)((() => {
        (0, LV.q)()
      }), []), (0, AV.jsxs)("div", {
        className: lV()("Onboarding", {
          OnboardingShort: pV
        }),
        children: [(0, AV.jsx)(XV.d, {
          children: iV("homePage:onboardingTitle")
        }), (0, AV.jsxs)("div", {
          className: "OnboardingBody",
          ref: aV,
          children: [RV.field, null !== oV && (0, AV.jsx)(rV, {
            ...YV("signIn"),
            onPress: () => {
              eV(!0)
            },
            held: "held" === oV
          }), (0, AV.jsx)(JV, {
            moreOptions: qV,
            onToggleMoreOptions: mV,
            moreOptionsBelowPresets: !BV
          })]
        }), (0, AV.jsxs)("div", {
          className: "OnboardingFooter",
          children: [BV && (0, AV.jsx)(cV, {
            open: qV,
            onToggle: mV
          }), (0, AV.jsx)(dV.h, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...YV("done"),
            onClick: () => {
              eV(!1)
            },
            children: iV("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38945: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV
    });
    var kV = FV(2645),
      iV = FV(2019);
    const lV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(VV, GV) {
        VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
        for (const [kV, iV] of GV) this.pending.set(kV, iV);
        if (null !== this.timer) return;
        const FV = this.lastSentAt + 1100 - Date.now();
        FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const GV = Array.from(this.pending, (VV => {
          let [GV, FV] = VV;
          return {
            Ii: GV,
            di: FV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FV = ++this.sends;
        for (const {
            Ii: iV
          }
          of GV) this.latestSend.set(iV, FV);
        const kV = VV => {
            for (const {
                Ii: kV
              }
              of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
          },
          lV = this.heldWaiters;
        this.heldWaiters = [];
        const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
          KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
          let [GV, FV] = VV;
          return this.sendsInFlight--, GV && FV
        })), this.inFlight.then((VV => {
          for (const GV of lV) GV(VV)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(VV) {
        return [...this.unsaved.values()].some((GV => GV > VV))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((VV => {
          this.heldWaiters.push(VV)
        }))
      }
    };

    function fV() {
      const VV = lV.sendCount;
      return {
        whenSaved: async () => {
          const GV = await lV.whenSaved();
          return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
        }
      }
    }

    function KV(VV, GV) {
      for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
      if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
      else
        for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
          Ii: FV,
          di: iV
        })
    }
  },
  38937: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV,
      e: () => IV,
      g: () => RV,
      j: () => jV
    });
    var kV = FV(453),
      iV = FV(1634),
      lV = FV(1572),
      fV = FV(1475),
      KV = FV(2421);
    const yV = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function IV(VV) {
      return yV[VV]
    }

    function dV(VV) {
      return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
    }

    function XV(VV, GV, FV) {
      return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
        retries: 3
      }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
        outcome: "failed",
        failure: dV(VV)
      })))
    }

    function MV(VV) {
      return "outcome" in VV && "failed" === VV.outcome
    }

    function LV(VV) {
      return console.error("Error when trying to get with new name from DB", VV), {
        outcome: "refused",
        message: VV
      }
    }
    async function jV(VV) {
      const GV = await XV(VV, "/index/name/random", {});
      return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
        outcome: "changed",
        name: GV.name
      })
    }
    async function RV(VV, GV) {
      const FV = await XV(VV, "/index/name/update", {
        name: GV
      });
      return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
        outcome: "taken"
      } : (VV.setPlayerName(GV), {
        outcome: "changed",
        name: GV
      })
    }

    function eV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kV = 1 === GV ? 1 : 10 ** (GV - 1),
        lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
      return `${VV.slice(0,iV.k-GV)}${lV}`
    }
    const gV = [1, 2, 3, 4];
    async function YV(VV, GV) {
      const FV = await RV(VV, GV);
      if ("taken" !== FV.outcome) return FV;
      for (const kV of gV) {
        const FV = eV(GV, kV),
          iV = await RV(VV, FV);
        if ("taken" !== iV.outcome) return iV
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);