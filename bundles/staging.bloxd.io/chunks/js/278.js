export const id = 278;
export const ids = [278];
export const modules = {
  42576: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      isMoreOptionsInFooter: () => mK,
      isOnboardingShort: () => TK,
      showOnboardingPopup: () => GK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1594),
      rK = iK(1854),
      QK = iK(3097),
      WK = iK(1974),
      UK = iK(1606),
      vK = iK(1135),
      sK = iK(7397),
      jK = iK(2083),
      tK = iK(146),
      RK = iK(2076),
      cK = iK(3748),
      PK = iK(1403),
      uK = iK(39494),
      YK = iK(3745),
      qK = iK(3165),
      gK = iK(1397),
      IK = iK(1884),
      LK = iK(1368);
    const HK = "OnboardingMorePanel";

    function hK(KK) {
      let {
        open: wK,
        onToggle: iK
      } = KK;
      const {
        t: pK
      } = (0, XK.C)();
      return (0, LK.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": wK,
        "aria-controls": wK ? HK : void 0,
        onClick: () => {
          wK || (0, sK.m)("more"), iK()
        },
        children: [pK("homePage:onboardingMoreOptions"), (0, LK.jsx)(IK.b, {
          name: wK ? "caret-up" : "caret-down"
        })]
      })
    }
    const NK = Object.entries(jK.d).filter((KK => {
      let [, wK] = KK;
      return "default" === wK.cosmeticPack
    }));

    function bK(KK) {
      return RK.c.default.colourGroups[KK].colours.map(((KK, wK) => {
        let {
          rbg: iK,
          order: pK
        } = KK;
        return {
          rbg: iK,
          order: pK,
          index: wK
        }
      })).sort(((KK, wK) => KK.order - wK.order))
    }
    const CK = bK("eyes"),
      DK = bK("skin");

    function JK(KK, wK) {
      var iK;
      if (void 0 === wK || "default" !== (null === (iK = (0, cK.i)(KK, wK)) || void 0 === iK ? void 0 : iK.cosmeticPack)) return null;
      const pK = (0, cK.f)(wK);
      return pK && [pK[0], Number(pK[1])]
    }

    function MK(KK, wK, iK) {
      return `${KK}_${wK}_${iK}`
    }

    function OK(KK) {
      let {
        label: wK,
        colours: iK,
        picked: pK,
        onPick: aK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)();
      return (0, LK.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, LK.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: wK
        }), (0, LK.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": wK,
          children: iK.map(((KK, wK) => {
            let {
              rbg: iK,
              index: XK
            } = KK;
            return (0, LK.jsx)("button", {
              type: "button",
              className: AK()("OnboardingSwatch", {
                OnboardingSwatchSelected: XK === pK
              }),
              style: {
                backgroundColor: `rgb(${iK.join(",")})`
              },
              role: "radio",
              "aria-checked": XK === pK,
              "aria-label": VK("homePage:onboardingColour", {
                number: wK + 1
              }),
              onClick: () => {
                aK(XK)
              }
            }, XK)
          }))
        })]
      })
    }

    function dK(KK) {
      let {
        moreOptions: wK,
        onToggleMoreOptions: iK,
        moreOptionsBelowPresets: aK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)(), {
        userContext: rK,
        isUserContextUpdating: QK
      } = (0, gK.c)(), [, WK] = (0, pK.useReducer)((KK => KK + 1), 0), UK = (0, pK.useRef)({}), vK = (0, pK.useRef)(null), jK = (0, pK.useRef)({}), RK = (0, qK.e)(), cK = {
        ...rK.getPlayerCosmetics(),
        ...vK.current
      }, IK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        var KK;
        wK && (null === (KK = IK.current) || void 0 === KK || KK.scrollIntoView({
          block: "nearest"
        }))
      }), [wK]);
      const bK = (KK, wK) => {
          (0, uK.d)(KK, Object.entries(wK)), RK.current ? WK() : KK.publishUpdateIfCurrent()
        },
        dK = function(KK) {
          let {
            isDefault: wK = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const iK = {
            ...!QK && rK.isLoggedIn() ? jK.current : vK.current,
            ...KK
          };
          if (!QK) return vK.current = null, jK.current = {}, void bK(rK, iK);
          vK.current = iK, wK || (jK.current = {
            ...jK.current,
            ...KK
          }), WK(), PK.userContextManager.getCurrentUserContext().then((KK => {
            if (vK.current !== iK) return;
            vK.current = null;
            const wK = jK.current;
            jK.current = {};
            const pK = KK.isLoggedIn() ? wK : iK;
            0 !== Object.keys(pK).length ? bK(KK, pK) : RK.current && WK()
          })).catch((KK => {
            console.warn("Couldn't put on the onboarding look held for the account", KK), vK.current === iK && (vK.current = null, jK.current = {}, RK.current && WK())
          }))
        },
        fK = (0, pK.useRef)(!1);
      (0, pK.useEffect)((() => {
        fK.current || (fK.current = !0, !QK && rK.isLoggedIn() || dK((0, tK.Kb)(NK)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, pK.useEffect)((() => () => {
        rK.publishUpdateIfCurrent()
      }), [rK]);
      const eK = JK("eyes", cK.eyes),
        oK = JK("skin", cK.skin);
      return (0, LK.jsxs)(LK.Fragment, {
        children: [(0, LK.jsx)("div", {
          className: "OnboardingPresets",
          children: NK.map(((KK, wK) => {
            let [iK, {
              cosmetics: pK
            }] = KK;
            const aK = function(KK, wK) {
              return Object.entries(wK).every((wK => {
                let [iK, pK] = wK;
                return "skin" === iK || ("eyes" === iK ? (null === (aK = JK("eyes", KK.eyes)) || void 0 === aK ? void 0 : aK[0]) === (null === (AK = JK("eyes", pK)) || void 0 === AK ? void 0 : AK[0]) : KK[iK] === pK);
                var aK, AK
              }))
            }(cK, pK);
            return (0, LK.jsx)("button", {
              type: "button",
              className: AK()("OnboardingPreset", {
                OnboardingPresetSelected: aK
              }),
              "aria-label": VK("homePage:onboardingPreset", {
                number: wK + 1
              }),
              "aria-pressed": aK,
              onClick: () => {
                (0, sK.m)(`preset.${iK}`);
                const {
                  eyes: KK,
                  skin: wK
                } = UK.current;
                dK({
                  ...pK,
                  ...void 0 !== KK && {
                    eyes: MK("eyes", JK("eyes", pK.eyes)[0], KK)
                  },
                  ...void 0 !== wK && {
                    skin: MK("skin", "0", wK)
                  }
                })
              },
              children: (0, LK.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${iK}_preview.png)`
                }
              })
            }, iK)
          }))
        }), aK && (0, LK.jsx)(hK, {
          open: wK,
          onToggle: iK
        }), wK && (0, LK.jsxs)("div", {
          ref: IK,
          id: HK,
          className: "OnboardingMore",
          children: [(0, LK.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, LK.jsx)(YK.b, {
              cosmetics: cK
            })
          }), (0, LK.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, LK.jsx)(OK, {
              label: VK("homePage:onboardingEyeColour"),
              colours: CK,
              picked: null === eK || void 0 === eK ? void 0 : eK[1],
              onPick: KK => {
                var wK;
                (0, sK.m)("eyes"), UK.current.eyes = KK, dK({
                  eyes: MK("eyes", null !== (wK = null === eK || void 0 === eK ? void 0 : eK[0]) && void 0 !== wK ? wK : "0", KK)
                })
              }
            }), (0, LK.jsx)(OK, {
              label: VK("homePage:onboardingSkinColour"),
              colours: DK,
              picked: null === oK || void 0 === oK ? void 0 : oK[1],
              onPick: KK => {
                (0, sK.m)("skin"), UK.current.skin = KK, dK({
                  skin: MK("skin", "0", KK)
                })
              }
            })]
          })]
        })]
      })
    }
    var fK = iK(755),
      eK = iK(3075);

    function oK(KK) {
      let {
        disabled: wK,
        loading: iK,
        onPress: pK,
        held: aK
      } = KK;
      const {
        t: VK
      } = (0, XK.C)();
      return (0, LK.jsxs)("div", {
        className: AK()("OnboardingSignIn", {
          OnboardingSignInHeld: aK
        }),
        "aria-hidden": aK || void 0,
        children: [(0, LK.jsx)(IK.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, LK.jsx)("div", {
          className: "OnboardingSignInText",
          children: VK("appPrompts:signInTitleOptional")
        }), (0, LK.jsx)(WK.f, {
          className: "OnboardingSignInButton",
          disabled: wK || aK,
          loading: iK,
          onClick: pK,
          children: VK("appPrompts:signInAction")
        })]
      })
    }
    var FK = iK(1561),
      ZK = iK(26),
      xK = iK(39492),
      yK = iK(1988),
      zK = iK(2337);

    function SK(KK) {
      const {
        t: wK
      } = (0, XK.C)(), {
        userContext: iK,
        isUserContextUpdating: aK
      } = (0, gK.c)(), AK = aK ? null : iK.getPlayerName(), VK = (0, pK.useRef)(null), [rK, QK] = (0, pK.useState)((() => null === AK ? (0, FK.d)() : null)), [UK, vK] = (0, pK.useState)(null), [jK, tK] = (0, pK.useState)(!1), [RK, cK] = (0, pK.useState)(!1), PK = (0, pK.useRef)("fU"), uK = (0, qK.e)(), YK = (0, pK.useRef)(null !== rK), HK = (0, pK.useRef)(!1), hK = (0, pK.useRef)(null), NK = null !== rK && void 0 !== rK ? rK : AK, bK = (0, pK.useRef)(null), CK = KK => {
        VK.current && (VK.current.value = KK), QK(KK)
      }, DK = (0, pK.useRef)(!1);
      (0, pK.useEffect)((() => {
        var KK, wK;
        !RK && DK.current && (DK.current = !1, null === (KK = VK.current) || void 0 === KK || KK.focus(), null === (wK = VK.current) || void 0 === wK || wK.select())
      }), [RK]);
      const JK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        var KK;
        null !== UK && (null === (KK = JK.current) || void 0 === KK || KK.scrollIntoView({
          block: "nearest"
        }))
      }), [UK]);
      const MK = (KK, wK) => {
        const iK = document.activeElement === VK.current || DK.current;
        cK(!0), vK(null), KK.then((KK => {
          uK.current && (cK(!1), DK.current = iK, wK(KK))
        }))
      };
      (0, pK.useEffect)((() => {
        var KK, wK;
        ZK.e.get("isTouchScreen") || (null === (KK = VK.current) || void 0 === KK || KK.focus(), null === (wK = VK.current) || void 0 === wK || wK.select())
      }), []);
      const OK = () => {
          (0, sK.n)(PK.current), KK()
        },
        dK = (KK, wK) => {
          var iK, pK;
          if (hK.current === KK) return PK.current = null !== (iK = null === (pK = bK.current) || void 0 === pK ? void 0 : pK.outcome) && void 0 !== iK ? iK : "fU", void OK();
          hK.current = KK, vK(wK)
        },
        fK = KK => "refused" === KK.outcome ? KK.message : wK((0, xK.f)(KK.failure)),
        eK = KK => !(KK.length >= FK.j) && (vK({
          kind: "error",
          message: wK("homePage:changeNameMinLengthError", {
            length: FK.j
          })
        }), !0),
        oK = KK => {
          var pK, aK, XK;
          KK.toLowerCase() !== (null === (pK = null !== (aK = null === (XK = bK.current) || void 0 === XK ? void 0 : XK.name) && void 0 !== aK ? aK : AK) || void 0 === pK ? void 0 : pK.toLowerCase()) ? eK(KK) || MK((0, xK.e)(iK, KK), (iK => {
            "taken" !== iK.outcome ? "refused" !== iK.outcome && "failed" !== iK.outcome ? iK.name !== KK ? (PK.current = "suffixed", bK.current = {
              name: iK.name,
              outcome: PK.current
            }, CK(iK.name), vK({
              kind: "suffixed",
              taken: KK,
              name: iK.name
            })) : OK() : dK(KK, {
              kind: "error",
              message: fK(iK)
            }) : dK(KK, {
              kind: "error",
              message: wK("homePage:onboardingNameAllTaken")
            })
          })) : OK()
        };
      (0, pK.useEffect)((() => {
        if (!RK || null !== AK || !HK.current) return;
        const KK = setTimeout((() => {
          HK.current = !1, cK(!1), dK(NK, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(KK)
        }
      }), [RK, AK]), (0, pK.useEffect)((() => {
        if (null === AK) return;
        const KK = YK.current && "fU" === PK.current && iK.isLoggedIn();
        YK.current = !1, hK.current = null, "noAccount" === (null === UK || void 0 === UK ? void 0 : UK.kind) && vK(null), KK && CK(AK), HK.current && (HK.current = !1, cK(!1), oK(KK ? AK : NK))
      }), [AK]);
      const SK = "error" === (null === UK || void 0 === UK ? void 0 : UK.kind) ? UK.message : "noAccount" === (null === UK || void 0 === UK ? void 0 : UK.kind) ? wK("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, LK.jsxs)("div", {
          className: "OnboardingNameField",
          ref: JK,
          onFocus: KK => {
            KK.target === VK.current && tK(!0)
          },
          children: [(0, LK.jsx)("div", {
            className: "OnboardingSubtitle",
            children: wK("general:name")
          }), null === NK && (0, LK.jsx)(yK.e, {}), null !== NK && (0, LK.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, LK.jsx)(zK.d, {
              className: "OnboardingNameInput",
              ariaLabel: wK("general:name"),
              maxLength: FK.h,
              defaultValue: NK,
              domRef: VK,
              forcedText: RK ? NK : null,
              onEnter: () => {
                var KK;
                null === (KK = VK.current) || void 0 === KK || KK.blur()
              },
              onValueChange: KK => {
                const iK = (0, FK.p)(KK);
                iK !== KK && VK.current && (VK.current.value = iK), vK(iK !== KK ? {
                  kind: "error",
                  message: wK("homePage:nameCharacters")
                } : null), iK !== NK && (PK.current = "changed"), QK(iK)
              }
            }), (0, LK.jsx)(WK.f, {
              className: "OnboardingRandomName",
              ariaLabel: wK("homePage:onboardingRandomName"),
              disabled: RK,
              onClick: () => {
                (() => {
                  if (vK(null), null === AK || iK.isLoggedIn()) return CK((0, FK.d)()), void(PK.current = "rolled");
                  MK((0, xK.i)(iK), (KK => {
                    var wK, pK;
                    if ("refused" === KK.outcome || "failed" === KK.outcome) return CK(iK.getPlayerName()), PK.current = null !== (wK = null === (pK = bK.current) || void 0 === pK ? void 0 : pK.outcome) && void 0 !== wK ? wK : "fU", void vK({
                      kind: "error",
                      message: fK(KK)
                    });
                    PK.current = "rolled", bK.current = {
                      name: KK.name,
                      outcome: "rolled"
                    }, CK(KK.name)
                  }))
                })()
              },
              children: (0, LK.jsx)(IK.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === UK || void 0 === UK ? void 0 : UK.kind) && (0, LK.jsx)("div", {
            className: "OnboardingNameNote",
            children: wK("homePage:onboardingNameSuffixed", {
              taken: UK.taken,
              name: UK.name
            })
          }), null !== SK && (0, LK.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: SK
          })]
        }),
        submit: () => {
          if (!RK && null !== NK) {
            if (null === AK) {
              if (eK(NK)) return;
              return DK.current = document.activeElement === VK.current, HK.current = !0, cK(!0), void vK(null)
            }
            oK(NK)
          }
        },
        busy: RK,
        ready: null !== NK,
        hadFocus: jK
      }
    }

    function mK(KK) {
      return KK < 500
    }

    function TK(KK) {
      return KK < 320
    }

    function GK() {
      const KK = {
          finished: !1,
          signIn: !1
        },
        wK = {
          press: null
        };
      return rK.NotificationProvider.showCustomPopup({
        body: iK => (0, LK.jsx)(EK, {
          onFinish: wK => {
            KK.finished || ((0, sK.i)(), wK && (0, sK.w)(), KK.finished = !0, KK.signIn = wK, iK())
          },
          doneRef: wK
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var KK;
          null === (KK = wK.press) || void 0 === KK || KK.call(wK)
        },
        onClose: () => {
          KK.finished || (0, sK.g)(), KK.signIn && (0, QK.f)()
        }
      })
    }

    function EK(KK) {
      let {
        onFinish: wK,
        doneRef: iK
      } = KK;
      const {
        t: aK
      } = (0, XK.C)(), [rK, QK] = (0, pK.useState)(!1), jK = (0, pK.useRef)(!1), tK = SK((() => {
        wK(jK.current)
      })), RK = KK => {
        jK.current = KK, QK(KK), tK.submit()
      };
      (0, pK.useEffect)((() => {
        !tK.busy && rK && QK(!1)
      }), [tK.busy, rK]);
      const cK = tK.busy ? rK ? "signIn" : "done" : null,
        PK = KK => ({
          loading: cK === KK,
          disabled: !tK.ready || null !== cK && cK !== KK
        }),
        uK = tK.ready && !tK.busy ? () => {
          RK(!1)
        } : null,
        YK = function() {
          const KK = "one_screen_signin" === fK.c.onboarding_popup_v1,
            [wK, iK] = (0, pK.useState)(null),
            aK = (0, qK.e)();
          (0, pK.useEffect)((() => {
            KK && (0, eK.h)().then((KK => {
              aK.current && iK(KK)
            }))
          }), [KK, aK]);
          const {
            userContext: AK,
            isUserContextUpdating: XK
          } = (0, gK.c)(), [VK, rK] = (0, pK.useState)(!XK);
          (0, pK.useEffect)((() => {
            XK || rK(!0)
          }), [XK]);
          const QK = VK && AK.isLoggedIn(),
            WK = KK && !0 === wK && VK && !QK,
            UK = KK && !1 !== wK && !QK && (null === wK || !VK),
            vK = (0, pK.useRef)(!1);
          return (0, pK.useEffect)((() => {
            WK && !vK.current && (vK.current = !0, (0, sK.u)())
          }), [WK]), WK ? "shown" : UK ? "held" : null
        }();
      (0, pK.useEffect)((() => (iK.press = uK, () => {
        iK.press = null
      })));
      const [IK, HK] = (0, pK.useState)(!1), NK = function(KK) {
        const [wK, iK] = (0, pK.useState)(!1);
        return (0, pK.useLayoutEffect)((() => {
          if (KK) return (0, VK.b)((KK => {
            let {
              height: wK
            } = KK;
            iK(TK(wK))
          }))
        }), [KK]), KK && wK
      }(tK.hadFocus), bK = (0, pK.useRef)(null);
      (0, pK.useLayoutEffect)((() => {
        NK && bK.current && (bK.current.scrollTop = 0)
      }), [NK]);
      const CK = (0, vK.l)(((KK, wK) => mK(wK))) || NK,
        DK = () => {
          HK(!IK)
        };
      return (0, pK.useEffect)((() => {
        (0, sK.r)()
      }), []), (0, LK.jsxs)("div", {
        className: AK()("Onboarding", {
          OnboardingShort: NK
        }),
        children: [(0, LK.jsx)(UK.d, {
          children: aK("homePage:onboardingTitle")
        }), (0, LK.jsxs)("div", {
          className: "OnboardingBody",
          ref: bK,
          children: [tK.field, null !== YK && (0, LK.jsx)(oK, {
            ...PK("signIn"),
            onPress: () => {
              RK(!0)
            },
            held: "held" === YK
          }), (0, LK.jsx)(dK, {
            moreOptions: IK,
            onToggleMoreOptions: DK,
            moreOptionsBelowPresets: !CK
          })]
        }), (0, LK.jsxs)("div", {
          className: "OnboardingFooter",
          children: [CK && (0, LK.jsx)(hK, {
            open: IK,
            onToggle: DK
          }), (0, LK.jsx)(WK.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...PK("done"),
            onClick: () => {
              RK(!1)
            },
            children: aK("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39494: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      f: () => XK
    });
    var pK = iK(2742),
      aK = iK(2018);
    const AK = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(KK, wK) {
        KK !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = KK;
        for (const [pK, aK] of wK) this.pending.set(pK, aK);
        if (null !== this.timer) return;
        const iK = this.lastSentAt + 1100 - Date.now();
        iK <= 0 ? this.send(KK) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iK), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(KK) {
        const wK = Array.from(this.pending, (KK => {
          let [wK, iK] = KK;
          return {
            wa: wK,
            ia: iK
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iK = ++this.sends;
        for (const {
            wa: aK
          }
          of wK) this.latestSend.set(aK, iK);
        const pK = KK => {
            for (const {
                wa: pK
              }
              of wK) this.latestSend.get(pK) === iK && (KK ? this.unsaved.delete(pK) : this.unsaved.set(pK, iK))
          },
          AK = this.heldWaiters;
        this.heldWaiters = [];
        const XK = aK.e.updateCosmetics(KK, wK).then((() => (pK(!0), !0)), (KK => (console.error("Failed to update cosmetics", KK), pK(!1), !1))),
          VK = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([VK, XK]).then((KK => {
          let [wK, iK] = KK;
          return this.sendsInFlight--, wK && iK
        })), this.inFlight.then((KK => {
          for (const wK of AK) wK(KK)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(KK) {
        return [...this.unsaved.values()].some((wK => wK > KK))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((KK => {
          this.heldWaiters.push(KK)
        }))
      }
    };

    function XK() {
      const KK = AK.sendCount;
      return {
        whenSaved: async () => {
          const wK = await AK.whenSaved();
          return AK.failedSince(KK) ? "failed" : wK ? "saved" : "unsaved"
        }
      }
    }

    function VK(KK, wK) {
      for (const [iK, pK] of wK) KK.setPlayerCosmetics(iK, pK);
      if (null === pK.gameBridge.latest("connectedGame").websocketUrl) AK.save(KK, wK);
      else
        for (const [iK, aK] of wK) pK.gameBridge.send("updateMyCosmetic", {
          wa: iK,
          ia: aK
        })
    }
  },
  39492: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => PK,
      f: () => QK,
      g: () => tK,
      i: () => jK
    });
    var pK = iK(414),
      aK = iK(1561),
      AK = iK(1505),
      XK = iK(1403),
      VK = iK(2471);
    const rK = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function QK(KK) {
      return rK[KK]
    }

    function WK(KK) {
      return (0, VK.e)(KK) ? "outdated" : KK instanceof pK.b ? 429 === KK.httpCode ? "busy" : "server" : "offline"
    }

    function UK(KK, wK, iK) {
      return (0, XK.postJsonWithMetricsCookiesAndJsonResponse)(`${AK.clientSideServerUrls.indexUrl}${wK}`, iK, {
        retries: 3
      }, KK.getMetricsCookies()).catch((KK => (console.error("Bad response from the server when trying to change name:", wK, KK), {
        outcome: "failed",
        failure: WK(KK)
      })))
    }

    function vK(KK) {
      return "outcome" in KK && "failed" === KK.outcome
    }

    function sK(KK) {
      return console.error("Error when trying to get with new name from DB", KK), {
        outcome: "refused",
        message: KK
      }
    }
    async function jK(KK) {
      const wK = await UK(KK, "/index/name/random", {});
      return vK(wK) ? wK : "err" in wK ? sK(wK.err) : (KK.setPlayerName(wK.name), {
        outcome: "changed",
        name: wK.name
      })
    }
    async function tK(KK, wK) {
      const iK = await UK(KK, "/index/name/update", {
        name: wK
      });
      return vK(iK) ? iK : "err" in iK ? sK(iK.err) : iK.nameExists ? {
        outcome: "taken"
      } : (KK.setPlayerName(wK), {
        outcome: "changed",
        name: wK
      })
    }

    function RK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pK = 1 === wK ? 1 : 10 ** (wK - 1),
        AK = String(pK + Math.floor(iK() * (10 ** wK - pK)));
      return `${KK.slice(0,aK.h-wK)}${AK}`
    }
    const cK = [1, 2, 3, 4];
    async function PK(KK, wK) {
      const iK = await tK(KK, wK);
      if ("taken" !== iK.outcome) return iK;
      for (const pK of cK) {
        const iK = RK(wK, pK),
          aK = await tK(KK, iK);
        if ("taken" !== aK.outcome) return aK
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);