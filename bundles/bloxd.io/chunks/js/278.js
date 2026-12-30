export const id = 278;
export const ids = [278];
export const modules = {
  42924: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      isMoreOptionsInFooter: () => Wm,
      isOnboardingShort: () => Om,
      showOnboardingPopup: () => fm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1568),
      Pm = Um(1814),
      Lm = Um(3067),
      Fm = Um(1946),
      hm = Um(1585),
      bm = Um(1140),
      am = Um(7348),
      km = Um(2061),
      Rm = Um(151),
      lm = Um(2052),
      Im = Um(3741),
      Nm = Um(1385),
      sm = Um(39739),
      pm = Um(3734),
      Mm = Um(3135),
      Km = Um(1376),
      Qm = Um(1844),
      qm = Um(1361);
    const cm = "OnboardingMorePanel";

    function Xm(mm) {
      let {
        open: Hm,
        onToggle: Um
      } = mm;
      const {
        t: dm
      } = (0, Dm.I)();
      return (0, qm.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Hm,
        "aria-controls": Hm ? cm : void 0,
        onClick: () => {
          Hm || (0, am.k)("more"), Um()
        },
        children: [dm("homePage:onboardingMoreOptions"), (0, qm.jsx)(Qm.d, {
          name: Hm ? "caret-up" : "caret-down"
        })]
      })
    }
    const tm = Object.entries(km.c).filter((mm => {
      let [, Hm] = mm;
      return "default" === Hm.cosmeticPack
    }));

    function jm(mm) {
      return lm.c.default.colourGroups[mm].colours.map(((mm, Hm) => {
        let {
          rbg: Um,
          order: dm
        } = mm;
        return {
          rbg: Um,
          order: dm,
          index: Hm
        }
      })).sort(((mm, Hm) => mm.order - Hm.order))
    }
    const Zm = jm("eyes"),
      Cm = jm("skin");

    function nm(mm, Hm) {
      var Um;
      if (void 0 === Hm || "default" !== (null === (Um = (0, Im.i)(mm, Hm)) || void 0 === Um ? void 0 : Um.cosmeticPack)) return null;
      const dm = (0, Im.f)(Hm);
      return dm && [dm[0], Number(dm[1])]
    }

    function om(mm, Hm, Um) {
      return `${mm}_${Hm}_${Um}`
    }

    function zm(mm) {
      let {
        label: Hm,
        colours: Um,
        picked: dm,
        onPick: xm
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)();
      return (0, qm.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, qm.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Hm
        }), (0, qm.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Hm,
          children: Um.map(((mm, Hm) => {
            let {
              rbg: Um,
              index: Dm
            } = mm;
            return (0, qm.jsx)("button", {
              type: "button",
              className: Am()("OnboardingSwatch", {
                OnboardingSwatchSelected: Dm === dm
              }),
              style: {
                backgroundColor: `rgb(${Um.join(",")})`
              },
              role: "radio",
              "aria-checked": Dm === dm,
              "aria-label": Bm("homePage:onboardingColour", {
                number: Hm + 1
              }),
              onClick: () => {
                xm(Dm)
              }
            }, Dm)
          }))
        })]
      })
    }

    function Jm(mm) {
      let {
        moreOptions: Hm,
        onToggleMoreOptions: Um,
        moreOptionsBelowPresets: xm
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)(), {
        userContext: Pm,
        isUserContextUpdating: Lm
      } = (0, Km.e)(), [, Fm] = (0, dm.useReducer)((mm => mm + 1), 0), hm = (0, dm.useRef)({}), bm = (0, dm.useRef)(null), km = (0, dm.useRef)({}), lm = (0, Mm.b)(), Im = {
        ...Pm.getPlayerCosmetics(),
        ...bm.current
      }, Qm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        var mm;
        Hm && (null === (mm = Qm.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }))
      }), [Hm]);
      const jm = (mm, Hm) => {
          (0, sm.b)(mm, Object.entries(Hm)), lm.current ? Fm() : mm.publishUpdateIfCurrent()
        },
        Jm = function(mm) {
          let {
            isDefault: Hm = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Um = {
            ...!Lm && Pm.isLoggedIn() ? km.current : bm.current,
            ...mm
          };
          if (!Lm) return bm.current = null, km.current = {}, void jm(Pm, Um);
          bm.current = Um, Hm || (km.current = {
            ...km.current,
            ...mm
          }), Fm(), Nm.userContextManager.getCurrentUserContext().then((mm => {
            if (bm.current !== Um) return;
            bm.current = null;
            const Hm = km.current;
            km.current = {};
            const dm = mm.isLoggedIn() ? Hm : Um;
            0 !== Object.keys(dm).length ? jm(mm, dm) : lm.current && Fm()
          })).catch((mm => {
            console.warn("Couldn't put on the onboarding look held for the account", mm), bm.current === Um && (bm.current = null, km.current = {}, lm.current && Fm())
          }))
        },
        um = (0, dm.useRef)(!1);
      (0, dm.useEffect)((() => {
        um.current || (um.current = !0, !Lm && Pm.isLoggedIn() || Jm((0, Rm.Rb)(tm)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, dm.useEffect)((() => () => {
        Pm.publishUpdateIfCurrent()
      }), [Pm]);
      const Tm = nm("eyes", Im.eyes),
        em = nm("skin", Im.skin);
      return (0, qm.jsxs)(qm.Fragment, {
        children: [(0, qm.jsx)("div", {
          className: "OnboardingPresets",
          children: tm.map(((mm, Hm) => {
            let [Um, {
              cosmetics: dm
            }] = mm;
            const xm = function(mm, Hm) {
              return Object.entries(Hm).every((Hm => {
                let [Um, dm] = Hm;
                return "skin" === Um || ("eyes" === Um ? (null === (xm = nm("eyes", mm.eyes)) || void 0 === xm ? void 0 : xm[0]) === (null === (Am = nm("eyes", dm)) || void 0 === Am ? void 0 : Am[0]) : mm[Um] === dm);
                var xm, Am
              }))
            }(Im, dm);
            return (0, qm.jsx)("button", {
              type: "button",
              className: Am()("OnboardingPreset", {
                OnboardingPresetSelected: xm
              }),
              "aria-label": Bm("homePage:onboardingPreset", {
                number: Hm + 1
              }),
              "aria-pressed": xm,
              onClick: () => {
                (0, am.k)(`preset.${Um}`);
                const {
                  eyes: mm,
                  skin: Hm
                } = hm.current;
                Jm({
                  ...dm,
                  ...void 0 !== mm && {
                    eyes: om("eyes", nm("eyes", dm.eyes)[0], mm)
                  },
                  ...void 0 !== Hm && {
                    skin: om("skin", "0", Hm)
                  }
                })
              },
              children: (0, qm.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Um}_preview.png)`
                }
              })
            }, Um)
          }))
        }), xm && (0, qm.jsx)(Xm, {
          open: Hm,
          onToggle: Um
        }), Hm && (0, qm.jsxs)("div", {
          ref: Qm,
          id: cm,
          className: "OnboardingMore",
          children: [(0, qm.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, qm.jsx)(pm.c, {
              cosmetics: Im
            })
          }), (0, qm.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, qm.jsx)(zm, {
              label: Bm("homePage:onboardingEyeColour"),
              colours: Zm,
              picked: null === Tm || void 0 === Tm ? void 0 : Tm[1],
              onPick: mm => {
                var Hm;
                (0, am.k)("eyes"), hm.current.eyes = mm, Jm({
                  eyes: om("eyes", null !== (Hm = null === Tm || void 0 === Tm ? void 0 : Tm[0]) && void 0 !== Hm ? Hm : "0", mm)
                })
              }
            }), (0, qm.jsx)(zm, {
              label: Bm("homePage:onboardingSkinColour"),
              colours: Cm,
              picked: null === em || void 0 === em ? void 0 : em[1],
              onPick: mm => {
                (0, am.k)("skin"), hm.current.skin = mm, Jm({
                  skin: om("skin", "0", mm)
                })
              }
            })]
          })]
        })]
      })
    }
    var um = Um(825),
      Tm = Um(3047);

    function em(mm) {
      let {
        disabled: Hm,
        loading: Um,
        onPress: dm,
        held: xm
      } = mm;
      const {
        t: Bm
      } = (0, Dm.I)();
      return (0, qm.jsxs)("div", {
        className: Am()("OnboardingSignIn", {
          OnboardingSignInHeld: xm
        }),
        "aria-hidden": xm || void 0,
        children: [(0, qm.jsx)(Qm.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, qm.jsx)("div", {
          className: "OnboardingSignInText",
          children: Bm("appPrompts:signInTitleOptional")
        }), (0, qm.jsx)(Fm.d, {
          className: "OnboardingSignInButton",
          disabled: Hm || xm,
          loading: Um,
          onClick: dm,
          children: Bm("appPrompts:signInAction")
        })]
      })
    }
    var Sm = Um(1533),
      rm = Um(14),
      gm = Um(39733),
      ym = Um(1957),
      Em = Um(2317);

    function Vm(mm) {
      const {
        t: Hm
      } = (0, Dm.I)(), {
        userContext: Um,
        isUserContextUpdating: xm
      } = (0, Km.e)(), Am = xm ? null : Um.getPlayerName(), Bm = (0, dm.useRef)(null), [Pm, Lm] = (0, dm.useState)((() => null === Am ? (0, Sm.f)() : null)), [hm, bm] = (0, dm.useState)(null), [km, Rm] = (0, dm.useState)(!1), [lm, Im] = (0, dm.useState)(!1), Nm = (0, dm.useRef)("Gh"), sm = (0, Mm.b)(), pm = (0, dm.useRef)(null !== Pm), cm = (0, dm.useRef)(!1), Xm = (0, dm.useRef)(null), tm = null !== Pm && void 0 !== Pm ? Pm : Am, jm = (0, dm.useRef)(null), Zm = mm => {
        Bm.current && (Bm.current.value = mm), Lm(mm)
      }, Cm = (0, dm.useRef)(!1);
      (0, dm.useEffect)((() => {
        var mm, Hm;
        !lm && Cm.current && (Cm.current = !1, null === (mm = Bm.current) || void 0 === mm || mm.focus(), null === (Hm = Bm.current) || void 0 === Hm || Hm.select())
      }), [lm]);
      const nm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        var mm;
        null !== hm && (null === (mm = nm.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }))
      }), [hm]);
      const om = (mm, Hm) => {
        const Um = document.activeElement === Bm.current || Cm.current;
        Im(!0), bm(null), mm.then((mm => {
          sm.current && (Im(!1), Cm.current = Um, Hm(mm))
        }))
      };
      (0, dm.useEffect)((() => {
        var mm, Hm;
        rm.d.get("isTouchScreen") || (null === (mm = Bm.current) || void 0 === mm || mm.focus(), null === (Hm = Bm.current) || void 0 === Hm || Hm.select())
      }), []);
      const zm = () => {
          (0, am.n)(Nm.current), mm()
        },
        Jm = (mm, Hm) => {
          var Um, dm;
          if (Xm.current === mm) return Nm.current = null !== (Um = null === (dm = jm.current) || void 0 === dm ? void 0 : dm.outcome) && void 0 !== Um ? Um : "Gh", void zm();
          Xm.current = mm, bm(Hm)
        },
        um = mm => "refused" === mm.outcome ? mm.message : Hm((0, gm.h)(mm.failure)),
        Tm = mm => !(mm.length >= Sm.i) && (bm({
          kind: "error",
          message: Hm("homePage:changeNameMinLengthError", {
            length: Sm.i
          })
        }), !0),
        em = mm => {
          var dm, xm, Dm;
          mm.toLowerCase() !== (null === (dm = null !== (xm = null === (Dm = jm.current) || void 0 === Dm ? void 0 : Dm.name) && void 0 !== xm ? xm : Am) || void 0 === dm ? void 0 : dm.toLowerCase()) ? Tm(mm) || om((0, gm.d)(Um, mm), (Um => {
            "taken" !== Um.outcome ? "refused" !== Um.outcome && "failed" !== Um.outcome ? Um.name !== mm ? (Nm.current = "suffixed", jm.current = {
              name: Um.name,
              outcome: Nm.current
            }, Zm(Um.name), bm({
              kind: "suffixed",
              taken: mm,
              name: Um.name
            })) : zm() : Jm(mm, {
              kind: "error",
              message: um(Um)
            }) : Jm(mm, {
              kind: "error",
              message: Hm("homePage:onboardingNameAllTaken")
            })
          })) : zm()
        };
      (0, dm.useEffect)((() => {
        if (!lm || null !== Am || !cm.current) return;
        const mm = setTimeout((() => {
          cm.current = !1, Im(!1), Jm(tm, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(mm)
        }
      }), [lm, Am]), (0, dm.useEffect)((() => {
        if (null === Am) return;
        const mm = pm.current && "Gh" === Nm.current && Um.isLoggedIn();
        pm.current = !1, Xm.current = null, "noAccount" === (null === hm || void 0 === hm ? void 0 : hm.kind) && bm(null), mm && Zm(Am), cm.current && (cm.current = !1, Im(!1), em(mm ? Am : tm))
      }), [Am]);
      const Vm = "error" === (null === hm || void 0 === hm ? void 0 : hm.kind) ? hm.message : "noAccount" === (null === hm || void 0 === hm ? void 0 : hm.kind) ? Hm("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, qm.jsxs)("div", {
          className: "OnboardingNameField",
          ref: nm,
          onFocus: mm => {
            mm.target === Bm.current && Rm(!0)
          },
          children: [(0, qm.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Hm("general:name")
          }), null === tm && (0, qm.jsx)(ym.e, {}), null !== tm && (0, qm.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, qm.jsx)(Em.b, {
              className: "OnboardingNameInput",
              ariaLabel: Hm("general:name"),
              maxLength: Sm.h,
              defaultValue: tm,
              domRef: Bm,
              forcedText: lm ? tm : null,
              onEnter: () => {
                var mm;
                null === (mm = Bm.current) || void 0 === mm || mm.blur()
              },
              onValueChange: mm => {
                const Um = (0, Sm.p)(mm);
                Um !== mm && Bm.current && (Bm.current.value = Um), bm(Um !== mm ? {
                  kind: "error",
                  message: Hm("homePage:nameCharacters")
                } : null), Um !== tm && (Nm.current = "changed"), Lm(Um)
              }
            }), (0, qm.jsx)(Fm.d, {
              className: "OnboardingRandomName",
              ariaLabel: Hm("homePage:onboardingRandomName"),
              disabled: lm,
              onClick: () => {
                (() => {
                  if (bm(null), null === Am || Um.isLoggedIn()) return Zm((0, Sm.f)()), void(Nm.current = "rolled");
                  om((0, gm.m)(Um), (mm => {
                    var Hm, dm;
                    if ("refused" === mm.outcome || "failed" === mm.outcome) return Zm(Um.getPlayerName()), Nm.current = null !== (Hm = null === (dm = jm.current) || void 0 === dm ? void 0 : dm.outcome) && void 0 !== Hm ? Hm : "Gh", void bm({
                      kind: "error",
                      message: um(mm)
                    });
                    Nm.current = "rolled", jm.current = {
                      name: mm.name,
                      outcome: "rolled"
                    }, Zm(mm.name)
                  }))
                })()
              },
              children: (0, qm.jsx)(Qm.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hm || void 0 === hm ? void 0 : hm.kind) && (0, qm.jsx)("div", {
            className: "OnboardingNameNote",
            children: Hm("homePage:onboardingNameSuffixed", {
              taken: hm.taken,
              name: hm.name
            })
          }), null !== Vm && (0, qm.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Vm
          })]
        }),
        submit: () => {
          if (!lm && null !== tm) {
            if (null === Am) {
              if (Tm(tm)) return;
              return Cm.current = document.activeElement === Bm.current, cm.current = !0, Im(!0), void bm(null)
            }
            em(tm)
          }
        },
        busy: lm,
        ready: null !== tm,
        hadFocus: km
      }
    }

    function Wm(mm) {
      return mm < 500
    }

    function Om(mm) {
      return mm < 320
    }

    function fm() {
      const mm = {
          finished: !1,
          signIn: !1
        },
        Hm = {
          press: null
        };
      return Pm.NotificationProvider.showCustomPopup({
        body: Um => (0, qm.jsx)(Gm, {
          onFinish: Hm => {
            mm.finished || ((0, am.h)(), Hm && (0, am.t)(), mm.finished = !0, mm.signIn = Hm, Um())
          },
          doneRef: Hm
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var mm;
          null === (mm = Hm.press) || void 0 === mm || mm.call(Hm)
        },
        onClose: () => {
          mm.finished || (0, am.e)(), mm.signIn && (0, Lm.e)()
        }
      })
    }

    function Gm(mm) {
      let {
        onFinish: Hm,
        doneRef: Um
      } = mm;
      const {
        t: xm
      } = (0, Dm.I)(), [Pm, Lm] = (0, dm.useState)(!1), km = (0, dm.useRef)(!1), Rm = Vm((() => {
        Hm(km.current)
      })), lm = mm => {
        km.current = mm, Lm(mm), Rm.submit()
      };
      (0, dm.useEffect)((() => {
        !Rm.busy && Pm && Lm(!1)
      }), [Rm.busy, Pm]);
      const Im = Rm.busy ? Pm ? "signIn" : "done" : null,
        Nm = mm => ({
          loading: Im === mm,
          disabled: !Rm.ready || null !== Im && Im !== mm
        }),
        sm = Rm.ready && !Rm.busy ? () => {
          lm(!1)
        } : null,
        pm = function() {
          const mm = "one_screen_signin" === um.d.onboarding_popup_v1,
            [Hm, Um] = (0, dm.useState)(null),
            xm = (0, Mm.b)();
          (0, dm.useEffect)((() => {
            mm && (0, Tm.f)().then((mm => {
              xm.current && Um(mm)
            }))
          }), [mm, xm]);
          const {
            userContext: Am,
            isUserContextUpdating: Dm
          } = (0, Km.e)(), [Bm, Pm] = (0, dm.useState)(!Dm);
          (0, dm.useEffect)((() => {
            Dm || Pm(!0)
          }), [Dm]);
          const Lm = Bm && Am.isLoggedIn(),
            Fm = mm && !0 === Hm && Bm && !Lm,
            hm = mm && !1 !== Hm && !Lm && (null === Hm || !Bm),
            bm = (0, dm.useRef)(!1);
          return (0, dm.useEffect)((() => {
            Fm && !bm.current && (bm.current = !0, (0, am.s)())
          }), [Fm]), Fm ? "shown" : hm ? "held" : null
        }();
      (0, dm.useEffect)((() => (Um.press = sm, () => {
        Um.press = null
      })));
      const [Qm, cm] = (0, dm.useState)(!1), tm = function(mm) {
        const [Hm, Um] = (0, dm.useState)(!1);
        return (0, dm.useLayoutEffect)((() => {
          if (mm) return (0, Bm.d)((mm => {
            let {
              height: Hm
            } = mm;
            Um(Om(Hm))
          }))
        }), [mm]), mm && Hm
      }(Rm.hadFocus), jm = (0, dm.useRef)(null);
      (0, dm.useLayoutEffect)((() => {
        tm && jm.current && (jm.current.scrollTop = 0)
      }), [tm]);
      const Zm = (0, bm.l)(((mm, Hm) => Wm(Hm))) || tm,
        Cm = () => {
          cm(!Qm)
        };
      return (0, dm.useEffect)((() => {
        (0, am.r)()
      }), []), (0, qm.jsxs)("div", {
        className: Am()("Onboarding", {
          OnboardingShort: tm
        }),
        children: [(0, qm.jsx)(hm.b, {
          children: xm("homePage:onboardingTitle")
        }), (0, qm.jsxs)("div", {
          className: "OnboardingBody",
          ref: jm,
          children: [Rm.field, null !== pm && (0, qm.jsx)(em, {
            ...Nm("signIn"),
            onPress: () => {
              lm(!0)
            },
            held: "held" === pm
          }), (0, qm.jsx)(Jm, {
            moreOptions: Qm,
            onToggleMoreOptions: Cm,
            moreOptionsBelowPresets: !Zm
          })]
        }), (0, qm.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Zm && (0, qm.jsx)(Xm, {
            open: Qm,
            onToggle: Cm
          }), (0, qm.jsx)(Fm.h, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Nm("done"),
            onClick: () => {
              lm(!1)
            },
            children: xm("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39739: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Dm
    });
    var dm = Um(2704),
      xm = Um(1988);
    const Am = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, Hm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [dm, xm] of Hm) this.pending.set(dm, xm);
        if (null !== this.timer) return;
        const Um = this.lastSentAt + 1100 - Date.now();
        Um <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Um), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const Hm = Array.from(this.pending, (mm => {
          let [Hm, Um] = mm;
          return {
            Hx: Hm,
            Ux: Um
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Um = ++this.sends;
        for (const {
            Hx: xm
          }
          of Hm) this.latestSend.set(xm, Um);
        const dm = mm => {
            for (const {
                Hx: dm
              }
              of Hm) this.latestSend.get(dm) === Um && (mm ? this.unsaved.delete(dm) : this.unsaved.set(dm, Um))
          },
          Am = this.heldWaiters;
        this.heldWaiters = [];
        const Dm = xm.d.updateCosmetics(mm, Hm).then((() => (dm(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), dm(!1), !1))),
          Bm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Bm, Dm]).then((mm => {
          let [Hm, Um] = mm;
          return this.sendsInFlight--, Hm && Um
        })), this.inFlight.then((mm => {
          for (const Hm of Am) Hm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((Hm => Hm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function Dm() {
      const mm = Am.sendCount;
      return {
        whenSaved: async () => {
          const Hm = await Am.whenSaved();
          return Am.failedSince(mm) ? "failed" : Hm ? "saved" : "unsaved"
        }
      }
    }

    function Bm(mm, Hm) {
      for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
      if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
      else
        for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
          Hx: Um,
          Ux: xm
        })
    }
  },
  39733: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Nm,
      h: () => Lm,
      j: () => Rm,
      m: () => km
    });
    var dm = Um(454),
      xm = Um(1533),
      Am = Um(1478),
      Dm = Um(1385),
      Bm = Um(2431);
    const Pm = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lm(mm) {
      return Pm[mm]
    }

    function Fm(mm) {
      return (0, Bm.b)(mm) ? "outdated" : mm instanceof dm.b ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function hm(mm, Hm, Um) {
      return (0, Dm.postJsonWithMetricsCookiesAndJsonResponse)(`${Am.clientSideServerUrls.indexUrl}${Hm}`, Um, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", Hm, mm), {
        outcome: "failed",
        failure: Fm(mm)
      })))
    }

    function bm(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function am(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function km(mm) {
      const Hm = await hm(mm, "/index/name/random", {});
      return bm(Hm) ? Hm : "err" in Hm ? am(Hm.err) : (mm.setPlayerName(Hm.name), {
        outcome: "changed",
        name: Hm.name
      })
    }
    async function Rm(mm, Hm) {
      const Um = await hm(mm, "/index/name/update", {
        name: Hm
      });
      return bm(Um) ? Um : "err" in Um ? am(Um.err) : Um.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(Hm), {
        outcome: "changed",
        name: Hm
      })
    }

    function lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dm = 1 === Hm ? 1 : 10 ** (Hm - 1),
        Am = String(dm + Math.floor(Um() * (10 ** Hm - dm)));
      return `${mm.slice(0,xm.h-Hm)}${Am}`
    }
    const Im = [1, 2, 3, 4];
    async function Nm(mm, Hm) {
      const Um = await Rm(mm, Hm);
      if ("taken" !== Um.outcome) return Um;
      for (const dm of Im) {
        const Um = lm(Hm, dm),
          xm = await Rm(mm, Um);
        if ("taken" !== xm.outcome) return xm
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);