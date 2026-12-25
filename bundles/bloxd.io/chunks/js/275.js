export const id = 275;
export const ids = [275];
export const modules = {
  42173: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      isMoreOptionsInFooter: () => et,
      isOnboardingShort: () => Ht,
      showOnboardingPopup: () => vt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1564),
      Yt = Bt(1781),
      Dt = Bt(2915),
      dt = Bt(1902),
      xt = Bt(1577),
      nt = Bt(1117),
      Ut = Bt(6840),
      Mt = Bt(2018),
      it = Bt(155),
      Wt = Bt(2016),
      ft = Bt(3240),
      Kt = Bt(1375),
      Zt = Bt(39033),
      Xt = Bt(4343),
      Qt = Bt(2976),
      wt = Bt(1366),
      ht = Bt(1815),
      Ot = Bt(1338);
    const jt = "OnboardingMorePanel";

    function Pt(tt) {
      let {
        open: rt,
        onToggle: Bt
      } = tt;
      const {
        t: kt
      } = (0, gt.B)();
      return (0, Ot.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": rt,
        "aria-controls": rt ? jt : void 0,
        onClick: () => {
          rt || (0, Ut.i)("more"), Bt()
        },
        children: [kt("homePage:onboardingMoreOptions"), (0, Ot.jsx)(ht.b, {
          name: rt ? "caret-up" : "caret-down"
        })]
      })
    }
    const ct = Object.entries(Mt.c).filter((tt => {
      let [, rt] = tt;
      return "default" === rt.cosmeticPack
    }));

    function bt(tt) {
      return Wt.c.default.colourGroups[tt].colours.map(((tt, rt) => {
        let {
          rbg: Bt,
          order: kt
        } = tt;
        return {
          rbg: Bt,
          order: kt,
          index: rt
        }
      })).sort(((tt, rt) => tt.order - rt.order))
    }
    const mt = bt("eyes"),
      yt = bt("skin");

    function Ft(tt, rt) {
      var Bt;
      if (void 0 === rt || "default" !== (null === (Bt = (0, ft.j)(tt, rt)) || void 0 === Bt ? void 0 : Bt.cosmeticPack)) return null;
      const kt = (0, ft.g)(rt);
      return kt && [kt[0], Number(kt[1])]
    }

    function pt(tt, rt, Bt) {
      return `${tt}_${rt}_${Bt}`
    }

    function st(tt) {
      let {
        label: rt,
        colours: Bt,
        picked: kt,
        onPick: St
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)();
      return (0, Ot.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Ot.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: rt
        }), (0, Ot.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": rt,
          children: Bt.map(((tt, rt) => {
            let {
              rbg: Bt,
              index: gt
            } = tt;
            return (0, Ot.jsx)("button", {
              type: "button",
              className: Nt()("OnboardingSwatch", {
                OnboardingSwatchSelected: gt === kt
              }),
              style: {
                backgroundColor: `rgb(${Bt.join(",")})`
              },
              role: "radio",
              "aria-checked": gt === kt,
              "aria-label": Lt("homePage:onboardingColour", {
                number: rt + 1
              }),
              onClick: () => {
                St(gt)
              }
            }, gt)
          }))
        })]
      })
    }

    function Ct(tt) {
      let {
        moreOptions: rt,
        onToggleMoreOptions: Bt,
        moreOptionsBelowPresets: St
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)(), {
        userContext: Yt,
        isUserContextUpdating: Dt
      } = (0, wt.e)(), [, dt] = (0, kt.useReducer)((tt => tt + 1), 0), xt = (0, kt.useRef)({}), nt = (0, kt.useRef)(null), Mt = (0, kt.useRef)({}), Wt = (0, Qt.d)(), ft = {
        ...Yt.getPlayerCosmetics(),
        ...nt.current
      }, ht = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        var tt;
        rt && (null === (tt = ht.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [rt]);
      const bt = (tt, rt) => {
          (0, Zt.e)(tt, Object.entries(rt)), Wt.current ? dt() : tt.publishUpdateIfCurrent()
        },
        Ct = function(tt) {
          let {
            isDefault: rt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Bt = {
            ...!Dt && Yt.isLoggedIn() ? Mt.current : nt.current,
            ...tt
          };
          if (!Dt) return nt.current = null, Mt.current = {}, void bt(Yt, Bt);
          nt.current = Bt, rt || (Mt.current = {
            ...Mt.current,
            ...tt
          }), dt(), Kt.userContextManager.getCurrentUserContext().then((tt => {
            if (nt.current !== Bt) return;
            nt.current = null;
            const rt = Mt.current;
            Mt.current = {};
            const kt = tt.isLoggedIn() ? rt : Bt;
            0 !== Object.keys(kt).length ? bt(tt, kt) : Wt.current && dt()
          })).catch((tt => {
            console.warn("Couldn't put on the onboarding look held for the account", tt), nt.current === Bt && (nt.current = null, Mt.current = {}, Wt.current && dt())
          }))
        },
        Vt = (0, kt.useRef)(!1);
      (0, kt.useEffect)((() => {
        Vt.current || (Vt.current = !0, !Dt && Yt.isLoggedIn() || Ct((0, it.Pb)(ct)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, kt.useEffect)((() => () => {
        Yt.publishUpdateIfCurrent()
      }), [Yt]);
      const Tt = Ft("eyes", ft.eyes),
        ut = Ft("skin", ft.skin);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "OnboardingPresets",
          children: ct.map(((tt, rt) => {
            let [Bt, {
              cosmetics: kt
            }] = tt;
            const St = function(tt, rt) {
              return Object.entries(rt).every((rt => {
                let [Bt, kt] = rt;
                return "skin" === Bt || ("eyes" === Bt ? (null === (St = Ft("eyes", tt.eyes)) || void 0 === St ? void 0 : St[0]) === (null === (Nt = Ft("eyes", kt)) || void 0 === Nt ? void 0 : Nt[0]) : tt[Bt] === kt);
                var St, Nt
              }))
            }(ft, kt);
            return (0, Ot.jsx)("button", {
              type: "button",
              className: Nt()("OnboardingPreset", {
                OnboardingPresetSelected: St
              }),
              "aria-label": Lt("homePage:onboardingPreset", {
                number: rt + 1
              }),
              "aria-pressed": St,
              onClick: () => {
                (0, Ut.i)(`preset.${Bt}`);
                const {
                  eyes: tt,
                  skin: rt
                } = xt.current;
                Ct({
                  ...kt,
                  ...void 0 !== tt && {
                    eyes: pt("eyes", Ft("eyes", kt.eyes)[0], tt)
                  },
                  ...void 0 !== rt && {
                    skin: pt("skin", "0", rt)
                  }
                })
              },
              children: (0, Ot.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Bt}_preview.png)`
                }
              })
            }, Bt)
          }))
        }), St && (0, Ot.jsx)(Pt, {
          open: rt,
          onToggle: Bt
        }), rt && (0, Ot.jsxs)("div", {
          ref: ht,
          id: jt,
          className: "OnboardingMore",
          children: [(0, Ot.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Ot.jsx)(Xt.c, {
              cosmetics: ft
            })
          }), (0, Ot.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Ot.jsx)(st, {
              label: Lt("homePage:onboardingEyeColour"),
              colours: mt,
              picked: null === Tt || void 0 === Tt ? void 0 : Tt[1],
              onPick: tt => {
                var rt;
                (0, Ut.i)("eyes"), xt.current.eyes = tt, Ct({
                  eyes: pt("eyes", null !== (rt = null === Tt || void 0 === Tt ? void 0 : Tt[0]) && void 0 !== rt ? rt : "0", tt)
                })
              }
            }), (0, Ot.jsx)(st, {
              label: Lt("homePage:onboardingSkinColour"),
              colours: yt,
              picked: null === ut || void 0 === ut ? void 0 : ut[1],
              onPick: tt => {
                (0, Ut.i)("skin"), xt.current.skin = tt, Ct({
                  skin: pt("skin", "0", tt)
                })
              }
            })]
          })]
        })]
      })
    }
    var Vt = Bt(831),
      Tt = Bt(2900);

    function ut(tt) {
      let {
        disabled: rt,
        loading: Bt,
        onPress: kt,
        held: St
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)();
      return (0, Ot.jsxs)("div", {
        className: Nt()("OnboardingSignIn", {
          OnboardingSignInHeld: St
        }),
        "aria-hidden": St || void 0,
        children: [(0, Ot.jsx)(ht.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Ot.jsx)("div", {
          className: "OnboardingSignInText",
          children: Lt("appPrompts:signInTitleOptional")
        }), (0, Ot.jsx)(dt.g, {
          className: "OnboardingSignInButton",
          disabled: rt || St,
          loading: Bt,
          onClick: kt,
          children: Lt("appPrompts:signInAction")
        })]
      })
    }
    var Jt = Bt(1525),
      At = Bt(13),
      qt = Bt(39025),
      zt = Bt(1912),
      lt = Bt(2241);

    function ot(tt) {
      const {
        t: rt
      } = (0, gt.B)(), {
        userContext: Bt,
        isUserContextUpdating: St
      } = (0, wt.e)(), Nt = St ? null : Bt.getPlayerName(), Lt = (0, kt.useRef)(null), [Yt, Dt] = (0, kt.useState)((() => null === Nt ? (0, Jt.d)() : null)), [xt, nt] = (0, kt.useState)(null), [Mt, it] = (0, kt.useState)(!1), [Wt, ft] = (0, kt.useState)(!1), Kt = (0, kt.useRef)("Vx"), Zt = (0, Qt.d)(), Xt = (0, kt.useRef)(null !== Yt), jt = (0, kt.useRef)(!1), Pt = (0, kt.useRef)(null), ct = null !== Yt && void 0 !== Yt ? Yt : Nt, bt = (0, kt.useRef)(null), mt = tt => {
        Lt.current && (Lt.current.value = tt), Dt(tt)
      }, yt = (0, kt.useRef)(!1);
      (0, kt.useEffect)((() => {
        var tt, rt;
        !Wt && yt.current && (yt.current = !1, null === (tt = Lt.current) || void 0 === tt || tt.focus(), null === (rt = Lt.current) || void 0 === rt || rt.select())
      }), [Wt]);
      const Ft = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        var tt;
        null !== xt && (null === (tt = Ft.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [xt]);
      const pt = (tt, rt) => {
        const Bt = document.activeElement === Lt.current || yt.current;
        ft(!0), nt(null), tt.then((tt => {
          Zt.current && (ft(!1), yt.current = Bt, rt(tt))
        }))
      };
      (0, kt.useEffect)((() => {
        var tt, rt;
        At.e.get("isTouchScreen") || (null === (tt = Lt.current) || void 0 === tt || tt.focus(), null === (rt = Lt.current) || void 0 === rt || rt.select())
      }), []);
      const st = () => {
          (0, Ut.j)(Kt.current), tt()
        },
        Ct = (tt, rt) => {
          var Bt, kt;
          if (Pt.current === tt) return Kt.current = null !== (Bt = null === (kt = bt.current) || void 0 === kt ? void 0 : kt.outcome) && void 0 !== Bt ? Bt : "Vx", void st();
          Pt.current = tt, nt(rt)
        },
        Vt = tt => "refused" === tt.outcome ? tt.message : rt((0, qt.f)(tt.failure)),
        Tt = tt => !(tt.length >= Jt.k) && (nt({
          kind: "error",
          message: rt("homePage:changeNameMinLengthError", {
            length: Jt.k
          })
        }), !0),
        ut = tt => {
          var kt, St, gt;
          tt.toLowerCase() !== (null === (kt = null !== (St = null === (gt = bt.current) || void 0 === gt ? void 0 : gt.name) && void 0 !== St ? St : Nt) || void 0 === kt ? void 0 : kt.toLowerCase()) ? Tt(tt) || pt((0, qt.c)(Bt, tt), (Bt => {
            "taken" !== Bt.outcome ? "refused" !== Bt.outcome && "failed" !== Bt.outcome ? Bt.name !== tt ? (Kt.current = "suffixed", bt.current = {
              name: Bt.name,
              outcome: Kt.current
            }, mt(Bt.name), nt({
              kind: "suffixed",
              taken: tt,
              name: Bt.name
            })) : st() : Ct(tt, {
              kind: "error",
              message: Vt(Bt)
            }) : Ct(tt, {
              kind: "error",
              message: rt("homePage:onboardingNameAllTaken")
            })
          })) : st()
        };
      (0, kt.useEffect)((() => {
        if (!Wt || null !== Nt || !jt.current) return;
        const tt = setTimeout((() => {
          jt.current = !1, ft(!1), Ct(ct, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(tt)
        }
      }), [Wt, Nt]), (0, kt.useEffect)((() => {
        if (null === Nt) return;
        const tt = Xt.current && "Vx" === Kt.current && Bt.isLoggedIn();
        Xt.current = !1, Pt.current = null, "noAccount" === (null === xt || void 0 === xt ? void 0 : xt.kind) && nt(null), tt && mt(Nt), jt.current && (jt.current = !1, ft(!1), ut(tt ? Nt : ct))
      }), [Nt]);
      const ot = "error" === (null === xt || void 0 === xt ? void 0 : xt.kind) ? xt.message : "noAccount" === (null === xt || void 0 === xt ? void 0 : xt.kind) ? rt("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Ot.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Ft,
          onFocus: tt => {
            tt.target === Lt.current && it(!0)
          },
          children: [(0, Ot.jsx)("div", {
            className: "OnboardingSubtitle",
            children: rt("general:name")
          }), null === ct && (0, Ot.jsx)(zt.c, {}), null !== ct && (0, Ot.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Ot.jsx)(lt.e, {
              className: "OnboardingNameInput",
              ariaLabel: rt("general:name"),
              maxLength: Jt.h,
              defaultValue: ct,
              domRef: Lt,
              forcedText: Wt ? ct : null,
              onEnter: () => {
                var tt;
                null === (tt = Lt.current) || void 0 === tt || tt.blur()
              },
              onValueChange: tt => {
                const Bt = (0, Jt.q)(tt);
                Bt !== tt && Lt.current && (Lt.current.value = Bt), nt(Bt !== tt ? {
                  kind: "error",
                  message: rt("homePage:nameCharacters")
                } : null), Bt !== ct && (Kt.current = "changed"), Dt(Bt)
              }
            }), (0, Ot.jsx)(dt.g, {
              className: "OnboardingRandomName",
              ariaLabel: rt("homePage:onboardingRandomName"),
              disabled: Wt,
              onClick: () => {
                (() => {
                  if (nt(null), null === Nt || Bt.isLoggedIn()) return mt((0, Jt.d)()), void(Kt.current = "rolled");
                  pt((0, qt.k)(Bt), (tt => {
                    var rt, kt;
                    if ("refused" === tt.outcome || "failed" === tt.outcome) return mt(Bt.getPlayerName()), Kt.current = null !== (rt = null === (kt = bt.current) || void 0 === kt ? void 0 : kt.outcome) && void 0 !== rt ? rt : "Vx", void nt({
                      kind: "error",
                      message: Vt(tt)
                    });
                    Kt.current = "rolled", bt.current = {
                      name: tt.name,
                      outcome: "rolled"
                    }, mt(tt.name)
                  }))
                })()
              },
              children: (0, Ot.jsx)(ht.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === xt || void 0 === xt ? void 0 : xt.kind) && (0, Ot.jsx)("div", {
            className: "OnboardingNameNote",
            children: rt("homePage:onboardingNameSuffixed", {
              taken: xt.taken,
              name: xt.name
            })
          }), null !== ot && (0, Ot.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ot
          })]
        }),
        submit: () => {
          if (!Wt && null !== ct) {
            if (null === Nt) {
              if (Tt(ct)) return;
              return yt.current = document.activeElement === Lt.current, jt.current = !0, ft(!0), void nt(null)
            }
            ut(ct)
          }
        },
        busy: Wt,
        ready: null !== ct,
        hadFocus: Mt
      }
    }

    function et(tt) {
      return tt < 500
    }

    function Ht(tt) {
      return tt < 320
    }

    function vt() {
      const tt = {
          finished: !1,
          signIn: !1
        },
        rt = {
          press: null
        };
      return Yt.NotificationProvider.showCustomPopup({
        body: Bt => (0, Ot.jsx)(It, {
          onFinish: rt => {
            tt.finished || ((0, Ut.g)(), rt && (0, Ut.r)(), tt.finished = !0, tt.signIn = rt, Bt())
          },
          doneRef: rt
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var tt;
          null === (tt = rt.press) || void 0 === tt || tt.call(rt)
        },
        onClose: () => {
          tt.finished || (0, Ut.f)(), tt.signIn && (0, Dt.g)()
        }
      })
    }

    function It(tt) {
      let {
        onFinish: rt,
        doneRef: Bt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), [Yt, Dt] = (0, kt.useState)(!1), Mt = (0, kt.useRef)(!1), it = ot((() => {
        rt(Mt.current)
      })), Wt = tt => {
        Mt.current = tt, Dt(tt), it.submit()
      };
      (0, kt.useEffect)((() => {
        !it.busy && Yt && Dt(!1)
      }), [it.busy, Yt]);
      const ft = it.busy ? Yt ? "signIn" : "done" : null,
        Kt = tt => ({
          loading: ft === tt,
          disabled: !it.ready || null !== ft && ft !== tt
        }),
        Zt = it.ready && !it.busy ? () => {
          Wt(!1)
        } : null,
        Xt = function() {
          const tt = "one_screen_signin" === Vt.d.onboarding_popup_v1,
            [rt, Bt] = (0, kt.useState)(null),
            St = (0, Qt.d)();
          (0, kt.useEffect)((() => {
            tt && (0, Tt.g)().then((tt => {
              St.current && Bt(tt)
            }))
          }), [tt, St]);
          const {
            userContext: Nt,
            isUserContextUpdating: gt
          } = (0, wt.e)(), [Lt, Yt] = (0, kt.useState)(!gt);
          (0, kt.useEffect)((() => {
            gt || Yt(!0)
          }), [gt]);
          const Dt = Lt && Nt.isLoggedIn(),
            dt = tt && !0 === rt && Lt && !Dt,
            xt = tt && !1 !== rt && !Dt && (null === rt || !Lt),
            nt = (0, kt.useRef)(!1);
          return (0, kt.useEffect)((() => {
            dt && !nt.current && (nt.current = !0, (0, Ut.q)())
          }), [dt]), dt ? "shown" : xt ? "held" : null
        }();
      (0, kt.useEffect)((() => (Bt.press = Zt, () => {
        Bt.press = null
      })));
      const [ht, jt] = (0, kt.useState)(!1), ct = function(tt) {
        const [rt, Bt] = (0, kt.useState)(!1);
        return (0, kt.useLayoutEffect)((() => {
          if (tt) return (0, Lt.c)((tt => {
            let {
              height: rt
            } = tt;
            Bt(Ht(rt))
          }))
        }), [tt]), tt && rt
      }(it.hadFocus), bt = (0, kt.useRef)(null);
      (0, kt.useLayoutEffect)((() => {
        ct && bt.current && (bt.current.scrollTop = 0)
      }), [ct]);
      const mt = (0, nt.n)(((tt, rt) => et(rt))) || ct,
        yt = () => {
          jt(!ht)
        };
      return (0, kt.useEffect)((() => {
        (0, Ut.m)()
      }), []), (0, Ot.jsxs)("div", {
        className: Nt()("Onboarding", {
          OnboardingShort: ct
        }),
        children: [(0, Ot.jsx)(xt.e, {
          children: St("homePage:onboardingTitle")
        }), (0, Ot.jsxs)("div", {
          className: "OnboardingBody",
          ref: bt,
          children: [it.field, null !== Xt && (0, Ot.jsx)(ut, {
            ...Kt("signIn"),
            onPress: () => {
              Wt(!0)
            },
            held: "held" === Xt
          }), (0, Ot.jsx)(Ct, {
            moreOptions: ht,
            onToggleMoreOptions: yt,
            moreOptionsBelowPresets: !mt
          })]
        }), (0, Ot.jsxs)("div", {
          className: "OnboardingFooter",
          children: [mt && (0, Ot.jsx)(Pt, {
            open: ht,
            onToggle: yt
          }), (0, Ot.jsx)(dt.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Kt("done"),
            onClick: () => {
              Wt(!1)
            },
            children: St("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39033: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => gt
    });
    var kt = Bt(2571),
      St = Bt(1960);
    const Nt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(tt, rt) {
        tt !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = tt;
        for (const [kt, St] of rt) this.pending.set(kt, St);
        if (null !== this.timer) return;
        const Bt = this.lastSentAt + 1100 - Date.now();
        Bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const rt = Array.from(this.pending, (tt => {
          let [rt, Bt] = tt;
          return {
            UB: rt,
            iB: Bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bt = ++this.sends;
        for (const {
            UB: St
          }
          of rt) this.latestSend.set(St, Bt);
        const kt = tt => {
            for (const {
                UB: kt
              }
              of rt) this.latestSend.get(kt) === Bt && (tt ? this.unsaved.delete(kt) : this.unsaved.set(kt, Bt))
          },
          Nt = this.heldWaiters;
        this.heldWaiters = [];
        const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
          Lt = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Lt, gt]).then((tt => {
          let [rt, Bt] = tt;
          return this.sendsInFlight--, rt && Bt
        })), this.inFlight.then((tt => {
          for (const rt of Nt) rt(tt)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(tt) {
        return [...this.unsaved.values()].some((rt => rt > tt))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((tt => {
          this.heldWaiters.push(tt)
        }))
      }
    };

    function gt() {
      const tt = Nt.sendCount;
      return {
        whenSaved: async () => {
          const rt = await Nt.whenSaved();
          return Nt.failedSince(tt) ? "failed" : rt ? "saved" : "unsaved"
        }
      }
    }

    function Lt(tt, rt) {
      for (const [Bt, kt] of rt) tt.setPlayerCosmetics(Bt, kt);
      if (null === kt.gameBridge.latest("connectedGame").websocketUrl) Nt.save(tt, rt);
      else
        for (const [Bt, St] of rt) kt.gameBridge.send("updateMyCosmetic", {
          UB: Bt,
          iB: St
        })
    }
  },
  39025: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Kt,
      f: () => Dt,
      i: () => it,
      k: () => Mt
    });
    var kt = Bt(459),
      St = Bt(1525),
      Nt = Bt(1465),
      gt = Bt(1375),
      Lt = Bt(2312);
    const Yt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Dt(tt) {
      return Yt[tt]
    }

    function dt(tt) {
      return (0, Lt.e)(tt) ? "outdated" : tt instanceof kt.c ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function xt(tt, rt, Bt) {
      return (0, gt.postJsonWithMetricsCookiesAndJsonResponse)(`${Nt.clientSideServerUrls.indexUrl}${rt}`, Bt, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", rt, tt), {
        outcome: "failed",
        failure: dt(tt)
      })))
    }

    function nt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function Ut(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function Mt(tt) {
      const rt = await xt(tt, "/index/name/random", {});
      return nt(rt) ? rt : "err" in rt ? Ut(rt.err) : (tt.setPlayerName(rt.name), {
        outcome: "changed",
        name: rt.name
      })
    }
    async function it(tt, rt) {
      const Bt = await xt(tt, "/index/name/update", {
        name: rt
      });
      return nt(Bt) ? Bt : "err" in Bt ? Ut(Bt.err) : Bt.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(rt), {
        outcome: "changed",
        name: rt
      })
    }

    function Wt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kt = 1 === rt ? 1 : 10 ** (rt - 1),
        Nt = String(kt + Math.floor(Bt() * (10 ** rt - kt)));
      return `${tt.slice(0,St.h-rt)}${Nt}`
    }
    const ft = [1, 2, 3, 4];
    async function Kt(tt, rt) {
      const Bt = await it(tt, rt);
      if ("taken" !== Bt.outcome) return Bt;
      for (const kt of ft) {
        const Bt = Wt(rt, kt),
          St = await it(tt, Bt);
        if ("taken" !== St.outcome) return St
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);