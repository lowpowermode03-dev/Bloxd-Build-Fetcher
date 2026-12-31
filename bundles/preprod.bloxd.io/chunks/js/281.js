export const id = 281;
export const ids = [281];
export const modules = {
  43113: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      isMoreOptionsInFooter: () => eU,
      isOnboardingShort: () => QU,
      showOnboardingPopup: () => JU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1675),
      sU = aU(1897),
      hU = aU(2018),
      DU = aU(1702),
      vU = aU(1199),
      AU = aU(7525),
      nU = aU(2125),
      MU = aU(153),
      KU = aU(2116),
      VU = aU(3791),
      bU = aU(1484),
      CU = aU(40021),
      rU = aU(3787),
      TU = aU(3212),
      fU = aU(1482),
      WU = aU(1932),
      qU = aU(1455);
    const lU = "OnboardingMorePanel";

    function RU(UU) {
      let {
        open: pU,
        onToggle: aU
      } = UU;
      const {
        t: EU
      } = (0, dU.J)();
      return (0, qU.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": pU,
        "aria-controls": pU ? lU : void 0,
        onClick: () => {
          pU || (0, AU.j)("more"), aU()
        },
        children: [EU("homePage:onboardingMoreOptions"), (0, qU.jsx)(WU.d, {
          name: pU ? "caret-up" : "caret-down"
        })]
      })
    }
    const FU = Object.entries(nU.c).filter((UU => {
      let [, pU] = UU;
      return "default" === pU.cosmeticPack
    }));

    function PU(UU) {
      return KU.b.default.colourGroups[UU].colours.map(((UU, pU) => {
        let {
          rbg: aU,
          order: EU
        } = UU;
        return {
          rbg: aU,
          order: EU,
          index: pU
        }
      })).sort(((UU, pU) => UU.order - pU.order))
    }
    const IU = PU("eyes"),
      ZU = PU("skin");

    function xU(UU, pU) {
      var aU;
      if (void 0 === pU || "default" !== (null === (aU = (0, VU.k)(UU, pU)) || void 0 === aU ? void 0 : aU.cosmeticPack)) return null;
      const EU = (0, VU.g)(pU);
      return EU && [EU[0], Number(EU[1])]
    }

    function zU(UU, pU, aU) {
      return `${UU}_${pU}_${aU}`
    }

    function BU(UU, pU) {
      return Object.entries(pU).every((pU => {
        let [aU, EU] = pU;
        return "skin" === aU || ("eyes" === aU ? (null === (cU = xU("eyes", UU.eyes)) || void 0 === cU ? void 0 : cU[0]) === (null === (XU = xU("eyes", EU)) || void 0 === XU ? void 0 : XU[0]) : UU[aU] === EU);
        var cU, XU
      }))
    }

    function uU(UU) {
      let {
        label: pU,
        colours: aU,
        picked: EU,
        onPick: cU
      } = UU;
      const {
        t: HU
      } = (0, dU.J)();
      return (0, qU.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, qU.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: pU
        }), (0, qU.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": pU,
          children: aU.map(((UU, pU) => {
            let {
              rbg: aU,
              index: dU
            } = UU;
            return (0, qU.jsx)("button", {
              type: "button",
              className: XU()("OnboardingSwatch", {
                OnboardingSwatchSelected: dU === EU
              }),
              style: {
                backgroundColor: `rgb(${aU.join(",")})`
              },
              role: "radio",
              "aria-checked": dU === EU,
              "aria-label": HU("homePage:onboardingColour", {
                number: pU + 1
              }),
              onClick: () => {
                cU(dU)
              }
            }, dU)
          }))
        })]
      })
    }

    function YU(UU) {
      let {
        moreOptions: pU,
        onToggleMoreOptions: aU,
        moreOptionsBelowPresets: cU
      } = UU;
      const {
        t: HU
      } = (0, dU.J)(), {
        userContext: sU,
        isUserContextUpdating: hU
      } = (0, fU.d)(), [, DU] = (0, EU.useReducer)((UU => UU + 1), 0), vU = (0, EU.useRef)({}), nU = (0, EU.useRef)(null), KU = (0, EU.useRef)({}), VU = (0, TU.b)(), WU = {
        ...sU.getPlayerCosmetics(),
        ...nU.current
      }, PU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        var UU;
        pU && (null === (UU = PU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [pU]);
      const YU = (UU, pU) => {
          (0, CU.b)(UU, Object.entries(pU)), VU.current ? DU() : UU.publishUpdateIfCurrent()
        },
        NU = function(UU) {
          let {
            isDefault: pU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const aU = {
            ...!hU && sU.isLoggedIn() ? KU.current : nU.current,
            ...UU
          };
          if (!hU) return nU.current = null, KU.current = {}, void YU(sU, aU);
          nU.current = aU, pU || (KU.current = {
            ...KU.current,
            ...UU
          }), DU(), bU.userContextManager.getCurrentUserContext().then((UU => {
            if (nU.current !== aU) return;
            nU.current = null;
            const pU = KU.current;
            KU.current = {};
            const EU = UU.isLoggedIn() ? pU : aU;
            0 !== Object.keys(EU).length ? YU(UU, EU) : VU.current && DU()
          })).catch((UU => {
            console.warn("Couldn't put on the onboarding look held for the account", UU), nU.current === aU && (nU.current = null, KU.current = {}, VU.current && DU())
          }))
        },
        LU = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        LU.current || (LU.current = !0, !hU && sU.isLoggedIn() || NU((0, MU.ec)(FU)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, EU.useEffect)((() => () => {
        sU.publishUpdateIfCurrent()
      }), [sU]);
      const GU = xU("eyes", WU.eyes),
        SU = xU("skin", WU.skin);
      return (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsx)("div", {
          className: "OnboardingPresets",
          children: FU.map(((UU, pU) => {
            let [aU, {
              cosmetics: EU
            }] = UU;
            const cU = BU(WU, EU);
            return (0, qU.jsx)("button", {
              type: "button",
              className: XU()("OnboardingPreset", {
                OnboardingPresetSelected: cU
              }),
              "aria-label": HU("homePage:onboardingPreset", {
                number: pU + 1
              }),
              "aria-pressed": cU,
              onClick: () => {
                (0, AU.j)(`preset.${aU}`);
                const {
                  eyes: UU,
                  skin: pU
                } = vU.current;
                NU({
                  ...EU,
                  ...void 0 !== UU && {
                    eyes: zU("eyes", xU("eyes", EU.eyes)[0], UU)
                  },
                  ...void 0 !== pU && {
                    skin: zU("skin", "0", pU)
                  }
                })
              },
              children: (0, qU.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${aU}_preview.png)`
                }
              })
            }, aU)
          }))
        }), cU && (0, qU.jsx)(RU, {
          open: pU,
          onToggle: aU
        }), pU && (0, qU.jsxs)("div", {
          ref: PU,
          id: lU,
          className: "OnboardingMore",
          children: [(0, qU.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, qU.jsx)(rU.e, {
              cosmetics: WU
            })
          }), (0, qU.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, qU.jsx)(uU, {
              label: HU("homePage:onboardingEyeColour"),
              colours: IU,
              picked: null === GU || void 0 === GU ? void 0 : GU[1],
              onPick: UU => {
                var pU;
                (0, AU.j)("eyes"), vU.current.eyes = UU, NU({
                  eyes: zU("eyes", null !== (pU = null === GU || void 0 === GU ? void 0 : GU[0]) && void 0 !== pU ? pU : "0", UU)
                })
              }
            }), (0, qU.jsx)(uU, {
              label: HU("homePage:onboardingSkinColour"),
              colours: ZU,
              picked: null === SU || void 0 === SU ? void 0 : SU[1],
              onPick: UU => {
                (0, AU.j)("skin"), vU.current.skin = UU, NU({
                  skin: zU("skin", "0", UU)
                })
              }
            })]
          })]
        })]
      })
    }
    var NU = aU(1641),
      LU = aU(28),
      GU = aU(40018),
      SU = aU(2027),
      iU = aU(2370);

    function jU(UU) {
      const {
        t: pU
      } = (0, dU.J)(), {
        userContext: aU,
        isUserContextUpdating: cU
      } = (0, fU.d)(), XU = cU ? null : aU.getPlayerName(), HU = (0, EU.useRef)(null), [sU, DU] = (0, EU.useState)((() => null === XU ? (0, NU.d)() : null)), [vU, nU] = (0, EU.useState)(null), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(!1), CU = (0, EU.useRef)("pA"), rU = (0, TU.b)(), lU = (0, EU.useRef)(null !== sU), RU = (0, EU.useRef)(!1), FU = (0, EU.useRef)(null), PU = null !== sU && void 0 !== sU ? sU : XU, IU = (0, EU.useRef)(null), ZU = UU => {
        HU.current && (HU.current.value = UU), DU(UU)
      }, xU = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        var UU, pU;
        !VU && xU.current && (xU.current = !1, null === (UU = HU.current) || void 0 === UU || UU.focus(), null === (pU = HU.current) || void 0 === pU || pU.select())
      }), [VU]);
      const zU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        var UU;
        null !== vU && (null === (UU = zU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [vU]);
      const BU = (UU, pU) => {
          const aU = document.activeElement === HU.current || xU.current;
          bU(!0), nU(null), UU.then((UU => {
            rU.current && (bU(!1), xU.current = aU, pU(UU))
          }))
        },
        uU = () => {
          if (nU(null), null === XU || aU.isLoggedIn()) return ZU((0, NU.d)()), void(CU.current = "rolled");
          BU((0, GU.i)(aU), (UU => {
            var pU, EU;
            if ("refused" === UU.outcome || "failed" === UU.outcome) return ZU(aU.getPlayerName()), CU.current = null !== (pU = null === (EU = IU.current) || void 0 === EU ? void 0 : EU.outcome) && void 0 !== pU ? pU : "pA", void nU({
              kind: "error",
              message: eU(UU)
            });
            CU.current = "rolled", IU.current = {
              name: UU.name,
              outcome: "rolled"
            }, ZU(UU.name)
          }))
        };
      (0, EU.useEffect)((() => {
        var UU, pU;
        LU.e.get("isTouchScreen") || (null === (UU = HU.current) || void 0 === UU || UU.focus(), null === (pU = HU.current) || void 0 === pU || pU.select())
      }), []);
      const YU = () => {
          (0, AU.k)(CU.current), UU()
        },
        jU = (UU, pU) => {
          var aU, EU;
          if (FU.current === UU) return CU.current = null !== (aU = null === (EU = IU.current) || void 0 === EU ? void 0 : EU.outcome) && void 0 !== aU ? aU : "pA", void YU();
          FU.current = UU, nU(pU)
        },
        eU = UU => "refused" === UU.outcome ? UU.message : pU((0, GU.d)(UU.failure)),
        QU = UU => !(UU.length >= NU.j) && (nU({
          kind: "error",
          message: pU("homePage:changeNameMinLengthError", {
            length: NU.j
          })
        }), !0),
        tU = UU => {
          var EU, cU, dU;
          UU.toLowerCase() !== (null === (EU = null !== (cU = null === (dU = IU.current) || void 0 === dU ? void 0 : dU.name) && void 0 !== cU ? cU : XU) || void 0 === EU ? void 0 : EU.toLowerCase()) ? QU(UU) || BU((0, GU.b)(aU, UU), (aU => {
            "taken" !== aU.outcome ? "refused" !== aU.outcome && "failed" !== aU.outcome ? aU.name !== UU ? (CU.current = "suffixed", IU.current = {
              name: aU.name,
              outcome: CU.current
            }, ZU(aU.name), nU({
              kind: "suffixed",
              taken: UU,
              name: aU.name
            })) : YU() : jU(UU, {
              kind: "error",
              message: eU(aU)
            }) : jU(UU, {
              kind: "error",
              message: pU("homePage:onboardingNameAllTaken")
            })
          })) : YU()
        };
      (0, EU.useEffect)((() => {
        if (!VU || null !== XU || !RU.current) return;
        const UU = setTimeout((() => {
          RU.current = !1, bU(!1), jU(PU, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(UU)
        }
      }), [VU, XU]), (0, EU.useEffect)((() => {
        if (null === XU) return;
        const UU = lU.current && "pA" === CU.current && aU.isLoggedIn();
        lU.current = !1, FU.current = null, "noAccount" === (null === vU || void 0 === vU ? void 0 : vU.kind) && nU(null), UU && ZU(XU), RU.current && (RU.current = !1, bU(!1), tU(UU ? XU : PU))
      }), [XU]);
      const JU = "error" === (null === vU || void 0 === vU ? void 0 : vU.kind) ? vU.message : "noAccount" === (null === vU || void 0 === vU ? void 0 : vU.kind) ? pU("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, qU.jsxs)("div", {
          className: "OnboardingNameField",
          ref: zU,
          onFocus: UU => {
            UU.target === HU.current && KU(!0)
          },
          children: [(0, qU.jsx)("div", {
            className: "OnboardingSubtitle",
            children: pU("general:name")
          }), null === PU && (0, qU.jsx)(SU.c, {}), null !== PU && (0, qU.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, qU.jsx)(iU.e, {
              className: "OnboardingNameInput",
              ariaLabel: pU("general:name"),
              maxLength: NU.g,
              defaultValue: PU,
              domRef: HU,
              forcedText: VU ? PU : null,
              onEnter: () => {
                var UU;
                null === (UU = HU.current) || void 0 === UU || UU.blur()
              },
              onValueChange: UU => {
                const aU = (0, NU.m)(UU);
                aU !== UU && HU.current && (HU.current.value = aU), nU(aU !== UU ? {
                  kind: "error",
                  message: pU("homePage:nameCharacters")
                } : null), aU !== PU && (CU.current = "changed"), DU(aU)
              }
            }), (0, qU.jsx)(hU.c, {
              className: "OnboardingRandomName",
              ariaLabel: pU("homePage:onboardingRandomName"),
              disabled: VU,
              onClick: () => {
                uU()
              },
              children: (0, qU.jsx)(WU.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === vU || void 0 === vU ? void 0 : vU.kind) && (0, qU.jsx)("div", {
            className: "OnboardingNameNote",
            children: pU("homePage:onboardingNameSuffixed", {
              taken: vU.taken,
              name: vU.name
            })
          }), null !== JU && (0, qU.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: JU
          })]
        }),
        submit: () => {
          if (!VU && null !== PU) {
            if (null === XU) {
              if (QU(PU)) return;
              return xU.current = document.activeElement === HU.current, RU.current = !0, bU(!0), void nU(null)
            }
            tU(PU)
          }
        },
        busy: VU,
        ready: null !== PU,
        hadFocus: MU
      }
    }

    function eU(UU) {
      return UU < 500
    }

    function QU(UU) {
      return UU < 320
    }

    function tU(UU) {
      const [pU, aU] = (0, EU.useState)(!1);
      return (0, EU.useLayoutEffect)((() => {
        if (UU) return (0, HU.b)((UU => {
          let {
            height: pU
          } = UU;
          aU(QU(pU))
        }))
      }), [UU]), UU && pU
    }

    function JU() {
      const UU = {
          finished: !1
        },
        pU = {
          press: null
        };
      return sU.NotificationProvider.showCustomPopup({
        body: aU => (0, qU.jsx)(yU, {
          onFinish: () => {
            UU.finished || ((0, AU.h)(), UU.finished = !0, aU())
          },
          doneRef: pU
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var UU;
          null === (UU = pU.press) || void 0 === UU || UU.call(pU)
        },
        onClose: () => {
          UU.finished || (0, AU.e)()
        }
      })
    }

    function yU(UU) {
      let {
        onFinish: pU,
        doneRef: aU
      } = UU;
      const {
        t: cU
      } = (0, dU.J)(), HU = jU(pU), sU = HU.ready && !HU.busy ? HU.submit : null;
      (0, EU.useEffect)((() => (aU.press = sU, () => {
        aU.press = null
      })));
      const [nU, MU] = (0, EU.useState)(!1), KU = tU(HU.hadFocus), VU = (0, EU.useRef)(null);
      (0, EU.useLayoutEffect)((() => {
        KU && VU.current && (VU.current.scrollTop = 0)
      }), [KU]);
      const bU = (0, vU.m)(((UU, pU) => eU(pU))) || KU,
        CU = () => {
          MU(!nU)
        };
      return (0, EU.useEffect)((() => {
        (0, AU.m)()
      }), []), (0, qU.jsxs)("div", {
        className: XU()("Onboarding", {
          OnboardingShort: KU
        }),
        children: [(0, qU.jsx)(DU.c, {
          children: cU("homePage:onboardingTitle")
        }), (0, qU.jsxs)("div", {
          className: "OnboardingBody",
          ref: VU,
          children: [HU.field, (0, qU.jsx)(YU, {
            moreOptions: nU,
            onToggleMoreOptions: CU,
            moreOptionsBelowPresets: !bU
          })]
        }), (0, qU.jsxs)("div", {
          className: "OnboardingFooter",
          children: [bU && (0, qU.jsx)(RU, {
            open: nU,
            onToggle: CU
          }), (0, qU.jsx)(hU.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: HU.busy,
            disabled: !HU.ready,
            onClick: HU.submit,
            children: cU("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  40021: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => dU
    });
    var EU = aU(2760),
      cU = aU(2056);
    const XU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(UU, pU) {
        UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
        for (const [EU, cU] of pU) this.pending.set(EU, cU);
        if (null !== this.timer) return;
        const aU = this.lastSentAt + 1100 - Date.now();
        aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const pU = Array.from(this.pending, (UU => {
          let [pU, aU] = UU;
          return {
            rX: pU,
            TX: aU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aU = ++this.sends;
        for (const {
            rX: cU
          }
          of pU) this.latestSend.set(cU, aU);
        const EU = UU => {
            for (const {
                rX: EU
              }
              of pU) this.latestSend.get(EU) === aU && (UU ? this.unsaved.delete(EU) : this.unsaved.set(EU, aU))
          },
          XU = this.heldWaiters;
        this.heldWaiters = [];
        const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
          HU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HU, dU]).then((UU => {
          let [pU, aU] = UU;
          return this.sendsInFlight--, pU && aU
        })), this.inFlight.then((UU => {
          for (const pU of XU) pU(UU)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(UU) {
        return [...this.unsaved.values()].some((pU => pU > UU))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function dU() {
      const UU = XU.sendCount;
      return {
        whenSaved: async () => {
          const pU = await XU.whenSaved();
          return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
        }
      }
    }

    function HU(UU, pU) {
      for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
      if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
      else
        for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
          rX: aU,
          TX: cU
        })
    }
  },
  40018: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      d: () => hU,
      f: () => KU,
      i: () => MU
    });
    var EU = aU(434),
      cU = aU(1641),
      XU = aU(1577),
      dU = aU(1484),
      HU = aU(2476);
    const sU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function hU(UU) {
      return sU[UU]
    }

    function DU(UU) {
      return (0, HU.b)(UU) ? "outdated" : UU instanceof EU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function vU(UU, pU, aU) {
      return (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${XU.clientSideServerUrls.indexUrl}${pU}`, aU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", pU, UU), {
        outcome: "failed",
        failure: DU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function nU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function MU(UU) {
      const pU = await vU(UU, "/index/name/random", {});
      return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
        outcome: "changed",
        name: pU.name
      })
    }
    async function KU(UU, pU) {
      const aU = await vU(UU, "/index/name/update", {
        name: pU
      });
      return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(pU), {
        outcome: "changed",
        name: pU
      })
    }

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EU = 1 === pU ? 1 : 10 ** (pU - 1),
        XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
      return `${UU.slice(0,cU.g-pU)}${XU}`
    }
    const bU = [1, 2, 3, 4];
    async function CU(UU, pU) {
      const aU = await KU(UU, pU);
      if ("taken" !== aU.outcome) return aU;
      for (const EU of bU) {
        const aU = VU(pU, EU),
          cU = await KU(UU, aU);
        if ("taken" !== cU.outcome) return cU
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);