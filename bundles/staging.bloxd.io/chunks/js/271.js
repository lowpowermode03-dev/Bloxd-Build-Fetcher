export const id = 271;
export const ids = [271];
export const modules = {
  41990: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      isMoreOptionsInFooter: () => RI,
      isOnboardingShort: () => qI,
      showOnboardingPopup: () => tI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1547),
      fI = eI(1736),
      GI = eI(2882),
      uI = eI(1853),
      yI = eI(1559),
      TI = eI(1114),
      HI = eI(6554),
      vI = eI(1977),
      cI = eI(441),
      JI = eI(1968),
      BI = eI(3200),
      hI = eI(1374),
      pI = eI(38864),
      zI = eI(4081),
      dI = eI(2940),
      CI = eI(1367),
      wI = eI(1771),
      mI = eI(1336);
    const UI = "OnboardingMorePanel";

    function sI(II) {
      let {
        open: LI,
        onToggle: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)();
      return (0, mI.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": LI,
        "aria-controls": LI ? UI : void 0,
        onClick: () => {
          LI || (0, HI.i)("more"), eI()
        },
        children: [AI("homePage:onboardingMoreOptions"), (0, mI.jsx)(wI.d, {
          name: LI ? "caret-up" : "caret-down"
        })]
      })
    }
    const WI = Object.entries(vI.c).filter((II => {
      let [, LI] = II;
      return "default" === LI.cosmeticPack
    }));

    function FI(II) {
      return JI.e.default.colourGroups[II].colours.map(((II, LI) => {
        let {
          rbg: eI,
          order: AI
        } = II;
        return {
          rbg: eI,
          order: AI,
          index: LI
        }
      })).sort(((II, LI) => II.order - LI.order))
    }
    const lI = FI("eyes"),
      nI = FI("skin");

    function DI(II, LI) {
      var eI;
      if (void 0 === LI || "default" !== (null === (eI = (0, BI.j)(II, LI)) || void 0 === eI ? void 0 : eI.cosmeticPack)) return null;
      const AI = (0, BI.f)(LI);
      return AI && [AI[0], Number(AI[1])]
    }

    function OI(II, LI, eI) {
      return `${II}_${LI}_${eI}`
    }

    function MI(II) {
      let {
        label: LI,
        colours: eI,
        picked: AI,
        onPick: XI
      } = II;
      const {
        t: SI
      } = (0, KI.C)();
      return (0, mI.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, mI.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: LI
        }), (0, mI.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": LI,
          children: eI.map(((II, LI) => {
            let {
              rbg: eI,
              index: KI
            } = II;
            return (0, mI.jsx)("button", {
              type: "button",
              className: aI()("OnboardingSwatch", {
                OnboardingSwatchSelected: KI === AI
              }),
              style: {
                backgroundColor: `rgb(${eI.join(",")})`
              },
              role: "radio",
              "aria-checked": KI === AI,
              "aria-label": SI("homePage:onboardingColour", {
                number: LI + 1
              }),
              onClick: () => {
                XI(KI)
              }
            }, KI)
          }))
        })]
      })
    }

    function NI(II) {
      let {
        moreOptions: LI,
        onToggleMoreOptions: eI,
        moreOptionsBelowPresets: XI
      } = II;
      const {
        t: SI
      } = (0, KI.C)(), {
        userContext: fI,
        isUserContextUpdating: GI
      } = (0, CI.d)(), [, uI] = (0, AI.useReducer)((II => II + 1), 0), yI = (0, AI.useRef)({}), TI = (0, AI.useRef)(null), vI = (0, AI.useRef)({}), JI = (0, dI.c)(), BI = {
        ...fI.getPlayerCosmetics(),
        ...TI.current
      }, wI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        var II;
        LI && (null === (II = wI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [LI]);
      const FI = (II, LI) => {
          (0, pI.e)(II, Object.entries(LI)), JI.current ? uI() : II.publishUpdateIfCurrent()
        },
        NI = function(II) {
          let {
            isDefault: LI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eI = {
            ...!GI && fI.isLoggedIn() ? vI.current : TI.current,
            ...II
          };
          if (!GI) return TI.current = null, vI.current = {}, void FI(fI, eI);
          TI.current = eI, LI || (vI.current = {
            ...vI.current,
            ...II
          }), uI(), hI.userContextManager.getCurrentUserContext().then((II => {
            if (TI.current !== eI) return;
            TI.current = null;
            const LI = vI.current;
            vI.current = {};
            const AI = II.isLoggedIn() ? LI : eI;
            0 !== Object.keys(AI).length ? FI(II, AI) : JI.current && uI()
          })).catch((II => {
            console.warn("Couldn't put on the onboarding look held for the account", II), TI.current === eI && (TI.current = null, vI.current = {}, JI.current && uI())
          }))
        },
        ZI = (0, AI.useRef)(!1);
      (0, AI.useEffect)((() => {
        ZI.current || (ZI.current = !0, !GI && fI.isLoggedIn() || NI((0, cI.$b)(WI)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, AI.useEffect)((() => () => {
        fI.publishUpdateIfCurrent()
      }), [fI]);
      const jI = DI("eyes", BI.eyes),
        QI = DI("skin", BI.skin);
      return (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsx)("div", {
          className: "OnboardingPresets",
          children: WI.map(((II, LI) => {
            let [eI, {
              cosmetics: AI
            }] = II;
            const XI = function(II, LI) {
              return Object.entries(LI).every((LI => {
                let [eI, AI] = LI;
                return "skin" === eI || ("eyes" === eI ? (null === (XI = DI("eyes", II.eyes)) || void 0 === XI ? void 0 : XI[0]) === (null === (aI = DI("eyes", AI)) || void 0 === aI ? void 0 : aI[0]) : II[eI] === AI);
                var XI, aI
              }))
            }(BI, AI);
            return (0, mI.jsx)("button", {
              type: "button",
              className: aI()("OnboardingPreset", {
                OnboardingPresetSelected: XI
              }),
              "aria-label": SI("homePage:onboardingPreset", {
                number: LI + 1
              }),
              "aria-pressed": XI,
              onClick: () => {
                (0, HI.i)(`preset.${eI}`);
                const {
                  eyes: II,
                  skin: LI
                } = yI.current;
                NI({
                  ...AI,
                  ...void 0 !== II && {
                    eyes: OI("eyes", DI("eyes", AI.eyes)[0], II)
                  },
                  ...void 0 !== LI && {
                    skin: OI("skin", "0", LI)
                  }
                })
              },
              children: (0, mI.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${eI}_preview.png)`
                }
              })
            }, eI)
          }))
        }), XI && (0, mI.jsx)(sI, {
          open: LI,
          onToggle: eI
        }), LI && (0, mI.jsxs)("div", {
          ref: wI,
          id: UI,
          className: "OnboardingMore",
          children: [(0, mI.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, mI.jsx)(zI.c, {
              cosmetics: BI
            })
          }), (0, mI.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, mI.jsx)(MI, {
              label: SI("homePage:onboardingEyeColour"),
              colours: lI,
              picked: null === jI || void 0 === jI ? void 0 : jI[1],
              onPick: II => {
                var LI;
                (0, HI.i)("eyes"), yI.current.eyes = II, NI({
                  eyes: OI("eyes", null !== (LI = null === jI || void 0 === jI ? void 0 : jI[0]) && void 0 !== LI ? LI : "0", II)
                })
              }
            }), (0, mI.jsx)(MI, {
              label: SI("homePage:onboardingSkinColour"),
              colours: nI,
              picked: null === QI || void 0 === QI ? void 0 : QI[1],
              onPick: II => {
                (0, HI.i)("skin"), yI.current.skin = II, NI({
                  skin: OI("skin", "0", II)
                })
              }
            })]
          })]
        })]
      })
    }
    var ZI = eI(791),
      jI = eI(2850);

    function QI(II) {
      let {
        disabled: LI,
        loading: eI,
        onPress: AI,
        held: XI
      } = II;
      const {
        t: SI
      } = (0, KI.C)();
      return (0, mI.jsxs)("div", {
        className: aI()("OnboardingSignIn", {
          OnboardingSignInHeld: XI
        }),
        "aria-hidden": XI || void 0,
        children: [(0, mI.jsx)(wI.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, mI.jsx)("div", {
          className: "OnboardingSignInText",
          children: SI("appPrompts:signInTitleOptional")
        }), (0, mI.jsx)(uI.f, {
          className: "OnboardingSignInButton",
          disabled: LI || XI,
          loading: eI,
          onClick: AI,
          children: SI("appPrompts:signInAction")
        })]
      })
    }
    var iI = eI(1518),
      VI = eI(26),
      EI = eI(38855),
      xI = eI(1864),
      YI = eI(2203);

    function rI(II) {
      const {
        t: LI
      } = (0, KI.C)(), {
        userContext: eI,
        isUserContextUpdating: XI
      } = (0, CI.d)(), aI = XI ? null : eI.getPlayerName(), SI = (0, AI.useRef)(null), [fI, GI] = (0, AI.useState)((() => null === aI ? (0, iI.f)() : null)), [yI, TI] = (0, AI.useState)(null), [vI, cI] = (0, AI.useState)(!1), [JI, BI] = (0, AI.useState)(!1), hI = (0, AI.useRef)("my"), pI = (0, dI.c)(), zI = (0, AI.useRef)(null !== fI), UI = (0, AI.useRef)(!1), sI = (0, AI.useRef)(null), WI = null !== fI && void 0 !== fI ? fI : aI, FI = (0, AI.useRef)(null), lI = II => {
        SI.current && (SI.current.value = II), GI(II)
      }, nI = (0, AI.useRef)(!1);
      (0, AI.useEffect)((() => {
        var II, LI;
        !JI && nI.current && (nI.current = !1, null === (II = SI.current) || void 0 === II || II.focus(), null === (LI = SI.current) || void 0 === LI || LI.select())
      }), [JI]);
      const DI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        var II;
        null !== yI && (null === (II = DI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [yI]);
      const OI = (II, LI) => {
        const eI = document.activeElement === SI.current || nI.current;
        BI(!0), TI(null), II.then((II => {
          pI.current && (BI(!1), nI.current = eI, LI(II))
        }))
      };
      (0, AI.useEffect)((() => {
        var II, LI;
        VI.e.get("isTouchScreen") || (null === (II = SI.current) || void 0 === II || II.focus(), null === (LI = SI.current) || void 0 === LI || LI.select())
      }), []);
      const MI = () => {
          (0, HI.l)(hI.current), II()
        },
        NI = (II, LI) => {
          var eI, AI;
          if (sI.current === II) return hI.current = null !== (eI = null === (AI = FI.current) || void 0 === AI ? void 0 : AI.outcome) && void 0 !== eI ? eI : "my", void MI();
          sI.current = II, TI(LI)
        },
        ZI = II => "refused" === II.outcome ? II.message : LI((0, EI.f)(II.failure)),
        jI = II => !(II.length >= iI.j) && (TI({
          kind: "error",
          message: LI("homePage:changeNameMinLengthError", {
            length: iI.j
          })
        }), !0),
        QI = II => {
          var AI, XI, KI;
          II.toLowerCase() !== (null === (AI = null !== (XI = null === (KI = FI.current) || void 0 === KI ? void 0 : KI.name) && void 0 !== XI ? XI : aI) || void 0 === AI ? void 0 : AI.toLowerCase()) ? jI(II) || OI((0, EI.c)(eI, II), (eI => {
            "taken" !== eI.outcome ? "refused" !== eI.outcome && "failed" !== eI.outcome ? eI.name !== II ? (hI.current = "suffixed", FI.current = {
              name: eI.name,
              outcome: hI.current
            }, lI(eI.name), TI({
              kind: "suffixed",
              taken: II,
              name: eI.name
            })) : MI() : NI(II, {
              kind: "error",
              message: ZI(eI)
            }) : NI(II, {
              kind: "error",
              message: LI("homePage:onboardingNameAllTaken")
            })
          })) : MI()
        };
      (0, AI.useEffect)((() => {
        if (!JI || null !== aI || !UI.current) return;
        const II = setTimeout((() => {
          UI.current = !1, BI(!1), NI(WI, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(II)
        }
      }), [JI, aI]), (0, AI.useEffect)((() => {
        if (null === aI) return;
        const II = zI.current && "my" === hI.current && eI.isLoggedIn();
        zI.current = !1, sI.current = null, "noAccount" === (null === yI || void 0 === yI ? void 0 : yI.kind) && TI(null), II && lI(aI), UI.current && (UI.current = !1, BI(!1), QI(II ? aI : WI))
      }), [aI]);
      const rI = "error" === (null === yI || void 0 === yI ? void 0 : yI.kind) ? yI.message : "noAccount" === (null === yI || void 0 === yI ? void 0 : yI.kind) ? LI("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, mI.jsxs)("div", {
          className: "OnboardingNameField",
          ref: DI,
          onFocus: II => {
            II.target === SI.current && cI(!0)
          },
          children: [(0, mI.jsx)("div", {
            className: "OnboardingSubtitle",
            children: LI("general:name")
          }), null === WI && (0, mI.jsx)(xI.e, {}), null !== WI && (0, mI.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, mI.jsx)(YI.c, {
              className: "OnboardingNameInput",
              ariaLabel: LI("general:name"),
              maxLength: iI.g,
              defaultValue: WI,
              domRef: SI,
              forcedText: JI ? WI : null,
              onEnter: () => {
                var II;
                null === (II = SI.current) || void 0 === II || II.blur()
              },
              onValueChange: II => {
                const eI = (0, iI.r)(II);
                eI !== II && SI.current && (SI.current.value = eI), TI(eI !== II ? {
                  kind: "error",
                  message: LI("homePage:nameCharacters")
                } : null), eI !== WI && (hI.current = "changed"), GI(eI)
              }
            }), (0, mI.jsx)(uI.f, {
              className: "OnboardingRandomName",
              ariaLabel: LI("homePage:onboardingRandomName"),
              disabled: JI,
              onClick: () => {
                (() => {
                  if (TI(null), null === aI || eI.isLoggedIn()) return lI((0, iI.f)()), void(hI.current = "rolled");
                  OI((0, EI.k)(eI), (II => {
                    var LI, AI;
                    if ("refused" === II.outcome || "failed" === II.outcome) return lI(eI.getPlayerName()), hI.current = null !== (LI = null === (AI = FI.current) || void 0 === AI ? void 0 : AI.outcome) && void 0 !== LI ? LI : "my", void TI({
                      kind: "error",
                      message: ZI(II)
                    });
                    hI.current = "rolled", FI.current = {
                      name: II.name,
                      outcome: "rolled"
                    }, lI(II.name)
                  }))
                })()
              },
              children: (0, mI.jsx)(wI.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === yI || void 0 === yI ? void 0 : yI.kind) && (0, mI.jsx)("div", {
            className: "OnboardingNameNote",
            children: LI("homePage:onboardingNameSuffixed", {
              taken: yI.taken,
              name: yI.name
            })
          }), null !== rI && (0, mI.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: rI
          })]
        }),
        submit: () => {
          if (!JI && null !== WI) {
            if (null === aI) {
              if (jI(WI)) return;
              return nI.current = document.activeElement === SI.current, UI.current = !0, BI(!0), void TI(null)
            }
            QI(WI)
          }
        },
        busy: JI,
        ready: null !== WI,
        hadFocus: vI
      }
    }

    function RI(II) {
      return II < 500
    }

    function qI(II) {
      return II < 320
    }

    function tI() {
      const II = {
          finished: !1,
          signIn: !1
        },
        LI = {
          press: null
        };
      return fI.NotificationProvider.showCustomPopup({
        body: eI => (0, mI.jsx)(gI, {
          onFinish: LI => {
            II.finished || ((0, HI.g)(), LI && (0, HI.t)(), II.finished = !0, II.signIn = LI, eI())
          },
          doneRef: LI
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var II;
          null === (II = LI.press) || void 0 === II || II.call(LI)
        },
        onClose: () => {
          II.finished || (0, HI.f)(), II.signIn && (0, GI.g)()
        }
      })
    }

    function gI(II) {
      let {
        onFinish: LI,
        doneRef: eI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), [fI, GI] = (0, AI.useState)(!1), vI = (0, AI.useRef)(!1), cI = rI((() => {
        LI(vI.current)
      })), JI = II => {
        vI.current = II, GI(II), cI.submit()
      };
      (0, AI.useEffect)((() => {
        !cI.busy && fI && GI(!1)
      }), [cI.busy, fI]);
      const BI = cI.busy ? fI ? "signIn" : "done" : null,
        hI = II => ({
          loading: BI === II,
          disabled: !cI.ready || null !== BI && BI !== II
        }),
        pI = cI.ready && !cI.busy ? () => {
          JI(!1)
        } : null,
        zI = function() {
          const II = "one_screen_signin" === ZI.b.onboarding_popup_v1,
            [LI, eI] = (0, AI.useState)(null),
            XI = (0, dI.c)();
          (0, AI.useEffect)((() => {
            II && (0, jI.g)().then((II => {
              XI.current && eI(II)
            }))
          }), [II, XI]);
          const {
            userContext: aI,
            isUserContextUpdating: KI
          } = (0, CI.d)(), [SI, fI] = (0, AI.useState)(!KI);
          (0, AI.useEffect)((() => {
            KI || fI(!0)
          }), [KI]);
          const GI = SI && aI.isLoggedIn(),
            uI = II && !0 === LI && SI && !GI,
            yI = II && !1 !== LI && !GI && (null === LI || !SI),
            TI = (0, AI.useRef)(!1);
          return (0, AI.useEffect)((() => {
            uI && !TI.current && (TI.current = !0, (0, HI.q)())
          }), [uI]), uI ? "shown" : yI ? "held" : null
        }();
      (0, AI.useEffect)((() => (eI.press = pI, () => {
        eI.press = null
      })));
      const [wI, UI] = (0, AI.useState)(!1), WI = function(II) {
        const [LI, eI] = (0, AI.useState)(!1);
        return (0, AI.useLayoutEffect)((() => {
          if (II) return (0, SI.b)((II => {
            let {
              height: LI
            } = II;
            eI(qI(LI))
          }))
        }), [II]), II && LI
      }(cI.hadFocus), FI = (0, AI.useRef)(null);
      (0, AI.useLayoutEffect)((() => {
        WI && FI.current && (FI.current.scrollTop = 0)
      }), [WI]);
      const lI = (0, TI.m)(((II, LI) => RI(LI))) || WI,
        nI = () => {
          UI(!wI)
        };
      return (0, AI.useEffect)((() => {
        (0, HI.n)()
      }), []), (0, mI.jsxs)("div", {
        className: aI()("Onboarding", {
          OnboardingShort: WI
        }),
        children: [(0, mI.jsx)(yI.c, {
          children: XI("homePage:onboardingTitle")
        }), (0, mI.jsxs)("div", {
          className: "OnboardingBody",
          ref: FI,
          children: [cI.field, null !== zI && (0, mI.jsx)(QI, {
            ...hI("signIn"),
            onPress: () => {
              JI(!0)
            },
            held: "held" === zI
          }), (0, mI.jsx)(NI, {
            moreOptions: wI,
            onToggleMoreOptions: nI,
            moreOptionsBelowPresets: !lI
          })]
        }), (0, mI.jsxs)("div", {
          className: "OnboardingFooter",
          children: [lI && (0, mI.jsx)(sI, {
            open: wI,
            onToggle: nI
          }), (0, mI.jsx)(uI.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...hI("done"),
            onClick: () => {
              JI(!1)
            },
            children: XI("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38864: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI
    });
    var AI = eI(2532),
      XI = eI(1905);
    const aI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(II, LI) {
        II !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = II;
        for (const [AI, XI] of LI) this.pending.set(AI, XI);
        if (null !== this.timer) return;
        const eI = this.lastSentAt + 1100 - Date.now();
        eI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const LI = Array.from(this.pending, (II => {
          let [LI, eI] = II;
          return {
            rI: LI,
            RI: eI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eI = ++this.sends;
        for (const {
            rI: XI
          }
          of LI) this.latestSend.set(XI, eI);
        const AI = II => {
            for (const {
                rI: AI
              }
              of LI) this.latestSend.get(AI) === eI && (II ? this.unsaved.delete(AI) : this.unsaved.set(AI, eI))
          },
          aI = this.heldWaiters;
        this.heldWaiters = [];
        const KI = XI.b.updateCosmetics(II, LI).then((() => (AI(!0), !0)), (II => (console.error("Failed to update cosmetics", II), AI(!1), !1))),
          SI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([SI, KI]).then((II => {
          let [LI, eI] = II;
          return this.sendsInFlight--, LI && eI
        })), this.inFlight.then((II => {
          for (const LI of aI) LI(II)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(II) {
        return [...this.unsaved.values()].some((LI => LI > II))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function KI() {
      const II = aI.sendCount;
      return {
        whenSaved: async () => {
          const LI = await aI.whenSaved();
          return aI.failedSince(II) ? "failed" : LI ? "saved" : "unsaved"
        }
      }
    }

    function SI(II, LI) {
      for (const [eI, AI] of LI) II.setPlayerCosmetics(eI, AI);
      if (null === AI.gameBridge.latest("connectedGame").websocketUrl) aI.save(II, LI);
      else
        for (const [eI, XI] of LI) AI.gameBridge.send("updateMyCosmetic", {
          rI: eI,
          RI: XI
        })
    }
  },
  38855: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI,
      f: () => GI,
      h: () => cI,
      k: () => vI
    });
    var AI = eI(707),
      XI = eI(1518),
      aI = eI(1451),
      KI = eI(1374),
      SI = eI(2290);
    const fI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GI(II) {
      return fI[II]
    }

    function uI(II) {
      return (0, SI.d)(II) ? "outdated" : II instanceof AI.d ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function yI(II, LI, eI) {
      return (0, KI.postJsonWithMetricsCookiesAndJsonResponse)(`${aI.clientSideServerUrls.indexUrl}${LI}`, eI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", LI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function TI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function HI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function vI(II) {
      const LI = await yI(II, "/index/name/random", {});
      return TI(LI) ? LI : "err" in LI ? HI(LI.err) : (II.setPlayerName(LI.name), {
        outcome: "changed",
        name: LI.name
      })
    }
    async function cI(II, LI) {
      const eI = await yI(II, "/index/name/update", {
        name: LI
      });
      return TI(eI) ? eI : "err" in eI ? HI(eI.err) : eI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(LI), {
        outcome: "changed",
        name: LI
      })
    }

    function JI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const AI = 1 === LI ? 1 : 10 ** (LI - 1),
        aI = String(AI + Math.floor(eI() * (10 ** LI - AI)));
      return `${II.slice(0,XI.g-LI)}${aI}`
    }
    const BI = [1, 2, 3, 4];
    async function hI(II, LI) {
      const eI = await cI(II, LI);
      if ("taken" !== eI.outcome) return eI;
      for (const AI of BI) {
        const eI = JI(LI, AI),
          XI = await cI(II, eI);
        if ("taken" !== XI.outcome) return XI
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);