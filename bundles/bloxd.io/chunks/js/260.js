export const id = 260;
export const ids = [260];
export const modules = {
  41603: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      isMoreOptionsInFooter: () => VE,
      isOnboardingShort: () => YE,
      showOnboardingPopup: () => kE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1626),
      DE = XE(1850),
      qE = XE(2920),
      CE = XE(1991),
      IE = XE(1640),
      cE = XE(1184),
      LE = XE(6747),
      ME = XE(2093),
      eE = XE(460),
      AE = XE(2091),
      PE = XE(3285),
      oE = XE(1448),
      JE = XE(38375),
      TE = XE(4206),
      yE = XE(2978),
      bE = XE(1441),
      HE = XE(1897),
      hE = XE(1412);
    const jE = "OnboardingMorePanel";

    function zE(EE) {
      let {
        open: mE,
        onToggle: XE
      } = EE;
      const {
        t: uE
      } = (0, lE.F)();
      return (0, hE.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": mE,
        "aria-controls": mE ? jE : void 0,
        onClick: () => {
          mE || (0, LE.j)("more"), XE()
        },
        children: [uE("homePage:onboardingMoreOptions"), (0, hE.jsx)(HE.d, {
          name: mE ? "caret-up" : "caret-down"
        })]
      })
    }
    const QE = Object.entries(ME.d).filter((EE => {
      let [, mE] = EE;
      return "default" === mE.cosmeticPack
    }));

    function SE(EE) {
      return AE.d.default.colourGroups[EE].colours.map(((EE, mE) => {
        let {
          rbg: XE,
          order: uE
        } = EE;
        return {
          rbg: XE,
          order: uE,
          index: mE
        }
      })).sort(((EE, mE) => EE.order - mE.order))
    }
    const iE = SE("eyes"),
      sE = SE("skin");

    function RE(EE, mE) {
      var XE;
      if (void 0 === mE || "default" !== (null === (XE = (0, PE.i)(EE, mE)) || void 0 === XE ? void 0 : XE.cosmeticPack)) return null;
      const uE = (0, PE.h)(mE);
      return uE && [uE[0], Number(uE[1])]
    }

    function BE(EE, mE, XE) {
      return `${EE}_${mE}_${XE}`
    }

    function fE(EE) {
      let {
        label: mE,
        colours: XE,
        picked: uE,
        onPick: OE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)();
      return (0, hE.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, hE.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: mE
        }), (0, hE.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": mE,
          children: XE.map(((EE, mE) => {
            let {
              rbg: XE,
              index: lE
            } = EE;
            return (0, hE.jsx)("button", {
              type: "button",
              className: pE()("OnboardingSwatch", {
                OnboardingSwatchSelected: lE === uE
              }),
              style: {
                backgroundColor: `rgb(${XE.join(",")})`
              },
              role: "radio",
              "aria-checked": lE === uE,
              "aria-label": UE("homePage:onboardingColour", {
                number: mE + 1
              }),
              onClick: () => {
                OE(lE)
              }
            }, lE)
          }))
        })]
      })
    }

    function KE(EE) {
      let {
        moreOptions: mE,
        onToggleMoreOptions: XE,
        moreOptionsBelowPresets: OE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)(), {
        userContext: DE,
        isUserContextUpdating: qE
      } = (0, bE.d)(), [, CE] = (0, uE.useReducer)((EE => EE + 1), 0), IE = (0, uE.useRef)({}), cE = (0, uE.useRef)(null), ME = (0, uE.useRef)({}), AE = (0, yE.c)(), PE = {
        ...DE.getPlayerCosmetics(),
        ...cE.current
      }, HE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => {
        var EE;
        mE && (null === (EE = HE.current) || void 0 === EE || EE.scrollIntoView({
          block: "nearest"
        }))
      }), [mE]);
      const SE = (EE, mE) => {
          (0, JE.d)(EE, Object.entries(mE)), AE.current ? CE() : EE.publishUpdateIfCurrent()
        },
        KE = function(EE) {
          let {
            isDefault: mE = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const XE = {
            ...!qE && DE.isLoggedIn() ? ME.current : cE.current,
            ...EE
          };
          if (!qE) return cE.current = null, ME.current = {}, void SE(DE, XE);
          cE.current = XE, mE || (ME.current = {
            ...ME.current,
            ...EE
          }), CE(), oE.userContextManager.getCurrentUserContext().then((EE => {
            if (cE.current !== XE) return;
            cE.current = null;
            const mE = ME.current;
            ME.current = {};
            const uE = EE.isLoggedIn() ? mE : XE;
            0 !== Object.keys(uE).length ? SE(EE, uE) : AE.current && CE()
          })).catch((EE => {
            console.warn("Couldn't put on the onboarding look held for the account", EE), cE.current === XE && (cE.current = null, ME.current = {}, AE.current && CE())
          }))
        },
        gE = (0, uE.useRef)(!1);
      (0, uE.useEffect)((() => {
        gE.current || (gE.current = !0, !qE && DE.isLoggedIn() || KE((0, eE.Lb)(QE)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, uE.useEffect)((() => () => {
        DE.publishUpdateIfCurrent()
      }), [DE]);
      const WE = RE("eyes", PE.eyes),
        xE = RE("skin", PE.skin);
      return (0, hE.jsxs)(hE.Fragment, {
        children: [(0, hE.jsx)("div", {
          className: "OnboardingPresets",
          children: QE.map(((EE, mE) => {
            let [XE, {
              cosmetics: uE
            }] = EE;
            const OE = function(EE, mE) {
              return Object.entries(mE).every((mE => {
                let [XE, uE] = mE;
                return "skin" === XE || ("eyes" === XE ? (null === (OE = RE("eyes", EE.eyes)) || void 0 === OE ? void 0 : OE[0]) === (null === (pE = RE("eyes", uE)) || void 0 === pE ? void 0 : pE[0]) : EE[XE] === uE);
                var OE, pE
              }))
            }(PE, uE);
            return (0, hE.jsx)("button", {
              type: "button",
              className: pE()("OnboardingPreset", {
                OnboardingPresetSelected: OE
              }),
              "aria-label": UE("homePage:onboardingPreset", {
                number: mE + 1
              }),
              "aria-pressed": OE,
              onClick: () => {
                (0, LE.j)(`preset.${XE}`);
                const {
                  eyes: EE,
                  skin: mE
                } = IE.current;
                KE({
                  ...uE,
                  ...void 0 !== EE && {
                    eyes: BE("eyes", RE("eyes", uE.eyes)[0], EE)
                  },
                  ...void 0 !== mE && {
                    skin: BE("skin", "0", mE)
                  }
                })
              },
              children: (0, hE.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${XE}_preview.png)`
                }
              })
            }, XE)
          }))
        }), OE && (0, hE.jsx)(zE, {
          open: mE,
          onToggle: XE
        }), mE && (0, hE.jsxs)("div", {
          ref: HE,
          id: jE,
          className: "OnboardingMore",
          children: [(0, hE.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, hE.jsx)(TE.e, {
              cosmetics: PE
            })
          }), (0, hE.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, hE.jsx)(fE, {
              label: UE("homePage:onboardingEyeColour"),
              colours: iE,
              picked: null === WE || void 0 === WE ? void 0 : WE[1],
              onPick: EE => {
                var mE;
                (0, LE.j)("eyes"), IE.current.eyes = EE, KE({
                  eyes: BE("eyes", null !== (mE = null === WE || void 0 === WE ? void 0 : WE[0]) && void 0 !== mE ? mE : "0", EE)
                })
              }
            }), (0, hE.jsx)(fE, {
              label: UE("homePage:onboardingSkinColour"),
              colours: sE,
              picked: null === xE || void 0 === xE ? void 0 : xE[1],
              onPick: EE => {
                (0, LE.j)("skin"), IE.current.skin = EE, KE({
                  skin: BE("skin", "0", EE)
                })
              }
            })]
          })]
        })]
      })
    }
    var gE = XE(831),
      WE = XE(2900);

    function xE(EE) {
      let {
        disabled: mE,
        loading: XE,
        onPress: uE,
        held: OE
      } = EE;
      const {
        t: UE
      } = (0, lE.F)();
      return (0, hE.jsxs)("div", {
        className: pE()("OnboardingSignIn", {
          OnboardingSignInHeld: OE
        }),
        "aria-hidden": OE || void 0,
        children: [(0, hE.jsx)(HE.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, hE.jsx)("div", {
          className: "OnboardingSignInText",
          children: UE("appPrompts:signInTitleOptional")
        }), (0, hE.jsx)(CE.f, {
          className: "OnboardingSignInButton",
          disabled: mE || OE,
          loading: XE,
          onClick: uE,
          children: UE("appPrompts:signInAction")
        })]
      })
    }
    var NE = XE(1595),
      FE = XE(25),
      wE = XE(38366),
      GE = XE(2001),
      vE = XE(2306);

    function nE(EE) {
      const {
        t: mE
      } = (0, lE.F)(), {
        userContext: XE,
        isUserContextUpdating: OE
      } = (0, bE.d)(), pE = OE ? null : XE.getPlayerName(), UE = (0, uE.useRef)(null), [DE, qE] = (0, uE.useState)((() => null === pE ? (0, NE.f)() : null)), [IE, cE] = (0, uE.useState)(null), [ME, eE] = (0, uE.useState)(!1), [AE, PE] = (0, uE.useState)(!1), oE = (0, uE.useRef)("II"), JE = (0, yE.c)(), TE = (0, uE.useRef)(null !== DE), jE = (0, uE.useRef)(!1), zE = (0, uE.useRef)(null), QE = null !== DE && void 0 !== DE ? DE : pE, SE = (0, uE.useRef)(null), iE = EE => {
        UE.current && (UE.current.value = EE), qE(EE)
      }, sE = (0, uE.useRef)(!1);
      (0, uE.useEffect)((() => {
        var EE, mE;
        !AE && sE.current && (sE.current = !1, null === (EE = UE.current) || void 0 === EE || EE.focus(), null === (mE = UE.current) || void 0 === mE || mE.select())
      }), [AE]);
      const RE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => {
        var EE;
        null !== IE && (null === (EE = RE.current) || void 0 === EE || EE.scrollIntoView({
          block: "nearest"
        }))
      }), [IE]);
      const BE = (EE, mE) => {
        const XE = document.activeElement === UE.current || sE.current;
        PE(!0), cE(null), EE.then((EE => {
          JE.current && (PE(!1), sE.current = XE, mE(EE))
        }))
      };
      (0, uE.useEffect)((() => {
        var EE, mE;
        FE.e.get("isTouchScreen") || (null === (EE = UE.current) || void 0 === EE || EE.focus(), null === (mE = UE.current) || void 0 === mE || mE.select())
      }), []);
      const fE = () => {
          (0, LE.k)(oE.current), EE()
        },
        KE = (EE, mE) => {
          var XE, uE;
          if (zE.current === EE) return oE.current = null !== (XE = null === (uE = SE.current) || void 0 === uE ? void 0 : uE.outcome) && void 0 !== XE ? XE : "II", void fE();
          zE.current = EE, cE(mE)
        },
        gE = EE => "refused" === EE.outcome ? EE.message : mE((0, wE.c)(EE.failure)),
        WE = EE => !(EE.length >= NE.k) && (cE({
          kind: "error",
          message: mE("homePage:changeNameMinLengthError", {
            length: NE.k
          })
        }), !0),
        xE = EE => {
          var uE, OE, lE;
          EE.toLowerCase() !== (null === (uE = null !== (OE = null === (lE = SE.current) || void 0 === lE ? void 0 : lE.name) && void 0 !== OE ? OE : pE) || void 0 === uE ? void 0 : uE.toLowerCase()) ? WE(EE) || BE((0, wE.b)(XE, EE), (XE => {
            "taken" !== XE.outcome ? "refused" !== XE.outcome && "failed" !== XE.outcome ? XE.name !== EE ? (oE.current = "suffixed", SE.current = {
              name: XE.name,
              outcome: oE.current
            }, iE(XE.name), cE({
              kind: "suffixed",
              taken: EE,
              name: XE.name
            })) : fE() : KE(EE, {
              kind: "error",
              message: gE(XE)
            }) : KE(EE, {
              kind: "error",
              message: mE("homePage:onboardingNameAllTaken")
            })
          })) : fE()
        };
      (0, uE.useEffect)((() => {
        if (!AE || null !== pE || !jE.current) return;
        const EE = setTimeout((() => {
          jE.current = !1, PE(!1), KE(QE, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(EE)
        }
      }), [AE, pE]), (0, uE.useEffect)((() => {
        if (null === pE) return;
        const EE = TE.current && "II" === oE.current && XE.isLoggedIn();
        TE.current = !1, zE.current = null, "noAccount" === (null === IE || void 0 === IE ? void 0 : IE.kind) && cE(null), EE && iE(pE), jE.current && (jE.current = !1, PE(!1), xE(EE ? pE : QE))
      }), [pE]);
      const nE = "error" === (null === IE || void 0 === IE ? void 0 : IE.kind) ? IE.message : "noAccount" === (null === IE || void 0 === IE ? void 0 : IE.kind) ? mE("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, hE.jsxs)("div", {
          className: "OnboardingNameField",
          ref: RE,
          onFocus: EE => {
            EE.target === UE.current && eE(!0)
          },
          children: [(0, hE.jsx)("div", {
            className: "OnboardingSubtitle",
            children: mE("general:name")
          }), null === QE && (0, hE.jsx)(GE.b, {}), null !== QE && (0, hE.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, hE.jsx)(vE.e, {
              className: "OnboardingNameInput",
              ariaLabel: mE("general:name"),
              maxLength: NE.j,
              defaultValue: QE,
              domRef: UE,
              forcedText: AE ? QE : null,
              onEnter: () => {
                var EE;
                null === (EE = UE.current) || void 0 === EE || EE.blur()
              },
              onValueChange: EE => {
                const XE = (0, NE.p)(EE);
                XE !== EE && UE.current && (UE.current.value = XE), cE(XE !== EE ? {
                  kind: "error",
                  message: mE("homePage:nameCharacters")
                } : null), XE !== QE && (oE.current = "changed"), qE(XE)
              }
            }), (0, hE.jsx)(CE.f, {
              className: "OnboardingRandomName",
              ariaLabel: mE("homePage:onboardingRandomName"),
              disabled: AE,
              onClick: () => {
                (() => {
                  if (cE(null), null === pE || XE.isLoggedIn()) return iE((0, NE.f)()), void(oE.current = "rolled");
                  BE((0, wE.h)(XE), (EE => {
                    var mE, uE;
                    if ("refused" === EE.outcome || "failed" === EE.outcome) return iE(XE.getPlayerName()), oE.current = null !== (mE = null === (uE = SE.current) || void 0 === uE ? void 0 : uE.outcome) && void 0 !== mE ? mE : "II", void cE({
                      kind: "error",
                      message: gE(EE)
                    });
                    oE.current = "rolled", SE.current = {
                      name: EE.name,
                      outcome: "rolled"
                    }, iE(EE.name)
                  }))
                })()
              },
              children: (0, hE.jsx)(HE.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === IE || void 0 === IE ? void 0 : IE.kind) && (0, hE.jsx)("div", {
            className: "OnboardingNameNote",
            children: mE("homePage:onboardingNameSuffixed", {
              taken: IE.taken,
              name: IE.name
            })
          }), null !== nE && (0, hE.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: nE
          })]
        }),
        submit: () => {
          if (!AE && null !== QE) {
            if (null === pE) {
              if (WE(QE)) return;
              return sE.current = document.activeElement === UE.current, jE.current = !0, PE(!0), void cE(null)
            }
            xE(QE)
          }
        },
        busy: AE,
        ready: null !== QE,
        hadFocus: ME
      }
    }

    function VE(EE) {
      return EE < 500
    }

    function YE(EE) {
      return EE < 320
    }

    function kE() {
      const EE = {
          finished: !1,
          signIn: !1
        },
        mE = {
          press: null
        };
      return DE.NotificationProvider.showCustomPopup({
        body: XE => (0, hE.jsx)(rE, {
          onFinish: mE => {
            EE.finished || ((0, LE.f)(), mE && (0, LE.q)(), EE.finished = !0, EE.signIn = mE, XE())
          },
          doneRef: mE
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var EE;
          null === (EE = mE.press) || void 0 === EE || EE.call(mE)
        },
        onClose: () => {
          EE.finished || (0, LE.e)(), EE.signIn && (0, qE.e)()
        }
      })
    }

    function rE(EE) {
      let {
        onFinish: mE,
        doneRef: XE
      } = EE;
      const {
        t: OE
      } = (0, lE.F)(), [DE, qE] = (0, uE.useState)(!1), ME = (0, uE.useRef)(!1), eE = nE((() => {
        mE(ME.current)
      })), AE = EE => {
        ME.current = EE, qE(EE), eE.submit()
      };
      (0, uE.useEffect)((() => {
        !eE.busy && DE && qE(!1)
      }), [eE.busy, DE]);
      const PE = eE.busy ? DE ? "signIn" : "done" : null,
        oE = EE => ({
          loading: PE === EE,
          disabled: !eE.ready || null !== PE && PE !== EE
        }),
        JE = eE.ready && !eE.busy ? () => {
          AE(!1)
        } : null,
        TE = function() {
          const EE = "one_screen_signin" === gE.b.onboarding_popup_v1,
            [mE, XE] = (0, uE.useState)(null),
            OE = (0, yE.c)();
          (0, uE.useEffect)((() => {
            EE && (0, WE.h)().then((EE => {
              OE.current && XE(EE)
            }))
          }), [EE, OE]);
          const {
            userContext: pE,
            isUserContextUpdating: lE
          } = (0, bE.d)(), [UE, DE] = (0, uE.useState)(!lE);
          (0, uE.useEffect)((() => {
            lE || DE(!0)
          }), [lE]);
          const qE = UE && pE.isLoggedIn(),
            CE = EE && !0 === mE && UE && !qE,
            IE = EE && !1 !== mE && !qE && (null === mE || !UE),
            cE = (0, uE.useRef)(!1);
          return (0, uE.useEffect)((() => {
            CE && !cE.current && (cE.current = !0, (0, LE.p)())
          }), [CE]), CE ? "shown" : IE ? "held" : null
        }();
      (0, uE.useEffect)((() => (XE.press = JE, () => {
        XE.press = null
      })));
      const [HE, jE] = (0, uE.useState)(!1), QE = function(EE) {
        const [mE, XE] = (0, uE.useState)(!1);
        return (0, uE.useLayoutEffect)((() => {
          if (EE) return (0, UE.e)((EE => {
            let {
              height: mE
            } = EE;
            XE(YE(mE))
          }))
        }), [EE]), EE && mE
      }(eE.hadFocus), SE = (0, uE.useRef)(null);
      (0, uE.useLayoutEffect)((() => {
        QE && SE.current && (SE.current.scrollTop = 0)
      }), [QE]);
      const iE = (0, cE.q)(((EE, mE) => VE(mE))) || QE,
        sE = () => {
          jE(!HE)
        };
      return (0, uE.useEffect)((() => {
        (0, LE.o)()
      }), []), (0, hE.jsxs)("div", {
        className: pE()("Onboarding", {
          OnboardingShort: QE
        }),
        children: [(0, hE.jsx)(IE.b, {
          children: OE("homePage:onboardingTitle")
        }), (0, hE.jsxs)("div", {
          className: "OnboardingBody",
          ref: SE,
          children: [eE.field, null !== TE && (0, hE.jsx)(xE, {
            ...oE("signIn"),
            onPress: () => {
              AE(!0)
            },
            held: "held" === TE
          }), (0, hE.jsx)(KE, {
            moreOptions: HE,
            onToggleMoreOptions: sE,
            moreOptionsBelowPresets: !iE
          })]
        }), (0, hE.jsxs)("div", {
          className: "OnboardingFooter",
          children: [iE && (0, hE.jsx)(zE, {
            open: HE,
            onToggle: sE
          }), (0, hE.jsx)(CE.o, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...oE("done"),
            onClick: () => {
              AE(!1)
            },
            children: OE("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38375: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      g: () => lE
    });
    var uE = XE(2630),
      OE = XE(2032);
    const pE = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(EE, mE) {
        EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
        for (const [uE, OE] of mE) this.pending.set(uE, OE);
        if (null !== this.timer) return;
        const XE = this.lastSentAt + 1100 - Date.now();
        XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(EE) {
        const mE = Array.from(this.pending, (EE => {
          let [mE, XE] = EE;
          return {
            Vm: mE,
            Ym: XE
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const XE = ++this.sends;
        for (const {
            Vm: OE
          }
          of mE) this.latestSend.set(OE, XE);
        const uE = EE => {
            for (const {
                Vm: uE
              }
              of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
          },
          pE = this.heldWaiters;
        this.heldWaiters = [];
        const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
          UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
          let [mE, XE] = EE;
          return this.sendsInFlight--, mE && XE
        })), this.inFlight.then((EE => {
          for (const mE of pE) mE(EE)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(EE) {
        return [...this.unsaved.values()].some((mE => mE > EE))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((EE => {
          this.heldWaiters.push(EE)
        }))
      }
    };

    function lE() {
      const EE = pE.sendCount;
      return {
        whenSaved: async () => {
          const mE = await pE.whenSaved();
          return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
        }
      }
    }

    function UE(EE, mE) {
      for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
      if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
      else
        for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
          Vm: XE,
          Ym: OE
        })
    }
  },
  38366: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => oE,
      c: () => qE,
      e: () => eE,
      h: () => ME
    });
    var uE = XE(739),
      OE = XE(1595),
      pE = XE(1547),
      lE = XE(1448),
      UE = XE(2387);
    const DE = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function qE(EE) {
      return DE[EE]
    }

    function CE(EE) {
      return (0, UE.b)(EE) ? "outdated" : EE instanceof uE.d ? 429 === EE.httpCode ? "busy" : "server" : "offline"
    }

    function IE(EE, mE, XE) {
      return (0, lE.postJsonWithMetricsCookiesAndJsonResponse)(`${pE.clientSideServerUrls.indexUrl}${mE}`, XE, {
        retries: 3
      }, EE.getMetricsCookies()).catch((EE => (console.error("Bad response from the server when trying to change name:", mE, EE), {
        outcome: "failed",
        failure: CE(EE)
      })))
    }

    function cE(EE) {
      return "outcome" in EE && "failed" === EE.outcome
    }

    function LE(EE) {
      return console.error("Error when trying to get with new name from DB", EE), {
        outcome: "refused",
        message: EE
      }
    }
    async function ME(EE) {
      const mE = await IE(EE, "/index/name/random", {});
      return cE(mE) ? mE : "err" in mE ? LE(mE.err) : (EE.setPlayerName(mE.name), {
        outcome: "changed",
        name: mE.name
      })
    }
    async function eE(EE, mE) {
      const XE = await IE(EE, "/index/name/update", {
        name: mE
      });
      return cE(XE) ? XE : "err" in XE ? LE(XE.err) : XE.nameExists ? {
        outcome: "taken"
      } : (EE.setPlayerName(mE), {
        outcome: "changed",
        name: mE
      })
    }

    function AE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const uE = 1 === mE ? 1 : 10 ** (mE - 1),
        pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
      return `${EE.slice(0,OE.j-mE)}${pE}`
    }
    const PE = [1, 2, 3, 4];
    async function oE(EE, mE) {
      const XE = await eE(EE, mE);
      if ("taken" !== XE.outcome) return XE;
      for (const uE of PE) {
        const XE = AE(mE, uE),
          OE = await eE(EE, XE);
        if ("taken" !== OE.outcome) return OE
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);