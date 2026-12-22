export const id = 271;
export const ids = [271];
export const modules = {
  42107: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      isMoreOptionsInFooter: () => lF,
      isOnboardingShort: () => OF,
      showOnboardingPopup: () => jF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1572),
      uF = yF(1789),
      HF = yF(2939),
      NF = yF(1936),
      rF = yF(1583),
      AF = yF(1078),
      CF = yF(6675),
      JF = yF(2063),
      GF = yF(439),
      eF = yF(2055),
      bF = yF(3302),
      vF = yF(1379),
      QF = yF(38949),
      MF = yF(4166),
      wF = yF(2992),
      aF = yF(1374),
      RF = yF(1824),
      qF = yF(1343);
    const gF = "OnboardingMorePanel";

    function fF(FF) {
      let {
        open: LF,
        onToggle: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)();
      return (0, qF.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": LF,
        "aria-controls": LF ? gF : void 0,
        onClick: () => {
          LF || (0, CF.i)("more"), yF()
        },
        children: [EF("homePage:onboardingMoreOptions"), (0, qF.jsx)(RF.b, {
          name: LF ? "caret-up" : "caret-down"
        })]
      })
    }
    const tF = Object.entries(JF.b).filter((FF => {
      let [, LF] = FF;
      return "default" === LF.cosmeticPack
    }));

    function XF(FF) {
      return eF.b.default.colourGroups[FF].colours.map(((FF, LF) => {
        let {
          rbg: yF,
          order: EF
        } = FF;
        return {
          rbg: yF,
          order: EF,
          index: LF
        }
      })).sort(((FF, LF) => FF.order - LF.order))
    }
    const kF = XF("eyes"),
      PF = XF("skin");

    function nF(FF, LF) {
      var yF;
      if (void 0 === LF || "default" !== (null === (yF = (0, bF.g)(FF, LF)) || void 0 === yF ? void 0 : yF.cosmeticPack)) return null;
      const EF = (0, bF.f)(LF);
      return EF && [EF[0], Number(EF[1])]
    }

    function IF(FF, LF, yF) {
      return `${FF}_${LF}_${yF}`
    }

    function DF(FF) {
      let {
        label: LF,
        colours: yF,
        picked: EF,
        onPick: VF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)();
      return (0, qF.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, qF.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: LF
        }), (0, qF.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": LF,
          children: yF.map(((FF, LF) => {
            let {
              rbg: yF,
              index: ZF
            } = FF;
            return (0, qF.jsx)("button", {
              type: "button",
              className: UF()("OnboardingSwatch", {
                OnboardingSwatchSelected: ZF === EF
              }),
              style: {
                backgroundColor: `rgb(${yF.join(",")})`
              },
              role: "radio",
              "aria-checked": ZF === EF,
              "aria-label": pF("homePage:onboardingColour", {
                number: LF + 1
              }),
              onClick: () => {
                VF(ZF)
              }
            }, ZF)
          }))
        })]
      })
    }

    function WF(FF) {
      let {
        moreOptions: LF,
        onToggleMoreOptions: yF,
        moreOptionsBelowPresets: VF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)(), {
        userContext: uF,
        isUserContextUpdating: HF
      } = (0, aF.e)(), [, NF] = (0, EF.useReducer)((FF => FF + 1), 0), rF = (0, EF.useRef)({}), AF = (0, EF.useRef)(null), JF = (0, EF.useRef)({}), eF = (0, wF.c)(), bF = {
        ...uF.getPlayerCosmetics(),
        ...AF.current
      }, RF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        var FF;
        LF && (null === (FF = RF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [LF]);
      const XF = (FF, LF) => {
          (0, QF.b)(FF, Object.entries(LF)), eF.current ? NF() : FF.publishUpdateIfCurrent()
        },
        WF = function(FF) {
          let {
            isDefault: LF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const yF = {
            ...!HF && uF.isLoggedIn() ? JF.current : AF.current,
            ...FF
          };
          if (!HF) return AF.current = null, JF.current = {}, void XF(uF, yF);
          AF.current = yF, LF || (JF.current = {
            ...JF.current,
            ...FF
          }), NF(), vF.userContextManager.getCurrentUserContext().then((FF => {
            if (AF.current !== yF) return;
            AF.current = null;
            const LF = JF.current;
            JF.current = {};
            const EF = FF.isLoggedIn() ? LF : yF;
            0 !== Object.keys(EF).length ? XF(FF, EF) : eF.current && NF()
          })).catch((FF => {
            console.warn("Couldn't put on the onboarding look held for the account", FF), AF.current === yF && (AF.current = null, JF.current = {}, eF.current && NF())
          }))
        },
        KF = (0, EF.useRef)(!1);
      (0, EF.useEffect)((() => {
        KF.current || (KF.current = !0, !HF && uF.isLoggedIn() || WF((0, GF.Tb)(tF)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, EF.useEffect)((() => () => {
        uF.publishUpdateIfCurrent()
      }), [uF]);
      const cF = nF("eyes", bF.eyes),
        mF = nF("skin", bF.skin);
      return (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)("div", {
          className: "OnboardingPresets",
          children: tF.map(((FF, LF) => {
            let [yF, {
              cosmetics: EF
            }] = FF;
            const VF = function(FF, LF) {
              return Object.entries(LF).every((LF => {
                let [yF, EF] = LF;
                return "skin" === yF || ("eyes" === yF ? (null === (VF = nF("eyes", FF.eyes)) || void 0 === VF ? void 0 : VF[0]) === (null === (UF = nF("eyes", EF)) || void 0 === UF ? void 0 : UF[0]) : FF[yF] === EF);
                var VF, UF
              }))
            }(bF, EF);
            return (0, qF.jsx)("button", {
              type: "button",
              className: UF()("OnboardingPreset", {
                OnboardingPresetSelected: VF
              }),
              "aria-label": pF("homePage:onboardingPreset", {
                number: LF + 1
              }),
              "aria-pressed": VF,
              onClick: () => {
                (0, CF.i)(`preset.${yF}`);
                const {
                  eyes: FF,
                  skin: LF
                } = rF.current;
                WF({
                  ...EF,
                  ...void 0 !== FF && {
                    eyes: IF("eyes", nF("eyes", EF.eyes)[0], FF)
                  },
                  ...void 0 !== LF && {
                    skin: IF("skin", "0", LF)
                  }
                })
              },
              children: (0, qF.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${yF}_preview.png)`
                }
              })
            }, yF)
          }))
        }), VF && (0, qF.jsx)(fF, {
          open: LF,
          onToggle: yF
        }), LF && (0, qF.jsxs)("div", {
          ref: RF,
          id: gF,
          className: "OnboardingMore",
          children: [(0, qF.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, qF.jsx)(MF.b, {
              cosmetics: bF
            })
          }), (0, qF.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, qF.jsx)(DF, {
              label: pF("homePage:onboardingEyeColour"),
              colours: kF,
              picked: null === cF || void 0 === cF ? void 0 : cF[1],
              onPick: FF => {
                var LF;
                (0, CF.i)("eyes"), rF.current.eyes = FF, WF({
                  eyes: IF("eyes", null !== (LF = null === cF || void 0 === cF ? void 0 : cF[0]) && void 0 !== LF ? LF : "0", FF)
                })
              }
            }), (0, qF.jsx)(DF, {
              label: pF("homePage:onboardingSkinColour"),
              colours: PF,
              picked: null === mF || void 0 === mF ? void 0 : mF[1],
              onPick: FF => {
                (0, CF.i)("skin"), rF.current.skin = FF, WF({
                  skin: IF("skin", "0", FF)
                })
              }
            })]
          })]
        })]
      })
    }
    var KF = yF(761),
      cF = yF(2924);

    function mF(FF) {
      let {
        disabled: LF,
        loading: yF,
        onPress: EF,
        held: VF
      } = FF;
      const {
        t: pF
      } = (0, ZF.H)();
      return (0, qF.jsxs)("div", {
        className: UF()("OnboardingSignIn", {
          OnboardingSignInHeld: VF
        }),
        "aria-hidden": VF || void 0,
        children: [(0, qF.jsx)(RF.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, qF.jsx)("div", {
          className: "OnboardingSignInText",
          children: pF("appPrompts:signInTitleOptional")
        }), (0, qF.jsx)(NF.d, {
          className: "OnboardingSignInButton",
          disabled: LF || VF,
          loading: yF,
          onClick: EF,
          children: pF("appPrompts:signInAction")
        })]
      })
    }
    var hF = yF(1533),
      zF = yF(15),
      BF = yF(38940),
      oF = yF(1945),
      sF = yF(2289);

    function SF(FF) {
      const {
        t: LF
      } = (0, ZF.H)(), {
        userContext: yF,
        isUserContextUpdating: VF
      } = (0, aF.e)(), UF = VF ? null : yF.getPlayerName(), pF = (0, EF.useRef)(null), [uF, HF] = (0, EF.useState)((() => null === UF ? (0, hF.i)() : null)), [rF, AF] = (0, EF.useState)(null), [JF, GF] = (0, EF.useState)(!1), [eF, bF] = (0, EF.useState)(!1), vF = (0, EF.useRef)("Ar"), QF = (0, wF.c)(), MF = (0, EF.useRef)(null !== uF), gF = (0, EF.useRef)(!1), fF = (0, EF.useRef)(null), tF = null !== uF && void 0 !== uF ? uF : UF, XF = (0, EF.useRef)(null), kF = FF => {
        pF.current && (pF.current.value = FF), HF(FF)
      }, PF = (0, EF.useRef)(!1);
      (0, EF.useEffect)((() => {
        var FF, LF;
        !eF && PF.current && (PF.current = !1, null === (FF = pF.current) || void 0 === FF || FF.focus(), null === (LF = pF.current) || void 0 === LF || LF.select())
      }), [eF]);
      const nF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        var FF;
        null !== rF && (null === (FF = nF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [rF]);
      const IF = (FF, LF) => {
        const yF = document.activeElement === pF.current || PF.current;
        bF(!0), AF(null), FF.then((FF => {
          QF.current && (bF(!1), PF.current = yF, LF(FF))
        }))
      };
      (0, EF.useEffect)((() => {
        var FF, LF;
        zF.b.get("isTouchScreen") || (null === (FF = pF.current) || void 0 === FF || FF.focus(), null === (LF = pF.current) || void 0 === LF || LF.select())
      }), []);
      const DF = () => {
          (0, CF.m)(vF.current), FF()
        },
        WF = (FF, LF) => {
          var yF, EF;
          if (fF.current === FF) return vF.current = null !== (yF = null === (EF = XF.current) || void 0 === EF ? void 0 : EF.outcome) && void 0 !== yF ? yF : "Ar", void DF();
          fF.current = FF, AF(LF)
        },
        KF = FF => "refused" === FF.outcome ? FF.message : LF((0, BF.f)(FF.failure)),
        cF = FF => !(FF.length >= hF.n) && (AF({
          kind: "error",
          message: LF("homePage:changeNameMinLengthError", {
            length: hF.n
          })
        }), !0),
        mF = FF => {
          var EF, VF, ZF;
          FF.toLowerCase() !== (null === (EF = null !== (VF = null === (ZF = XF.current) || void 0 === ZF ? void 0 : ZF.name) && void 0 !== VF ? VF : UF) || void 0 === EF ? void 0 : EF.toLowerCase()) ? cF(FF) || IF((0, BF.c)(yF, FF), (yF => {
            "taken" !== yF.outcome ? "refused" !== yF.outcome && "failed" !== yF.outcome ? yF.name !== FF ? (vF.current = "suffixed", XF.current = {
              name: yF.name,
              outcome: vF.current
            }, kF(yF.name), AF({
              kind: "suffixed",
              taken: FF,
              name: yF.name
            })) : DF() : WF(FF, {
              kind: "error",
              message: KF(yF)
            }) : WF(FF, {
              kind: "error",
              message: LF("homePage:onboardingNameAllTaken")
            })
          })) : DF()
        };
      (0, EF.useEffect)((() => {
        if (!eF || null !== UF || !gF.current) return;
        const FF = setTimeout((() => {
          gF.current = !1, bF(!1), WF(tF, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(FF)
        }
      }), [eF, UF]), (0, EF.useEffect)((() => {
        if (null === UF) return;
        const FF = MF.current && "Ar" === vF.current && yF.isLoggedIn();
        MF.current = !1, fF.current = null, "noAccount" === (null === rF || void 0 === rF ? void 0 : rF.kind) && AF(null), FF && kF(UF), gF.current && (gF.current = !1, bF(!1), mF(FF ? UF : tF))
      }), [UF]);
      const SF = "error" === (null === rF || void 0 === rF ? void 0 : rF.kind) ? rF.message : "noAccount" === (null === rF || void 0 === rF ? void 0 : rF.kind) ? LF("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, qF.jsxs)("div", {
          className: "OnboardingNameField",
          ref: nF,
          onFocus: FF => {
            FF.target === pF.current && GF(!0)
          },
          children: [(0, qF.jsx)("div", {
            className: "OnboardingSubtitle",
            children: LF("general:name")
          }), null === tF && (0, qF.jsx)(oF.c, {}), null !== tF && (0, qF.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, qF.jsx)(sF.e, {
              className: "OnboardingNameInput",
              ariaLabel: LF("general:name"),
              maxLength: hF.j,
              defaultValue: tF,
              domRef: pF,
              forcedText: eF ? tF : null,
              onEnter: () => {
                var FF;
                null === (FF = pF.current) || void 0 === FF || FF.blur()
              },
              onValueChange: FF => {
                const yF = (0, hF.v)(FF);
                yF !== FF && pF.current && (pF.current.value = yF), AF(yF !== FF ? {
                  kind: "error",
                  message: LF("homePage:nameCharacters")
                } : null), yF !== tF && (vF.current = "changed"), HF(yF)
              }
            }), (0, qF.jsx)(NF.d, {
              className: "OnboardingRandomName",
              ariaLabel: LF("homePage:onboardingRandomName"),
              disabled: eF,
              onClick: () => {
                (() => {
                  if (AF(null), null === UF || yF.isLoggedIn()) return kF((0, hF.i)()), void(vF.current = "rolled");
                  IF((0, BF.k)(yF), (FF => {
                    var LF, EF;
                    if ("refused" === FF.outcome || "failed" === FF.outcome) return kF(yF.getPlayerName()), vF.current = null !== (LF = null === (EF = XF.current) || void 0 === EF ? void 0 : EF.outcome) && void 0 !== LF ? LF : "Ar", void AF({
                      kind: "error",
                      message: KF(FF)
                    });
                    vF.current = "rolled", XF.current = {
                      name: FF.name,
                      outcome: "rolled"
                    }, kF(FF.name)
                  }))
                })()
              },
              children: (0, qF.jsx)(RF.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === rF || void 0 === rF ? void 0 : rF.kind) && (0, qF.jsx)("div", {
            className: "OnboardingNameNote",
            children: LF("homePage:onboardingNameSuffixed", {
              taken: rF.taken,
              name: rF.name
            })
          }), null !== SF && (0, qF.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: SF
          })]
        }),
        submit: () => {
          if (!eF && null !== tF) {
            if (null === UF) {
              if (cF(tF)) return;
              return PF.current = document.activeElement === pF.current, gF.current = !0, bF(!0), void AF(null)
            }
            mF(tF)
          }
        },
        busy: eF,
        ready: null !== tF,
        hadFocus: JF
      }
    }

    function lF(FF) {
      return FF < 500
    }

    function OF(FF) {
      return FF < 320
    }

    function jF() {
      const FF = {
          finished: !1,
          signIn: !1
        },
        LF = {
          press: null
        };
      return uF.NotificationProvider.showCustomPopup({
        body: yF => (0, qF.jsx)(YF, {
          onFinish: LF => {
            FF.finished || ((0, CF.h)(), LF && (0, CF.s)(), FF.finished = !0, FF.signIn = LF, yF())
          },
          doneRef: LF
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var FF;
          null === (FF = LF.press) || void 0 === FF || FF.call(LF)
        },
        onClose: () => {
          FF.finished || (0, CF.g)(), FF.signIn && (0, HF.c)()
        }
      })
    }

    function YF(FF) {
      let {
        onFinish: LF,
        doneRef: yF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), [uF, HF] = (0, EF.useState)(!1), JF = (0, EF.useRef)(!1), GF = SF((() => {
        LF(JF.current)
      })), eF = FF => {
        JF.current = FF, HF(FF), GF.submit()
      };
      (0, EF.useEffect)((() => {
        !GF.busy && uF && HF(!1)
      }), [GF.busy, uF]);
      const bF = GF.busy ? uF ? "signIn" : "done" : null,
        vF = FF => ({
          loading: bF === FF,
          disabled: !GF.ready || null !== bF && bF !== FF
        }),
        QF = GF.ready && !GF.busy ? () => {
          eF(!1)
        } : null,
        MF = function() {
          const FF = "one_screen_signin" === KF.e.onboarding_popup_v1,
            [LF, yF] = (0, EF.useState)(null),
            VF = (0, wF.c)();
          (0, EF.useEffect)((() => {
            FF && (0, cF.f)().then((FF => {
              VF.current && yF(FF)
            }))
          }), [FF, VF]);
          const {
            userContext: UF,
            isUserContextUpdating: ZF
          } = (0, aF.e)(), [pF, uF] = (0, EF.useState)(!ZF);
          (0, EF.useEffect)((() => {
            ZF || uF(!0)
          }), [ZF]);
          const HF = pF && UF.isLoggedIn(),
            NF = FF && !0 === LF && pF && !HF,
            rF = FF && !1 !== LF && !HF && (null === LF || !pF),
            AF = (0, EF.useRef)(!1);
          return (0, EF.useEffect)((() => {
            NF && !AF.current && (AF.current = !0, (0, CF.o)())
          }), [NF]), NF ? "shown" : rF ? "held" : null
        }();
      (0, EF.useEffect)((() => (yF.press = QF, () => {
        yF.press = null
      })));
      const [RF, gF] = (0, EF.useState)(!1), tF = function(FF) {
        const [LF, yF] = (0, EF.useState)(!1);
        return (0, EF.useLayoutEffect)((() => {
          if (FF) return (0, pF.c)((FF => {
            let {
              height: LF
            } = FF;
            yF(OF(LF))
          }))
        }), [FF]), FF && LF
      }(GF.hadFocus), XF = (0, EF.useRef)(null);
      (0, EF.useLayoutEffect)((() => {
        tF && XF.current && (XF.current.scrollTop = 0)
      }), [tF]);
      const kF = (0, AF.l)(((FF, LF) => lF(LF))) || tF,
        PF = () => {
          gF(!RF)
        };
      return (0, EF.useEffect)((() => {
        (0, CF.n)()
      }), []), (0, qF.jsxs)("div", {
        className: UF()("Onboarding", {
          OnboardingShort: tF
        }),
        children: [(0, qF.jsx)(rF.e, {
          children: VF("homePage:onboardingTitle")
        }), (0, qF.jsxs)("div", {
          className: "OnboardingBody",
          ref: XF,
          children: [GF.field, null !== MF && (0, qF.jsx)(mF, {
            ...vF("signIn"),
            onPress: () => {
              eF(!0)
            },
            held: "held" === MF
          }), (0, qF.jsx)(WF, {
            moreOptions: RF,
            onToggleMoreOptions: PF,
            moreOptionsBelowPresets: !kF
          })]
        }), (0, qF.jsxs)("div", {
          className: "OnboardingFooter",
          children: [kF && (0, qF.jsx)(fF, {
            open: RF,
            onToggle: PF
          }), (0, qF.jsx)(NF.i, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...vF("done"),
            onClick: () => {
              eF(!1)
            },
            children: VF("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38949: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF
    });
    var EF = yF(2639),
      VF = yF(1984);
    const UF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(FF, LF) {
        FF !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = FF;
        for (const [EF, VF] of LF) this.pending.set(EF, VF);
        if (null !== this.timer) return;
        const yF = this.lastSentAt + 1100 - Date.now();
        yF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const LF = Array.from(this.pending, (FF => {
          let [LF, yF] = FF;
          return {
            SF: LF,
            lF: yF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const yF = ++this.sends;
        for (const {
            SF: VF
          }
          of LF) this.latestSend.set(VF, yF);
        const EF = FF => {
            for (const {
                SF: EF
              }
              of LF) this.latestSend.get(EF) === yF && (FF ? this.unsaved.delete(EF) : this.unsaved.set(EF, yF))
          },
          UF = this.heldWaiters;
        this.heldWaiters = [];
        const ZF = VF.b.updateCosmetics(FF, LF).then((() => (EF(!0), !0)), (FF => (console.error("Failed to update cosmetics", FF), EF(!1), !1))),
          pF = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([pF, ZF]).then((FF => {
          let [LF, yF] = FF;
          return this.sendsInFlight--, LF && yF
        })), this.inFlight.then((FF => {
          for (const LF of UF) LF(FF)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(FF) {
        return [...this.unsaved.values()].some((LF => LF > FF))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((FF => {
          this.heldWaiters.push(FF)
        }))
      }
    };

    function ZF() {
      const FF = UF.sendCount;
      return {
        whenSaved: async () => {
          const LF = await UF.whenSaved();
          return UF.failedSince(FF) ? "failed" : LF ? "saved" : "unsaved"
        }
      }
    }

    function pF(FF, LF) {
      for (const [yF, EF] of LF) FF.setPlayerCosmetics(yF, EF);
      if (null === EF.gameBridge.latest("connectedGame").websocketUrl) UF.save(FF, LF);
      else
        for (const [yF, VF] of LF) EF.gameBridge.send("updateMyCosmetic", {
          SF: yF,
          lF: VF
        })
    }
  },
  38940: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => vF,
      f: () => HF,
      i: () => GF,
      k: () => JF
    });
    var EF = yF(683),
      VF = yF(1533),
      UF = yF(1484),
      ZF = yF(1379),
      pF = yF(2376);
    const uF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function HF(FF) {
      return uF[FF]
    }

    function NF(FF) {
      return (0, pF.b)(FF) ? "outdated" : FF instanceof EF.d ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function rF(FF, LF, yF) {
      return (0, ZF.postJsonWithMetricsCookiesAndJsonResponse)(`${UF.clientSideServerUrls.indexUrl}${LF}`, yF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", LF, FF), {
        outcome: "failed",
        failure: NF(FF)
      })))
    }

    function AF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function CF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function JF(FF) {
      const LF = await rF(FF, "/index/name/random", {});
      return AF(LF) ? LF : "err" in LF ? CF(LF.err) : (FF.setPlayerName(LF.name), {
        outcome: "changed",
        name: LF.name
      })
    }
    async function GF(FF, LF) {
      const yF = await rF(FF, "/index/name/update", {
        name: LF
      });
      return AF(yF) ? yF : "err" in yF ? CF(yF.err) : yF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(LF), {
        outcome: "changed",
        name: LF
      })
    }

    function eF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EF = 1 === LF ? 1 : 10 ** (LF - 1),
        UF = String(EF + Math.floor(yF() * (10 ** LF - EF)));
      return `${FF.slice(0,VF.j-LF)}${UF}`
    }
    const bF = [1, 2, 3, 4];
    async function vF(FF, LF) {
      const yF = await GF(FF, LF);
      if ("taken" !== yF.outcome) return yF;
      for (const EF of bF) {
        const yF = eF(LF, EF),
          VF = await GF(FF, yF);
        if ("taken" !== VF.outcome) return VF
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);