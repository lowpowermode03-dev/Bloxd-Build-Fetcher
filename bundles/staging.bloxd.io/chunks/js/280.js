export const id = 280;
export const ids = [280];
export const modules = {
  42496: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      isMoreOptionsInFooter: () => lm,
      isOnboardingShort: () => Mm,
      showOnboardingPopup: () => im
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1546),
      Ym = Qm(1805),
      cm = Qm(1934),
      Km = Qm(1577),
      ym = Qm(1136),
      em = Qm(7385),
      Fm = Qm(2059),
      bm = Qm(135),
      Vm = Qm(2052),
      Dm = Qm(3765),
      um = Qm(1397),
      Pm = Qm(39441),
      tm = Qm(3758),
      Jm = Qm(3112),
      Am = Qm(1394),
      Zm = Qm(1835),
      km = Qm(1375);
    const om = "OnboardingMorePanel";

    function Sm(mm) {
      let {
        open: xm,
        onToggle: Qm
      } = mm;
      const {
        t: am
      } = (0, nm.A)();
      return (0, km.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": xm,
        "aria-controls": xm ? om : void 0,
        onClick: () => {
          xm || (0, em.e)("more"), Qm()
        },
        children: [am("homePage:onboardingMoreOptions"), (0, km.jsx)(Zm.d, {
          name: xm ? "caret-up" : "caret-down"
        })]
      })
    }
    const Tm = Object.entries(Fm.d).filter((mm => {
      let [, xm] = mm;
      return "default" === xm.cosmeticPack
    }));

    function rm(mm) {
      return Vm.e.default.colourGroups[mm].colours.map(((mm, xm) => {
        let {
          rbg: Qm,
          order: am
        } = mm;
        return {
          rbg: Qm,
          order: am,
          index: xm
        }
      })).sort(((mm, xm) => mm.order - xm.order))
    }
    const dm = rm("eyes"),
      sm = rm("skin");

    function Gm(mm, xm) {
      var Qm;
      if (void 0 === xm || "default" !== (null === (Qm = (0, Dm.f)(mm, xm)) || void 0 === Qm ? void 0 : Qm.cosmeticPack)) return null;
      const am = (0, Dm.d)(xm);
      return am && [am[0], Number(am[1])]
    }

    function fm(mm, xm, Qm) {
      return `${mm}_${xm}_${Qm}`
    }

    function hm(mm) {
      let {
        label: xm,
        colours: Qm,
        picked: am,
        onPick: Xm
      } = mm;
      const {
        t: gm
      } = (0, nm.A)();
      return (0, km.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, km.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: xm
        }), (0, km.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": xm,
          children: Qm.map(((mm, xm) => {
            let {
              rbg: Qm,
              index: nm
            } = mm;
            return (0, km.jsx)("button", {
              type: "button",
              className: Om()("OnboardingSwatch", {
                OnboardingSwatchSelected: nm === am
              }),
              style: {
                backgroundColor: `rgb(${Qm.join(",")})`
              },
              role: "radio",
              "aria-checked": nm === am,
              "aria-label": gm("homePage:onboardingColour", {
                number: xm + 1
              }),
              onClick: () => {
                Xm(nm)
              }
            }, nm)
          }))
        })]
      })
    }

    function Um(mm) {
      let {
        moreOptions: xm,
        onToggleMoreOptions: Qm,
        moreOptionsBelowPresets: Xm
      } = mm;
      const {
        t: gm
      } = (0, nm.A)(), {
        userContext: Ym,
        isUserContextUpdating: cm
      } = (0, Am.d)(), [, Km] = (0, am.useReducer)((mm => mm + 1), 0), ym = (0, am.useRef)({}), Fm = (0, am.useRef)(null), Vm = (0, am.useRef)({}), Dm = (0, Jm.d)(), Zm = {
        ...Ym.getPlayerCosmetics(),
        ...Fm.current
      }, rm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        var mm;
        xm && (null === (mm = rm.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }))
      }), [xm]);
      const Um = (mm, xm) => {
          (0, Pm.e)(mm, Object.entries(xm)), Dm.current ? Km() : mm.publishUpdateIfCurrent()
        },
        Nm = function(mm) {
          let {
            isDefault: xm = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Qm = {
            ...!cm && Ym.isLoggedIn() ? Vm.current : Fm.current,
            ...mm
          };
          if (!cm) return Fm.current = null, Vm.current = {}, void Um(Ym, Qm);
          Fm.current = Qm, xm || (Vm.current = {
            ...Vm.current,
            ...mm
          }), Km(), um.userContextManager.getCurrentUserContext().then((mm => {
            if (Fm.current !== Qm) return;
            Fm.current = null;
            const xm = Vm.current;
            Vm.current = {};
            const am = mm.isLoggedIn() ? xm : Qm;
            0 !== Object.keys(am).length ? Um(mm, am) : Dm.current && Km()
          })).catch((mm => {
            console.warn("Couldn't put on the onboarding look held for the account", mm), Fm.current === Qm && (Fm.current = null, Vm.current = {}, Dm.current && Km())
          }))
        },
        wm = (0, am.useRef)(!1);
      (0, am.useEffect)((() => {
        wm.current || (wm.current = !0, !cm && Ym.isLoggedIn() || Nm((0, bm.Jb)(Tm)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, am.useEffect)((() => () => {
        Ym.publishUpdateIfCurrent()
      }), [Ym]);
      const Im = Gm("eyes", Zm.eyes),
        Em = Gm("skin", Zm.skin);
      return (0, km.jsxs)(km.Fragment, {
        children: [(0, km.jsx)("div", {
          className: "OnboardingPresets",
          children: Tm.map(((mm, xm) => {
            let [Qm, {
              cosmetics: am
            }] = mm;
            const Xm = function(mm, xm) {
              return Object.entries(xm).every((xm => {
                let [Qm, am] = xm;
                return "skin" === Qm || ("eyes" === Qm ? (null === (Xm = Gm("eyes", mm.eyes)) || void 0 === Xm ? void 0 : Xm[0]) === (null === (Om = Gm("eyes", am)) || void 0 === Om ? void 0 : Om[0]) : mm[Qm] === am);
                var Xm, Om
              }))
            }(Zm, am);
            return (0, km.jsx)("button", {
              type: "button",
              className: Om()("OnboardingPreset", {
                OnboardingPresetSelected: Xm
              }),
              "aria-label": gm("homePage:onboardingPreset", {
                number: xm + 1
              }),
              "aria-pressed": Xm,
              onClick: () => {
                (0, em.e)(`preset.${Qm}`);
                const {
                  eyes: mm,
                  skin: xm
                } = ym.current;
                Nm({
                  ...am,
                  ...void 0 !== mm && {
                    eyes: fm("eyes", Gm("eyes", am.eyes)[0], mm)
                  },
                  ...void 0 !== xm && {
                    skin: fm("skin", "0", xm)
                  }
                })
              },
              children: (0, km.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Qm}_preview.png)`
                }
              })
            }, Qm)
          }))
        }), Xm && (0, km.jsx)(Sm, {
          open: xm,
          onToggle: Qm
        }), xm && (0, km.jsxs)("div", {
          ref: rm,
          id: om,
          className: "OnboardingMore",
          children: [(0, km.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, km.jsx)(tm.d, {
              cosmetics: Zm
            })
          }), (0, km.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, km.jsx)(hm, {
              label: gm("homePage:onboardingEyeColour"),
              colours: dm,
              picked: null === Im || void 0 === Im ? void 0 : Im[1],
              onPick: mm => {
                var xm;
                (0, em.e)("eyes"), ym.current.eyes = mm, Nm({
                  eyes: fm("eyes", null !== (xm = null === Im || void 0 === Im ? void 0 : Im[0]) && void 0 !== xm ? xm : "0", mm)
                })
              }
            }), (0, km.jsx)(hm, {
              label: gm("homePage:onboardingSkinColour"),
              colours: sm,
              picked: null === Em || void 0 === Em ? void 0 : Em[1],
              onPick: mm => {
                (0, em.e)("skin"), ym.current.skin = mm, Nm({
                  skin: fm("skin", "0", mm)
                })
              }
            })]
          })]
        })]
      })
    }
    var Nm = Qm(1518),
      wm = Qm(16),
      Im = Qm(39436),
      Em = Qm(1949),
      Bm = Qm(2307);

    function pm(mm) {
      const {
        t: xm
      } = (0, nm.A)(), {
        userContext: Qm,
        isUserContextUpdating: Xm
      } = (0, Am.d)(), Om = Xm ? null : Qm.getPlayerName(), gm = (0, am.useRef)(null), [Ym, Km] = (0, am.useState)((() => null === Om ? (0, Nm.f)() : null)), [ym, Fm] = (0, am.useState)(null), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(!1), Pm = (0, am.useRef)("RK"), tm = (0, Jm.d)(), om = (0, am.useRef)(null !== Ym), Sm = (0, am.useRef)(!1), Tm = (0, am.useRef)(null), rm = null !== Ym && void 0 !== Ym ? Ym : Om, dm = (0, am.useRef)(null), sm = mm => {
        gm.current && (gm.current.value = mm), Km(mm)
      }, Gm = (0, am.useRef)(!1);
      (0, am.useEffect)((() => {
        var mm, xm;
        !Dm && Gm.current && (Gm.current = !1, null === (mm = gm.current) || void 0 === mm || mm.focus(), null === (xm = gm.current) || void 0 === xm || xm.select())
      }), [Dm]);
      const fm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        var mm;
        null !== ym && (null === (mm = fm.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }))
      }), [ym]);
      const hm = (mm, xm) => {
        const Qm = document.activeElement === gm.current || Gm.current;
        um(!0), Fm(null), mm.then((mm => {
          tm.current && (um(!1), Gm.current = Qm, xm(mm))
        }))
      };
      (0, am.useEffect)((() => {
        var mm, xm;
        wm.e.get("isTouchScreen") || (null === (mm = gm.current) || void 0 === mm || mm.focus(), null === (xm = gm.current) || void 0 === xm || xm.select())
      }), []);
      const Um = () => {
          (0, em.i)(Pm.current), mm()
        },
        pm = (mm, xm) => {
          var Qm, am;
          if (Tm.current === mm) return Pm.current = null !== (Qm = null === (am = dm.current) || void 0 === am ? void 0 : am.outcome) && void 0 !== Qm ? Qm : "RK", void Um();
          Tm.current = mm, Fm(xm)
        },
        lm = mm => "refused" === mm.outcome ? mm.message : xm((0, Im.e)(mm.failure)),
        Mm = mm => !(mm.length >= Nm.j) && (Fm({
          kind: "error",
          message: xm("homePage:changeNameMinLengthError", {
            length: Nm.j
          })
        }), !0),
        im = mm => {
          var am, Xm, nm;
          mm.toLowerCase() !== (null === (am = null !== (Xm = null === (nm = dm.current) || void 0 === nm ? void 0 : nm.name) && void 0 !== Xm ? Xm : Om) || void 0 === am ? void 0 : am.toLowerCase()) ? Mm(mm) || hm((0, Im.c)(Qm, mm), (Qm => {
            "taken" !== Qm.outcome ? "refused" !== Qm.outcome && "failed" !== Qm.outcome ? Qm.name !== mm ? (Pm.current = "suffixed", dm.current = {
              name: Qm.name,
              outcome: Pm.current
            }, sm(Qm.name), Fm({
              kind: "suffixed",
              taken: mm,
              name: Qm.name
            })) : Um() : pm(mm, {
              kind: "error",
              message: lm(Qm)
            }) : pm(mm, {
              kind: "error",
              message: xm("homePage:onboardingNameAllTaken")
            })
          })) : Um()
        };
      (0, am.useEffect)((() => {
        if (!Dm || null !== Om || !Sm.current) return;
        const mm = setTimeout((() => {
          Sm.current = !1, um(!1), pm(rm, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(mm)
        }
      }), [Dm, Om]), (0, am.useEffect)((() => {
        if (null === Om) return;
        const mm = om.current && "RK" === Pm.current && Qm.isLoggedIn();
        om.current = !1, Tm.current = null, "noAccount" === (null === ym || void 0 === ym ? void 0 : ym.kind) && Fm(null), mm && sm(Om), Sm.current && (Sm.current = !1, um(!1), im(mm ? Om : rm))
      }), [Om]);
      const Wm = "error" === (null === ym || void 0 === ym ? void 0 : ym.kind) ? ym.message : "noAccount" === (null === ym || void 0 === ym ? void 0 : ym.kind) ? xm("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, km.jsxs)("div", {
          className: "OnboardingNameField",
          ref: fm,
          onFocus: mm => {
            mm.target === gm.current && Vm(!0)
          },
          children: [(0, km.jsx)("div", {
            className: "OnboardingSubtitle",
            children: xm("general:name")
          }), null === rm && (0, km.jsx)(Em.c, {}), null !== rm && (0, km.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, km.jsx)(Bm.b, {
              className: "OnboardingNameInput",
              ariaLabel: xm("general:name"),
              maxLength: Nm.g,
              defaultValue: rm,
              domRef: gm,
              forcedText: Dm ? rm : null,
              onEnter: () => {
                var mm;
                null === (mm = gm.current) || void 0 === mm || mm.blur()
              },
              onValueChange: mm => {
                const Qm = (0, Nm.o)(mm);
                Qm !== mm && gm.current && (gm.current.value = Qm), Fm(Qm !== mm ? {
                  kind: "error",
                  message: xm("homePage:nameCharacters")
                } : null), Qm !== rm && (Pm.current = "changed"), Km(Qm)
              }
            }), (0, km.jsx)(cm.f, {
              className: "OnboardingRandomName",
              ariaLabel: xm("homePage:onboardingRandomName"),
              disabled: Dm,
              onClick: () => {
                (() => {
                  if (Fm(null), null === Om || Qm.isLoggedIn()) return sm((0, Nm.f)()), void(Pm.current = "rolled");
                  hm((0, Im.j)(Qm), (mm => {
                    var xm, am;
                    if ("refused" === mm.outcome || "failed" === mm.outcome) return sm(Qm.getPlayerName()), Pm.current = null !== (xm = null === (am = dm.current) || void 0 === am ? void 0 : am.outcome) && void 0 !== xm ? xm : "RK", void Fm({
                      kind: "error",
                      message: lm(mm)
                    });
                    Pm.current = "rolled", dm.current = {
                      name: mm.name,
                      outcome: "rolled"
                    }, sm(mm.name)
                  }))
                })()
              },
              children: (0, km.jsx)(Zm.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === ym || void 0 === ym ? void 0 : ym.kind) && (0, km.jsx)("div", {
            className: "OnboardingNameNote",
            children: xm("homePage:onboardingNameSuffixed", {
              taken: ym.taken,
              name: ym.name
            })
          }), null !== Wm && (0, km.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Wm
          })]
        }),
        submit: () => {
          if (!Dm && null !== rm) {
            if (null === Om) {
              if (Mm(rm)) return;
              return Gm.current = document.activeElement === gm.current, Sm.current = !0, um(!0), void Fm(null)
            }
            im(rm)
          }
        },
        busy: Dm,
        ready: null !== rm,
        hadFocus: bm
      }
    }

    function lm(mm) {
      return mm < 500
    }

    function Mm(mm) {
      return mm < 320
    }

    function im() {
      const mm = {
          finished: !1
        },
        xm = {
          press: null
        };
      return Ym.NotificationProvider.showCustomPopup({
        body: Qm => (0, km.jsx)(Wm, {
          onFinish: () => {
            mm.finished || ((0, em.d)(), mm.finished = !0, Qm())
          },
          doneRef: xm
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var mm;
          null === (mm = xm.press) || void 0 === mm || mm.call(xm)
        },
        onClose: () => {
          mm.finished || (0, em.c)()
        }
      })
    }

    function Wm(mm) {
      let {
        onFinish: xm,
        doneRef: Qm
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)(), Ym = pm(xm), Fm = Ym.ready && !Ym.busy ? Ym.submit : null;
      (0, am.useEffect)((() => (Qm.press = Fm, () => {
        Qm.press = null
      })));
      const [bm, Vm] = (0, am.useState)(!1), Dm = function(mm) {
        const [xm, Qm] = (0, am.useState)(!1);
        return (0, am.useLayoutEffect)((() => {
          if (mm) return (0, gm.b)((mm => {
            let {
              height: xm
            } = mm;
            Qm(Mm(xm))
          }))
        }), [mm]), mm && xm
      }(Ym.hadFocus), um = (0, am.useRef)(null);
      (0, am.useLayoutEffect)((() => {
        Dm && um.current && (um.current.scrollTop = 0)
      }), [Dm]);
      const Pm = (0, ym.k)(((mm, xm) => lm(xm))) || Dm,
        tm = () => {
          Vm(!bm)
        };
      return (0, am.useEffect)((() => {
        (0, em.l)()
      }), []), (0, km.jsxs)("div", {
        className: Om()("Onboarding", {
          OnboardingShort: Dm
        }),
        children: [(0, km.jsx)(Km.c, {
          children: Xm("homePage:onboardingTitle")
        }), (0, km.jsxs)("div", {
          className: "OnboardingBody",
          ref: um,
          children: [Ym.field, (0, km.jsx)(Um, {
            moreOptions: bm,
            onToggleMoreOptions: tm,
            moreOptionsBelowPresets: !Pm
          })]
        }), (0, km.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Pm && (0, km.jsx)(Sm, {
            open: bm,
            onToggle: tm
          }), (0, km.jsx)(cm.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: Ym.busy,
            disabled: !Ym.ready,
            onClick: Ym.submit,
            children: Xm("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39441: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(2695),
      Xm = Qm(1994);
    const Om = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, xm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [am, Xm] of xm) this.pending.set(am, Xm);
        if (null !== this.timer) return;
        const Qm = this.lastSentAt + 1100 - Date.now();
        Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const xm = Array.from(this.pending, (mm => {
          let [xm, Qm] = mm;
          return {
            CQ: xm,
            RQ: Qm
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Qm = ++this.sends;
        for (const {
            CQ: Xm
          }
          of xm) this.latestSend.set(Xm, Qm);
        const am = mm => {
            for (const {
                CQ: am
              }
              of xm) this.latestSend.get(am) === Qm && (mm ? this.unsaved.delete(am) : this.unsaved.set(am, Qm))
          },
          Om = this.heldWaiters;
        this.heldWaiters = [];
        const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
          gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
          let [xm, Qm] = mm;
          return this.sendsInFlight--, xm && Qm
        })), this.inFlight.then((mm => {
          for (const xm of Om) xm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((xm => xm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function nm() {
      const mm = Om.sendCount;
      return {
        whenSaved: async () => {
          const xm = await Om.whenSaved();
          return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
        }
      }
    }

    function gm(mm, xm) {
      for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
      if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
      else
        for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
          CQ: Qm,
          RQ: Xm
        })
    }
  },
  39436: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Pm,
      e: () => cm,
      h: () => Vm,
      j: () => bm
    });
    var am = Qm(433),
      Xm = Qm(1518),
      Om = Qm(1485),
      nm = Qm(1397),
      gm = Qm(2397);
    const Ym = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function cm(mm) {
      return Ym[mm]
    }

    function Km(mm) {
      return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function ym(mm, xm, Qm) {
      return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
        outcome: "failed",
        failure: Km(mm)
      })))
    }

    function em(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function Fm(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function bm(mm) {
      const xm = await ym(mm, "/index/name/random", {});
      return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
        outcome: "changed",
        name: xm.name
      })
    }
    async function Vm(mm, xm) {
      const Qm = await ym(mm, "/index/name/update", {
        name: xm
      });
      return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(xm), {
        outcome: "changed",
        name: xm
      })
    }

    function Dm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const am = 1 === xm ? 1 : 10 ** (xm - 1),
        Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
      return `${mm.slice(0,Xm.g-xm)}${Om}`
    }
    const um = [1, 2, 3, 4];
    async function Pm(mm, xm) {
      const Qm = await Vm(mm, xm);
      if ("taken" !== Qm.outcome) return Qm;
      for (const am of um) {
        const Qm = Dm(xm, am),
          Xm = await Vm(mm, Qm);
        if ("taken" !== Xm.outcome) return Xm
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);