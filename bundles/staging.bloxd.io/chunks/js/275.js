export const id = 275;
export const ids = [275];
export const modules = {
  42089: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      isMoreOptionsInFooter: () => bi,
      isOnboardingShort: () => Ji,
      showOnboardingPopup: () => wi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1578),
      Gi = Ui(1803),
      Ii = Ui(2958),
      vi = Ui(1939),
      Si = Ui(1590),
      Pi = Ui(1148),
      Di = Ui(7020),
      Zi = Ui(2067),
      Xi = Ui(171),
      Qi = Ui(2059),
      zi = Ui(3307),
      Yi = Ui(1399),
      di = Ui(38983),
      si = Ui(4460),
      Oi = Ui(3028),
      ti = Ui(1397),
      Ti = Ui(1845),
      qi = Ui(1366);
    const gi = "OnboardingMorePanel";

    function ri(ii) {
      let {
        open: ui,
        onToggle: Ui
      } = ii;
      const {
        t: ei
      } = (0, mi.H)();
      return (0, qi.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ui,
        "aria-controls": ui ? gi : void 0,
        onClick: () => {
          ui || (0, Di.l)("more"), Ui()
        },
        children: [ei("homePage:onboardingMoreOptions"), (0, qi.jsx)(Ti.e, {
          name: ui ? "caret-up" : "caret-down"
        })]
      })
    }
    const ki = Object.entries(Zi.b).filter((ii => {
      let [, ui] = ii;
      return "default" === ui.cosmeticPack
    }));

    function ji(ii) {
      return Qi.d.default.colourGroups[ii].colours.map(((ii, ui) => {
        let {
          rbg: Ui,
          order: ei
        } = ii;
        return {
          rbg: Ui,
          order: ei,
          index: ui
        }
      })).sort(((ii, ui) => ii.order - ui.order))
    }
    const ni = ji("eyes"),
      Vi = ji("skin");

    function Hi(ii, ui) {
      var Ui;
      if (void 0 === ui || "default" !== (null === (Ui = (0, zi.i)(ii, ui)) || void 0 === Ui ? void 0 : Ui.cosmeticPack)) return null;
      const ei = (0, zi.g)(ui);
      return ei && [ei[0], Number(ei[1])]
    }

    function Ei(ii, ui, Ui) {
      return `${ii}_${ui}_${Ui}`
    }

    function fi(ii) {
      let {
        label: ui,
        colours: Ui,
        picked: ei,
        onPick: Ri
      } = ii;
      const {
        t: li
      } = (0, mi.H)();
      return (0, qi.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, qi.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ui
        }), (0, qi.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ui,
          children: Ui.map(((ii, ui) => {
            let {
              rbg: Ui,
              index: mi
            } = ii;
            return (0, qi.jsx)("button", {
              type: "button",
              className: Wi()("OnboardingSwatch", {
                OnboardingSwatchSelected: mi === ei
              }),
              style: {
                backgroundColor: `rgb(${Ui.join(",")})`
              },
              role: "radio",
              "aria-checked": mi === ei,
              "aria-label": li("homePage:onboardingColour", {
                number: ui + 1
              }),
              onClick: () => {
                Ri(mi)
              }
            }, mi)
          }))
        })]
      })
    }

    function Ni(ii) {
      let {
        moreOptions: ui,
        onToggleMoreOptions: Ui,
        moreOptionsBelowPresets: Ri
      } = ii;
      const {
        t: li
      } = (0, mi.H)(), {
        userContext: Gi,
        isUserContextUpdating: Ii
      } = (0, ti.d)(), [, vi] = (0, ei.useReducer)((ii => ii + 1), 0), Si = (0, ei.useRef)({}), Pi = (0, ei.useRef)(null), Zi = (0, ei.useRef)({}), Qi = (0, Oi.d)(), zi = {
        ...Gi.getPlayerCosmetics(),
        ...Pi.current
      }, Ti = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        var ii;
        ui && (null === (ii = Ti.current) || void 0 === ii || ii.scrollIntoView({
          block: "nearest"
        }))
      }), [ui]);
      const ji = (ii, ui) => {
          (0, di.e)(ii, Object.entries(ui)), Qi.current ? vi() : ii.publishUpdateIfCurrent()
        },
        Ni = function(ii) {
          let {
            isDefault: ui = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ui = {
            ...!Ii && Gi.isLoggedIn() ? Zi.current : Pi.current,
            ...ii
          };
          if (!Ii) return Pi.current = null, Zi.current = {}, void ji(Gi, Ui);
          Pi.current = Ui, ui || (Zi.current = {
            ...Zi.current,
            ...ii
          }), vi(), Yi.userContextManager.getCurrentUserContext().then((ii => {
            if (Pi.current !== Ui) return;
            Pi.current = null;
            const ui = Zi.current;
            Zi.current = {};
            const ei = ii.isLoggedIn() ? ui : Ui;
            0 !== Object.keys(ei).length ? ji(ii, ei) : Qi.current && vi()
          })).catch((ii => {
            console.warn("Couldn't put on the onboarding look held for the account", ii), Pi.current === Ui && (Pi.current = null, Zi.current = {}, Qi.current && vi())
          }))
        },
        yi = (0, ei.useRef)(!1);
      (0, ei.useEffect)((() => {
        yi.current || (yi.current = !0, !Ii && Gi.isLoggedIn() || Ni((0, Xi.Yb)(ki)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, ei.useEffect)((() => () => {
        Gi.publishUpdateIfCurrent()
      }), [Gi]);
      const Ki = Hi("eyes", zi.eyes),
        ci = Hi("skin", zi.skin);
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)("div", {
          className: "OnboardingPresets",
          children: ki.map(((ii, ui) => {
            let [Ui, {
              cosmetics: ei
            }] = ii;
            const Ri = function(ii, ui) {
              return Object.entries(ui).every((ui => {
                let [Ui, ei] = ui;
                return "skin" === Ui || ("eyes" === Ui ? (null === (Ri = Hi("eyes", ii.eyes)) || void 0 === Ri ? void 0 : Ri[0]) === (null === (Wi = Hi("eyes", ei)) || void 0 === Wi ? void 0 : Wi[0]) : ii[Ui] === ei);
                var Ri, Wi
              }))
            }(zi, ei);
            return (0, qi.jsx)("button", {
              type: "button",
              className: Wi()("OnboardingPreset", {
                OnboardingPresetSelected: Ri
              }),
              "aria-label": li("homePage:onboardingPreset", {
                number: ui + 1
              }),
              "aria-pressed": Ri,
              onClick: () => {
                (0, Di.l)(`preset.${Ui}`);
                const {
                  eyes: ii,
                  skin: ui
                } = Si.current;
                Ni({
                  ...ei,
                  ...void 0 !== ii && {
                    eyes: Ei("eyes", Hi("eyes", ei.eyes)[0], ii)
                  },
                  ...void 0 !== ui && {
                    skin: Ei("skin", "0", ui)
                  }
                })
              },
              children: (0, qi.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Ui}_preview.png)`
                }
              })
            }, Ui)
          }))
        }), Ri && (0, qi.jsx)(ri, {
          open: ui,
          onToggle: Ui
        }), ui && (0, qi.jsxs)("div", {
          ref: Ti,
          id: gi,
          className: "OnboardingMore",
          children: [(0, qi.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, qi.jsx)(si.b, {
              cosmetics: zi
            })
          }), (0, qi.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, qi.jsx)(fi, {
              label: li("homePage:onboardingEyeColour"),
              colours: ni,
              picked: null === Ki || void 0 === Ki ? void 0 : Ki[1],
              onPick: ii => {
                var ui;
                (0, Di.l)("eyes"), Si.current.eyes = ii, Ni({
                  eyes: Ei("eyes", null !== (ui = null === Ki || void 0 === Ki ? void 0 : Ki[0]) && void 0 !== ui ? ui : "0", ii)
                })
              }
            }), (0, qi.jsx)(fi, {
              label: li("homePage:onboardingSkinColour"),
              colours: Vi,
              picked: null === ci || void 0 === ci ? void 0 : ci[1],
              onPick: ii => {
                (0, Di.l)("skin"), Si.current.skin = ii, Ni({
                  skin: Ei("skin", "0", ii)
                })
              }
            })]
          })]
        })]
      })
    }
    var yi = Ui(812),
      Ki = Ui(2931);

    function ci(ii) {
      let {
        disabled: ui,
        loading: Ui,
        onPress: ei,
        held: Ri
      } = ii;
      const {
        t: li
      } = (0, mi.H)();
      return (0, qi.jsxs)("div", {
        className: Wi()("OnboardingSignIn", {
          OnboardingSignInHeld: Ri
        }),
        "aria-hidden": Ri || void 0,
        children: [(0, qi.jsx)(Ti.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, qi.jsx)("div", {
          className: "OnboardingSignInText",
          children: li("appPrompts:signInTitleOptional")
        }), (0, qi.jsx)(vi.e, {
          className: "OnboardingSignInButton",
          disabled: ui || Ri,
          loading: Ui,
          onClick: ei,
          children: li("appPrompts:signInAction")
        })]
      })
    }
    var oi = Ui(1545),
      Fi = Ui(22),
      xi = Ui(38974),
      ai = Ui(1956),
      Ai = Ui(2304);

    function Mi(ii) {
      const {
        t: ui
      } = (0, mi.H)(), {
        userContext: Ui,
        isUserContextUpdating: Ri
      } = (0, ti.d)(), Wi = Ri ? null : Ui.getPlayerName(), li = (0, ei.useRef)(null), [Gi, Ii] = (0, ei.useState)((() => null === Wi ? (0, oi.h)() : null)), [Si, Pi] = (0, ei.useState)(null), [Zi, Xi] = (0, ei.useState)(!1), [Qi, zi] = (0, ei.useState)(!1), Yi = (0, ei.useRef)("OS"), di = (0, Oi.d)(), si = (0, ei.useRef)(null !== Gi), gi = (0, ei.useRef)(!1), ri = (0, ei.useRef)(null), ki = null !== Gi && void 0 !== Gi ? Gi : Wi, ji = (0, ei.useRef)(null), ni = ii => {
        li.current && (li.current.value = ii), Ii(ii)
      }, Vi = (0, ei.useRef)(!1);
      (0, ei.useEffect)((() => {
        var ii, ui;
        !Qi && Vi.current && (Vi.current = !1, null === (ii = li.current) || void 0 === ii || ii.focus(), null === (ui = li.current) || void 0 === ui || ui.select())
      }), [Qi]);
      const Hi = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        var ii;
        null !== Si && (null === (ii = Hi.current) || void 0 === ii || ii.scrollIntoView({
          block: "nearest"
        }))
      }), [Si]);
      const Ei = (ii, ui) => {
        const Ui = document.activeElement === li.current || Vi.current;
        zi(!0), Pi(null), ii.then((ii => {
          di.current && (zi(!1), Vi.current = Ui, ui(ii))
        }))
      };
      (0, ei.useEffect)((() => {
        var ii, ui;
        Fi.c.get("isTouchScreen") || (null === (ii = li.current) || void 0 === ii || ii.focus(), null === (ui = li.current) || void 0 === ui || ui.select())
      }), []);
      const fi = () => {
          (0, Di.m)(Yi.current), ii()
        },
        Ni = (ii, ui) => {
          var Ui, ei;
          if (ri.current === ii) return Yi.current = null !== (Ui = null === (ei = ji.current) || void 0 === ei ? void 0 : ei.outcome) && void 0 !== Ui ? Ui : "OS", void fi();
          ri.current = ii, Pi(ui)
        },
        yi = ii => "refused" === ii.outcome ? ii.message : ui((0, xi.i)(ii.failure)),
        Ki = ii => !(ii.length >= oi.m) && (Pi({
          kind: "error",
          message: ui("homePage:changeNameMinLengthError", {
            length: oi.m
          })
        }), !0),
        ci = ii => {
          var ei, Ri, mi;
          ii.toLowerCase() !== (null === (ei = null !== (Ri = null === (mi = ji.current) || void 0 === mi ? void 0 : mi.name) && void 0 !== Ri ? Ri : Wi) || void 0 === ei ? void 0 : ei.toLowerCase()) ? Ki(ii) || Ei((0, xi.e)(Ui, ii), (Ui => {
            "taken" !== Ui.outcome ? "refused" !== Ui.outcome && "failed" !== Ui.outcome ? Ui.name !== ii ? (Yi.current = "suffixed", ji.current = {
              name: Ui.name,
              outcome: Yi.current
            }, ni(Ui.name), Pi({
              kind: "suffixed",
              taken: ii,
              name: Ui.name
            })) : fi() : Ni(ii, {
              kind: "error",
              message: yi(Ui)
            }) : Ni(ii, {
              kind: "error",
              message: ui("homePage:onboardingNameAllTaken")
            })
          })) : fi()
        };
      (0, ei.useEffect)((() => {
        if (!Qi || null !== Wi || !gi.current) return;
        const ii = setTimeout((() => {
          gi.current = !1, zi(!1), Ni(ki, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ii)
        }
      }), [Qi, Wi]), (0, ei.useEffect)((() => {
        if (null === Wi) return;
        const ii = si.current && "OS" === Yi.current && Ui.isLoggedIn();
        si.current = !1, ri.current = null, "noAccount" === (null === Si || void 0 === Si ? void 0 : Si.kind) && Pi(null), ii && ni(Wi), gi.current && (gi.current = !1, zi(!1), ci(ii ? Wi : ki))
      }), [Wi]);
      const Mi = "error" === (null === Si || void 0 === Si ? void 0 : Si.kind) ? Si.message : "noAccount" === (null === Si || void 0 === Si ? void 0 : Si.kind) ? ui("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, qi.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Hi,
          onFocus: ii => {
            ii.target === li.current && Xi(!0)
          },
          children: [(0, qi.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ui("general:name")
          }), null === ki && (0, qi.jsx)(ai.e, {}), null !== ki && (0, qi.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, qi.jsx)(Ai.c, {
              className: "OnboardingNameInput",
              ariaLabel: ui("general:name"),
              maxLength: oi.k,
              defaultValue: ki,
              domRef: li,
              forcedText: Qi ? ki : null,
              onEnter: () => {
                var ii;
                null === (ii = li.current) || void 0 === ii || ii.blur()
              },
              onValueChange: ii => {
                const Ui = (0, oi.s)(ii);
                Ui !== ii && li.current && (li.current.value = Ui), Pi(Ui !== ii ? {
                  kind: "error",
                  message: ui("homePage:nameCharacters")
                } : null), Ui !== ki && (Yi.current = "changed"), Ii(Ui)
              }
            }), (0, qi.jsx)(vi.e, {
              className: "OnboardingRandomName",
              ariaLabel: ui("homePage:onboardingRandomName"),
              disabled: Qi,
              onClick: () => {
                (() => {
                  if (Pi(null), null === Wi || Ui.isLoggedIn()) return ni((0, oi.h)()), void(Yi.current = "rolled");
                  Ei((0, xi.n)(Ui), (ii => {
                    var ui, ei;
                    if ("refused" === ii.outcome || "failed" === ii.outcome) return ni(Ui.getPlayerName()), Yi.current = null !== (ui = null === (ei = ji.current) || void 0 === ei ? void 0 : ei.outcome) && void 0 !== ui ? ui : "OS", void Pi({
                      kind: "error",
                      message: yi(ii)
                    });
                    Yi.current = "rolled", ji.current = {
                      name: ii.name,
                      outcome: "rolled"
                    }, ni(ii.name)
                  }))
                })()
              },
              children: (0, qi.jsx)(Ti.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Si || void 0 === Si ? void 0 : Si.kind) && (0, qi.jsx)("div", {
            className: "OnboardingNameNote",
            children: ui("homePage:onboardingNameSuffixed", {
              taken: Si.taken,
              name: Si.name
            })
          }), null !== Mi && (0, qi.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Mi
          })]
        }),
        submit: () => {
          if (!Qi && null !== ki) {
            if (null === Wi) {
              if (Ki(ki)) return;
              return Vi.current = document.activeElement === li.current, gi.current = !0, zi(!0), void Pi(null)
            }
            ci(ki)
          }
        },
        busy: Qi,
        ready: null !== ki,
        hadFocus: Zi
      }
    }

    function bi(ii) {
      return ii < 500
    }

    function Ji(ii) {
      return ii < 320
    }

    function wi() {
      const ii = {
          finished: !1,
          signIn: !1
        },
        ui = {
          press: null
        };
      return Gi.NotificationProvider.showCustomPopup({
        body: Ui => (0, qi.jsx)(Bi, {
          onFinish: ui => {
            ii.finished || ((0, Di.h)(), ui && (0, Di.t)(), ii.finished = !0, ii.signIn = ui, Ui())
          },
          doneRef: ui
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ii;
          null === (ii = ui.press) || void 0 === ii || ii.call(ui)
        },
        onClose: () => {
          ii.finished || (0, Di.d)(), ii.signIn && (0, Ii.d)()
        }
      })
    }

    function Bi(ii) {
      let {
        onFinish: ui,
        doneRef: Ui
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), [Gi, Ii] = (0, ei.useState)(!1), Zi = (0, ei.useRef)(!1), Xi = Mi((() => {
        ui(Zi.current)
      })), Qi = ii => {
        Zi.current = ii, Ii(ii), Xi.submit()
      };
      (0, ei.useEffect)((() => {
        !Xi.busy && Gi && Ii(!1)
      }), [Xi.busy, Gi]);
      const zi = Xi.busy ? Gi ? "signIn" : "done" : null,
        Yi = ii => ({
          loading: zi === ii,
          disabled: !Xi.ready || null !== zi && zi !== ii
        }),
        di = Xi.ready && !Xi.busy ? () => {
          Qi(!1)
        } : null,
        si = function() {
          const ii = "one_screen_signin" === yi.c.onboarding_popup_v1,
            [ui, Ui] = (0, ei.useState)(null),
            Ri = (0, Oi.d)();
          (0, ei.useEffect)((() => {
            ii && (0, Ki.f)().then((ii => {
              Ri.current && Ui(ii)
            }))
          }), [ii, Ri]);
          const {
            userContext: Wi,
            isUserContextUpdating: mi
          } = (0, ti.d)(), [li, Gi] = (0, ei.useState)(!mi);
          (0, ei.useEffect)((() => {
            mi || Gi(!0)
          }), [mi]);
          const Ii = li && Wi.isLoggedIn(),
            vi = ii && !0 === ui && li && !Ii,
            Si = ii && !1 !== ui && !Ii && (null === ui || !li),
            Pi = (0, ei.useRef)(!1);
          return (0, ei.useEffect)((() => {
            vi && !Pi.current && (Pi.current = !0, (0, Di.q)())
          }), [vi]), vi ? "shown" : Si ? "held" : null
        }();
      (0, ei.useEffect)((() => (Ui.press = di, () => {
        Ui.press = null
      })));
      const [Ti, gi] = (0, ei.useState)(!1), ki = function(ii) {
        const [ui, Ui] = (0, ei.useState)(!1);
        return (0, ei.useLayoutEffect)((() => {
          if (ii) return (0, li.d)((ii => {
            let {
              height: ui
            } = ii;
            Ui(Ji(ui))
          }))
        }), [ii]), ii && ui
      }(Xi.hadFocus), ji = (0, ei.useRef)(null);
      (0, ei.useLayoutEffect)((() => {
        ki && ji.current && (ji.current.scrollTop = 0)
      }), [ki]);
      const ni = (0, Pi.n)(((ii, ui) => bi(ui))) || ki,
        Vi = () => {
          gi(!Ti)
        };
      return (0, ei.useEffect)((() => {
        (0, Di.n)()
      }), []), (0, qi.jsxs)("div", {
        className: Wi()("Onboarding", {
          OnboardingShort: ki
        }),
        children: [(0, qi.jsx)(Si.c, {
          children: Ri("homePage:onboardingTitle")
        }), (0, qi.jsxs)("div", {
          className: "OnboardingBody",
          ref: ji,
          children: [Xi.field, null !== si && (0, qi.jsx)(ci, {
            ...Yi("signIn"),
            onPress: () => {
              Qi(!0)
            },
            held: "held" === si
          }), (0, qi.jsx)(Ni, {
            moreOptions: Ti,
            onToggleMoreOptions: Vi,
            moreOptionsBelowPresets: !ni
          })]
        }), (0, qi.jsxs)("div", {
          className: "OnboardingFooter",
          children: [ni && (0, qi.jsx)(ri, {
            open: Ti,
            onToggle: Vi
          }), (0, qi.jsx)(vi.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Yi("done"),
            onClick: () => {
              Qi(!1)
            },
            children: Ri("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38983: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi
    });
    var ei = Ui(2616),
      Ri = Ui(1996);
    const Wi = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ii, ui) {
        ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
        for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
        if (null !== this.timer) return;
        const Ui = this.lastSentAt + 1100 - Date.now();
        Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ii) {
        const ui = Array.from(this.pending, (ii => {
          let [ui, Ui] = ii;
          return {
            lU: ui,
            GU: Ui
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ui = ++this.sends;
        for (const {
            lU: Ri
          }
          of ui) this.latestSend.set(Ri, Ui);
        const ei = ii => {
            for (const {
                lU: ei
              }
              of ui) this.latestSend.get(ei) === Ui && (ii ? this.unsaved.delete(ei) : this.unsaved.set(ei, Ui))
          },
          Wi = this.heldWaiters;
        this.heldWaiters = [];
        const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
          li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
          let [ui, Ui] = ii;
          return this.sendsInFlight--, ui && Ui
        })), this.inFlight.then((ii => {
          for (const ui of Wi) ui(ii)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ii) {
        return [...this.unsaved.values()].some((ui => ui > ii))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ii => {
          this.heldWaiters.push(ii)
        }))
      }
    };

    function mi() {
      const ii = Wi.sendCount;
      return {
        whenSaved: async () => {
          const ui = await Wi.whenSaved();
          return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
        }
      }
    }

    function li(ii, ui) {
      for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
      if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
      else
        for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
          lU: Ui,
          GU: Ri
        })
    }
  },
  38974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Yi,
      i: () => Ii,
      l: () => Xi,
      n: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(1545),
      Wi = Ui(1478),
      mi = Ui(1399),
      li = Ui(2363);
    const Gi = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Ii(ii) {
      return Gi[ii]
    }

    function vi(ii) {
      return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
    }

    function Si(ii, ui, Ui) {
      return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
        retries: 3
      }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
        outcome: "failed",
        failure: vi(ii)
      })))
    }

    function Pi(ii) {
      return "outcome" in ii && "failed" === ii.outcome
    }

    function Di(ii) {
      return console.error("Error when trying to get with new name from DB", ii), {
        outcome: "refused",
        message: ii
      }
    }
    async function Zi(ii) {
      const ui = await Si(ii, "/index/name/random", {});
      return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
        outcome: "changed",
        name: ui.name
      })
    }
    async function Xi(ii, ui) {
      const Ui = await Si(ii, "/index/name/update", {
        name: ui
      });
      return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
        outcome: "taken"
      } : (ii.setPlayerName(ui), {
        outcome: "changed",
        name: ui
      })
    }

    function Qi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const ei = 1 === ui ? 1 : 10 ** (ui - 1),
        Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
      return `${ii.slice(0,Ri.k-ui)}${Wi}`
    }
    const zi = [1, 2, 3, 4];
    async function Yi(ii, ui) {
      const Ui = await Xi(ii, ui);
      if ("taken" !== Ui.outcome) return Ui;
      for (const ei of zi) {
        const Ui = Qi(ui, ei),
          Ri = await Xi(ii, Ui);
        if ("taken" !== Ri.outcome) return Ri
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);