export const id = 145;
export const ids = [145, 264];
export const modules = {
  42256: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => oE,
      g: () => HE,
      k: () => bE,
      l: () => PE,
      p: () => yE
    });
    var uE = XE(86),
      OE = XE(105),
      pE = XE(4019),
      lE = XE(41795),
      UE = XE(12680),
      DE = XE(2630),
      qE = XE(4950),
      CE = XE(1726),
      IE = XE(25),
      cE = XE(452),
      LE = XE(1401),
      ME = XE(1979),
      eE = XE(12689),
      AE = (XE(41784), XE(1412));
    const PE = Object.entries(pE.h),
      oE = 3e4;

    function JE() {
      return null === DE.gameBridge.untilState("players") ? DE.gameBridge.latest("players") : null
    }

    function TE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE();
      if ("all" === EE || DE.gameBridge.latest("connectedGame").replay) return PE.map((EE => {
        let [mE] = EE;
        return mE
      }));
      if (null === mE) return [];
      const XE = new Set;
      for (const pE of mE.ids) {
        var uE, OE;
        XE.add(null === (uE = mE.byId[pE]) || void 0 === uE || null === (OE = uE.cosmetics) || void 0 === OE ? void 0 : OE.profileEffect)
      }
      return PE.flatMap((EE => {
        let [mE] = EE;
        return XE.has(mE) ? [mE] : []
      }))
    }

    function yE(EE) {
      var mE;
      const XE = JE(),
        uE = TE(EE, XE).filter((EE => !(0, qE.m)((0, qE.e)(EE)))),
        OE = null === XE ? void 0 : function(EE) {
          var mE, XE, uE;
          return null === EE.localId ? void 0 : null !== (mE = null === (XE = EE.byId[EE.localId]) || void 0 === XE || null === (uE = XE.cosmetics) || void 0 === uE ? void 0 : uE.profileEffect) && void 0 !== mE ? mE : void 0
        }(XE),
        pE = null !== (mE = uE.find((EE => EE === OE))) && void 0 !== mE ? mE : uE[0];
      return void 0 === pE ? void 0 : PE.findIndex((EE => {
        let [mE] = EE;
        return mE === pE
      }))
    }

    function bE() {
      const [EE, mE] = (0, uE.useState)(null), XE = (0, uE.useRef)((() => {})), OE = (0, UE.k)("chat effect", (EE => {
        const uE = "all" === (0, CE.g)("chatWarm") ? "all" : "present",
          OE = (0, UE.j)(Object.values(lE.e), oE, {
            lowPriority: !0
          });
        let pE = "drew",
          DE = null,
          ME = !1,
          AE = !1,
          JE = !1,
          bE = !1,
          HE = !1;
        const hE = () => {
            var EE;
            if (bE) return;
            bE = !0;
            const mE = HE ? pE : 0 === TE(uE).length ? "found no effect worn" : "drew in the join's waits";
            (0, eE.y)("chat effect", mE, performance.now() - (null !== (EE = DE) && void 0 !== EE ? EE : performance.now()))
          },
          jE = () => {
            JE = !1, hE()
          },
          zE = () => {
            const EE = yE(uE);
            if (void 0 !== EE) return {
              index: EE,
              why: "worn"
            };
            const mE = function() {
              const EE = (0, LE.x)(IE.e.get("menuStack"));
              return EE === cE.o.CUSTOMISATION || EE === cE.o.COSMETIC_SHOP || EE === cE.o.SEASON_PASS
            }() ? function() {
              const EE = PE.findIndex((EE => {
                let [mE] = EE;
                return !(0, qE.m)((0, qE.e)(mE)) && !(0, qE.m)((0, qE.h)(mE))
              }));
              return -1 === EE ? void 0 : EE
            }() : void 0;
            return void 0 === mE ? void 0 : {
              index: mE,
              why: "menu"
            }
          },
          QE = () => {
            void 0 !== zE() ? (JE = !0, EE.whenIdle((XE => {
              const uE = zE();
              if (void 0 === uE) return XE(), void jE();
              const {
                index: OE,
                why: pE
              } = uE;
              "menu" === pE && hE();
              const lE = PE[OE][0],
                UE = performance.now();
              mE(OE);
              const DE = (0, qE.n)((0, qE.e)(lE));
              EE.afterFrames((() => {
                mE(null), DE(), XE(), HE = !0, bE && (0, eE.b)(lE, performance.now() - UE, pE), QE()
              }))
            }))) : jE()
          };
        XE.current = () => {
          !AE || JE || EE.over() || EE.paused() || QE()
        }, EE.whenShown((() => {
          JE = !1, AE = !1, mE(null), DE ??= performance.now(), OE.then((mE => {
            EE.over() || EE.paused() || AE || (ME || (ME = !0, pE = "decoded" === mE ? "drew" : "drew, its pictures timed out", (0, eE.f)(uE, TE("present"))), AE = !0, XE.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, uE.useEffect)((() => DE.gameBridge.subscribe("players", (() => {
        XE.current()
      }))), []), (0, ME.c)("appManagerUpdated|menuStack", (() => {
        XE.current()
      })), OE && null !== EE ? (0, AE.jsx)(HE, {
        index: EE
      }) : null
    }

    function HE(EE) {
      let {
        index: mE
      } = EE;
      const XE = PE[mE];
      if (void 0 === XE) return null;
      const [, uE] = XE;
      return (0, OE.createPortal)((0, AE.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, AE.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, AE.jsx)(uE, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, AE.jsx)("div", {
            className: "TextFromServer",
            children: (0, AE.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41795: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => jE,
      h: () => zE
    });
    var uE = XE(86);
    const OE = XE.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      pE = XE.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      lE = XE.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      UE = XE.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      DE = XE.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      qE = XE.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      CE = XE.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      IE = XE.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      cE = XE.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      LE = XE.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      ME = XE.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      eE = XE.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      AE = XE.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      PE = XE.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      oE = XE.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      JE = XE.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      TE = XE.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      yE = XE.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      bE = XE.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var HE = XE(3233),
      hE = XE(2192);
    const jE = {
      "aurora-cyan": OE,
      "aurora-green": pE,
      "aurora-ridge": lE,
      "aurora-violet": UE,
      "bee-comb": DE,
      "candy-cane": qE,
      "halloween-bat-body": CE,
      "halloween-bat-wing": IE,
      "halloween-bat-wing-right": cE,
      "halloween-hills-far": LE,
      "halloween-hills-near": ME,
      "halloween-manor": eE,
      "halloween-manor-windows": AE,
      "halloween-tree": PE,
      "jingle-bell": oE,
      "jingle-bow": JE,
      "jingle-garland": TE,
      "jingle-mistletoe": yE,
      "snowflakes-crystal": bE
    };

    function zE() {
      (0, uE.useEffect)((() => {
        (0, hE.g)((() => {
          for (const EE of Object.values(jE))(0, HE.m)(EE)
        }))
      }), [])
    }
  },
  41734: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => YP
    });
    XE(41732);
    var uE = XE(2521),
      OE = XE(86),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(3406),
      DE = XE(1979),
      qE = XE(2599),
      CE = XE(1412);

    function IE() {
      const EE = 2e3,
        [mE, XE] = (0, OE.useState)(null),
        [uE, pE] = (0, OE.useState)(null),
        IE = (0, OE.useRef)(null);
      (0, DE.c)("showBottomMessage", (mE => {
        let {
          message: XE,
          timeoutLength: uE = EE,
          type: OE,
          raised: lE
        } = mE;
        pE({
          message: XE,
          type: OE,
          raised: lE
        }), clearTimeout(IE.current), IE.current = setTimeout((() => {
          pE(null)
        }), uE)
      })), (0, DE.c)("hideBottomMessage", (EE => {
        pE((mE => (null === mE || void 0 === mE ? void 0 : mE.message) === EE ? null : mE))
      })), (0, DE.c)("showPermanentBottomMessage", (EE => {
        XE(EE)
      })), (0, OE.useEffect)((() => ((0, UE.e)((() => {
        XE(null)
      })), () => {
        clearTimeout(IE.current)
      })), []);
      const cE = uE || mE;
      return cE ? (0, CE.jsx)("div", {
        className: lE()("BottomScreenMessage", cE.type, {
          Raised: cE.raised
        }),
        children: (0, CE.jsx)(qE.c, {
          text: cE.message
        })
      }) : null
    }
    var cE = XE(33),
      LE = XE(2630),
      ME = XE(2050),
      eE = XE(4256);

    function AE() {
      let EE;
      const mE = () => {
          clearTimeout(EE), EE = setTimeout((() => {
            LE.gameBridge.latest("connectedGame").replay || (cE.n.DI("kickedForAfk"), LE.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, ME.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        XE = () => {
          clearTimeout(EE)
        };
      return window.addEventListener("focus", XE), window.addEventListener("blur", mE), () => {
        window.removeEventListener("blur", mE), window.removeEventListener("focus", XE), clearTimeout(EE)
      }
    }
    var PE = XE(41738),
      oE = XE(25),
      JE = XE(4247),
      TE = XE(51),
      yE = XE(1530);
    const bE = "SeenSurvivalTouchArm";

    function HE() {
      return (0, CE.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, CE.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const hE = (0, OE.memo)((function() {
      const {
        t: EE
      } = (0, yE.F)(), mE = (0, PE.j)(), [XE, uE] = (0, OE.useState)((() => !TE.f.getItem(bE))), pE = (0, OE.useRef)(0);
      if ((0, OE.useEffect)((() => {
          if (!XE || mE) return;
          TE.f.setItem(bE, !0);
          const EE = performance.now(),
            OE = setTimeout((() => {
              uE(!1)
            }), 9e3 - pE.current);
          return () => {
            clearTimeout(OE), pE.current += performance.now() - EE
          }
        }), [XE, mE]), !XE) return null;
      const UE = [
        ["Stick", EE("controls:touchCardMove")],
        ["Swipe", EE("controls:touchCardLook")],
        ["Hold", EE("controls:touchCardBreak")],
        ["Jump", EE("controls:touchCardJump")]
      ];
      return (0, CE.jsx)("div", {
        className: lE()("TouchControlsCard", {
          Covered: mE
        }),
        children: UE.map((EE => {
          let [mE, XE] = EE;
          return (0, CE.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, CE.jsxs)("div", {
              className: lE()("TouchCardPicture", mE),
              children: [(0, CE.jsx)("div", {
                className: "TouchCardMark"
              }), (0, CE.jsx)(HE, {})]
            }), (0, CE.jsx)("div", {
              children: XE
            })]
          }, mE)
        }))
      })
    }));
    var jE = XE(4989),
      zE = XE(2391),
      QE = XE(3993);

    function SE() {
      var EE;
      const mE = null === (EE = document.querySelector(".JoystickZone")) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
      return mE && mE.width > 0 ? mE : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const iE = (0, OE.memo)((function() {
        const {
          t: EE
        } = (0, yE.F)(), mE = (0, PE.j)();
        (0, jE.b)();
        const [XE, uE] = (0, OE.useState)((() => TE.f.getItem(bE) ? null : "move")), pE = (0, OE.useRef)({
          step: XE,
          covered: mE
        });
        pE.current = {
          step: XE,
          covered: mE
        };
        const UE = null !== XE;
        (0, OE.useEffect)((() => {
          if (UE) return (0, QE.f)()
        }), [UE]), (0, OE.useEffect)((() => {
          if (!UE) return;
          const EE = new Map,
            mE = new Map,
            XE = XE => {
              if (pE.current.covered) return;
              const OE = SE();
              for (const qE of Array.from(XE.changedTouches)) {
                const XE = (lE = OE, UE = qE.clientX, DE = qE.clientY, UE >= lE.left && UE <= lE.right && DE >= lE.top && DE <= lE.bottom);
                mE.set(qE.identifier, {
                  x: qE.clientX,
                  onStick: XE
                }), "break" !== pE.current.step || XE || EE.set(qE.identifier, setTimeout((() => {
                  uE("done")
                }), 700))
              }
              var lE, UE, DE
            },
            OE = EE => {
              for (const XE of Array.from(EE.changedTouches)) {
                const EE = mE.get(XE.identifier);
                void 0 === EE || pE.current.covered || ("move" === pE.current.step && EE.onStick ? uE("look") : "look" === pE.current.step && !EE.onStick && Math.abs(XE.clientX - EE.x) > 30 && uE("break"))
              }
            },
            lE = XE => {
              for (const uE of Array.from(XE.changedTouches)) clearTimeout(EE.get(uE.identifier)), EE.delete(uE.identifier), mE.delete(uE.identifier)
            };
          return document.addEventListener("touchstart", XE, {
            passive: !0
          }), document.addEventListener("touchmove", OE, {
            passive: !0
          }), document.addEventListener("touchend", lE, {
            passive: !0
          }), document.addEventListener("touchcancel", lE, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", XE), document.removeEventListener("touchmove", OE), document.removeEventListener("touchend", lE), document.removeEventListener("touchcancel", lE);
            for (const mE of EE.values()) clearTimeout(mE)
          }
        }), [UE]), (0, OE.useEffect)((() => {
          UE && !mE && TE.f.setItem(bE, !0)
        }), [UE, mE]);
        const [, DE] = (0, OE.useState)(0);
        if ((0, OE.useEffect)((() => {
            if ("move" !== XE) return;
            const EE = setInterval((() => {
              DE((EE => EE + 1))
            }), 500);
            return () => {
              clearInterval(EE)
            }
          }), [XE]), (0, OE.useEffect)((() => {
            if ("done" !== XE) return;
            const EE = setTimeout((() => {
              uE(null)
            }), 2500);
            return () => {
              clearTimeout(EE)
            }
          }), [XE]), null === XE) return null;
        const qE = {
            move: EE("controls:touchCoachMove"),
            look: EE("controls:touchCoachLook"),
            break: EE("controls:touchCoachBreak"),
            done: EE("controls:touchCoachDone")
          } [XE],
          IE = "move" === XE ? function() {
            var EE;
            const mE = null === (EE = document.querySelector(".JoystickBase")) || void 0 === EE ? void 0 : EE.getBoundingClientRect(),
              XE = mE && mE.width > 0 ? mE : SE();
            return {
              left: XE.right + 4 * (0, zE.getRemInPx)(),
              top: XE.top + XE.height / 2
            }
          }() : null;
        return (0, CE.jsxs)("div", {
          className: lE()("TouchControlsCoach", `Step-${XE}`, {
            Covered: mE
          }),
          children: ["done" !== XE && (0, CE.jsxs)("div", {
            className: "TouchCoachTarget",
            style: IE ? {
              left: IE.left,
              top: IE.top
            } : void 0,
            children: ["move" !== XE && (0, CE.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, CE.jsx)(HE, {})]
          }), (0, CE.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== XE && (0, CE.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(XE) + 1, "/3"
              ]
            }), qE]
          })]
        })
      })),
      sE = (0, OE.memo)((function() {
        const EE = (0, JE.l)("survivalOnboarding"),
          {
            isTouchScreen: mE
          } = (0, oE.m)(["isTouchScreen"]);
        return EE ? (0, CE.jsxs)(CE.Fragment, {
          children: [mE && "coach" === EE.touch && (0, CE.jsx)(iE, {}), mE && "card" === EE.touch && (0, CE.jsx)(hE, {})]
        }) : null
      }));
    var RE = XE(2778);

    function BE(EE) {
      let {
        goals: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), {
        steps: uE,
        current: OE
      } = mE, pE = uE.filter((EE => EE.done)).length, UE = uE[OE];
      return (0, CE.jsxs)("div", {
        className: lE()("StarterGoalsCard", {
          AllDone: void 0 === UE
        }),
        children: [(0, CE.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, CE.jsx)("span", {
            children: XE("classicGame:starterGoalsTitle")
          }), (0, CE.jsxs)("span", {
            children: [pE, "/", uE.length]
          })]
        }), UE && (0, CE.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, CE.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, CE.jsx)(RE.e, {
              itemName: UE.icon,
              amount: 0
            })
          }), (0, CE.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, CE.jsx)("div", {
              children: XE(UE.textKey)
            }), (0, CE.jsx)("div", {
              className: "StarterGoalsHint",
              children: XE(UE.hintKey)
            })]
          })]
        }, UE.textKey)]
      })
    }
    var fE = XE(1897);
    const KE = (0, OE.memo)((function() {
      return (0, jE.b)(), (0, CE.jsx)(gE, {})
    }));
    class gE extends OE.Component {
      constructor(EE) {
        super(EE), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = cE.n.subscribe("TopRightHelper", (EE => {
          this.showQueue.push(EE), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        cE.n.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(EE, mE) {
        this.justShowed && (this.justShowed = !1, this.setState({
          currState: "slideIn"
        }), this.slideOutTimeout = setTimeout((() => {
          this.setState({
            currState: "slideOut"
          })
        }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
          this.showQueue.shift(), this.currMessage = null, this.setState({
            showQueue: this.showQueue,
            currState: null
          })
        }), 1e3 * (this.currMessage.duration || 8)))
      }
      render() {
        let EE, mE, XE, uE, OE, pE = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, EE = "slideIn") : "slideOut" === this.state.currState ? EE = "slideOut" : null === this.currMessage && (pE = !1), this.currMessage) {
          const pE = this.currMessage.color || "rgb(102, 102, 102)";
          mE = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === EE ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, XE = {
            backgroundColor: pE
          }, uE = {
            animation: "2s " + ("slideOut" === EE ? "CloseNotification" : "ExpandNotification")
          }, OE = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === EE ? "textDisappear" : "textAppear")
          }
        }
        return pE ? (0, CE.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...mE
          },
          children: [(0, CE.jsx)("div", {
            className: "LeftSide",
            style: XE,
            children: (0, CE.jsx)(fE.d, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, CE.jsx)("div", {
            className: "RightSide",
            style: uE,
            children: (0, CE.jsx)("div", {
              className: "HelperText",
              style: OE,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var WE = XE(3951),
      xE = XE(10063),
      NE = XE(2853),
      FE = XE(12726),
      wE = XE(6489),
      GE = XE(460),
      vE = XE(452),
      nE = XE(2785),
      VE = XE(2682);
    const YE = -2;
    var kE = XE(38823),
      rE = XE(1912);
    const ZE = (EE, mE) => (null === EE || void 0 === EE ? void 0 : EE.idx) === mE ? EE.amount : null,
      dE = (EE, mE) => {
        let XE = EE,
          uE = !1;
        for (const OE of mE) null !== OE && (uE = !0, XE > 0 && (XE -= OE));
        return {
          displayedAmt: XE,
          shown: !uE || XE > 0
        }
      };
    const aE = EE => {
      let {
        idx: mE
      } = EE;
      return (0, rE.w)() ? null : (0, CE.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: mE < 9 ? mE + 1 : 0
      })
    };

    function tE(EE) {
      let {
        idx: mE,
        draggedInfo: XE,
        specialItemInfo: uE,
        craftFlyHoldbackInfo: OE,
        ...pE
      } = EE;
      const lE = mE === YE ? uE : null;
      return (0, CE.jsx)(Em, {
        idx: mE,
        draggedHeld: ZE(XE, mE),
        specialHeld: ZE(uE, mE),
        craftHeld: ZE(OE, mE),
        specialName: null === lE || void 0 === lE ? void 0 : lE.name,
        specialAmount: null === lE || void 0 === lE ? void 0 : lE.amount,
        specialAttributes: null === lE || void 0 === lE ? void 0 : lE.attributes,
        ...pE
      })
    }
    const Em = (0, OE.memo)((function(EE) {
      var mE, XE, uE;
      let {
        idx: OE,
        setHovered: pE,
        pointerDown: UE,
        pointerUp: DE,
        draggedHeld: qE,
        specialHeld: IE,
        craftHeld: cE,
        specialName: ME,
        specialAmount: eE,
        specialAttributes: AE,
        defaultIconB64: PE = null,
        variation: oE,
        isSelected: JE = !1,
        hotbarHighlighted: TE = !1,
        hoverDisabled: yE = !1,
        showNumber: bE = !1,
        showNewDot: HE = !1
      } = EE;
      const hE = (0, VE.j)("inventory", (EE => OE === YE ? null : (0, kE.k)(EE, OE)));
      let jE, zE, QE, SE;
      if (OE === YE) void 0 !== ME && (jE = ME, QE = eE, SE = AE);
      else if (hE) {
        var iE;
        jE = hE.name, zE = hE.icon, QE = null !== (iE = hE.amount) && void 0 !== iE ? iE : 0, SE = hE.attributes
      }
      const sE = null === (mE = SE) || void 0 === mE || null === (XE = mE.customAttributes) || void 0 === XE ? void 0 : XE.enchantmentTier,
        BE = (0, nE.g)(SE),
        {
          displayedAmt: fE,
          shown: KE
        } = dE(QE, [qE, IE, cE]),
        gE = jE && KE,
        WE = void 0 !== oE && function(EE, mE) {
          const {
            enchantable: XE,
            salvageable: uE
          } = LE.gameBridge.latest("stationItems");
          return "Enchanting Table" === EE ? !0 === XE[mE] : "Salvaging Table" === EE && !0 === uE[mE]
        }(oE, jE);
      return (0, CE.jsxs)("div", {
        className: lE()("InvenItem", {
          Highlighted: gE && WE,
          Selected: JE,
          HotbarHighlighted: TE,
          HoverDisabled: yE
        }),
        onPointerEnter: () => {
          null === pE || void 0 === pE || pE(!0)
        },
        onPointerLeave: () => {
          null === pE || void 0 === pE || pE(!1)
        },
        onPointerDown: UE,
        onPointerUp: DE,
        "data-inven-idx": OE,
        children: [gE && (0, CE.jsx)(RE.e, {
          itemName: null !== (uE = zE) && void 0 !== uE ? uE : jE,
          amount: fE,
          enchantmentTier: sE,
          bar: BE
        }), gE && HE && (0, CE.jsx)("div", {
          className: "InvenItemNewDot"
        }), bE && (0, CE.jsx)(aE, {
          idx: OE
        }), PE && !gE && (0, CE.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${PE})`
          }
        })]
      })
    }));
    var mm = XE(12504),
      Xm = XE(41747);

    function um(EE) {
      var mE, XE, uE, pE;
      let {
        slotIdx: UE
      } = EE;
      const IE = (0, VE.j)("hotbar", (EE => {
          var mE;
          return null !== (mE = EE.items[UE]) && void 0 !== mE ? mE : null
        })),
        cE = (0, VE.j)("hotbar", (EE => EE.ammo)),
        [LE, ME] = (0, OE.useState)(!1),
        eE = (0, OE.useRef)(null),
        [AE, PE] = (0, OE.useState)(null),
        [oE, TE] = (0, OE.useState)(null),
        yE = (0, JE.d)("maxAuraLevel"),
        bE = (0, wE.e)(),
        HE = (0, WE.c)(),
        hE = (0, OE.useCallback)((() => {
          if (clearTimeout(eE.current), IE) {
            var EE, mE, XE, uE;
            const UE = IE.displayName,
              DE = [],
              qE = Array.isArray(UE) ? UE : [UE],
              CE = {
                fontStyle: null !== (EE = IE.attributes.customAttributes) && void 0 !== EE && EE.author ? "italic" : "normal"
              };
            for (const EE of qE) EE.str ? DE.push(EE) : DE.push({
              str: EE,
              style: CE
            });
            if (null !== (mE = IE.attributes.customAttributes) && void 0 !== mE && mE.enchantments) {
              DE.push(" ");
              const EE = Object.entries(IE.attributes.customAttributes.enchantments).sort(((EE, mE) => mE[1] - EE[1])),
                mE = IE.attributes.customAttributes.enchantmentData;
              for (const [XE, uE] of EE) {
                var OE, pE;
                const EE = null !== (OE = null === mE || void 0 === mE || null === (pE = mE[XE]) || void 0 === pE ? void 0 : pE.icon) && void 0 !== OE ? OE : `${XE} Enchantment`;
                var lE;
                if (uE < 4)
                  for (let mE = 0; mE < uE; mE++) DE.push({
                    icon: EE,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else DE.push({
                  icon: EE,
                  style: {
                    fontSize: "1.5em"
                  }
                }), DE.push(null !== (lE = (0, GE.v)(uE)) && void 0 !== lE ? lE : uE.toString())
              }
            }
            PE(DE), TE(null !== (XE = null === (uE = IE.attributes.customAttributes) || void 0 === uE ? void 0 : uE.enchantmentTier) && void 0 !== XE ? XE : null)
          } else PE(null), TE(null);
          ME(!0), HE();
          const UE = null === IE || void 0 === IE ? void 0 : IE.attributes.customAttributes;
          void 0 === (null === UE || void 0 === UE ? void 0 : UE.shotsLeft) && (eE.current = setTimeout((() => {
            ME(!1)
          }), 2e3))
        }), [null === IE || void 0 === IE ? void 0 : IE.name, UE, null === IE || void 0 === IE ? void 0 : IE.instance, null === IE || void 0 === IE ? void 0 : IE.displayName]);
      (0, OE.useEffect)((() => (hE(), () => {
        clearTimeout(eE.current), ME(!1)
      })), [null === IE || void 0 === IE ? void 0 : IE.name, UE, null === IE || void 0 === IE ? void 0 : IE.instance, hE]);
      const jE = null === IE || void 0 === IE || null === (mE = IE.attributes.customAttributes) || void 0 === mE ? void 0 : mE.shotsLeft,
        zE = void 0 === jE ? null : (0, CE.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${jE}|${IE.requiresAmmo?`${cE}x${IE.clipSize}`:IE.clipSize}`
        }),
        QE = (0, mm.j)();
      (0, DE.c)(Xm.c, HE);
      const SE = IE && null !== (XE = null === (uE = (0, Xm.h)()) || void 0 === uE ? void 0 : uE(IE)) && void 0 !== XE ? XE : null;
      return (0, CE.jsx)(CE.Fragment, {
        children: LE && IE && !QE.showing && !bE ? (0, CE.jsxs)("div", {
          className: lE()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === yE,
            Enchanted: null !== oE
          }),
          style: {
            "--enchantmentColour": null !== (pE = GE.Y[oE]) && void 0 !== pE ? pE : GE.Y.None,
            "--duration": oE ? (0, GE.U)(oE) + "s" : void 0
          },
          children: [SE, null === SE && oE && (0, CE.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, CE.jsx)(qE.c, {
              text: AE
            }), zE]
          }), null === SE && (0, CE.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, CE.jsx)(qE.c, {
              text: AE
            }), zE]
          })]
        }) : null
      })
    }
    let Om = 0;

    function pm() {
      return Om += 1, Om
    }

    function lm(EE, mE) {
      let XE = 0;
      for (const uE of EE) "ingredient" !== uE.kind && uE.yC === mE && (XE += uE.amount);
      return XE > 0 ? {
        idx: mE,
        amount: XE
      } : null
    }

    function Um(EE) {
      var mE, XE;
      let {
        anim: uE,
        onComplete: pE
      } = EE;
      const UE = null !== (mE = uE.delayMs) && void 0 !== mE ? mE : 0,
        DE = null !== (XE = uE.durationMs) && void 0 !== XE ? XE : 350,
        [qE, IE] = (0, OE.useState)(uE.from),
        [cE, LE] = (0, OE.useState)(0 === UE),
        [ME, eE] = (0, OE.useState)(!1),
        AE = (0, OE.useRef)(!1);
      return (0, OE.useEffect)((() => {
        let EE, mE;
        const XE = () => {
            AE.current = !0, LE(!0), EE = requestAnimationFrame((() => {
              mE = requestAnimationFrame((() => {
                IE({
                  x: uE.to.x,
                  y: uE.to.y
                }), eE(!0)
              }))
            }))
          },
          OE = AE.current ? 0 : UE;
        let lE;
        OE > 0 ? lE = setTimeout(XE, OE) : XE();
        const qE = setTimeout((() => {
          pE(uE.id)
        }), OE + DE + 50);
        return () => {
          clearTimeout(lE), cancelAnimationFrame(EE), cancelAnimationFrame(mE), clearTimeout(qE)
        }
      }), [uE.id, uE.to.x, uE.to.y, pE, UE, DE]), (0, CE.jsx)("div", {
        className: lE()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === uE.kind,
          Waiting: !cE,
          Arrived: ME
        }),
        style: {
          left: qE.x,
          top: qE.y,
          "--fly-duration": `${DE}ms`
        },
        children: (0, CE.jsx)(RE.e, {
          itemName: uE.itemName,
          amount: uE.amount
        })
      })
    }
    var Dm = XE(1394),
      qm = XE(1401),
      Cm = XE(756),
      Im = XE(6445),
      cm = XE(6448);
    var Lm = XE(12841),
      Mm = XE(4396),
      em = XE(12816),
      Am = XE(12833),
      Pm = XE(12839);
    var om = XE(12824),
      Jm = XE(1433);
    const Tm = "--touch-hotbar-moved-keys-reach";

    function ym(EE) {
      var mE, XE, uE;
      const OE = EE.documentElement,
        pE = OE.classList,
        lE = null === (mE = EE.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === mE ? void 0 : mE.closest(".BottomMiddleElements"),
        UE = EE.querySelector(".EntireInventoryWrapper"),
        DE = null === UE || void 0 === UE ? void 0 : UE.querySelector(".Inventory");
      if (!pE.contains("TouchHotbar") || !pE.contains("TouchHotbarKeysAbove") || !em.n.some((EE => pE.contains(EE))) || null === lE || void 0 === lE || !lE.classList.contains("TouchInventoryOpen") || !UE || !DE || !1 !== (null === (XE = EE.defaultView) || void 0 === XE || null === (uE = XE.matchMedia) || void 0 === uE ? void 0 : uE.call(XE, Jm.e).matches)) return void OE.style.removeProperty(Tm);
      const qE = OE.style.getPropertyValue(Tm);
      OE.style.setProperty(Tm, "0px");
      const CE = DE.getBoundingClientRect();
      if (0 === CE.width) return void("" === qE ? OE.style.removeProperty(Tm) : OE.style.setProperty(Tm, qE));
      const IE = Array.from(lE.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        cE = IE.filter((EE => EE.hasAttribute("data-pressing"))).map((EE => {
          const mE = EE.style.transform;
          return EE.style.transform = "none", {
            key: EE,
            own: mE
          }
        })),
        LE = IE.map(om.f).filter((EE => null !== EE));
      for (const {
          key: ME,
          own: eE
        }
        of cE) ME.style.transform = eE;
      OE.style.setProperty(Tm, `${function(EE,mE,XE){const uE=EE.filter((EE=>EE.left<mE.right+em.d&&EE.right>mE.left-em.d));if(0===uE.length)return 0;const OE=Math.min(...uE.map((EE=>EE.top)));return Math.max(0,Math.ceil(XE-OE))}(LE,CE,UE.getBoundingClientRect().bottom)}px`)
    }
    var bm = XE(1617),
      Hm = XE(38858),
      hm = XE(38844),
      jm = XE(4274);
    const zm = new Set(["inventory", "ironChestPasskeyInput"]);
    var Qm = XE(6635),
      Sm = XE(2875);
    const im = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      sm = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let Rm = null;

    function Bm() {
      var EE, mE;
      return null !== (EE = null === (mE = Rm) || void 0 === mE ? void 0 : mE.state) && void 0 !== EE ? EE : null
    }

    function fm(EE) {
      const mE = function(EE) {
          return sm.flatMap((mE => {
            if ("draggedInfo" !== mE && "specialItemInfo" !== mE) return [EE[mE]];
            const XE = EE[mE];
            return [XE, ...im.map((EE => null === XE || void 0 === XE ? void 0 : XE[EE]))]
          }))
        }(EE),
        XE = null === Rm || (uE = Rm.key, OE = mE, !uE.every(((EE, mE) => Object.is(EE, OE[mE]))));
      var uE, OE;
      Rm = {
        state: EE,
        key: mE
      }, XE && cE.n.DI("inventoryDraggedItemUpdated", EE)
    }

    function Km() {
      Rm = null
    }
    const gm = (0, OE.memo)((function() {
        const [EE, mE] = (0, OE.useState)(0), XE = (0, JE.l)("useFullInventory"), uE = (0, JE.d)("highlightedHotbarSlots"), {
          isTouchScreen: pE,
          deathScreenShown: UE
        } = (0, oE.m)(["isTouchScreen", "deathScreenShown"]), qE = (0, Dm.m)(), IE = null !== qE && "inventory" !== qE, ME = (0, Sm.e)(), eE = function(EE, mE, XE) {
          return EE && !mE && !XE
        }(UE, ME, (0, Qm.i)()), AE = (0, Lm.e)(), PE = pE && "above" === AE;
        ! function(EE, mE, XE) {
          (0, OE.useLayoutEffect)((() => {
            const uE = document.documentElement.classList;
            return EE && (uE.add("TouchHotbar"), uE.toggle("TouchHotbarKeysAbove", "above" === mE), uE.toggle("TouchHotbarBagOnly", "bagOnly" === mE), uE.toggle("TouchHotbarHasBag", XE)), (0, Im.k)(), cE.n.DI(cm.e), () => {
              uE.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Im.k)(), (0, cm.r)()
            }
          }), [EE, mE, XE])
        }(pE, AE, XE);
        const [TE, yE] = (0, xE.b)("changedHotbarUsingNumkeys", !0), bE = (0, VE.j)("hotbar", (EE => EE.selectedSlot)), HE = null !== bE && void 0 !== bE ? bE : EE, hE = (0, wE.j)(), jE = (0, WE.c)(), zE = (0, OE.useRef)(Bm()), QE = (0, DE.f)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, DE.c)("inventoryDraggedItemUpdated", (EE => {
          zE.current = EE, jE()
        })), (0, OE.useEffect)((() => {
          const EE = Bm();
          EE !== zE.current && (zE.current = EE, jE())
        }), [jE]), (0, VE.e)("hotbarScrolled", (EE => {
          null === bE && iE(EE)
        })), (0, VE.e)("hotbarSlotRequested", (EE => {
          SE(EE), yE(!1)
        })), (0, VE.e)("numberKeyPressed", (() => {
          yE(!1)
        })), (0, VE.e)("hotbarDropRequested", (EE => {
          if (hE) return;
          const mE = LE.gameBridge.latest("hotbar").items[HE];
          if (mE) {
            var XE;
            const uE = EE && null !== (XE = mE.amount) && void 0 !== XE ? XE : 1;
            LE.gameBridge.send("removeInventoryItem", {
              slot: HE,
              amount: uE,
              drop: !0
            })
          }
        }));
        const SE = EE => {
            LE.gameBridge.send("selectHotbarSlot", EE), mE(EE)
          },
          iE = EE => {
            hE || SE((HE + EE + Cm.l) % Cm.l)
          };
        let sE, RE = null,
          BE = null,
          fE = EE => EE => {},
          KE = EE => mE => {
            hE || SE(EE)
          },
          gE = EE => EE => {},
          NE = [];
        if (ME) {
          var FE;
          const EE = zE.current;
          if (null === EE || void 0 === EE || !EE.setHovered) return (0, CE.jsx)("div", {
            className: lE()("HotBarContainer", {
              Touch: pE,
              KeysAbove: PE
            }),
            children: (0, CE.jsx)("div", {
              className: "HotBar"
            })
          });
          RE = EE.draggedInfo, BE = EE.specialItemInfo, fE = EE.setHovered, KE = EE.pointerDown, gE = EE.pointerUp, sE = EE.variation, NE = null !== (FE = EE.craftFlyAnims) && void 0 !== FE ? FE : []
        }
        return (0, CE.jsxs)("div", {
          className: lE()("HotBarContainer", {
            Touch: pE,
            PopupOpen: pE && IE,
            KeysAbove: PE
          }),
          children: [(0, CE.jsxs)("div", {
            className: lE()("HotBar", {
              HoverDisabled: QE
            }),
            children: [pE && (0, CE.jsx)(Wm, {
              useFullInventory: XE,
              inventoryOpen: ME,
              bagHidden: eE
            }), !pE && (0, CE.jsxs)(CE.Fragment, {
              children: [(0, CE.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, CE.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, CE.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((EE, mE) => (0, CE.jsx)(tE, {
                idx: mE,
                draggedInfo: RE,
                specialItemInfo: BE,
                craftFlyHoldbackInfo: lm(NE, mE),
                setHovered: fE(mE),
                pointerDown: KE(mE),
                pointerUp: gE(mE),
                variation: sE,
                isSelected: mE === HE,
                hotbarHighlighted: !0 === (null === uE || void 0 === uE ? void 0 : uE.includes(mE)),
                hoverDisabled: QE,
                showNumber: TE && !pE
              }, mE)))
            }), !pE && (0, CE.jsxs)(CE.Fragment, {
              children: [(0, CE.jsx)("div", {
                className: "HotBarFiller"
              }), (0, CE.jsxs)("div", {
                className: lE()("HotBarBagStack", {
                  NoBag: !XE
                }),
                children: [(0, CE.jsx)(xm, {
                  holdingItem: null !== RE
                }), (0, CE.jsx)("div", {
                  className: lE()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !XE || eE
                  }),
                  onPointerDown: () => {
                    Dm.f.toggleDialog("inventory")
                  },
                  children: (0, CE.jsx)(wm, {})
                })]
              })]
            })]
          }), (0, CE.jsx)(um, {
            slotIdx: HE
          })]
        })
      })),
      Wm = (0, OE.memo)((function(EE) {
        let {
          useFullInventory: mE,
          inventoryOpen: XE,
          bagHidden: uE
        } = EE;
        const pE = (0, JE.d)("maxAuraLevel"),
          UE = (0, OE.useRef)(null),
          DE = (0, wE.h)(),
          qE = (0, FE.b)() && !DE;
        return function(EE, mE, XE) {
            (0, OE.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", mE), cE.n.DI(cm.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [mE]), (0, OE.useLayoutEffect)((() => {
              const mE = EE.current.closest(".BottomMiddleElements");
              return mE.classList.toggle("TouchInventoryOpen", XE), () => {
                mE.classList.remove("TouchInventoryOpen")
              }
            }), [EE, XE])
          }(UE, qE, XE),
          function(EE, mE, XE) {
            (0, OE.useLayoutEffect)((() => {
              var mE;
              const uE = null === (mE = EE.current) || void 0 === mE ? void 0 : mE.closest(".BottomMiddleElements");
              if (!uE || XE) return;
              const OE = document.querySelector(Pm.m),
                pE = document.querySelector(Pm.e),
                lE = new ResizeObserver((() => {
                  ME(!1)
                }));
              let UE = "";
              const DE = new MutationObserver((EE => {
                  const mE = (0, Pm.r)(EE[0].target);
                  mE !== UE && (UE = mE, ME(!1))
                })),
                qE = new MutationObserver((() => {
                  ME(!1)
                })),
                CE = () => {
                  lE.disconnect(), DE.disconnect(), qE.disconnect();
                  const EE = document.querySelector(Pm.i);
                  EE && qE.observe(EE, {
                    childList: !0
                  });
                  const mE = document.querySelector(".JoystickZone"),
                    XE = null === mE || void 0 === mE ? void 0 : mE.querySelector(".Joystick");
                  XE && (UE = (0, Pm.r)(XE), DE.observe(XE, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const OE of [mE, document.querySelector(".BottomRightElements"), uE, uE.querySelector(".HotBarGameItemsContainer"), ...(0, em.D)(uE), ...uE.querySelectorAll(em.k), ...document.querySelectorAll(Pm.n), EE]) OE && lE.observe(OE)
                };
              let IE = null,
                LE = !1;
              const ME = EE => {
                  LE ||= EE, IE ??= requestAnimationFrame((() => {
                    IE = null, LE && (LE = !1, CE()), (0, Am.e)(document)
                  }))
                },
                eE = new MutationObserver((() => {
                  ME(!0)
                }));
              eE.observe(uE, {
                childList: !0
              });
              for (const EE of (0, em.F)(uE)) eE.observe(EE, {
                childList: !0,
                subtree: !0
              });
              eE.observe(OE, {
                childList: !0,
                subtree: !0
              }), eE.observe(pE, {
                childList: !0
              }), (0, Am.e)(document), CE();
              const AE = () => {
                  ME(!0)
                },
                PE = [(0, cE.q)(Mm.d, AE), (0, cE.q)(cm.e, AE)],
                oE = new MutationObserver((() => {
                  ME(!1)
                }));
              return EE.current && oE.observe(EE.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                oE.disconnect(), null !== IE && cancelAnimationFrame(IE), lE.disconnect(), DE.disconnect(), qE.disconnect(), eE.disconnect();
                for (const EE of PE) EE()
              }
            }), [EE, mE, XE])
          }(UE, qE, XE),
          function(EE, mE) {
            (0, OE.useLayoutEffect)((() => {
              if (!mE || !EE.current) return;
              const XE = new ResizeObserver((() => {
                UE()
              }));
              let uE = null;
              const OE = () => {
                const EE = document.querySelector(".EntireInventoryWrapper .Inventory");
                return EE && EE !== uE && (uE = EE, XE.observe(EE)), null !== EE
              };
              let pE = null,
                lE = 0;
              const UE = () => {
                pE ??= requestAnimationFrame((() => {
                  pE = null;
                  const EE = OE();
                  ym(document), !EE && ++lE < 60 && UE()
                }))
              };
              OE(), ym(document), UE(), XE.observe(EE.current), window.addEventListener("resize", UE);
              const DE = [(0, cE.q)(Mm.d, UE), (0, cE.q)(cm.e, UE)];
              return () => {
                XE.disconnect(), window.removeEventListener("resize", UE);
                for (const EE of DE) EE();
                null !== pE && cancelAnimationFrame(pE), document.documentElement.style.removeProperty(Tm)
              }
            }), [EE, mE])
          }(UE, XE), (0, CE.jsxs)("div", {
            ref: UE,
            className: lE()("TouchInventoryKeys", {
              NoAuraBar: 0 === pE,
              InventoryOpen: XE
            }),
            children: [(0, CE.jsx)(xm, {
              touchKey: !0
            }), (0, CE.jsx)("div", {
              className: lE()("TouchInventoryKey BagKey", {
                Hidden: !mE,
                HiddenByDeathScreen: uE
              }),
              ...bm.e,
              children: (0, CE.jsx)(wm, {
                touchKey: !0
              })
            })]
          })
      })),
      xm = (0, OE.memo)((function(EE) {
        var mE, XE;
        let {
          touchKey: uE = !1,
          holdingItem: OE = !1
        } = EE;
        const pE = (0, FE.b)(),
          UE = (0, wE.h)(),
          DE = (0, Hm.f)(),
          qE = uE && null !== (mE = null === DE || void 0 === DE ? void 0 : DE.opens) && void 0 !== mE ? mE : null;
        return (0, CE.jsx)("div", {
          className: uE ? lE()("TouchInventoryKey ShopKey", {
            Hidden: !pE || UE,
            ShopKeyGlow: null !== qE
          }) : lE()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !pE
          }),
          ...uE ? bm.e : {},
          children: (0, CE.jsx)(NE.c, {
            icon: (0, GE.Pb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              OE || (null !== qE ? cE.n.DI(hm.m, qE) : pE && Dm.f.openPage(vE.o.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (XE = null === DE || void 0 === DE ? void 0 : DE.goldDot) && void 0 !== XE ? XE : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Nm(EE) {
      let {
        player: mE
      } = EE;
      return mE.some((EE => null !== EE && GE.zc.includes(EE.name)))
    }

    function Fm(EE) {
      EE.creative || TE.f.getItem("LogInInventoryRedDotTutorialComplete") || (Nm(EE) ? (cE.n.DI("RedDotOpenInventoryIcon", !0), cE.n.DI("TouchTutorialOpenInventoryIcon", !0)) : (cE.n.DI("RedDotOpenInventoryIcon", !1), cE.n.DI("TouchTutorialOpenInventoryIcon", !1)))
    }
    const wm = (0, OE.memo)((function(EE) {
      let {
        touchKey: mE = !1
      } = EE;
      return (0, OE.useEffect)((() => {
        (0, wE.d)() || Fm(LE.gameBridge.latest("inventory"))
      }), []), (0, VE.e)("inventory", (EE => {
        (0, wE.d)() || Fm(EE)
      })), (0, DE.c)("appManagerUpdated|menuStack", (EE => {
        "inventory" === (0, qm.u)(EE) && !(0, wE.d)() && Nm(LE.gameBridge.latest("inventory")) && (TE.f.setItem("LogInInventoryRedDotTutorialComplete", !0), cE.n.DI("RedDotOpenInventoryIcon", !1), cE.n.DI("TouchTutorialOpenInventoryIcon", !1))
      })), mE ? (0, CE.jsx)(NE.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Dm.f.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, CE.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          Dm.f.toggleDialog("inventory")
        },
        children: (0, CE.jsx)(NE.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: EE => {
            Dm.f.toggleDialog("inventory"), EE.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Gm = XE(5911),
      nm = XE(1931);
    const Vm = (0, nm.k)((EE => EE.PadSneakChip));

    function Ym(EE) {
      const [mE, XE, uE] = function(EE) {
        const mE = parseInt(EE.substring(1), 16),
          XE = (mE >> 16) / 255,
          uE = (mE >> 8 & 255) / 255,
          OE = (255 & mE) / 255,
          pE = Math.max(XE, uE, OE),
          lE = Math.min(XE, uE, OE),
          UE = (pE + lE) / 2,
          DE = pE - lE;
        if (0 === DE) return [0, 0, UE];
        const qE = DE / (1 - Math.abs(2 * UE - 1));
        let CE;
        CE = pE === XE ? (uE - OE) / DE % 6 : pE === uE ? (OE - XE) / DE + 2 : (XE - uE) / DE + 4;
        return [(60 * CE + 360) % 360, qE, UE]
      }(EE), OE = 0 === XE ? 0 : Math.min(.6, XE + .03), pE = uE > .5 ? -1 : 1, lE = km(uE + .09 * pE);
      return {
        panel: EE,
        slot: rm(mE, OE, lE),
        slotSelected: rm(mE, OE, km(lE + .2 * pE)),
        slotUnavailable: rm(mE, OE, km(uE + -.1 * pE))
      }
    }

    function km(EE) {
      return Math.min(1, Math.max(0, EE))
    }

    function rm(EE, mE, XE) {
      const uE = (1 - Math.abs(2 * XE - 1)) * mE,
        OE = uE * (1 - Math.abs(EE / 60 % 2 - 1)),
        pE = XE - uE / 2;
      let lE;
      return lE = EE < 60 ? [uE, OE, 0] : EE < 120 ? [OE, uE, 0] : EE < 180 ? [0, uE, OE] : EE < 240 ? [0, OE, uE] : EE < 300 ? [OE, 0, uE] : [uE, 0, OE], "#" + lE.map((EE => function(EE) {
        return Math.round(255 * EE).toString(16).padStart(2, "0")
      }(EE + pE))).join("")
    }
    var Zm = XE(4260),
      dm = XE(38792),
      am = XE(38795);

    function tm() {
      (0, OE.useEffect)((() => function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          XE = null,
          uE = -1 / 0,
          OE = null;
        const pE = () => {
          OE = null;
          const pE = (0, dm.j)((0, am.d)());
          pE !== XE && (XE = pE, uE = mE(), EE(pE))
        };
        pE();
        const lE = (0, am.i)((() => {
          null === OE && (OE = setTimeout(pE, Math.max(0, uE + 500 - mE())))
        }));
        return () => {
          lE(), null !== OE && (clearTimeout(OE), OE = null)
        }
      }((EE => {
        LE.gameBridge.send("setServerCookie", {
          key: Zm.b,
          value: EE
        })
      }))), [])
    }
    var EX = XE(41751),
      mX = XE.n(EX),
      XX = XE(7001),
      uX = XE(129),
      OX = XE(799),
      pX = XE(2200),
      lX = XE(2312),
      UX = XE(2619),
      DX = XE(2862),
      qX = XE(5582),
      CX = XE(41756),
      IX = XE(41791),
      cX = XE(2015);

    function LX(EE, mE) {
      for (let XE = 0; XE < EE.length; XE++)
        if (EE[XE].identifier === mE) return EE[XE];
      return null
    }

    function MX(EE, mE) {
      return null !== LX(EE, mE)
    }
    var eX = XE(6932),
      AX = XE(1626);
    const PX = ["touchstart", "touchend", "touchcancel"];
    const oX = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = EE => {
          this.touchesDown = EE.touches.length, this.due && 0 === this.touchesDown && this.putBack()
        }
      }
      keyboardUp() {
        if (!this.saved) {
          this.saved = {
            x: window.scrollX,
            y: window.scrollY,
            viewportTop: window.visualViewport.offsetTop,
            viewportLeft: window.visualViewport.offsetLeft
          };
          for (const EE of PX) window.addEventListener(EE, this.countTouches, {
            capture: !0,
            passive: !0
          })
        }
        this.due = !1, this.settled = !1
      }
      keyboardDown() {
        this.putBack()
      }
      keyboardSettled() {
        this.saved && (this.settled = !0, this.putBack())
      }
      putBack() {
        if (!this.saved) return;
        if (this.touchesDown > 0) return void(this.due = !0);
        this.due = !1;
        const {
          x: EE,
          y: mE,
          viewportTop: XE,
          viewportLeft: uE
        } = this.saved, OE = window.visualViewport;
        if (window.scrollX === EE && window.scrollY === mE && OE.offsetTop === XE && OE.offsetLeft === uE || window.scrollTo(EE, mE), this.settled) {
          this.saved = null, this.settled = !1;
          for (const EE of PX) window.removeEventListener(EE, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    eX.c.onRelease((() => {
      oX.keyboardSettled()
    }));
    var JX = XE(12630),
      TX = XE(12621),
      yX = XE(1184);

    function bX() {
      const {
        t: EE
      } = (0, yE.F)(), [mE, XE] = (0, OE.useState)(!1), [uE, pE] = (0, OE.useState)(0), [UE, DE] = (0, OE.useState)(null), qE = (0, OE.useRef)(null), IE = (0, OE.useRef)(null), cE = (0, JX.q)(), LE = (0, JX.m)();
      (0, OE.useEffect)((() => {
        if (!mE) return;
        const EE = EE => {
          var mE;
          EE.target instanceof Node && null !== (mE = qE.current) && void 0 !== mE && mE.contains(EE.target) || XE(!1)
        };
        return document.addEventListener("pointerdown", EE, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", EE, {
            capture: !0
          })
        }
      }), [mE]), (0, OE.useEffect)((() => {
        const EE = uE - performance.now();
        if (!mE || EE <= 0) return;
        const XE = setTimeout((() => {
          pE(0)
        }), EE);
        return () => {
          clearTimeout(XE)
        }
      }), [mE, uE]), (0, OE.useLayoutEffect)((() => {
        var EE;
        const XE = IE.current,
          uE = qE.current;
        if (!mE || !XE || !uE) return void DE(null);
        const OE = () => {
          const EE = uE.getBoundingClientRect(),
            mE = window.innerWidth - 8 - EE.left;
          XE.style.maxWidth = `${mE>=256?mE:window.innerWidth-16}px`;
          const OE = Math.max(8, Math.min(EE.left, window.innerWidth - 8 - XE.offsetWidth));
          DE({
            above: EE.bottom + XE.offsetHeight + 8 > window.innerHeight && EE.top > window.innerHeight - EE.bottom,
            shiftPx: OE - EE.left
          })
        };
        OE();
        const pE = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(OE);
        null === pE || void 0 === pE || pE.observe(null !== (EE = uE.closest(".Chat")) && void 0 !== EE ? EE : uE);
        const lE = (0, yX.r)(OE);
        return () => {
          null === pE || void 0 === pE || pE.disconnect(), lE()
        }
      }), [mE]);
      const ME = uE > performance.now();
      return (0, CE.jsxs)("div", {
        ref: qE,
        className: "QuickChat",
        children: [(0, CE.jsx)("button", {
          type: "button",
          className: lE()("QuickChatIconWrapper SmallTextLight", {
            Open: mE
          }),
          "aria-label": EE("touchKeys:quickChat"),
          "aria-expanded": mE,
          ...(0, cX.c)((() => {
            XE(!mE), pE(TX.j.nextClaimMs())
          }), "pointerup"),
          children: (0, CE.jsx)(fE.d, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), mE && (0, CE.jsx)("div", {
          ref: IE,
          className: lE()("QuickChatMenu", {
            Above: null === UE || void 0 === UE ? void 0 : UE.above
          }),
          style: {
            left: (null === UE || void 0 === UE ? void 0 : UE.shiftPx) || void 0
          },
          role: "menu",
          children: cE.map(((EE, mE) => (0, CE.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: lE()("QuickChatPhrase SmallTextLight", {
              Waiting: ME
            }),
            "data-replay-mask-text": void 0 !== LE[TX.g[mE]] || void 0,
            "aria-disabled": ME,
            ...(0, cX.c)((() => {
              var mE;
              TX.j.claim(performance.now()) ? (XE(!1), null === (mE = (0, lX.c)()) || void 0 === mE || mE.sendLine(EE)) : pE(TX.j.nextClaimMs())
            }), "pointerup"),
            children: (0, CE.jsx)("span", {
              className: "QuickChatPhraseText",
              children: EE
            })
          }, TX.g[mE])))
        })]
      })
    }
    var HX = XE(38548),
      hX = XE(41795),
      jX = XE(4241),
      zX = XE(39014),
      QX = XE(105);
    var SX = XE(39006);
    const iX = XE(41910),
      sX = ["enter", "t", "/"];

    function RX() {
      var EE, mE;
      (0, DX.b)();
      const XE = null !== (EE = null === (mE = (0, nm.h)()) || void 0 === mE ? void 0 : mE.getBoundButton("keyboardChannel")) && void 0 !== EE ? EE : null;
      return XE ? (0, CE.jsx)(UX.e, {
        className: "ChatInputChannelGlyph",
        glyph: XE
      }) : null
    }

    function BX() {
      const {
        t: EE
      } = (0, yE.F)(), {
        isTouchScreen: mE,
        isChatFoldedByPostMatch: XE,
        isUiHiddenByPostMatch: uE,
        isUiHiddenByCamera: pE
      } = (0, oE.m)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), UE = (0, SX.d)("experimentalNewHud"), IE = UE && mE && !uE && !XE, cE = (0, Sm.e)(), ME = mE && cE, AE = (0, rE.w)(), [PE, JE] = (0, OE.useState)(!1), TE = (0, OE.useRef)(PE), bE = (0, OE.useRef)(PE), HE = EE => {
        bE.current = EE, JE(EE)
      }, hE = (0, OE.useRef)(null), jE = function(EE) {
        const [mE, XE] = (0, OE.useState)(!1);
        return (0, OE.useLayoutEffect)((() => {
          var mE;
          const uE = null === (mE = EE.current) || void 0 === mE ? void 0 : mE.closest(".InGameUi");
          if (!uE) return;
          XE(uE.hasAttribute(IX.j));
          const OE = new MutationObserver((() => {
            (0, QX.flushSync)((() => {
              XE(uE.hasAttribute(IX.j))
            }))
          }));
          return OE.observe(uE, {
            attributes: !0,
            attributeFilter: [IX.j]
          }), () => {
            OE.disconnect()
          }
        }), [EE]), mE
      }(hE), {
        messages: QE,
        reportedPlayers: SE,
        channel: iE
      } = (0, qX.j)(), sE = (0, OE.useRef)(0), RE = (0, OE.useRef)(""), BE = (0, OE.useRef)(null);
      var KE;
      KE = BE, (0, OE.useEffect)((() => {
        if (!(0, uX.isIOS)()) return;
        const EE = KE.current;
        let mE = null;
        const XE = XE => {
            const uE = XE.changedTouches[0];
            mE = "none" === getComputedStyle(EE).pointerEvents ? {
              id: uE.identifier,
              y: uE.clientY
            } : null
          },
          uE = XE => {
            const uE = mE,
              OE = uE && LX(XE.changedTouches, uE.id);
            OE && (XE.preventDefault(), EE.scrollBy({
              top: uE.y - OE.clientY,
              behavior: "instant"
            }), uE.y = OE.clientY)
          };
        return EE.addEventListener("touchstart", XE, {
          passive: !0
        }), EE.addEventListener("touchmove", uE, {
          passive: !1
        }), () => {
          EE.removeEventListener("touchstart", XE), EE.removeEventListener("touchmove", uE)
        }
      }), [KE]);
      const [gE, WE] = (0, OE.useState)(!1), [xE, NE] = (0, OE.useState)(!1), FE = (0, OE.useRef)(gE), wE = (0, OE.useRef)(null), vE = (0, OE.useRef)(!1), nE = (0, OE.useRef)(!0), VE = (0, OE.useRef)(null), YE = (0, OE.useRef)(null), kE = (0, OE.useRef)(null), ZE = (0, OE.useRef)(mm);
      ZE.current = mm;
      const dE = (0, eE.h)();

      function aE() {
        HE(!0), kE.current.style.display = "flex", (0, uX.isIOS)() && YE.current.focus()
      }

      function tE() {
        TE.current = !1, HE(!1), YE.current.blur()
      }

      function Em(EE) {
        FE.current = EE, WE(EE)
      }

      function mm() {
        const EE = YE.current.value;
        YE.current.value = "", Xm(EE)
      }

      function Xm(EE) {
        (0, qX.i)(EE), (0, HX.i)(), sE.current = 0, Em(!1)
      }

      function um(EE, mE) {
        0 === sE.current && (RE.current = YE.current.value);
        const XE = (0, qX.h)(sE.current + EE, mE);
        sE.current = XE.stepsBack, YE.current.value = 0 === XE.stepsBack ? RE.current : XE.text, setTimeout((() => {
          YE.current && YE.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function Om() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        BE.current && (!EE && FE.current || nE.current || (BE.current.scrollTop = 1e5))
      }
      return (0, XX.c)(!0, PE, "ChatComponent", !0), (0, zX.b)("ChatOpen", PE), (0, OE.useEffect)((() => ((0, HX.t)(PE), () => {
          (0, HX.t)(!1)
        })), [PE]), (0, hX.h)(), (0, DE.c)("appManagerUpdated|menuStack", (() => {
          (0, pX.y)() && HE(!1)
        })), (0, OE.useEffect)((() => {
          YE.current.addEventListener("blur", (EE => {
            if (null === YE.current) return;
            Array.from(document.querySelectorAll(":hover")).some((EE => EE.classList.contains("ChatInputChannel") || EE.classList.contains("ChatMsgSelectWrapper"))) || ((0, uX.isMobile)() && TE.current && "" !== YE.current.value && ZE.current(), HE(!1))
          }));
          const EE = EE => {
            hE.current.contains(EE.target) || (0, lX.l)(EE.target) || HE(!1)
          };
          document.addEventListener("touchstart", EE, {
            capture: !0
          });
          const mE = EE => {
            (0, IX.m)(EE.target) && (TE.current = !1, HE(!1))
          };
          document.addEventListener("mousedown", mE, {
            capture: !0
          });
          const XE = () => {
              clearTimeout(wE.current), Em(!0)
            },
            uE = () => {
              clearTimeout(wE.current), wE.current = setTimeout((() => {
                Em(!1), Om()
              }), 4e3)
            },
            OE = EE => {
              EE.preventDefault()
            },
            pE = () => {
              (0, uX.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", OE, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", OE, {
                capture: !0
              })), document.pointerLockElement ? (bE.current && HE(!1), NE(!0), vE.current = !1, FE.current && Em(!1), Om()) : NE(!1)
            };
          BE.current.addEventListener("scroll", (() => {
            nE.current = Math.abs(BE.current.scrollTop) < 1
          }), {
            passive: !0
          }), BE.current.addEventListener("pointermove", (EE => {
            "touch" === EE.pointerType || vE.current || document.pointerLockElement || (vE.current = !0, clearTimeout(wE.current))
          })), BE.current.addEventListener("pointerleave", (EE => {
            "touch" !== EE.pointerType && (vE.current = !1, FE.current && uE())
          })), BE.current.addEventListener("pointerdown", (EE => {
            "touch" === EE.pointerType || document.pointerLockElement || (vE.current = !0, XE())
          })), BE.current.addEventListener("wheel", (EE => {
            document.pointerLockElement || EE.deltaY >= 0 && Math.abs(BE.current.scrollTop) < 1 || (XE(), vE.current || (wE.current = setTimeout((() => {
              Em(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), BE.current.addEventListener("touchstart", XE), BE.current.addEventListener("touchend", uE), BE.current.addEventListener("touchcancel", uE), document.addEventListener("pointerlockchange", pE);
          const lE = EE => {
            if (dE.shown && (TE.current || ! function(EE) {
                if ((0, zE.isTypingInInput)()) return !0;
                const mE = document.activeElement;
                return (mE instanceof HTMLButtonElement || "button" === (null === mE || void 0 === mE ? void 0 : mE.getAttribute("role"))) && ["Enter", " "].includes(EE.key)
              }(EE)) && !(0, jX.k)(Dm.f.stack()) && !LE.gameBridge.latest("connectedGame").replay)
              if (TE.current || !(0, pX.y)()) {
                if (TE.current) {
                  if ("ArrowUp" === EE.code || "ArrowDown" === EE.code) return um("ArrowUp" === EE.code ? 1 : -1, !1), void EE.stopPropagation();
                  if ("Tab" === EE.code) return qX.b.selectNextChannel(), EE.stopPropagation(), void EE.preventDefault();
                  if (EE.ctrlKey && fX.includes(iX[EE.keyCode])) return EE.preventDefault(), void EE.stopPropagation()
                }
                if ([...sX, "esc"].includes(mX()(EE)))
                  if ("esc" !== mX()(EE)) {
                    if (!TE.current || "/" !== mX()(EE)) {
                      if ("t" === mX()(EE)) {
                        if (TE.current) return void EE.stopPropagation();
                        EE.preventDefault()
                      }
                      TE.current && "" !== YE.current.value && ZE.current(), EE.repeat || (TE.current || "/" === mX()(EE) && (YE.current.value = "/", EE.preventDefault()), HE(!TE.current))
                    }
                  } else TE.current && (HE(!1), EE.stopPropagation());
                else TE.current && EE.stopPropagation()
              } else sX.includes(mX()(EE)) && !(0, pX.K)() && (EE.preventDefault(), EE.stopPropagation(), (0, pX.h)(EE))
          };
          document.addEventListener("keydown", lE, {
            capture: !0
          });
          const UE = BE.current;
          let DE = !1;
          const qE = new ResizeObserver((() => {
              DE && (DE = !1, Om())
            })),
            CE = () => {
              DE = !0, qE.unobserve(UE), qE.observe(UE)
            };
          VE.current = CE;
          const IE = new MutationObserver(CE);
          return IE.observe(UE, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", lE, {
              capture: !0
            }), document.removeEventListener("touchstart", EE, {
              capture: !0
            }), document.removeEventListener("mousedown", mE, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", pE), document.removeEventListener("wheel", OE, {
              capture: !0
            }), VE.current = null, IE.disconnect(), qE.disconnect(), clearTimeout(wE.current)
          }
        }), []), (0, lX.r)(YE, {
          open: () => {
            HE(!0)
          },
          close: () => {
            tE()
          },
          submit: () => {
            "" !== YE.current.value && mm(), tE()
          },
          stepHistory: () => {
            um(1, !0)
          },
          sendLine: EE => {
            Xm(EE), tE()
          },
          selectNextChannel: () => {
            qX.b.selectNextChannel()
          }
        }), (0, OE.useEffect)((() => ((0, HX.x)(aE), () => {
          (0, HX.x)(null)
        })), []), (0, OE.useEffect)((() => {
          var EE;
          (TE.current = PE, YE.current) && (PE ? (sE.current = 0, YE.current.focus()) : (YE.current.blur(), null === (EE = VE.current) || void 0 === EE || EE.call(VE)))
        }), [PE]),
        function(EE, mE) {
          (0, OE.useLayoutEffect)((() => {
            if (!mE) return;
            eX.c.hold(), oX.keyboardUp();
            const XE = EE.current.closest(".InGameHeaderAndChat"),
              uE = (0, AX.e)((EE => {
                let {
                  top: mE,
                  height: uE
                } = EE;
                XE.style.setProperty("--keyboard-top", `${mE+uE}px`)
              }));
            return () => {
              uE(), XE.style.removeProperty("--keyboard-top"), eX.c.release(), oX.keyboardDown()
            }
          }), [EE, mE])
        }(hE, PE && mE), (0, CE.jsx)(CE.Fragment, {
          children: (0, CE.jsxs)("div", {
            ref: hE,
            className: lE()("Chat", {
              Chatting: PE,
              UnderTouchInventory: ME,
              LinesWait: ME && !PE,
              ClosedOverPostMatch: uE && !PE,
              MinTouchText: UE && mE
            }),
            "data-camera-keeper": PE && (pE || jE) ? "" : void 0,
            children: [(0, CE.jsx)("div", {
              ref: BE,
              className: lE()("ChatMessages", {
                HideScrollbar: !gE && !PE,
                NoScrolling: !(0, uX.isMobile)() && xE,
                LinesLimited: UE && mE && !PE
              }),
              children: (0, CE.jsx)(CX.d, {
                messages: QE,
                reportedPlayers: SE,
                linesLimited: UE && mE
              })
            }), (mE || XE) && !IE && !PE && !ME && (0, CE.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, CE.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": EE("general:chat"),
                ...(0, cX.c)(aE, "pointerup"),
                children: (0, CE.jsx)(fE.d, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), mE && !UE && (0, CE.jsx)(bX, {})]
            }), (0, CE.jsxs)("div", {
              ref: kE,
              className: "ChatInputWrapper",
              style: {
                display: "" + (PE ? "flex" : "none")
              },
              children: [iE && (0, CE.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: iE.elementBgColor
                },
                onClick: EE => {
                  qX.b.selectNextChannel(), YE.current.focus()
                },
                children: (0, CE.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, CE.jsx)(qE.c, {
                    text: iE.elementContent
                  })
                })
              }), iE && AE && (0, CE.jsx)(RX, {}), (0, CE.jsx)("input", {
                className: "ChatInput",
                maxLength: GE.Dc,
                ref: YE,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": EE("general:chat"),
                placeholder: iE ? `${iE.channelName} Chat${"touchOnly"===(0,OX.d)()||AE?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const fX = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var KX = XE(4218),
      gX = XE(4221),
      WX = XE(41912),
      xX = XE(7710);
    const NX = "AtFloatingSpot",
      FX = "--floating-stick-size";

    function wX(EE, mE, XE, uE) {
      EE.style.display = "";
      const OE = EE.offsetWidth,
        pE = EE.offsetHeight,
        lE = Math.min(Math.max((mE.left + mE.right) / 2 - OE / 2, 8), window.innerWidth - 8 - OE);
      let UE = mE.top - XE - pE;
      const DE = [...uE].sort(((EE, mE) => mE.top - EE.top));
      for (const qE of DE) lE < qE.right && lE + OE > qE.left && UE < qE.bottom && UE + pE > qE.top && (UE = qE.top - 8 - pE);
      return UE < 8 ? (EE.style.display = "none", null) : (EE.style.transform = `translate(${lE-mE.left}px, ${UE-mE.top}px)`, {
        left: lE,
        top: UE,
        right: lE + OE,
        bottom: UE + pE
      })
    }

    function GX(EE) {
      const mE = [];
      for (const XE of document.querySelectorAll(EE)) {
        const EE = XE.getBoundingClientRect();
        EE.width > 0 && "visible" === getComputedStyle(XE).visibility && mE.push(EE)
      }
      return mE
    }

    function vX(EE, mE) {
      return EE.clientX >= mE.left - 8 && EE.clientX <= mE.right + 8 && EE.clientY >= mE.top - 8 && EE.clientY <= mE.bottom + 8
    }
    var nX = XE(12769);
    const VX = 1e3;
    class YX {
      constructor(EE) {
        this.deps = EE, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(EE) {
        EE && "armed" === this.phase ? this.setPhase("ready") : EE || "ready" !== this.phase || this.setPhase("armed")
      }
      lift() {
        return "ready" !== this.phase ? (this.cancel(), !1) : (this.setPhase("locked"), !0)
      }
      cancel() {
        "idle" !== this.phase && this.setPhase("idle")
      }
      suspend() {
        this.suspendArming(), this.cancel()
      }
      suspendArming() {
        this.suspended = !0, "locked" !== this.phase && this.cancel()
      }
      startTouch() {
        this.suspended = !1, this.cancel()
      }
      hold(EE, mE) {
        this.suspended || (this.offered ? mE || this.setPhase("idle") : EE && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), VX)) : EE || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(EE) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const mE = this.phase;
        this.phase = EE, this.deps.onPhase(EE, mE)
      }
    }
    const kX = 25 * Math.PI / 180,
      rX = 45 * Math.PI / 180;
    class ZX extends YX {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(EE, mE, XE) {
        this.speed = XE;
        const uE = Math.hypot(EE, mE),
          OE = uE > 0 ? Math.acos(Math.min(1, -mE / uE)) : Math.PI;
        this.hold(uE >= .8 && OE <= kX, uE >= .5 && OE <= rX)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var dX = XE(4307);

    function aX(EE) {
      return EE.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const tX = (0, OE.forwardRef)((function(EE, mE) {
      let {
        className: XE
      } = EE;
      const uE = "round" === (0, dX.vb)().hudShape;
      return (0, CE.jsx)("svg", {
        className: XE,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, CE.jsx)("rect", {
          ref: mE,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: uE ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Eu = XE(1649);

    function mu(EE, mE) {
      const XE = (0, OE.useRef)(mE);
      XE.current = mE;
      const uE = (0, OE.useRef)(EE);
      uE.current = EE, (0, OE.useEffect)((() => {
        if (!EE) return;
        const mE = EE => {
            XE.current(EE)
          },
          uE = () => {
            "hidden" === document.visibilityState && mE({
              cause: "hidden"
            })
          },
          OE = () => {
            mE({
              cause: "blur"
            })
          };
        let pE = window.innerWidth;
        const lE = () => {
            const EE = window.innerWidth !== pE;
            pE = window.innerWidth, mE({
              cause: "resize",
              widthChanged: EE
            })
          },
          UE = (0, Eu.m)((EE => {
            let {
              keepsMovement: XE
            } = EE;
            mE({
              cause: "unlock",
              keepsMovement: XE
            })
          }));
        return document.addEventListener("visibilitychange", uE), window.addEventListener("blur", OE), window.addEventListener("resize", lE), () => {
          UE(), document.removeEventListener("visibilitychange", uE), window.removeEventListener("blur", OE), window.removeEventListener("resize", lE)
        }
      }), [EE]), (0, VE.e)("localPlayerAliveSet", (() => {
        uE.current && XE.current({
          cause: "aliveSet"
        })
      }))
    }

    function Xu(EE, mE) {
      const XE = (0, OE.useRef)(null),
        uE = (0, OE.useRef)(mE);
      return uE.current = mE, (0, OE.useEffect)((() => {
        if (!EE) return;
        const {
          create: mE,
          elementRef: OE,
          ringRef: pE,
          classPrefix: lE
        } = uE.current, UE = {
          charging: `${lE}Charging`,
          armed: `${lE}Armed`,
          ready: `${lE}Ready`,
          locked: `${lE}Locked`
        };
        let DE = null;
        const qE = mE({
          onPhase: (EE, mE) => {
            const XE = OE.current;
            if (null !== XE) {
              for (const [mE, uE] of Object.entries(UE)) XE.classList.toggle(uE, mE === EE);
              if ("charging" === EE) DE = aX(pE.current);
              else if ("idle" === EE) {
                var lE;
                null === (lE = DE) || void 0 === lE || lE.cancel(), DE = null
              }
              var qE, CE;
              if ("armed" === EE && "charging" === mE && uE.current.onArmed(), "ready" === EE && nX.i.play("lockReady"), "locked" === EE) nX.i.play("lockLocked"), null === (qE = (CE = uE.current).onLocked) || void 0 === qE || qE.call(CE);
              "locked" === mE && uE.current.onUnlocked()
            }
          }
        });
        return XE.current = qE, () => {
          qE.cancel(), XE.current = null
        }
      }), [EE]), mu(EE, (EE => {
        const mE = XE.current;
        if (null === mE) return;
        const {
          keptBehindMovementPanels: OE,
          resizeEnds: pE
        } = uE.current;
        "unlock" === EE.cause && EE.keepsMovement && OE || "resize" === EE.cause && !(pE && EE.widthChanged) ? mE.suspendArming() : mE.suspend()
      })), XE
    }
    const uu = "data-joystick-tap";

    function Ou(EE) {
      var mE, XE;
      const uE = null === (mE = (XE = EE).closest) || void 0 === mE ? void 0 : mE.call(XE, `[${uu}]`);
      return uE instanceof HTMLElement ? uE : null
    }
    class pu {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var EE, mE;
        return null !== (EE = null === (mE = this.tap) || void 0 === mE ? void 0 : mE.id) && void 0 !== EE ? EE : null
      }
      land(EE, mE) {
        null === this.tap && (this.tap = {
          key: EE,
          id: mE.identifier,
          x: mE.clientX,
          y: mE.clientY
        }, (0, bm.g)(EE, !0))
      }
      slidFrom(EE) {
        const mE = this.tap,
          XE = mE ? EE.find((EE => EE.identifier === mE.id)) : void 0;
        return !XE || Math.hypot(XE.clientX - mE.x, XE.clientY - mE.y) <= 12 ? null : (this.end(!1), {
          identifier: mE.id,
          clientX: mE.x,
          clientY: mE.y
        })
      }
      end(EE) {
        const mE = this.tap;
        mE && (this.tap = null, (0, bm.g)(mE.key, !1), EE && mE.key.click())
      }
    }
    var lu = XE(4387);

    function Uu(EE, mE, XE) {
      const uE = function(EE, mE, XE) {
        const uE = XE.map((XE => ({
            left: Math.max(0, XE.left),
            top: Math.max(0, XE.top),
            right: Math.min(EE, XE.right),
            bottom: Math.min(mE, XE.bottom)
          }))).filter((EE => EE.right > EE.left && EE.bottom > EE.top)),
          OE = [...new Set([0, mE, ...uE.flatMap((EE => [EE.top, EE.bottom]))])].sort(((EE, mE) => EE - mE)),
          pE = [];
        for (let lE = 0; lE < OE.length - 1; lE++) {
          const mE = OE[lE],
            XE = OE[lE + 1],
            UE = uE.filter((EE => EE.top <= mE && EE.bottom >= XE)).map((EE => [EE.left, EE.right])).sort(((EE, mE) => EE[0] - mE[0]));
          let DE = 0;
          for (const [EE, uE] of UE) EE > DE && pE.push({
            left: DE,
            top: mE,
            right: EE,
            bottom: XE
          }), DE = Math.max(DE, uE);
          DE < EE && pE.push({
            left: DE,
            top: mE,
            right: EE,
            bottom: XE
          })
        }
        return pE
      }(EE, mE, XE);
      if (0 === uE.length) return 'path("M0 0Z")';
      if (1 === uE.length && 0 === uE[0].left && 0 === uE[0].top && uE[0].right === EE && uE[0].bottom === mE) return "";
      const OE = EE => Math.round(10 * EE) / 10;
      return `path("${uE.map((EE=>`M${OE(EE.left)} ${OE(EE.top)}H${OE(EE.right)}V${OE(EE.bottom)}H${OE(EE.left)}Z`)).join("")}")`
    }

    function Du(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const OE = [],
        pE = 2 * XE / uE;
      for (let lE = 0; lE < uE; lE++) {
        const uE = mE - XE + lE * pE,
          UE = uE + pE,
          DE = Math.min(Math.max(mE, uE), UE) - mE,
          qE = Math.sqrt(Math.max(0, XE * XE - DE * DE));
        OE.push({
          left: EE - qE,
          top: uE,
          right: EE + qE,
          bottom: UE
        })
      }
      return OE
    }
    var qu = XE(12787);

    function Cu(EE) {
      const mE = EE.getBoundingClientRect(),
        XE = {
          left: mE.left,
          top: mE.top,
          right: mE.right,
          bottom: mE.bottom
        },
        uE = (0, WX.g)(EE);
      if (uE.whole) return [XE];
      const OE = function(EE) {
          const mE = EE.right - EE.left,
            XE = EE.bottom - EE.top,
            uE = Math.min(mE, XE) / 2,
            OE = (EE.left + EE.right) / 2,
            pE = (EE.top + EE.bottom) / 2;
          return mE >= XE ? [{
            left: EE.left + uE,
            top: EE.top,
            right: EE.right - uE,
            bottom: EE.bottom
          }, ...Du(EE.left + uE, pE, uE), ...Du(EE.right - uE, pE, uE)] : [{
            left: EE.left,
            top: EE.top + uE,
            right: EE.right,
            bottom: EE.bottom - uE
          }, ...Du(OE, EE.top + uE, uE), ...Du(OE, EE.bottom - uE, uE)]
        }(XE),
        pE = uE.keyBox;
      if (pE) {
        const EE = (XE.left + XE.right) / 2,
          mE = (XE.top + XE.bottom) / 2;
        OE.push({
          left: EE - pE.width / 2,
          top: mE - pE.height / 2,
          right: EE + pE.width / 2,
          bottom: mE + pE.height / 2
        })
      }
      return OE
    }

    function Iu(EE) {
      const mE = EE.getBoundingClientRect();
      return 0 === mE.width && 0 === mE.height || "visible" !== getComputedStyle(EE).visibility ? [] : [(0, qu.s)(mE, 44)]
    }

    function cu(EE, mE) {
      (0, OE.useEffect)((() => {
        const XE = EE.current;
        if (!mE || !XE) return;
        const uE = () => {
          const EE = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            mE = EE.find((EE => EE.classList.contains("TouchInteractHit")));
          mE !== OE && (OE && pE.unobserve(OE), OE = mE, mE && pE.observe(mE));
          const uE = Array.from(document.querySelectorAll(Mm.b)),
            lE = [...EE.flatMap((EE => Cu(EE))), ...uE.flatMap(Iu)],
            UE = function(EE, mE) {
              const XE = mE.map((mE => ({
                left: mE.left - EE.left,
                top: mE.top - EE.top,
                right: mE.right - EE.left,
                bottom: mE.bottom - EE.top
              })));
              return Uu(Math.ceil(EE.width), Math.ceil(EE.height), XE)
            }(XE.getBoundingClientRect(), lE);
          XE.style.clipPath !== UE && (XE.style.clipPath = UE)
        };
        let OE;
        const pE = new ResizeObserver((() => {
          uE()
        }));
        uE(), pE.observe(XE);
        const lE = XE.closest(".InGameUi"),
          UE = new MutationObserver(uE);
        lE && UE.observe(lE, {
          attributes: !0,
          attributeFilter: ["class", IX.j]
        });
        const DE = [(0, cE.q)(cm.e, uE), (0, cE.q)(Mm.v, uE), (0, cE.q)(Mm.d, uE)];
        return () => {
          pE.disconnect(), UE.disconnect();
          for (const EE of DE) EE();
          XE.style.clipPath = ""
        }
      }), [EE, mE])
    }
    var Lu = XE(6910);

    function Mu(EE) {
      let {
        onMove: mE,
        mode: XE,
        speedCurve: uE,
        autorun: pE = !1,
        keys: lE
      } = EE;
      const UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)(null),
        ME = (0, OE.useRef)(null),
        eE = (0, OE.useRef)(null),
        AE = (0, OE.useRef)(new pu).current,
        PE = (0, OE.useRef)(null),
        JE = (0, OE.useRef)(null),
        TE = (0, OE.useRef)(null),
        bE = (0, OE.useRef)(!1),
        HE = (0, OE.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: hE
        } = (0, yE.F)(),
        jE = (0, Lu.t)(XE),
        zE = (0, oE.m)(["notchSize"]).notchSize,
        QE = zE.left,
        SE = (0, OE.useRef)(16),
        iE = (0, lu.f)(),
        [sE, RE, BE] = "pinned" === XE ? (0, dX.n)("joystick") : (0, dX.I)(iE.hudElements, "joystick"),
        KE = "pinned" === XE ? null : iE.hudSafe,
        gE = Math.max(Lu.m, Lu.p * BE);
      cu(DE, "pinned" !== XE);
      const WE = function(EE, mE, XE, uE, pE) {
        const lE = (0, OE.useRef)(null),
          UE = () => {
            clearInterval(lE.current), lE.current = null
          },
          DE = Xu(EE, {
            create: EE => new ZX(EE),
            elementRef: mE,
            ringRef: XE,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: pE,
            onLocked: () => {
              lE.current = setInterval((() => {
                LE.gameBridge.lookup("dropAhead", null) && (nX.i.play("autorunLedgeStop"), DE.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              UE(), uE()
            }
          });
        return (0, OE.useEffect)((() => UE), []), DE
      }(pE, qE, PE, (() => {
        YE(), VE()
      }), (() => {
        xE(), null === TE.current && WE.current.suspend()
      }));

      function xE() {
        const EE = qE.current.getBoundingClientRect();
        TE.current = wX(JE.current, EE, 80, GX(`.TouchInventoryKey, .TouchSprintKey, ${Mm.b}`)), bE.current = null !== TE.current && vX(HE.current, TE.current)
      }

      function NE() {
        const {
          innerWidth: EE,
          innerHeight: mE
        } = window, XE = (0, Mm.K)(KE, EE, mE, (0, Mm.Q)(zE, EE, mE), SE.current);
        return {
          left: XE[3],
          bottom: XE[2]
        }
      }

      function FE() {
        const {
          innerWidth: EE,
          innerHeight: mE
        } = window, XE = NE(), uE = QE * EE / 100 + XE.left, OE = UE.current.offsetHeight || mE, pE = ((0, Jm.f)(EE, mE) ? Lu.j : Lu.h) + XE.bottom;
        return {
          x: Math.min(EE - gE, Math.max(gE, uE + Lu.l + sE * EE)),
          y: Math.min(OE - gE, Math.max(gE, OE - pE + RE * OE))
        }
      }

      function wE(EE) {
        qE.current.style.transform = `translate(${EE.x-gE}px, ${EE.y-gE}px)`
      }

      function GE(EE) {
        const mE = qE.current;
        mE.classList.add("Resting"), mE.classList.remove("AutorunHome"), mE.classList.toggle("Returning", EE), mE.style.display = "fixed_hidden" === XE ? "none" : "block", wE(FE())
      }

      function vE() {
        var EE;
        if (null !== (EE = WE.current) && void 0 !== EE && EE.locked) {
          const EE = qE.current;
          EE.classList.remove("Resting", "Returning"), EE.classList.add("AutorunHome"), EE.style.display = "block", wE(FE())
        } else GE(!1)
      }
      const nE = (0, OE.useRef)({
        rehomeFixed: vE,
        release: kE
      });

      function VE() {
        jE ? GE("fixed_shown" === XE) : "floating" === XE && (qE.current.style.display = "none"), mE({
          x: 0,
          y: 0
        })
      }

      function YE() {
        eE.current = null, ME.current = null, qE.current.classList.remove("Held"), IE.current.style.transform = "translate(-50%, -50%)"
      }

      function kE(EE) {
        YE();
        const XE = WE.current;
        EE && null !== XE && void 0 !== XE && XE.lift() ? mE({
          x: 0,
          y: -XE.lockedSpeed
        }) : (null === XE || void 0 === XE || XE.cancel(), VE())
      }

      function rE(EE) {
        var mE;
        if (null === (mE = WE.current) || void 0 === mE || mE.startTouch(), qE.current.classList.add("Held"), qE.current.classList.remove(NX), "pinned" === XE) {
          const EE = qE.current.getBoundingClientRect();
          ME.current = {
            x: EE.left + EE.width / 2,
            y: EE.top + EE.height / 2
          }
        } else {
          ME.current = {
            x: EE.clientX,
            y: EE.clientY
          }, qE.current.classList.remove("Resting", "Returning", "AutorunHome"), qE.current.style.display = "block";
          const mE = UE.current.getBoundingClientRect();
          wE({
            x: EE.clientX - mE.left,
            y: EE.clientY - mE.top
          }), pE && (HE.current = {
            clientX: EE.clientX,
            clientY: EE.clientY
          }, xE())
        }
      }

      function ZE(EE) {
        const XE = AE.slidFrom(Array.from(EE.touches));
        XE && null === eE.current && (eE.current = XE.identifier, rE(XE));
        const OE = Array.from(EE.touches).find((EE => EE.identifier === eE.current));
        if (null === ME.current || null === eE.current || (0, Cm.H)(OE)) return;
        const pE = WE.current,
          lE = OE.clientX - ME.current.x,
          UE = OE.clientY - ME.current.y,
          DE = Math.hypot(lE, UE),
          qE = DE > 0 ? Math.min(1, gE / DE) : 0,
          CE = lE * qE,
          cE = UE * qE,
          LE = Math.hypot(CE, cE) / gE,
          PE = uE && LE > 0 ? uE(LE) / LE : 1;
        IE.current.style.transform = `translate(calc(-50% + ${CE}px), calc(-50% + ${cE}px))`;
        const oE = CE / gE,
          JE = cE / gE;
        if (mE({
            x: oE * PE,
            y: JE * PE
          }), null !== pE && null !== TE.current) {
          pE.move(oE, JE, LE * PE), HE.current = {
            clientX: OE.clientX,
            clientY: OE.clientY
          };
          const EE = bE.current;
          bE.current = vX(OE, TE.current), bE.current !== EE && pE.target(bE.current)
        }
      }
      return nE.current = {
          rehomeFixed: vE,
          release: kE
        }, (0, OE.useLayoutEffect)((() => {
          if (!jE) return;
          const EE = () => {
            SE.current = (0, Mm.U)(document)
          };
          EE(), null === eE.current && nE.current.rehomeFixed();
          const mE = () => {
              EE(), null === eE.current && nE.current.rehomeFixed()
            },
            XE = new ResizeObserver(mE);
          XE.observe(UE.current);
          const uE = (0, cE.q)(Mm.d, mE),
            OE = qE.current;
          return () => {
            XE.disconnect(), uE(), OE.classList.remove("Resting", "Returning", "AutorunHome"), null === eE.current && (OE.style.display = "", OE.style.transform = "")
          }
        }), [jE, XE, zE, sE, RE, gE, KE]),
        function(EE, mE, XE) {
          (0, OE.useLayoutEffect)((() => {
            const uE = EE.current;
            if (uE.classList.toggle(NX, "floating" === mE && "" === uE.style.display), "floating" !== mE) return;
            const OE = document.documentElement.style;
            return OE.setProperty(FX, 2 * XE + "px"), () => {
              OE.removeProperty(FX)
            }
          }), [EE, mE, XE])
        }(qE, XE, gE), (0, OE.useEffect)((() => {
          const EE = (EE, mE) => void 0 === mE || null === mE || Array.from(EE.touches).some((EE => EE.identifier === mE)) ? null : {
              lifted: "touchend" === EE.type && Array.from(EE.changedTouches).some((EE => EE.identifier === mE))
            },
            mE = mE => {
              const XE = EE(mE, eE.current);
              XE && nE.current.release(XE.lifted);
              const uE = EE(mE, AE.touchId);
              uE && AE.end(uE.lifted)
            },
            XE = () => {
              null !== eE.current && nE.current.release(!1), AE.end(!1)
            },
            uE = () => {
              "hidden" === document.visibilityState && XE()
            };
          document.addEventListener("touchstart", mE, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", mE, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", mE, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", mE, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", XE), document.addEventListener("visibilitychange", uE);
          const OE = (0, Eu.m)((EE => {
            let {
              keepsMovement: mE
            } = EE;
            mE || XE()
          }));
          return () => {
            OE(), document.removeEventListener("touchstart", mE, {
              capture: !0
            }), document.removeEventListener("touchmove", mE, {
              capture: !0
            }), document.removeEventListener("touchend", mE, {
              capture: !0
            }), document.removeEventListener("touchcancel", mE, {
              capture: !0
            }), window.removeEventListener("blur", XE), document.removeEventListener("visibilitychange", uE)
          }
        }), []), (0, OE.useEffect)((() => {
          const EE = UE.current,
            mE = EE => {
              EE.preventDefault()
            };
          return EE.addEventListener("touchstart", mE, {
            passive: !1
          }), () => {
            EE.removeEventListener("touchstart", mE)
          }
        }), []), (0, CE.jsxs)("div", {
          ref: UE,
          className: "JoystickZone",
          style: jE && (sE > 0 || BE > 1 || NE().left > 0) ? {
            width: `max(35vw, calc(${QE+100*sE}vw + ${NE().left+Lu.l+gE+24}px))`
          } : void 0,
          onTouchStart: function(EE) {
            const mE = Array.from(EE.changedTouches).filter((EE => {
              var mE;
              return null === (mE = UE.current) || void 0 === mE ? void 0 : mE.contains(EE.target)
            }));
            for (const uE of mE) {
              const EE = Ou(uE.target);
              EE && AE.land(EE, uE)
            }
            const XE = mE.find((EE => null === Ou(EE.target)));
            XE && null === eE.current && (eE.current = XE.identifier, rE(XE), ZE(EE))
          },
          onTouchMove: ZE,
          children: [(0, CE.jsx)("div", {
            ref: DE,
            className: "JoystickTouchLayer"
          }), (0, CE.jsxs)("div", {
            ref: qE,
            className: "Joystick",
            style: {
              width: 2 * gE + "px",
              height: 2 * gE + "px",
              transform: "pinned" === XE ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, CE.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * gE + "px",
                height: 2 * gE + "px"
              }
            }), pE && (0, CE.jsxs)(CE.Fragment, {
              children: [(0, CE.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, CE.jsx)("circle", {
                  ref: PE,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, CE.jsxs)("div", {
                ref: JE,
                className: "AutorunTarget",
                children: [(0, CE.jsx)(fE.d, {
                  name: "lock"
                }), hE("settingsMenu:autoRun")]
              })]
            }), (0, CE.jsx)("div", {
              ref: IE,
              className: "JoystickKnob",
              style: {
                width: `${gE}px`,
                height: `${gE}px`
              }
            })]
          }), lE]
        })
    }
    const eu = .35,
      Au = .22;

    function Pu(EE) {
      if (EE < .1) return 0;
      if (EE < eu) {
        const mE = (EE - .1) / (eu - .1);
        return .06 + .16 * mE * mE
      }
      return EE < .85 ? Au + .78 * (EE - eu) / .5 : 1
    }
    var ou = XE(41920);
    class Ju extends YX {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(EE, mE) {
        this.start = {
          x: EE,
          y: mE
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(EE, mE, XE) {
        const uE = Math.hypot(EE - this.start.x, mE - this.start.y) <= 12;
        this.moved ||= !uE;
        const OE = null !== XE && mE < this.start.y - 12 && vX({
          clientX: EE,
          clientY: mE
        }, XE);
        this.hold(!this.moved, uE || OE)
      }
    }
    var Tu = XE(41924);

    function yu(EE, mE) {
      return null === mE ? null : LX(EE.nativeEvent.changedTouches, mE.id)
    }

    function bu(EE) {
      let {
        lockable: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), uE = (0, OE.useRef)(!1);
      (0, ou.o)(KX.y.Jump, uE);
      const pE = (0, OE.useRef)(null),
        lE = (0, OE.useRef)(null),
        UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)(null),
        cE = (0, OE.useRef)(!1),
        LE = (EE, mE) => {
          uE.current = EE, (0, gX.p)(KX.y.Jump, EE, mE)
        },
        ME = function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          uE.current && (pE.current && (0, bm.g)(pE.current, !1), LE(!1, EE))
        },
        eE = Xu(mE, {
          create: EE => new Ju(EE),
          elementRef: pE,
          ringRef: lE,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const EE = pE.current.getBoundingClientRect(),
              mE = UE.current.parentElement,
              XE = mE.getBoundingClientRect(),
              uE = {
                left: XE.left + mE.clientLeft,
                top: XE.top + mE.clientTop,
                right: XE.right - mE.clientLeft,
                bottom: XE.bottom - mE.clientTop
              };
            if (qE.current = wX(UE.current, uE, 16, GX(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Mm.b}`)), null === qE.current) return void eE.current.suspend();
            const OE = qE.current;
            IE.current = {
              left: Math.min(EE.left, OE.left),
              top: OE.top,
              right: Math.max(EE.right, OE.right),
              bottom: EE.bottom
            }, cE.current = null !== DE.current && vX({
              clientX: DE.current.x,
              clientY: DE.current.y
            }, OE)
          },
          onUnlocked: () => {
            null === DE.current && ME()
          }
        }),
        AE = EE => {
          var mE;
          DE.current = null, null === (mE = eE.current) || void 0 === mE || mE.cancel(), ME(EE)
        },
        PE = (0, Tu.c)((() => {
          AE()
        })),
        oE = EE => {
          const mE = DE.current;
          var XE;
          return null === mE ? null !== (XE = eE.current) && void 0 !== XE && XE.locked ? null : "lifted" : yu(EE, mE) ? "lifted" : MX(EE.nativeEvent.touches, mE.id) ? null : "dropped"
        };
      return (0, CE.jsxs)(ou.c, {
        ref: pE,
        slot: ou.e.Jump,
        className: "JumpKey",
        onTouchStart: EE => {
          PE.onTouchStart(EE), (0, bm.g)(EE.currentTarget, !0), null === DE.current || MX(EE.nativeEvent.touches, DE.current.id) || AE();
          const mE = EE.changedTouches[0];
          var XE;
          null === DE.current && mE && (DE.current = {
            id: mE.identifier,
            x: mE.clientX,
            y: mE.clientY
          }, null === (XE = eE.current) || void 0 === XE || XE.press(mE.clientX, mE.clientY));
          uE.current || LE(!0, EE.nativeEvent)
        },
        onTouchMove: EE => {
          const mE = DE.current,
            XE = yu(EE, mE);
          if (!XE) return;
          const uE = eE.current;
          if (null === uE || void 0 === uE || uE.move(XE.clientX, XE.clientY, IE.current), null !== uE && void 0 !== uE && uE.offered) {
            const EE = vX(XE, qE.current);
            EE !== cE.current && (cE.current = EE, uE.target(EE))
          }
          mE.x = XE.clientX, mE.y = XE.clientY
        },
        onTouchEnd: EE => {
          var mE;
          PE.onTouchEnd(EE);
          const XE = oE(EE);
          null !== XE && ("dropped" !== XE ? (DE.current = null, null !== (mE = eE.current) && void 0 !== mE && mE.lift() ? (0, bm.g)(EE.currentTarget, !1) : ME(EE.nativeEvent)) : AE(EE.nativeEvent))
        },
        onTouchCancel: EE => {
          PE.onTouchCancel(EE), null !== oE(EE) && AE(EE.nativeEvent)
        },
        children: [(0, CE.jsx)(fE.d, {
          name: "arrow-up-from-line"
        }), mE && (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, CE.jsx)(fE.d, {
              name: "lock"
            })
          }), (0, CE.jsx)(tX, {
            ref: lE,
            className: "JumpLockRing"
          }), (0, CE.jsxs)("div", {
            ref: UE,
            className: "JumpLockTarget",
            children: [(0, CE.jsx)(fE.d, {
              name: "lock"
            }), XE("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Hu = XE(2295);

    function hu(EE) {
      let {
        hidden: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), uE = (0, JE.l)("useInventory"), pE = (0, OE.useRef)(null), lE = (0, OE.useRef)(null), UE = (0, OE.useRef)(null), DE = () => {
        var EE;
        const mE = UE.current;
        null !== mE && (UE.current = null, clearTimeout(mE.timer), mE.ring.cancel(), mE.stopWatching(), null === (EE = pE.current) || void 0 === EE || EE.classList.remove("DropKeyCharging"))
      }, qE = () => {
        DE(), pE.current && (0, bm.g)(pE.current, !1)
      }, IE = EE => {
        null !== UE.current && UE.current.pointerId !== EE.pointerId || qE()
      };
      (0, VE.e)("hotbarSlotRequested", DE), (0, VE.e)("hotbarScrolled", DE);
      const cE = !1 !== uE;
      mu(cE, qE), (0, OE.useEffect)((() => {
        !mE && cE || qE()
      }), [mE, cE]), (0, OE.useEffect)((() => DE), []);
      const ME = (0, Tu.c)(qE, {
        pressesOnPointerDown: !0
      });
      return cE ? (0, CE.jsxs)(ou.c, {
        ref: pE,
        slot: ou.e.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": XE("touchKeys:drop"),
        ...ME,
        onPointerDown: EE => {
          (0, bm.g)(EE.currentTarget, !0), "touch" !== EE.pointerType && (0, Hu.c)(EE.currentTarget, EE.pointerId), DE();
          const mE = EE.nativeEvent;
          if (!(0, gX.e)(KX.y.Drop, mE)) return;
          EE.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: XE
          } = mE, uE = EE => {
            EE.pointerId !== XE && qE()
          };
          window.addEventListener("pointerdown", uE, {
            capture: !0
          });
          let OE = () => {};
          if (null === LE.gameBridge.untilState("hotbar")) {
            const EE = LE.gameBridge.latest("hotbar").selectedSlot;
            OE = LE.gameBridge.subscribe("hotbar", (mE => {
              mE.selectedSlot !== EE && qE()
            }))
          }
          const {
            isTrusted: pE
          } = mE;
          UE.current = {
            pointerId: XE,
            ring: aX(lE.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", uE, {
                capture: !0
              }), OE()
            },
            timer: setTimeout((() => {
              DE(), (0, gX.e)(KX.y.DropStack, {
                isTrusted: pE,
                timeStamp: performance.now()
              }) && nX.i.play("lockLocked")
            }), VX)
          }
        },
        onPointerUp: IE,
        onPointerCancel: IE,
        onPointerMove: EE => {
          null !== UE.current && (UE.current.pointerId !== EE.pointerId || vX(EE, EE.currentTarget.getBoundingClientRect()) || qE())
        },
        children: [(0, CE.jsx)(fE.d, {
          name: "hand-holding-box"
        }), (0, CE.jsx)(tX, {
          ref: lE,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var ju = XE(12766);

    function zu(EE) {
      let {
        atHome: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), uE = (0, ju.l)((0, JE.l)("runningSpeed"), (0, JE.l)("walkingSpeed")), pE = (0, dX.v)((0, lu.f)().hudElements, "sprint"), UE = (0, DE.f)(ju.d, (0, ju.f)()), qE = (0, Sm.e)();
      return (0, OE.useEffect)((() => {
        uE && !pE || (0, ju.i)(!0)
      }), [uE, pE]), (0, OE.useEffect)((() => () => {
        (0, ju.i)(!0)
      }), []), !uE || qE ? null : (0, CE.jsx)("div", {
        className: lE()("TouchSprintHit", {
          AtHome: mE
        }),
        role: "switch",
        "aria-checked": UE,
        "aria-label": XE("touchKeys:sprint"),
        [uu]: "",
        onClick: () => {
          (0, ju.i)(!(0, ju.f)())
        },
        children: (0, CE.jsx)("div", {
          className: lE()("TouchKey TouchSprintKey", {
            Lit: UE
          }),
          children: (0, CE.jsx)(fE.d, {
            name: UE ? "person-running" : "person-walking"
          })
        })
      })
    }
    const Qu = new WeakMap;
    class Su {
      constructor(EE) {
        this.zones = EE, this.followed = new Map, this.onStart = EE => {
          if (this.releaseMissing(EE.touches), EE.target instanceof HTMLCanvasElement)
            for (let XE = 0; XE < EE.changedTouches.length; XE++) {
              var mE;
              const {
                identifier: uE,
                clientX: OE,
                clientY: pE
              } = EE.changedTouches[XE];
              this.release(uE);
              const lE = this.zones.hitZone(OE, pE);
              if (!lE) continue;
              const {
                key: UE
              } = lE;
              null === (mE = Qu.get(UE)) || void 0 === mE || mE.cancel();
              const DE = {
                hit: lE.element,
                key: UE,
                x: lE.x,
                y: lE.y,
                reach: .6 * lE.radius
              };
              this.followed.set(uE, DE), (0, bm.g)(lE.element, !0), iu(DE, OE, pE)
            }
        }, this.onMove = EE => {
          this.releaseMissing(EE.touches);
          for (let mE = 0; mE < EE.changedTouches.length; mE++) {
            const {
              identifier: XE,
              clientX: uE,
              clientY: OE
            } = EE.changedTouches[mE], pE = this.followed.get(XE);
            pE && iu(pE, uE, OE)
          }
        }, this.onEnd = EE => {
          for (let mE = 0; mE < EE.changedTouches.length; mE++) this.release(EE.changedTouches[mE].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const EE = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, EE), document.addEventListener("touchmove", this.onMove, EE), document.addEventListener("touchend", this.onEnd, EE), document.addEventListener("touchcancel", this.onEnd, EE), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(EE) {
        for (const mE of [...this.followed.keys()]) MX(EE, mE) || this.release(mE)
      }
      releaseAll() {
        for (const EE of [...this.followed.keys()]) this.release(EE)
      }
      release(EE) {
        const mE = this.followed.get(EE);
        if (!mE) return;
        this.followed.delete(EE);
        for (const OE of this.followed.values())
          if (OE.key === mE.key) return;
        (0, bm.g)(mE.hit, !1);
        const {
          key: XE
        } = mE, uE = XE.style.translate;
        XE.style.translate = "", uE && Qu.set(XE, XE.animate({
          translate: [uE, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function iu(EE, mE, XE) {
      let {
        key: uE,
        x: OE,
        y: pE,
        reach: lE
      } = EE;
      const UE = mE - OE,
        DE = XE - pE,
        qE = Math.min(1, lE / (Math.hypot(UE, DE) || 1));
      uE.style.translate = `${UE*qE}px ${DE*qE}px`
    }
    var su = XE(2018),
      Ru = XE(1850);
    const Bu = "threeFingerHintShown",
      fu = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Ku = 0,
      gu = !1;

    function Wu() {
      const EE = new Set;
      let mE = -1 / 0,
        XE = -1 / 0,
        uE = null,
        OE = 0;
      const pE = () => {
          EE.clear()
        },
        lE = pE => {
          if (pE.touches.length > 0) return;
          for (let mE = 0; mE < pE.changedTouches.length; mE++) EE.add(pE.changedTouches[mE].identifier);
          const lE = EE.size;
          if (lE < 3 || !(0, Eu.u)()) return;
          if (OE = lE, null !== uE) return;
          const UE = performance.now(),
            DE = mE >= UE - 200;
          uE = setTimeout((() => {
            if (uE = null, !(0, Eu.u)()) return;
            const EE = XE >= UE - 200 || document.hidden;
            ! function(EE, mE) {
              var XE;
              const uE = (0, uX.getOperatingSystem)();
              Ku < 5 && (Ku++, (0, su.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === mE ? `${uE}:${EE}` : `${uE}:${EE}:${mE}`
              })), null === mE && (gu || !0 === TE.f.getItem(Bu) || (gu = !0, TE.f.setItem(Bu, !0), Ru.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (XE = fu[uE]) && void 0 !== XE ? XE : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(OE, EE ? "hide" : DE ? "blur" : null)
          }), 500)
        },
        UE = () => {
          XE = performance.now()
        },
        DE = () => {
          mE = performance.now()
        },
        qE = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", pE, qE), document.addEventListener("touchcancel", lE, qE), document.addEventListener("visibilitychange", UE), window.addEventListener("blur", DE), window.addEventListener("resize", UE), window.addEventListener("orientationchange", UE), () => {
        document.removeEventListener("touchstart", pE, qE), document.removeEventListener("touchcancel", lE, qE), document.removeEventListener("visibilitychange", UE), window.removeEventListener("blur", DE), window.removeEventListener("resize", UE), window.removeEventListener("orientationchange", UE), null !== uE && clearTimeout(uE)
      }
    }
    var xu = XE(41928);
    const Nu = () => {
      const EE = (0, Qm.i)(),
        mE = (0, rE.A)(),
        XE = (0, wE.h)();
      return EE || mE || XE
    };

    function Fu(EE) {
      (0, WX.k)(EE.x, EE.y), 0 === EE.x && 0 === EE.y || cE.n.DI("stickMoved")
    }
    const wu = (0, OE.memo)((function() {
        const EE = Nu(),
          mE = (0, Sm.e)(),
          {
            joystickMode: XE,
            touchSpeedCurve: uE,
            autorun: pE
          } = (0, oE.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, OE.useEffect)((() => ((0, xX.j)(KX.A.TouchControls, KX.A.TouchControls), () => {
          (0, xX.j)(KX.A.TouchControls, 0), (0, WX.k)(0, 0)
        })), []), (0, OE.useEffect)(Wu, []), (0, CE.jsx)("div", {
          className: lE()("TouchMovementWrapper", {
            Hidden: EE,
            UnderInventory: mE
          }),
          "data-camera-keeper": "",
          children: (0, CE.jsx)(Mu, {
            onMove: Fu,
            mode: XE,
            speedCurve: uE ? Pu : void 0,
            autorun: pE,
            keys: (0, CE.jsx)(zu, {
              atHome: !(0, Lu.t)(XE)
            })
          })
        })
      })),
      Gu = (0, OE.memo)((function() {
        const EE = Nu(),
          mE = (0, Sm.e)(),
          XE = EE || mE,
          {
            clientEscMenuOptions: uE
          } = (0, oE.m)(["clientEscMenuOptions"]),
          pE = uE.touchActionButtons;
        (0, OE.useEffect)((() => new Su(WX.h).start()), []), (0, OE.useEffect)((() => {
          cE.n.DI(cm.e)
        }), [XE]);
        const UE = (0, OE.useRef)(null),
          DE = (0, om.g)(pE, UE);
        return (0, CE.jsxs)("div", {
          ref: UE,
          className: lE()("TouchComponentsButtons", {
            Hidden: XE
          }),
          "data-camera-keeper": "",
          children: [(0, CE.jsx)(bu, {
            lockable: uE.jumpLock && !XE
          }), (0, CE.jsx)(mO, {
            hidden: XE,
            actionButtons: pE,
            contextSlots: DE
          }), (0, CE.jsx)(vu, {}), (0, CE.jsx)(nu, {}), (0, CE.jsx)(hu, {
            hidden: XE
          })]
        })
      }));

    function vu() {
      const EE = (0, JE.l)("canCrouch"),
        mE = (0, VE.k)("crouching"),
        {
          keyRef: XE,
          handlers: uE
        } = (0, ou.l)(KX.y.Crouch, !1 !== EE),
        OE = (0, xu.d)();
      return !1 === EE ? null : (0, CE.jsx)(ou.c, {
        ref: XE,
        slot: ou.e.Crouch,
        className: lE()("CrouchKey", {
          CrouchKeyHinted: OE
        }),
        lit: mE,
        ...uE,
        children: (0, CE.jsx)(fE.d, {
          name: "arrow-down-to-line"
        })
      })
    }

    function nu() {
      const {
        t: EE
      } = (0, yE.F)(), mE = (0, JE.l)("canUseZoomKey"), {
        keyRef: XE,
        handlers: uE
      } = (0, ou.l)(KX.y.Zoom, !1 !== mE);
      return !1 === mE ? null : (0, CE.jsx)(ou.c, {
        ref: XE,
        slot: ou.e.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": EE("touchKeys:zoom"),
        ...uE,
        children: (0, CE.jsx)(fE.d, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Vu = [{
        icon: "arrows-rotate"
      }],
      Yu = [{
        icon: "Arrow"
      }],
      ku = [{
        icon: "crosshairs"
      }],
      ru = [{
        icon: "swords"
      }],
      Zu = [{
        icon: "hand-back-point-up"
      }],
      du = [{
        icon: "Firecracker"
      }];

    function au(EE, mE, XE, uE) {
      return {
        id: JSON.stringify(mE),
        render: OE => (0, CE.jsx)(XO, {
          code: EE,
          slot: OE,
          icon: mE,
          label: uE,
          hidden: XE
        })
      }
    }

    function tu(EE, mE) {
      return {
        id: "fly",
        render: XE => (0, CE.jsx)(EO, {
          slot: XE,
          flying: EE,
          label: mE
        })
      }
    }

    function EO(EE) {
      let {
        slot: mE,
        flying: XE,
        label: uE
      } = EE;
      return (0, CE.jsx)(ou.c, {
        slot: mE,
        className: "FlyKey",
        lit: XE,
        label: uE,
        ...(0, ou.j)(((EE, mE) => {
          (0, gX.p)(KX.y.Fly, EE, mE)
        })),
        children: (0, CE.jsx)(fE.d, {
          name: "feather-pointed"
        })
      })
    }

    function mO(EE) {
      var mE, XE, uE, OE, pE, lE;
      let {
        hidden: UE,
        actionButtons: DE,
        contextSlots: qE
      } = EE;
      const {
        t: IE
      } = (0, yE.F)(), {
        gun: cE,
        aimable: LE,
        chargeName: ME,
        dashName: eE
      } = (0, VE.k)("heldItemAim"), AE = (0, VE.k)("gliderBoostFuel"), {
        canFly: PE,
        flying: oE
      } = (0, VE.k)("flight"), TE = (0, JE.l)("touchscreenActionButton"), bE = (0, dX.v)((0, lu.f)().hudElements, "extra"), HE = cE ? Vu : TE, hE = LE ? {
        icon: Yu,
        label: IE("touchKeys:aim")
      } : null, jE = null !== ME ? {
        icon: [{
          icon: ME
        }]
      } : null, zE = null !== eE ? {
        icon: [{
          icon: eE
        }],
        label: IE("touchKeys:dash"),
        zone: WX.e.Use
      } : null, QE = cE && hE ? {
        icon: ru,
        label: IE("touchKeys:fire")
      } : null, SE = null !== (mE = null !== (XE = null !== QE && void 0 !== QE ? QE : hE) && void 0 !== XE ? XE : jE) && void 0 !== mE ? mE : zE, iE = null !== (uE = null === (OE = null !== (pE = null !== jE && void 0 !== jE ? jE : hE) && void 0 !== pE ? pE : zE) || void 0 === OE ? void 0 : OE.icon) && void 0 !== uE ? uE : Zu, sE = [!DE && SE ? au(null !== (lE = SE.zone) && void 0 !== lE ? lE : WX.e.Action2, SE.icon, UE, SE.label) : null, cE ? au(WX.e.Action3, ku, UE, IE("touchKeys:scope")) : null, PE ? tu(oE, IE("touchKeys:fly")) : null];
      return (0, CE.jsxs)(CE.Fragment, {
        children: [HE && (0, CE.jsx)(XO, {
          code: WX.e.Action1,
          slot: ou.e.Game,
          icon: HE,
          label: cE ? IE("touchKeys:reload") : void 0,
          hidden: UE
        }, JSON.stringify(HE)), DE && (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsx)(XO, {
            code: WX.e.Attack,
            slot: ou.e.Attack,
            icon: ru,
            name: IE("touchKeys:attack"),
            hidden: UE
          }), (!cE || bE) && (0, CE.jsx)(XO, {
            code: WX.e.Use,
            slot: ou.e.Use,
            icon: iE,
            name: IE("touchKeys:use"),
            hidden: UE
          })]
        }), (0, ou.f)(sE, qE), AE > 0 && (0, CE.jsx)(XO, {
          code: WX.e.Boost,
          slot: ou.e.Context,
          className: "BoostKey",
          icon: du,
          label: IE("touchKeys:boost", {
            fuel: AE > 99 ? "99+" : AE
          }),
          hidden: UE
        })]
      })
    }

    function XO(EE) {
      let {
        code: mE,
        slot: XE,
        icon: uE,
        label: OE,
        name: pE,
        hidden: UE,
        className: DE
      } = EE;
      const IE = (0, ou.q)(mE, UE);
      return (0, CE.jsx)(ou.c, {
        ref: IE,
        slot: XE,
        className: lE()("TouchActionKey", DE),
        canvasZone: !0,
        label: OE,
        role: void 0 !== pE ? "img" : void 0,
        "aria-label": pE,
        children: (0, CE.jsx)(qE.c, {
          text: uE
        })
      })
    }
    var uO = XE(3969),
      OO = XE(1163),
      pO = XE(41743),
      lO = XE(1455),
      UO = XE.n(lO);

    function DO(EE) {
      return "string" === typeof EE ? EE : "str" in EE && "string" === typeof EE.str ? EE.str : null
    }

    function qO(EE) {
      let mE = null,
        XE = !1;
      for (let pE = 0; pE < EE.length; pE++) {
        const lE = DO(EE[pE]);
        if (null === lE) continue;
        const UE = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(lE);
        if (null !== mE || null === UE && /\d/.test(lE)) return null;
        if (null !== UE && (XE || UE[1].includes("+"))) {
          var uE, OE;
          const EE = null !== (uE = null === (OE = UE[3]) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0;
          mE = {
            part: pE,
            before: UE[1],
            amount: Number(0 === EE ? UE[2] : `${UE[2]}.${UE[3]}`),
            decimals: EE
          }
        }
        XE ||= lE.includes("+")
      }
      return mE
    }

    function CO(EE) {
      return "string" === typeof EE ? "" : {
        ...EE,
        str: ""
      }
    }

    function IO(EE, mE) {
      const XE = qO(EE),
        uE = qO(mE);
      if (null === XE || null === uE || EE.length !== mE.length || XE.part !== uE.part || XE.before !== uE.before) return null;
      if (!EE.every(((EE, uE) => uE === XE.part ? UO()(CO(EE), CO(mE[uE])) : UO()(EE, mE[uE])))) return null;
      const OE = Math.max(XE.decimals, uE.decimals);
      if (OE > 20) return null;
      const pE = (XE.amount + uE.amount).toFixed(OE);
      if (Number(pE) > Number.MAX_SAFE_INTEGER) return null;
      const lE = `${XE.before}${0===OE?pE:pE.replace(/\.?0+$/,"")} XP`;
      return EE.map(((EE, mE) => mE !== XE.part ? EE : "string" === typeof EE ? lE : {
        ...EE,
        str: lE
      }))
    }

    function cO(EE) {
      return null !== qO(EE)
    }
    const LO = (0, OE.memo)((function() {
      (0, jE.b)();
      const EE = (0, OE.useRef)([]),
        mE = (0, WE.c)(),
        XE = (0, OE.useRef)(0),
        uE = (0, OE.useRef)(0),
        pE = (0, OE.useRef)([]),
        lE = (0, OE.useRef)(null);

      function UE(mE) {
        EE.current = EE.current.filter((EE => EE.id !== mE))
      }

      function IE(XE, uE, OE, pE, lE) {
        if (lE && cO(XE)) {
          const mE = EE.current.filter((EE => EE.isMessage && cO(EE.content)));
          mE.length >= 6 && (clearTimeout(mE[0].removeTimeout), UE(mE[0].id))
        }
        const DE = (0, OO.f)(),
          qE = setTimeout((() => {
            UE(DE), mE()
          }), pE);
        LE.gameBridge.send("recordFlyingMiddleText", {
          content: XE,
          FE: uE,
          angle: OE,
          wE: pE
        }), EE.current.push({
          id: DE,
          content: XE,
          FE: uE,
          wE: pE,
          removeTimeout: qE,
          angle: OE,
          isMessage: lE
        }), mE()
      }
      return (0, VE.e)("shotDamageToShow", (EE => {
        let {
          damage: mE,
          wasCrit: XE,
          distance: uE
        } = EE;
        const OE = -Math.PI / 4 + Math.random() * Math.PI / 2;
        IE(XE ? [{
          str: mE.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [mE.toString()], uE, OE, 1e3, !1)
      })), (0, DE.c)("flyingMiddleMessage", (EE => {
        let {
          content: mE,
          FE: OE,
          wE: UE
        } = EE, DE = !1;
        for (let XE = pE.current.length - 1; XE >= 0 && !DE; XE--) {
          const EE = pE.current[XE],
            uE = EE.FE === OE && EE.wE === UE ? IO(EE.content, mE) : null;
          null !== uE && (EE.content = uE, DE = !0)
        }
        DE || pE.current.push({
          content: mE,
          FE: OE,
          wE: UE
        });
        const qE = () => {
          const {
            content: EE,
            FE: mE,
            wE: OE
          } = pE.current.shift(), lE = function(EE) {
            const mE = -Math.PI / 4,
              XE = Math.PI / 4,
              uE = XE - mE,
              OE = (1 + Math.sqrt(5)) / 2,
              pE = 2 * Math.PI / (OE * OE);
            let lE = EE + pE;
            for (; lE > XE;) lE -= uE;
            for (; lE < mE;) lE += uE;
            const UE = Math.PI / 6;
            if (Math.abs(lE - EE) < UE) {
              lE = EE + (Math.sign(lE - EE) || 1) * UE, lE > XE && (lE = EE - UE), lE < mE && (lE = EE + UE)
            }
            return lE
          }(uE.current);
          uE.current = lE, XE.current = Date.now(), IE(EE, mE, lE, OE, !0)
        };
        if (!lE.current) {
          const EE = () => {
            pE.current.length > 0 && qE(), 0 === pE.current.length && (clearInterval(lE.current), lE.current = null)
          };
          lE.current = setInterval(EE, 200), XE.current + 200 < Date.now() && EE()
        }
        for (; pE.current.length > 4;) qE()
      })), (0, DE.c)("forceFlyingMiddleMessage", (EE => {
        let {
          content: mE,
          FE: XE,
          angle: uE,
          wE: OE
        } = EE;
        IE(mE, XE, uE, OE, !0)
      })), (0, OE.useEffect)((() => () => {
        clearInterval(lE.current), lE.current = null;
        for (const mE of EE.current) clearTimeout(mE.removeTimeout)
      }), []), (0, pO.c)(EE.current.some((EE => EE.isMessage))), (0, CE.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: EE.current.map((EE => {
          const {
            id: mE,
            content: XE,
            FE: uE,
            wE: OE,
            angle: pE
          } = EE;
          return EE.pos || (EE.pos = function(EE, mE) {
            const XE = 50 / (EE ** .7 * .35);
            return {
              x: XE * Math.sin(mE),
              y: -XE * Math.cos(mE)
            }
          }(uE, pE)), (0, CE.jsx)(MO, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: OE,
            enterActiveStyle: {
              transform: `translate(${EE.pos.x}vw, ${EE.pos.y}vh)`,
              transition: `transform ${OE}ms ease-out`
            },
            children: (0, CE.jsx)("div", {
              children: (0, CE.jsx)(qE.c, {
                text: XE
              })
            })
          }, mE)
        }))
      })
    }));

    function MO(EE) {
      let {
        children: mE,
        className: XE,
        classNames: uE,
        timeout: pE,
        enterActiveStyle: lE
      } = EE;
      const [UE, DE] = (0, OE.useState)(!1), [qE, IE] = (0, OE.useState)(!1), cE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        DE(!0)
      }), []), (0, CE.jsx)(uO.e, {
        className: XE,
        classNames: uE || XE,
        in: UE,
        timeout: pE,
        nodeRef: cE,
        onEntering: () => {
          IE(!0)
        },
        children: (0, OE.cloneElement)(mE, {
          ref: cE,
          style: qE && lE || void 0
        })
      })
    }
    var eO = XE(41932);

    function AO() {
      var EE, mE;
      const XE = (0, VE.k)("health"),
        uE = null !== (EE = null === (mE = (0, JE.l)("_spectatorHud")) || void 0 === mE ? void 0 : mE.watchingId) && void 0 !== EE ? EE : null;
      return (0, CE.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, CE.jsx)(eO.e, {
          placement: "statBars"
        }), (0, CE.jsx)(PO, {
          actualValue: XE.shield,
          maxValue: XE.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, CE.jsx)(PO, {
          actualValue: XE.health,
          maxValue: XE.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (OE = XE.health, pE = XE.maxHealth, null !== OE && null !== pE && pE > 0 && OE > 0 && Math.ceil(OE) < .2 * pE && (0, CE.jsx)(oO, {
            health: XE.health
          }, null !== uE && void 0 !== uE ? uE : ""))
        })]
      });
      var OE, pE
    }

    function PO(EE) {
      let {
        actualValue: mE,
        maxValue: XE,
        hideAtValue: uE,
        icon: OE,
        className: pE,
        outline: lE
      } = EE;
      return (0, jE.c)(), null === mE || null === XE || mE === uE || XE === uE ? null : (0, CE.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, CE.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, CE.jsx)("div", {
            className: `BottomScreenStatBar ${pE}`,
            style: {
              transform: `scaleX(${Math.max(mE/XE,0)})`,
              transformOrigin: "left center"
            }
          }), (0, CE.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, CE.jsx)(fE.d, {
              name: OE
            }), ` ${Math.ceil(mE)}/${XE}`]
          })]
        }), lE]
      })
    }

    function oO(EE) {
      let {
        health: mE
      } = EE;
      const [XE, uE] = (0, OE.useState)({
        health: mE,
        hits: 0
      });
      return mE !== XE.health && uE({
        health: mE,
        hits: mE < XE.health ? XE.hits + 1 : XE.hits
      }), (0, CE.jsx)("div", {
        className: "LowHealthOutline"
      }, XE.hits)
    }
    var JO = XE(38813),
      TO = XE(7006),
      yO = XE(146),
      bO = XE(1607),
      HO = XE(5672),
      hO = XE(1991),
      jO = XE(1806),
      zO = XE(6456),
      QO = XE(3431),
      SO = XE(2656),
      iO = XE(2992),
      sO = XE(148),
      RO = XE(6525),
      BO = XE(848);

    function fO(EE, mE) {
      let {
        shownName: XE,
        lifeformType: uE
      } = EE;
      return null !== XE ? XE : null !== uE ? mE(`lifeform:${(0,GE.ld)(uE)}`) : null
    }
    var KO = XE(5323),
      gO = XE(5342),
      WO = XE(6621),
      xO = XE(5183),
      NO = XE(5193),
      FO = XE(38992),
      wO = XE(1441),
      GO = XE(5136);

    function vO(EE) {
      let {
        config: mE,
        track: XE,
        xp: uE,
        tileState: OE
      } = EE;
      const {
        t: pE
      } = (0, yE.F)(), UE = (0, wO.d)().userContext.getOwnedCosmeticPacks(), DE = (0, xO.i)(mE, uE), qE = (0, xO.k)(mE, uE), IE = DE < mE.tierCount ? DE + 1 : null, cE = Math.min(4, mE.tierCount), LE = Math.max(1, Math.min(DE - 1, mE.tierCount - cE + 1)), ME = null !== IE ? IE - LE : DE - LE, eE = null !== IE && IE > LE ? IE - LE : ME + 1, AE = qE.xpForNextTier - qE.xpIntoTier, PE = qE.xpForNextTier > 0 ? qE.xpIntoTier / qE.xpForNextTier : 1, oE = {
        "--road-cols": cE,
        "--road-fill": ME,
        "--road-chip": eE
      }, JE = [];
      for (let lE = 0; lE < cE; lE++) JE.push(LE + lE);
      return (0, CE.jsxs)("div", {
        className: "SeasonPassRoad",
        style: oE,
        children: [(0, CE.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, CE.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, CE.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), JE.map((EE => (0, CE.jsxs)("div", {
            className: lE()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: EE === IE,
              SeasonPassRoadColumnAhead: null !== IE && EE > IE
            }),
            children: [(0, CE.jsx)(NO.g, {
              reward: (0, xO.f)(mE, {
                tier: EE,
                track: XE
              }),
              tileState: OE(EE),
              track: XE,
              size: "small",
              ownedSuperGems: (0, GO.j)(mE, {
                tier: EE,
                track: XE
              }, UE)
            }), (0, CE.jsx)(FO.b, {
              tier: EE,
              state: EE === IE ? "earning" : EE <= DE ? "reached" : "locked",
              progress: PE,
              size: "small"
            })]
          }, EE))), null !== IE && (0, CE.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: pE("seasonPass:xpToGo", {
              xp: AE
            })
          })]
        }), LE + cE - 1 < mE.tierCount && (0, CE.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", mE.tierCount]
        })]
      })
    }
    var nO = XE(5164);
    const VO = (0, OE.memo)((function() {
      const {
        t: EE
      } = (0, yE.F)(), mE = (0, WO.e)(), XE = (0, gO.e)("listen");
      if (null === mE || mE.seasonPassRoomXp <= 0) return null;
      const uE = "loaded" === XE.status ? XE.view : null,
        OE = uE ? uE.config : (0, nO.d)(),
        pE = gO.b.getProvisionalXp(mE),
        lE = mE.seasonPassLifeXp > 0 ? EE("seasonPass:xpThisLife", {
          xp: mE.seasonPassLifeXp
        }) : EE("seasonPass:xpSinceJoined", {
          xp: mE.seasonPassRoomXp
        }),
        UE = uE ? (0, KO.j)(uE) : null;
      return (0, CE.jsxs)(bO.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, CE.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [lE, UE && (0, CE.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, CE.jsx)(fE.d, {
              name: "angles-up"
            }), " ", EE("seasonPass:xpBoostMultiplier", {
              multiplier: UE.multiplier
            })]
          })]
        }), OE && null !== pE && (0, CE.jsx)(YO, {
          config: OE,
          view: uE,
          xp: pE
        })]
      })
    }));

    function YO(EE) {
      var mE;
      let {
        config: XE,
        view: uE,
        xp: OE
      } = EE;
      const pE = null !== uE && void 0 !== uE && uE.state.hasHyperRank ? "hyper" : "free",
        lE = uE ? {
          ...uE.state,
          xp: Math.max(OE, uE.state.xp)
        } : null;
      return (0, CE.jsx)(vO, {
        config: XE,
        track: pE,
        xp: null !== (mE = null === lE || void 0 === lE ? void 0 : lE.xp) && void 0 !== mE ? mE : OE,
        tileState: EE => lE ? (0, KO.l)(XE, lE, {
          tier: EE,
          track: pE
        }) : "locked"
      })
    }
    var kO = XE(6466),
      rO = XE(6471),
      ZO = XE(5951),
      dO = XE(6672);

    function aO() {
      const {
        isUiHiddenByPostMatch: EE
      } = (0, oE.m)(["isUiHiddenByPostMatch"]), mE = !0 === (0, dO.m)();
      return EE && mE && (0, ZO.l)()
    }

    function tO() {
      const [EE] = (0, jE.b)();
      return EE > 925
    }
    const Ep = "postMatchPlayInLobby";

    function mp() {
      cE.n.DI(Ep, null)
    }
    var Xp = XE(41935);
    const Op = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      pp = (0, OE.memo)((function() {
        var EE, mE;
        const XE = (0, jE.b)(),
          uE = (0, ME.useNavigatePreserveSearch)(),
          {
            t: pE
          } = (0, yE.F)(),
          {
            loadingOverlayVisible: UE
          } = (0, oE.m)(["loadingOverlayVisible"]),
          qE = (0, rE.w)(),
          [IE, cE] = (0, OE.useState)(!1),
          [eE, AE] = (0, OE.useState)(!0),
          [PE, TE] = (0, OE.useState)(null),
          bE = (0, WE.c)();
        (0, DE.c)(jm.c, bE);
        const HE = (0, jm.A)(),
          hE = (0, jm.u)(),
          zE = (0, Xp.d)(),
          QE = (0, JE.l)("respawnButtonText"),
          SE = (0, JE.l)("usePlayAgainButton"),
          iE = (0, JE.l)("useRespawnButton"),
          {
            gameNameWithVariation: sE
          } = (0, VE.k)("connectedGame"),
          RE = (0, OE.useRef)(SO.d.get("secsToRespawn")),
          BE = (0, OE.useRef)(LE.gameBridge.latest("localPlayerAlive")),
          KE = (0, OE.useRef)(SO.d.get("secsToRespawn")),
          gE = (0, OE.useRef)(SO.d.get("autoRespawn")),
          xE = (0, OE.useRef)(null);
        (0, OE.useEffect)((() => () => {
          clearInterval(xE.current)
        }), []);
        const NE = (0, OE.useRef)(0),
          FE = (0, OE.useRef)(0),
          [wE, GE] = (0, OE.useState)(!1),
          [vE, nE] = (0, OE.useState)(!1),
          YE = (0, OE.useRef)(!1),
          kE = (0, OE.useRef)(null),
          ZE = EE => {
            YE.current = EE, nE(EE), EE || (clearTimeout(kE.current), kE.current = null)
          };
        (0, OE.useEffect)((() => () => {
          clearTimeout(kE.current)
        }), []);
        const dE = (0, OE.useRef)(null),
          aE = (0, OE.useRef)(null),
          tE = (0, OE.useRef)(null);
        (0, JE.h)("secsToRespawn", (EE => {
          console.log("Received new secsToRespawn with", EE, "and current canRespawn value of ", gE.current), KE.current = EE, um()
        })), (0, JE.h)("autoRespawn", (EE => {
          console.log("Received autorespawn", EE, "current canRespawn value of ", RE.current), gE.current = EE, um()
        }));
        const Em = EE => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", EE), EE || NE.current++, BE.current = EE, um()
        };
        (0, VE.e)("localPlayerAliveSet", Em), (0, DE.c)(QO.A, (EE => {
          "connected" === EE && !BE.current && gE.current && RE.current <= 0 && (FE.current = 0, pm())
        })), (0, DE.c)(Ep, (() => {
          BE.current || gE.current || !SO.d.get("useRespawnButton") || (ZE(!0), Om(1e3 * Math.max(RE.current, 0)), RE.current <= 0 && pm())
        })), (0, OE.useEffect)((() => {
          const EE = LE.gameBridge.latest("localPlayerAlive");
          EE === BE.current ? (console.log("Updating respawn component from initial mount"), um()) : Em(EE)
        }), []), (0, OE.useEffect)((() => {
          if (IE) return oE.e.set({
            deathScreenShown: !0
          }), () => {
            oE.e.set({
              deathScreenShown: !1
            })
          }
        }), [IE]), (0, OE.useEffect)((() => {
          if (IE) {
            GE(!1);
            const EE = setTimeout((() => {
              GE(!0)
            }), 600);
            return () => {
              clearTimeout(EE)
            }
          }
          return () => {}
        }), [IE]);
        (0, VE.e)("kill", (EE => {
          let {
            killer: mE,
            victim: XE,
            withItem: uE
          } = EE;
          if (!XE.local) return;
          const OE = ((EE, mE) => {
            if (EE.local) {
              const EE = Op[mE];
              return EE ? pE(EE) : null
            }
            const XE = fO(EE, pE);
            return XE ? pE("respawnPage:killedBy", {
              name: XE
            }) : null
          })(mE, uE);
          OE && TE({
            text: OE,
            deathCount: BE.current ? NE.current + 1 : NE.current
          })
        }));
        const mm = () => {
            IE && gE.current && BE.current && wE && cE(!1)
          },
          Xm = IE && gE.current && BE.current && wE && !UE;
        (0, DE.c)("usedKeyboard", (() => {
          mm()
        })), (0, rO.d)("respawn", Xm, mm);
        const um = () => {
            AE(KE.current >= 3 || !gE.current), BE.current ? (clearInterval(xE.current), xE.current = null, YE.current && ZE(!1), gE.current && !(0, jm.i)() ? bE() : cE(!1)) : (cE(!0), RE.current = KE.current, bE(), console.log("Running respawn stats updated", gE.current, RE.current), gE.current && RE.current <= 0 && pm(), clearInterval(xE.current), RE.current > 0 && (xE.current = setInterval((() => {
              RE.current = Math.max(RE.current - 1, 0), bE(), RE.current <= 0 && (clearInterval(xE.current), xE.current = null, (SO.d.get("autoRespawn") || YE.current) && pm())
            }), 1e3)))
          },
          Om = function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            YE.current && (clearTimeout(kE.current), kE.current = setTimeout((() => {
              YE.current && !BE.current && ZE(!1)
            }), 5e3 + EE))
          },
          pm = () => {
            if (Date.now() - FE.current > 1e3) {
              const EE = () => {
                LE.gameBridge.send("respawn", null), FE.current = Date.now(), Om()
              };
              SO.d.get("autoRespawn") ? EE() : (clearTimeout(kE.current), kE.current = null, (0, jO.jb)((() => {
                EE()
              }), "video_respawn"))
            } else Om()
          },
          lm = (0, OE.useMemo)((() => {
            var EE;
            return null === (EE = (0, sO.s)(sE)) || void 0 === EE ? void 0 : EE.otherGameLinksOnRespawnPage
          }), [sE]),
          Um = 0 === RE.current,
          Dm = (null === PE || void 0 === PE ? void 0 : PE.deathCount) === NE.current ? PE.text : null,
          qm = aO(),
          Cm = !1 === (0, dO.m)(),
          Im = null === (0, JE.l)("postMatchReport"),
          [cm, Lm] = (0, OE.useState)(!1),
          [Mm, em] = (0, OE.useState)(qm);
        Mm !== qm ? (em(qm), Lm(!qm && Im)) : cm && IE && Lm(!1), (0, OE.useEffect)((() => {
          if (!cm) return;
          const EE = setTimeout((() => {
            Lm(!1)
          }), 3e3);
          return () => {
            clearTimeout(EE)
          }
        }), [cm]);
        const Am = qm || cm && !IE && !BE.current || vE,
          Pm = (IE && eE || Am) && !UE,
          om = function(EE, mE) {
            const {
              isUiHiddenByPostMatch: XE
            } = (0, oE.m)(["isUiHiddenByPostMatch"]), uE = aO(), [pE, lE] = (0, OE.useState)(!1), [UE, DE] = (0, OE.useState)(!1);
            !pE && EE && uE && lE(!0), !UE || pE && !XE ? pE && UE && !EE && lE(!1) : DE(!1);
            const qE = pE && !XE && !UE && !mE;
            return (0, OE.useEffect)((() => {
              if (!qE) return;
              const EE = setTimeout((() => {
                DE(!0)
              }), 1e4);
              return () => {
                clearTimeout(EE)
              }
            }), [qE]), pE
          }(Pm, UE),
          Jm = qE && Xm && null !== (EE = null === (mE = (0, nm.h)()) || void 0 === mE ? void 0 : mE.getBoundButton("menuConfirm")) && void 0 !== EE ? EE : null,
          Tm = (EE, mE) => pE("respawnPage:actionInSeconds", {
            action: EE,
            seconds: mE
          }),
          ym = EE => Um ? EE : Tm(EE, RE.current),
          bm = EE => {
            const mE = KE.current;
            return (0, CE.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": mE > 0 ? Tm(EE, mE) : EE,
              children: (0, CE.jsx)("span", {
                children: ym(EE)
              })
            })
          },
          Hm = (0, CE.jsxs)(CE.Fragment, {
            children: [null === Jm && (BE.current ? pE("respawnPage:pressAnywhereToContinue") : Um ? pE("respawnPage:respawning") : ym(pE("general:respawn"))), null !== Jm && (0, CE.jsx)(kO.b, {
              text: pE("controller:screensPressToContinue", {
                button: kO.f
              }),
              glyph: Jm,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, CE.jsx)(JO.c, {
          showing: IE && !vE,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, CE.jsx)(zO.e, {
            show: IE || Am,
            className: lE()({
              RespawnFramingPostMatch: Am,
              RespawnBannerTail: Am && !qm,
              RespawnOverGameResults: Cm
            }),
            "data-holds-camera-keeper": "",
            children: (0, CE.jsxs)(TO.b, {
              close: () => {
                cE(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: gE.current || UE || vE ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, BO.is99NightsCrazyGamesBundle)() && (0, CE.jsx)(hO.d, {
                onClick: iO.d,
                children: pE("homePage:backToGames")
              }), (0, CE.jsxs)("div", {
                className: "RespawnContainer",
                onClick: mm,
                children: [(0, CE.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, CE.jsx)("div", {
                    ref: aE,
                    className: "RespawnSideSquareBannerDiv",
                    children: XE[0] > 925 && (0, ZO.l)() && (0, CE.jsx)(HO.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: aE
                      },
                      showing: Pm,
                      keepsAd: om,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, CE.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, CE.jsxs)(bO.e, {
                      level: 3,
                      surface: "page",
                      className: lE()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: qE
                      }),
                      children: [gE.current && (null === HE || void 0 === HE ? void 0 : HE({
                        secondsLeft: RE.current,
                        totalSeconds: KE.current,
                        alive: BE.current,
                        showing: IE,
                        status: Hm
                      })), gE.current && !HE && (0, CE.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, CE.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, CE.jsx)(fE.d, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), pE("respawnPage:youDied")]
                        }), (0, CE.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Hm
                        }), Dm && (0, CE.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Dm
                        })]
                      }), !gE.current && (hm = (0, CE.jsxs)(CE.Fragment, {
                        children: [(0, CE.jsxs)("div", {
                          className: lE()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !lm
                          }),
                          children: [SE && (0, CE.jsx)(hO.o, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: zE,
                            disabled: !Um || !wE,
                            touchPressOn: "pointerup",
                            children: bm(pE("respawnPage:playAgain"))
                          }), iE && (0, CE.jsx)(hO.f, {
                            className: "RespawnPageButton",
                            onClick: pm,
                            padDefaultFocus: !SE,
                            padBack: "sessionBasedGame:stayInLobby" === QE,
                            disabled: !Um || !wE,
                            touchPressOn: "pointerup",
                            children: bm(pE(QE))
                          }), !(0, BO.is99NightsCrazyGamesBundle)() && (0, CE.jsx)(hO.P, {
                            className: "RespawnPageButton",
                            onClick: iO.d,
                            disabled: !Um || !wE,
                            touchPressOn: "pointerup",
                            children: bm(pE("respawnPage:exitGame"))
                          })]
                        }), lm && (0, CE.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, CE.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: pE("respawnPage:orTry")
                          }), (0, CE.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: lm.map((EE => (0, CE.jsx)(RO.f, {
                              source: {
                                type: "game",
                                gameNameWithVariation: EE
                              },
                              disabled: !Um || !wE,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, oE.l)("inGameReplay"), uE((0, yO.c)(EE))
                              }
                            }, EE)))
                          })]
                        })]
                      }), hE ? hE(hm, IE) : hm), IE && (0, CE.jsx)(VO, {})]
                    })
                  }), (0, CE.jsx)("div", {
                    ref: tE,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, CE.jsx)("div", {
                  ref: dE,
                  className: "RespawnBottom",
                  children: (0, ZO.l)() && (0, CE.jsx)(HO.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: dE
                    },
                    showing: Pm,
                    keepsAd: om,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var hm
      }));

    function lp(EE) {
      let {
        children: mE
      } = EE;
      return (0, VE.j)("connectedGame", (EE => EE.replay)) ? null : (0, OE.createElement)(OE.Fragment, null, mE)
    }
    var Up = XE(39030),
      Dp = XE(4518),
      qp = XE(41944),
      Cp = XE(41951);

    function Ip(EE) {
      let {
        children: mE
      } = EE;
      return (0, CE.jsx)("div", {
        className: "PostMatchTitleBand",
        children: mE
      })
    }

    function cp(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), {
        AI: uE,
        winningGroup: OE
      } = mE;
      if ("victory" === mE.result) return (0, CE.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: XE("postMatch:victory")
      });
      const pE = (0, qp.v)(mE),
        lE = null !== pE && void 0 !== pE ? pE : mE.winners[0];
      var UE;
      if ("teamWin" === uE.outcome && void 0 !== OE && void 0 === pE) return (0, CE.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, CE.jsx)(Cp.p, {
          AI: uE,
          group: OE
        }), " ", XE(void 0 === (null === (UE = uE.teamLabels) || void 0 === UE ? void 0 : UE[OE.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === uE.outcome && void 0 !== lE) {
        const EE = XE("postMatch:playerWins", {
          name: lE.name
        });
        return (0, CE.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: Lp(EE),
          children: EE
        })
      }
      return (0, CE.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: XE("draw" === uE.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function Lp(EE) {
      return {
        "--nameChars": Math.max([...EE].length, 1)
      }
    }

    function Mp(EE) {
      let {
        AI: mE,
        skip: XE
      } = EE;
      const uE = (0, VE.k)("players"),
        pE = (0, OE.useMemo)((() => {
          var EE;
          return (0, qp.g)(mE, null !== (EE = uE.localId) && void 0 !== EE ? EE : null)
        }), [mE, uE.localId]),
        UE = aO(),
        DE = tO();
      return (0, CE.jsx)(TO.b, {
        close: XE,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: lE()("PostMatchScreen", "PostMatchTitleScreen", `Result-${pE.result}`, {
          WithBanners: UE,
          WithSideBanner: UE && DE
        }),
        cameraKeeper: !0,
        children: (0, CE.jsx)(Ip, {
          children: (0, CE.jsx)(cp, {
            view: pE
          })
        })
      })
    }
    var ep = XE(4206),
      Ap = XE(41953),
      Pp = XE(7071);

    function op(EE) {
      let {
        view: mE
      } = EE;
      const XE = (0, VE.k)("players"),
        uE = mE.advanced,
        [pE, UE] = (0, OE.useState)((() => new Set)),
        DE = mE.groups.flatMap((EE => EE.rows)),
        IE = (0, OE.useRef)(null),
        {
          after: cE
        } = (0, Pp.g)(IE, "x");
      return (0, CE.jsx)("div", {
        ref: IE,
        className: lE()("PostMatchAdvanced", {
          MoreRight: cE
        }),
        children: (0, CE.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, CE.jsx)("thead", {
            children: (0, CE.jsxs)("tr", {
              children: [(0, CE.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), DE.map((EE => {
                var mE;
                const uE = (0, qp.p)(EE, XE.byId);
                return (0, CE.jsxs)("th", {
                  className: lE()("PostMatchAdvancedPlayer", {
                    IsLocal: EE.isLocal,
                    Left: !0 === EE.left
                  }),
                  style: {
                    "--teamColour": null !== (mE = EE.colour) && void 0 !== mE ? mE : void 0
                  },
                  children: [(0, CE.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: uE && (0, CE.jsx)(ep.e, {
                      cosmetics: uE
                    })
                  }), (0, CE.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: EE.name
                  }), (0, CE.jsx)(Cp.e, {
                    row: EE
                  }), (0, CE.jsx)(Cp.i, {
                    row: EE
                  })]
                }, EE.index)
              }))]
            })
          }), (0, CE.jsx)("tbody", {
            children: uE.map((EE => {
              const mE = pE.has(EE.key);
              return (0, CE.jsxs)(OE.Fragment, {
                children: [(0, CE.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, CE.jsx)("th", {
                    colSpan: DE.length + 1,
                    children: (0, CE.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !mE,
                      onClick: () => {
                        const XE = new Set(pE);
                        mE ? XE.delete(EE.key) : XE.add(EE.key), UE(XE)
                      },
                      children: [(0, CE.jsx)(fE.d, {
                        name: "angle-down",
                        className: lE()("PostMatchAdvancedChevron", {
                          Folded: mE
                        })
                      }), (0, CE.jsx)(qE.c, {
                        text: EE.label
                      })]
                    })
                  })
                }), !mE && EE.columns.map((EE => (0, CE.jsxs)("tr", {
                  children: [(0, CE.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, CE.jsx)(Ap.b, {
                      column: EE
                    })
                  }), DE.map((mE => {
                    var XE;
                    return (0, CE.jsx)("td", {
                      className: lE()({
                        IsLocal: mE.isLocal,
                        Left: !0 === mE.left
                      }),
                      children: (null !== (XE = mE.stats[EE.key]) && void 0 !== XE ? XE : 0).toLocaleString()
                    }, mE.index)
                  }))]
                }, EE.key)))]
              }, EE.key)
            }))
          })]
        })
      })
    }
    var Jp = XE(41962),
      Tp = XE(39076),
      yp = XE(6674);
    const bp = (0, OE.lazy)((() => (0, Dp.b)(Promise.all([XE.e(314), XE.e(313)]).then((() => XE(53979))), (EE => EE.PostMatchWinners)))),
      Hp = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      hp = (0, OE.memo)((function() {
        var EE;
        const mE = (0, JE.l)("postMatchReport"),
          XE = (0, dO.m)(),
          uE = (0, Up.b)(),
          pE = !0 === XE && !uE,
          [lE, UE] = (0, OE.useState)(null),
          {
            isUiHidden: DE
          } = (0, oE.m)(["isUiHidden"]),
          qE = null !== mE && pE && lE !== mE.matchKey && !DE,
          IE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.matchKey) && void 0 !== EE ? EE : null,
          cE = (0, OE.useRef)({
            key: null,
            at: 0
          });
        null !== IE && cE.current.key !== IE && (cE.current = {
          key: IE,
          at: performance.now()
        });
        const LE = (0, JE.l)("postMatchLobby"),
          ME = (0, OE.useRef)({
            lobby: null,
            at: 0
          });
        ME.current.lobby !== LE && (ME.current = {
          lobby: LE,
          at: performance.now()
        }), (0, OE.useEffect)((() => {
          null === IE ? (0, dO.e)() : (0, dO.c)(IE)
        }), [IE]), (0, OE.useEffect)((() => {
          null !== IE && void 0 !== XE && (0, dO.i)(IE, XE)
        }), [IE, XE]), (0, Tp.m)(qE), (0, Tp.b)(qE);
        const {
          titleShowing: eE,
          skip: AE
        } = function(EE, mE) {
          var XE;
          const uE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.matchKey) && void 0 !== XE ? XE : null,
            pE = (0, OE.useRef)({
              key: null,
              at: 0
            });
          mE && null !== uE && pE.current.key !== uE && (pE.current = {
            key: uE,
            at: performance.now()
          });
          const lE = null !== EE && (0, qp.s)(EE) && pE.current.key === uE ? pE.current.at + qp.b : null,
            [UE, DE] = (0, OE.useState)(null),
            qE = null !== lE && UE !== lE && performance.now() < lE;
          return (0, OE.useEffect)((() => {
            if (null === lE || !qE) return;
            const EE = setTimeout((() => {
              DE(lE)
            }), Math.max(lE - performance.now(), 0));
            return () => {
              clearTimeout(EE)
            }
          }), [lE, qE]), {
            titleShowing: qE,
            skip: () => {
              DE(lE)
            }
          }
        }(mE, qE);
        return (0, CE.jsxs)(JO.c, {
          showing: qE,
          globallyUniqueKey: "PostMatchScreen",
          children: [qE && null !== mE && eE && (0, CE.jsx)(Mp, {
            AI: mE,
            skip: AE
          }), qE && null !== mE && !eE && (0, CE.jsx)(zp, {
            AI: mE,
            arrivedAt: cE.current.at,
            lobbyStartsAt: jp(LE, ME.current.at),
            close: () => {
              UE(mE.matchKey)
            }
          }, mE.matchKey)]
        })
      }));

    function jp(EE, mE) {
      if (null !== EE) return EE.neverStarts ? "never" : null === EE.startsInMs ? null : mE + EE.startsInMs
    }

    function zp(EE) {
      let {
        AI: mE,
        arrivedAt: XE,
        lobbyStartsAt: uE,
        close: pE
      } = EE;
      const UE = (0, VE.k)("players"),
        DE = (0, OE.useMemo)((() => {
          var EE;
          return (0, qp.g)(mE, null !== (EE = UE.localId) && void 0 !== EE ? EE : null)
        }), [mE, UE.localId]),
        qE = (0, Jp.f)("number" === typeof uE ? uE : XE + 1e3 * mE.secsUntilLobby),
        IE = "number" === typeof uE,
        [cE] = (0, OE.useState)((() => performance.now())),
        LE = (0, OE.useRef)({
          soon: IE,
          at: 0
        });
      LE.current.soon !== IE && (LE.current = {
        soon: IE,
        at: performance.now()
      });
      const ME = (0, Tp.h)(cE),
        eE = (0, Tp.l)(LE.current.at),
        [AE, PE] = (0, OE.useState)(!1),
        JE = DE.advanced.length > 0,
        TE = aO(),
        yE = tO(),
        {
          isTouchScreen: bE
        } = (0, oE.m)(["isTouchScreen"]),
        HE = DE.winners.length > 0 && !AE,
        hE = (0, OE.useRef)(null),
        jE = (0, OE.useRef)(null);
      return function(EE, mE) {
        (0, OE.useEffect)((() => {
          const XE = EE.current,
            uE = mE.current;
          if (!XE || !uE || "undefined" === typeof ResizeObserver) return;
          const OE = new ResizeObserver((() => {
            XE.style.setProperty("--postMatchHeaderSide", `${Math.floor(uE.getBoundingClientRect().height)}px`)
          }));
          return OE.observe(uE, {
            box: "border-box"
          }), () => {
            OE.disconnect()
          }
        }), [EE, mE])
      }(hE, jE), (0, CE.jsx)(TO.b, {
        close: pE,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: lE()("PostMatchScreen", `Result-${DE.result}`, {
          WithBanners: TE,
          WithSideBanner: TE && yE,
          TouchScreen: bE
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, CE.jsxs)("div", {
          className: "PostMatchLayout",
          ref: hE,
          children: [(0, CE.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, CE.jsx)(ip, {
              view: DE
            }), HE && (0, CE.jsx)(OE.Suspense, {
              fallback: null,
              children: (0, CE.jsx)(bp, {
                view: DE
              })
            }), (0, CE.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: jE,
              children: ["never" !== uE && (0, CE.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === uE ? (0, CE.jsx)(Sp, {}) : (0, CE.jsx)(Qp, {
                  seconds: qE
                })
              }), (0, CE.jsx)(Rp, {
                enabled: ME,
                settled: eE,
                close: pE,
                inLobby: void 0 !== uE,
                startingSoon: IE,
                advancedToggle: JE ? {
                  open: AE,
                  toggle: () => {
                    PE(!AE)
                  }
                } : null
              }), (0, CE.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: yp.c
              })]
            })]
          }), (0, CE.jsxs)("div", {
            className: "PostMatchBody",
            children: [AE && (0, CE.jsx)(op, {
              view: DE
            }), !AE && mE.columns.length > 0 && (0, CE.jsx)(Cp.m, {
              view: DE
            })]
          })]
        })
      })
    }

    function Qp(EE) {
      let {
        seconds: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)();
      return (0, CE.jsx)(CE.Fragment, {
        children: XE("postMatch:nextGameIn", {
          seconds: String(mE)
        })
      })
    }

    function Sp() {
      const {
        t: EE
      } = (0, yE.F)();
      return (0, CE.jsx)(CE.Fragment, {
        children: EE("clientGameLobby:waiting")
      })
    }

    function ip(EE) {
      var mE;
      let {
        view: XE
      } = EE;
      const {
        t: uE
      } = (0, yE.F)(), {
        AI: OE,
        result: pE
      } = XE, lE = XE.winningGroup;
      return (0, CE.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, CE.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: uE(Hp[pE])
        }), (0, CE.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== OE.headline && (0, CE.jsx)(qE.c, {
            text: OE.headline
          }), null === OE.headline && void 0 !== lE && (0, CE.jsxs)("span", {
            children: [(0, CE.jsx)(Cp.p, {
              AI: OE,
              group: lE
            }), " ", uE(void 0 === (null === (mE = OE.teamLabels) || void 0 === mE ? void 0 : mE[lE.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === OE.headline && void 0 === lE && !OE.teams && (0, CE.jsx)(sp, {
            view: XE
          })]
        })]
      })
    }

    function sp(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), {
        local: uE
      } = mE, OE = mE.rows.filter((EE => !0 !== EE.left)), pE = OE.find((EE => EE.won)), lE = OE.filter((EE => !EE.isLocal));
      if (null !== uE && uE.won) {
        var UE, DE;
        if (2 === OE.length) return (0, CE.jsx)("span", {
          children: XE("postMatch:youBeat", {
            name: null !== (UE = null === (DE = lE[0]) || void 0 === DE ? void 0 : DE.name) && void 0 !== UE ? UE : ""
          })
        });
        if (OE.length < 2) return null
      }
      return null !== uE && OE.length > 2 && (0, qp.i)(mE.AI) ? (0, CE.jsxs)("span", {
        children: [XE("postMatch:yourPlace", {
          place: String((0, qp.m)(uE)),
          count: String(mE.rows.length)
        }), !uE.won && void 0 !== pE && ` \xb7 ${XE("postMatch:playerWins",{name:pE.name})}`]
      }) : void 0 !== pE ? (0, CE.jsx)("span", {
        children: XE("postMatch:playerWins", {
          name: pE.name
        })
      }) : null
    }

    function Rp(EE) {
      let {
        enabled: mE,
        settled: XE,
        close: uE,
        inLobby: OE,
        startingSoon: pE,
        advancedToggle: lE
      } = EE;
      const {
        t: UE
      } = (0, yE.F)(), DE = (0, Xp.d)(), qE = (0, JE.l)("usePlayAgainButton");
      return (0, CE.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== lE && (0, CE.jsxs)(hO.j, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: lE.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: lE.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, CE.jsx)(fE.d, {
            name: lE.open ? "arrow-left" : "list"
          }), " ", UE(lE.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), pE && (0, CE.jsx)(hO.o, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            XE && (mp(), uE())
          },
          analyticsClick: XE ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !mE,
          touchPressOn: "pointerup",
          children: UE("postMatch:playInLobby")
        }), !pE && (0, CE.jsx)(hO.f, {
          className: "PostMatchAction",
          onClick: () => {
            XE && (OE && mp(), uE())
          },
          analyticsClick: XE ? {
            id: "post_match.stay",
            value: OE ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !qE,
          padBack: !OE,
          disabled: !mE,
          touchPressOn: "pointerup",
          children: UE("sessionBasedGame:stayInLobby")
        }), !pE && qE && (0, CE.jsx)(hO.o, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: XE ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            XE && DE()
          },
          disabled: !mE,
          touchPressOn: "pointerup",
          children: UE("respawnPage:playAgain")
        }), (0, BO.is99NightsCrazyGamesBundle)() ? (0, CE.jsx)(hO.d, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            mE && XE && (0, iO.d)()
          },
          padDestructive: !0,
          children: UE("homePage:backToGames")
        }) : (0, CE.jsx)(hO.P, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: XE ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            XE && (0, iO.d)()
          },
          disabled: !mE,
          touchPressOn: "pointerup",
          children: UE("respawnPage:exitGame")
        })]
      })
    }
    XE(38783);
    var Bp = XE(41971),
      fp = XE(41980),
      Kp = XE(38760),
      gp = XE(38776);
    const Wp = (0, OE.memo)((function() {
      var EE;
      const {
        isTouchScreen: mE,
        clientEscMenuOptions: XE,
        scriptedCameraFacing: uE,
        crosshairShownOverride: pE,
        crosshairGameView: lE
      } = (0, oE.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), UE = (0, JE.l)("gunshotOrigin"), qE = (0, OE.useRef)(null), IE = (0, OE.useRef)(!1), [cE, LE] = (0, OE.useState)(xp);
      (0, DE.c)("cameraZoomSet", LE), (0, OE.useEffect)((() => {
        LE(xp())
      }), []);
      const ME = (0, VE.k)("heldItemAim"),
        eE = (0, am.k)(),
        AE = (0, JE.l)("_spectatorHud"),
        PE = null !== (EE = null === AE || void 0 === AE ? void 0 : AE.watchingId) && void 0 !== EE ? EE : null,
        TE = !0 === (null === AE || void 0 === AE ? void 0 : AE.close),
        yE = null === AE || void 0 === AE ? void 0 : AE.viewedCrosshair,
        bE = null === AE || void 0 === AE ? void 0 : AE.holdsGun,
        HE = (0, OE.useMemo)((() => function(EE, mE) {
          if (null === EE || void 0 === EE || null === EE.watchingId || !EE.close) return null;
          const XE = void 0 === EE.viewedCrosshair ? null : (0, dm.h)(EE.viewedCrosshair);
          return {
            settings: null !== XE && void 0 !== XE ? XE : mE,
            gun: !0 === EE.holdsGun
          }
        }({
          watchingId: PE,
          close: TE,
          viewedCrosshair: yE,
          holdsGun: bE
        }, eE)), [PE, TE, yE, bE, eE]),
        hE = null === HE ? ME.gun : HE.gun,
        jE = null === HE ? eE : HE.settings,
        zE = (0, OE.useRef)(jE);
      zE.current = jE;
      const QE = (0, OE.useRef)(!0);
      QE.current = null === HE;
      const [SE, iE] = (0, OE.useState)(!1);
      (0, OE.useEffect)((() => (0, fp.g)("crosshairAccuracy", Vp)), []), (0, DE.c)("mouseState", (EE => {
        var mE;
        let {
          isDown: XE
        } = EE;
        const uE = XE && QE.current;
        IE.current = uE, null === (mE = qE.current) || void 0 === mE || mE.call(qE, uE), "shapes" === zE.current.style && iE(uE)
      }));
      const sE = (0, Kp.d)(mE, XE.touchActionButtons),
        RE = (0, Bp.b)(lE, pE);
      if (null !== HE) {
        if (!1 === RE) return null
      } else {
        if (!(null !== RE && void 0 !== RE ? RE : (0, Bp.i)(ME, cE > 1, sE, UE))) return null;
        if ("movement" === uE || "cursor" === uE) return null
      }
      return (0, CE.jsxs)(CE.Fragment, {
        children: [hE && (0, CE.jsx)(Zp, {
          custom: jE.forGuns && "shapes" === jE.style ? jE : null,
          touch: mE,
          watched: null !== HE
        }), !hE && (0, CE.jsx)(gp.d, {
          settings: jE,
          touch: mE,
          pressRef: qE,
          pressed: "shapes" === jE.style ? SE : IE.current
        })]
      })
    }));

    function xp() {
      return LE.gameBridge.lookup("cameraZoom", null)
    }
    const Np = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Fp = {
        current: null
      },
      wp = {
        current: null
      };
    let Gp = 0,
      vp = 0,
      np = !1;

    function Vp(EE) {
      vp = EE, Np[0].current || Fp.current || wp.current ? rp(Yp()) : Gp = EE
    }

    function Yp() {
      return np ? 0 : vp
    }

    function kp(EE) {
      return ((0, Bp.e)(EE) - (0, Bp.e)(0)) * window.innerHeight / 100
    }

    function rp(EE) {
      var mE;
      if (null === (mE = wp.current) || void 0 === mE || mE.call(wp, kp(EE)), Np[0].current) {
        const mE = `${(0,Bp.e)(EE)}vh`;
        Np[0].current.style.transform = `translateX(calc(0px - ${mE}))`, Np[1].current.style.transform = `translateX(calc(0px + ${mE}))`, Np[2].current.style.transform = `translateY(calc(0px - ${mE}))`, Np[3].current.style.transform = `translateY(calc(0px + ${mE}))`
      }
      Fp.current && (Fp.current.style.filter = `blur(${Math.round(EE/10)}px)`)
    }

    function Zp(EE) {
      let {
        custom: mE,
        touch: XE,
        watched: uE
      } = EE;
      const pE = (0, DE.f)("aimingOverlay", "none"),
        lE = "1.2vh",
        UE = "0.3vh";
      (0, OE.useEffect)((() => {
        Gp && !np && rp(Gp)
      }), []);
      const qE = (0, OE.useRef)(null !== mE),
        IE = (0, OE.useRef)(!1);
      return (0, OE.useLayoutEffect)((() => {
        var EE;
        (np = uE, mE) ? null === (EE = wp.current) || void 0 === EE || EE.call(wp, kp(Yp())): (qE.current || uE || IE.current) && rp(Yp());
        qE.current = null !== mE, IE.current = uE
      }), [mE, uE]), (0, OE.useLayoutEffect)((() => () => {
        np = !1
      }), []), (0, CE.jsxs)(CE.Fragment, {
        children: ["sniper" === pE && (0, CE.jsxs)("div", {
          ref: Fp,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, CE.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, CE.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, CE.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, CE.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, CE.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === pE ? 0 : 1
          },
          children: [mE && (0, CE.jsx)(gp.d, {
            settings: mE,
            touch: XE,
            spreadRef: wp
          }), !mE && (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: lE,
                height: UE,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Np[0]
            }), (0, CE.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: lE,
                height: UE,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Np[1]
            }), (0, CE.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: UE,
                height: lE,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Np[2]
            }), (0, CE.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: UE,
                height: lE,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Np[3]
            })]
          })]
        })]
      })
    }
    const dp = [{
        opacity: 1,
        transform: "scale(1.5)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1)",
        offset: .25
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      ap = [{
        opacity: 1,
        transform: "scale(1.7)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1.1)",
        offset: .2
      }, {
        opacity: .9,
        transform: "scale(1)",
        offset: .5
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      tp = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      El = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      ml = (0, OE.memo)((function() {
        const EE = (0, OE.useRef)(null),
          mE = (0, OE.useRef)(null);

        function XE(XE) {
          var uE;
          let {
            Lp: OE,
            screenPos: pE
          } = XE;
          const lE = EE.current;
          null === (uE = mE.current) || void 0 === uE || uE.cancel(), lE.classList.remove("HitmarkerCrit"), pE ? (lE.style.left = `${pE.x}%`, lE.style.top = `${pE.y}%`) : (lE.style.left = "50%", lE.style.top = "50%"), lE.style.rotate = 16 * (Math.random() - .5) + "deg", OE && lE.classList.add("HitmarkerCrit");
          const UE = lE.animate(OE ? ap : dp, OE ? El : tp);
          mE.current = UE, UE.onfinish = () => {
            lE.classList.remove("HitmarkerCrit")
          }
        }
        return (0, DE.c)("localGunHitmarker", (EE => {
          let {
            Lp: mE
          } = EE;
          XE({
            Lp: mE
          })
        })), (0, DE.c)("yourAttackHit", (EE => {
          let {
            Lp: mE,
            screenPos: uE
          } = EE;
          XE({
            Lp: mE,
            screenPos: oE.e.get("isTouchScreen") ? uE : void 0
          })
        })), (0, DE.c)("sendHitmarker", (EE => {
          let {
            Lp: mE,
            screenPos: uE
          } = EE;
          XE({
            Lp: mE,
            screenPos: uE
          })
        })), (0, CE.jsxs)("div", {
          ref: EE,
          className: "Hitmarker",
          children: [(0, CE.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, CE.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, CE.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, CE.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var Xl = XE(12553);

    function ul() {
      const EE = (0, OE.useRef)(!0);
      return (0, DE.c)("localBlockMined", (() => {
        nX.i.play("blockMined")
      })), (0, DE.c)("yourAttackHit", (0, Xl.f)((() => {
        nX.i.play("hitLanded")
      }))), (0, DE.c)("localGunHitmarker", (() => {
        nX.i.play("hitLanded")
      })), (0, DE.c)("damagedByOtherPlayer", (0, Xl.f)((() => {
        nX.i.play("damageTaken")
      }))), (0, VE.e)("localPlayerAliveSet", (mE => {
        !mE && EE.current && nX.i.play("death"), EE.current = mE
      })), null
    }
    var Ol = XE(4321),
      pl = XE.n(Ol),
      ll = XE(2686),
      Ul = XE(2674),
      Dl = XE(6334),
      ql = XE(38848),
      Cl = XE(12805);
    const Il = GE.bd ? 7e7 : 7e3,
      cl = pl()("#ffffff").alpha(.5).string();

    function Ll(EE) {
      const mE = (0, Dl.c)(EE);
      return void 0 !== mE && "Gun" === (0, ql.itemTypeOf)(mE)
    }

    function Ml(EE) {
      if (!EE) return console.error(`Killfeed colour was ${EE}`), null;
      try {
        return pl()(EE)
      } catch {
        return console.warn(`Killfeed colour ${EE} is not a colour`), null
      }
    }

    function el(EE) {
      return (0, Xl.b)(EE.id, (() => EE.local))
    }
    const Al = "MeasuringRows",
      Pl = "OverTouchKeys";
    const ol = (0, OE.memo)((function() {
        const {
          t: EE
        } = (0, yE.F)(), mE = (0, OE.useRef)([]), XE = (0, WE.c)(), [uE, pE] = (0, OE.useState)(null), UE = function(EE) {
          const [mE, XE] = (0, OE.useState)(0), uE = (0, OE.useCallback)((EE => {
            const mE = () => {
                var mE, uE, OE, pE;
                EE.classList.add(Al);
                const lE = [...EE.querySelectorAll(":scope > .IndividualKillWrapper")].map((EE => EE.getBoundingClientRect()));
                EE.classList.remove(Al);
                const UE = null !== (mE = null === (uE = lE[0]) || void 0 === uE ? void 0 : uE.top) && void 0 !== mE ? mE : 0,
                  DE = null !== (OE = null === (pE = lE.at(-1)) || void 0 === pE ? void 0 : pE.bottom) && void 0 !== OE ? OE : 0,
                  qE = [];
                let CE = 1 / 0,
                  IE = -1 / 0;
                for (let EE = lE.length - 1; EE >= 0; EE--) CE = Math.min(CE, lE[EE].left), IE = Math.max(IE, lE[EE].right), qE[EE] = {
                  left: CE,
                  right: IE
                };
                let cE = 0;
                for (; cE < lE.length;) {
                  const EE = (0, cm.l)(qE[cE].left, qE[cE].right, UE);
                  if (null === EE || DE - (lE[cE].top - UE) <= EE - cm.g) break;
                  cE++
                }
                XE(cE)
              },
              uE = document.querySelector(Cl.m),
              OE = new ResizeObserver(mE);
            return uE && OE.observe(uE), mE(), {
              layout: mE,
              clear: () => {
                OE.disconnect(), XE(0)
              }
            }
          }), []), pE = (0, cm.y)(EE, uE);
          return (0, OE.useLayoutEffect)((() => {
            pE()
          })), (0, DE.c)(Cl.g, pE), mE
        }(uE), {
          isTouchScreen: qE
        } = (0, oE.m)(["isTouchScreen"]), IE = (0, SX.d)("experimentalNewHud") && qE;
        (0, DE.c)(Xm.d, XE), (0, VE.e)("kill", (function(uE) {
          var OE, pE, lE, UE, DE, qE, CE, IE, cE, ME;
          const {
            killer: eE,
            victim: AE,
            withItem: PE,
            killstreak: oE
          } = uE, JE = mE.current;
          if (JE.length >= 3) {
            const EE = JE.shift();
            clearTimeout(EE.timeout)
          }
          const TE = LE.gameBridge.latest("hiddenPlayerNames"),
            yE = (0, Xm.l)(),
            bE = Ml(eE.colour),
            HE = Ml(AE.colour),
            hE = {
              deadName: fO(AE, EE),
              killerName: fO(eE, EE),
              isFriend: {
                killer: (0, ll.i)(eE.realName, TE),
                dead: (0, ll.i)(AE.realName, TE)
              },
              withItem: PE,
              wasHeadshot: null !== eE.id && null !== AE.id && null !== (OE = null === yE || void 0 === yE || null === (pE = yE.headshot) || void 0 === pE ? void 0 : pE.call(yE, eE.id, AE.id)) && void 0 !== OE && OE,
              killstreakLabel: oE >= 2 && null !== (lE = null === yE || void 0 === yE || null === (UE = yE.streakLabel) || void 0 === UE ? void 0 : UE.call(yE, oE)) && void 0 !== lE ? lE : null,
              killstreak: oE,
              isLocal: el(eE) || el(AE),
              timeout: setTimeout((() => {
                JE.shift(), XE()
              }), Il),
              reactId: `${null!==(DE=eE.id)&&void 0!==DE?DE:eE.shownName}|${null!==(qE=AE.id)&&void 0!==qE?qE:AE.shownName}|${Date.now()}`,
              kill: uE,
              arrivedAt: performance.now(),
              killerBackground: null !== (CE = null === bE || void 0 === bE ? void 0 : bE.alpha(.5).string()) && void 0 !== CE ? CE : cl,
              deadBackground: null !== (IE = null === HE || void 0 === HE ? void 0 : HE.alpha(.5).string()) && void 0 !== IE ? IE : cl,
              killerColour: null !== (cE = null === bE || void 0 === bE ? void 0 : bE.string()) && void 0 !== cE ? cE : null,
              deadColour: null !== (ME = null === HE || void 0 === HE ? void 0 : HE.string()) && void 0 !== ME ? ME : null
            };
          JE.push(hE), XE()
        })), (0, OE.useEffect)((() => {
          const EE = mE.current;
          return () => {
            for (; EE.length > 0;) {
              const {
                timeout: mE
              } = EE.pop();
              clearTimeout(mE)
            }
          }
        }), []);
        const cE = (0, Xm.l)(),
          ME = new Set(mE.current.slice(0, UE).map((EE => {
            let {
              reactId: mE
            } = EE;
            return mE
          })));
        return (0, CE.jsx)("div", {
          ref: pE,
          className: lE()("Killfeed", {
            TouchLarge: IE
          }),
          children: mE.current.map((EE => {
            var mE, XE, uE;
            let {
              kill: OE,
              arrivedAt: pE,
              deadName: UE,
              killerName: DE,
              withItem: qE,
              wasHeadshot: IE,
              killstreak: LE,
              killstreakLabel: eE,
              isLocal: AE,
              killerBackground: PE,
              deadBackground: oE,
              killerColour: JE,
              deadColour: TE,
              reactId: yE,
              isFriend: bE
            } = EE;
            const HE = null !== (mE = null === cE || void 0 === cE || null === (XE = cE.mark) || void 0 === XE ? void 0 : XE.call(cE, OE, pE)) && void 0 !== mE ? mE : null;
            return (0, CE.jsxs)(bO.e, {
              level: 3,
              className: lE()("IndividualKillWrapper SmallTextLight", null === HE || void 0 === HE ? void 0 : HE.className, {
                Local: AE,
                [Pl]: ME.has(yE)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${PE} calc(100% - 10rem), ${oE} 100%)`,
                "--killfeedKillerColour": null !== JE && void 0 !== JE ? JE : void 0,
                "--killfeedDeadColour": null !== TE && void 0 !== TE ? TE : void 0
              },
              children: [LE >= 2 && null === eE && (0, CE.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, GE.v)(LE)
              }), (0, CE.jsx)("div", {
                className: "KillfeedKillerName",
                children: DE
              }), bE.killer && (0, CE.jsx)(Ul.d, {}), null !== eE && (0, CE.jsx)("div", {
                className: "KillfeedKillstreak",
                children: eE
              }), (0, CE.jsx)("div", {
                className: lE()("KillfeedItem", {
                  Gun: Ll(qE)
                }),
                children: (0, CE.jsx)(RE.e, {
                  itemName: qE,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), IE ? (0, CE.jsx)(fE.d, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === HE || void 0 === HE ? void 0 : HE.tag) && (0, CE.jsx)("div", {
                className: "KillfeedTag",
                children: HE.tag
              }), (0, CE.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (uE = null === HE || void 0 === HE ? void 0 : HE.victimName) && void 0 !== uE ? uE : UE
              }), bE.dead && (0, CE.jsx)(Ul.d, {})]
            }, yE)
          }))
        })
      })),
      Jl = [Tl()];

    function Tl() {
      return {
        source: null,
        direction: null,
        fuE: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function yl(EE) {
      return Jl.find((mE => null !== mE.source && mE.source === EE))
    }

    function bl(EE) {
      clearTimeout(EE.timeout), EE.source = null, EE.direction = null, EE.writtenAngle = null, EE.fuE && (EE.fuE.style.rotate = "")
    }
    const Hl = (0, OE.memo)((function() {
      const [, EE] = (0, OE.useReducer)((EE => EE + 1), 0);
      return (0, DE.c)("damagedByOtherPlayer", (mE => {
        let {
          RE: XE,
          direction: uE
        } = mE;
        const OE = XE || "nonDirectional",
          pE = function(EE) {
            var mE;
            const XE = null !== (mE = yl(EE)) && void 0 !== mE ? mE : Jl.find((EE => null === EE.source));
            if (XE) return XE;
            const uE = {
              source: null,
              direction: null,
              fuE: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Jl.push(uE), uE
          }(OE);
        clearTimeout(pE.timeout), pE.source = OE, pE.direction = uE, pE.timeout = setTimeout((() => {
          bl(pE), EE()
        }), 800), EE()
      })), (0, VE.e)("kill", (mE => {
        let {
          killer: XE,
          victim: uE
        } = mE;
        const OE = (0, Xl.b)(XE.id, (() => XE.local)) && yl(uE.id);
        OE && (bl(OE), EE())
      })), (0, OE.useEffect)((() => {
        const EE = (0, fp.g)("turnDamageIndicators", hl);
        return () => {
          EE(), Jl.forEach(bl)
        }
      }), []), (0, CE.jsx)("div", {
        className: "DirectionalDamage",
        children: Jl.map(((EE, mE) => (0, CE.jsx)("div", {
          ref: mE => {
            EE.fuE = mE
          },
          className: lE()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Cm.H)(EE.direction),
            DamageIndicatorIdle: null === EE.source
          })
        }, mE)))
      })
    }));

    function hl(EE) {
      for (const mE of Jl) {
        if (null === mE.source || (0, Cm.H)(mE.direction)) continue;
        const XE = mE.direction - EE;
        XE !== mE.writtenAngle && (mE.writtenAngle = XE, mE.fuE.style.rotate = `${XE}rad`)
      }
    }
    var jl = XE(41986),
      zl = XE(38446);
    const Ql = 20 * Math.PI / 180,
      Sl = new Map,
      il = 25 * Math.PI / 180,
      sl = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        fuE: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Rl = null,
      Bl = null,
      fl = [];

    function Kl(EE) {
      const mE = "combat" === EE.kind || "explosion" === EE.kind,
        XE = null !== Bl && null !== EE.writtenAngle && function(EE, mE, XE, uE) {
          const OE = mE.width / 3.8,
            pE = (uE ? .7 : .35) * OE + 1,
            lE = (uE ? .175 : .1) * OE + 1,
            UE = mE.width / 2 - lE,
            DE = Math.sin(EE),
            qE = Math.cos(EE),
            CE = mE.left + mE.width / 2 + DE * UE,
            IE = mE.top + mE.height / 2 - qE * UE,
            cE = Math.abs(qE) * pE + Math.abs(DE) * lE,
            LE = Math.abs(DE) * pE + Math.abs(qE) * lE;
          return XE.some((EE => CE + cE > EE.left - 2 && CE - cE < EE.right + 2 && IE + LE > EE.top - 2 && IE - LE < EE.bottom + 2))
        }(EE.writtenAngle, Bl, fl, mE);
      XE !== EE.away && EE.fuE && (EE.away = XE, EE.fuE.classList.toggle("SoundCueAway", XE))
    }
    let gl = 0;

    function Wl(EE) {
      var mE;
      clearTimeout(EE.timeout), null === (mE = EE.fade) || void 0 === mE || mE.cancel(), EE.fade = null, EE.kind = null, EE.writtenAngle = null, EE.away = !1, EE.fuE && (EE.fuE.className = "SoundCue SoundCueIdle", EE.fuE.style.rotate = "")
    }

    function xl(EE, mE) {
      var XE, uE, OE;
      const pE = performance.now();
      if (Math.abs((0, jl.y)(gl, mE)) < Ql || pE - (null !== (XE = Sl.get(EE)) && void 0 !== XE ? XE : -1 / 0) < 250) return;
      Sl.set(EE, pE), null === (uE = Rl) || void 0 === uE || uE();
      const lE = function(EE, mE) {
          const XE = sl.find((XE => XE.kind === EE && Math.abs((0, jl.y)(XE.direction, mE)) < il));
          if (XE) return XE;
          return sl.find((EE => null === EE.kind)) || sl.reduce(((EE, mE) => mE.shownAt < EE.shownAt ? mE : EE))
        }(EE, mE),
        UE = lE.fuE;
      UE && (clearTimeout(lE.timeout), null === (OE = lE.fade) || void 0 === OE || OE.cancel(), lE.kind = EE, lE.direction = mE, lE.shownAt = pE, UE.className = `SoundCue SoundCue-${EE}`, lE.away = !1, Nl(lE, gl), Kl(lE), lE.fade = UE.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), lE.timeout = setTimeout((() => {
        Wl(lE)
      }), 1200))
    }

    function Nl(EE, mE) {
      const XE = EE.direction - mE;
      XE !== EE.writtenAngle && EE.fuE && (EE.writtenAngle = XE, EE.fuE.style.rotate = `${XE}rad`, Kl(EE))
    }

    function Fl(EE) {
      gl = EE;
      for (const mE of sl) null !== mE.kind && Nl(mE, EE)
    }
    const wl = (0, OE.memo)((function() {
        const EE = (0, OE.useRef)(null);
        return (0, OE.useEffect)((() => {
          const mE = EE.current,
            XE = () => {
              const {
                anywhere: EE,
                boxes: XE
              } = (0, pO.b)();
              mE.classList.toggle("SoundDirectionsHidden", EE), Bl = mE.getBoundingClientRect(), fl = XE;
              for (const mE of sl) Kl(mE)
            };
          let uE = 0;
          const OE = () => {
            cancelAnimationFrame(uE), uE = requestAnimationFrame((() => {
              uE = requestAnimationFrame(XE)
            }))
          };
          XE(), Rl = XE, window.addEventListener("resize", OE);
          const pE = (0, pO.g)(XE),
            lE = new ResizeObserver(XE);
          return lE.observe(mE), () => {
            lE.disconnect(), pE(), window.removeEventListener("resize", OE), cancelAnimationFrame(uE), Rl = null, Bl = null, fl = []
          }
        }), []), (0, OE.useEffect)((() => {
          const EE = (0, fp.g)("turnSoundCues", Fl),
            mE = (0, zl.e)(xl);
          return () => {
            mE(), EE(), sl.forEach(Wl), Sl.clear()
          }
        }), []), (0, CE.jsx)("div", {
          ref: EE,
          className: "SoundDirections",
          children: sl.map(((EE, mE) => (0, CE.jsx)("div", {
            ref: mE => {
              EE.fuE = mE
            },
            className: "SoundCue SoundCueIdle"
          }, mE)))
        })
      })),
      Gl = (0, OE.memo)((function() {
        const {
          clientEscMenuOptions: EE
        } = (0, oE.m)(["clientEscMenuOptions"]);
        return EE.showSoundDirections ? (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsx)(wl, {}), (0, CE.jsx)(vl, {})]
        }) : null
      })),
      vl = (0, OE.memo)((function() {
        const [EE, mE] = (0, OE.useState)((() => {
          var EE;
          return null === (EE = LE.gameBridge.latest("localPlayerAlive")) || void 0 === EE || EE
        }));
        return (0, VE.e)("localPlayerAliveSet", mE), (0, pO.c)(!EE), null
      }));
    var nl = XE(41171);
    const Vl = (0, OE.memo)((function() {
      const {
        clientEscMenuOptions: EE
      } = (0, oE.m)(["clientEscMenuOptions"]), mE = EE.showTeamSymbols;
      return (0, OE.useEffect)((() => {
        (0, nl.h)(mE)
      }), [mE]), null
    }));
    var Yl = XE(41992),
      kl = XE(1661);
    const rl = {},
      Zl = (0, OE.memo)((function() {
        const EE = (0, OE.useRef)({}),
          [, mE] = (0, OE.useReducer)((EE => EE + 1), 0);
        (0, DE.c)("setDirectionArrow", (XE => {
          let {
            id: uE,
            position: OE,
            style: pE,
            text: lE,
            Yp: UE
          } = XE;
          const DE = EE.current,
            qE = pE || rl,
            CE = lE,
            IE = DE[uE];
          if (!IE) return DE[uE] = {
            position: OE,
            style: qE,
            text: CE,
            shouldShowDistance: UE,
            fuE: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void mE();
          const cE = !UO()(IE.style, qE) || !UO()(IE.text, CE) || IE.shouldShowDistance !== UE;
          IE.position = OE, IE.style = qE, IE.text = CE, IE.shouldShowDistance = UE, cE && mE()
        })), (0, DE.c)("clearDirectionArrow", (XE => {
          let {
            id: uE
          } = XE;
          const OE = EE.current;
          if (null === uE)
            for (const EE in OE) delete OE[EE];
          else delete OE[uE];
          mE()
        })), (0, OE.useEffect)((() => {
          const mE = EE.current,
            XE = (0, kl.W)((() => {
              ! function(EE) {
                const mE = LE.gameBridge.lookup("localPos", null),
                  XE = Im.e - dl,
                  uE = (0, Im.m)() - dl;
                for (const OE in EE) {
                  const pE = EE[OE];
                  if (!pE.fuE) continue;
                  const lE = LE.gameBridge.lookup("screenPos", pE.position),
                    UE = lE.x - 50,
                    DE = lE.y - 50;
                  lE.x === pE.lastScreenX && lE.y === pE.lastScreenY || (pE.lastScreenX = lE.x, pE.lastScreenY = lE.y, pE.fuE.style.translate = `${lE.x}vw ${lE.y}vh`, pE.chevronElement && (pE.chevronElement.style.rotate = `${GE.c.fastATan2(DE,UE)}rad`));
                  const qE = Math.abs(UE) < XE && Math.abs(DE) < uE;
                  if (qE !== pE.onScreen && (pE.onScreen = qE, pE.fuE.classList.toggle("DirectionArrowOnScreen", qE)), pE.shouldShowDistance && pE.distanceElement) {
                    const EE = pE.position[0] - mE[0],
                      XE = pE.position[1] - mE[1],
                      uE = pE.position[2] - mE[2],
                      OE = Math.round(Math.sqrt(EE * EE + XE * XE + uE * uE));
                    (-1 === pE.lastRenderedDist || (0, Yl.c)(OE, pE.lastRenderedDist, pE.lastDistUpdateTime)) && (pE.distanceElement.textContent = `${OE}m`, pE.lastRenderedDist = OE, pE.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(mE)
            }));
          return () => {
            XE();
            for (const EE in mE) delete mE[EE]
          }
        }), []);
        const XE = EE.current;
        return (0, CE.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(XE).map((EE => {
            var mE;
            let [uE, OE] = EE;
            const pE = null !== (mE = (0, vE.Ac)(OE.style)) && void 0 !== mE ? mE : "#ffffff";
            return (0, CE.jsxs)("div", {
              ref: EE => {
                XE[uE] && (XE[uE].fuE = EE)
              },
              className: "DirectionArrow",
              style: {
                fontSize: OE.style.fontSize,
                opacity: OE.style.opacity
              },
              children: [(0, CE.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: EE => {
                  XE[uE] && (XE[uE].chevronElement = EE)
                },
                children: [(0, CE.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, CE.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, CE.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, CE.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, CE.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: pE
                    }
                  }), (0, CE.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: pE
                    }
                  })]
                })]
              }), (0, CE.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: pE,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${pE}`
                }
              }), OE.text && (0, CE.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: pE,
                  fontWeight: OE.style.fontWeight,
                  fontStyle: OE.style.fontStyle
                },
                children: (0, CE.jsx)(qE.c, {
                  text: OE.text
                })
              }), OE.shouldShowDistance && (0, CE.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: EE => {
                  XE[uE] && (XE[uE].distanceElement = EE)
                },
                style: {
                  color: pE,
                  fontWeight: OE.style.fontWeight,
                  fontStyle: OE.style.fontStyle
                }
              })]
            }, uE)
          }))
        })
      })),
      dl = .5;
    const al = (0, OE.memo)((function(EE) {
        let {
          isTouchScreen: mE
        } = EE;
        return (0, CE.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, CE.jsx)(XU, {}), mE && (0, CE.jsx)(Gu, {})]
        })
      })),
      tl = {
        readyForNext: 0,
        running: 1
      },
      EU = 50;

    function mU(EE) {
      console.assert(EE.state.current === tl.readyForNext);
      const mE = EE.queue.current,
        XE = EE.foreground.current;
      if (mE.length > 0 && XE) {
        const {
          toFraction: uE,
          toDuration: OE
        } = mE.shift();
        EE.state.current = tl.running, XE.style.transition = `transform ${Math.max(OE-EU,0)}ms linear`, XE.classList.remove("Complete"), EE.timeout.current = setTimeout((() => {
          XE.style.transform = `scaleX(${uE})`, EE.timeout.current = setTimeout((() => {
            1 === uE && XE.classList.add("Complete"), EE.state.current = tl.readyForNext, mU(EE)
          }), Math.max(OE - EU, 0))
        }), EU)
      }
    }

    function XU() {
      const EE = (0, OE.useRef)([]),
        mE = (0, OE.useRef)(tl.readyForNext),
        XE = (0, OE.useRef)(void 0),
        uE = (0, OE.useRef)(null),
        pE = (0, OE.useRef)({
          queue: EE,
          state: mE,
          timeout: XE,
          foreground: uE
        }),
        lE = (0, JE.d)("showProgressBar");
      if ((0, OE.useLayoutEffect)((() => (lE && mE.current === tl.readyForNext && mU(pE.current), () => {
          mE.current = tl.readyForNext, clearTimeout(XE.current), lE && (EE.current.length = 0)
        })), [lE]), (0, OE.useEffect)((() => (0, Xl.i)((() => {
          clearTimeout(XE.current), mE.current = tl.readyForNext, EE.current.length = 0;
          const OE = uE.current;
          OE && (OE.style.transition = "none", OE.style.transform = "scaleX(0)", OE.classList.remove("Complete"))
        }))), []), (0, DE.c)("progressBarUpdate", (XE => {
          let {
            toFraction: uE,
            toDuration: OE
          } = XE;
          EE.current.push({
            toFraction: uE,
            toDuration: OE
          }), mE.current === tl.readyForNext && mU(pE.current)
        })), !lE) return null;
      return (0, CE.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, CE.jsx)("div", {
          className: "ProgressBarForeground",
          ref: uE,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var uU = XE(4384);
    const OU = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function pU() {
      const EE = document.documentElement;
      return dX.M.map(Mm.E).filter((mE => EE.classList.contains(mE)))
    }

    function lU(EE) {
      const mE = document.documentElement;
      return mE.classList.remove(...EE), () => {
        mE.classList.add(...EE)
      }
    }

    function UU(EE) {
      const {
        isTouchScreen: mE
      } = (0, oE.m)(["isTouchScreen"]);
      (0, OE.useLayoutEffect)((() => {
        if (!mE) return;
        const XE = EE.current,
          uE = document.querySelector(`.${Cl.x}`),
          OE = EE => {
            const mE = () => {
              const mE = EE.querySelector(uU.i),
                uE = pU();
              mE && (0, uU.C)(mE, uE.length > 0, (() => lU(uE)));
              const OE = `${Math.floor(function(EE,mE,XE){const uE=document.documentElement,OE=uE.classList.contains((0,Mm.I)("menu")),pE=uE.style.getPropertyValue((0,Mm.O)("menu"));if(!OE&&""===pE)return EE.getBoundingClientRect().left;const lE=mE?(0,uU.j)(mE):()=>{},UE=lU(XE);uE.classList.remove((0,Mm.I)("menu")),uE.style.removeProperty((0,Mm.O)("menu"));const DE=EE.getBoundingClientRect().left;return UE(),lE(),OE&&uE.classList.add((0,Mm.I)("menu")),""!==pE&&uE.style.setProperty((0,Mm.O)("menu"),pE),DE}(EE,mE,uE)-XE.getBoundingClientRect().left-4)}px`;
              XE.style.getPropertyValue("--InGameHeaderMaxWidth") !== OE && XE.style.setProperty("--InGameHeaderMaxWidth", OE)
            };
            mE();
            const OE = new ResizeObserver(mE);
            OE.observe(EE), OE.observe(uE), window.addEventListener("resize", mE);
            const pE = () => OU.map((EE => document.documentElement.style.getPropertyValue(EE))).join();
            let lE = pE();
            const UE = new MutationObserver((() => {
              const EE = pE();
              EE !== lE && (lE = EE, mE())
            }));
            UE.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const DE = (0, cE.q)(Mm.d, mE),
              qE = new MutationObserver((() => {
                (function(EE) {
                  if (pU().length > 0) return !0;
                  const mE = EE.querySelector(uU.i);
                  return null !== mE && (0, uU.r)(mE)
                })(EE) && mE()
              }));
            return qE.observe(EE, {
              childList: !0,
              subtree: !0
            }), () => {
              OE.disconnect(), UE.disconnect(), qE.disconnect(), DE(), window.removeEventListener("resize", mE);
              const XE = EE.querySelector(uU.i);
              XE && (0, uU.j)(XE)
            }
          },
          pE = () => uE.querySelector(".TopRightIconsContainer"),
          lE = pE();
        let UE;
        if (lE) UE = OE(lE);
        else {
          const EE = new MutationObserver((() => {
            const mE = pE();
            mE && (EE.disconnect(), UE = OE(mE))
          }));
          EE.observe(uE, {
            childList: !0,
            subtree: !0
          }), UE = () => {
            EE.disconnect()
          }
        }
        return () => {
          UE(), XE.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [mE, EE])
    }
    var DU = XE(3335),
      qU = XE(6631),
      CU = XE(2032),
      IU = XE(2210),
      cU = XE(2219),
      LU = XE(1448),
      MU = XE(3194),
      eU = XE(1859);
    const AU = 2e4,
      PU = 6e5,
      oU = new Set;

    function JU() {
      const {
        gameEntrySource: EE,
        loadingOverlayVisible: mE
      } = (0, oE.m)(["gameEntrySource", "loadingOverlayVisible"]), XE = (0, VE.j)("connectedGame", (EE => (0, MU.h)(EE) ? EE.lobbyName : null)), uE = (0, VE.k)("localPlayerAlive"), pE = (0, VE.j)("players", (EE => null !== EE.localId && void 0 !== EE.byId[EE.localId])), [lE, UE] = (0, OE.useState)(null);
      return !mE && uE && pE && null !== XE && lE !== XE && UE(XE), (0, OE.useEffect)((() => {
        if (!(0, MU.l)(EE) || null === lE || lE !== XE || oU.has(lE)) return;
        const mE = setTimeout((() => {
          oU.add(lE), async function(EE) {
            const mE = await LU.userContextManager.getCurrentUserContext();
            let XE;
            try {
              XE = (await CU.b.getWorldOwnerFriendOffer(mE)).owner
            } catch (OE) {
              return void console.warn("Couldn't ask who owns this world", OE)
            }
            if (!XE || (0, MU.q)(XE.name, Date.now())) return;
            const uE = XE;
            ! function(EE, mE) {
              const XE = Date.now() + PU;
              let uE = Date.now(),
                OE = 0;
              const pE = () => {
                const lE = Date.now(),
                  UE = LE.gameBridge.latest("connectedGame");
                UE.lobbyName !== EE || lE > XE || (null === UE.websocketUrl ? uE = 1 / 0 : uE === 1 / 0 && !oE.e.get("loadingOverlayVisible") && LE.gameBridge.latest("localPlayerAlive") && (uE = lE + AU), OE = lE < uE || !LE.gameBridge.latest("localPlayerAlive") || oE.e.get("isUiHidden") || oE.e.get("isUiHiddenByCamera") || (0, zE.isTypingInInput)() || oE.e.get("loadingOverlayVisible") || (0, pX.v)() || (0, DU.e)() || (0, eU.l)() ? 0 : OE + 1, OE >= 2 ? mE() : setTimeout(pE, 500))
              };
              pE()
            }(EE, (() => {
              (0, MU.d)(IU.e.getSocialState().friends, uE.name) || ((0, MU.o)(uE.name, Date.now()), cU.g.showWorldOwnerOffer(uE), (0, su.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(lE).catch((EE => {
            console.error("Failed to offer the world's owner as a friend", EE)
          }))
        }), AU);
        return () => {
          clearTimeout(mE)
        }
      }), [EE, lE, XE]), null
    }
    XE(4006);
    var TU = XE(831),
      yU = XE(2900),
      bU = XE(42e3),
      HU = XE(4553),
      hU = XE(3308),
      jU = XE(3999),
      zU = XE(6697);
    const QU = "dailyDropInGameAnnounced";

    function SU(EE) {
      const mE = TU.b.save_prompt_where_v1;
      return EE.signIn && ("hud_chip" === mE || "exit_sheet" === mE) && (0, yU.d)("signIn")
    }

    function iU() {
      const {
        userContext: EE
      } = (0, wO.d)(), mE = (0, OE.useRef)(EE);
      mE.current = EE;
      const {
        health: XE,
        shield: uE
      } = (0, VE.k)("health");
      sU(XE), sU(uE), (0, bU.e)((() => {
        (0, hU.H)(Date.now())
      })), (0, OE.useEffect)((() => {
        let EE = 0;
        const XE = setInterval((() => {
          const XE = Date.now();
          "inGame" === oE.e.get("gameState") && LE.gameBridge.latest("localPlayerAlive") && !oE.e.get("loadingOverlayVisible") && !document.hidden && (0, hU.d)(1e3);
          const uE = (0, hU.u)();
          uE >= 18e4 && (0, hU.i)() && async function(EE) {
              var mE;
              return {
                signIn: !EE.isLoggedIn() && (0, jU.c)().length > 0 && await (0, yU.h)(),
                appDownload: null !== (0, yU.k)(),
                dailyDrop: "ready" === (null === (mE = (0, HU.j)(EE.dailyDrop, Date.now())) || void 0 === mE ? void 0 : mE.kind)
              }
            }(mE.current).then((EE => {
              (0, hU.P)(EE),
              function(EE) {
                SU(EE) || EE.dailyDrop && (0, hU.o)("daily_drop_ingame_v1")
              }(EE)
            }), (EE => {
              console.error("Couldn't read who the in-game prompts may ask", EE)
            })), EE = (0, hU.C)(XE) ? 0 : EE + 1,
            function(EE, mE, XE, uE) {
              var OE;
              const pE = (0, hU.r)();
              if (null === pE || (0, hU.y)()) return;
              const lE = !EE.isLoggedIn(),
                UE = TU.b.save_prompt_where_v1;
              if (pE.signIn && lE && "hud_chip" === UE && mE >= 3e5 && !(0, hU.g)() && (0, hU.h)("signIn", "hud")) return void(0, hU.R)(!0);
              if (lE && SU(pE)) return;
              if (!XE) return;
              const DE = EE.dailyDrop;
              if (null !== DE && pE.dailyDrop && "toast" === TU.b.daily_drop_ingame_v1 && mE >= 18e4 && "ready" === (null === (OE = (0, HU.j)(DE, uE)) || void 0 === OE ? void 0 : OE.kind) && TE.f.getItem(QU) !== DE.collected.length && (0, hU.l)()) return TE.f.setItem(QU, DE.collected.length), (0, HU.t)("daily_drop.shown", "toast"), void cU.g.showInGamePrompt("dailyDrop");
              if (mE < 6e5) return;
              const qE = pE.signIn && lE && (0, yU.d)("signIn");
              qE && (0, hU.o)("save_prompt_where_v1"), qE && "in_game" === UE && (0, hU.h)("signIn", "in_game") ? cU.g.showInGamePrompt("signIn") : pE.appDownload && !qE && ((0, hU.o)("app_prompt_ingame_v1"), "in_game" === TU.b.app_prompt_ingame_v1 && (0, hU.h)("appDownload", "in_game") && cU.g.showInGamePrompt("appDownload"))
            }(mE.current, uE, EE >= 2, XE)
        }), 1e3);
        return () => {
          clearInterval(XE)
        }
      }), []), (0, OE.useEffect)((() => (0, zU.f)()), []);
      const [pE, lE] = (0, OE.useState)(hU.G);
      return (0, OE.useEffect)((() => (lE((0, hU.G)()), (0, hU.L)((() => {
        lE((0, hU.G)())
      })))), []), !pE || EE.isLoggedIn() ? null : (0, CE.jsx)(RU, {})
    }

    function sU(EE) {
      const mE = (0, OE.useRef)(null),
        XE = !(0, Xl.d)();
      (0, OE.useEffect)((() => (0, Xl.i)((() => {
        mE.current = null
      }))), []), (0, OE.useEffect)((() => {
        var uE;
        XE && null !== EE && !0 === (null === (uE = mE.current) || void 0 === uE ? void 0 : uE.own) && EE < mE.current.value && (0, hU.H)(Date.now()), mE.current = null === EE ? null : {
          value: EE,
          own: XE
        }
      }), [EE, XE])
    }

    function RU() {
      const {
        t: EE
      } = (0, yE.F)(), {
        menuStack: mE,
        isTouchScreen: XE
      } = (0, oE.m)(["menuStack", "isTouchScreen"]), uE = mE.length > 0;
      if (uE && XE) return null;
      const OE = (0, CE.jsxs)("div", {
        className: uE ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, CE.jsxs)(hO.o, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, hU.m)() && (0, hU.M)("prompt.accept", "hud", "signIn"), (0, jU.h)("hud")
          },
          children: [(0, CE.jsx)(fE.d, {
            name: "shield"
          }), EE("savePrompt:chip")]
        }), (0, CE.jsx)(hO.V, {
          className: "SaveProgressChipClose",
          ariaLabel: EE("savePrompt:close"),
          onClick: () => {
            (0, hU.M)("prompt.dismiss", "hud", "signIn"), (0, hU.R)(!1)
          },
          children: (0, CE.jsx)(fE.d, {
            name: "xmark"
          })
        })]
      });
      return uE ? (0, QX.createPortal)(OE, document.body) : OE
    }
    var BU = XE(2763);
    const fU = (0, OE.memo)((function(EE) {
        let {
          durationMs: mE,
          endsAtMs: XE
        } = EE;
        const [, uE] = (0, OE.useReducer)((EE => EE + 1), 0), pE = null === XE ? mE : Math.max(XE - Date.now(), 0);
        return (0, OE.useEffect)((() => {
          if (null === XE || pE <= 0) return;
          const EE = setTimeout(uE, pE - 1e3 * (Math.ceil(pE / 1e3) - 1));
          return () => {
            clearTimeout(EE)
          }
        })), (0, CE.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, GE.R)(pE)
        })
      })),
      KU = (0, OE.memo)((function() {
        const EE = (0, VE.k)("localEffects");
        return (0, CE.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(EE).map((EE => {
            let [mE, {
              icon: XE,
              displayName: uE,
              durationMs: OE,
              endsAtMs: pE,
              level: UE
            }] = EE;
            return (0, CE.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, CE.jsx)(BU.e, {
                icon: XE,
                className: "EffectInfoIcon"
              }), (0, CE.jsxs)("div", {
                className: lE()("EffectInfoRightSide", {
                  Untimed: null === OE
                }),
                children: [(0, CE.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, CE.jsx)(qE.c, {
                    text: null !== uE && void 0 !== uE ? uE : mE,
                    className: "EffectInfoName SmallTextBold"
                  }), UE > 1 && (0, CE.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, GE.v)(UE)
                  })]
                }), null !== OE && (0, CE.jsx)(fU, {
                  durationMs: OE,
                  endsAtMs: pE
                })]
              })]
            }, mE)
          })), (0, CE.jsx)(eO.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var gU = XE(2860),
      WU = XE(7013);

    function xU(EE) {
      let {
        className: mE,
        style: XE,
        vw: uE,
        maxPx: OE,
        children: pE
      } = EE;
      console.assert("number" === typeof uE && "number" === typeof OE, "vw and maxPx passed to Text must be numbers");
      const lE = window.innerWidth * (uE / 100) > OE ? `${OE}px` : `${uE}vw`;
      return (0, CE.jsx)("div", {
        className: mE,
        style: {
          ...XE,
          fontSize: lE
        },
        children: pE
      })
    }
    var NU = XE(42003);

    function FU(EE) {
      let {
        tasks: mE,
        lastDisplayedTasks: XE
      } = EE;
      return (0, CE.jsx)(CE.Fragment, {
        children: Object.keys(mE).map((EE => (0, CE.jsx)(wU, {
          task: mE[EE],
          lastDisplayedAs: XE[EE]
        }, mE[EE].text)))
      })
    }

    function wU(EE) {
      let {
        task: mE,
        lastDisplayedAs: XE
      } = EE;
      const [uE, pE] = (0, OE.useState)(null !== XE && void 0 !== XE && XE.progress ? XE.progress / mE.goal : 0), [lE, UE] = (0, OE.useState)(!1), [DE, qE] = (0, OE.useState)(mE.claimed || !1);
      return (0, OE.useEffect)((() => {
        pE(mE.progress / mE.goal)
      }), [mE.progress, mE.goal]), DE ? null : (0, CE.jsxs)("div", {
        className: "Task",
        children: [(0, CE.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, CE.jsx)(xU, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: mE.text
          })
        }), mE.progress < mE.goal ? (0, CE.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== uE ? (0, CE.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * uE + "%"
            }
          }) : null, (0, CE.jsx)("div", {
            className: "TaskProgressText",
            children: `${mE.progress}/${mE.goal}`
          })]
        }) : (0, CE.jsx)(hO.o, {
          className: "ClaimRewardButton",
          onClick: () => {
            UE(!0)
          },
          children: (0, CE.jsx)(xU, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), lE ? (0, CE.jsx)(GU, {
          task: mE,
          close: () => {
            mE.claimed = !0, qE(!0), UE(!1)
          }
        }) : null]
      })
    }

    function GU(EE) {
      let {
        task: mE,
        close: XE
      } = EE;
      const [uE, pE] = (0, OE.useState)({}), [lE, UE] = (0, OE.useState)("closed");
      (0, OE.useEffect)((() => {
        let EE;
        return "animStart" === lE && (EE = setTimeout((() => {
          UE("animEnd")
        }), 700)), () => {
          clearTimeout(EE)
        }
      }), [lE]), (0, NU.e)((() => {
        LE.gameBridge.send("completeTask", mE.text)
      }));
      const DE = (0, JE.l)("currencyAmounts");
      return (0, CE.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === lE)
            if (0 === mE.rewards.length) XE(), LE.gameBridge.send("completeTask", mE.text);
            else {
              const EE = {
                ...SO.d.get("currencyAmounts")
              };
              for (const mE in uE) EE[mE] = {
                ...EE[mE],
                amount: EE[mE].amount + uE[mE]
              };
              SO.d.apply({
                currencyAmounts: EE
              }), UE("closed")
            }
          else "closed" === lE && (pE(mE.rewards.pop()), UE("animStart"))
        },
        children: [(0, CE.jsx)("img", {
          className: "Chest",
          alt: "closed" !== lE ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==lE?"open":"closed"}.png`
        }), (0, CE.jsx)("div", {
          className: "Rewards",
          children: "closed" !== lE ? Object.keys(uE).map((EE => {
            const mE = null === DE || void 0 === DE ? void 0 : DE[EE];
            return !mE || mE.hidden ? null : (0, CE.jsxs)("div", {
              className: "Reward",
              children: [(0, CE.jsx)(fE.d, {
                name: mE.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: mE.iconColour
                }
              }), (0, CE.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === lE ? 0 : uE[EE]
              })]
            }, EE)
          })) : null
        }), "animStart" === lE ? (0, CE.jsx)(vU, {}) : null, (0, CE.jsx)("div", {
          className: "ChestsLeft",
          children: mE.rewards.length
        })]
      })
    }

    function vU() {
      const [EE, mE] = (0, OE.useState)(0);
      (0, OE.useEffect)((() => {
        mE(1)
      }), []);
      return (0, CE.jsx)(CE.Fragment, {
        children: Array.from({
          length: 40
        }).map(((mE, XE) => (0, CE.jsx)(fE.d, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * EE * Math.cos(XE / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * EE * Math.sin(XE / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === EE ? 1 : 0
          }
        }, XE)))
      })
    }

    function nU() {
      setTimeout((() => {
        const EE = new Image,
          mE = new Image;
        EE.src = "/textures/miscImages/Treasure Chest open.png", mE.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    oE.e.get("requiredLibrariesLoaded") ? nU() : cE.n.subscribe("requiredLibrariesLoaded", nU);
    var VU = XE(5262),
      YU = XE(2001);

    function kU(EE) {
      var mE, XE;
      let {
        byId: uE,
        localId: OE
      } = EE;
      return null === OE ? null : null !== (mE = null === (XE = uE[OE]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : null
    }

    function rU(EE) {
      let {
        lbStats: mE,
        storedState: XE = {}
      } = EE;
      const {
        userContext: uE
      } = (0, wO.d)(), pE = (0, VE.j)("players", kU), [lE, UE] = (0, OE.useState)(XE.selectedCat || (null === mE || void 0 === mE ? void 0 : mE[0]) || null), [IE, cE] = (0, OE.useState)(XE.selectedTimeframe || "Today"), [ME, eE] = (0, OE.useState)(null);
      (0, OE.useEffect)((() => {
        null === lE && null !== mE && mE.length > 0 && UE(mE[0])
      }), [mE, lE]);
      const [AE, PE] = (0, OE.useState)(XE.seeingTop || !1), [oE, JE] = (0, OE.useState)(!1), TE = (0, OE.useRef)(null), yE = (0, OE.useCallback)((() => {
        null !== lE && null !== IE && (TE.current = {
          category: lE.value,
          timeframe: IE,
          seeTop: AE
        }, LE.gameBridge.send("requestLeaderboard", {
          category: lE.value,
          timeframe: IE,
          seeTop: AE
        }), HE(!0), QE && SE(null))
      }), [lE, IE, XE, AE]);
      (0, OE.useEffect)((() => {
        yE(), XE.selectedCat = lE, XE.selectedTimeframe = IE, XE.seeingTop = AE
      }), [lE, IE, XE, AE, yE]), (0, OE.useEffect)((() => {
        if ((null === ME || void 0 === ME ? void 0 : ME.length) > 0)
          if (AE) AE && JE(null === hE(ME));
          else {
            for (const EE of ME)
              if (1 === EE.place) return void JE(!1);
            JE(!0)
          }
      }), [ME, AE]), (0, DE.c)("leaderboardResponse", (EE => {
        let {
          category: mE,
          timeframe: XE,
          seeTop: uE,
          data: OE
        } = EE;
        const pE = TE.current;
        mE === (null === pE || void 0 === pE ? void 0 : pE.category) && XE === pE.timeframe && uE === pE.seeTop && (eE(OE), HE(!1))
      }));
      const [bE, HE] = (0, OE.useState)(!0);

      function hE(EE) {
        const mE = kU(LE.gameBridge.latest("players"));
        for (let XE = 0; XE < EE.length; XE++)
          if (EE[XE].name === mE) return EE[XE].place;
        return null
      }
      const [jE, zE] = (0, OE.useState)(!1), [QE, SE] = (0, OE.useState)(null);
      (0, OE.useEffect)((() => {
        if (ME && !jE) {
          const EE = hE(ME);
          null !== EE && EE < (XE.lastSeenPlayerPlace || 0) && SE(XE.lastSeenPlayerPlace - EE), zE(!0)
        }
      }), [ME, XE, jE]), (0, OE.useEffect)((() => () => {
        (null === ME || void 0 === ME ? void 0 : ME.length) > 0 && (XE.lastSeenPlayerPlace = hE(ME))
      }), [ME, XE]);
      const iE = (0, OE.useRef)(null),
        [sE, RE] = (0, OE.useState)(void 0);
      return (0, OE.useEffect)((() => {
        var EE, mE;
        sE !== (null === (EE = iE.current) || void 0 === EE ? void 0 : EE.offsetHeight) && RE(null === (mE = iE.current) || void 0 === mE ? void 0 : mE.offsetHeight)
      })), uE.isLoggedIn() ? (0, CE.jsxs)(CE.Fragment, {
        children: [(0, CE.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, CE.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, CE.jsx)(VU.e, {
              options: mE.map((EE => ({
                label: EE.label,
                value: EE.value
              }))),
              value: lE,
              onChange: EE => {
                UE(EE)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, CE.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, CE.jsx)(VU.e, {
              options: GE.rc.map((EE => ({
                value: EE,
                label: EE,
                className: "LBDropdownMenuItem"
              }))),
              value: IE,
              onChange: EE => {
                cE(EE.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), oE ? (0, CE.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              PE(!AE)
            },
            children: AE ? "See Yourself" : "See Top"
          }) : null]
        }), (0, CE.jsx)("div", {
          className: "LBTableWrapper",
          children: bE ? (0, CE.jsx)("div", {
            className: "LoaderContainer",
            children: (0, CE.jsx)(YU.b, {})
          }) : null === QE ? (0, CE.jsx)(CE.Fragment, {
            children: (0, CE.jsxs)("table", {
              className: "LBTable",
              children: [(0, CE.jsx)("thead", {
                className: "LBTableTHead",
                ref: iE,
                children: (0, CE.jsxs)("tr", {
                  children: [(0, CE.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, CE.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, CE.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: lE.label.toUpperCase()
                  })]
                })
              }), (0, CE.jsx)("tbody", {
                children: ME.map((EE => (0, CE.jsxs)("tr", {
                  className: "LBTableTR " + (EE.name === pE ? "LBTableTRYou" : ""),
                  children: [(0, CE.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${EE.place}`
                  }), (0, CE.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, CE.jsx)(qE.c, {
                      text: [{
                        entityName: EE.name
                      }]
                    })
                  }), (0, CE.jsx)("td", {
                    className: "LBTableTD",
                    children: EE.stat
                  })]
                }, EE.place)))
              })]
            })
          }) : (0, CE.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              SE(null)
            },
            children: (0, CE.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, CE.jsx)("div", {
                className: "TriangleUp"
              }), (0, CE.jsx)("div", {
                className: "LBIncreaseText",
                children: `${QE} Place${QE>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, CE.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, CE.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, CE.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var ZU = XE(4418);
    const dU = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        onClose: XE
      } = EE;
      (0, jE.b)();
      const uE = (0, JE.l)("_tasks"),
        pE = (0, JE.l)("_availableLeaderboards"),
        [lE, UE] = (0, OE.useState)({});
      uE && Object.keys(uE).length > 0 && 0 === Object.keys(lE).length && UE(uE);
      const [DE] = (0, OE.useState)({
        tasks: {},
        leaderboard: {}
      }), qE = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!uE && Object.keys(uE).length > 0,
          content: (0, CE.jsx)(FU, {
            tasks: uE,
            lastDisplayedTasks: lE
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === pE || void 0 === pE ? void 0 : pE.length) > 0,
          content: (0, CE.jsx)(rU, {
            lbStats: pE,
            storedState: DE.leaderboard
          })
        }
      };

      function IE() {
        for (const EE in qE)
          if (qE[EE].getIsDefined()) return EE;
        return null
      }
      const [cE, LE] = (0, OE.useState)(IE());

      function ME() {
        UE({
          ...uE
        }), XE()
      }(0, OE.useEffect)((() => {
        cE || LE(IE())
      }), [IE()]), (0, WU.e)(!0, cE && mE), (0, OE.useEffect)((() => {
        mE && !cE && (console.log("CLOSE"), ME())
      }), [mE, cE]);
      const [eE, AE] = (0, OE.useState)(!1);
      return (0, OE.useEffect)((() => {
        mE && cE && !eE && AE(!0)
      }), [mE, eE, cE]), (0, OE.useEffect)((() => {
        !eE && uE && "tasks" !== cE && LE("tasks")
      }), [eE, uE, cE]), (0, CE.jsx)(CE.Fragment, {
        children: cE ? (0, CE.jsx)(zO.e, {
          className: "RetentionFeaturesWrapper",
          show: mE,
          children: (0, CE.jsxs)(TO.b, {
            close: ME,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, CE.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, CE.jsx)(tU, {}), (0, CE.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, CE.jsx)(aU, {
                  setCategory: LE,
                  menuCategories: qE,
                  selectedCat: cE
                }), (0, CE.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: qE[cE].content
                })]
              })]
            }), (0, CE.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: uX.featureFlags.useDiscord && (0, CE.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, CE.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, CE.jsx)(ED, {
                    tasks: uE
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function aU(EE) {
      let {
        selectedCat: mE,
        setCategory: XE,
        menuCategories: uE
      } = EE;
      return (0, CE.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(uE).map((EE => uE[EE].getIsDefined() ? (0, CE.jsx)(bO.e, {
          level: 2,
          className: "MenuHeaderCategory " + (EE === mE ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            XE(EE)
          },
          children: uE[EE].Title
        }, EE) : null))
      })
    }

    function tU() {
      const EE = (0, JE.l)("currencyAmounts");
      return (0, CE.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== EE && void 0 !== EE ? EE : {}).map((mE => {
          const XE = EE[mE];
          return XE.hidden ? null : (0, CE.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, CE.jsx)(fE.d, {
              name: XE.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: XE.iconColour
              }
            }), (0, CE.jsx)("div", {
              className: "UiCurrencyAmount",
              children: XE.amount
            })]
          }, mE)
        }))
      })
    }

    function ED(EE) {
      let {
        tasks: mE
      } = EE;
      return (0, CE.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          TE.f.setItem("DiscordPressed", !0), LE.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, ZU.b)("discord_visit"), "joinDiscord" in mE && cE.n.DI("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, CE.jsx)(fE.d, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, CE.jsx)(gU.b, {})]
      })
    }
    var mD = XE(38673),
      XD = XE(7094),
      uD = XE(739),
      OD = XE(1565),
      pD = XE(1865),
      lD = XE(5504),
      UD = XE(3034),
      DD = XE(3137),
      qD = XE(2691),
      CD = XE(1593),
      ID = XE(42010),
      cD = XE(42012),
      LD = XE(42019);

    function MD() {
      return (0, CE.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((EE, mE) => (0, CE.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, CE.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, CE.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, CE.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, CE.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, CE.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, mE)))
      })
    }
    var eD = XE(42027),
      AD = XE(42031),
      PD = XE(5400);

    function oD(EE) {
      let {
        playersHere: mE,
        exclude: XE,
        pW: uE
      } = EE;
      const {
        t: pE
      } = (0, yE.F)(), lE = (0, PD.h)(PD.g), [UE, DE] = (0, OE.useState)([]), qE = [], IE = (EE, mE) => {
        const uE = [...XE, ...qE.map((EE => EE.player.name))];
        qE.length < 3 && !(0, cD.k)(uE, EE.name) && qE.push({
          player: EE,
          status: mE
        })
      };
      for (const OE of mE) IE((0, AD.g)(OE.name, OE.cosmetics, OE.ranks), pE("worldSocial:inThisWorld"));
      if ("loaded" === lE.state.status)
        for (const OE of lE.state.recentPlayers) OE.preview.name && !OE.preview.isError && IE({
          ...OE.preview,
          location: {
            status: "offline"
          }
        }, pE("worldSocial:playedWithYou"));
      const cE = EE => {
        DE((mE => [...mE, EE])), uE(EE).finally((() => {
          DE((mE => mE.filter((mE => mE !== EE))))
        }))
      };
      return (0, CE.jsx)(CE.Fragment, {
        children: qE.map(((EE, mE) => {
          let {
            player: XE,
            status: uE
          } = EE;
          return (0, CE.jsx)(AD.d, {
            zIndex: qE.length - mE,
            player: XE,
            status: uE,
            onSendFriendRequest: () => {
              cE(XE.name)
            },
            actions: (0, CE.jsx)(pD.g, {
              tooltipInner: (0, CE.jsx)(CE.Fragment, {
                children: pE("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, CE.jsx)(hO.f, {
                className: "FriendRequestButton",
                disabled: UE.includes(XE.name),
                ariaLabel: `${pE("recentPlayers:addFriend")} ${XE.name}`,
                onClick: () => {
                  cE(XE.name)
                },
                children: (0, CE.jsx)(fE.d, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${XE.name}`)
        }))
      })
    }
    var JD = XE(42044),
      TD = XE(3047),
      yD = XE(441),
      bD = XE(7086);
    const HD = ["auto", "auto_existing"];

    function hD(EE) {
      return HD.includes(EE)
    }

    function jD(EE, mE) {
      const XE = (0, yD.$)(EE);
      return null !== mE && (0, yD.$)(mE) === XE || (0, bD.e)().some((EE => (0, yD.$)(EE.name) === XE))
    }
    const zD = new Set;

    function QD(EE) {
      return `worldSocialSeen:${EE}`
    }

    function SD(EE) {
      return !EE || zD.has(EE) || !0 === TE.f.getItem(QD(EE))
    }

    function iD(EE) {
      EE && !zD.has(EE) && (zD.add(EE), TE.f.setItem(QD(EE), !0))
    }
    var sD = XE(4267),
      RD = XE(4269);

    function BD(EE) {
      let {
        show: mE,
        onClose: XE,
        opener: uE
      } = EE;
      const {
        lobbyName: pE,
        shownLobbyName: lE
      } = (0, VE.k)("connectedGame");
      return (0, OE.useEffect)((() => {
        mE && (0, su.reportAnalyticsClick)({
          id: "world_social.open",
          value: uE
        })
      }), [mE]), (0, CE.jsx)(TO.b, {
        show: mE && null !== pE,
        close: XE,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== uE,
        children: mE && null !== pE && (0, CE.jsx)(fD, {
          lobbyName: pE,
          worldCode: null !== lE && void 0 !== lE ? lE : pE,
          onClose: XE
        }, pE)
      })
    }

    function fD(EE) {
      var mE;
      let {
        lobbyName: XE,
        worldCode: uE,
        onClose: pE
      } = EE;
      const {
        t: lE
      } = (0, yE.F)(), UE = (0, OE.useRef)(null), {
        settings: DE,
        unconfirmed: qE,
        loading: IE,
        change: cE,
        retry: LE
      } = (0, ID.h)(XE), ME = (0, IU.n)(), eE = (0, VE.k)("players"), AE = (0, VE.k)("hiddenPlayerNames"), [PE, oE] = (0, OE.useState)([]), [JE, TE] = (0, OE.useState)([]), [bE, HE] = (0, OE.useState)(!1), hE = (0, sD.e)(), jE = (0, OE.useMemo)((() => {
        var EE, mE;
        const XE = null === eE.localId ? null : null !== (EE = null === (mE = eE.byId[eE.localId]) || void 0 === mE ? void 0 : mE.name) && void 0 !== EE ? EE : null;
        return eE.ids.flatMap((EE => {
          const mE = eE.byId[EE];
          return null !== mE && void 0 !== mE && mE.name && mE.name !== XE ? [{
            name: mE.name,
            cosmetics: mE.cosmetics,
            ranks: mE.ranks
          }] : []
        }))
      }), [eE]), zE = (0, OE.useMemo)((() => (0, cD.i)(ME.friends, XE, jE.map((EE => EE.name)))), [ME.friends, XE, jE]), QE = uX.featureFlags.canSeeRealPlayerNames ? jE.filter((EE => null === (0, CD.e)(EE.name, AE))) : [], SE = null !== DE && void 0 !== DE && DE.canManage ? DE : null, iE = null !== SE, sE = null !== (mE = null === DE || void 0 === DE ? void 0 : DE.visibility) && void 0 !== mE ? mE : null, RE = "whitelist" === (null === SE || void 0 === SE ? void 0 : SE.visibility), BE = "private" === sE || "whitelist" === sE && !iE, {
        userContext: KE
      } = (0, wO.d)();
      (0, OE.useEffect)((() => {
        iE && jD(XE, KE.getPersonalWorldLobbyName()) && iD(KE.whamm)
      }), [iE, XE, KE]);
      const gE = BE ? lE("whitelist" === sE ? "socialBar:inviteWorldManagersOnly" : iE ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        WE = null === gE;
      (0, OE.useEffect)((() => BE ? void 0 : cU.g.quietFriendAdded()), [BE]), (0, OE.useEffect)((() => cU.g.quietFriendRequests()), []);
      const xE = (0, OE.useRef)(!1);
      (0, OE.useEffect)((() => {
        const EE = UE.current,
          mE = !xE.current;
        xE.current = !0;
        const XE = null === document.activeElement || document.activeElement === document.body;
        null !== EE && void 0 !== EE && EE.contains(document.activeElement) || !mE && !XE || (0, HX.h)() || null === EE || void 0 === EE || EE.focus({
          preventScroll: !0
        })
      }), [WE]), (0, OE.useEffect)((() => {
        const EE = EE => {
          "Escape" !== EE.key || null !== document.activeElement && document.activeElement !== document.body || pE()
        };
        return document.addEventListener("keydown", EE), () => {
          document.removeEventListener("keydown", EE)
        }
      }), [pE]);
      const NE = ME.loading && 0 === ME.friends.length,
        FE = ME.friends.flatMap((EE => EE.name ? [EE.name] : [])),
        wE = PE.filter((EE => !(0, cD.k)(FE, EE))),
        GE = zE.length + 3,
        vE = wE.length + GE,
        nE = bE ? ME.requests : ME.requests.slice(0, 1),
        YE = async function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const XE of (0, cD.n)(EE, XD.x)) {
            if (!await cE({
                whitelistAdd: XE
              }, (EE => (0, cD.s)(EE, XE, !0)), {
                quiet: mE
              })) return !1
          }
          return !0
        }, kE = EE => {
          if (RE && SE) return {
            on: (0, cD.k)(SE.whitelist, EE),
            onChange: mE => {
              (0, su.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: mE ? "on" : "off"
              }), cE(mE ? {
                whitelistAdd: [EE]
              } : {
                whitelistRemove: EE
              }, (XE => (0, cD.s)(XE, [EE], mE)))
            }
          }
        }, rE = async (EE, mE) => {
          (0, su.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: mE
          });
          const XE = await (0, DD.j)(EE, "world_social");
          return (0, DD.e)(XE, EE, {
            announceSent: !1
          }), "failed" !== XE.kind && ("sent" === XE.kind && oE((mE => (0, cD.k)(mE, EE) ? mE : [...mE, EE])), RE && await YE([EE]), !0)
        };
      return (0, CE.jsxs)(bO.e, {
        level: 3,
        surface: "panel",
        ref: UE,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: EE => {
          EE.target === EE.currentTarget && " " === EE.key && EE.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, CE.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, CE.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: lE("worldSocial:title")
          }), (0, CE.jsx)(hO.l, {
            className: "WorldSocialClose",
            onClick: pE
          })]
        }), (0, CE.jsx)(LD.d, {
          worldCode: uE,
          message: gE,
          discordInvite: (0, BO.isDiscordClient)(),
          pending: qE
        }), null === DE && !IE && (0, CE.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: LE,
          children: lE("worldSocial:loadFailed")
        }), iE && null !== sE && (0, CE.jsx)(eD.d, {
          visibility: sE,
          onPick: EE => {
            (async EE => {
              if (EE === sE) return;
              (0, su.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: EE
              });
              const mE = [...TD.g.getRecentlyInvited(XE), ...JE],
                uE = "whitelist" === EE && DE ? (0, cD.h)(zE, mE, DE.whitelist) : [];
              await cE({
                setVisibility: EE
              }, (mE => ({
                ...mE,
                visibility: EE
              }))) && await YE(uE)
            })(EE)
          }
        }), ME.requests.length > 0 && (0, CE.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, CE.jsx)(lD.e, {
            label: (0, CE.jsxs)(CE.Fragment, {
              children: [(0, CE.jsx)(fE.d, {
                name: qD.f
              }), " ", lE("socialBar:requests")]
            }),
            meta: (0, CE.jsxs)(CE.Fragment, {
              children: [ME.requests.length, ME.requests.length === OD.r && (0, CE.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: lE("socialBar:limitReached")
              }), !bE && ME.requests.length > 1 && (0, CE.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  HE(!0)
                },
                children: lE("worldSocial:moreRequests", {
                  count: ME.requests.length - 1
                })
              })]
            })
          }), (0, CE.jsx)("div", {
            className: "PlayerRows",
            children: nE.map(((EE, mE) => (0, CE.jsx)(AD.d, {
              zIndex: nE.length - mE,
              player: EE,
              actions: (0, CE.jsxs)(CE.Fragment, {
                children: [(0, CE.jsx)(pD.g, {
                  tooltipInner: (0, CE.jsx)(CE.Fragment, {
                    children: lE("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, CE.jsx)(hO.f, {
                    className: "FriendRequestButton",
                    ariaLabel: `${lE("general:accept")} ${EE.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, DD.i)(EE.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, CE.jsx)(fE.d, {
                      name: "check"
                    })
                  })
                }), (0, CE.jsx)(pD.g, {
                  tooltipInner: (0, CE.jsx)(CE.Fragment, {
                    children: lE("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, CE.jsx)(hO.j, {
                    className: "FriendRequestButton",
                    ariaLabel: `${lE("general:decline")} ${EE.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, DD.i)(EE.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, CE.jsx)(fE.d, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${EE.name}`)))
          })]
        }), (0, CE.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, CE.jsx)(lD.e, {
            label: (0, CE.jsxs)(CE.Fragment, {
              children: [(0, CE.jsx)(fE.d, {
                name: qD.b
              }), " ", lE("socialBar:friends")]
            }),
            meta: ME.loaded && !BE ? ME.friends.length : void 0
          }), (0, CE.jsx)(JD.b, {
            label: lE("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: lE("worldSocial:addFriendPlaceholder"),
            onSubmit: async EE => await rE(EE, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), NE && (0, CE.jsx)(MD, {}), !NE && (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsxs)("div", {
              className: "PlayerRows",
              children: [wE.map(((EE, mE) => (0, CE.jsx)(AD.d, {
                zIndex: vE - mE,
                player: (0, AD.g)(EE, null),
                status: lE("worldSocial:requestSent"),
                KI: kE(EE)
              }, `request:${EE}`))), !BE && zE.map(((EE, mE) => (0, CE.jsx)(AD.c, {
                zIndex: GE - mE,
                row: EE,
                KI: kE(EE.friend.name),
                canInvite: (0, cD.d)(DE) && "here" !== EE.place,
                pending: qE,
                invited: JE.includes(EE.friend.name),
                onInvite: () => {
                  (async EE => {
                    (0, su.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const mE = () => {
                      TE((mE => mE.filter((mE => mE !== EE))))
                    };
                    TE((mE => [...mE, EE]));
                    const uE = (0, cD.r)(DE, EE);
                    if ("none" !== uE) {
                      const XE = YE([EE], "quiet" === uE);
                      if ("required" === uE && !await XE) return void mE()
                    }
                    await (0, UD.j)(EE, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (TD.g.record(XE, EE), setTimeout(mE, uD.C)) : mE()
                  })(EE.friend.name)
                }
              }, EE.friend.name))), ME.loaded && 0 === ME.friends.length && (0, CE.jsx)(oD, {
                playersHere: QE,
                exclude: PE,
                pW: EE => rE(EE, "suggestion")
              })]
            }), RE && ME.loaded && 0 === ME.friends.length && 0 === wE.length && (0, CE.jsx)("div", {
              className: "WorldSocialEmpty",
              children: lE("worldSocial:whitelistNoFriends")
            })]
          })]
        }), hE && (0, CE.jsxs)(hO.V, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, RD.e)({
              page: "players",
              source: "invite_popup"
            }), pE()
          },
          children: [(0, CE.jsx)(fE.d, {
            name: "users-gear"
          }), " ", lE("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var KD = XE(4290);

    function gD(EE) {
      let {
        show: mE,
        onClose: XE,
        option: uE
      } = EE;
      const pE = (0, VE.j)("connectedGame", (EE => (0, KD.b)(EE) ? EE.lobbyName : null));
      return function(EE) {
        const {
          gameEntrySource: mE,
          loadingOverlayVisible: XE
        } = (0, oE.m)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: uE
        } = (0, wO.d)(), pE = (0, VE.k)("localPlayerAlive"), lE = (0, VE.j)("players", (EE => null !== EE.localId && void 0 !== EE.byId[EE.localId])), UE = (0, eE.h)(), DE = (0, OE.useRef)(null), qE = (0, OE.useRef)(null), CE = "worldCreation" === mE, IE = uE.whamm, cE = uE.getPersonalWorldLobbyName();
        (0, OE.useEffect)((() => {
          var mE;
          null !== EE && (null === (mE = qE.current) || void 0 === mE ? void 0 : mE.lobbyName) !== EE && null !== FD(EE, CE, IE, cE) && (qE.current = (0, ID.e)(EE))
        }), [CE, EE, IE, cE]), (0, OE.useEffect)((() => {
          if (null !== EE && (!XE && pE && lE)) return UE.whenShown((() => {
            var mE;
            const XE = DE.current === EE ? null : FD(EE, CE, IE, cE);
            if (null === XE) return;
            const uE = (null === (mE = qE.current) || void 0 === mE ? void 0 : mE.lobbyName) === EE ? qE.current : (0, ID.e)(EE);
            qE.current = null, DE.current = EE,
              function(EE, mE, XE, uE) {
                const {
                  lobbyName: OE
                } = EE, pE = () => {
                  ! function(EE, mE) {
                    if (!VD()) return void mE(!0);
                    const XE = performance.now() + vD;
                    let uE = 0;
                    const OE = () => {
                      uE = VD() ? 0 : uE + 1, uE >= 2 ? mE(!0) : !nD(EE) || performance.now() > XE ? mE(!1) : setTimeout(OE, GD)
                    };
                    setTimeout(OE, GD)
                  }(OE, (pE => {
                    var lE;
                    uE();
                    const UE = "auto_existing" === mE && SD(XE);
                    pE && nD(OE) && !xD(OE) && !UE && (wD(EE) ? ND(OE) : (ND(OE), iD(XE), (0, ID.b)(EE), Dm.f.toggleDialog("inviteLink", mE), "inviteLink" !== (null === (lE = Dm.f.topDialog()) || void 0 === lE ? void 0 : lE.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === mE && !wD(EE)) return void pE();
                EE.response.then((EE => {
                  if (!("error" in EE)) return EE.settings.canManage ? void pE() : (ND(OE), void uE());
                  uE()
                }))
              }(uE, XE, IE, (() => {
                DE.current === EE && (DE.current = null)
              }))
          }))
        }), [UE, CE, XE, EE, pE, lE, IE, cE])
      }(pE), (0, OE.useEffect)((() => {
        mE && null !== pE && ND(pE)
      }), [mE, pE]), null !== pE ? (0, CE.jsx)(BD, {
        show: mE,
        onClose: XE,
        opener: hD(uE) ? uE : "icon"
      }) : (0, CE.jsx)(mD.b, {
        show: mE,
        onClose: XE
      })
    }
    const WD = new Set;

    function xD(EE) {
      return WD.has(EE) || !!TE.j.getItem(`worldSocialShown:${EE}`)
    }

    function ND(EE) {
      WD.add(EE), TE.j.setItem(`worldSocialShown:${EE}`, !0)
    }

    function FD(EE, mE, XE, uE) {
      return xD(EE) ? null : function(EE) {
        let {
          justMade: mE,
          playerId: XE,
          lobbyName: uE,
          personalWorld: OE
        } = EE;
        return mE ? "auto" : !SD(XE) && jD(uE, OE) ? "auto_existing" : null
      }({
        justMade: mE,
        playerId: XE,
        lobbyName: EE,
        personalWorld: uE
      })
    }

    function wD(EE) {
      let {
        answer: mE
      } = EE;
      return null !== mE && "settings" in mE && !mE.settings.canManage
    }
    const GD = 500,
      vD = 3e4;

    function nD(EE) {
      return "inGame" === oE.e.get("gameState") && LE.gameBridge.latest("connectedGame").lobbyName === EE
    }

    function VD() {
      return (0, HX.h)() || oE.e.get("loadingOverlayVisible") || (0, pX.v)()
    }
    var YD = XE(41218),
      kD = XE(6188),
      rD = XE(2605),
      ZD = XE(6181);

    function dD(EE, mE, XE) {
      return ZD.c.overridesTexture(EE) ? ZD.c.getTexture(EE, mE).url : XE
    }
    var aD = XE(13945);
    const tD = (EE, mE) => {
        (0, OE.useEffect)((() => {
          setTimeout((() => {
            EE && EE.current && EE.current.focus()
          }), 1)
        }), [mE])
      },
      Eq = (0, OE.memo)((function(EE) {
        let {
          isInputActive: mE,
          onClose: XE,
          onChange: uE,
          textAreaRef: OE,
          fontSize: pE,
          lineHeight: lE,
          currText: UE
        } = EE;
        return (0, CE.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, CE.jsx)("img", {
            src: dD("board_full", kD.f.BLOCK, aD),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, CE.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: UE,
            ref: OE,
            style: {
              fontSize: `${pE}rem`,
              lineHeight: `${lE}rem`
            },
            onKeyDown: EE => {
              "Escape" !== EE.key && (EE.stopPropagation(), "Tab" === EE.key && function(EE) {
                EE.preventDefault();
                const mE = EE.target,
                  {
                    value: XE
                  } = mE;
                let uE = mE.selectionStart,
                  OE = mE.selectionEnd,
                  pE = XE.slice(uE, OE);
                if (!pE.includes("\n") && !EE.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; uE > 0 && "\n" !== XE[uE - 1];) uE--;
                const lE = "\n" === XE[OE - 1];
                lE && OE--;
                pE = XE.slice(uE, OE);
                const UE = pE.split("\n").map((mE => EE.shiftKey ? mE.replace(/^\t/, "") : "\t" + mE)).join("\n");
                if (EE.shiftKey && XE.slice(uE, OE) === UE) return;
                let {
                  selectionStart: DE
                } = mE;
                mE.setSelectionRange(uE, OE), DE > uE && (!EE.shiftKey || "\t" === pE[0]) && (DE += EE.shiftKey ? -1 : 1);
                OE = uE + UE.length + (lE ? 1 : 0), document.execCommand("insertText", !1, UE), mE.setSelectionRange(DE, OE)
              }(EE), (0, rD.s)(EE.code) && XE())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: uE
          })]
        })
      }));

    function mq(EE) {
      return 1.3 * EE
    }
    const Xq = (0, OE.memo)((function(EE) {
        let {
          show: mE,
          onOpen: XE,
          onClose: uE
        } = EE;
        const [pE, lE] = (0, OE.useState)(null), [UE, DE] = (0, OE.useState)(""), [qE, IE] = (0, OE.useState)(0), [cE, ME] = (0, OE.useState)(null), [eE, AE] = (0, OE.useState)({
          text: "",
          textSize: 0
        }), PE = (EE, mE) => cE ? (0, YD.m)(EE, mE, cE.width, cE.height) : (0, YD.f)(EE, mE), oE = EE => {
          DE(PE(UE, EE)), IE(EE), TE.f.setItem("lastBoardTextSize", EE)
        }, JE = () => {
          uE(), cE && UE === eE.text && qE === eE.textSize || LE.gameBridge.send("writeOnBoard", {
            pos: pE,
            text: UE,
            EI: (0, YD.s)(eE.text),
            textSize: qE
          })
        };
        (0, VE.e)("boardEditRequested", (EE => {
          var OE, pE;
          if (!uX.featureFlags.canSeePlayerWrittenText) return;
          if (null === EE) return lE(null), void(mE && uE());
          const {
            pos: UE,
            noticeboardSpan: qE,
            text: CE
          } = EE;
          lE(UE), ME(qE), DE(CE);
          const cE = null !== (OE = null !== (pE = EE.textSize) && void 0 !== pE ? pE : TE.f.getItem("lastBoardTextSize")) && void 0 !== OE ? OE : 0;
          IE(cE), AE({
            text: CE,
            textSize: cE
          }), TE.f.setItem("lastBoardTextSize", cE), XE()
        }));
        const yE = (0, OE.useRef)(null);
        tD(yE, mE), (0, lX.s)(yE, {
          kind: "sign",
          submit: JE
        });
        const bE = function(EE, mE) {
            const XE = YD.b[EE];
            if (!mE) return XE.uiFontSize;
            const {
              numLines: uE,
              charsPerLine: OE
            } = (0, YD.z)(mE.width, mE.height, EE);
            return XE.uiFontSize * Math.min(XE.charsPerLine / OE, XE.numLines / uE)
          }(qE, cE),
          HE = mq(bE);
        return (0, CE.jsxs)(TO.b, {
          className: "WriteOnBoardBg",
          close: JE,
          escDoesExit: !0,
          show: mE,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, CE.jsx)(Eq, {
            isInputActive: () => mE,
            onClose: JE,
            onChange: EE => {
              DE(PE(EE.target.value, qE))
            },
            textAreaRef: yE,
            fontSize: bE,
            lineHeight: HE,
            currText: UE
          }), (0, CE.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, CE.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, CE.jsx)(hO.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                oE(0)
              },
              disabled: 0 === qE,
              children: "Small"
            }), (0, CE.jsx)(hO.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                oE(1)
              },
              disabled: 1 === qE,
              children: "Medium"
            }), (0, CE.jsx)(hO.f, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                oE(2)
              },
              disabled: 2 === qE,
              children: "Large"
            })]
          })]
        })
      })),
      uq = (0, OE.memo)((function(EE) {
        let {
          show: mE,
          onOpen: XE,
          onClose: uE
        } = EE;
        const [pE, lE] = (0, OE.useState)(""), UE = () => {
          uE(), LE.gameBridge.send("writeNameTag", pE)
        };
        (0, DE.c)("EditNameTag", (EE => {
          uX.featureFlags.canSeePlayerWrittenText && null !== EE && (lE(EE), XE())
        }));
        const qE = (0, OE.useRef)(null);
        tD(qE, mE), (0, lX.s)(qE, {
          kind: "nameTag",
          submit: UE
        });
        const IE = YD.K.nameTag.uiFontSize,
          cE = mq(IE);
        return (0, CE.jsxs)(TO.b, {
          className: "WriteOnBoardBg",
          close: UE,
          escDoesExit: !0,
          show: mE,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, CE.jsx)("div", {
            className: "NameTagTrim",
            children: (0, CE.jsx)(Eq, {
              isInputActive: () => mE,
              onClose: UE,
              onChange: EE => {
                const mE = EE.target.value.replaceAll("\n", "");
                lE((0, YD.p)(mE, "nameTag"))
              },
              textAreaRef: qE,
              fontSize: IE,
              lineHeight: cE,
              currText: pE
            })
          }), (0, CE.jsx)(hO.f, {
            onClick: UE,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Oq = XE(787),
      pq = XE(21937);

    function lq(EE, mE, XE, uE, OE) {
      const pE = (0, Oq.U)(EE);
      return pE[mE] = XE, {
        pages: pE,
        title: uE,
        published: OE
      }
    }
    class Uq {
      constructor(EE) {
        this.read = EE, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(EE) {
        this.clearTimer(), this.sentKey = JSON.stringify(EE), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(EE) {
        const mE = this.sentAt + 600 - Date.now();
        mE <= 0 ? this.sendIfChanged(EE) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), mE))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(EE) {
        this.clearTimer();
        const mE = JSON.stringify(EE);
        this.opening || mE === this.sentKey || (this.sentKey = mE, this.sentSinceOpen = !0, this.sentAt = Date.now(), LE.gameBridge.send("writeBook", EE))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const Dq = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        onOpen: XE,
        onClose: uE
      } = EE;
      const [pE, lE] = (0, OE.useState)(""), [UE, qE] = (0, OE.useState)(0), [IE, cE] = (0, OE.useState)(!1), [LE, ME] = (0, OE.useState)((0, Oq.U)([])), [eE, AE] = (0, OE.useState)("Title"), [PE, oE] = (0, OE.useState)(!0), JE = () => lq(LE, UE, pE, eE, !PE), TE = (0, OE.useRef)(JE), [yE] = (0, OE.useState)((() => new Uq((() => TE.current()))));
      (0, OE.useLayoutEffect)((() => {
        TE.current = JE, yE.rendered()
      })), (0, OE.useEffect)((() => {
        if (!mE) return;
        const EE = () => {
            "hidden" === document.visibilityState && yE.saveNow()
          },
          XE = () => {
            yE.saveNow()
          };
        return document.addEventListener("visibilitychange", EE), window.addEventListener("pagehide", XE), () => {
          document.removeEventListener("visibilitychange", EE), window.removeEventListener("pagehide", XE), yE.saveNow()
        }
      }), [mE, yE]);
      (0, DE.c)("gameConnectionResumed", (() => {
        yE.resumed()
      })), (0, DE.c)("EditBook", (EE => {
        let {
          pages: mE,
          title: uE,
          isPublished: OE
        } = EE;
        var pE, UE;
        uX.featureFlags.canSeePlayerWrittenText && (null !== mE ? (yE.opened(lq(mE, 0, null !== (pE = mE[0]) && void 0 !== pE ? pE : "", uE, OE)), ME(mE), lE(null !== (UE = mE[0]) && void 0 !== UE ? UE : ""), AE(uE), qE(0), cE(!1), oE(!OE), XE()) : ME((0, Oq.U)([])))
      }));
      const bE = (0, OE.useRef)(null),
        HE = (0, OE.useRef)(null);
      tD(bE, mE), (0, lX.s)(bE, {
        kind: "book"
      }), (0, lX.s)(HE, {
        kind: "PD"
      });
      const hE = YD.K.book.uiFontSize,
        jE = mq(hE),
        zE = EE => {
          IE && (LE[UE] = pE, cE(!1)), lE(LE[EE]), qE(EE)
        };
      return (0, CE.jsxs)(TO.b, {
        className: "WriteOnBoardBg",
        close: () => {
          yE.saveNow(), uE()
        },
        escDoesExit: !0,
        show: mE,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, CE.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, CE.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: eE,
            ref: HE,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${jE}rem`
            },
            onKeyDown: EE => {
              PE && EE.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: EE => {
              let mE = EE.target.value;
              mE = (0, YD.p)(mE, "PD"), AE(mE)
            },
            readOnly: !PE
          }), (0, CE.jsx)("img", {
            src: dD("book_page", kD.f.ITEM, pq),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, CE.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, CE.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: pE,
              ref: bE,
              style: {
                fontSize: `${hE}rem`,
                lineHeight: `${jE}rem`
              },
              onKeyDown: EE => {
                PE && EE.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: EE => {
                const mE = EE.target.value;
                lE((0, YD.p)(mE, "book")), cE(!0)
              },
              readOnly: !PE
            })
          })]
        }), (0, CE.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, CE.jsx)(hO.f, {
            disabled: 0 === UE,
            onClick: () => {
              zE(UE - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, CE.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, CE.jsx)(hO.f, {
            disabled: 9 === UE,
            onClick: () => {
              zE(UE + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, CE.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, CE.jsx)(hO.f, {
            onClick: () => {
              oE(!PE), yE.save({
                ...JE(),
                published: PE
              })
            },
            className: "BookNavButton",
            children: PE ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var qq = XE(4277),
      Cq = XE(12502);

    function Iq(EE) {
      let {
        show: mE,
        buttons: XE
      } = EE;
      const {
        t: uE
      } = (0, yE.F)(), pE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        var EE, XE;
        const uE = mE ? (0, qq.w)() : null;
        if (!uE || !(0, rE.k)()) return;
        const OE = (0, qq.l)().findIndex((EE => EE.id === uE));
        (0, Cq.q)(null !== (EE = null === (XE = pE.current) || void 0 === XE ? void 0 : XE.children[OE]) && void 0 !== EE ? EE : null)
      }), [mE]), 0 === XE.length ? null : (0, CE.jsx)("div", {
        ref: pE,
        className: "ClientGameInventoryButtons",
        onPointerDown: EE => {
          EE.stopPropagation()
        },
        onPointerUp: EE => {
          EE.stopPropagation()
        },
        children: XE.map((EE => {
          const mE = uE(EE.labelKey);
          return (0, CE.jsxs)(hO.o, {
            className: EE.className,
            disabled: EE.disabled,
            onClick: () => {
              (0, qq.q)(EE)
            },
            ariaLabel: EE.iconOnly ? mE : void 0,
            title: EE.iconOnly ? mE : void 0,
            children: [EE.icon && (0, CE.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === EE.icon.kind && (0, CE.jsx)(RE.e, {
                itemName: EE.icon.name,
                amount: 0
              }), "image" === EE.icon.kind && (0, CE.jsx)("img", {
                src: EE.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === EE.icon.kind && (0, CE.jsx)(fE.d, {
                name: EE.icon.name
              })]
            }), !EE.iconOnly && mE]
          }, EE.id)
        }))
      })
    }
    var cq = XE(39010),
      Lq = XE(38393),
      Mq = XE(1833);
    let eq = null;
    window.setShowInventoryAdsOverride = EE => {
      eq = EE
    };
    const Aq = 24e4;

    function Pq(EE) {
      var mE;
      let {
        draggedInfo: {
          name: XE,
          attributes: uE,
          amount: OE
        },
        toAddRef: pE
      } = EE;
      return (0, CE.jsx)("div", {
        className: "DraggedInvenItem",
        ref: pE,
        children: (0, CE.jsx)(RE.e, {
          itemName: XE,
          amount: OE,
          enchantmentTier: null === uE || void 0 === uE || null === (mE = uE.customAttributes) || void 0 === mE ? void 0 : mE.enchantmentTier,
          bar: (0, nE.g)(uE)
        })
      })
    }

    function oq(EE) {
      let {
        className: mE = "",
        displayInfo: XE,
        domRef: uE
      } = EE;
      return (0, CE.jsxs)(bO.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${mE}`,
        ref: uE,
        children: [(0, CE.jsx)(qE.c, {
          text: (0, GE.gb)(XE.name, {
            fontStyle: XE.fontStyle
          })
        }), (0, CE.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, CE.jsx)(qE.c, {
            text: XE.desc
          })
        })]
      })
    }

    function Jq(EE) {
      let {
        info: mE,
        draggedInfo: XE
      } = EE;
      const uE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        const EE = uE.current,
          {
            left: XE,
            top: OE
          } = function(EE, mE, XE, uE) {
            const OE = uE.left * XE.width / 100 + 4,
              pE = XE.width - uE.right * XE.width / 100 - 4 - mE.width,
              lE = uE.top * XE.height / 100 + 4,
              UE = XE.height - 4 - mE.height;
            return {
              left: Math.max(OE, Math.min(EE.x - mE.width / 2, pE)),
              top: Math.max(lE, Math.min(EE.y - 48 - mE.height, UE))
            }
          }({
            x: mE.initTouchX,
            y: mE.initTouchY
          }, {
            width: EE.offsetWidth,
            height: EE.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, oE.e.get("notchSize"));
        EE.style.left = `${XE}px`, EE.style.top = `${OE}px`
      }), [mE]), (0, CE.jsxs)(bO.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: uE,
        children: [(0, CE.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: XE.amount / mE.maxAmount * 100 + "%"
          }
        }), (0, CE.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [XE.amount, "/", mE.maxAmount]
        })]
      })
    }
    var Tq = XE(939);
    const yq = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        onOpen: XE,
        onClose: uE
      } = EE;
      const pE = (0, OE.useRef)({
          pos: null
        }),
        [lE, UE] = (0, OE.useState)([0, 0, 0, 0]),
        {
          userContext: DE
        } = (0, wO.d)();
      (0, VE.e)("ironChestOpenRequested", (EE => {
        let {
          pos: mE,
          ownerDbId: uE,
          cachedPasskey: OE
        } = EE;
        if (pE.current.pos = mE, uE !== DE.whamm) return null !== OE ? (UE(OE), void qE(OE)) : void XE();
        qE(lE)
      })), (0, VE.e)("localEffectUpdated", (EE => {
        "Thief" === EE && uE()
      }));
      const qE = EE => {
        const {
          pos: mE
        } = pE.current;
        LE.gameBridge.send("openIronChest", {
          pos: mE,
          yD: EE
        })
      };
      return (0, CE.jsx)(TO.b, {
        className: "IronChestPasskeyInputScreenOuter",
        close: uE,
        escDoesExit: !0,
        show: mE,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, CE.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, CE.jsx)(bq, {
            yD: lE,
            onPasskeyUpdated: UE,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              qE(lE)
            }
          })
        })
      })
    }));

    function bq(EE) {
      let {
        className: mE = "",
        yD: XE,
        onPasskeyUpdated: uE,
        confirmText: OE,
        onConfirm: pE
      } = EE;
      const {
        t: lE
      } = (0, yE.F)();
      return (0, CE.jsxs)("div", {
        className: `${mE} IronChestPasskeyInput`,
        children: [(0, CE.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: lE("ironChest:passkeyInputTitle")
        }), (0, CE.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(Tq.f.ironChestPasskeyLength).fill(0).map(((EE, mE) => (0, CE.jsx)(Hq, {
            digit: XE[mE],
            onPasskeyDigitUpdated: EE => {
              const OE = [...XE];
              OE[mE] = EE, uE(OE)
            }
          }, mE)))
        }), (0, CE.jsx)(hO.o, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: pE,
          children: lE(OE)
        })]
      })
    }

    function Hq(EE) {
      let {
        digit: mE,
        onPasskeyDigitUpdated: XE
      } = EE;
      return (0, CE.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, CE.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, CE.jsx)(hO.o, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              XE(GE.c.mod(mE + 1, 10))
            },
            children: (0, CE.jsx)(fE.d, {
              name: "angle-up"
            })
          }), (0, CE.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: mE
          }), (0, CE.jsx)(hO.o, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              XE(GE.c.mod(mE - 1, 10))
            },
            children: (0, CE.jsx)(fE.d, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function hq(EE, mE) {
      return function(EE) {
        return "number" === typeof EE && Number.isFinite(EE) && EE > 0
      }(mE) ? Math.floor((null !== EE && void 0 !== EE ? EE : 0) / mE) : null
    }

    function jq(EE, mE, XE) {
      const uE = hq(EE, mE);
      return null === uE ? 0 : uE === XE ? 100 : (null !== EE && void 0 !== EE ? EE : 0) % mE / mE * 100
    }
    var zq = XE(38819),
      Qq = XE(42052);

    function Sq(EE) {
      let {
        specialItemInfo: mE,
        setHovered: XE,
        pointerDown: uE,
        pointerUp: pE,
        enchantingTablePosition: lE,
        enchantingTableBlockName: UE
      } = EE;
      const {
        t: DE
      } = (0, yE.F)(), [qE, IE] = (0, OE.useState)(null), [cE, ME] = (0, OE.useState)(null), eE = (0, JE.l)("auraPerLevel"), AE = hq((0, VE.k)("aura"), eE);
      (0, OE.useEffect)((() => {
        if (!mE) return void IE(null);
        let EE = !0;
        return LE.gameBridge.query("enchantingOffer", {
          slot: mE.idx,
          name: mE.name,
          blockName: UE
        }).then((XE => {
          var uE, OE;
          let {
            perks: pE,
            options: lE
          } = XE;
          if (!EE) return;
          const UE = {
            isEnchantable: pE.length > 0,
            possibleEnchantments: pE,
            options: lE.map((EE => {
              let {
                level: mE,
                odds: XE
              } = EE;
              return {
                level: mE,
                possibilities: Object.fromEntries(XE.map(((EE, mE) => [`Tier ${mE+1}`, EE])))
              }
            })),
            isAlreadyEnchanted: pE.length > 0 && void 0 !== (null === (uE = mE.attributes) || void 0 === uE || null === (OE = uE.customAttributes) || void 0 === OE ? void 0 : OE.enchantmentTier)
          };
          IE(UE), (EE => {
            const mE = EE.options.map((EE => Object.entries(EE.possibilities).map((EE => {
              let [mE, XE] = EE;
              return {
                str: `${mE}: ${XE>0?XE<.01?XE.toPrecision(1):XE.toFixed(2):0}%\n`,
                style: {
                  color: GE.Y[mE]
                }
              }
            }))));
            ME(mE)
          })(UE)
        })), () => {
          EE = !1
        }
      }), [mE, lE, UE]);
      const PE = [];
      for (let OE = 0; OE < Qq.c; OE++) {
        const EE = null === qE || void 0 === qE ? void 0 : qE.options[OE],
          uE = !EE || null === AE || EE.level > AE;
        PE.push((0, CE.jsx)(hO.f, {
          className: "EnchantmentButton",
          onPointerEnter: EE ? EE => null === XE || void 0 === XE ? void 0 : XE()(!0, {
            name: "",
            desc: cE[OE]
          }, EE) : void 0,
          onPointerLeave: EE ? () => null === XE || void 0 === XE ? void 0 : XE()(!1) : void 0,
          onClick: uE ? void 0 : () => {
            LE.gameBridge.send("enchantItem", {
              slot: mE.idx,
              level: EE.level,
              tablePos: lE
            }), IE(null)
          },
          disabled: uE,
          children: EE ? (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [DE("enchantments:cost"), ": ", DE("enchantments:levels", {
                level: EE.level
              })]
            }), (0, CE.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, CE.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, CE.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: DE("enchantments:tier")
                }), Object.entries(EE.possibilities).map((EE => {
                  let [mE, XE] = EE;
                  return 0 === XE ? null : (0, CE.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: GE.Y[mE]
                    },
                    children: mE
                  }, mE)
                }))]
              }), (0, CE.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, CE.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: DE("enchantments:odds")
                }), Object.entries(EE.possibilities).map((EE => {
                  let [mE, XE] = EE;
                  return 0 === XE ? null : (0, CE.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: GE.Y[mE]
                    },
                    children: [XE > 0 && XE < .1 ? "<0.1" : XE.toFixed(0 < XE && XE < .95 ? 1 : 0), "%"]
                  }, mE)
                }))]
              })]
            })]
          }) : !1 === (null === qE || void 0 === qE ? void 0 : qE.isEnchantable) ? (0, CE.jsx)("h1", {
            className: "EnchantmentLevels",
            children: DE("enchantments:notEnchantable")
          }) : (0, CE.jsx)("h1", {
            className: "EnchantmentLevels",
            children: DE("enchantments:enterItem")
          })
        }, OE))
      }
      return (0, CE.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, CE.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: UE
        }), (0, CE.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, CE.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, CE.jsx)(tE, {
              idx: YE,
              setHovered: EE => {
                null === XE || void 0 === XE || XE(YE)(EE)
              },
              pointerDown: uE,
              pointerUp: pE,
              draggedInfo: null,
              specialItemInfo: mE,
              variation: "Enchanting Table"
            }), qE && qE.possibleEnchantments.length > 0 && (0, CE.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, CE.jsx)("h2", {
                children: "Possible Perks:"
              }), qE.possibleEnchantments.map((EE => (0, CE.jsxs)(OE.Fragment, {
                children: [(0, CE.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, CE.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, CE.jsx)(RE.e, {
                      itemName: `${EE} Enchantment`,
                      amount: 1
                    })
                  }), (0, CE.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: EE
                  })]
                }), (0, CE.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: DE((0, zq.e)(EE).translationKey)
                })]
              }, EE)))]
            })]
          }), (0, CE.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [qE && qE.isAlreadyEnchanted && (0, CE.jsx)(bO.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: DE("enchantments:alreadyEnchanted")
            }), PE]
          })]
        })]
      })
    }
    var iq = XE(42057);

    function sq(EE) {
      var mE;
      let {
        specialItemInfo: XE,
        setSpecialItemInfo: uE,
        setHovered: pE,
        pointerDown: lE,
        pointerUp: UE
      } = EE;
      const {
        t: DE
      } = (0, yE.F)(), qE = (0, VE.j)("inventory", (EE => EE.freeSlots)), [IE, cE] = (0, OE.useState)(null);
      (0, OE.useEffect)((() => {
        if (XE) {
          const EE = (0, iq.d)(XE.name, XE.amount);
          cE({
            salvageable: !!EE,
            produces: EE
          })
        } else cE(null)
      }), [XE, null === XE || void 0 === XE ? void 0 : XE.name, null === XE || void 0 === XE ? void 0 : XE.amount]);
      const ME = !!XE && !(null === IE || void 0 === IE || !IE.salvageable) && !(null !== (mE = IE.produces) && void 0 !== mE && mE.some((EE => {
        let {
          amt: mE
        } = EE;
        return mE < 1
      })));
      return (0, CE.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, CE.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: DE("item:salvagingTable")
        }), (0, CE.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, CE.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, CE.jsx)(tE, {
              idx: YE,
              setHovered: EE => {
                null === pE || void 0 === pE || pE(YE)(EE)
              },
              pointerDown: lE,
              pointerUp: UE,
              draggedInfo: null,
              specialItemInfo: XE,
              variation: "Salvaging Table"
            })
          }), (0, CE.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, CE.jsx)(hO.f, {
              className: "SalvageButton",
              onClick: ME ? () => {
                const {
                  idx: EE,
                  name: mE,
                  amount: OE
                } = XE;
                LE.gameBridge.send("salvageItem", {
                  slot: EE,
                  name: mE,
                  amount: OE
                }) && (cE(null), uE(null))
              } : void 0,
              disabled: !ME,
              children: IE ? IE.salvageable ? IE.produces.some((EE => {
                let {
                  amt: mE
                } = EE;
                return mE < 1
              })) ? (0, CE.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, CE.jsx)("div", {
                  className: "SalvageText Error",
                  children: DE("salvagingTable:notEnoughResources")
                })
              }) : qE < IE.produces.length ? (0, CE.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, CE.jsx)("div", {
                  className: "SalvageText Error",
                  children: DE("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, CE.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, CE.jsx)("div", {
                  className: "SalvageText",
                  children: DE("salvagingTable:salvage")
                }), (0, CE.jsx)("div", {
                  className: "SalvageIcons",
                  children: IE.produces.map(((EE, mE) => {
                    let {
                      item: XE,
                      amt: uE
                    } = EE;
                    return (0, CE.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: XE,
                        amount: Math.floor(uE)
                      })
                    }, mE)
                  }))
                })]
              }) : (0, CE.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, CE.jsx)("div", {
                  className: "SalvageText Error",
                  children: DE("salvagingTable:unsalvageable")
                })
              }) : (0, CE.jsx)(CE.Fragment, {})
            })
          })]
        })]
      })
    }
    var Rq = XE(170),
      Bq = XE(9704),
      fq = XE(5500),
      Kq = XE(2306),
      gq = XE(12508),
      Wq = XE(2288);

    function xq(EE, mE) {
      const XE = EE.map((EE => {
          let {
            items: mE
          } = EE;
          return function(EE) {
            return JSON.stringify([...new Set(EE)].sort())
          }(mE)
        })),
        uE = new Map;
      for (const lE of XE) {
        var OE;
        uE.set(lE, (null !== (OE = uE.get(lE)) && void 0 !== OE ? OE : 0) + 1)
      }
      const pE = new Map;
      return EE.map(((EE, OE) => {
        let {
          items: lE,
          amt: UE
        } = EE, DE = 0;
        const qE = [];
        for (const XE of new Set(lE)) {
          const EE = mE(XE);
          DE += EE, EE > 0 && qE.push(XE)
        }
        0 === qE.length && qE.push(lE[0]);
        const CE = XE[OE];
        let IE = DE;
        if (uE.get(CE) > 1) {
          var cE;
          const EE = null !== (cE = pE.get(CE)) && void 0 !== cE ? cE : DE;
          IE = Math.max(Math.min(UE, EE), 0), pE.set(CE, EE - IE)
        }
        return {
          shownItems: qE,
          need: UE,
          have: IE,
          missing: Math.max(UE - IE, 0)
        }
      }))
    }

    function Nq(EE, mE, XE) {
      const uE = EE.trim().toLowerCase();
      if ("" === uE) return 0;
      let OE = null;
      for (const pE of mE) {
        const EE = pE.toLowerCase().indexOf(uE);
        if (0 === EE) return 0;
        EE > 0 && (OE = 1)
      }
      if (null !== OE) return OE;
      for (const pE of XE)
        if (pE.toLowerCase().includes(uE)) return 2;
      return null
    }

    function Fq(EE) {
      return EE.map((EE => {
        var mE;
        return EE ? {
          name: EE.name,
          amount: null !== (mE = EE.amount) && void 0 !== mE ? mE : 1
        } : null
      }))
    }

    function wq(EE) {
      return EE < 1e3 ? `${EE}` : EE < 1e4 ? Math.floor(EE / 100) / 10 + "k" : `${Math.floor(EE/1e3)}k`
    }
    var Gq = XE(42063),
      vq = XE(4506);
    const nq = hO.f,
      Vq = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Yq = () => {
        const EE = (0, nm.h)();
        return EE ? EE.getPadRepeatTiming(Vq) : Vq
      };

    function kq(EE, mE, XE) {
      var uE, OE;
      const pE = (0, kE.r)(mE, EE);
      let lE = null === (uE = mE[EE]) || void 0 === uE ? void 0 : uE.description;
      if (XE && (null === (OE = (0, Gq.g)().get(EE)) || void 0 === OE || !OE.hideIngredients)) {
        lE ? (lE = (0, GE.gb)(lE), lE.push({
          str: "\n"
        })) : lE = [], lE.push({
          str: "\n"
        }), lE.push({
          str: "Can be crafted from:\n"
        });
        for (const EE of XE) "string" === typeof EE && (lE.push({
          icon: EE,
          style: {
            fontSize: "1.5em"
          }
        }), lE.push({
          str: " "
        }), lE.push(...(0, GE.gb)((0, kE.r)(mE, EE))), lE.push({
          str: "\n"
        }))
      }
      return {
        name: pE,
        desc: lE
      }
    }

    function rq(EE) {
      let {
        name: mE,
        nC: XE
      } = EE;
      return `${mE}_${XE}`
    }

    function Zq(EE) {
      var mE;
      let {
        onClick: XE,
        itemName: uE,
        recipeId: pE,
        isSelected: UE,
        haveIngredients: DE,
        craftable: IE,
        setHovered: cE,
        padActions: LE,
        marked: ME,
        lock: eE,
        itemInfo: AE
      } = EE;
      const PE = (0, OE.useRef)(null);
      return (0, gq.g)(PE, {
        press: EE => !DE || "secondary" === EE && !IE ? (LE.refuse(), !1) : "primary" === EE ? (LE.choose(), !0) : LE.craft(),
        release: LE.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, CE.jsxs)("div", {
        ref: PE,
        className: lE()("InvenItem", {
          CraftableItemNotEnoughIngredients: !DE && !eE,
          CraftableItemMarked: ME,
          CraftableItemLocked: void 0 !== eE,
          CraftableItemLockedFar: (null !== (mE = null === eE || void 0 === eE ? void 0 : eE.stepsAway) && void 0 !== mE ? mE : 1) > 1
        }),
        "data-recipe-key": pE,
        "data-pad-inventory-default": UE ? "" : void 0,
        onClick: XE,
        style: {
          cursor: UE ? null : "pointer"
        },
        onPointerEnter: EE => {
          null === cE || void 0 === cE || cE(!0, kq(uE, AE)), !UE && (0, Wq.p)(EE.nativeEvent) && (0, mm.g)() && XE()
        },
        onPointerLeave: () => {
          null === cE || void 0 === cE || cE(!1)
        },
        children: [(0, CE.jsx)(RE.e, {
          itemName: uE,
          amount: 1
        }), ME && (0, CE.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), eE && (0, CE.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, CE.jsx)(fE.d, {
            name: "lock"
          }), (0, CE.jsx)(qE.c, {
            text: eE.tag
          })]
        })]
      })
    }

    function dq(EE) {
      let {
        idx: mE,
        status: XE,
        shownItem: uE,
        dim: pE,
        onHoverStart: UE,
        onHoverEnd: DE,
        onPadBack: qE
      } = EE;
      const IE = (0, OE.useRef)(null);
      (0, gq.g)(IE, {
        press: () => !1,
        back: qE,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const cE = XE.need > 0 ? Math.min(XE.have / XE.need, 1) : 1;
      return (0, CE.jsxs)("div", {
        ref: IE,
        className: lE()("CupTile", {
          Short: XE.missing > 0
        }),
        style: {
          width: pE,
          height: pE
        },
        "data-craft-ingredient": mE,
        onPointerEnter: UE,
        onPointerLeave: DE,
        children: [(0, CE.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${cE})`
          }
        }), (0, CE.jsx)(RE.e, {
          itemName: uE,
          amount: 0
        }), (0, CE.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [wq(XE.have), "/", wq(XE.need)]
        })]
      })
    }

    function aq(EE) {
      var mE, XE, uE, pE, UE;
      let {
        show: DE,
        recipeItem: {
          name: IE,
          nC: cE,
          requires: ME,
          produces: eE,
          haveIngredients: AE
        },
        detail: PE,
        onCraft: oE,
        setHovered: JE,
        craftButtonRef: TE,
        onPadBack: bE,
        showPadShortcut: HE,
        refusedCount: hE,
        lock: jE,
        itemInfo: zE
      } = EE;
      const {
        t: QE
      } = (0, yE.F)(), SE = null !== PE && !PE.roomForOne, iE = null !== (mE = null === PE || void 0 === PE ? void 0 : PE.craftAllTimes) && void 0 !== mE ? mE : 0, sE = xq(ME, (EE => {
        var mE;
        return null !== (mE = null === PE || void 0 === PE ? void 0 : PE.amounts[EE]) && void 0 !== mE ? mE : 0
      }));
      let BE = "4rem",
        fE = 4;
      3 === ME.length || 4 === ME.length ? BE = "3.75rem" : ME.length >= 5 && (BE = "3rem"), 4 === ME.length ? fE = 2 : ME.length <= 6 && (fE = 3);
      const KE = `calc(${fE} * ${BE} + ${fE-1} * 0.4rem + 1px)`,
        gE = (0, OE.useRef)(null),
        WE = (0, OE.useRef)(null);
      (0, OE.useLayoutEffect)((() => {
        gE.current.scrollTop = 0
      }), [IE, cE]);
      const xE = (0, OE.useRef)(hE);
      (0, OE.useEffect)((() => {
        if (hE === xE.current) return;
        xE.current = hE;
        const EE = (0, vq.c)() ? [{
          opacity: 1
        }, {
          opacity: .4
        }, {
          opacity: 1
        }] : [{
          transform: "translateX(0)"
        }, {
          transform: "translateX(-0.25rem)"
        }, {
          transform: "translateX(0.25rem)"
        }, {
          transform: "translateX(-0.15rem)"
        }, {
          transform: "translateX(0)"
        }];
        for (const uE of null !== (mE = null === (XE = gE.current) || void 0 === XE ? void 0 : XE.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== mE ? mE : []) {
          var mE, XE;
          uE.animate(EE, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [hE]);
      const NE = (EE, mE, XE) => {
          var uE;
          if ((0, Gq.g)().has(IE)) return void(XE && clearInterval(FE.current));
          const OE = null !== (uE = null === PE || void 0 === PE ? void 0 : PE.resultStackable) && void 0 !== uE && uE,
            pE = Fq(LE.gameBridge.latest("inventory").player),
            {
              VC: lE,
              yC: UE,
              amountAddedToSlot: DE
            } = LE.gameBridge.send("craftRecipe", {
              name: IE,
              nC: cE,
              times: mE || EE && OE ? null : 1
            });
          if (lE > 0) {
            const mE = [],
              uE = new Set(ME.flatMap((EE => {
                let {
                  items: mE
                } = EE;
                return mE
              }))),
              lE = function(EE, mE, XE) {
                const uE = [];
                for (let OE = 0; OE < EE.length; OE++) {
                  const pE = EE[OE];
                  if (!pE || !XE.has(pE.name)) continue;
                  const lE = mE[OE],
                    UE = (null === lE || void 0 === lE ? void 0 : lE.name) === pE.name ? lE.amount : 0;
                  UE < pE.amount && uE.push({
                    idx: OE,
                    itemName: pE.name,
                    amount: pE.amount - UE
                  })
                }
                return uE
              }(pE, Fq(LE.gameBridge.latest("inventory").player), uE).slice(0, 12),
              CE = XE ? 0 : Math.min(50, 400 / lE.length),
              cE = XE ? 220 : 320;
            for (const EE of lE) {
              var qE;
              const XE = ME.findIndex((mE => {
                  let {
                    items: XE
                  } = mE;
                  return XE.includes(EE.itemName)
                })),
                uE = null === (qE = gE.current) || void 0 === qE ? void 0 : qE.querySelector(`[data-craft-ingredient="${XE}"]`),
                OE = (0, kE.e)(EE.idx);
              uE && OE && mE.push({
                kind: "ingredient",
                itemName: EE.itemName,
                amount: EE.amount,
                yC: EE.idx,
                from: OE,
                to: (0, kE.e)(uE),
                delayMs: Math.round(mE.length * CE),
                durationMs: cE
              })
            }
            let eE;
            if (null !== UE && DE > 0 && WE.current) {
              const EE = mE.length > 0 ? mE[mE.length - 1].delayMs + .6 * cE : 0;
              eE = {
                itemName: IE,
                amount: DE,
                yC: UE,
                from: (0, kE.e)(WE.current),
                delayMs: Math.round(EE)
              }
            }
            oE(eE, EE && !OE ? UE : null, mE), Lq.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        FE = (0, OE.useRef)(null);
      (0, OE.useEffect)((() => () => {
        clearInterval(FE.current)
      }), []);
      const wE = (EE, mE) => {
          NE(EE, !1, !1), clearInterval(FE.current), mE && (FE.current = setTimeout((() => {
            FE.current = setInterval((() => {
              NE(EE, !1, !0)
            }), mE.intervalMs)
          }), mE.initialDelayMs))
        },
        GE = () => {
          clearInterval(FE.current)
        },
        vE = !AE || SE || Boolean(jE),
        nE = (0, OE.useRef)(null),
        VE = null !== (XE = null === (uE = (0, DX.b)()) || void 0 === uE ? void 0 : uE.hideButtonHints) && void 0 !== XE && XE,
        YE = null !== (pE = null === (UE = (0, nm.h)()) || void 0 === UE ? void 0 : UE.getBoundButton("inventorySecondary")) && void 0 !== pE ? pE : null,
        rE = () => !vE && (NE(!1, !0, !1), !0);
      (0, gq.g)(TE, {
        press: EE => "secondary" === EE ? rE() : !vE && (wE(!1, Yq()), !0),
        release: GE,
        back: bE,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, gq.g)(nE, {
        press: rE,
        back: bE,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [ZE, dE] = (0, OE.useState)(0), [aE, tE] = (0, OE.useState)(null);
      (0, OE.useEffect)((() => {
        if (!0 === DE) {
          dE(0);
          const EE = setInterval((() => {
            dE((EE => EE + 1))
          }), 1e3);
          return () => {
            clearInterval(EE)
          }
        }
        return () => {}
      }), [DE]);
      const Em = null === PE || void 0 === PE ? void 0 : PE.ingredientsCraftedFrom,
        mm = (0, OE.useRef)(JE);
      (0, OE.useEffect)((() => {
        mm.current = JE
      }), [JE]);
      const Xm = !(null === jE || void 0 === jE || !jE.hideIngredients);
      (0, OE.useEffect)((() => {
        var EE, mE;
        if (!aE) return;
        if (Xm) return tE(null), void(null === (mE = mm.current) || void 0 === mE || mE.call(mm, !1));
        const XE = aE[ZE % aE.length];
        null === (EE = mm.current) || void 0 === EE || EE.call(mm, !0, kq(XE, zE, null === Em || void 0 === Em ? void 0 : Em[XE]))
      }), [aE, ZE, zE, Em, Xm]);
      const um = !!jE,
        Om = (0, OE.useRef)(!1);
      (0, OE.useEffect)((() => {
        var EE;
        um && (clearInterval(FE.current), Xm && Om.current && (Om.current = !1, null === (EE = mm.current) || void 0 === EE || EE.call(mm, !1)))
      }), [um, Xm]);
      const pm = (0, kE.r)(zE, IE);
      return (0, CE.jsxs)("div", {
        ref: gE,
        className: "CraftableInfo SmallTextBold",
        children: [(0, CE.jsx)("div", {
          className: "CraftableHeader",
          children: (0, CE.jsx)(qE.c, {
            text: pm
          })
        }), !Xm && (0, CE.jsx)("div", {
          className: lE()("CraftableIngredients", {
            Compact: ME.length >= 5
          }),
          style: {
            maxWidth: KE
          },
          children: sE.map(((EE, mE) => {
            const XE = EE.shownItems[ZE % EE.shownItems.length];
            return (0, CE.jsx)(dq, {
              idx: mE,
              status: EE,
              shownItem: XE,
              dim: BE,
              onHoverStart: () => {
                tE(EE.shownItems)
              },
              onHoverEnd: () => {
                tE(null), null === JE || void 0 === JE || JE(!1)
              },
              onPadBack: bE
            }, mE)
          }))
        }), jE && (0, CE.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, CE.jsx)(qE.c, {
            text: jE.reason
          })
        }), !jE && (!AE || SE) && (0, CE.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!AE && "Missing ingredients", (0, CE.jsx)("br", {}), SE && "Inventory is full"]
        }), !Xm && (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsxs)(nq, {
            ref: TE,
            className: "DoCraftButton",
            onPointerDown: EE => {
              wE((0, kE.w)(EE), (0, Wq.p)(EE.nativeEvent) ? Yq() : Vq)
            },
            onPointerUp: GE,
            onPointerLeave: GE,
            disabled: vE,
            children: [HE && YE && !vE && !VE && (0, CE.jsx)(UX.e, {
              className: "CraftShortcutGlyph",
              glyph: YE
            }), (0, CE.jsx)("div", {
              ref: WE,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Om.current = !0, null === JE || void 0 === JE || JE(!0, kq(IE, zE))
              },
              onPointerLeave: () => {
                Om.current = !1, null === JE || void 0 === JE || JE(!1)
              },
              children: (0, CE.jsx)(RE.e, {
                itemName: IE,
                amount: eE
              })
            })]
          }), (0, CE.jsxs)(nq, {
            ref: nE,
            className: "DoCraftAllButton",
            onPointerDown: EE => {
              NE((0, kE.w)(EE), !0, !1)
            },
            disabled: vE,
            children: [(0, CE.jsx)("span", {
              className: "CraftAllLabel",
              children: QE("general:craftAll")
            }), iE > 0 && (0, CE.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", wq(iE)]
            })]
          })]
        })]
      })
    }

    function tq(EE) {
      let {
        selectedIdx: mE,
        hidden: XE
      } = EE;
      const uE = (0, rE.w)(),
        pE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        const EE = pE.current,
          uE = null === EE || void 0 === EE ? void 0 : EE.parentElement;
        if (!uE || !EE) return;
        const OE = uE.querySelector(".CraftableItems");
        XE && (EE.style.opacity = "0");
        const lE = new ResizeObserver((() => {
            var pE, lE;
            if (XE) return void(EE.style.opacity = "0");
            const UE = null === OE || void 0 === OE ? void 0 : OE.children[mE],
              DE = null === (pE = null !== (lE = null === UE || void 0 === UE ? void 0 : UE.querySelector(".InvenItem")) && void 0 !== lE ? lE : UE) || void 0 === pE ? void 0 : pE.getBoundingClientRect();
            if (!DE || 0 === DE.width) return void(EE.style.opacity = "0");
            const qE = uE.getBoundingClientRect();
            EE.style.opacity = "1", EE.style.width = `${DE.width}px`, EE.style.height = `${DE.height}px`, EE.style.transform = `translate(${DE.left-qE.left+uE.scrollLeft}px, ${DE.top-qE.top+uE.scrollTop}px)`
          })),
          UE = new MutationObserver((() => {
            lE.unobserve(uE), lE.observe(uE)
          }));
        return lE.observe(uE), OE && (UE.observe(OE, {
          childList: !0,
          subtree: !0
        }), lE.observe(OE)), () => {
          UE.disconnect(), lE.disconnect()
        }
      }), [mE, XE]), (0, CE.jsx)("div", {
        ref: pE,
        className: lE()("SelectionReticle", {
          Secondary: uE
        })
      })
    }

    function EC(EE, mE, XE) {
      return EE ? (0, Rq.e)(Bq.f, EE) ? mC(EE, mE, XE) : EE : XE("classicGame:handCrafting")
    }

    function mC(EE, mE, XE) {
      var uE;
      const OE = null === (uE = mE[EE]) || void 0 === uE ? void 0 : uE.displayName;
      if ("string" === typeof OE) return XE(OE);
      const pE = LE.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(OE) ? OE.map((EE => {
        if ("string" === typeof EE) return EE;
        if ("translationKey" in EE) return XE(EE.translationKey, (0, yE.r)(EE.params, pE));
        if ("str" in EE) {
          if ("string" === typeof EE.str) return EE.str;
          if ("translationKey" in EE.str) return XE(EE.str.translationKey, (0, yE.r)(EE.str.params, pE))
        }
        return ""
      })).join("") : OE && "translationKey" in OE ? XE(OE.translationKey, (0, yE.r)(OE.params, pE)) : EE
    }

    function XC(EE, mE) {
      return EE === mE || null !== EE && null !== mE && EE.name === mE.name && EE.nC === mE.nC
    }

    function uC(EE) {
      var mE, XE, uE;
      let {
        show: pE,
        onCraft: lE,
        dispatchSelectedCraftable: UE,
        selectedCraftable: DE,
        craftingStation: qE,
        setHovered: IE
      } = EE;
      const {
        t: cE
      } = (0, yE.F)(), [ME, eE] = (0, OE.useState)(""), [AE, PE] = (0, OE.useState)(0);
      (0, OE.useEffect)((() => {
        pE || (eE(""), PE((EE => EE + 1)))
      }), [pE]);
      const [oE, JE] = (0, OE.useState)(qE);
      oE !== qE && (JE(qE), "" !== ME && (eE(""), PE((EE => EE + 1))));
      const TE = (0, OE.useRef)(null),
        bE = (0, OE.useRef)(null),
        HE = (0, mm.j)(),
        hE = HE.showing && "recipe" === HE.kind,
        [jE, zE] = (0, OE.useState)(0),
        QE = null !== qE && void 0 !== qE ? qE : null,
        SE = (0, OE.useRef)(null),
        iE = EE => {
          return !((mE = SE.current) === (XE = EE) || null !== mE && null !== XE && mE.station === XE.station && XC(mE.recipe, XE.recipe)) && (SE.current = EE, LE.gameBridge.send("focusCrafting", EE), !0);
          var mE, XE
        };
      iE(pE ? {
        station: QE,
        recipe: (null === (mE = SE.current) || void 0 === mE ? void 0 : mE.station) === QE ? SE.current.recipe : null
      } : null);
      let sE = LE.gameBridge.latest("crafting");
      const RE = (0, VE.k)("itemInfo"),
        BE = "" !== ME.trim(),
        fE = (0, Gq.B)(),
        KE = (0, Gq.z)(),
        gE = (0, Gq.C)(),
        WE = function(EE, mE) {
          const [XE, uE] = (0, OE.useState)(!1);
          (0, OE.useEffect)((() => {
            if (!EE) return void uE(!1);
            const mE = setTimeout((() => {
              uE(!0)
            }), 0);
            return () => {
              clearTimeout(mE)
            }
          }), [EE]);
          const pE = EE && XE,
            lE = (0, OE.useRef)({
              station: mE,
              at: new Map
            });
          return (lE.current.station !== mE || !pE && lE.current.at.size > 0) && (lE.current = {
            station: mE,
            at: new Map
          }), pE ? lE.current.at : null
        }(pE, qE);
      let xE = sE.recipes.filter((EE => {
        let {
          listed: mE
        } = EE;
        return mE
      }));
      if (BE) {
        const EE = [];
        for (const mE of sE.recipes) {
          var NE;
          const XE = null !== (NE = KE.get(mE.name)) && void 0 !== NE && NE.hideIngredients ? [] : mE.requires.flatMap((EE => {
              let {
                items: mE
              } = EE;
              return mE.flatMap((EE => [EE, mC(EE, RE, cE)]))
            })),
            uE = Nq(ME, [mE.name, mC(mE.name, RE, cE)], XE);
          null !== uE && EE.push({
            item: mE,
            rank: uE
          })
        }
        EE.sort(((EE, mE) => EE.rank - mE.rank)), xE = EE.map((EE => {
          let {
            item: mE
          } = EE;
          return mE
        }))
      } else {
        if (WE && WE.size > 0) {
          const EE = sE.recipes.filter((EE => !EE.listed && WE.has(rq(EE))));
          xE = xE.concat(EE)
        }
        xE = (0, Gq.m)(xE, fE, KE, gE), WE && (xE = (0, Gq.k)(xE, WE, rq))
      }
      const FE = EE => xE.find((mE => rq(mE) === EE)),
        wE = `${qE}|${ME}`,
        [GE, vE] = (0, OE.useState)(null),
        nE = (null === GE || void 0 === GE ? void 0 : GE.context) === wE ? GE.key : null,
        YE = DE ? rq(DE) : null,
        kE = null !== (XE = null !== (uE = FE(YE)) && void 0 !== uE ? uE : FE(nE)) && void 0 !== XE ? XE : xE[0],
        rE = kE ? rq(kE) : null,
        ZE = kE ? {
          name: kE.name,
          nC: kE.nC
        } : null;
      pE && iE({
        station: QE,
        recipe: ZE
      }) && (sE = LE.gameBridge.latest("crafting")), rE !== YE && rE !== nE && vE(rE ? {
        context: wE,
        key: rE
      } : null), (0, OE.useEffect)((() => () => {
        SE.current = null, LE.gameBridge.send("focusCrafting", null)
      }), []);
      const dE = XC(sE.detail, ZE) ? sE.detail : null,
        aE = null !== dE && !dE.roomForOne,
        tE = xE.findIndex((EE => rq(EE) === rq(kE))),
        Em = () => bE.current ? (0, gq.e)(bE.current) : null,
        Xm = (0, OE.useRef)(null),
        um = (0, OE.useRef)(0);
      um.current++;
      const Om = um.current;
      (0, OE.useEffect)((() => {
        const EE = Xm.current;
        if (!EE || Om <= EE.afterRender) return;
        if (Xm.current = null, EE.key !== rE) return;
        const mE = Em();
        var XE;
        null !== mE && void 0 !== mE && mE.press("primary") && !EE.held && (null === (XE = mE.release) || void 0 === XE || XE.call(mE))
      }));
      const pm = EE => {
          const mE = {
            name: EE.name,
            nC: EE.nC
          };
          return {
            choose: () => {
              UE(mE), (0, Cq.q)(bE.current)
            },
            craft: () => {
              var EE, XE;
              return UE(mE), rq(mE) !== rq(kE) ? (Xm.current = {
                key: rq(mE),
                held: !0,
                afterRender: um.current
              }, !0) : null !== (EE = null === (XE = Em()) || void 0 === XE ? void 0 : XE.press("primary")) && void 0 !== EE && EE
            },
            stopCraft: () => {
              var EE, mE;
              Xm.current ? Xm.current.held = !1 : null === (EE = Em()) || void 0 === EE || null === (mE = EE.release) || void 0 === mE || mE.call(EE)
            },
            refuse: () => {
              rq(mE) !== rq(kE) && UE(mE), zE((EE => EE + 1))
            }
          }
        },
        lm = () => {
          var EE, mE, XE;
          (0, Cq.q)(null !== (EE = null === (mE = TE.current) || void 0 === mE || null === (XE = mE.querySelector(".CraftableItems")) || void 0 === XE ? void 0 : XE.children[tE]) && void 0 !== EE ? EE : null)
        },
        Um = xE.map(rq).join("|"),
        Dm = (0, OE.useRef)(Um);
      return (0, OE.useEffect)((() => {
        Dm.current !== Um && (Dm.current = Um, hE && tE >= 0 && (0, mm.g)() && lm())
      })), (0, CE.jsxs)("div", {
        className: "Craftables",
        children: [(0, CE.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: EC(qE, RE, cE)
        }), (0, CE.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, CE.jsx)(Kq.e, {
            className: "CraftingSearch",
            placeholderText: cE("general:searchRecipes"),
            defaultValue: ME,
            maxLength: 100,
            onValueChange: EE => {
              eE(EE)
            },
            blurOnEnter: !0
          }, AE), 0 === xE.length && BE && (0, CE.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: cE("general:noRecipesMatchSearch")
          }), xE.length > 0 && (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsxs)("div", {
              ref: TE,
              className: "CraftablesLeftSide",
              children: [(0, CE.jsx)(fq.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(xE.map((EE => {
                  let {
                    name: mE,
                    nC: XE,
                    haveIngredients: uE
                  } = EE;
                  return {
                    name: mE,
                    nC: XE,
                    haveIngredients: uE
                  }
                })))],
                observing: pE,
                children: xE.map((EE => {
                  const {
                    name: mE,
                    nC: XE,
                    haveIngredients: uE
                  } = EE, OE = rq(EE);
                  return (0, CE.jsx)(Zq, {
                    recipeId: OE,
                    itemName: mE,
                    onClick: () => {
                      UE({
                        name: mE,
                        nC: XE
                      })
                    },
                    isSelected: rq(kE) === OE,
                    haveIngredients: uE,
                    craftable: uE && !KE.has(mE) && !(rq(kE) === OE && aE),
                    setHovered: IE,
                    padActions: pm(EE),
                    marked: fE.has(mE),
                    lock: KE.get(mE),
                    itemInfo: RE
                  }, OE)
                }))
              }), (0, CE.jsx)(tq, {
                selectedIdx: tE,
                hidden: hE && HE.steppingSlots
              })]
            }), (0, CE.jsx)(aq, {
              show: pE,
              recipeItem: kE,
              detail: dE,
              onCraft: lE,
              setHovered: IE,
              craftButtonRef: bE,
              onPadBack: lm,
              showPadShortcut: hE,
              refusedCount: jE,
              lock: KE.get(kE.name),
              itemInfo: RE
            })]
          })]
        })]
      })
    }
    var OC = XE(2895),
      pC = XE(12491);
    class lC {
      constructor(EE, mE, XE) {
        this.commit = EE, this.delayMs = mE, this.defers = XE, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const EE = this.pending;
          null !== EE && (this.pending = null, this.commit(EE))
        }
      }
      type(EE) {
        this.pending = EE, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(EE) {
        var mE;
        return null !== (mE = this.pending) && void 0 !== mE ? mE : EE
      }
      isHeld() {
        return this.held
      }
      setHeld(EE) {
        this.held = EE, EE || this.flush()
      }
    }

    function UC(EE, mE) {
      for (let XE = EE.indexOf(mE); - 1 !== XE; XE = EE.indexOf(mE, XE + 1))
        if (0 === XE || !/[\p{L}\p{N}]/u.test(EE[XE - 1])) return !0;
      return !1
    }

    function DC(EE) {
      return null === EE ? "creativeInventory:all" : `creativeInventory:${EE}`
    }

    function qC(EE) {
      let {
        category: mE
      } = EE;
      return null === mE ? (0, CE.jsx)(fE.d, {
        name: "layer-group"
      }) : (0, CE.jsx)(RE.e, {
        itemName: ql.creativeItemCategoryIcons[mE],
        amount: 0
      })
    }

    function CC(EE) {
      let {
        labelKey: mE,
        isSelected: XE,
        onSelect: uE,
        setHovered: OE,
        children: pE
      } = EE;
      return (0, CE.jsx)("div", {
        className: lE()("CreativeCategoryTab", {
          Selected: XE
        }),
        onClick: uE,
        onPointerEnter: EE => {
          (0, kE.p)(EE) || OE(!0, {
            name: {
              translationKey: mE
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          OE(!1)
        },
        children: pE
      })
    }

    function IC(EE) {
      let {
        categories: mE,
        selectedCategory: XE,
        onSelect: uE
      } = EE;
      const {
        t: pE
      } = (0, yE.F)(), [UE, DE] = (0, OE.useState)(!1), qE = (0, OE.useRef)(null), IE = (0, OE.useCallback)((() => {
        DE(!1)
      }), []);
      return (0, OC.c)(qE, IE), (0, CE.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: qE,
        children: [(0, CE.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            DE(!UE)
          },
          children: [(0, CE.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, CE.jsx)(qC, {
              category: XE
            })
          }), (0, CE.jsx)("span", {
            children: pE(DC(XE))
          }), (0, CE.jsx)(fE.d, {
            name: UE ? "caret-up" : "caret-down"
          })]
        }), UE && (0, CE.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: mE.map((EE => (0, CE.jsxs)("div", {
            className: lE()("CreativeCategoryDropdownOption", {
              Selected: XE === EE
            }),
            onClick: () => {
              uE(EE), DE(!1)
            },
            children: [(0, CE.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, CE.jsx)(qC, {
                category: EE
              })
            }), (0, CE.jsx)("span", {
              children: pE(DC(EE))
            })]
          }, null !== EE && void 0 !== EE ? EE : "all")))
        })]
      })
    }
    const cC = (0, OE.memo)((function(EE) {
      let {
        creativeScrollDiv: mE,
        playerInvenNumSlots: XE,
        getSetHoveringForIdx: uE,
        getPointerDownForIdx: pE,
        getPointerUpForIdx: UE,
        creativeSearchVal: qE,
        setCreativeSearchVal: IE,
        creativeCategory: cE,
        setCreativeCategory: ME,
        show: eE
      } = EE;
      const {
        t: AE
      } = (0, yE.F)(), PE = (0, VE.k)("creativeVisibility"), {
        userContext: TE
      } = (0, wO.d)(), bE = (0, JE.l)("canUseDevCreativeItems"), HE = TE.playerHasRank("developer") || !!bE, hE = (0, OE.useMemo)((() => MC("", PE, HE)), [PE, HE]);
      (0, OE.useEffect)((() => {
        const EE = (0, ql.creativeItemIds)();
        LE.gameBridge.send("prewarmCreativeIcons", hE.filter((mE => !(0, ql.showOnlyInCreativeCategory)(EE[mE]))).slice(0, 63).map((mE => String(EE[mE]))))
      }), [hE]);
      const jE = (0, OE.useMemo)((() => {
          const EE = (0, ql.creativeItemIds)(),
            mE = new Set(hE.map((mE => (0, ql.creativeCategoryOf)(EE[mE]))));
          return ql.creativeItemCategories.filter((EE => mE.has(EE)))
        }), [hE]),
        zE = null !== cE && jE.includes(cE) ? cE : null,
        QE = (0, OE.useMemo)((() => "" === qE ? hE : MC(qE, PE, HE)), [hE, qE, PE, HE]),
        SE = (0, OE.useMemo)((() => {
          const EE = (0, ql.creativeItemIds)();
          if (null !== zE) {
            const mE = QE.filter((mE => (0, ql.creativeCategoryOf)(EE[mE]) === zE));
            return "" !== qE ? mE : (0, ql.orderCreativeTabIdxs)(mE)
          }
          return "" === qE ? QE.filter((mE => !(0, ql.showOnlyInCreativeCategory)(EE[mE]))) : QE
        }), [QE, zE, qE]),
        iE = uE();

      function sE(EE) {
        ME(EE), mE.current.scrollTop = 0
      }
      const RE = [null, ...jE],
        {
          isTouchScreen: BE
        } = (0, oE.m)(["isTouchScreen"]),
        KE = !BE,
        gE = (0, OE.useRef)(null),
        [WE, xE] = (0, OE.useState)(0);
      (0, OE.useEffect)((() => {
        const EE = gE.current;
        if (!EE) return;
        const mE = new ResizeObserver((EE => {
          xE(EE[0].contentRect.height)
        }));
        return mE.observe(EE), () => {
          mE.disconnect()
        }
      }), [KE]);
      const NE = (0, OE.useRef)(null),
        FE = (0, OE.useCallback)((function EE() {
          "up" === NE.current ? mE.current.scrollTop -= 10 : "down" === NE.current && (mE.current.scrollTop += 10), NE.current && requestAnimationFrame(EE)
        }), [mE]),
        wE = (0, OE.useCallback)((function(EE) {
          NE.current || (NE.current = EE, FE())
        }), [FE]);

      function GE() {
        NE.current = null
      }
      const vE = (0, OE.useRef)({
        creativeSearchVal: qE,
        setCreativeSearchVal: IE
      });
      vE.current = {
        creativeSearchVal: qE,
        setCreativeSearchVal: IE
      };
      const [nE] = (0, OE.useState)((() => new lC((EE => {
        vE.current.setCreativeSearchVal(EE)
      }), 250, rE.k))), YE = EE => {
        var XE;
        null === (XE = mE.current) || void 0 === XE || XE.classList.toggle("CreativeItemSlotsStale", EE)
      };
      (0, DE.c)(pC.e, (EE => {
        nE.setHeld(EE), EE || YE(!1)
      })), (0, OE.useEffect)((() => nE.flush), [nE]);
      const kE = (0, CE.jsx)(Kq.e, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: qE,
          maxLength: 1e4,
          onValueChange: (EE, mE) => {
            "" === nE.getTyped(vE.current.creativeSearchVal) && "" !== EE && ME(null), nE.type(EE), YE(nE.isHeld())
          },
          onEnter: nE.flush,
          blurOnEnter: !0
        }),
        ZE = (0, CE.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [BE && (0, CE.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, CE.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                wE("up")
              },
              onPointerLeave: GE,
              onPointerUp: GE,
              children: (0, CE.jsx)(fE.d, {
                name: "arrow-up"
              })
            }), (0, CE.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                wE("down")
              },
              onPointerLeave: GE,
              onPointerUp: GE,
              children: (0, CE.jsx)(fE.d, {
                name: "arrow-up"
              })
            })]
          }), (0, CE.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: mE,
            children: [0 === SE.length && "" !== qE && (0, CE.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: AE("general:noResults")
            }), (0, CE.jsx)(fq.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [qE, zE],
              observerRoot: "CreativeItemSlots",
              observing: eE,
              children: SE.map((EE => {
                const mE = XE + EE;
                return (0, CE.jsx)(tE, {
                  idx: mE,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: uE(mE),
                  pointerDown: pE(mE),
                  pointerUp: UE(mE)
                }, mE)
              }))
            })]
          })]
        });
      return (0, CE.jsxs)("div", {
        className: lE()("CreativeItemSlotsWrapper", KE ? "WithRail" : "WithDropdown"),
        children: [KE && (0, CE.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: gE,
          style: {
            "--rail-height": WE > 0 ? `${WE}px` : void 0,
            "--tab-rows": Math.ceil(RE.length / 2)
          },
          children: RE.map((EE => (0, CE.jsx)(CC, {
            labelKey: DC(EE),
            isSelected: zE === EE,
            onSelect: () => {
              sE(EE)
            },
            setHovered: iE,
            children: (0, CE.jsx)(qC, {
              category: EE
            })
          }, null !== EE && void 0 !== EE ? EE : "all")))
        }), (0, CE.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, CE.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [kE, !KE && (0, CE.jsx)(IC, {
              categories: RE,
              selectedCategory: zE,
              onSelect: sE
            })]
          }), ZE]
        })]
      })
    }));

    function LC(EE) {
      var mE;
      return null !== (mE = (0, Dl.d)(EE)) && void 0 !== mE ? mE : ""
    }

    function MC(EE, mE, XE) {
      let {
        publicLobby: uE,
        shownInGame: OE
      } = mE;
      const pE = EE.toLowerCase(),
        lE = (0, ql.creativeItemIds)(),
        UE = EE => {
          var mE;
          const pE = lE[EE];
          return !(0, ql.itemIsDisabled)(pE, uE, null === (mE = OE[LC(pE)]) || void 0 === mE || mE, XE)
        };
      if ("" === pE) return lE.map(((EE, mE) => mE)).filter((EE => !(0, ql.showOnlyInCreativeSearch)(lE[EE]))).filter(UE);
      const DE = function(EE, mE) {
        const XE = [],
          uE = [],
          OE = [];
        for (const [pE, lE] of EE.entries()) lE === mE ? XE.push(pE) : UC(lE, mE) ? uE.push(pE) : lE.includes(mE) && OE.push(pE);
        return [...XE, ...uE, ...OE]
      }(lE.map((EE => LC(EE).toLowerCase())), pE);
      for (const [qE, CE] of(0, ql.creativeAltNames)())
        for (const EE of CE)
          if (EE.toLowerCase().includes(pE)) {
            const EE = lE.indexOf(qE);
            DE.includes(EE) || DE.push(EE)
          } return DE.filter(UE)
    }
    var eC = XE(38831);

    function AC(EE) {
      return EE > Cm.j
    }

    function PC(EE) {
      const mE = EE / 2,
        XE = [];
      for (let uE = 0; uE < mE / 6; uE++)
        for (let EE = 0; EE < 12; EE++) {
          const OE = EE < 6 ? 0 : mE;
          XE.push(OE + 6 * uE + EE % 6)
        }
      return XE
    }

    function oC(EE) {
      let {
        numSlots: mE,
        renderSlot: XE
      } = EE;
      const {
        t: uE
      } = (0, yE.F)(), pE = (0, OE.useRef)(null);
      var lE;
      return lE = pE, (0, OE.useLayoutEffect)((() => {
        var EE;
        const mE = null === (EE = lE.current) || void 0 === EE ? void 0 : EE.closest(".InvenBody");
        if (!mE) return;
        const XE = () => {
          mE.style.zoom = "";
          const EE = parseFloat(getComputedStyle(document.documentElement).fontSize),
            XE = window.innerWidth - 2 * EE,
            uE = mE.getBoundingClientRect().width;
          uE > XE && (mE.style.zoom = "" + XE / uE)
        };
        return XE(), window.addEventListener("resize", XE), () => {
          window.removeEventListener("resize", XE), mE.style.zoom = ""
        }
      }), [lE]), (0, CE.jsxs)("div", {
        ref: pE,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, CE.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: uE("doubleChest:title")
        }), (0, CE.jsx)("div", {
          className: "GridItemSlots",
          children: PC(mE).map((EE => XE(EE)))
        })]
      })
    }

    function JC(EE) {
      let {
        Km: mE,
        initialPasskey: XE
      } = EE;
      const {
        t: uE
      } = (0, yE.F)(), [pE, lE] = (0, OE.useState)(XE), [UE, DE] = (0, OE.useState)(XE);
      (0, OE.useEffect)((() => {
        lE(XE), DE(XE)
      }), [...mE]);
      return (0, CE.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, CE.jsx)("div", {
          className: "SmallTextBold",
          children: uE("ironChest:currentPasskey", {
            currentPasskey: pE.join("")
          })
        }), (0, CE.jsx)(bq, {
          className: "IronChestPasskeyEditor",
          yD: UE,
          onPasskeyUpdated: DE,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            LE.gameBridge.send("changeIronChestPasskey", {
              pos: [...mE],
              yD: [...UE]
            }), lE([...UE])
          }
        })]
      })
    }

    function TC(EE, mE) {
      return "Iron" === EE.type && EE.ironChest.ownerDbId === mE
    }

    function yC(EE) {
      let {
        variation: mE,
        canCraft: XE,
        show: uE,
        creativeMounted: OE,
        specialItemRef: pE,
        draggedInfo: UE,
        getSetHovering: DE,
        getPointerDownForIdx: qE,
        getPointerUpForIdx: IE,
        enchantingTablePosition: cE,
        enchantingTableBlockName: LE,
        selectedCraftable: ME,
        dispatchSelectedCraftable: eE,
        creativeScrollDiv: AE,
        creativeSearchVal: PE,
        setCreativeSearchVal: oE,
        creativeCategory: JE,
        setCreativeCategory: TE,
        onCraft: bE
      } = EE;
      const {
        userContext: HE
      } = (0, wO.d)(), {
        t: hE
      } = (0, yE.F)(), jE = (0, VE.j)("inventory", (EE => EE.chest)), zE = (0, VE.j)("inventory", (EE => EE.player.length)), QE = (0, VE.j)("inventory", (EE => EE.creative));
      if (0 === zE) return null;
      let SE, iE;
      const sE = EE => {
          const mE = zE + EE;
          return (0, CE.jsx)(tE, {
            idx: mE,
            draggedInfo: UE,
            specialItemInfo: pE.current,
            setHovered: DE(mE),
            pointerDown: qE(mE),
            pointerUp: IE(mE)
          }, mE)
        },
        RE = jE ? (0, eC.d)(jE.type) : null;
      if (RE) SE = lE()("InvenLeftSideChestCustom", RE.className), iE = (0, CE.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: RE.render({
          Km: jE.pos,
          renderSlot: sE
        })
      });
      else if (jE) {
        const EE = jE.pos,
          mE = "Iron" === jE.type || "Moonstone" === jE.type ? jE.type : "Standard";
        SE = `InvenLeftSideChest${mE}`;
        const XE = AC(jE.numSlots);
        iE = (0, CE.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [TC(jE, HE.whamm) && (0, CE.jsx)(JC, {
            Km: EE,
            initialPasskey: jE.ironChest.yD
          }), XE && (0, CE.jsx)(oC, {
            numSlots: jE.numSlots,
            renderSlot: sE
          }), !XE && (0, CE.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, CE.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: hE("Moonstone" === mE ? "item:moonstoneChest" : "Iron" === mE ? "item:ironChest" : "item:chest")
            }), (0, CE.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(jE.numSlots).fill(0).map(((EE, mE) => sE(mE)))
            })]
          })]
        })
      } else if (!QE || mE && XE)
        if (XE && "Enchanting Table" === mE) SE = `InvenLeftSide${(null!==LE&&void 0!==LE?LE:"").replace(/ /gi,"")}`, iE = (0, CE.jsx)(Sq, {
          specialItemInfo: pE.current,
          setHovered: DE,
          pointerDown: qE(YE),
          pointerUp: IE(YE),
          enchantingTablePosition: cE,
          enchantingTableBlockName: LE
        });
        else if (XE && "Salvaging Table" === mE) SE = "InvenLeftSideSalvagingTable", iE = (0, CE.jsx)(sq, {
        specialItemInfo: pE.current,
        setSpecialItemInfo: EE => {
          pE.current = EE
        },
        setHovered: DE,
        pointerDown: qE(YE),
        pointerUp: IE(YE)
      });
      else {
        if (!XE) return null;
        SE = `InvenLeftSide${(null!==mE&&void 0!==mE?mE:"HandCrafting").replace(/ /gi,"")}`, iE = (0, CE.jsx)(uC, {
          show: uE,
          onCraft: bE,
          craftingStation: mE,
          selectedCraftable: ME,
          dispatchSelectedCraftable: eE,
          setHovered: DE()
        })
      } else SE = "InvenLeftSideCreative", iE = OE ? (0, CE.jsx)(cC, {
        creativeScrollDiv: AE,
        playerInvenNumSlots: zE,
        getSetHoveringForIdx: DE,
        getPointerDownForIdx: qE,
        getPointerUpForIdx: IE,
        creativeSearchVal: PE,
        setCreativeSearchVal: oE,
        creativeCategory: JE,
        setCreativeCategory: TE,
        show: uE
      }) : null;
      const BE = !!jE || XE && !!mE;
      return (0, CE.jsx)(bO.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${SE}`,
        "data-pad-inventory-start": BE ? "" : void 0,
        children: iE
      })
    }
    var bC = XE(743),
      HC = XE(23951),
      hC = XE(23957),
      jC = XE(23963);
    const zC = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: XE(23965)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: hC
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: jC
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: XE(23972)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: HC
      }
    };

    function QC(EE) {
      const {
        sprite: mE,
        image: XE
      } = zC[EE];
      return dD(mE, kD.f.ITEM, XE)
    }

    function SC(EE) {
      let {
        draggedInfo: mE,
        specialItemInfo: XE,
        craftFlyAnims: uE,
        getSetHovering: OE,
        getPointerDownForIdx: pE,
        getPointerUpForIdx: lE,
        variation: UE,
        canCraft: DE,
        isNewSlot: qE
      } = EE;
      const IE = (0, VE.j)("inventory", (EE => EE.player.length));
      return 0 === IE ? null : (0, CE.jsxs)(bO.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, CE.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(bC.e.length).fill(0).map(((EE, cE) => {
            const LE = IE - bC.e.length + cE;
            return (0, CE.jsx)(tE, {
              idx: LE,
              draggedInfo: mE,
              specialItemInfo: XE,
              craftFlyHoldbackInfo: lm(uE, LE),
              setHovered: OE(LE),
              pointerDown: pE(LE),
              pointerUp: lE(LE),
              defaultIconB64: QC(bC.e[cE]),
              variation: DE ? UE : void 0,
              showNewDot: qE(LE)
            }, LE)
          }))
        }), (0, CE.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(IE - 10 - bC.e.length).fill(0).map(((EE, cE) => {
            const LE = IE - bC.e.length - cE - 1;
            return (0, CE.jsx)(tE, {
              idx: LE,
              draggedInfo: mE,
              specialItemInfo: XE,
              craftFlyHoldbackInfo: lm(uE, LE),
              setHovered: OE(LE),
              pointerDown: pE(LE),
              pointerUp: lE(LE),
              variation: DE ? UE : void 0,
              showNewDot: qE(LE)
            }, LE)
          }))
        })]
      })
    }
    var iC = XE(3359),
      sC = XE(3343),
      RC = XE(5875);
    const BC = ["Unable to create vertex buffer"];
    let fC = {};

    function KC(EE, mE) {
      var XE, uE, OE, pE, lE, UE, DE, qE;
      return EE.name === mE.name && ((null === (XE = EE.attributes) || void 0 === XE || null === (uE = XE.customAttributes) || void 0 === uE ? void 0 : uE.stackKey) === (null === (OE = mE.attributes) || void 0 === OE || null === (pE = OE.customAttributes) || void 0 === pE ? void 0 : pE.stackKey) && (!0 !== (null === (lE = EE.attributes) || void 0 === lE || null === (UE = lE.customAttributes) || void 0 === UE ? void 0 : UE.unstackable) && !0 !== (null === (DE = mE.attributes) || void 0 === DE || null === (qE = DE.customAttributes) || void 0 === qE ? void 0 : qE.unstackable)))
    }(0, sC.onGameReset)((() => {
      fC = {}
    }));

    function gC(EE) {
      const {
        e: mE,
        idx: XE
      } = EE, uE = (0, kE.k)(EE.readInventory(), XE), OE = (0, kE.o)(mE); - 1 === XE ? function(EE, mE) {
        const {
          draggedInfoRef: XE,
          removeItem: uE,
          removeDraggedInfoRef: OE,
          close: pE
        } = EE;
        if (XE.current) {
          const EE = mE && XE.current.amount || 1;
          uE(XE.current.idx, EE, !0) && (XE.current.amount -= EE, XE.current.amount <= 0 && OE())
        } else mE && pE()
      }(EE, OE) : XE === YE ? function(EE, mE) {
        const {
          e: XE,
          draggedInfoRef: uE,
          specialItemRef: OE,
          moveAmtIntoSlot: pE,
          removeDraggedInfoRef: lE
        } = EE;
        if ((0, kE.w)(XE) && OE.current) OE.current = null;
        else if (uE.current && OE.current && (uE.current.idx === OE.current.idx || KC(uE.current, OE.current)) && uE.current.amount > 0 && OE.current.amount > 0 && OE.current.amount < Tq.f.maxItemStackSize)
          if (uE.current.idx === OE.current.idx) {
            if (mE) {
              const EE = Math.min(uE.current.amount, Tq.f.maxItemStackSize - OE.current.amount);
              OE.current.amount += EE, uE.current.amount -= EE
            } else uE.current.amount--, OE.current.amount++;
            uE.current.amount <= 0 && lE()
          } else if (mE) {
          const EE = Math.min(uE.current.amount, Tq.f.maxItemStackSize - OE.current.amount);
          pE(OE.current.idx, EE) && (OE.current.amount += EE)
        } else {
          pE(OE.current.idx, 1) && OE.current.amount++
        } else if (uE.current && !OE.current && !mE && uE.current.amount > 0) uE.current.amount--, OE.current = {
          idx: uE.current.idx,
          name: uE.current.name,
          attributes: uE.current.attributes,
          amount: 1
        }, uE.current.amount <= 0 && lE();
        else {
          const EE = uE.current;
          uE.current = OE.current, OE.current = EE
        }
      }(EE, OE) : (0, kE.w)(mE) ? function(EE, mE) {
        var XE, uE;
        const {
          idx: OE,
          draggedInfoRef: pE,
          specialItemRef: lE,
          canCraft: UE,
          variation: DE,
          swapSlots: qE,
          moveIntoSlots: CE
        } = EE;
        if (!mE) return;
        let IE = mE.amount;
        OE === (null === (XE = pE.current) || void 0 === XE ? void 0 : XE.idx) && (IE = pE.current.amount <= 0 ? 0 : mE.amount - pE.current.amount);
        OE === (null === (uE = lE.current) || void 0 === uE ? void 0 : uE.idx) && (IE = lE.current.amount <= 0 ? 0 : mE.amount - lE.current.amount);
        if (0 === IE) return;
        const cE = EE.readInventory(),
          LE = cE.player.length,
          ME = cE.chest,
          eE = LE - bC.e.length,
          AE = () => {
            if (!(0, rE.k)()) return void CE(10, eE, OE, IE);
            const EE = EE => {
              const XE = (0, kE.k)(cE, EE);
              return XE ? {
                amount: XE.amount,
                stacksWithMoved: KC(XE, mE)
              } : null
            };
            for (const mE of ((EE, mE, XE, uE, OE) => {
                const pE = [];
                let lE = uE;
                if (null !== uE) {
                  let UE = 0;
                  for (let uE = mE; uE < XE; uE++) {
                    const mE = EE(uE);
                    null !== mE && void 0 !== mE && mE.stacksWithMoved && null !== mE.amount && mE.amount > 0 && (UE += Math.max(0, OE - mE.amount))
                  }
                  const DE = Math.min(uE, UE);
                  if (DE > 0 && (pE.push({
                      start: mE,
                      end: XE,
                      amount: DE
                    }), lE = uE - DE), lE <= 0) return pE
                }
                for (let UE = XE - 1; UE >= mE; UE--)
                  if (null === EE(UE)) {
                    pE.push({
                      start: UE,
                      end: UE + 1,
                      amount: lE
                    });
                    break
                  } return pE
              })(EE, 10, eE, IE, Tq.f.maxItemStackSize)) CE(mE.start, mE.end, OE, mE.amount)
          };
        if (!UE || "Enchanting Table" !== DE && "Salvaging Table" !== DE) {
          const XE = (0, GE.mb)(mE.name),
            uE = XE ? (0, GE.jb)(XE) : null;
          if (!bC.e.includes(XE) || OE !== uE && (0, kE.n)(cE, EE.itemInfo, uE, OE))
            if (ME) {
              const [EE, mE] = (0, kE.v)(cE, OE);
              CE(EE, mE, OE, IE)
            } else cE.creative ? OE < 10 ? AE() : OE < LE ? CE(0, 10, OE, IE) : CE(0, LE - bC.e.length, OE, null !== mE.amount ? Tq.f.maxItemStackSize : null) : OE < 10 ? AE() : CE(0, 10, OE, IE);
          else OE < LE - bC.e.length || OE >= LE ? qE(uE, OE) : (CE(0, LE - bC.e.length, uE, IE), Lq.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else lE.current = {
          idx: OE,
          name: mE.name,
          attributes: mE.attributes,
          amount: null !== mE.amount ? IE : 0
        }
      }(EE, uE) : EE.draggedInfoRef.current ? function(EE, mE, XE, uE) {
        const {
          draggedInfoRef: OE,
          specialItemRef: pE,
          moveAmtIntoSlot: lE,
          swapSlots: UE,
          removeItem: DE,
          removeDraggedInfoRef: qE
        } = EE, CE = EE.readInventory(), IE = OE.current.idx;
        if (XE && (mE === IE || KC(OE.current, XE)) && OE.current.amount > 0 && (0, kE.d)(XE) > 0 && (XE.amount < Tq.f.maxItemStackSize || mE === IE)) uE ? XE.amount + OE.current.amount <= Tq.f.maxItemStackSize || mE === IE ? lE(mE, OE.current.amount) : lE(mE, Tq.f.maxItemStackSize - XE.amount) : lE(mE, 1);
        else if (OE.current.amount > 0 && !XE) lE(mE, uE ? OE.current.amount : 1);
        else if (uE || XE || 0 === OE.current.amount)
          if (CE.creative && !CE.chest && mE >= CE.player.length) {
            const EE = 0 === OE.current.amount ? 1 : OE.current.amount;
            DE(OE.current.idx, EE, !1) && qE()
          } else {
            var cE;
            const XE = (null === (cE = pE.current) || void 0 === cE ? void 0 : cE.idx) === mE;
            if (UE(mE, OE.current.idx)) {
              const uE = EE.readInventory(),
                lE = (0, kE.k)(uE, IE),
                UE = !uE.chest && uE.creative && OE.current.idx >= uE.player.length;
              if (lE && OE.current.idx !== mE && !UE) {
                let EE = (0, kE.d)(lE);
                XE && (EE -= pE.current.amount), OE.current = XE && 0 === EE ? null : {
                  idx: OE.current.idx,
                  name: lE.name,
                  attributes: lE.attributes,
                  amount: EE
                }
              } else qE()
            }
          }
        else lE(mE, 1)
      }(EE, XE, uE, OE) : function(EE, mE, XE, uE) {
        var OE;
        const {
          draggedInfoRef: pE,
          specialItemRef: lE
        } = EE;
        if (!XE) return;
        let UE = (0, kE.d)(XE);
        const DE = (null === (OE = lE.current) || void 0 === OE ? void 0 : OE.idx) === mE;
        DE && (UE -= lE.current.amount);
        uE || (UE = Math.ceil(UE / 2));
        pE.current = DE && 0 === UE ? null : {
          idx: mE,
          name: XE.name,
          attributes: XE.attributes,
          amount: UE
        }
      }(EE, XE, uE, OE)
    }

    function WC(EE, mE, XE) {
      return Math.round((mE + EE) * XE) / XE - mE
    }
    const xC = new WeakMap;

    function NC(EE) {
      const mE = window.devicePixelRatio || 1,
        XE = xC.get(EE);
      if (XE && XE.pixelRatio === mE && XE.width === window.innerWidth && XE.height === window.innerHeight) return XE;
      let uE = 0,
        OE = 0;
      const pE = EE.offsetParent;
      if (pE) {
        const EE = pE.getBoundingClientRect();
        uE = EE.left + pE.clientLeft, OE = EE.top + pE.clientTop
      }
      const lE = {
        left: uE,
        top: OE,
        pixelRatio: mE,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Mm.U)(document)
      };
      return xC.set(EE, lE), lE
    }

    function FC(EE, mE, XE) {
      const {
        left: uE,
        top: OE,
        pixelRatio: pE
      } = NC(EE);
      return `translate(${WC(mE,uE,pE)}px, ${WC(XE,OE,pE)}px)`
    }

    function wC(EE) {
      const {
        halfRem: mE
      } = NC(EE);
      return FC(EE, mE, mE)
    }

    function GC(EE, mE) {
      return !!mE && mE.name === EE.name
    }

    function vC(EE) {
      return (0, OE.useMemo)((() => {
        const mE = new Map;
        return function() {
          let XE = mE.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === XE && (XE = EE(...arguments), mE.set(arguments.length <= 0 ? void 0 : arguments[0], XE)), XE
        }
      }), [EE])
    }
    var nC = XE(7832);

    function VC(EE, mE, XE) {
      let uE = 0,
        OE = null;
      const pE = () => {
        const XE = EE.slice(uE, uE + 12);
        return uE += XE.length, mE(XE) && uE < EE.length
      };
      if (!pE()) return null;
      const lE = () => {
        OE = function(EE) {
          let mE = !1;
          const XE = (0, nC.A)((() => {
            XE(), queueMicrotask((() => {
              mE || EE()
            }))
          }));
          return () => {
            mE = !0, XE()
          }
        }((() => {
          OE = null;
          let EE = !1;
          try {
            EE = pE()
          } finally {
            EE ? lE() : XE()
          }
        }))
      };
      return lE(), {
        cancel: () => {
          var EE;
          null === (EE = OE) || void 0 === EE || EE(), OE = null
        }
      }
    }

    function YC(EE, mE) {
      return Math.hypot(EE.x - mE.x, EE.y - mE.y) <= 24
    }

    function kC(EE, mE) {
      const XE = EE.player.length;
      return !(mE < 0) && (mE < XE ? mE < XE - bC.e.length : !!EE.chest && mE < XE + EE.chest.numSlots)
    }

    function rC(EE, mE, XE) {
      var uE, OE;
      const pE = (0, kE.k)(EE, mE.idx);
      if (!pE || null === pE.amount || mE.amount <= 0 || !kC(EE, mE.idx)) return null;
      const lE = EE.player.length,
        UE = !!(0, eC.d)(null !== (uE = null === (OE = EE.chest) || void 0 === OE ? void 0 : OE.type) && void 0 !== uE ? uE : null);
      if (mE.idx >= lE && UE) return null;
      let DE = Tq.f.maxItemStackSize - pE.amount;
      const qE = function(EE) {
          var mE, XE;
          const uE = [],
            OE = EE.player.length + (null !== (mE = null === (XE = EE.chest) || void 0 === XE ? void 0 : XE.numSlots) && void 0 !== mE ? mE : 0);
          for (let pE = 0; pE < OE; pE++) kC(EE, pE) && uE.push(pE);
          return uE
        }(EE).flatMap((uE => {
          const OE = (0, kE.k)(EE, uE),
            DE = uE >= lE;
          return uE !== mE.idx && uE !== (null === XE || void 0 === XE ? void 0 : XE.idx) && !(UE && DE) && !!OE && null !== OE.amount && OE.amount > 0 && KC(OE, pE) ? [{
            idx: uE,
            amount: OE.amount
          }] : []
        })),
        CE = EE => EE >= Tq.f.maxItemStackSize ? 1 : 0;
      qE.sort(((EE, mE) => CE(EE.amount) - CE(mE.amount)));
      const IE = [];
      for (const LE of qE) {
        if (DE <= 0) break;
        const EE = Math.min(LE.amount, DE);
        IE.push({
          from: LE.idx,
          amount: EE
        }), DE -= EE
      }
      if (0 === IE.length) return null;
      const cE = (null === XE || void 0 === XE ? void 0 : XE.idx) === mE.idx ? XE.amount : 0;
      return {
        moves: IE,
        heldBase: pE.amount - cE
      }
    }

    function ZC(EE, mE, XE, uE) {
      if (mE.amount <= 0 || XE === (null === uE || void 0 === uE ? void 0 : uE.idx) || !kC(EE, XE) || function(EE, mE) {
          return EE.creative && !EE.chest && mE >= EE.player.length
        }(EE, mE.idx)) return null;
      const OE = (0, kE.k)(EE, XE);
      var pE;
      if (XE === mE.idx) return Tq.f.maxItemStackSize - (OE ? (null !== (pE = OE.amount) && void 0 !== pE ? pE : 0) - mE.amount : 0);
      if (!OE) return Tq.f.maxItemStackSize;
      if (null === OE.amount || !KC(OE, mE)) return null;
      const lE = Tq.f.maxItemStackSize - OE.amount;
      return lE > 0 ? lE : null
    }
    const dC = "data-spread-amount";

    function aC() {
      return LE.gameBridge.latest("inventory")
    }
    const tC = new WeakSet;

    function EI(EE, mE, XE) {
      if (!GC(EE, mE)) return null;
      const uE = mE.amount - ((null === XE || void 0 === XE ? void 0 : XE.idx) === EE.idx ? XE.amount : 0);
      return function(EE) {
        return tC.has(EE)
      }(EE) && uE < EE.amount ? uE > 0 ? uE : null : mE.amount < EE.amount ? null : EE.amount
    }

    function mI(EE) {
      return "mouse" === EE.pointerType && void 0 !== EE.pointerId && !(0, kE.w)(EE)
    }

    function XI(EE) {
      return document.querySelectorAll(`[data-inven-idx="${EE}"]`)
    }

    function uI(EE) {
      for (const mE of EE) XI(mE).forEach((EE => {
        EE.removeAttribute(dC)
      }))
    }

    function OI(EE) {
      const {
        show: mE
      } = EE, XE = (0, OE.useRef)(EE);
      XE.current = EE;
      const uE = (0, OE.useRef)(null),
        pE = (0, OE.useRef)(null),
        lE = (0, OE.useRef)(null),
        UE = (0, OE.useRef)(function() {
          let EE = null;
          return {
            zI: mE => {
              EE = {
                ...mE,
                lifted: !1
              }
            },
            lift: (mE, XE, uE, OE) => {
              var pE;
              (null === (pE = EE) || void 0 === pE ? void 0 : pE.pointerId) === mE && (OE === EE.idx && YC(EE, {
                x: XE,
                y: uE
              }) ? EE.lifted = !0 : EE = null)
            },
            take: mE => {
              const XE = EE;
              if (EE = null, null === XE || void 0 === XE || !XE.lifted || XE.idx !== mE.idx) return !1;
              const uE = mE.timeStamp - XE.timeStamp;
              return uE >= 0 && uE <= 400 && YC(XE, mE)
            },
            forget: () => {
              EE = null
            }
          }
        }()),
        DE = (0, OE.useRef)([]),
        qE = (0, OE.useRef)(null),
        CE = (0, OE.useRef)(null),
        IE = (EE, mE) => function(EE, mE, XE, uE, OE) {
          if (0 === XE.length) return [];
          const pE = "even" === uE ? Math.floor(mE.amount / XE.length) : 1;
          return XE.map((XE => {
            var uE;
            return {
              idx: XE,
              amount: Math.min(pE, null !== (uE = ZC(EE, mE, XE, OE)) && void 0 !== uE ? uE : 0)
            }
          })).filter((EE => EE.amount > 0))
        }(aC(), mE, EE.slots, EE.mode, XE.current.specialItemRef.current),
        cE = (0, OE.useCallback)((() => {
          var EE;
          const mE = pE.current;
          return pE.current = null, null === (EE = lE.current) || void 0 === EE || EE.remove(), lE.current = null, uI(DE.current), DE.current = [], mE
        }), []),
        ME = () => {
          CE.current = null
        },
        eE = (0, OE.useCallback)((() => {
          var EE;
          null === (EE = CE.current) || void 0 === EE || EE.cancel(), CE.current = null
        }), []),
        AE = EE => {
          const mE = cE();
          null !== mE && void 0 !== mE && mE.touch && (qE.current = mE.pointerId);
          const {
            draggedInfoRef: uE,
            click: OE,
            itemsMoveable: pE,
            moveAmtIntoSlot: lE,
            rerender: UE
          } = XE.current, DE = uE.current;
          if (!mE || !DE || !pE) return;
          const LE = EE ? Math.hypot(EE.clientX - mE.press.clientX, EE.clientY - mE.press.clientY) : 1 / 0,
            eE = EE && EE.timeStamp - mE.press.timeStamp <= 300 && LE <= 8;
          if (mE.tq && eE && oE(mE.slots[0])) return;
          if (1 === mE.slots.length) return void OE(mE.press, mE.slots[0]);
          const AE = IE(mE, DE).sort(((EE, mE) => Number(EE.idx === DE.idx) - Number(mE.idx === DE.idx)));
          CE.current = VC(AE, (EE => {
            if (uE.current !== DE || !XE.current.itemsMoveable) return !1;
            for (const mE of EE) uE.current && lE(mE.idx, mE.amount);
            return UE(), uE.current === DE
          }), ME)
        },
        PE = EE => {
          pE.current = EE;
          const mE = EE => {
              var mE;
              const uE = pE.current;
              if (!uE || EE.pointerId !== uE.pointerId || (0, Wq.p)(EE)) return;
              if (0 === (EE.buttons & (0 === uE.button ? 1 : 2))) return void AE(EE);
              const {
                draggedInfoRef: OE,
                specialItemRef: lE
              } = XE.current, UE = OE.current, qE = null === (mE = document.elementFromPoint(EE.clientX, EE.clientY)) || void 0 === mE ? void 0 : mE.closest("[data-inven-idx]"), CE = qE ? parseInt(qE.getAttribute("data-inven-idx")) : NaN;
              UE && !Number.isNaN(CE) && function(EE, mE, XE, uE, OE) {
                return !XE.includes(uE) && XE.length < mE.amount && null !== ZC(EE, mE, uE, OE)
              }(aC(), UE, uE.slots, CE, lE.current) && (uE.slots.push(CE), (EE => {
                uI(DE.current);
                const mE = XE.current.draggedInfoRef.current,
                  uE = mE && EE.slots.length >= 2 ? IE(EE, mE) : [];
                for (const XE of uE) XI(XE.idx).forEach((EE => {
                  EE.setAttribute(dC, String(XE.amount))
                }));
                DE.current = uE.map((EE => EE.idx))
              })(uE))
            },
            uE = EE => {
              const mE = pE.current;
              EE.pointerId === (null === mE || void 0 === mE ? void 0 : mE.pointerId) && (mE.touch && "pointercancel" === EE.type ? cE() : AE(EE))
            },
            OE = () => {
              var EE;
              if (null !== (EE = pE.current) && void 0 !== EE && EE.touch) return qE.current = pE.current.pointerId, void cE();
              AE()
            },
            UE = EE => {
              EE.preventDefault()
            };
          document.addEventListener("pointermove", mE, !0), document.addEventListener("pointerup", uE, !0), document.addEventListener("pointercancel", uE, !0), document.addEventListener("dragstart", UE, !0), window.addEventListener("blur", OE), lE.current = {
            remove: () => {
              document.removeEventListener("pointermove", mE, !0), document.removeEventListener("pointerup", uE, !0), document.removeEventListener("pointercancel", uE, !0), document.removeEventListener("dragstart", UE, !0), window.removeEventListener("blur", OE)
            }
          }
        },
        oE = EE => {
          var mE, uE;
          const {
            draggedInfoRef: OE,
            specialItemRef: pE,
            rerender: lE
          } = XE.current, UE = OE.current;
          if (!UE || UE.idx !== EE) return !1;
          const DE = rC(aC(), UE, pE.current);
          if (!DE) return !1;
          let qE = 0;
          const IE = (null !== (mE = null === (uE = (0, kE.k)(aC(), EE)) || void 0 === uE ? void 0 : uE.amount) && void 0 !== mE ? mE : 0) - DE.heldBase;
          return CE.current = VC(DE.moves, (mE => {
            if (OE.current !== UE || !XE.current.itemsMoveable) return !1;
            const uE = qE;
            for (const XE of mE) pE = EE, CE = XE.from, cE = XE.amount, LE.gameBridge.send("moveInventoryItem", {
              from: CE,
              to: pE,
              amount: cE
            }) && (qE += XE.amount);
            var pE, CE, cE, ME, eE;
            qE > uE && (UE.amount = (null !== (ME = null === (eE = (0, kE.k)(aC(), EE)) || void 0 === eE ? void 0 : eE.amount) && void 0 !== ME ? ME : DE.heldBase + qE) - IE, tC.add(UE), lE());
            return qE > uE
          }), ME), qE > 0
        },
        JE = (EE, mE) => !!oE(mE) && (qE.current = EE.pointerId, !0),
        TE = (EE, mE) => {
          var OE;
          const {
            draggedInfoRef: lE,
            specialItemRef: DE,
            click: IE
          } = XE.current, cE = function(EE) {
            return (0, kE.p)(EE) && void 0 !== EE.pointerId && !(0, kE.w)(EE)
          }(EE);
          if (qE.current = null, CE.current && (mI(EE) || cE)) return void(cE && (qE.current = EE.pointerId));
          if (!mI(EE) && !cE || mE < 0 || pE.current) return uE.current = null, UE.current.forget(), void IE(EE, mE);
          const LE = uE.current;
          uE.current = null;
          const ME = cE && 0 === EE.button ? {
              pointerId: EE.pointerId,
              idx: mE,
              x: EE.clientX,
              y: EE.clientY,
              timeStamp: EE.timeStamp
            } : null,
            eE = null !== ME && UE.current.take(ME);
          ME || UE.current.forget();
          const AE = !cE && 0 === EE.button && (null === LE || void 0 === LE ? void 0 : LE.idx) === mE && EE.timeStamp - LE.timeStamp <= 300,
            TE = lE.current;
          if (eE && (null === TE || void 0 === TE ? void 0 : TE.idx) === mE && JE(EE, mE)) return;
          if (TE && (cE ? 0 === EE.button : 0 === EE.button || 2 === EE.button) && null !== ZC(aC(), TE, mE, DE.current)) return void PE({
            pointerId: EE.pointerId,
            button: EE.button,
            mode: 0 === EE.button ? "even" : "one",
            slots: [mE],
            press: EE,
            touch: cE,
            tq: AE
          });
          if (AE && oE(mE)) return;
          IE(EE, mE);
          const yE = !TE && (null === (OE = lE.current) || void 0 === OE ? void 0 : OE.idx) === mE;
          if (!cE && yE && 0 === EE.button && (uE.current = {
              idx: mE,
              timeStamp: EE.timeStamp
            }), ME && yE) {
            if (eE && JE(EE, mE)) return;
            UE.current.zI(ME)
          }
        },
        yE = (0, OE.useRef)(TE);
      yE.current = TE;
      const bE = (0, OE.useCallback)(((EE, mE) => {
        yE.current(EE, mE)
      }), []);
      (0, OE.useEffect)((() => {
        if (!mE) return;
        const EE = UE.current,
          XE = mE => {
            var XE;
            const uE = null === (XE = document.elementFromPoint(mE.clientX, mE.clientY)) || void 0 === XE ? void 0 : XE.closest("[data-inven-idx]");
            EE.lift(mE.pointerId, mE.clientX, mE.clientY, uE ? parseInt(uE.getAttribute("data-inven-idx")) : NaN)
          },
          uE = () => {
            EE.forget()
          };
        return document.addEventListener("pointerup", XE, !0), document.addEventListener("pointercancel", uE, !0), () => {
          document.removeEventListener("pointerup", XE, !0), document.removeEventListener("pointercancel", uE, !0)
        }
      }), [mE]), (0, OE.useEffect)((() => (mE || (cE(), eE(), uE.current = null, UE.current.forget()), () => {
        cE(), eE()
      })), [mE, cE, eE]);
      const HE = (0, OE.useCallback)((() => null !== pE.current || null !== CE.current), []),
        hE = (0, OE.useCallback)((EE => qE.current === EE), []);
      return {
        slotPress: bE,
        spreadPending: HE,
        consumeSpreadRelease: (0, OE.useCallback)((EE => {
          const mE = qE.current === EE;
          return mE && (qE.current = null), mE
        }), []),
        touchPressConsumed: hE
      }
    }

    function pI() {
      return LE.gameBridge.latest("inventory")
    }

    function lI(EE, mE, XE) {
      return LE.gameBridge.send("removeInventoryItem", {
        slot: EE,
        amount: mE,
        drop: XE
      })
    }

    function UI(EE) {
      return (0, kE.g)(EE, LE.gameBridge.latest("itemInfo"), LE.gameBridge.latest("stationItems").enchantable)
    }

    function DI(EE) {
      let {
        show: mE,
        close: XE,
        canCraft: uE,
        variation: pE,
        inventoryItemsMoveable: lE,
        setCraftFlyAnims: UE
      } = EE;
      (0, VE.k)("itemInfo");
      const [DE, qE] = (0, OE.useState)(null), [CE, IE] = (0, OE.useState)(null), [cE, ME] = (0, OE.useState)(!1), eE = (0, OE.useRef)(null), AE = (0, OE.useRef)(null), PE = (0, OE.useRef)(null), oE = (0, OE.useRef)(null), [JE, TE] = (0, OE.useReducer)((EE => EE + 1), 0), yE = (0, OE.useCallback)((() => {
        mE && TE()
      }), [mE, TE]), bE = (0, OE.useCallback)((() => {
        AE.current = null, NE.current = null, yE()
      }), [yE]), HE = (0, OE.useCallback)(((EE, mE) => {
        UE((XE => XE.map((XE => "ingredient" === XE.kind ? XE : XE.yC === EE ? {
          ...XE,
          yC: mE,
          to: (0, kE.e)(mE)
        } : XE.yC === mE ? {
          ...XE,
          yC: EE,
          to: (0, kE.e)(EE)
        } : XE))))
      }), [UE]), hE = (0, OE.useCallback)(((EE, mE) => {
        const XE = vE.current;
        if (XE.x = EE, XE.y = mE, eE.current) !nE.current.isTouch || nE.current.itemBeingDragged && !NE.current ? (eE.current.style.transform = FC(eE.current, XE.x, XE.y), ME(nE.current.isTouch && !NE.current)) : (eE.current.style.transform = wC(eE.current), ME(!0));
        else if (oE.current) {
          const XE = oE.current;
          let uE = EE + 10,
            OE = mE + 10;
          const pE = XE.offsetWidth,
            lE = XE.offsetHeight;
          uE + pE > window.innerWidth && (uE = EE - pE - 10), OE + lE > window.innerHeight && (OE = mE - lE - 10), uE < 0 && (uE = 0), OE < 0 && (OE = 0), oE.current.style.transform = `translate(${uE}px, ${OE}px)`
        }
      }), []), jE = (0, OE.useCallback)((EE => (mE, XE, uE) => {
        if (qE(mE && void 0 !== EE ? EE : null), mE) {
          if (void 0 === EE && !XE) return void
          function(EE, mE) {
            const XE = new Date;
            console.error(`${XE.getUTCHours()}:${XE.getUTCMinutes()}:${XE.getUTCSeconds()}`, EE, mE, null === mE || void 0 === mE ? void 0 : mE.stack), BC.includes(null === mE || void 0 === mE ? void 0 : mE.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, iC.d)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${mE.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, RC.logError)("warning", `${EE}\n ${mE} "\n" ${null===mE||void 0===mE?void 0:mE.stack}`);
            const uE = EE + mE + (null === mE || void 0 === mE ? void 0 : mE.stack);
            uE in fC || ((0, RC.logError)("error", `${EE}\n ${mE} "\n" ${null===mE||void 0===mE?void 0:mE.stack}`), fC[uE] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== EE) {
            var OE;
            const mE = pI();
            let XE;
            if (XE = EE === YE ? PE.current ? (0, kE.k)(mE, PE.current.idx) : null : (0, kE.k)(mE, EE), !XE) return void IE(null);
            if ((null === (OE = PE.current) || void 0 === OE ? void 0 : OE.idx) === EE) {
              if (0 === (0, kE.d)(XE) - PE.current.amount) return void IE(null)
            }
            IE(UI(XE))
          } else IE({
            name: XE.name,
            desc: XE.desc,
            fontStyle: "normal"
          })
        } else IE(null);
        uE && setTimeout((() => {
          hE(uE.pageX, uE.pageY)
        }), 0)
      }), [hE]), zE = vC(jE), QE = (0, OE.useCallback)(((EE, mE) => {
        const XE = LE.gameBridge.send("moveInventoryItem", {
          from: AE.current.idx,
          to: EE,
          amount: mE
        });
        return XE ? (AE.current.amount -= mE, AE.current.amount <= 0 && bE()) : console.error("moveInventoryItem failed"), XE
      }), [bE]), SE = (0, OE.useCallback)(((EE, mE) => {
        const XE = PE.current,
          uE = null === XE || void 0 === XE ? void 0 : XE.idx;
        XE && (XE.idx = function(EE, mE, XE) {
          return EE === mE ? XE : EE === XE ? mE : EE
        }(uE, EE, mE));
        const OE = LE.gameBridge.send("swapInventorySlots", {
          a: EE,
          b: mE
        });
        return OE ? HE(EE, mE) : XE && (XE.idx = uE), OE
      }), [HE]), iE = (0, OE.useCallback)(((EE, mE, XE, uE) => {
        const OE = LE.gameBridge.send("quickMoveInventoryItem", {
          slot: XE,
          start: EE,
          end: mE,
          amount: uE
        });
        null !== OE && HE(XE, OE)
      }), [HE]), sE = (0, OE.useCallback)(((EE, mE) => {
        var OE;
        ((EE, mE, XE) => {
          const uE = EE - (XE - bC.e.length);
          return !(!mE || uE < 0 || uE >= bC.e.length) && (0, GE.mb)(mE) !== bC.e[uE]
        })(mE, null === (OE = AE.current) || void 0 === OE ? void 0 : OE.name, pI().player.length) || (gC({
          e: EE,
          idx: mE,
          readInventory: pI,
          itemInfo: LE.gameBridge.latest("itemInfo"),
          draggedInfoRef: AE,
          specialItemRef: PE,
          moveAmtIntoSlot: QE,
          swapSlots: SE,
          moveIntoSlots: iE,
          removeItem: lI,
          removeDraggedInfoRef: bE,
          close: XE,
          canCraft: uE,
          variation: pE
        }), yE())
      }), [uE, XE, QE, iE, bE, SE, pE, yE]), RE = {
        show: mE,
        draggedInfoRef: AE,
        specialItemRef: PE,
        click: sE,
        itemsMoveable: lE,
        moveAmtIntoSlot: QE
      }, {
        slotPress: BE,
        spreadPending: fE,
        consumeSpreadRelease: KE,
        touchPressConsumed: gE
      } = OI({
        ...RE,
        rerender: yE
      }), WE = (0, OE.useRef)(0), xE = (0, OE.useRef)(null), NE = (0, OE.useRef)(null), FE = (0, OE.useRef)(null), wE = (0, OE.useRef)(new Set), vE = (0, OE.useRef)({
        x: 0,
        y: 0
      }), nE = (0, OE.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), rE = (0, OE.useCallback)((() => (FE.current = null, nE.current.itemBeingDragged = !1, clearTimeout(xE.current), !!NE.current && (NE.current = null, yE(), !0))), [yE]);
      (0, OE.useEffect)((() => {
        rE(), wE.current.clear()
      }), [mE]);
      const ZE = EE => void 0 !== EE && (wE.current.has(EE) || null !== FE.current && EE !== FE.current),
        dE = EE => {
          nE.current.isTouch = (0, kE.p)(EE)
        },
        aE = vC((0, OE.useCallback)((EE => mE => {
          const uE = (0, kE.p)(mE);
          if (uE || hE(mE.pageX, mE.pageY), lE)
            if (ZE(mE.pointerId)) void 0 !== mE.pointerId && wE.current.add(mE.pointerId);
            else {
              if (dE(mE), uE) {
                WE.current = mE.timeStamp, nE.current.itemBeingDragged = !0, FE.current = mE.pointerId;
                const XE = (0, kE.k)(pI(), EE);
                if (XE && XE.amount && XE.amount > 0) {
                  const XE = mE.pageX,
                    uE = mE.pageY,
                    OE = vE.current.x,
                    pE = vE.current.y;
                  clearTimeout(xE.current), xE.current = setTimeout((() => {
                    if (AE.current && AE.current.idx === EE && (Math.abs(XE - vE.current.x) < 20 && Math.abs(uE - vE.current.y) < 20 || OE === vE.current.x && pE === vE.current.y) && nE.current.itemBeingDragged && !fE() && !gE(mE.pointerId)) {
                      const EE = pI(),
                        XE = EE.creative && !EE.chest && AE.current.idx >= Tq.f.numInvenSlots && null !== (0, kE.k)(EE, AE.current.idx).amount ? Tq.f.maxItemStackSize : AE.current.amount;
                      NE.current = {
                        initTouchX: mE.pageX,
                        initTouchY: mE.pageY,
                        maxAmount: XE
                      }, AE.current.amount = Math.ceil(AE.current.amount / 2), eE.current.style.transform = wC(eE.current), ME(!0), yE()
                    }
                  }), 500)
                }
              }
              BE(mE, EE)
            }
          else - 1 === EE && (0, kE.o)(mE) && XE()
        }), [hE, sE, BE, fE, gE, lE, XE, yE])),
        tE = vC((0, OE.useCallback)((EE => EE => {
          if (ZE(EE.pointerId)) return;
          const mE = (0, kE.p)(EE);
          if (dE(EE), rE()) return;
          const XE = mE && KE(EE.pointerId);
          if (mE && !XE && lE && AE.current && EE.timeStamp - WE.current > 150) {
            const mE = document.elementFromPoint(EE.clientX, EE.clientY);
            if (null !== mE) {
              const XE = mE.getAttribute("data-inven-idx");
              null !== XE ? sE(EE, parseInt(XE)) : mE.classList.contains("InventoryBackgroundScreen") && sE(EE, -1)
            }
          }
          hE(EE.pageX, EE.pageY)
        }), [hE, sE, rE, KE, lE]));
      (0, OE.useEffect)((() => {
        let EE;
        const XE = ["pointerup", "pointercancel"],
          uE = EE => {
            wE.current.has(EE.pointerId) ? setTimeout((() => {
              wE.current.delete(EE.pointerId)
            }), 0) : EE.pointerId === FE.current && setTimeout((() => {
              FE.current === EE.pointerId && rE()
            }), 0)
          };
        if (mE) {
          for (const EE of XE) document.addEventListener(EE, uE, !0);
          if (!nE.current.isTouch) {
            const EE = vE.current;
            hE(EE.x, EE.y)
          }
          EE = EE => {
            EE.preventDefault(), ZE(EE.pointerId) || (dE(EE), hE(EE.pageX, EE.pageY), NE.current && EE.pointerId === FE.current && (EE => {
              if (!AE.current) return NE.current = null, void yE();
              const {
                initTouchX: mE,
                maxAmount: XE
              } = NE.current, uE = (EE.pageX - mE) * NE.current.maxAmount / 160, OE = Math.ceil(XE / 2) + Math.ceil(uE);
              AE.current.amount = Math.min(XE, Math.max(1, OE)), yE()
            })(EE))
          }, document.addEventListener("pointermove", EE, !0)
        }
        return () => {
          document.removeEventListener("pointermove", EE, !0);
          for (const EE of XE) document.removeEventListener(EE, uE, !0)
        }
      }));
      const Em = (0, OE.useCallback)((() => {
          const EE = AE.current;
          if (EE) {
            const mE = EI(EE, (0, kE.k)(pI(), EE.idx), PE.current);
            null === mE ? bE() : EE.amount = mE
          }
        }), [bE]),
        mm = (0, OE.useCallback)((() => {
          const EE = AE.current;
          if (EE) {
            const mE = (0, kE.k)(pI(), EE.idx);
            GC(EE, mE) && (EE.attributes = mE.attributes)
          }
        }), []);
      return {
        draggedDomRef: eE,
        draggedInfoRef: AE,
        specialItemRef: PE,
        hoverInfoDomRef: oE,
        longHoldSplitInfoRef: NE,
        currHoveredIdx: DE,
        currHoveredDisplayInfo: CE,
        displayDraggedItemName: cE,
        forceRerenderIfVisible: yE,
        removeDraggedInfoRef: bE,
        checkDraggedItemConsistencyWithInven: Em,
        refreshDraggedAttributes: mm,
        swapSlots: SE,
        getPointerDownForIdx: aE,
        getPointerUpForIdx: tE,
        getSetHovering: zE,
        setCurrHoveredDisplayInfo: IE,
        moveFollowerTo: hE
      }
    }
    class qI {
      constructor(EE) {
        this.snapshot = [], this.newSlots = new Set, this.update(EE, !1)
      }
      update(EE, mE) {
        const XE = EE.map((EE => {
          var mE;
          return EE ? {
            name: EE.name,
            amount: null !== (mE = EE.amount) && void 0 !== mE ? mE : 1
          } : null
        }));
        XE.forEach(((EE, XE) => {
          const uE = this.snapshot[XE],
            OE = (null === EE || void 0 === EE ? void 0 : EE.name) !== (null === uE || void 0 === uE ? void 0 : uE.name);
          (!EE || OE || EE.amount < uE.amount) && this.newSlots.delete(XE), mE && EE && (OE || EE.amount > uE.amount) && this.newSlots.add(XE)
        })), this.snapshot = XE
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(EE) {
        return this.newSlots.has(EE)
      }
    }
    const CI = (EE, mE, XE) => ({
        button: mE,
        shiftKey: XE,
        pageX: EE.clientX,
        pageY: EE.clientY,
        clientX: EE.clientX,
        clientY: EE.clientY,
        pointerType: "mouse"
      }),
      II = EE => {
        const mE = (0, OE.useRef)(EE);
        mE.current = EE, (0, OE.useEffect)((() => {
          if (!EE.show) return;
          const XE = (EE, XE, uE, OE) => {
              const {
                getPointerDownForIdx: pE,
                getPointerUpForIdx: lE
              } = mE.current;
              pE(EE)(CI(XE, uE, OE)), lE(EE)(CI(XE, uE, OE))
            },
            uE = {
              primary: (EE, mE) => {
                XE(EE, mE, 0, !1)
              },
              secondary: (EE, mE) => {
                XE(EE, mE, 2, !1)
              },
              quickMove: (EE, mE) => {
                XE(EE, mE, 0, !0)
              },
              dropHeld: (EE, XE) => {
                mE.current.getPointerDownForIdx(-1)(CI(XE, EE ? 0 : 2, !1))
              },
              dropSlot: (EE, XE) => {
                mE.current.dropFromIdx(EE, XE)
              },
              swapWithHotbar: (EE, XE) => {
                mE.current.swapWithHotbar(EE, XE)
              },
              cancel: () => {
                mE.current.removeDraggedInfoRef()
              },
              isHolding: () => !!mE.current.draggedInfoRef.current,
              hasItemAt: EE => {
                const {
                  draggedInfoRef: XE,
                  specialItemRef: uE
                } = mE.current;
                if (EE === YE) return !!uE.current;
                const OE = (0, kE.k)(LE.gameBridge.latest("inventory"), EE);
                return !!OE && ((EE, mE, XE) => dE(mE, XE.map((mE => ZE(mE, EE)))))(EE, (0, kE.d)(OE), [XE.current, uE.current]).shown
              },
              hover: (EE, XE) => {
                const {
                  moveFollowerTo: uE,
                  getSetHovering: OE
                } = mE.current;
                uE(XE.clientX, XE.clientY), OE(null !== EE && void 0 !== EE ? EE : void 0)(null !== EE, void 0, {
                  pageX: XE.clientX,
                  pageY: XE.clientY
                })
              },
              moveTo: EE => {
                mE.current.moveFollowerTo(EE.clientX, EE.clientY)
              },
              close: () => {
                mE.current.close()
              }
            };
          return (0, Cq.n)(uE)
        }), [EE.show])
      };

    function cI(EE, mE) {
      return !!EE.chest && !!(0, kE.k)(EE, mE) && kC(EE, mE)
    }

    function LI(EE, mE, XE) {
      const uE = EE.chest,
        OE = (0, kE.k)(EE, mE);
      if (!uE || !OE || !cI(EE, mE)) return null;
      if (XE) {
        const [XE, uE] = (0, kE.v)(EE, mE);
        return {
          kind: "push",
          slot: mE,
          start: XE,
          end: uE,
          amount: null === OE.amount ? null : 1
        }
      }
      if (null === OE.amount || OE.amount >= Tq.f.maxItemStackSize || (0, eC.d)(uE.type)) return null;
      const pE = EE.player.length,
        lE = mE < pE ? (UE = pE, (AC(DE = uE.numSlots) ? PC(DE) : Array.from({
          length: DE
        }, ((EE, mE) => mE))).reverse().map((EE => UE + EE))) : function(EE) {
          const mE = EE - bC.e.length,
            XE = [];
          for (let uE = 9; uE >= 0; uE--) XE.push(uE);
          for (let uE = 10; uE < mE; uE++) XE.push(uE);
          return XE
        }(pE);
      var UE, DE;
      const qE = lE.find((mE => {
        const XE = (0, kE.k)(EE, mE);
        return null !== XE && null !== XE.amount && XE.amount > 0 && KC(XE, OE)
      }));
      return void 0 === qE ? null : {
        kind: "pull",
        from: qE,
        to: mE
      }
    }
    class MI {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(EE, mE, XE, uE) {
        if (0 === EE) return 0;
        const OE = EE > 0 ? 1 : -1;
        let pE = null;
        const lE = Math.abs(EE) >= 1;
        return 1 === mE && lE ? (this.notchLines = Math.min(this.notchLines, Math.abs(EE)), pE = Math.abs(EE) / this.notchLines) : 0 !== mE && 1 !== mE && lE ? pE = Math.abs(EE) : 0 === mE && XE && XE % 120 === 0 && XE !== -3 * EE && (pE = Math.abs(XE) / 120), null !== pE ? OE * Math.min(10, Math.max(1, Math.round(pE))) : uE - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = uE, OE)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function eI(EE) {
      return "push" === EE.kind ? null !== LE.gameBridge.send("quickMoveInventoryItem", {
        slot: EE.slot,
        start: EE.start,
        end: EE.end,
        amount: EE.amount
      }) : LE.gameBridge.send("moveInventoryItem", {
        from: EE.from,
        to: EE.to,
        amount: 1
      })
    }

    function AI(EE) {
      let {
        show: mE,
        itemsMoveable: XE,
        draggedInfoRef: uE,
        specialItemRef: pE
      } = EE;
      const lE = (0, OE.useRef)(null);
      (0, OE.useEffect)((() => {
        if (!mE || !XE) return;
        lE.current ??= new MI;
        const EE = lE.current,
          OE = mE => {
            if (mE.shiftKey || mE.ctrlKey || mE.altKey || mE.metaKey || (0, Wq.p)(mE)) return;
            const XE = function(EE) {
              const mE = EE instanceof Element ? EE.closest("[data-inven-idx]") : null;
              return mE ? Number(mE.getAttribute("data-inven-idx")) : null
            }(mE.target);
            if (null === XE || !cI(LE.gameBridge.latest("inventory"), XE) || uE.current || pE.current) return void EE.reset();
            const OE = mE.deltaMode;
            if (0 === mE.deltaY) return;
            mE.preventDefault();
            const lE = mE.wheelDeltaY,
              UE = EE.take(mE.deltaY, OE, lE, mE.timeStamp);
            for (let EE = 0; EE < Math.abs(UE); EE++) {
              const EE = LI(LE.gameBridge.latest("inventory"), XE, UE > 0);
              if (!EE || !eI(EE)) break
            }
          };
        return window.addEventListener("wheel", OE, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", OE, {
            capture: !0
          })
        }
      }), [mE, XE, uE, pE])
    }
    var PI = XE(38901),
      oI = XE(4586),
      JI = XE(38912),
      TI = XE(41116),
      yI = XE(6498),
      bI = XE(38883);
    new URLSearchParams(window.location.search);
    const HI = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var hI = XE(42074);
    var jI = XE(1663),
      zI = XE(41261);
    let QI = 0;

    function SI(EE, mE) {
      (0, OE.useEffect)((() => EE ? function(EE) {
        const mE = performance.now(),
          XE = (0, TI.j)();
        let uE = !1;
        const OE = () => {
            var OE;
            if (uE) return;
            uE = !0, document.removeEventListener("visibilitychange", pE);
            const lE = XE(),
              UE = performance.now() - mE;
            if (UE < 1e3 || QI >= 10) return;
            QI++;
            const DE = UE / 1e3;
            (0, jI.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * DE) / 10,
              draws: lE.draws,
              draws_per_s: Math.round(lE.draws / DE * 10) / 10,
              draw_ms: 0 === lE.draws ? 0 : Math.round(lE.costMs / lE.draws * 100) / 100,
              draw_max_ms: Math.round(100 * lE.maxMs) / 100,
              main_ms_per_s: Math.round(lE.costMs / DE * 10) / 10
            }, {
              mode: EE,
              backend: null !== (OE = (0, zI.M)()) && void 0 !== OE ? OE : "none",
              cost: "pass"
            })
          },
          pE = () => {
            "hidden" === document.visibilityState && OE()
          };
        return document.addEventListener("visibilitychange", pE), OE
      }(mE) : void 0), [EE, mE])
    }
    var iI = XE(4491);
    const sI = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Mm.b}`,
      RI = ".EffectInfosWrapper, .ChatIcons",
      BI = {
        height: 0,
        top: 0
      };

    function fI(EE) {
      let {
        show: mE
      } = EE;
      const XE = (0, OE.useRef)(null),
        {
          isTouchScreen: uE
        } = (0, oE.m)(["isTouchScreen"]),
        {
          height: pE,
          top: UE
        } = function(EE, mE, XE) {
          const [uE, pE] = (0, OE.useState)(BI), lE = (0, OE.useCallback)((EE => {
            (0, QX.flushSync)((() => {
              pE((mE => mE.height === EE.height && mE.top === EE.top ? mE : EE))
            }))
          }), []);
          return (0, OE.useLayoutEffect)((() => {
            var uE;
            const OE = null === (uE = EE.current) || void 0 === uE ? void 0 : uE.parentElement,
              pE = null === OE || void 0 === OE ? void 0 : OE.querySelector(".InvenBody"),
              UE = null === OE || void 0 === OE ? void 0 : OE.closest(".EntireInventoryWrapper");
            if (!OE || !(pE instanceof HTMLElement) || !(UE instanceof HTMLElement)) return;
            const DE = () => {
                if ("column" === getComputedStyle(pE).flexDirection) return void lE(BI);
                const EE = OE.getBoundingClientRect().left,
                  mE = pE.getBoundingClientRect(),
                  uE = UE.getBoundingClientRect().left + (parseFloat(getComputedStyle(UE).paddingLeft) || 0),
                  DE = XE ? function() {
                    const EE = document.querySelector(".InGameHeaderAndChat");
                    if (!(EE instanceof HTMLElement) || null === EE.querySelector(".Chat")) return null;
                    const mE = EE.getBoundingClientRect();
                    if (0 === mE.width) return null;
                    const XE = parseFloat(getComputedStyle(EE).maxHeight),
                      uE = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      OE = Number.isFinite(XE) ? XE : Math.min(22 * uE, .4 * window.innerHeight);
                    return {
                      floor: mE.top + OE,
                      right: mE.right
                    }
                  }() : null,
                  qE = OE.getBoundingClientRect().top,
                  CE = XE => {
                    const uE = EE - bI.f - XE * yI.d,
                      OE = null !== DE && DE.right > uE ? DE.floor : -1 / 0,
                      pE = Math.ceil(Math.max(mE.top + (mE.height - XE * (1 - bI.d)) / 2, OE) - qE);
                    return {
                      top: pE,
                      height: Math.min(XE, Math.floor((mE.bottom - qE - pE) / (1 - bI.d)))
                    }
                  },
                  IE = (0, bI.v)(EE - uE, mE.height);
                if (0 === IE) return void lE(BI);
                const cE = mE.top + (mE.height - IE * (1 - bI.d)) / 2,
                  LE = null !== DE && DE.floor > cE ? mE.bottom : cE + IE * (1 - bI.d);
                let ME = uE;
                for (const XE of document.querySelectorAll(sI)) {
                  const mE = XE.getBoundingClientRect();
                  mE.width > 0 && mE.height > 0 && mE.left < EE && mE.top < LE && mE.bottom > cE && "visible" === getComputedStyle(XE).visibility && (ME = Math.max(ME, mE.right))
                }
                const eE = (0, bI.v)(EE - ME, mE.height);
                let AE = CE(eE);
                if (null !== DE) {
                  const mE = CE(Math.min(eE, Math.floor((EE - bI.f - DE.right) / yI.d)));
                  AE = mE.height >= AE.height ? mE : AE
                }
                lE(AE.height < bI.j ? BI : AE)
              },
              qE = new ResizeObserver(DE);
            qE.observe(OE), qE.observe(pE), qE.observe(UE);
            for (const EE of document.querySelectorAll(RI)) qE.observe(EE);
            const CE = document.querySelector(".TopLeftElements");
            mE && XE && null !== CE && qE.observe(CE);
            const IE = new MutationObserver(DE),
              cE = document.querySelector(".InGameUi");
            return null !== cE && IE.observe(cE, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              qE.disconnect(), IE.disconnect()
            }
          }), [EE, mE, XE, lE]), uE
        }(XE, mE, !uE),
        DE = pE > 0,
        qE = mE && DE,
        [IE, cE] = (0, OE.useState)((() => (0, bI.n)(KI(LE.gameBridge.latest("inventory").player)))),
        {
          rig: ME,
          warmed: AE,
          wornNow: PE
        } = function(EE, mE, XE, uE) {
          var pE;
          const lE = (0, OE.useRef)(null),
            [UE, DE] = (0, OE.useState)(!1),
            [qE, CE] = (0, OE.useState)(!1),
            IE = (0, eE.h)(),
            {
              userContext: cE
            } = (0, wO.d)(),
            ME = (0, VE.j)("players", (EE => {
              var mE, XE;
              const uE = null === EE.localId ? null : null !== (mE = null === (XE = EE.byId[EE.localId]) || void 0 === XE ? void 0 : XE.cosmetics) && void 0 !== mE ? mE : null;
              return null === uE ? null : JSON.stringify(uE)
            })),
            AE = (0, OE.useMemo)((() => ({
              ...null === ME ? cE.getPlayerCosmetics() : JSON.parse(ME),
              ...HI.wear
            })), [ME, cE]),
            PE = (0, OE.useRef)(AE),
            oE = (0, OE.useRef)(new Map),
            JE = (0, OE.useCallback)((() => {
              const EE = lE.current;
              if (null !== EE)
                for (const XE of Oq.y) {
                  var mE;
                  const uE = null !== (mE = PE.current[XE]) && void 0 !== mE ? mE : (0, oI.d)(XE);
                  oE.current.get(XE) !== uE && (oE.current.set(XE, uE), EE.setCosmetic(XE, uE))
                }
            }), []);
          (0, OE.useEffect)((() => {
            if (!qE && XE) {
              if (!mE) return IE.whenShown((() => function(EE) {
                let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hI.c,
                  uE = 0,
                  OE = 0;
                const pE = () => {
                  const lE = XE();
                  null !== lE ? (OE ||= performance.now() + 9e4, uE = lE ? uE + 1 : 0, uE >= 4 || performance.now() >= OE ? EE() : mE = setTimeout(pE, 500)) : 0 === OE && EE()
                };
                return mE = setTimeout(pE, 6e3), () => {
                  clearTimeout(mE)
                }
              }((() => {
                CE(!0)
              }))));
              CE(!0)
            }
          }), [qE, XE, mE, IE]), (0, OE.useEffect)((() => {
            const mE = EE.current;
            if (!qE || null === mE) return;
            const XE = JI.h.openCharacter(mE, "player");
            lE.current = XE, XE.setStill(!0), oE.current.clear(), JE(), XE.setArmour(KI(LE.gameBridge.latest("inventory").player));
            const uE = (0, TI.q)();
            let OE = !1;
            const pE = XE.ready.then((() => {
              if (!OE) return Promise.all(Oq.y.map((EE => XE.untilDrawn(EE))))
            }));
            let UE;
            const CE = new Promise((EE => {
              UE = setTimeout(EE, 1e4)
            }));
            return Promise.race([pE, CE]).catch((EE => {
              console.warn("[inventory-character] the character couldn't draw", EE)
            })).finally((() => {
              uE(), OE || DE(!0)
            })), () => {
              OE = !0, clearTimeout(UE), uE(), lE.current = null, XE.close()
            }
          }), [qE, EE, JE]), (0, OE.useEffect)((() => {
            PE.current = AE;
            const EE = lE.current;
            if (null === EE) return;
            if (JE(), !mE) return void EE.setParked(UE);
            let XE = requestAnimationFrame((() => {
              XE = requestAnimationFrame((() => {
                EE.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(XE)
            }
          }), [mE, UE, AE, JE]);
          const TE = null !== (pE = HI.fps) && void 0 !== pE ? pE : bI.c,
            yE = "still" === TE ? null : TE,
            bE = (0, bI.y)(uE, (0, bI.A)(AE), null === yE),
            HE = "still" !== bE;
          return (0, OE.useEffect)((() => {
            const EE = lE.current;
            if (!qE || null === EE || !HE || null === yE) return;
            EE.setStill(!1);
            const XE = mE && yE > 0 ? (0, TI.q)(yE, {
              costAware: HI.costAware
            }) : void 0;
            return () => {
              null === XE || void 0 === XE || XE(), EE.setStill(!0)
            }
          }), [qE, mE, HE, yE]), SI(qE && mE, bE), (0, OE.useEffect)((() => {
            const mE = EE.current;
            if (!qE || null === mE) return;
            const XE = new ResizeObserver((EE => {
              let [mE] = EE;
              const {
                width: XE,
                height: uE
              } = mE.contentRect;
              var OE;
              XE > 0 && uE > 0 && (null === (OE = lE.current) || void 0 === OE || OE.resize(XE, uE))
            }));
            return XE.observe(mE), () => {
              XE.disconnect()
            }
          }), [qE, EE]), {
            rig: lE,
            warmed: UE,
            wornNow: AE
          }
        }(XE, qE, DE, IE),
        JE = qE && !AE;
      (0, VE.e)("inventory", (EE => {
        var mE;
        let {
          player: XE
        } = EE;
        const uE = KI(XE);
        null === (mE = ME.current) || void 0 === mE || mE.setArmour(uE), cE((0, bI.n)(uE))
      }));
      const TE = Math.round(pE * yI.d);
      return (0, CE.jsx)("div", {
        ref: XE,
        className: lE()("InventoryCharacter", {
          InventoryCharacterHidden: !qE,
          InventoryCharacterLoading: JE
        }),
        style: {
          height: pE,
          width: TE,
          right: `calc(100% + ${bI.f}px)`,
          top: UE
        },
        "aria-hidden": !0,
        children: JE && (0, CE.jsx)(iI.e, {
          outfit: PE
        })
      })
    }

    function KI(EE) {
      var mE;
      return null !== (mE = function(EE) {
        const mE = HI.armour;
        return null === mE ? null : Uint32Array.from(bC.e, (XE => {
          const uE = EE(`${mE.material} ${XE}`);
          return void 0 === uE ? 0 : uE | mE.tier << 16
        }))
      }(Dl.c)) && void 0 !== mE ? mE : (0, bI.r)(EE, Dl.c)
    }
    const gI = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      WI = gI || "beside" === TU.b.inventory_character_v1;
    const xI = (0, OE.memo)((function(EE) {
      var mE;
      let {
        show: XE,
        onOpen: uE,
        onClose: pE,
        variation: UE
      } = EE;
      const qE = (0, OE.useRef)(null),
        IE = (0, OE.useRef)(null),
        cE = function(EE) {
          const [mE, XE] = (0, OE.useState)(!0), [uE, pE] = (0, OE.useState)(!1), lE = (0, OE.useRef)(null), UE = (0, OE.useRef)(null), DE = (0, JE.l)("_shield"), qE = (0, OE.useRef)(null), CE = (0, JE.l)("_health"), IE = (0, OE.useRef)(null);

          function cE(EE) {
            const mE = Date.now() + EE;
            mE < UE.current || (XE(!1), clearTimeout(lE.current), UE.current = mE, lE.current = setTimeout((() => {
              XE(!0)
            }), EE))
          }
          return (0, OE.useEffect)((() => {
            cE(Aq);
            const EE = Mq.e.subscribe("requestingPlayVideoAd", (() => {
              cE(Aq)
            }));
            return () => {
              clearTimeout(lE.current), Mq.e.unsubscribe(EE)
            }
          }), []), (0, OE.useEffect)((() => {
            (qE.current > DE || IE.current > CE) && cE(6e4), qE.current = DE, IE.current = CE
          }), [DE, CE]), (0, OE.useEffect)((() => {
            let mE = null;
            return EE ? mE = setTimeout((() => {
              pE(!0)
            }), 250) : pE(!1), () => {
              clearTimeout(mE)
            }
          }), [EE]), mE && uE
        }(XE);
      (0, DE.f)(qq.e, null);
      const ME = (0, qq.l)(),
        AE = ME.some((EE => EE.panel)),
        {
          userContext: PE
        } = (0, wO.d)(),
        TE = (0, VE.j)("inventory", (EE => {
          const mE = EE.chest;
          return null !== mE && (AC(mE.numSlots) || TC(mE, PE.whamm))
        })),
        yE = (0, PI.d)(XE),
        bE = (0, cq.e)(XE && yE),
        HE = (0, PI.d)(XE);
      (0, OE.useEffect)((() => {
        XE && (gI || (0, TU.f)("inventory_character_v1"))
      }), [XE]);
      const [hE, jE] = (0, OE.useState)([]), zE = (0, OE.useCallback)((EE => {
        jE((mE => mE.filter((mE => mE.id !== EE))))
      }), []), QE = (0, OE.useRef)(null), SE = (0, OE.useRef)(0), iE = (0, OE.useCallback)((() => {
        QE.current && (SE.current = QE.current.scrollTop), pE()
      }), [pE]), sE = (0, wE.j)(), RE = (0, JE.l)("inventoryItemsMoveable") && !sE, BE = (0, JE.l)("canCraft"), {
        clientEscMenuOptions: fE
      } = (0, oE.m)(["clientEscMenuOptions"]), KE = (0, OE.useRef)(null);
      KE.current || (KE.current = new qI(LE.gameBridge.latest("inventory").player));
      const gE = KE.current,
        {
          draggedDomRef: WE,
          draggedInfoRef: xE,
          specialItemRef: NE,
          hoverInfoDomRef: FE,
          longHoldSplitInfoRef: vE,
          currHoveredIdx: nE,
          currHoveredDisplayInfo: rE,
          displayDraggedItemName: ZE,
          forceRerenderIfVisible: dE,
          removeDraggedInfoRef: aE,
          checkDraggedItemConsistencyWithInven: tE,
          refreshDraggedAttributes: Em,
          swapSlots: mm,
          getPointerDownForIdx: Xm,
          getPointerUpForIdx: um,
          getSetHovering: Om,
          setCurrHoveredDisplayInfo: lm,
          moveFollowerTo: Dm
        } = DI({
          show: XE,
          close: iE,
          canCraft: BE,
          variation: UE,
          inventoryItemsMoveable: RE,
          setCraftFlyAnims: jE
        });
      (0, OE.useEffect)((() => {
        const EE = !XE && null !== LE.gameBridge.latest("inventory").chest;
        if (EE && LE.gameBridge.send("closeChest", null), XE || (gE.clearMarks(), Om(null)(!1)), EE) {
          Lq.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [XE]), (0, VE.e)("chestToggled", (EE => {
        if (EE ? uE() : XE && iE(), EE) {
          Lq.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const qm = (0, eE.h)(),
        Cm = (0, OE.useRef)(!1);
      (0, VE.e)("inventory", (EE => {
        let {
          player: mE
        } = EE;
        const uE = (0, wE.d)();
        var OE, pE, lE;
        (uE && !Cm.current && gE.clearMarks(), gE.update(mE, !XE && qm.shown && !uE && !Cm.current), Cm.current = uE, NE.current) && (NE.current = (pE = NE.current, lE = null !== (OE = mE[NE.current.idx]) && void 0 !== OE ? OE : null, GC(pE, lE) ? (pE.attributes = lE.attributes, null !== lE.amount && pE.amount > lE.amount && (pE.amount = lE.amount), pE) : null));
        Em(), null !== nE && Om(nE)(!0), dE()
      })), (0, OE.useEffect)((() => (LE.gameBridge.send("setInventoryOpen", XE), () => {
        LE.gameBridge.send("setInventoryOpen", !1)
      })), [XE]);
      const Im = (EE, mE) => {
        if (sE) return;
        if (EE === YE) return void(EE => {
          const mE = NE.current;
          if (!mE || null === (0, kE.k)(LE.gameBridge.latest("inventory"), mE.idx)) return;
          const XE = EE ? Math.max(mE.amount, 1) : 1,
            uE = mE.amount - XE;
          if (!LE.gameBridge.send("removeInventoryItem", {
              slot: mE.idx,
              amount: XE,
              drop: !0
            })) return;
          const OE = NE.current;
          OE && (OE.amount = Math.min(OE.amount, uE), OE.amount <= 0 && (NE.current = null)), dE()
        })(mE);
        const XE = null === EE ? null : (0, kE.k)(LE.gameBridge.latest("inventory"), EE);
        if (null !== XE) {
          var uE, OE, pE;
          const lE = mE && null !== (uE = XE.amount) && void 0 !== uE ? uE : 1;
          LE.gameBridge.send("removeInventoryItem", {
            slot: EE,
            amount: lE,
            drop: !0
          }), EE === (null === (OE = xE.current) || void 0 === OE ? void 0 : OE.idx) && (xE.current.amount -= lE, xE.current.amount <= 0 && aE(), dE()), EE === (null === (pE = NE.current) || void 0 === pE ? void 0 : pE.idx) && (NE.current = null, dE())
        }
      };
      (0, VE.e)("inventoryDropRequested", (EE => {
        XE && nE !== YE && Im(nE, EE)
      }));
      const cm = (EE, mE) => {
        if (!RE) return;
        let XE = mE;
        if (mE === YE) {
          if (!NE.current) return;
          XE = NE.current.idx
        }
        const uE = mm(EE, XE);
        if (uE && xE.current && (xE.current.idx === XE ? xE.current.idx = EE : xE.current.idx === EE && (xE.current.idx = XE)), uE && mE === YE) {
          const EE = (0, kE.k)(LE.gameBridge.latest("inventory"), XE);
          NE.current = EE ? {
            idx: XE,
            name: EE.name,
            attributes: EE.attributes,
            amount: (0, kE.d)(EE)
          } : null
        }
        dE()
      };
      (0, VE.e)("numberKeyPressed", (EE => {
        null !== nE && XE && cm(EE - 1, nE)
      })), (0, OE.useEffect)((() => {
        XE || (NE.current = null, aE(), lm(null))
      }), [XE, aE, lm, NE]), (0, OE.useEffect)((() => {
        sE && (NE.current = null, aE())
      }), [sE, aE, NE]);
      const Lm = NE.current;
      (0, OE.useEffect)((() => {
        nE === YE && Om(YE)(!0)
      }), [Lm, nE, Om]);
      const Mm = () => {
        tE(), Em(), dE()
      };
      (0, VE.e)("chestRefreshed", Mm), (0, VE.e)("inventorySynced", Mm);
      const [em, Am] = (0, OE.useState)(new Map), Pm = null !== (mE = em.get(UE)) && void 0 !== mE ? mE : null, om = (EE, mE) => {
        Am((XE => {
          const uE = XE.get(EE);
          return uE && uE.name === mE.name && uE.nC === mE.nC ? XE : new Map(XE).set(EE, mE)
        }))
      };
      (0, DE.c)("craftingRecipesEdited", (() => {
        dE()
      })), (0, DE.c)(Gq.c, (EE => {
        let {
          variation: mE,
          itemName: XE
        } = EE;
        om(mE, {
          name: XE,
          nC: 0
        })
      }));
      const [Jm, Tm] = (0, OE.useState)(null), [ym, bm] = (0, OE.useState)(null);
      (0, VE.e)("enchantingTableOpened", (EE => {
        let {
          position: mE,
          blockName: XE
        } = EE;
        Tm(mE), bm(XE)
      }));
      const [Hm, hm] = (0, OE.useState)(""), [jm, zm] = (0, OE.useState)(null);
      (0, OE.useEffect)((() => {
        XE && QE.current && (QE.current.scrollTop = SE.current)
      }), [XE]);
      return AI({
        show: XE,
        itemsMoveable: RE,
        draggedInfoRef: xE,
        specialItemRef: NE
      }), II({
        show: XE,
        close: iE,
        draggedInfoRef: xE,
        specialItemRef: NE,
        getPointerDownForIdx: Xm,
        getPointerUpForIdx: um,
        getSetHovering: Om,
        moveFollowerTo: Dm,
        removeDraggedInfoRef: aE,
        dropFromIdx: Im,
        swapWithHotbar: cm
      }), (0, OE.useEffect)((() => {
        fm({
          draggedInfo: xE.current,
          specialItemInfo: NE.current,
          setHovered: Om,
          pointerDown: Xm,
          pointerUp: um,
          variation: BE ? UE : void 0,
          craftFlyAnims: hE
        })
      })), (0, OE.useEffect)((() => Km), []), (0, CE.jsxs)(zO.e, {
        show: XE,
        style: {
          touchAction: XE ? "none" : void 0
        },
        children: [xE.current && (0, CE.jsx)(Pq, {
          draggedInfo: xE.current,
          toAddRef: WE
        }), xE.current && ZE && (0, CE.jsx)(oq, {
          className: "DraggedInvenItemName",
          displayInfo: UI(xE.current),
          domRef: null
        }), !xE.current && rE && (0, CE.jsx)(oq, {
          displayInfo: rE,
          domRef: FE
        }), vE.current && xE.current && (0, CE.jsx)(Jq, {
          info: vE.current,
          draggedInfo: xE.current
        }), hE.map((EE => (0, CE.jsx)(Um, {
          anim: EE,
          onComplete: zE
        }, EE.id))), (0, CE.jsx)(TO.b, {
          show: XE,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: iE,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Xm(-1),
          pointerUp: um(-1),
          doGameplayStartStopOnShow: !0
        }), yE && (0, CE.jsxs)("div", {
          ref: bE,
          className: "EntireInventoryWrapper",
          children: [(0, CE.jsx)("div", {
            ref: qE,
            className: "InventoryAdOuter",
            children: (0, ZO.l)() && (0, CE.jsx)(HO.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: qE
              },
              verticalAlign: "start",
              showing: XE && cE,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, CE.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, CE.jsxs)("div", {
              className: lE()("Inventory", {
                WithGameButtons: ME.length > 0,
                WithPanelButtons: AE,
                WideChestOpen: TE
              }),
              children: [(0, CE.jsx)("div", {
                className: "InventoryFiller"
              }), (0, CE.jsx)(Iq, {
                show: XE,
                buttons: ME
              }), (0, CE.jsxs)("div", {
                className: "InvenBody",
                children: [(0, CE.jsx)(yC, {
                  variation: UE,
                  canCraft: BE,
                  show: XE,
                  creativeMounted: HE,
                  specialItemRef: NE,
                  draggedInfo: xE.current,
                  getSetHovering: Om,
                  getPointerDownForIdx: Xm,
                  getPointerUpForIdx: um,
                  enchantingTablePosition: Jm,
                  enchantingTableBlockName: ym,
                  selectedCraftable: Pm,
                  dispatchSelectedCraftable: EE => {
                    om(UE, EE)
                  },
                  creativeScrollDiv: QE,
                  creativeSearchVal: Hm,
                  setCreativeSearchVal: hm,
                  creativeCategory: jm,
                  setCreativeCategory: zm,
                  onCraft: function(EE, mE) {
                    let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (tE(), (EE || XE.length > 0) && jE((mE => {
                        const uE = [...mE],
                          OE = mE.filter((EE => "ingredient" === EE.kind)).length;
                        for (const EE of XE.slice(0, Math.max(0, 24 - OE))) uE.push({
                          id: pm(),
                          ...EE,
                          to: EE.to
                        });
                        return EE && uE.push({
                          id: pm(),
                          ...EE,
                          to: (0, kE.e)(EE.yC)
                        }), uE
                      })), null !== mE && RE) {
                      var uE;
                      const EE = LE.gameBridge.latest("inventory");
                      (0, GE.mb)(null === (uE = (0, kE.k)(EE, mE)) || void 0 === uE ? void 0 : uE.name) ? Xm(mE)({
                        button: 0,
                        shiftKey: !0
                      }): mm(mE, EE.selectedSlot)
                    }
                  }
                }), (0, CE.jsx)(SC, {
                  draggedInfo: xE.current,
                  specialItemInfo: NE.current,
                  craftFlyAnims: hE,
                  getSetHovering: Om,
                  getPointerDownForIdx: Xm,
                  getPointerUpForIdx: um,
                  variation: UE,
                  canCraft: BE,
                  isNewSlot: EE => fE.showNewItemIndicator && gE.isNew(EE)
                })]
              }), WI && (0, CE.jsx)(fI, {
                show: XE && !sE
              })]
            }), (0, CE.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, CE.jsx)("div", {
                ref: IE,
                className: "InventoryAd",
                children: (0, CE.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var NI = XE(1968);
    const FI = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        onOpen: XE,
        onClose: uE
      } = EE;
      const pE = (0, OE.useRef)(0),
        lE = () => (0, NI.j)() && !(0, NI.s)() && pE.current <= 2;
      mE = lE() && mE;
      const UE = () => {
        pE.current++, uE()
      };
      (0, DE.c)("ctrlCrouchWithoutFullscreen", (() => {
        lE() && XE()
      })), (0, DE.c)("displaymodeFullscreenChange", (EE => {
        mE && EE && UE()
      }));
      const qE = "crazygames" === BO.siteUsed;
      return (0, CE.jsx)(TO.b, {
        close: UE,
        escDoesExit: !0,
        show: mE,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, CE.jsxs)(bO.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, CE.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), qE && (0, CE.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, CE.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, CE.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!qE && (0, CE.jsx)(hO.o, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, NI.z)(), UE()
              },
              children: (0, CE.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, CE.jsx)(hO.P, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                UE()
              },
              children: (0, CE.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var wI = XE(5557),
      GI = XE(5576),
      vI = XE(5391),
      nI = XE(5513),
      VI = XE(6608),
      YI = XE(6613);

    function kI(EE, mE) {
      return (0, nI.k)(!0, EE, mE) ? () => {
        !async function(EE) {
          await vI.c.refresh();
          const {
            data: mE,
            failed: XE
          } = vI.c.getState();
          if (null === mE || XE) return;
          const uE = vI.c.getExclusion(EE);
          if ("blocked" === uE) return;
          const OE = null === uE;
          Ru.NotificationProvider.showCustomPopup({
            body: mE => {
              const XE = XE => ({
                text: VI.g[XE].text,
                onClick: () => {
                  mE(), (0, YI.f)(XE, EE, null)
                }
              });
              return (0, CE.jsx)(eU.k, {
                title: OE ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: EE
                  }
                },
                secondary: OE ? XE("ignore") : void 0,
                confirm: XE("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: mE
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(EE)
      } : null
    }
    XE(5566);
    const rI = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        onOpen: XE,
        onClose: uE
      } = EE;
      const [pE, lE] = (0, OE.useState)(""), [UE, qE] = (0, OE.useState)(""), [IE, cE] = (0, OE.useState)(null), [ME, eE] = (0, OE.useState)(null), AE = (0, VE.k)("hiddenPlayerNames"), PE = {
        kind: "worldCodeLine",
        onSubmit: (EE, mE) => {
          uE(), LE.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: ME,
            policy: EE,
            details: mE
          })
        }
      }, oE = {
        kind: "player",
        shownPlayerName: (0, CD.f)(pE, AE),
        onSubmit: (EE, mE) => {
          uE(), (0, GI.b)({
            playerId: UE,
            playerName: pE,
            chatMsgId: ME,
            policyId: EE,
            details: mE,
            onAccepted: kI(pE, AE)
          })
        }
      };
      return (0, DE.c)("OpenReportMenu", (EE => {
        let {
          playerEId: mE,
          playerName: uE,
          iD: OE,
          serverChatMsgId: pE
        } = EE;
        qE(mE), lE(uE), cE(OE), eE(pE), XE()
      })), (0, CE.jsx)(TO.b, {
        show: mE,
        close: uE,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, CE.jsx)(bO.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: mE && (0, CE.jsx)(wI.c, {
            reported: null === UE ? PE : oE,
            chatMessage: IE,
            inGame: !0,
            onCancel: uE
          })
        })
      })
    }));
    var ZI = XE(5593),
      dI = XE(41500),
      aI = XE(5561);
    const tI = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Ec = (0, OE.memo)((function(EE) {
        var mE, XE;
        let {
          show: uE,
          onOpen: pE,
          onClose: lE
        } = EE;
        const {
          t: UE
        } = (0, yE.F)(), [qE, IE] = (0, OE.useState)(null), [cE, ME] = (0, OE.useState)(0), [eE, AE] = (0, OE.useState)(null);
        (0, DE.c)("OpenDiscordReportBox", (EE => {
          let {
            playerId: mE,
            policyId: XE
          } = EE;
          LE.gameBridge.send("requestDiscordReportKey", mE), AE((0, ZI.b)(XE)), IE(null), ME(0), pE()
        })), (0, DE.c)("setDiscordReportKey", IE);
        const PE = uE && null === qE;
        (0, OE.useEffect)((() => {
          if (!PE) return;
          const EE = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), IE({
              um: null,
              Om: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(EE)
          }
        }), [PE]);
        const oE = null !== (mE = null === qE || void 0 === qE ? void 0 : qE.um) && void 0 !== mE ? mE : null,
          JE = null !== (XE = null === qE || void 0 === qE ? void 0 : qE.Om) && void 0 !== XE ? XE : null;
        return (0, CE.jsx)(TO.b, {
          show: uE,
          close: lE,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, CE.jsx)(bO.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, CE.jsxs)(eU.k, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === JE ? "report:discordReportDescription" : void 0,
              confirm: null === JE ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(dI.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === JE ? "general:cancel" : "general:ok",
                onClick: lE
              },
              padStartsOn: "cancel",
              children: [null !== JE && (0, CE.jsx)(aI.b, {
                children: UE(tI[JE])
              }), null === JE && (0, CE.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, CE.jsx)(bO.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== oE && void 0 !== oE ? oE : UE("report:loadingReportKey")
                }), (0, CE.jsx)(hO.f, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(oE).catch((EE => {
                      console.error("Failed to copy report key:", EE)
                    })), ME(Date.now())
                  },
                  disabled: Date.now() - cE < 1e3 || !oE,
                  children: Date.now() - cE < 1e3 ? UE("general:copied") : UE("general:copy")
                })]
              }), null === JE && null !== eE && (0, CE.jsx)(aI.b, {
                children: UE(eE.translationKey, eE.params)
              })]
            })
          })
        })
      })),
      mc = {
        "game:sandbox": {
          "customLobbyBlock:classicLobbySpawn": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:classicLobbySpawnDescription"
          }
        },
        "game:bedwars": {
          "customLobbyBlock:bedwarsBeds": {
            blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
            tooltip: "customLobbyBlock:bedwarsBedsDescription"
          },
          "customLobbyBlock:bedwarsChests": {
            blocks: ["Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:bedwarsChestsDescription"
          },
          "customLobbyBlock:bedwarsTeamSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)", "Spawn Block (Lime)", "Spawn Block (Yellow)", "Spawn Block (Cyan)", "Spawn Block (White)", "Spawn Block (Pink)", "Spawn Block (Gray)"],
            tooltip: "customLobbyBlock:bedwarsTeamSpawnsDescription"
          },
          "customLobbyBlock:bedwarsShopkeeperSpawns": {
            blocks: ["Wizard Shop Spawn Block", "Trader Shop Spawn Block"],
            tooltip: "customLobbyBlock:bedwarsShopkeeperSpawnsDescription"
          },
          "customLobbyBlock:bedwarsGenerators": {
            blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", "Generator Spawn Block (Diamond)", "Generator Spawn Block (Moonstone)", "Generator Spawn Block (Ore)"],
            tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
          }
        },
        "game:skyWars": {
          "customLobbyBlock:skywarsBlocks": {
            blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:skywarsBlocksDescription"
          }
        },
        "game:cubeWarfare": {
          "customLobbyBlock:cubeWarfareSpawns": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
          }
        },
        "game:bridge": {
          "customLobbyBlock:bridgeSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeSpawnsDescription"
          },
          "customLobbyBlock:bridgeGoals": {
            blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeGoalsDescription"
          }
        },
        "game:rocketSpleef": {
          "customLobbyBlock:rocketSpleefSpawns": {
            blocks: ["Spawn Block (White)", "Drop Location Block"],
            tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
          }
        },
        "game:rocketObby": {
          "customLobbyBlock:rocketObbyBlocks": {
            blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
            tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
          }
        }
      },
      Xc = (0, OE.memo)((function(EE) {
        let {
          show: mE,
          onOpen: XE,
          onClose: uE
        } = EE;
        const [pE, lE] = (0, OE.useState)(null), UE = (0, OE.useRef)(0), qE = (0, OE.useRef)(null), {
          t: IE
        } = (0, yE.F)();
        (0, DE.c)("EditCustomLobbyBlock", (EE => {
          let {
            pos: mE
          } = EE;
          lE(mE), null !== mE && XE(), qE.current.scrollTo(0, UE.current)
        }));
        const cE = EE => {
          LE.gameBridge.send("setCustomLobbyBlock", {
            pos: pE,
            blockName: EE
          }), uE()
        };
        return (0, CE.jsx)(TO.b, {
          className: "CustomLobbyBlockEditorOuter",
          close: uE,
          escDoesExit: !0,
          show: mE,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, CE.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: qE,
            onScroll: () => {
              UE.current = qE.current.scrollTop
            },
            children: (0, CE.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(mc).map((EE => {
                let [mE, XE] = EE;
                return (0, CE.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, CE.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: IE(mE)
                  }), (0, CE.jsx)(bO.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(XE).map((EE => {
                      let [mE, {
                        tooltip: XE,
                        blocks: uE
                      }] = EE;
                      return (0, CE.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, CE.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [IE(mE), (0, CE.jsx)(pD.e, {
                            hoverInfo: IE(XE),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, CE.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: uE.map((EE => (0, CE.jsx)(uc, {
                            blockName: EE,
                            selectBlock: cE
                          }, EE)))
                        })]
                      }, mE)
                    }))
                  })]
                }, mE)
              }))
            })
          })
        })
      })),
      uc = (0, OE.memo)((function(EE) {
        var mE;
        let {
          blockName: XE,
          selectBlock: uE
        } = EE;
        const OE = (0, Dl.c)(XE),
          pE = null !== (mE = void 0 === OE ? void 0 : (0, ql.displayNameOf)(OE)) && void 0 !== mE ? mE : XE,
          lE = void 0 === OE ? void 0 : (0, ql.descriptionOf)(OE);
        return (0, CE.jsx)(pD.g, {
          tooltipInner: (0, CE.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, CE.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, CE.jsx)(qE.c, {
                text: pE
              })
            }), lE && (0, CE.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, CE.jsx)(qE.c, {
                text: lE
              })
            })]
          }),
          children: (0, CE.jsx)(bO.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => uE(XE),
            children: (0, CE.jsx)(RE.e, {
              itemName: XE,
              amount: 1
            })
          })
        }, XE)
      }));
    var Oc = XE(3917);

    function pc() {
      const EE = (0, VE.k)("itemInfo");
      return (0, OE.useMemo)((() => function(EE) {
        return {
          getDefaultItemStat(mE, XE) {
            var uE;
            const OE = EE[mE];
            return "description" === XE ? null === OE || void 0 === OE ? void 0 : OE.description : null !== (uE = null === OE || void 0 === OE ? void 0 : OE.displayName) && void 0 !== uE ? uE : mE
          }
        }
      }(EE)), [EE])
    }
    const lc = (0, OE.memo)((function(EE) {
        var mE, XE, uE, pE, UE, qE, IE, cE, LE, ME, eE, AE, PE, oE, JE, TE, bE, HE, hE, jE, zE, QE, SE;
        let {
          togglePointerLock: iE,
          show: sE,
          onOpen: BE,
          onClose: KE
        } = EE;
        const {
          t: gE
        } = (0, yE.F)(), xE = pc(), NE = (0, OE.useRef)(null), FE = (0, OE.useRef)(Oc.c.MobHungerLevel.Hungry), wE = (0, OE.useRef)(null), GE = (0, WE.c)(), vE = (0, OE.useRef)(null), nE = (0, OE.useRef)(null), VE = NE.current;
        (0, OE.useEffect)((() => {
          if (!sE) return;
          const EE = JI.h.openPet(vE.current);
          return nE.current = EE, () => {
            EE.close(), nE.current = null
          }
        }), [sE]), (0, OE.useEffect)((() => {
          sE && VE && nE.current.show(function(EE) {
            var mE;
            let {
              mobType: XE,
              mobSettings: uE
            } = EE;
            return {
              mobType: XE,
              variation: null !== (mE = uE.variation) && void 0 !== mE ? mE : "default",
              metaInfo: uE.metaInfo,
              tamed: !(0, Cm.H)(uE.ownerDbId)
            }
          }(VE))
        }), [sE, VE]), (0, OE.useEffect)((() => {
          const EE = () => {
            var EE;
            const mE = Oc.c.getMobHungerLevel(null === (EE = NE.current) || void 0 === EE ? void 0 : EE.mobSettings.petInfo.lastFedAt);
            if (mE !== FE.current && (FE.current = mE, GE()), wE.current) {
              var XE;
              const EE = Date.now(),
                mE = Oc.c.getNextStateAt(null === (XE = NE.current) || void 0 === XE ? void 0 : XE.mobSettings.petInfo.lastFedAt);
              let uE = Math.floor((mE - EE) / 1e3),
                OE = "";
              if (uE > 3600) {
                OE += Math.floor(uE / 60 / 60).toString().padStart(2, "0"), OE += ":", uE %= 3600
              }
              const pE = uE % 60;
              OE += Math.floor(uE / 60).toString().padStart(2, "0"), OE += ":", OE += pE.toString().padStart(2, "0"), wE.current.textContent = OE
            }
          };
          EE();
          const mE = setInterval(EE, 250);
          return () => {
            clearInterval(mE)
          }
        }), [VE, GE]), (0, DE.c)("showPetUi", (EE => {
          let {
            mobType: mE,
            mobSettings: XE
          } = EE;
          NE.current = {
            mobType: mE,
            mobSettings: XE
          }, sE || BE()
        }));
        const YE = null === (mE = NE.current) || void 0 === mE ? void 0 : mE.mobSettings.health,
          kE = null === (XE = NE.current) || void 0 === XE ? void 0 : XE.mobSettings.maxHealth,
          rE = Oc.c.getFriendshipLevelInfo(null !== (uE = null === (pE = NE.current) || void 0 === pE ? void 0 : pE.mobSettings.petInfo.friendshipPoints) && void 0 !== uE ? uE : 0);
        return (0, CE.jsx)(TO.b, {
          className: "PetUIOuter",
          close: KE,
          escDoesExit: !0,
          show: sE,
          togglePointerLock: iE,
          forcePointerUnlock: sE,
          globallyUniqueKey: "PetUI",
          children: (0, CE.jsx)("div", {
            className: "PetUI",
            children: (0, CE.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, CE.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, CE.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (UE = null === (qE = NE.current) || void 0 === qE ? void 0 : qE.mobSettings.name) && void 0 !== UE ? UE : "Your Pet"
                }), (0, CE.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: vE
                })]
              }), (0, CE.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, Cm.H)(null === (IE = NE.current) || void 0 === IE ? void 0 : IE.mobSettings.petInfo.friendshipPoints) && (0, CE.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, CE.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: gE("mobAiPlugin:friendshipTitle")
                  }), (0, CE.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Oc.c.getIconsFromFriendshipPoints(null !== (cE = NE.current.mobSettings.petInfo.friendshipPoints) && void 0 !== cE ? cE : 0).map(((EE, mE) => (0, CE.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: EE,
                        amount: 1
                      })
                    }, mE)))
                  }), (0, CE.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, CE.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, CE.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${rE.totalPointsForNextLevel>0?Math.max(rE.pointsIntoCurrentLevel/rE.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, CE.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Oc.c.getFriendshipBarText(rE)
                      })]
                    })
                  })]
                }), (0, CE.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, CE.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: gE("mobAiPlugin:hungerTitle")
                  }), (0, CE.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Oc.c.hungerLevelIcons[FE.current].map(((EE, mE) => (0, CE.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: EE,
                        amount: 1
                      })
                    }, mE)))
                  }), (0, CE.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [gE(Oc.c.hungerLevelTranslations[FE.current].translationKey), FE.current !== Oc.c.MobHungerLevel.Starving && !(0, Cm.H)(null === (LE = NE.current) || void 0 === LE ? void 0 : LE.mobSettings.petInfo.lastFedAt) && (0, CE.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [gE("mobAiPlugin:nextFeedIn", {
                        state: gE(Oc.c.hungerLevelTranslations[FE.current + 1].translationKey)
                      }), ":", " ", (0, CE.jsx)("span", {
                        ref: wE
                      })]
                    })]
                  })]
                }), (0, CE.jsx)(pD.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, CE.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: gE("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, CE.jsxs)("div", {
                    className: lE()("PetUIQuickStatsItem", {
                      Disabled: (0, Cm.H)(YE) || (0, Cm.H)(kE)
                    }),
                    children: [(0, CE.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, CE.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, Cm.H)(YE) || (0, Cm.H)(kE) ? "" : (0, CE.jsxs)(CE.Fragment, {
                        children: [Math.ceil(YE), (0, CE.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(kE)]
                        })]
                      })
                    })]
                  })
                }), (0, CE.jsx)(pD.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, CE.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: gE("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, CE.jsxs)("div", {
                    className: lE()("PetUIQuickStatsItem", {
                      Disabled: (0, Cm.H)(null === (ME = NE.current) || void 0 === ME ? void 0 : ME.mobSettings.attackDamage) || NE.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, CE.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, CE.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (eE = NE.current) || void 0 === eE ? void 0 : eE.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, CE.jsx)(pD.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, CE.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: gE("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, CE.jsxs)("div", {
                    className: lE()("PetUIQuickStatsItem", {
                      Disabled: (0, Cm.H)(null === (AE = NE.current) || void 0 === AE ? void 0 : AE.mobSettings.secondaryAttackDamage) || NE.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, CE.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, CE.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (PE = NE.current) || void 0 === PE ? void 0 : PE.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, CE.jsx)(pD.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, CE.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: gE("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, CE.jsxs)("div", {
                    className: lE()("PetUIQuickStatsItem", {
                      Disabled: (0, Cm.H)(null === (oE = NE.current) || void 0 === oE ? void 0 : oE.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, CE.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, CE.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (JE = null === (TE = NE.current) || void 0 === TE || null === (bE = TE.mobSettings.baseRunningSpeed) || void 0 === bE ? void 0 : bE.toFixed(2)) && void 0 !== JE ? JE : ""
                    })]
                  })
                }), (0, CE.jsx)(pD.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, CE.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: gE("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, CE.jsxs)("div", {
                    className: lE()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (HE = NE.current) || void 0 === HE ? void 0 : HE.mobSettings.metaInfo)
                    }),
                    children: [(0, CE.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, CE.jsx)(RE.e, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, CE.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (hE = NE.current) || void 0 === hE ? void 0 : hE.mobSettings.metaInfo) ? (0, CE.jsx)(fE.d, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, Cm.H)(null === (jE = NE.current) || void 0 === jE ? void 0 : jE.mobSettings.tameInfo) && (0, CE.jsxs)(CE.Fragment, {
                  children: [(0, CE.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, CE.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, CE.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, CE.jsx)(Dc, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Oc.c.feedTextColours[Oc.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, CE.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, CE.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: NE.current.mobSettings.petInfo.superlikedFoodKnown ? (0, CE.jsx)(Uc, {
                            food: NE.current.mobSettings.petInfo.superlikedFood
                          }) : (0, CE.jsx)(Dc, {
                            icon: "Question Mark",
                            displayName: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownTitle"
                            },
                            description: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownDescription"
                            }
                          })
                        })
                      })]
                    }), (0, CE.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, CE.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, CE.jsx)(Dc, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Oc.c.feedTextColours[Oc.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, CE.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (zE = NE.current.mobSettings.tameInfo.likedFoods) || void 0 === zE ? void 0 : zE.filter((EE => !NE.current.mobSettings.petInfo.superlikedFoodKnown || EE !== NE.current.mobSettings.petInfo.superlikedFood)).map((EE => (0, CE.jsx)(Uc, {
                          food: EE
                        }, EE)))
                      })]
                    }), (0, CE.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, CE.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, CE.jsx)(Dc, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Oc.c.feedTextColours[Oc.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, CE.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (QE = NE.current.mobSettings.tameInfo.neutralFoods) || void 0 === QE ? void 0 : QE.map((EE => (0, CE.jsx)(Uc, {
                          food: EE
                        }, EE)))
                      })]
                    }), (0, CE.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, CE.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, CE.jsx)(Dc, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Oc.c.feedTextColours[Oc.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, CE.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (SE = NE.current.mobSettings.tameInfo.dislikedFoods) || void 0 === SE ? void 0 : SE.map((EE => (0, CE.jsx)(Uc, {
                          food: EE
                        }, EE)))
                      })]
                    })]
                  }), NE.current.mobSettings.tameInfo.levelUpBonuses && (0, CE.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Oc.c.MAX_LEVEL + 1
                    }).map(((EE, mE) => {
                      const XE = mE;
                      if (0 === XE) return null;
                      const uE = NE.current.mobSettings.tameInfo.levelUpBonuses[XE],
                        OE = Oc.c.getBonusDisplayInfo(xE, NE.current.mobSettings, NE.current.mobType, uE);
                      return (0, CE.jsxs)("div", {
                        className: lE()("PetUIFeedDropContainer", {
                          Selected: XE === Oc.c.getFriendshipLevelInfo(NE.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, CE.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: XE
                          }).map(((EE, mE) => (0, CE.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, CE.jsx)(RE.e, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${XE}-${mE}`)))
                        }), (0, CE.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: OE && (0, CE.jsx)(Dc, {
                            icon: OE.icon,
                            displayName: OE.displayName,
                            description: OE.description
                          })
                        })]
                      }, XE)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Uc = (0, OE.memo)((function(EE) {
        let {
          food: mE,
          includeDescription: XE = !1
        } = EE;
        const uE = pc(),
          OE = uE.getDefaultItemStat(mE, "displayName"),
          pE = uE.getDefaultItemStat(mE, "description");
        return (0, CE.jsx)(Dc, {
          icon: mE,
          displayName: OE,
          description: XE ? pE : null
        })
      })),
      Dc = (0, OE.memo)((function(EE) {
        let {
          icon: mE,
          displayName: XE,
          description: uE,
          tintColor: OE,
          className: pE = "PetUIFoodItem"
        } = EE;
        return (0, CE.jsx)(pD.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, CE.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, CE.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, CE.jsx)(qE.c, {
                text: XE
              })
            }), uE && (0, CE.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, CE.jsx)(qE.c, {
                text: uE
              })
            })]
          }),
          children: (0, CE.jsx)("div", {
            className: pE,
            children: (0, CE.jsx)(RE.e, {
              itemName: mE,
              amount: 1,
              tintColor: OE
            })
          })
        })
      }));
    var qc = XE(42080);

    function Cc(EE) {
      return "inventory" === EE
    }

    function Ic(EE) {
      return () => {
        Dm.f.toggleDialog(EE)
      }
    }

    function cc() {
      Dm.f.closeDialog()
    }
    const Lc = {
        cantCrouchIfNotFullscreen: Ic("cantCrouchIfNotFullscreen"),
        makeReport: Ic("makeReport"),
        makeDiscordReport: Ic("makeDiscordReport"),
        editBook: Ic("editBook"),
        editNameTag: Ic("editNameTag"),
        inventory: () => {
          if (!LE.gameBridge.latest("localPlayerAlive")) return void LE.gameBridge.send("closeChest", null);
          const EE = Dm.f.topDialog();
          "inventory" === (null === EE || void 0 === EE ? void 0 : EE.menu) && null === EE.opt || Dm.f.toggleDialog("inventory")
        },
        writeOnBoard: Ic("writeOnBoard"),
        codeEditor: Ic("codeEditor"),
        customLobbyBlockEditor: Ic("customLobbyBlockEditor"),
        ironChestPasskeyInput: Ic("ironChestPasskeyInput"),
        petUi: Ic("petUi")
      },
      Mc = (0, OE.memo)((function() {
        var EE, mE;
        const XE = (0, Dm.n)(),
          uE = null !== (EE = null === XE || void 0 === XE ? void 0 : XE.menu) && void 0 !== EE ? EE : null,
          pE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.opt) && void 0 !== mE ? mE : null,
          lE = (0, VE.k)("fullInventory"),
          UE = (0, eE.h)();
        return (0, OE.useEffect)((() => UE.whenShown((() => Dm.f.registerDialogGate((EE => ! function(EE, mE) {
          return EE && "ironChestPasskeyInput" === mE
        }(!LE.gameBridge.latest("localPlayerAlive"), EE)))))), [UE]), (0, DE.c)("appManagerUpdated|menuStack", (EE => {
          const mE = (0, qm.J)(EE);
          null !== mE && (0, Eu.t)(Eu.d, {
            keepsMovement: Cc(mE.menu)
          })
        })), (0, OE.useEffect)((() => {
          null === uE && (0, Eu.p)(Eu.d)
        }), [uE]), (0, VE.e)("localPlayerAliveSet", (EE => {
          EE || function() {
            (0, jm.m)();
            const EE = Dm.f.topDialog();
            null !== EE && zm.has(EE.menu) && Dm.f.closeDialog()
          }()
        })), (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsx)(eO.i, {
            show: "clientGame" === uE
          }), (0, CE.jsx)(FI, {
            show: "cantCrouchIfNotFullscreen" === uE,
            onOpen: Lc.cantCrouchIfNotFullscreen,
            onClose: cc
          }), (0, CE.jsx)(rI, {
            show: "makeReport" === uE,
            onOpen: Lc.makeReport,
            onClose: cc
          }), (0, CE.jsx)(Ec, {
            show: "makeDiscordReport" === uE,
            onOpen: Lc.makeDiscordReport,
            onClose: cc
          }), (0, CE.jsx)(Dq, {
            show: "editBook" === uE,
            onOpen: Lc.editBook,
            onClose: cc
          }), (0, CE.jsx)(uq, {
            show: "editNameTag" === uE,
            onOpen: Lc.editNameTag,
            onClose: cc
          }), lE && (0, CE.jsx)(xI, {
            show: "inventory" === uE,
            onOpen: Lc.inventory,
            onClose: cc,
            variation: "inventory" === uE ? pE : null
          }), (0, CE.jsx)(gD, {
            show: "inviteLink" === uE,
            onClose: cc,
            option: "inviteLink" === uE ? pE : null
          }), (0, CE.jsx)(dU, {
            show: "retentionFeatures" === uE,
            onClose: cc
          }), (0, CE.jsx)(Xq, {
            show: "writeOnBoard" === uE,
            onOpen: Lc.writeOnBoard,
            onClose: cc
          }), (0, CE.jsx)(qc.CodeEditor, {
            show: "codeEditor" === uE,
            onOpen: Lc.codeEditor,
            onClose: cc,
            isLobbyCode: !1
          }), (0, CE.jsx)(Xc, {
            show: "customLobbyBlockEditor" === uE,
            onOpen: Lc.customLobbyBlockEditor,
            onClose: cc
          }), (0, CE.jsx)(yq, {
            show: "ironChestPasskeyInput" === uE,
            onOpen: Lc.ironChestPasskeyInput,
            onClose: cc
          }), (0, CE.jsx)(lc, {
            togglePointerLock: !0,
            show: "petUi" === uE,
            onOpen: Lc.petUi,
            onClose: cc
          })]
        })
      }));
    var ec = XE(38685),
      Ac = XE(5707);
    var Pc = XE(5901);

    function oc(EE, mE) {
      (0, OE.useLayoutEffect)((() => {
        let mE, XE;
        const uE = requestAnimationFrame((() => {
          XE = setTimeout((() => {
            XE = void 0;
            const uE = EE();
            mE = "function" === typeof uE ? uE : void 0
          }), 0)
        }));
        return () => {
          var EE;
          cancelAnimationFrame(uE), clearTimeout(XE), null === (EE = mE) || void 0 === EE || EE()
        }
      }), mE)
    }

    function Jc(EE, mE) {
      const XE = Math.max(1, Math.round(EE));
      return {
        width: Math.max(1, Math.round(XE * mE)),
        height: XE,
        fontSizePx: XE
      }
    }
    const Tc = [5, 5, 5],
      yc = [7, 4, 4, 4];

    function bc(EE) {
      return EE.reduce(((EE, mE) => EE + mE), 0)
    }

    function Hc(EE, mE, XE, uE, OE) {
      const pE = EE.getContext("2d");
      if (!pE) return null;
      const lE = mE.color,
        UE = mE.fontWeight,
        DE = mE.fontFamily;
      let qE = Jc(parseFloat(mE.fontSize) * (window.devicePixelRatio || 1), XE);
      const CE = () => {
        EE.width = qE.width, EE.height = qE.height, pE.fillStyle = lE, pE.textAlign = "center", pE.textBaseline = "middle", pE.font = `${UE} ${qE.fontSizePx}px ${DE}`, uE && (pE.strokeStyle = "black", pE.lineWidth = qE.fontSizePx / 6, pE.lineJoin = "round")
      };
      CE();
      const IE = function(EE, mE) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const XE = new ResizeObserver((EE => {
            var XE, uE;
            const OE = EE[EE.length - 1],
              pE = null === (XE = OE.devicePixelContentBoxSize) || void 0 === XE || null === (uE = XE[0]) || void 0 === uE ? void 0 : uE.blockSize,
              lE = null !== pE && void 0 !== pE ? pE : OE.contentRect.height * (window.devicePixelRatio || 1);
            lE > 0 && mE(lE)
          })),
          uE = () => {
            try {
              XE.observe(EE, {
                box: "device-pixel-content-box"
              })
            } catch {
              XE.observe(EE)
            }
          };
        uE();
        let OE = null;
        const pE = () => {
            lE(), XE.unobserve(EE), uE()
          },
          lE = () => {
            var EE, mE;
            null === (EE = OE) || void 0 === EE || EE.removeEventListener("change", pE), OE = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (mE = OE) || void 0 === mE || mE.addEventListener("change", pE)
          };
        return lE(), () => {
          var EE;
          XE.disconnect(), null === (EE = OE) || void 0 === EE || EE.removeEventListener("change", pE)
        }
      }(EE, (EE => {
        const mE = Jc(EE, XE);
        mE.width === qE.width && mE.height === qE.height && mE.fontSizePx === qE.fontSizePx || (qE = mE, CE(), OE())
      }));
      return {
        ctx: pE,
        reset: CE,
        fontSizePx: () => qE.fontSizePx,
        stop: IE
      }
    }

    function hc(EE) {
      var mE;
      null === (mE = EE.current) || void 0 === mE || mE.call(EE), EE.current = null
    }
    const jc = (0, OE.memo)((function(EE) {
      let {
        show: mE,
        asText: XE,
        outlined: uE = !1
      } = EE;
      const pE = (0, OE.useRef)(null),
        lE = (0, OE.useRef)(null),
        UE = (0, OE.useRef)(null),
        DE = (0, OE.useRef)(null),
        qE = (0, OE.useRef)(null);
      (0, OE.useEffect)((() => () => {
        hc(qE)
      }), []);
      const IE = (0, eE.h)();
      return (0, OE.useEffect)((() => IE.whenShown((() => {
        let EE = 0,
          mE = 0,
          XE = performance.now(),
          uE = 0;
        const OE = (0, kl.W)((() => {
          var OE, pE, lE;
          EE++, mE++;
          const qE = performance.now();
          if (qE - XE < 1e3) return;
          const CE = Math.round(EE / (qE - XE) * 1e3);
          if (UE.current = CE, null === (OE = DE.current) || void 0 === OE || OE.call(DE, CE), EE = 0, XE = qE, CE >= 55) return void(uE = 0);
          if (uE += 1, uE < 15) return;
          const IE = null !== (pE = TE.f.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== pE ? pE : 0,
            [ME, eE] = SO.d.get("minChunkAddDist");
          if (function(EE, mE) {
              const XE = LE.gameBridge.lookup("DH", null);
              return null !== XE && (XE.horizontal > EE || XE.vertical > mE)
            }(ME, eE) && (null !== (lE = TE.f.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== lE ? lE : 0) + 432e5 < Date.now() && IE < 3) {
            TE.f.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Ru.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((EE => {
              "notificationTornDown" !== EE && (EE ? (LE.gameBridge.send("setChunkAddDistance", {
                horizontal: ME,
                vertical: eE
              }), TE.f.setItem("chunkHorizAddDist", ME), TE.f.setItem("chunkVertAddDist", eE), cE.n.DI("updatedChunkLoadDist"), TE.f.setItem("decreaseLoadDistPromptDeniedCount", 0)) : TE.f.setItem("decreaseLoadDistPromptDeniedCount", IE + 1))
            }))
          }
        }));
        let pE = performance.now();
        mE = 0;
        let lE = null,
          qE = !document.hidden,
          CE = !1;

        function IE() {
          const EE = performance.now() - pE,
            XE = 1e3 * mE / EE;
          qE && !CE && (null === lE && (lE = XE), Ac.d.setFps(XE, lE)), mE = 0, pE = performance.now()
        }
        let ME = setInterval(IE, Pc.d);

        function eE() {
          mE = 0, pE = performance.now(), clearInterval(ME), ME = setInterval(IE, Pc.d)
        }

        function AE() {
          const EE = qE;
          qE = !document.hidden, !EE && qE && eE()
        }
        document.addEventListener("visibilitychange", AE);
        const PE = (0, cE.q)(QO.A, (EE => {
          const mE = CE;
          CE = (0, QO.C)(EE), mE && !CE && eE()
        }));
        return () => {
          OE(), document.removeEventListener("visibilitychange", AE), PE(), clearInterval(ME)
        }
      }))), [IE]), oc((() => {
        if (XE) {
          hc(qE);
          const EE = document.createTextNode("");
          lE.current.appendChild(EE);
          const mE = function(EE) {
            return mE => {
              const XE = mE.toString();
              EE.data !== XE && (EE.data = XE)
            }
          }(EE);
          return DE.current = mE, null !== UE.current && mE(UE.current), () => {
            EE.remove(), DE.current = null
          }
        }
        if (!mE || DE.current) return;
        const EE = pE.current,
          OE = window.getComputedStyle(EE.parentElement),
          CE = Hc(EE, OE, 3, uE, (() => {
            var EE;
            null !== UE.current && (null === (EE = DE.current) || void 0 === EE || EE.call(DE, UE.current))
          }));
        if (!CE) return;
        hc(qE), qE.current = CE.stop;
        const {
          ctx: IE,
          reset: cE
        } = CE, LE = (0, uX.isWebKit)(), ME = mE => {
          LE ? cE() : IE.clearRect(0, 0, EE.width, EE.height), uE && IE.strokeText(mE.toString(), EE.width / 2, EE.height / 2), IE.fillText(mE.toString(), EE.width / 2, EE.height / 2)
        };
        LE || EE.addEventListener("contextrestored", (() => {
          cE(), null !== UE.current && ME(UE.current)
        })), DE.current = ME, null !== UE.current && ME(UE.current)
      }), [mE, XE, uE]), (0, CE.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: mE ? "flex" : "none"
        },
        children: [(0, CE.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), XE && (0, CE.jsx)("span", {
          className: "FpsText",
          ref: lE
        }), !XE && (0, CE.jsx)("canvas", {
          className: "FpsCanvas",
          ref: pE,
          width: 48,
          height: 16
        })]
      })
    }));

    function zc(EE) {
      return Math.sign(EE) * Math.round(100 * Math.abs(EE))
    }

    function Qc(EE) {
      let {
        getCoordinates: mE,
        showChunkCoords: XE,
        columns: uE,
        outlined: pE
      } = EE;
      const lE = (0, OE.useRef)(null);
      return oc((() => {
        const EE = lE.current,
          OE = window.getComputedStyle(EE.parentElement);
        let UE = !0,
          DE = null;
        const qE = Hc(EE, OE, bc(uE), pE, (() => {
          var EE;
          UE = !0, null === (EE = DE) || void 0 === EE || EE()
        }));
        if (!qE) return;
        const {
          ctx: CE,
          reset: IE
        } = qE;
        let cE = 0,
          ME = 0,
          eE = 0,
          AE = 0,
          PE = 0,
          oE = 0;
        const JE = () => {
          UE = !0
        };
        document.fonts.load(CE.font).then(JE, JE);
        const TE = () => {
          IE(), JE()
        };
        EE.addEventListener("contextrestored", TE);
        const yE = (0, uX.isWebKit)();
        let bE = performance.now();
        const HE = () => {
          var OE, lE, DE, TE, HE, hE;
          const jE = performance.now();
          yE && jE - bE >= 1e3 && (bE = jE, IE(), JE());
          const [zE, QE, SE] = mE(), iE = zc(zE), sE = zc(QE), RE = zc(SE);
          let BE = null;
          if (XE) {
            const EE = LE.gameBridge.lookup("localPos", null);
            BE = (0, Cm.S)(EE[0], EE[1], EE[2])
          }
          const fE = null !== (OE = null === (lE = BE) || void 0 === lE ? void 0 : lE[0]) && void 0 !== OE ? OE : 0,
            KE = null !== (DE = null === (TE = BE) || void 0 === TE ? void 0 : TE[1]) && void 0 !== DE ? DE : 0,
            gE = null !== (HE = null === (hE = BE) || void 0 === hE ? void 0 : hE[2]) && void 0 !== HE ? HE : 0;
          if (!UE && iE === cE && sE === ME && RE === eE && fE === AE && KE === PE && gE === oE) return;
          UE = !1, cE = iE, ME = sE, eE = RE, AE = fE, PE = KE, oE = gE;
          const WE = [(iE / 100).toFixed(2), (sE / 100).toFixed(2), (RE / 100).toFixed(2)];
          BE && WE.unshift(`${fE} ${KE} ${gE}`), CE.clearRect(0, 0, EE.width, EE.height);
          const xE = EE.height / 2;
          let NE = 0;
          const FE = qE.fontSizePx();
          for (let EE = 0; EE < WE.length; EE++) {
            const mE = FE * uE[EE];
            pE && CE.strokeText(WE[EE], NE + mE / 2, xE, mE), CE.fillText(WE[EE], NE + mE / 2, xE, mE), NE += mE
          }
        };
        DE = HE;
        const hE = (0, kl.$)(HE);
        return () => {
          hE(), qE.stop(), EE.removeEventListener("contextrestored", TE)
        }
      }), [mE, XE, uE, pE]), (0, CE.jsx)("div", {
        className: "CoordinateUI",
        children: (0, CE.jsx)("canvas", {
          ref: lE,
          className: "CoordinateCanvas",
          width: 16 * bc(uE),
          height: 16
        })
      })
    }
    const Sc = (0, OE.memo)((function(EE) {
        let {
          outlined: mE = !1
        } = EE;
        const XE = (0, OE.useCallback)((() => {
          const EE = LE.gameBridge.lookup("localPos", null);
          return [EE[0], EE[1], EE[2]]
        }), []);
        return (0, CE.jsx)(Qc, {
          getCoordinates: XE,
          showChunkCoords: !1,
          columns: Tc,
          outlined: mE
        })
      })),
      ic = (0, OE.memo)((function(EE) {
        let {
          outlined: mE = !1
        } = EE;
        const XE = (0, OE.useCallback)((() => {
          const EE = LE.gameBridge.lookup("localPos", null),
            mE = Tq.f.hI;
          let XE = EE[0] % mE,
            uE = EE[1] % mE,
            OE = EE[2] % mE;
          return XE < 0 && (XE += mE), uE < 0 && (uE += mE), OE < 0 && (OE += mE), [XE, uE, OE]
        }), []);
        return (0, CE.jsx)(Qc, {
          getCoordinates: XE,
          showChunkCoords: !0,
          columns: yc,
          outlined: mE
        })
      }));
    var sc = XE(2846),
      Rc = XE(1993);
    const Bc = (0, OE.memo)((function() {
      const EE = (0, JE.d)("maxAuraLevel");
      return 0 === EE ? null : (0, CE.jsx)(fc, {
        maxLevel: EE
      })
    }));

    function fc(EE) {
      let {
        maxLevel: mE
      } = EE;
      const XE = (0, JE.d)("auraPerLevel"),
        uE = (0, OE.useRef)(XE);
      uE.current = XE;
      const [pE, lE] = (0, OE.useState)((() => {
        var EE;
        return null !== (EE = LE.gameBridge.latest("aura")) && void 0 !== EE ? EE : void 0
      })), [UE, DE] = (0, OE.useState)((() => jq(pE, XE, mE))), [qE, IE] = (0, OE.useReducer)((EE => EE + 1), 0), cE = (0, OE.useRef)(null), ME = (0, OE.useRef)([]), eE = (0, OE.useRef)({
        width: 0,
        level: 0
      }), AE = (0, OE.useRef)(null), PE = (0, OE.useRef)(null), oE = (0, OE.useRef)(!1);

      function TE() {
        clearTimeout(PE.current), clearTimeout(AE.current), PE.current = null, AE.current = null, ME.current = [], eE.current = {
          width: 0,
          level: 0
        }, oE.current = !0, lE(void 0), DE(0)
      }

      function yE(EE) {
        PE.current && clearTimeout(PE.current), PE.current = setTimeout((() => {
          const XE = oE.current ? void 0 : pE;
          oE.current = !1;
          const OE = uE.current,
            UE = hq(EE, OE);
          if (null === UE) return PE.current = null, void lE(EE);
          const DE = Math.floor(XE / OE),
            qE = jq(EE, OE, mE);
          EE > XE && Lq.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), UE > DE ? (UE % 5 === 0 && Lq.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), IE(), ME.current.push({
            width: 100,
            level: DE
          })) : UE < DE && ME.current.push({
            width: 0,
            level: DE
          }), EE === XE && UE === DE || ME.current.push({
            width: qE,
            level: UE
          }), lE(EE), HE()
        }), 50)
      }(0, OE.useEffect)((() => () => {
        hE(), clearTimeout(PE.current), PE.current = null
      }), []), (0, VE.e)("aura", (EE => {
        null !== EE ? yE(EE) : TE()
      }));
      const bE = (0, OE.useRef)(yE);

      function HE() {
        if (null !== AE.current) return;
        if (0 === ME.current.length) return;
        const {
          width: EE,
          level: mE
        } = ME.current.shift();
        let XE;
        if (mE !== eE.current.level && mE > eE.current.level !== EE > eE.current.width) {
          const uE = mE > eE.current.level;
          XE = uE ? EE : 100 - EE, cE.current.style.transition = "none", cE.current.style.width = uE ? "0%" : "100%", cE.current.offsetWidth
        } else XE = Math.abs(EE - eE.current.width);
        const uE = 100 * XE / 20;
        cE.current.style.transition = `width ${uE}ms linear`, DE(EE), eE.current = {
          width: EE,
          level: mE
        }, ME.current.length > 0 && (AE.current = setTimeout((() => {
          AE.current = null, HE()
        }), uE))
      }

      function hE() {
        clearTimeout(AE.current), AE.current = null, ME.current = []
      }
      bE.current = yE, (0, OE.useEffect)((() => (0, Xl.i)((() => {
        TE();
        const EE = LE.gameBridge.latest("aura");
        null !== EE && bE.current(EE)
      }))), []);
      const zE = hq(pE, XE),
        QE = null !== zE;
      return (0, OE.useLayoutEffect)((() => {
        if (hE(), !QE) return;
        const EE = jq(pE, XE, mE);
        eE.current = {
          width: EE,
          level: zE
        }, DE(EE)
      }), [QE]), (0, jE.c)(), QE ? (0, CE.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, CE.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, CE.jsx)(Rc.b, {
            showSignal: qE,
            particleElement: (0, CE.jsx)("img", {
              src: (0, ZD.g)("glint"),
              alt: ""
            })
          }), (0, CE.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, ZD.g)("glint"),
            alt: "aura"
          }), (0, CE.jsx)("div", {
            className: "AuraBarLabelText",
            children: zE
          })]
        }), (0, CE.jsx)(bO.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, CE.jsx)("div", {
            ref: cE,
            className: "AuraBarBackground",
            style: {
              width: `${UE}%`
            }
          })
        })]
      }) : null
    }
    var Kc = XE(5348);

    function gc(EE) {
      EE.timed && (EE.endedAnimation = EE.timed.animation, EE.timed = null)
    }
    const Wc = (0, OE.memo)((function() {
      const EE = (0, OE.useRef)(null),
        mE = (0, OE.useRef)(null),
        XE = (0, OE.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, DE.c)("middleScreenBarInitiate", (EE => {
        var uE;
        let {
          duration: OE,
          aE: pE,
          horizBarRemOffset: lE
        } = EE;
        const UE = XE.current;
        gc(UE);
        const DE = mE.current;
        if (!(OE >= 0) || !DE) return;
        null === (uE = UE.endedAnimation) || void 0 === uE || uE.cancel(), UE.endedAnimation = null;
        const qE = DE.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: OE,
          fill: "forwards"
        });
        UE.timed = {
          aE: pE,
          horizBarRemOffset: lE,
          animation: qE
        }
      })), (0, DE.c)("middleScreenBarRemove", (() => {
        gc(XE.current)
      })), (0, OE.useEffect)((() => {
        const uE = XE.current;
        let OE = Number.NaN,
          pE = Number.NaN,
          lE = Number.NaN;
        return (0, kl.V)((() => {
          var XE, UE, DE, qE;
          const CE = EE.current,
            IE = mE.current;
          if (!CE || !IE) return;
          null !== (XE = uE.timed) && void 0 !== XE && XE.aE && "finished" === uE.timed.animation.playState && gc(uE), null === (UE = uE.endedAnimation) || void 0 === UE || UE.cancel(), uE.endedAnimation = null;
          let cE = uE.timed ? 1 : 0;
          if (!uE.timed) {
            const EE = LE.gameBridge.lookup("momentumFrac", null);
            cE = EE > 0 ? 1 : 0, EE !== lE && (lE = EE, IE.style.transform = `scaleX(${EE})`)
          }
          const ME = null !== (DE = null === (qE = uE.timed) || void 0 === qE ? void 0 : qE.horizBarRemOffset) && void 0 !== DE ? DE : 0;
          ME === OE && cE === pE || (OE = ME, pE = cE, CE.style.transform = `translateX(calc(-50% + ${ME}rem)) scaleX(${cE})`)
        }))
      }), []), (0, CE.jsx)("div", {
        className: "MiddleScreenBar",
        ref: EE,
        children: (0, CE.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: mE
        })
      })
    }));
    var xc = XE(7336),
      Nc = XE(5663);

    function Fc() {
      const {
        t: EE
      } = (0, yE.F)(), mE = (0, DE.f)("serverUpdating", null), XE = (0, Nc.b)(250, null !== mE);
      return null === mE || XE - mE > 3e4 ? null : (0, CE.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, CE.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: EE("updateWaiting:updatingIn", {
            countdown: (0, xc.n)(mE - XE)
          })
        }), (0, CE.jsx)("div", {
          children: EE("updateWaiting:bringYouBack")
        })]
      })
    }
    var wc = XE(42227),
      Gc = XE(2625),
      vc = XE(2603);
    const nc = [{
        translationKey: "general:interact"
      }],
      Vc = (0, OE.memo)((function() {
        var EE;
        const mE = (0, JE.d)("crosshairText"),
          {
            interactPrompt: XE,
            blockText: uE,
            neededTool: pE
          } = (0, VE.k)("crosshairTarget"),
          {
            isTouchScreen: lE
          } = (0, oE.m)(["isTouchScreen"]),
          UE = (0, rE.w)(),
          IE = (0, Gc.b)("alt-fire");
        (0, OE.useEffect)((() => {
          LE.gameBridge.send("setCrosshairInteractPrompt", !lE || UE ? "key" : "touch")
        }), [lE, UE]);
        const [cE, ME] = (0, OE.useReducer)((EE => EE + 1), 0);
        (0, DE.c)("customBindingsChanged", ME);
        const eE = null !== XE && (UE && null !== IE || !lE && null !== (0, rD.n)("alt-fire"));
        let AE = null;
        null !== uE ? AE = uE : null !== mE && "" !== mE ? AE = mE : null !== pE && (AE = [{
          icon: pE,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const PE = (0, OE.useRef)(null),
          TE = JSON.stringify(eE ? null !== (EE = XE.label) && void 0 !== EE ? EE : nc : AE);
        var yE;
        return (0, pO.c)(eE || !!AE, PE, TE), eE ? (0, CE.jsxs)("div", {
          ref: PE,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, CE.jsx)(vc.c, {
            noaAction: "alt-fire"
          }), (0, CE.jsx)(qE.c, {
            text: null !== (yE = XE.label) && void 0 !== yE ? yE : nc
          })]
        }) : AE ? (0, CE.jsx)("div", {
          ref: PE,
          className: "CrosshairText SmallTextBold",
          children: (0, CE.jsx)(qE.c, {
            text: AE
          })
        }) : null
      }));
    var Yc = XE(5356);
    const kc = (0, OE.memo)((function() {
      var EE;
      const {
        interactPrompt: mE
      } = (0, VE.k)("crosshairTarget"), {
        menuStack: XE
      } = (0, oE.m)(["menuStack"]), uE = (0, DE.f)("aimingOverlay", "none"), OE = (0, Qm.i)(), pE = (0, Yc.c)();
      return null === mE || XE.length > 0 || "sniper" === uE || OE || pE ? null : (0, CE.jsx)(rc, {
        label: null !== (EE = mE.label) && void 0 !== EE ? EE : nc
      })
    }));

    function rc(EE) {
      let {
        label: mE
      } = EE;
      const XE = (0, ou.q)(WX.e.Interact, !1);
      return (0, OE.useEffect)((() => (cE.n.DI(Mm.v), () => {
        cE.n.DI(Mm.v)
      })), []), (0, CE.jsx)("div", {
        ref: XE,
        className: "TouchInteractHit",
        children: (0, CE.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, CE.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, CE.jsx)(fE.d, {
              name: "hand-back-point-up"
            })
          }), (0, CE.jsx)(qE.c, {
            text: mE
          })]
        })
      })
    }
    var Zc = XE(38691),
      dc = XE(2401),
      ac = XE(38705);
    const tc = "ScreenshotMode";
    let EL = [];
    const mL = new Set;

    function XL(EE) {
      EL = EE;
      for (const mE of mL) mE(EE)
    }
    const uL = (0, OE.memo)((function() {
      const {
        screenshotMode: EE,
        isTouchScreen: mE,
        menuStack: XE
      } = (0, oE.m)(["screenshotMode", "isTouchScreen", "menuStack"]), uE = XE.length > 0, pE = (0, VE.k)("localPlayerAlive");
      return (0, OE.useEffect)((() => {
        !EE || !uE && mE && pE || (0, Zc.j)()
      }), [EE, uE, mE, pE]), (0, OE.useEffect)((() => Zc.j), []), (0, OE.useEffect)((() => {
        if (EE) return document.documentElement.classList.add(tc), (0, xX.j)(KX.A.ScreenshotMode, KX.A.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(tc), (0, xX.j)(KX.A.ScreenshotMode, 0, "screenshotMode")
        }
      }), [EE]), EE ? (0, QX.createPortal)((0, CE.jsx)(OL, {}), document.body) : null
    }));

    function OL() {
      const {
        t: EE
      } = (0, yE.F)(), [mE, XE] = (0, OE.useState)(!1), [uE, pE] = (0, OE.useState)(0), [lE, UE] = (0, OE.useState)(null), DE = function() {
        const [EE, mE] = (0, OE.useState)(EL);
        return (0, OE.useEffect)((() => (mL.add(mE), mE(EL), () => {
          mL.delete(mE)
        })), []), EE
      }(), qE = (0, OE.useRef)(), IE = (0, OE.useRef)(!1);
      (0, OE.useEffect)((() => () => {
        clearTimeout(qE.current)
      }), []);
      const cE = EE => {
          clearTimeout(qE.current), UE(EE), EE && (qE.current = setTimeout((() => {
            UE(null)
          }), 2e3))
        },
        LE = (mE, XE) => {
          switch (mE) {
            case "saved":
              cE(EE("screenshotMode:saved"));
              break;
            case "denied":
              cE(EE("screenshotMode:denied"));
              break;
            case "needsTap":
              EL.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), cE(EE("screenshotMode:saveWaitingFirst"))) : XL([...EL, XE])
          }
        },
        ME = mE => {
          console.error("Screenshot mode: the photo wasn't saved", mE), cE(EE(mE instanceof Zc.b ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, CE.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, CE.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, CE.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), uE > 0 && (0, CE.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, uE), (0, CE.jsx)(bO.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": EE("screenshotMode:back"),
          onClick: Zc.j,
          children: (0, CE.jsx)(fE.d, {
            name: "arrow-left"
          })
        }), (0, CE.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": EE("screenshotMode:takePhoto"),
          "aria-busy": mE,
          onClick: () => {
            (async () => {
              if (!mE) {
                XE(!0), cE(null);
                try {
                  const EE = await (0, Zc.m)();
                  pE((EE => EE + 1)), LE(await (0, ac.f)(EE), EE)
                } catch (EE) {
                  ME(EE)
                } finally {
                  XE(!1)
                }
              }
            })()
          },
          children: (0, CE.jsx)(fE.d, {
            name: "camera-alt"
          })
        }), null !== lE ? (0, CE.jsx)(bO.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: lE
        }) : DE.length > 0 && (0, CE.jsxs)(bO.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (IE.current) return;
            IE.current = !0;
            const [EE] = EL;
            XL(EL.slice(1));
            const mE = mE => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", mE), (0, dc.b)(EE, EE.name), LE("saved", EE)
            };
            (0, ac.i)(EE).then((XE => {
              "needsTap" === XE ? mE(XE) : LE(XE, EE)
            }), mE).catch(ME).finally((() => {
              IE.current = !1
            }))
          },
          children: [(0, CE.jsx)(fE.d, {
            name: "image"
          }), EE("screenshotMode:savePhoto"), DE.length > 1 && ` (${DE.length})`]
        })]
      })
    }
    var pL = XE(7816),
      lL = XE(7895);
    const UL = (0, OE.forwardRef)((function(EE, mE) {
        let {
          text: XE,
          className: uE,
          children: OE
        } = EE;
        return XE.hasText ? (0, CE.jsx)("div", {
          ref: mE,
          className: lE()("HudTextPanel", uE, {
            NoBackground: !XE.showBackground
          }),
          children: null !== OE && void 0 !== OE ? OE : (0, CE.jsx)(qE.c, {
            text: XE.content
          })
        }) : null
      })),
      DL = (0, OE.memo)((function() {
        const EE = (0, JE.o)("middleTextTop"),
          [mE, XE] = (0, OE.useState)(null),
          uE = (0, Cl.I)(mE);
        return EE.hasText ? (0, CE.jsx)("div", {
          className: lE()("MiddleTextTopContainer", {
            MiddleTextTopBelow: uE
          }),
          children: (0, CE.jsx)(UL, {
            ref: XE,
            className: "MiddleTextTop",
            text: EE
          })
        }) : null
      }));
    var qL = XE(769),
      CL = XE(7081);
    const IL = (0, OE.memo)((function() {
      const {
        t: EE
      } = (0, yE.F)(), [mE, XE] = (0, OE.useState)(!1), uE = (0, OE.useRef)(!1), pE = function(EE) {
        let {
          gameNameWithVariation: mE,
          lobbyName: XE
        } = EE;
        if ((0, qL.k)(mE)) return "customGame";
        if ((0, yD.u)(XE)) return "lobby";
        return null
      }((0, VE.k)("connectedGame"));
      if (!pE || mE) return null;
      const lE = CL.c[pE];
      return (0, CE.jsx)(pD.g, {
        tooltipInner: (0, CE.jsx)("div", {
          children: EE(lE.reportButtonTooltip)
        }),
        children: (0, CE.jsx)("div", {
          children: (0, CE.jsx)(hO.T, {
            onClick: () => {
              uE.current || (uE.current = !0, (0, CL.e)(lE).then((EE => {
                null !== EE && void 0 !== EE && EE.selectedPolicyId && (LE.gameBridge.send("reportLobbyOrGame", {
                  target: pE,
                  policy: EE.selectedPolicyId,
                  details: EE.dD
                }), XE(!0))
              })).finally((() => {
                uE.current = !1
              })))
            }
          })
        })
      })
    }));
    var cL = XE(38896);
    const LL = (0, OE.memo)((function(EE) {
      let {
        logoFace: mE
      } = EE;
      const {
        t: XE
      } = (0, yE.F)(), {
        userContext: uE,
        isUserContextUpdating: pE
      } = (0, wO.d)(), {
        lobbyName: lE,
        shownLobbyName: UE
      } = (0, VE.k)("connectedGame"), DE = (0, cL.b)(), [qE, IE] = (0, OE.useState)(null);
      return (0, OE.useEffect)((() => {
        pE || CU.b.getFavouriteLobbies(uE).then((EE => {
          console.log("Got favourite lobbies", EE), IE(EE)
        }))
      }), [pE, uE]), (0, CE.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, CE.jsxs)("div", {
          className: "InGameHeaderLogo",
          onMouseDown: EE => {
            EE.stopPropagation(), EE.preventDefault()
          },
          onClick: () => {
            Dm.f.toggleFromKey(qm.H)
          },
          children: [mE && (0, CE.jsx)(YU.b, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, CE.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, CE.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === DE && (0, CE.jsx)(YU.b, {}), DE]
        }), (0, CE.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, CE.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: UE
        }), (0, yD.u)(lE) && (0, CE.jsx)(pD.g, {
          tooltipInner: (0, CE.jsx)("div", {
            children: XE(null !== qE && qE.includes(lE) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, CE.jsx)("div", {
            children: (0, CE.jsx)(hO.A, {
              isLiked: null !== qE && qE.includes(lE),
              onClick: () => {
                try {
                  if (!qE) return;
                  qE.includes(lE) ? (CU.b.unfavouriteLobby(uE, lE).catch((EE => {
                    console.error("Failed to favourite lobby", EE)
                  })), IE(qE.filter((EE => EE !== lE)))) : (CU.b.favouriteLobby(uE, lE).catch((EE => {
                    console.error("Failed to favourite lobby", EE)
                  })), IE([...qE, lE]))
                } catch (EE) {
                  console.error("Failed to like lobby", EE)
                }
              },
              isLoading: null === qE
            })
          })
        }), (0, CE.jsx)(IL, {})]
      })
    }));
    var ML = XE(4537),
      eL = XE(4232);

    function AL(EE) {
      let {
        hudId: mE,
        glyph: XE,
        name: uE,
        noaAction: OE,
        analyticsClick: pE,
        onClick: UE,
        touchPressOn: DE = "pointerup",
        cameraKeeper: qE = !1,
        children: IE
      } = EE;
      const {
        isTouchScreen: cE
      } = (0, oE.m)(["isTouchScreen"]);
      return (0, CE.jsxs)(hO.V, {
        className: lE()("LeftMenuButton", null !== mE && Mm.q[mE]),
        title: uE,
        analyticsClick: pE,
        showPress: !0,
        touchPressOn: DE,
        cameraKeeper: qE && cE,
        focusOnClick: !1,
        onClick: UE,
        children: [XE, (0, CE.jsx)("span", {
          className: "VisuallyHidden",
          children: uE
        }), IE && (0, CE.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: IE
        }), null !== OE && !cE && (0, CE.jsx)(vc.c, {
          className: "LeftMenuButtonKey",
          noaAction: OE,
          padHidesKey: !0
        })]
      })
    }
    const PL = (0, OE.memo)((function(EE) {
        let {
          showChat: mE
        } = EE;
        const {
          isTouchScreen: XE
        } = (0, oE.m)(["isTouchScreen"]), uE = (0, Dm.j)(), pE = (0, Sm.e)(), UE = (0, eL.o)(), {
          t: DE
        } = (0, yE.F)(), qE = (0, uU.s)((0, lu.f)().hudElements, !0).join(), IE = ((0, qm.p)(uE) || !(0, qm.h)(uE)) && !(XE && pE), LE = (0, OE.useRef)(!1);
        return (0, OE.useLayoutEffect)((() => {
          if (XE && "" !== qE) return cE.n.DI(Mm.v), () => {
            cE.n.DI(Mm.v)
          }
        }), [XE, qE, IE, mE]), IE ? (0, CE.jsxs)("div", {
          className: lE()("LeftMenuButtons", {
            Fill: !XE
          }),
          "data-holds-camera-keeper": XE ? "" : void 0,
          onPointerDownCapture: () => {
            LE.current = (0, HX.e)()
          },
          children: [(0, CE.jsx)(AL, {
            hudId: "settings",
            glyph: (0, CE.jsx)(YU.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }),
            name: DE("general:menu"),
            noaAction: "OpenSettings",
            cameraKeeper: !0,
            onClick: () => {
              Dm.f.toggleFromKey(qm.H)
            }
          }), XE && mE && (0, CE.jsx)(AL, {
            hudId: "menuChat",
            glyph: (0, CE.jsx)(fE.d, {
              name: "comment-dots"
            }),
            name: DE("general:chat"),
            noaAction: null,
            onClick: () => {
              LE.current || (0, HX.q)()
            }
          }), uX.featureFlags.useSocialFeatures && (0, CE.jsx)(AL, {
            hudId: "social",
            glyph: (0, CE.jsx)(fE.d, {
              name: "user-group"
            }),
            name: DE("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Dm.f.openPage(vE.o.SOCIAL)
            },
            children: (0, CE.jsx)(ML.d, {})
          }), (0, CE.jsx)(AL, {
            hudId: "perspective",
            glyph: (0, CE.jsx)(fE.d, {
              name: "video"
            }),
            name: DE("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            onClick: EE => {
              (0, gX.e)(KX.y.Pov, EE.nativeEvent)
            }
          }), (0, CE.jsx)(AL, {
            hudId: "emotes",
            glyph: (0, CE.jsx)(fE.d, {
              name: eL.g.icon
            }),
            name: DE("general:emotes"),
            noaAction: eL.g.noaAction,
            onClick: eL.g.open
          }), !XE && UE.map((EE => (0, CE.jsx)(AL, {
            hudId: null,
            glyph: (0, CE.jsx)(fE.d, {
              name: EE.icon
            }),
            name: DE("general:invite"),
            noaAction: EE.noaAction,
            onClick: EE.open
          }, EE.id)))]
        }) : null
      })),
      oL = (0, OE.memo)((function() {
        const EE = (0, JE.c)();
        return (0, CE.jsx)(CE.Fragment, {
          children: EE.map(((EE, mE) => (0, CE.jsx)(UL, {
            className: "HeaderChip",
            text: EE
          }, mE)))
        })
      }));
    var JL = XE(38714);
    const TL = (0, OE.memo)((function(EE) {
      let {
        position: mE
      } = EE;
      return (0, SX.d)("experimentalNewHud") ? (0, CE.jsx)(yL, {
        position: mE
      }) : null
    }));

    function yL(EE) {
      let {
        position: mE
      } = EE;
      const {
        clientEscMenuOptions: XE,
        sessionReplayRecording: uE,
        isTouchScreen: OE
      } = (0, oE.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), pE = (0, JE.l)("hideCoordinates"), {
        t: UE
      } = (0, yE.F)();
      return (0, JL.f)(XE, OE) !== mE ? null : (0, CE.jsxs)("div", {
        className: lE()("HudInfo", {
          TopLeft: "topLeft" === mE,
          TopRight: "topRight" === mE,
          BottomLeft: "bottomLeft" === mE,
          Hotbar: "hotbar" === mE,
          Touch: OE
        }),
        children: [(0, CE.jsx)("div", {
          className: lE()("HudInfoSegment", {
            Hidden: !XE.showFPS
          }),
          children: (0, CE.jsx)(jc, {
            show: XE.showFPS,
            asText: uE,
            outlined: !0
          })
        }), !pE && XE.showCoordinates && (0, CE.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": UE("hudInfo:worldPosition"),
          children: [(0, CE.jsx)(fE.d, {
            name: "globe"
          }), (0, CE.jsx)(Sc, {
            outlined: !0
          })]
        }), !pE && XE.showChunkCoordinates && (0, CE.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": UE("hudInfo:chunk"),
          children: [(0, CE.jsx)(fE.d, {
            name: "grid-2"
          }), (0, CE.jsx)(ic, {
            outlined: !0
          })]
        }), (0, CE.jsx)("div", {
          className: "HudInfoChips",
          children: (0, CE.jsx)(oL, {})
        })]
      })
    }
    const bL = (0, OE.memo)((function(EE) {
      let {
        showChat: mE
      } = EE;
      const {
        isTouchScreen: XE
      } = (0, oE.m)(["isTouchScreen"]), uE = (0, OE.useRef)(null), pE = (0, OE.useRef)(null), lE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        const EE = (0, Cl.P)(uE.current, document.documentElement, Cl.j),
          mE = (0, Cl.P)(pE.current, lE.current, "--chat-column-height");
        return () => {
          EE(), mE()
        }
      }), []), (0, CE.jsxs)(CE.Fragment, {
        children: [(0, CE.jsxs)("div", {
          className: Cl.p,
          ref: uE,
          "data-holds-camera-keeper": XE ? "" : void 0,
          children: [(0, CE.jsx)(LL, {
            logoFace: !1
          }), (0, CE.jsx)(PL, {
            showChat: mE
          })]
        }), (0, CE.jsx)("div", {
          className: "TopLeftElements",
          ref: pE,
          "data-holds-camera-keeper": "",
          children: (0, CE.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: mE && (0, CE.jsx)(BX, {})
          })
        }), (0, CE.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: lE,
          children: (0, CE.jsx)(TL, {
            position: "topLeft"
          })
        })]
      })
    }));
    var HL = XE(12636),
      hL = XE(42256),
      jL = XE(39050),
      zL = XE(42264),
      QL = XE(38801),
      SL = XE(3930),
      iL = XE(3414),
      sL = XE(3453),
      RL = XE.n(sL);
    const BL = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      fL = "EV_boolean",
      KL = "EV_double",
      gL = "EV_string",
      WL = "EV_doubleArr",
      xL = "EV_armour",
      NL = "EV_other",
      FL = "EV_cosmetics",
      wL = "OEV_boolean",
      GL = "OEV_int",
      vL = "OEV_double",
      nL = "OEV_string",
      VL = "OEV_stringArr",
      YL = "OEV_meshScaling",
      kL = "IV_int",
      rL = "IV_string",
      ZL = "IV_doubleArr",
      dL = "IV_double",
      aL = "HV_int",
      tL = "HV_slots",
      EM = "EnvV_string",
      mM = "EnvV_double",
      XM = "EnvV_doubleArr",
      uM = "EnvV_boolean",
      OM = {
        type: gL,
        name: gL,
        position: WL,
        rotation: WL,
        scale: KL,
        speed: KL,
        jumping: fL,
        crouching: fL,
        cameraPitch: KL,
        armSwinging: fL,
        heldItemName: gL,
        heldItemEnchantmentTier: gL,
        pose: gL,
        followingEId: gL,
        ridingVehicleEId: gL,
        leaderboardTop: gL,
        meshKind: gL,
        meshOpts: gL,
        followingOffset: WL,
        shouldMatchFollowingEntityRotation: fL,
        meshOffset: WL,
        baseRenderHeading: KL,
        armour: xL,
        Ic: NL,
        playerCustomisations: FL,
        variation: gL,
        metaInfo: gL,
        soundName: gL,
        volume: KL,
        refDistance: KL,
        maxHearDist: KL,
        rate: KL,
        aiState: gL,
        meshAttachments: gL,
        meshParticleSystems: gL,
        breaking: gL
      },
      pM = {
        opacity: vL,
        zIndex: GL,
        overlayColour: nL,
        canSee: wL,
        meshScaling: YL,
        nameTagInfo: nL,
        multilineTextBox: nL,
        hasPriorityNametag: wL,
        ranks: VL,
        nameColour: nL,
        _isAlive: wL,
        _invisibleEffect: wL,
        _invincible: wL,
        killfeedColour: nL,
        hideNameSeed: GL,
        _glowingEffect: wL,
        lockHeadToBody: wL
      },
      lM = {
        itemName: rL,
        amount: kL,
        position: ZL,
        size: dL,
        attributes: rL
      },
      UM = {
        skyBox: EM,
        fogColourOverride: EM,
        fogChunkDistanceOverride: mM,
        cameraTint: XM,
        fogOnSkybox: uM,
        fogBlockDistanceOverride: mM
      },
      DM = {
        type: "array",
        items: "double"
      },
      qM = {
        type: "array",
        items: "int"
      },
      CM = {
        type: "map",
        values: {
          type: "record",
          name: "RecordedArmourPiece",
          fields: [{
            name: "itemName",
            type: "string"
          }, {
            name: "enchantmentTier",
            type: ["null", "string"],
            default: null
          }]
        }
      },
      IM = {
        type: "map",
        values: DM
      };

    function cM(EE, mE) {
      return {
        type: "record",
        name: EE,
        fields: [{
          name: "x",
          type: mE
        }]
      }
    }
    const LM = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cM(wL, "boolean"), cM(GL, "int"), cM(vL, "double"), cM(nL, "string"), cM(VL, {
              type: "array",
              items: "string"
            }), cM(YL, IM)]
          }]
        }
      },
      MM = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cM(fL, "boolean"), cM(KL, "double"), cM(gL, "string"), cM(WL, DM), cM(xL, CM), cM(NL, LM), cM(FL, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      eM = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cM(kL, "int"), cM(rL, "string"), cM(dL, "double"), cM(ZL, DM)]
          }]
        }
      },
      AM = {
        type: "map",
        values: ["null", {
          type: "record",
          name: "RecordedHotbarSlot",
          fields: [{
            name: "name",
            type: "string"
          }, {
            name: "amount",
            type: ["null", "int"],
            default: null
          }, {
            name: "attributes",
            type: "string"
          }]
        }]
      },
      PM = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", cM(aL, "int"), cM(tL, AM)]
        }]
      },
      oM = {
        type: "array",
        items: {
          type: "record",
          name: "PlayerHudDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "int", "double"]
          }]
        }
      },
      JM = {
        type: "array",
        items: {
          type: "record",
          name: "UiElementsDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "string"]
          }]
        }
      },
      TM = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", cM(EM, "string"), cM(mM, "double"), cM(XM, DM), cM(uM, "boolean")]
          }]
        }
      },
      yM = [{
        name: "cc",
        type: "record",
        fields: [{
          name: "pos",
          type: qM
        }, {
          name: "fromBlockId",
          type: "int"
        }, {
          name: "toBlockId",
          type: "int"
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "setBlockData",
        type: "record",
        fields: [{
          name: "pos",
          type: qM
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "chunkAdded",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }, {
        name: "chunkRemoved",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }],
      bM = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "hm",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Qm",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "Sm",
              type: ["null", "string", DM],
              default: null
            }, {
              name: "im",
              type: ["null", "double"],
              default: null
            }, {
              name: "sm",
              type: ["null", "double"],
              default: null
            }]
          }],
          default: null
        }]
      }, {
        name: "animateEntity",
        type: "record",
        fields: [{
          name: "wO",
          type: "string"
        }, {
          name: "GO",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "vO",
          type: "double"
        }, {
          name: "nO",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "RE",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: DM
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "GE",
          type: "string"
        }, {
          name: "dp",
          type: ["null", "double"],
          default: null
        }, {
          name: "ap",
          type: ["null", "double"],
          default: null
        }]
      }, {
        name: "particleEffectPlayed",
        type: "record",
        fields: [{
          name: "opts",
          type: "string"
        }]
      }, {
        name: "flyingMiddleText",
        type: "record",
        fields: [{
          name: "content",
          type: "string"
        }, {
          name: "FE",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "wE",
          type: "int"
        }]
      }, {
        name: "playerKilled",
        type: "record",
        fields: [{
          name: "deadEId",
          type: "string"
        }, {
          name: "killerEId",
          type: "string"
        }, {
          name: "withItem",
          type: "string"
        }, {
          name: "killstreak",
          type: "int"
        }]
      }, {
        name: "customKillfeed",
        type: "record",
        fields: [{
          name: "killer",
          type: {
            type: "record",
            name: "RecordedKillfeedParty",
            fields: [{
              name: "eId",
              type: ["null", "string"],
              default: null
            }, {
              name: "name",
              type: ["null", "string"],
              default: null
            }, {
              name: "colour",
              type: ["null", "string"],
              default: null
            }]
          }
        }, {
          name: "victim",
          type: "RecordedKillfeedParty"
        }, {
          name: "withItem",
          type: "string"
        }]
      }],
      HM = [{
        name: "position",
        type: DM
      }, {
        name: "direction",
        type: DM
      }, {
        name: "firstPerson",
        type: "boolean"
      }, {
        name: "aiming",
        type: "boolean"
      }, {
        name: "reloading",
        type: "boolean"
      }, {
        name: "charging",
        type: "boolean"
      }];

    function hM() {
      const EE = [{
        name: "entities",
        type: {
          type: "map",
          values: MM
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: eM
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: HM
        }
      }, {
        name: "hotbar",
        type: ["null", {
          type: "record",
          name: "HotbarFieldDelta",
          fields: [{
            name: "fullSlotsArray",
            type: "boolean"
          }, {
            name: "entries",
            type: {
              type: "array",
              items: PM
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", oM],
        default: null
      }];
      return EE.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "GE",
              type: "string"
            }, {
              name: "name",
              type: "string"
            }, {
              name: "icon",
              type: "string"
            }, {
              name: "level",
              type: "float"
            }, {
              name: "displayName",
              type: ["null", "string"],
              default: null
            }, {
              name: "endTick",
              type: ["null", "int"],
              default: null
            }, {
              name: "showInNametag",
              type: "boolean"
            }]
          }
        }],
        default: null
      }), EE.push({
        name: "uiElements",
        type: JM
      }, {
        name: "environment",
        type: TM
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: yM
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: bM
        }
      }), EE
    }
    const jM = {
      name: "editState",
      type: {
        type: "record",
        name: "ReplayEditState",
        fields: [{
          name: "cameraKeyframes",
          type: {
            type: "array",
            items: {
              type: "record",
              name: "ReplayCameraKeyframe",
              fields: [{
                name: "KI",
                type: "int"
              }, {
                name: "position",
                type: DM
              }, {
                name: "direction",
                type: DM
              }, {
                name: "easing",
                type: DM
              }]
            }
          }
        }, {
          name: "playbackMark",
          type: ["null", {
            type: "record",
            name: "ReplayPlaybackMark",
            fields: [{
              name: "inTick",
              type: "int"
            }, {
              name: "outTick",
              type: "int"
            }]
          }],
          default: null
        }]
      }
    };
    let zM;

    function QM(EE) {
      if (9 === EE) return zM ??= (mE = [{
        name: "meta",
        type: {
          type: "record",
          name: "RecordingMeta",
          fields: [{
            name: "formatVersion",
            type: "int"
          }, {
            name: "recordedAt",
            type: "string"
          }, {
            name: "Lc",
            type: "int"
          }, {
            name: "keyframeIntervalTicks",
            type: "int"
          }, {
            name: "gameNameWithVariation",
            type: "string"
          }, {
            name: "lobbyName",
            type: "string"
          }, {
            name: "gameName",
            type: "string"
          }, {
            name: "variation",
            type: ["null", "string"],
            default: null
          }, {
            name: "lobbyType",
            type: "int"
          }, {
            name: "localPlayerEntityId",
            type: "string"
          }, {
            name: "serverPlayerEntityId",
            type: "string"
          }]
        }
      }, {
        name: "initialChunks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "InitialChunk",
            fields: [{
              name: "chunkPos",
              type: qM
            }, {
              name: "rle",
              type: "bytes"
            }, {
              name: "sharedBlockData",
              type: "string"
            }]
          }
        }
      }, {
        name: "ticks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "RecordingTick",
            fields: hM()
          }
        }
      }, jM], RL().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: mE
      }, {
        JI: Object.create(null)
      })), zM;
      var mE
    }
    var SM = XE(5843);
    let iM, sM, RM, BM;
    const fM = 12;
    var KM, gM;
    const WM = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 2, 3, 91, 8191, 88, 13, 14, null, 127, 128, 16, 512, 256, 132, 4, 15, 1023, 31, 18, 32, 5, 24, 10, 19, 64, 65535, 909522486, 1549556828, 149, 55296, 56319, 56320, 57343, 65536, 2047, 192, 224, 2097151, 240, 22, 11, 25, 17, 28, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 161, !0, 162, 163, 158, !1, void 0];

    function xM(EE) {
      return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
        var mE, XE, uE, OE, pE, lE, UE;
        for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
          var DE = 'vy{;:#7Z$TUVl,4SxCg3BGc)!EOp<un+=_.>Js2*jH`Dk^X8F9%[i6eYaoQLw/@"NzPIdA|Kf]W~5r?&qt(MhRm}10b'.indexOf(mE[UE]);
          if (DE !== -WM[1])
            if (lE < WM[0]) lE = DE;
            else {
              wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
              do {
                wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
              } while (pE > WM[9]);
              lE = -WM[1]
            }
        }
        return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
      }(gM[EE]) : KM[EE]
    }

    function NM(EE) {
      return typeof ve !== WM[5] && ve ? (new ve).decode(new ne(EE)) : typeof Ve !== WM[5] && Ve ? Ve.from(EE).toString("utf-8") : re(EE)
    }

    function FM() {}

    function wM() {
      wM = function() {}
    }
    var GM, vM;
    wM(KM = {}, gM = ['97:uYrS,jz"]G/y)%o!TKWR>4G', 'y>ir!?s>geEBR!9j9FCeTo7iCe<YFSlOA@<Z3%)u;lg.Y4z+&7":', "~^&i{XKo$UMSp{9OlsYiUmTE+wN]^f$+)T(=NW:J>l", "M.X:7tP!`zjq`{SB5v", "Q^n]MA0>lLd>]f<nHdmT_i~[aBJAQ24Oad|5XQG>U4?toFIspy", 'jKDW32AuE4>&]A`E"L5+>L7izee|kppu9j2ixWPnTUu5_/Fj:S2<Z6.{', "m|hKqMWi%l[]I4vJ~+S5.?v", "<j,ZKWL)338Y1S9jJdU[tAR)E@J5e,E)SD#W7YA,xo&X|to>VKs:}?v", "#K_p%|.itTB,4tXj3gc+U%#6mN=&y", 'W^nYWt_"I37x+43<', "rarWfts8l4`>p2H*", 'feQ=if9"LCVpr!Jgo^H=wf*8EC3&.ES', ".[P[H>Vt=gl,hSjEGo!TU2=q+GJ", ">eI=y6Cy", "{>5#Oj0>[o}Ip(K+FKhK#&@{}N?:u:jE6Bz7c5(Wk$R|5f<>J)Bu4A{|<4X5v", '"sY<*/mlTCQqvFjOSXE~rYM>"aMWw;tjrEmZ7J%N:', "`zHf?t4$!Bsf@2vJQ@)nhKc!V4", "z+n5/&m!m,N4/w!>nz~=%~%XfC~g>(,*t;qTE?FQFSCB6:", "oK*:*R5ikz$7fKCB:dQ6,%f70zWVz:k*%7r%Yrfm_o[", 'z.dW:&T">T>5>OuJjd:+a[g{TB&E8{0`!Kc_!LO{zl.@QAWE', "PCE[f@,3lz%V3Om.uXAK:F@X0Q?:hLK2#ow6$Y*>G,ld728O[ON7r^v", "]V>f_>TE/a$,6xd+4Xt=`a2J[o<fS4ouLLx?erm!e,rroJE<mv", ';G?Ze.Wn8g95"4p)ls,YmK_u9SjYD4D*z]4+g', 'MEwUgtxiyS+5"Ss2gKa9IWjQ.T?"FpqO>dSeD]{n_T[gj8{C', "QBy7ywwn%odwFpO`h*z[vJ!!PTC.+(WElD{", "C=|K$F.nCPN4(9p`&|v?zwc$DzBA+K,", "5zb6d&<$},", "@.!_`erZ9euU8|7!l9}:X/to9TAr:SYuWVM$$t?X#", "#oUfJ/JNk$O", '|)3uvF~"xwSf&Ka<7y', "=)C7%X935@TQV4Pg>o]=t2dq%e@yr:V", "WaO[Xdajql`Ue/j3?VmKUFnlOCH", "FKG5]w3HSlOCbE>!Yd@5#fD31zY4B;", 'kdAKi"an%"XY|A,3YKz=n?uu(oK][Sz+T>@+<8liKNO[$*]++o#U@W%mR3', "}@#U?%m@qw)z)Op<Y@ROH~JWvw|<?E0u;l,Z", "cdo[njNX;e!CJ;gj^+`=&KQg{lwiM{", "))X+a|L,ITjFx;x*$u~6+]z[ugPXy", "`@&9;f#3uPrrA!P!Xl2<AJNg{T:xP,M<&<{", '8@En0]~&TYZdpL/)pSxe>8vgg"}y<MRjm`mibM$!qo5q3;Fpiv', 'yP!_J~R,`V*ibE|sb]W=}MG,S",BJ;', "Sl2:Z@?ixSTxp4GHWae]isWg:TWa;|1<)K:Y}A3AMomt1SR<a@{", "PCP$uRjNglqV<Me<tEv_{tX{", "t|Y7/.@gb@N>kKouR+^+lY/,4g|Gt:_+|z}<*]5j;lH", "e;Y<GRtoyTkU=L?O", 'gS*9|@PQw4#&IL"`t^;', 'Z9T=cA/H%"%Gl80)o;6W66o8VBNZ#h]E06:#3ACE8"lQv**gcoNTJLv', "a7Bu%r6Zc3^", "r^F7SJ)tk$4pv*m<DB_[c?,y", ',o"9o[v$KNkC[(_+nw*TPFY,DzRrJfa<peiZCoSHxgk!EJz+', "@jm5uRp3/LO[q>}>EK#i_eSt7", "t[=]Eoa{", "Jl@+)27|$B0WH/Rpi^A%`qZ6?Sn@&|4", "=[7Z<?hWzTOf9,!uK7OpGMO{", "3=`fH/_o?a7Qy", "|@*nb]T3Nw4&2{", "?+][fWr,<@n@?to>M<{", "aBA%[|NqvP>Po:#3ov", "7eH7z*i{r@Z/[4/u*[M%Af7m^GIrv", ')=Te*8FNNg;8q8T*Aec]"hZA33=z>OPn#TwUisBi[whJF;', '+o*9z*vQ."/]vJlBvPY5;mmlLCF]$xE`P)uW`(:!0C;.F;0c2;$T', "*[0$D[z[@Scs5;", "k@$?BLgX#35VTfb<.edY,", '!uzeMtxJio}cP,Mj,=a]sj,"^V$[mEhjX@ril5v', "ejR+)8s3dNN$1S@CsKPuY(hX|,dG_xpHkD8]O2Iy", "p.n<pejqzT1rd;6p<y", "ATCpwQ0u]BF!.#4pLFaedYI[pL>&+pDEt+i6=eNd(w.UDOAn?|%uP6`Q:", 'd79ee"88FoIPTxf39;#+U%HZw@H!rwHExeb=[~9,Cwor>Q7!sSP[D~K[:', 'e7;=wfZ"X$', "Y@Wu0oen~BaV<MUE([^Z6(6u{3S(oFL)(.5WXQ{$!z^LGJ8*3oo7", '5a;uM?E>`VP"rwPJhz7TD]][:', '5@=p|Jfg_";{a;}cnj;=roGulzOp_F=gr^AWUt"y', "M74Z~MigSP,(xK!<lg[u!iB!E4", "mL!?76h.9l=5Hsv!4wm5J>dQV@;[^fOu", 'A@K<D~gJB3""Hx<H+)*T', "X+MuRRXiECDL(t{s8l*ic?VA`@OFn#NCw+ir]F!$uLY]gO,29B|Y,", "#SG+Y(!J!z56=MNnFj=n{FQj:3:&J;cj2lG+7%Eu2N<@n9R<<K$[m^xJgls", 'Q.{fnRyH9TkC,xU*U"ve<Len7UiZ;(q*bv', '5)ae3@dqLz_!:SqO<DUpfJ5l"a}XS(k3X[7ZPwH>?ghraxjgqLiYG', "1;%fdW4!ZYz]{/u>sS;=p8Y>ng$dssk*EBnii|!JfQEYct[Hev", "d.uW<8R)iN4Q(te<pslWnR>oFwRIyJ<)Zu+]TF@Wgl4Y;2U", "%+[f_>f7LV", "jWK:ka(WmN8ZV4Sj%edKJLhXSP{fF:J+)w8<ssL,Il", "%^,ifF38P3t9{s4", 'R;@:=]!ng"zg.Ey+fa/+xKZZh,ty{E?*s;E?DaXn:e%G1;', "C7X58(p8=Sday", "TWiU:FSH=ozao!Z3o^$[&J?mxgKXdpGjljM#", "lXBWCM<gIT", "aCj9>q1.kG", "!=v?425XSSIrwLAsTjN9Q./)%SS.5L.nY.uY%dY8kG9@K2H3N+M$", "LL+]GKUgE@~=A:0>6B,Wg2V6P3rS;Oz`q^fezXci`B)5n{", "W[wU2jdglzB(mE:2h[bu<iyH{l:~X4Q`N@X]o|cXLBC;y", "+X`ut@/)}BRS4/`2BoL${J}Z_oGC[|HEDCpr&%v", "3l|Km5y,waA:;(FO?C{", "a;Lu3M1jPo$[dSysGe.uTYH>ugB~_9z))S?ZQ6Z35aJ", '!esY/h=Ny"e534jsM*vnNYZy', ">W3r_R=lsNKE@,;C0^C~~%4JOL65hJW2mE):=>.J=P.+x;", "M7CeRiD8a,FGi;&j(7{", 'k@JYHqvJ"lyerJW2FsT?j~S,rV_BTh,', "ad9[%~93i,", "QdM=059~XP#.(9)H.Se<4WdgRe)&R:Z", "+eOuw*v", '/dgf7%G>"$lF]!/)CDBuD9=gX6SpCxA!Dj~6]Y8y[N8ZF;x.7y', '^o4ZJ>ru"6{~5KP!*ocYvJ"HVz!z~O|+mE+<ohhW9oTeM|l', "VOHn3KTE|N^A6972Q^Z?WALurgU;!Ky!`j;uD983sQyTkM_+~zU=|wiWzoJ", "1;@5k(/y", "k)?Z(oMy", "C!^LCyEs", "tg%6lOMs", "z;YH6", "Q)>Pw_[n", "=N@m#%Cn", 'BZY&<$rc_*#PHNeRw4"a{{+M,hJ50=eR,S[|,wB6E!5~AuwZ=Z.Ta', "e?_m*JkCS1}f9w`DZ7O<ii3us|L@qQ`Df]o$22TnZ*}6Y{9^/b", 'Dw"[ZHSP', '5!"b4!jP', "RdJ*FpjP", "qdVT%pGx", "KaC[vzex", "0U7P", "Vr!v8k{&", "H.sJ[K,8", "oor]X", "o4ALM9SG", "r<uyS[]s", "FDan", "yN2QY,.af}P", "a:FqfpCm#OT", "E`&QJ(?l9n`", "VtZIfE8D+&j", "Z`gF#.[b{Oi", 'Eq"&FEmKr!t', "Z`z&yHnbHO`", 'xAtZ[*m"', 'zcdz,T@"', "S)>fD", "zcdz%WF4", "B(tXC", "4n7B2:Zg2HDoU:G9", "B;EUsH&z1.r35.]4", "0ndfx~HTX0yy>$;|", "i;u3P+q}yme%$Gn;", "3:Z~haZ?hKP+(+B", "DU|of!(+", "Gt^]", "f&Czwb=gAOepb0ab", "_IU]9brt51n{(x:Q", "gI=FhQbg%]AHV05b", "fr/h2`ot196J{0k5", "AO@hC$1+}p22>Fg", "5BEh[|*Y", "(n#(SV$Y", "~JU=<", "(n#(yopg", '":E!>', "7tsE(JP=(V[d|J5hEmEM", "JU|M+x>yFxEX$@kbIIA1", "P<AjFYpYh%0${8j`wL1E", 'Y$q,=?g"6DzsmO4+:umU', 'dx+N"$%8', "X$^Wo948", "uNs]|", "qI:j", "OI^WM2`8", ";NXz", "~I,BZf@8", "n!jWYTN8", "A[stQ*_R", "aS$eE7wR", 'l"t<[F4', "G<NK&e/R", "<)1UDrfR", "9>$xc*JR", "9>9t<", 'E!}4^x=vja"`n_gq$!mN_;]', '{E2d>)u"0se9+YbFwX.gIuQ7]fzvV%H', "HZafMA9|EL0#6yYSUZCGy5,", "(:=X24}>5n#_TgzSM)8AW}ioHIpytdY", "_=sW,o2/?{T;ZFMX@xU]I23fGE(ab<g", "QR:I1#UnNsh3Ify{_o:7IJ>n#Qs", "Q.4?!_`", '<=q7+H"8', "?75e", "m>]A@NWG", "5$k7Lo:+", "3t,U", "4#W?mNtv", "/#%]VJ`w"]), wM(Ge = function() {
      var EE, mE, XE, uE = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      wM(EE = void 0, mE = []);
      try {
        wM(EE = Object, mE[WM[11]]("".__proto__.constructor.name))
      } catch (ne) {}
      EE: for (XE = WM[0]; XE < uE[WM[4]]; XE++) try {
        var OE;
        for (EE = uE[XE](), OE = WM[0]; OE < mE[WM[4]]; OE++)
          if (typeof EE[mE[OE]] === WM[5]) continue EE;
        return EE
      } catch (ne) {}
      return EE || this
    }() || {}, ve = Ge.TextDecoder, ne = Ge.Uint8Array, Ve = Ge.qI, Ye = Ge.String || String, ke = Ge.Array || Array, re = function() {
      var EE, mE, XE = new ke(WM[21]);
      return wM(EE = Ye[WM[8]] || Ye.fromCharCode, mE = []),
        function(uE) {
          var OE, pE, lE, UE;
          for (wM(pE = void 0, lE = uE[WM[4]], mE[WM[4]] = WM[0]), UE = WM[0]; UE < lE;) wM(pE = uE[UE++], pE <= WM[20] ? OE = pE : pE <= 223 ? OE = (pE & WM[29]) << WM[7] | uE[UE++] & WM[6] : pE <= 239 ? OE = (pE & WM[27]) << WM[10] | (uE[UE++] & WM[6]) << WM[7] | uE[UE++] & WM[6] : Ye[WM[8]] ? OE = (pE & WM[9]) << WM[30] | (uE[UE++] & WM[6]) << WM[10] | (uE[UE++] & WM[6]) << WM[7] | uE[UE++] & WM[6] : (OE = WM[6], UE += WM[13]), mE[WM[11]](XE[OE] || (XE[OE] = EE(OE))));
          return mE.join("")
        }
    }()), xM(104) + "5" in FM && function() {
      const EE = require("big-integer");
      class mE {
        static randomPrime(mE) {
          const XE = EE.one.shiftLeft(mE - WM[1]),
            uE = EE.one.shiftLeft(mE).prev();
          for (; WM[134];) {
            let mE = EE.randBetween(XE, uE);
            if (mE.isProbablePrime(WM[24])) return mE
          }
        }
        static generate(mE) {
          const XE = EE(65537);
          let uE, OE, pE;
          do {
            wM(uE = this.randomPrime(mE / WM[12]), OE = this.randomPrime(mE / WM[12]), pE = EE.lcm(uE.prev(), OE.prev()))
          } while (EE.gcd(XE, pE).notEquals(WM[1]) || uE.minus(OE).abs().shiftRight(mE / WM[12] - 100).isZero());
          return {
            e: XE,
            n: uE.multiply(OE),
            d: XE.modInv(pE)
          }
        }
        static encrypt(mE, XE, uE) {
          return EE(mE).modPow(uE, XE)
        }
        static decrypt(mE, XE, uE) {
          return EE(mE).modPow(XE, uE)
        }
        static encode(mE) {
          const XE = mE.split("").map((EE => EE.charCodeAt())).join("");
          return EE(XE)
        }
        static decode(EE) {
          const mE = EE.toString();
          let XE = "";
          for (let uE = WM[0]; uE < mE.length; uE += WM[12]) {
            let EE = Number(mE.substr(uE, WM[12]));
            EE <= 30 ? (XE += String.fromCharCode(Number(mE.substr(uE, WM[13]))), uE++) : XE += String.fromCharCode(EE)
          }
          return XE
        }
      }
      module.exports = mE
    }(), (() => {
      function EE(EE) {
        return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
          var mE, XE, uE, OE, pE, lE, UE;
          for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
            var DE = 'RGsclxDknJ2?Iq4;{jEbU~=w`f6.+W3zLY7^VT(@/v]i*d9m<"_:ZgrSBCPAMKeFhQpa!OH|otNu5y}[)8&%0,$>#1X'.indexOf(mE[UE]);
            if (DE !== -WM[1])
              if (lE < WM[0]) lE = DE;
              else {
                wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                do {
                  wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                } while (pE > WM[9]);
                lE = -WM[1]
              }
          }
          return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
        }(gM[EE]) : KM[EE]
      }
      xM(105) in FM && function() {
        var EE, mE = function(mE, XE) {
          var uE, OE = [];
          return wM(uE = mE.length, mE.sort(((EE, mE) => EE - mE)), EE(OE, [], WM[0], uE, mE, XE)), OE
        };
        wM(EE = function(mE, XE, uE, OE, pE, lE) {
          var UE, DE = WM[19];
          if (!(lE < WM[0])) {
            if (lE === WM[0]) return mE.push(XE);
            for (UE = uE; UE < OE && !(pE[UE] > lE); UE++) UE > uE && pE[UE] === pE[UE - WM[1]] || wM(DE = Array.from(XE), DE.push(pE[UE]), EE(mE, DE, UE + WM[1], OE, pE, lE - pE[UE]))
          }
        }, console.log(mE))
      }();
      const mE = WM[22],
        XE = EE(106) + EE(107) + EE(108),
        uE = [WM[0], WM[1], WM[12], WM[13]].map((EE => {
          ! function(EE) {
            typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
              var mE, XE, uE, OE, pE, lE, UE;
              for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                var DE = 'bEn)P1yGh$<D8Y]7wevL*aZMCj!K:+ctm9R`^Fr&?/qV,(fW=Q[@dx;BoNX#TO4SI|HAUg6l{"ksJ%i>z23_0~u.}5p'.indexOf(mE[UE]);
                if (DE !== -WM[1])
                  if (lE < WM[0]) lE = DE;
                  else {
                    wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                    do {
                      wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                    } while (pE > WM[9]);
                    lE = -WM[1]
                  }
              }
              return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
            }(gM[EE]) : KM[EE]
          }(109);
          let mE = WM[0];
          for (let uE = WM[13]; uE >= WM[0]; uE--) {
            function OE(EE) {
              var mE, XE, uE, OE, pE, lE, UE;
              for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                var DE = '}&8|u]cALvnFwxyol5EGmQ`.tT7RaXB^!+"?Vbf[,>p~ZIzK0g:CsJH9Weh_1N)2364#rOM@%{q$<Sj/Pd*i=;k(UDY'.indexOf(mE[UE]);
                if (DE !== -WM[1])
                  if (lE < WM[0]) lE = DE;
                  else {
                    wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                    do {
                      wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                    } while (pE > WM[9]);
                    lE = -WM[1]
                  }
              }
              return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
            }

            function pE(EE) {
              return typeof KM[EE] === WM[5] ? KM[EE] = OE(gM[EE]) : KM[EE]
            }
            pE(119), mE = mE << WM[2] | XE[pE(120) + pE(121)](EE * WM[26] + uE)
          }
          return mE >>> WM[0]
        })),
        OE = (mE, XE) => (EE(122), mE << XE | mE >>> WM[31] - XE),
        pE = (mE, XE, uE, pE, lE) => {
          EE(123) + "X" in FM && function() {
            var EE = function() {
              var EE, mE, XE = WM[0];

              function uE(EE) {
                return qE(UE(cE(EE)))
              }

              function OE(EE, mE) {
                return qE(DE(cE(EE), cE(mE)))
              }

              function pE(EE, mE) {
                return CE(DE(cE(EE), cE(mE)))
              }

              function lE(EE, mE, XE) {
                return IE(DE(cE(EE), cE(mE)), XE)
              }

              function UE(EE) {
                return ME(HE(LE(EE), EE.length * WM[2]))
              }

              function DE(EE, mE) {
                var XE, uE, OE = LE(EE);
                OE.length > WM[22] && (OE = HE(OE, EE.length * WM[2]));
                var pE = Array(WM[22]),
                  lE = Array(WM[22]);
                for (XE = WM[0]; XE < WM[22]; XE++) wM(pE[XE] = OE[XE] ^ WM[38], lE[XE] = OE[XE] ^ WM[39]);
                return uE = HE(pE.concat(LE(mE)), WM[23] + mE.length * WM[2]), ME(HE(lE.concat(uE), WM[23] + WM[24]))
              }

              function qE(EE) {
                var mE, uE, OE, pE;

                function lE(EE) {
                  var mE, XE, uE, OE, pE, lE, UE, DE = 'u"4{;1~v<>5)(bFmEDJP&6QO.Cqz0agBxU%^*y8jd@M2]TLpAINf:X}`7n?Hsile[cwRW3|ZGKk#/h9,_=V$t!+rYoS';
                  for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                    var qE = DE.indexOf(mE[UE]);
                    if (qE !== -WM[1])
                      if (lE < WM[0]) lE = qE;
                      else {
                        wM(lE += qE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                        do {
                          wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                        } while (pE > WM[9]);
                        lE = -WM[1]
                      }
                  }
                  return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                }

                function UE(EE) {
                  return typeof KM[EE] === WM[5] ? KM[EE] = lE(gM[EE]) : KM[EE]
                }
                for (wM(mE = XE ? UE(WM[25]) + UE(133) + UE(134) : UE(WM[25]) + UE(135) + UE(136), uE = "", OE = void 0), pE = WM[0]; pE < EE.length; pE++) wM(OE = EE.charCodeAt(pE), uE += mE.charAt(OE >>> WM[26] & WM[27]) + mE.charAt(OE & WM[27]));
                return uE
              }

              function CE(mE) {
                var XE, uE, OE, pE;

                function lE(EE) {
                  var mE, XE, uE, OE, pE, lE, UE, DE = '1epqlBnJfK<k5Lo.GW,[mA="z}C9xU&43X?uai|MgTD;P8N@:$YEjcvS/HQy(`b0h2>d^O]~_)*rIw%!+sF7ZRt6#V{';
                  for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                    var qE = DE.indexOf(mE[UE]);
                    if (qE !== -WM[1])
                      if (lE < WM[0]) lE = qE;
                      else {
                        wM(lE += qE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                        do {
                          wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                        } while (pE > WM[9]);
                        lE = -WM[1]
                      }
                  }
                  return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                }

                function UE(EE) {
                  return typeof KM[EE] === WM[5] ? KM[EE] = lE(gM[EE]) : KM[EE]
                }
                for (wM(XE = UE(137) + UE(138) + UE(139) + UE(140) + UE(141), uE = "", OE = mE.length), pE = WM[0]; pE < OE; pE += WM[13]) {
                  var DE, qE = mE.charCodeAt(pE) << WM[22] | (pE + WM[1] < OE ? mE.charCodeAt(pE + WM[1]) << WM[2] : WM[0]) | (pE + WM[12] < OE ? mE.charCodeAt(pE + WM[12]) : WM[0]);
                  for (DE = WM[0]; DE < WM[26]; DE++) pE * WM[2] + DE * WM[7] > mE.length * WM[2] ? uE += EE : uE += XE.charAt(qE >>> WM[7] * (WM[13] - DE) & WM[6])
                }
                return uE
              }

              function IE(EE, mE) {
                var XE, uE, OE, pE, lE, UE, DE, qE, CE = mE.length;
                for (XE = Array(), uE = Array(Math.ceil(EE.length / WM[12])), lE = WM[0]; lE < uE.length; lE++) uE[lE] = EE.charCodeAt(lE * WM[12]) << WM[2] | EE.charCodeAt(lE * WM[12] + WM[1]);
                for (; uE.length > WM[0];) {
                  for (wM(qE = Array(), DE = WM[0]), lE = WM[0]; lE < uE.length; lE++) wM(DE = (DE << WM[22]) + uE[lE], UE = Math.floor(DE / CE), DE -= UE * CE), (qE.length > WM[0] || UE > WM[0]) && (qE[qE.length] = UE);
                  wM(XE[XE.length] = DE, uE = qE)
                }
                for (OE = "", lE = XE.length - WM[1]; lE >= WM[0]; lE--) OE += mE.charAt(XE[lE]);
                for (pE = Math.ceil(EE.length * WM[2] / (Math.log(mE.length) / Math.log(WM[12]))), lE = OE.length; lE < pE; lE++) OE = mE[WM[0]] + OE;
                return OE
              }

              function cE(EE) {
                var mE, XE, uE, OE = "";
                for (mE = -WM[1]; ++mE < EE.length;) wM(XE = EE.charCodeAt(mE), uE = mE + WM[1] < EE.length ? EE.charCodeAt(mE + WM[1]) : WM[0]), WM[41] <= XE && XE <= WM[42] && WM[43] <= uE && uE <= WM[44] && wM(XE = WM[45] + ((XE & WM[28]) << WM[34]) + (uE & WM[28]), mE++), XE <= WM[20] ? OE += String.fromCharCode(XE) : XE <= WM[46] ? OE += String.fromCharCode(WM[47] | XE >>> WM[7] & WM[29], WM[21] | XE & WM[6]) : XE <= WM[37] ? OE += String.fromCharCode(WM[48] | XE >>> WM[10] & WM[27], WM[21] | XE >>> WM[7] & WM[6], WM[21] | XE & WM[6]) : XE <= WM[49] && (OE += String.fromCharCode(WM[50] | XE >>> WM[30] & WM[9], WM[21] | XE >>> WM[10] & WM[6], WM[21] | XE >>> WM[7] & WM[6], WM[21] | XE & WM[6]));
                return OE
              }

              function LE(EE) {
                var mE, XE = Array(EE.length >> WM[12]);
                for (mE = WM[0]; mE < XE.length; mE++) XE[mE] = WM[0];
                for (mE = WM[0]; mE < EE.length * WM[2]; mE += WM[2]) XE[mE >> WM[32]] |= (EE.charCodeAt(mE / WM[2]) & WM[3]) << WM[33] - mE % WM[31];
                return XE
              }

              function ME(EE) {
                var mE, XE = "";
                for (mE = WM[0]; mE < EE.length * WM[31]; mE += WM[2]) XE += String.fromCharCode(EE[mE >> WM[32]] >>> WM[33] - mE % WM[31] & WM[3]);
                return XE
              }

              function eE(EE, mE) {
                return EE >>> mE | EE << WM[31] - mE
              }

              function AE(EE, mE) {
                return EE >>> mE
              }

              function PE(EE, mE, XE) {
                return EE & mE ^ ~EE & XE
              }

              function oE(EE, mE, XE) {
                return EE & mE ^ EE & XE ^ mE & XE
              }

              function JE(EE) {
                return eE(EE, WM[12]) ^ eE(EE, WM[17]) ^ eE(EE, WM[51])
              }

              function TE(EE) {
                return eE(EE, WM[7]) ^ eE(EE, WM[52]) ^ eE(EE, WM[53])
              }

              function yE(EE) {
                return eE(EE, WM[9]) ^ eE(EE, WM[30]) ^ AE(EE, WM[13])
              }

              function bE(EE) {
                return eE(EE, WM[54]) ^ eE(EE, WM[35]) ^ AE(EE, WM[34])
              }

              function HE(EE, XE) {
                var uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE = new Array(WM[124], -WM[125], WM[126], -WM[127], WM[128], -WM[129], WM[130], WM[131]);
                for (uE = new Array(WM[36]), wM(EE[XE >> WM[32]] |= WM[21] << WM[33] - XE % WM[31], EE[(XE + WM[36] >> WM[132] << WM[26]) + WM[27]] = XE), cE = WM[0]; cE < EE.length; cE += WM[22]) {
                  for (wM(OE = AE[WM[0]], pE = AE[WM[1]], lE = AE[WM[12]], UE = AE[WM[13]], DE = AE[WM[26]], qE = AE[WM[32]], CE = AE[WM[7]], IE = AE[WM[9]]), LE = WM[0]; LE < WM[36]; LE++) wM(LE < WM[22] ? uE[LE] = EE[LE + cE] : uE[LE] = hE(hE(hE(bE(uE[LE - WM[12]]), uE[LE - WM[9]]), yE(uE[LE - WM[27]])), uE[LE - WM[22]]), ME = hE(hE(hE(hE(IE, TE(DE)), PE(DE, qE, CE)), mE[LE]), uE[LE]), eE = hE(JE(OE), oE(OE, pE, lE)), IE = CE, CE = qE, qE = DE, DE = hE(UE, ME), UE = lE, lE = pE, pE = OE, OE = hE(ME, eE));
                  wM(AE[WM[0]] = hE(OE, AE[WM[0]]), AE[WM[1]] = hE(pE, AE[WM[1]]), AE[WM[12]] = hE(lE, AE[WM[12]]), AE[WM[13]] = hE(UE, AE[WM[13]]), AE[WM[26]] = hE(DE, AE[WM[26]]), AE[WM[32]] = hE(qE, AE[WM[32]]), AE[WM[7]] = hE(CE, AE[WM[7]]), AE[WM[9]] = hE(IE, AE[WM[9]]))
                }
                return AE
              }

              function hE(EE, mE) {
                var XE = (EE & WM[37]) + (mE & WM[37]);
                return (EE >> WM[22]) + (mE >> WM[22]) + (XE >> WM[22]) << WM[22] | XE & WM[37]
              }
              return EE = "", mE = new Array(WM[60], WM[61], -WM[62], -WM[63], WM[64], WM[65], -WM[66], -WM[67], -WM[68], WM[69], WM[70], WM[71], WM[72], -WM[73], -WM[74], -WM[75], -WM[76], -WM[77], WM[78], WM[79], WM[80], WM[81], WM[82], WM[83], -WM[84], -WM[85], -WM[86], -WM[87], -WM[88], -WM[89], WM[90], WM[91], WM[92], WM[93], WM[94], WM[95], WM[96], WM[97], -WM[98], -WM[99], -WM[100], -WM[101], -WM[102], -WM[103], -WM[104], -WM[105], -WM[106], WM[107], WM[108], WM[109], WM[110], WM[111], WM[112], WM[113], WM[114], WM[115], WM[116], WM[117], -WM[118], -WM[119], -WM[120], -WM[121], -WM[122], -WM[123]), {
                hex: uE,
                b64: pE,
                any: lE,
                hex_hmac: OE,
                b64_hmac: pE,
                any_hmac: lE
              }
            }();
            console.log(EE)
          }(), wM(mE[XE] += mE[uE], mE[lE] = OE(mE[lE] ^ mE[XE], WM[22]), mE[pE] += mE[lE], mE[uE] = OE(mE[uE] ^ mE[pE], WM[10]), mE[XE] += mE[uE], mE[lE] = OE(mE[lE] ^ mE[XE], WM[2]), mE[pE] += mE[lE], mE[uE] = OE(mE[uE] ^ mE[pE], WM[9]))
        };
      BM = (EE, XE, OE, lE) => {
        function UE(EE) {
          return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
            var mE, XE, uE, OE, pE, lE, UE;
            for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
              var DE = 'A+8&zEtM]1j#g0dI5_O3,:4~/>@h"|q7W6bQ.X`*=y[m}!%vJF{UupN9wVcTx<SG?(;^)er$HL2ioBZCafnsPDkYRKl'.indexOf(mE[UE]);
              if (DE !== -WM[1])
                if (lE < WM[0]) lE = DE;
                else {
                  wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                  do {
                    wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                  } while (pE > WM[9]);
                  lE = -WM[1]
                }
            }
            return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
          }(gM[EE]) : KM[EE]
        }
        UE(142) in FM && function() {
          var EE = function() {
            var EE, mE, XE = WM[0];

            function uE(EE) {
              return CE(DE(LE(EE)))
            }

            function OE(EE, mE) {
              return CE(qE(LE(EE), LE(mE)))
            }

            function pE(EE, mE) {
              return IE(qE(LE(EE), LE(mE)))
            }

            function lE(EE, mE, XE) {
              return cE(qE(LE(EE), LE(mE)), XE)
            }

            function DE(EE) {
              return eE(hE(ME(EE), EE.length * WM[2]))
            }

            function qE(EE, mE) {
              var XE, uE, OE = ME(EE);
              OE.length > WM[22] && (OE = hE(OE, EE.length * WM[2]));
              var pE = Array(WM[22]),
                lE = Array(WM[22]);
              for (XE = WM[0]; XE < WM[22]; XE++) wM(pE[XE] = OE[XE] ^ WM[38], lE[XE] = OE[XE] ^ WM[39]);
              return uE = hE(pE.concat(ME(mE)), WM[23] + mE.length * WM[2]), eE(hE(lE.concat(uE), WM[23] + WM[24]))
            }

            function CE(EE) {
              var mE, uE, OE, pE;

              function lE(EE) {
                var mE, XE, uE, OE, pE, lE, UE, DE = 'TYgkGjDLHUFJ:lp*4<wu./A1{>9(87x"5%y]|6},#$3?zV;)BXC=W!2&Q0_^v+@c[nPsobMhaIrifKtSZeqNEdOmR`~';
                for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                  var qE = DE.indexOf(mE[UE]);
                  if (qE !== -WM[1])
                    if (lE < WM[0]) lE = qE;
                    else {
                      wM(lE += qE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                      do {
                        wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                      } while (pE > WM[9]);
                      lE = -WM[1]
                    }
                }
                return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
              }

              function UE(EE) {
                return typeof KM[EE] === WM[5] ? KM[EE] = lE(gM[EE]) : KM[EE]
              }
              for (wM(mE = XE ? UE(WM[40]) + UE(150) + UE(151) : UE(WM[40]) + UE(152) + UE(153), uE = "", OE = void 0), pE = WM[0]; pE < EE.length; pE++) wM(OE = EE.charCodeAt(pE), uE += mE.charAt(OE >>> WM[26] & WM[27]) + mE.charAt(OE & WM[27]));
              return uE
            }

            function IE(mE) {
              var XE, uE, OE, pE;

              function lE(EE) {
                var mE, XE, uE, OE, pE, lE, UE, DE = '6HCJU2yI=DE0"mBQ3l5+tcv<KAW8Naguw[?}.1hx`Z~_{]bp(F!V:&j,k;PSLfqr%iXG$4n^oMsYzT>@dO)*Re9/#|7';
                for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                  var qE = DE.indexOf(mE[UE]);
                  if (qE !== -WM[1])
                    if (lE < WM[0]) lE = qE;
                    else {
                      wM(lE += qE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                      do {
                        wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                      } while (pE > WM[9]);
                      lE = -WM[1]
                    }
                }
                return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
              }

              function DE(EE) {
                return typeof KM[EE] === WM[5] ? KM[EE] = lE(gM[EE]) : KM[EE]
              }
              for (wM(XE = UE(154) + UE(155) + DE(156) + DE(157), uE = "", OE = mE.length), pE = WM[0]; pE < OE; pE += WM[13]) {
                var qE, CE = mE.charCodeAt(pE) << WM[22] | (pE + WM[1] < OE ? mE.charCodeAt(pE + WM[1]) << WM[2] : WM[0]) | (pE + WM[12] < OE ? mE.charCodeAt(pE + WM[12]) : WM[0]);
                for (qE = WM[0]; qE < WM[26]; qE++) pE * WM[2] + qE * WM[7] > mE.length * WM[2] ? uE += EE : uE += XE.charAt(CE >>> WM[7] * (WM[13] - qE) & WM[6])
              }
              return uE
            }

            function cE(EE, mE) {
              var XE, uE, OE, pE, lE, UE, DE, qE, CE = mE.length;
              for (XE = Array(), uE = Array(Math.ceil(EE.length / WM[12])), lE = WM[0]; lE < uE.length; lE++) uE[lE] = EE.charCodeAt(lE * WM[12]) << WM[2] | EE.charCodeAt(lE * WM[12] + WM[1]);
              for (; uE.length > WM[0];) {
                for (wM(qE = Array(), DE = WM[0]), lE = WM[0]; lE < uE.length; lE++) wM(DE = (DE << WM[22]) + uE[lE], UE = Math.floor(DE / CE), DE -= UE * CE), (qE.length > WM[0] || UE > WM[0]) && (qE[qE.length] = UE);
                wM(XE[XE.length] = DE, uE = qE)
              }
              for (OE = "", lE = XE.length - WM[1]; lE >= WM[0]; lE--) OE += mE.charAt(XE[lE]);
              for (pE = Math.ceil(EE.length * WM[2] / (Math.log(mE.length) / Math.log(WM[12]))), lE = OE.length; lE < pE; lE++) OE = mE[WM[0]] + OE;
              return OE
            }

            function LE(EE) {
              var mE, XE, uE, OE = "";
              for (mE = -WM[1]; ++mE < EE.length;) wM(XE = EE.charCodeAt(mE), uE = mE + WM[1] < EE.length ? EE.charCodeAt(mE + WM[1]) : WM[0]), WM[41] <= XE && XE <= WM[42] && WM[43] <= uE && uE <= WM[44] && wM(XE = WM[45] + ((XE & WM[28]) << WM[34]) + (uE & WM[28]), mE++), XE <= WM[20] ? OE += String.fromCharCode(XE) : XE <= WM[46] ? OE += String.fromCharCode(WM[47] | XE >>> WM[7] & WM[29], WM[21] | XE & WM[6]) : XE <= WM[37] ? OE += String.fromCharCode(WM[48] | XE >>> WM[10] & WM[27], WM[21] | XE >>> WM[7] & WM[6], WM[21] | XE & WM[6]) : XE <= WM[49] && (OE += String.fromCharCode(WM[50] | XE >>> WM[30] & WM[9], WM[21] | XE >>> WM[10] & WM[6], WM[21] | XE >>> WM[7] & WM[6], WM[21] | XE & WM[6]));
              return OE
            }

            function ME(EE) {
              var mE, XE = Array(EE.length >> WM[12]);
              for (mE = WM[0]; mE < XE.length; mE++) XE[mE] = WM[0];
              for (mE = WM[0]; mE < EE.length * WM[2]; mE += WM[2]) XE[mE >> WM[32]] |= (EE.charCodeAt(mE / WM[2]) & WM[3]) << WM[33] - mE % WM[31];
              return XE
            }

            function eE(EE) {
              var mE, XE = "";
              for (mE = WM[0]; mE < EE.length * WM[31]; mE += WM[2]) XE += String.fromCharCode(EE[mE >> WM[32]] >>> WM[33] - mE % WM[31] & WM[3]);
              return XE
            }

            function AE(EE, mE) {
              return EE >>> mE | EE << WM[31] - mE
            }

            function PE(EE, mE) {
              return EE >>> mE
            }

            function oE(EE, mE, XE) {
              return EE & mE ^ ~EE & XE
            }

            function JE(EE, mE, XE) {
              return EE & mE ^ EE & XE ^ mE & XE
            }

            function TE(EE) {
              return AE(EE, WM[12]) ^ AE(EE, WM[17]) ^ AE(EE, WM[51])
            }

            function yE(EE) {
              return AE(EE, WM[7]) ^ AE(EE, WM[52]) ^ AE(EE, WM[53])
            }

            function bE(EE) {
              return AE(EE, WM[9]) ^ AE(EE, WM[30]) ^ PE(EE, WM[13])
            }

            function HE(EE) {
              return AE(EE, WM[54]) ^ AE(EE, WM[35]) ^ PE(EE, WM[34])
            }

            function hE(EE, XE) {
              var uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE = new Array(WM[124], -WM[125], WM[126], -WM[127], WM[128], -WM[129], WM[130], WM[131]);
              for (uE = new Array(WM[36]), wM(EE[XE >> WM[32]] |= WM[21] << WM[33] - XE % WM[31], EE[(XE + WM[36] >> WM[132] << WM[26]) + WM[27]] = XE), cE = WM[0]; cE < EE.length; cE += WM[22]) {
                for (wM(OE = AE[WM[0]], pE = AE[WM[1]], lE = AE[WM[12]], UE = AE[WM[13]], DE = AE[WM[26]], qE = AE[WM[32]], CE = AE[WM[7]], IE = AE[WM[9]]), LE = WM[0]; LE < WM[36]; LE++) wM(LE < WM[22] ? uE[LE] = EE[LE + cE] : uE[LE] = jE(jE(jE(HE(uE[LE - WM[12]]), uE[LE - WM[9]]), bE(uE[LE - WM[27]])), uE[LE - WM[22]]), ME = jE(jE(jE(jE(IE, yE(DE)), oE(DE, qE, CE)), mE[LE]), uE[LE]), eE = jE(TE(OE), JE(OE, pE, lE)), IE = CE, CE = qE, qE = DE, DE = jE(UE, ME), UE = lE, lE = pE, pE = OE, OE = jE(ME, eE));
                wM(AE[WM[0]] = jE(OE, AE[WM[0]]), AE[WM[1]] = jE(pE, AE[WM[1]]), AE[WM[12]] = jE(lE, AE[WM[12]]), AE[WM[13]] = jE(UE, AE[WM[13]]), AE[WM[26]] = jE(DE, AE[WM[26]]), AE[WM[32]] = jE(qE, AE[WM[32]]), AE[WM[7]] = jE(CE, AE[WM[7]]), AE[WM[9]] = jE(IE, AE[WM[9]]))
              }
              return AE
            }

            function jE(EE, mE) {
              var XE = (EE & WM[37]) + (mE & WM[37]);
              return (EE >> WM[22]) + (mE >> WM[22]) + (XE >> WM[22]) << WM[22] | XE & WM[37]
            }
            return EE = "", mE = new Array(WM[60], WM[61], -WM[62], -WM[63], WM[64], WM[65], -WM[66], -WM[67], -WM[68], WM[69], WM[70], WM[71], WM[72], -WM[73], -WM[74], -WM[75], -WM[76], -WM[77], WM[78], WM[79], WM[80], WM[81], WM[82], WM[83], -WM[84], -WM[85], -WM[86], -WM[87], -WM[88], -WM[89], WM[90], WM[91], WM[92], WM[93], WM[94], WM[95], WM[96], WM[97], -WM[98], -WM[99], -WM[100], -WM[101], -WM[102], -WM[103], -WM[104], -WM[105], -WM[106], WM[107], WM[108], WM[109], WM[110], WM[111], WM[112], WM[113], WM[114], WM[115], WM[116], WM[117], -WM[118], -WM[119], -WM[120], -WM[121], -WM[122], -WM[123]), {
              hex: uE,
              b64: pE,
              any: lE,
              hex_hmac: OE,
              b64_hmac: pE,
              any_hmac: lE
            }
          }();
          console.log(EE)
        }();
        const DE = new DataView(XE[UE(WM[137])], XE[UE(159) + UE(160)], fM),
          qE = new Uint32Array(mE);
        wM(qE[UE(WM[133])](uE), qE[UE(WM[133])](EE, WM[26]), qE[WM[17]] = DE[UE(WM[135]) + UE(WM[136])](WM[0], WM[134]), qE[WM[18]] = DE[UE(WM[135]) + UE(WM[136])](WM[26], WM[134]), qE[WM[27]] = DE[UE(WM[135]) + UE(WM[136])](WM[2], WM[134]));
        const CE = new Uint32Array(mE),
          IE = new Uint8Array(CE[UE(WM[137])]);
        for (let cE = WM[0], LE = OE; cE < lE[UE(164)]; cE += mE * WM[26], LE++) {
          function ME(EE) {
            var mE, XE, uE, OE, pE, lE, UE;
            for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
              var DE = '}wv{]DaA8U@I5"<#o1krW~H4zFt(e;.^/XdLy2QPS[El&$c3p|KTOgB7Vu)*Yx%=,jZ`n0J9CGh6f?mMsN!q_ib:+>R'.indexOf(mE[UE]);
              if (DE !== -WM[1])
                if (lE < WM[0]) lE = DE;
                else {
                  wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                  do {
                    wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                  } while (pE > WM[9]);
                  lE = -WM[1]
                }
            }
            return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
          }

          function eE(EE) {
            return typeof KM[EE] === WM[5] ? KM[EE] = ME(gM[EE]) : KM[EE]
          }

          function AE() {
            ! function(EE) {
              var mE, XE, uE, OE;

              function pE(EE) {
                var mE, XE, uE, OE, pE = [];
                for (wM(mE = WM[0], XE = EE.length, uE = void 0, OE = void 0); mE < XE;) wM(uE = EE.charCodeAt(mE++), uE >= WM[41] && uE <= WM[42] && mE < XE ? (64512 & (OE = EE.charCodeAt(mE++))) == WM[43] ? pE.push(((uE & WM[28]) << WM[34]) + (OE & WM[28]) + WM[45]) : (pE.push(uE), mE--) : pE.push(uE));
                return pE
              }

              function lE(EE) {
                var XE, uE, OE, pE = EE.length;
                for (wM(XE = -WM[1], uE = void 0, OE = ""); ++XE < pE;)(uE = EE[XE]) > WM[37] && wM(uE -= WM[45], OE += mE(uE >>> WM[34] & WM[28] | WM[41]), uE = WM[43] | uE & WM[28]), OE += mE(uE);
                return OE
              }

              function DE(EE) {
                if (EE >= WM[41] && EE <= WM[44]) {
                  function mE(EE) {
                    var mE, XE, uE, OE, pE, lE, UE;
                    for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                      var DE = '4)RA~qj8UnKZwN#"f=Os?,*vY<3yTBFltk>H](g!/&2[i:Vd_1hS$xJ5.XP+;GpLI%CEm|uQ7zc9^eW0rM`{a6@}Dob'.indexOf(mE[UE]);
                      if (DE !== -WM[1])
                        if (lE < WM[0]) lE = DE;
                        else {
                          wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                          do {
                            wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                          } while (pE > WM[9]);
                          lE = -WM[1]
                        }
                    }
                    return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                  }

                  function XE(EE) {
                    return typeof KM[EE] === WM[5] ? KM[EE] = mE(gM[EE]) : KM[EE]
                  }
                  throw Error(XE(166) + XE(167) + XE(168) + EE.toString(WM[22]).toUpperCase() + (XE(169) + XE(170) + XE(171) + XE(172)))
                }
              }

              function qE(EE, XE) {
                return mE(EE >> XE & WM[6] | WM[21])
              }

              function CE(EE) {
                var XE;
                return (4294967168 & EE) == WM[0] ? mE(EE) : (XE = "", (4294965248 & EE) == WM[0] ? XE = mE(EE >> WM[7] & WM[29] | WM[47]) : (4294901760 & EE) == WM[0] ? wM(DE(EE), XE = mE(EE >> WM[10] & WM[27] | WM[48]), XE += qE(EE, WM[7])) : (4292870144 & EE) == WM[0] && wM(XE = mE(EE >> WM[30] & WM[9] | WM[50]), XE += qE(EE, WM[10]), XE += qE(EE, WM[7])), XE += mE(EE & WM[6] | WM[21]))
              }

              function IE() {
                var EE;
                if (OE >= uE) {
                  function mE(EE) {
                    var mE, XE, uE, OE, pE, lE, UE;
                    for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                      var DE = ']hCYMacsTiPqAfdrlE|V^kD:vW9wH7mN45ngZ/.#!3z~8t*,u$62b&IUF1[>O_)jp"XJ<{RKQe=yxLSB`(o};%@0+?G'.indexOf(mE[UE]);
                      if (DE !== -WM[1])
                        if (lE < WM[0]) lE = DE;
                        else {
                          wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                          do {
                            wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                          } while (pE > WM[9]);
                          lE = -WM[1]
                        }
                    }
                    return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                  }

                  function pE(EE) {
                    return typeof KM[EE] === WM[5] ? KM[EE] = mE(gM[EE]) : KM[EE]
                  }
                  throw Error(pE(173))
                }
                if (wM(EE = XE[OE] & WM[3], OE++), (EE & WM[47]) == WM[21]) return EE & WM[6];
                throw Error(function(EE) {
                  return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
                    var mE, XE, uE, OE, pE, lE, UE;
                    for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                      var DE = 'OxZqofGbgAniHhrIP{yQ>J?&"4wWk@B$dMV3;Ft*E#<jDc/TaYs.CL1|(SKeX%:]0z9m!~Ul`}u5)R+6v7,2Np^[_=8'.indexOf(mE[UE]);
                      if (DE !== -WM[1])
                        if (lE < WM[0]) lE = DE;
                        else {
                          wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                          do {
                            wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                          } while (pE > WM[9]);
                          lE = -WM[1]
                        }
                    }
                    return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                  }(gM[EE]) : KM[EE]
                }(174))
              }

              function cE() {
                var EE, mE, pE, lE, qE;
                if (wM(void 0, mE = void 0, pE = void 0, lE = void 0, qE = void 0), OE > uE) {
                  function CE(EE) {
                    var mE, XE, uE, OE, pE, lE, UE;
                    for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                      var DE = ',FDnTL`3Og4S+k{m/Hu"M12?|r@&:vCGf_6YIK$=Z8B~[;(XwUdPscQJj.tx}y%EW0^leqV*>)9iA]ho#!Na5zpR<7b'.indexOf(mE[UE]);
                      if (DE !== -WM[1])
                        if (lE < WM[0]) lE = DE;
                        else {
                          wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                          do {
                            wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                          } while (pE > WM[9]);
                          lE = -WM[1]
                        }
                    }
                    return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                  }

                  function cE(EE) {
                    return typeof KM[EE] === WM[5] ? KM[EE] = CE(gM[EE]) : KM[EE]
                  }
                  throw Error(cE(175))
                }
                if (OE == uE) return WM[138];
                if (wM(EE = XE[OE] & WM[3], OE++), (EE & WM[21]) == WM[0]) return EE;
                if ((EE & WM[48]) == WM[47]) {
                  if (wM(mE = IE(), qE = (EE & WM[29]) << WM[7] | mE), qE >= WM[21]) return qE;
                  {
                    function LE(EE) {
                      var mE, XE, uE, OE, pE, lE, UE;
                      for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                        var DE = '+v[03IQzA9G/YD|Wh(Oi2?LF>@M.]PkjXNt7^Srs:qJ1Vblxagn8uf`E!~Z#)d%H5p_<cU"*R{}&4BTCyo,=6emw$K;'.indexOf(mE[UE]);
                        if (DE !== -WM[1])
                          if (lE < WM[0]) lE = DE;
                          else {
                            wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                            do {
                              wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                            } while (pE > WM[9]);
                            lE = -WM[1]
                          }
                      }
                      return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                    }

                    function ME(EE) {
                      return typeof KM[EE] === WM[5] ? KM[EE] = LE(gM[EE]) : KM[EE]
                    }
                    throw Error(ME(176))
                  }
                }
                if ((EE & WM[50]) == WM[48]) {
                  if (wM(mE = IE(), pE = IE(), qE = (EE & WM[27]) << WM[10] | mE << WM[7] | pE), qE >= 2048) return DE(qE), qE;
                  throw Error(UE(177))
                }
                if ((248 & EE) == WM[50] && (wM(mE = IE(), pE = IE(), lE = IE(), qE = (EE & WM[9]) << WM[30] | mE << WM[10] | pE << WM[7] | lE), qE >= WM[45] && qE <= 1114111)) return qE;
                throw Error(function(EE) {
                  return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
                    var mE, XE, uE, OE, pE, lE, UE;
                    for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                      var DE = 'db=*u9BD7g8oMv5]FQ<{1+Y%n~G.36(|I;[!0"EVR)OZja4ePmsHKph_kw2fSi>`NL@Wy/AJ,xUz#^&qC$T:tXcrl}?'.indexOf(mE[UE]);
                      if (DE !== -WM[1])
                        if (lE < WM[0]) lE = DE;
                        else {
                          wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                          do {
                            wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                          } while (pE > WM[9]);
                          lE = -WM[1]
                        }
                    }
                    return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                  }(gM[EE]) : KM[EE]
                }(178))
              }
              mE = String.fromCharCode, wM(XE = void 0, uE = void 0, OE = void 0), wM(EE.version = function(EE) {
                return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
                  var mE, XE, uE, OE, pE, lE, UE;
                  for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                    var DE = '`G=C,v*eISYw>)Oy$V&+[;4T7kb{9gzNn_PKUqx.80f%WRmpr?#h}H56MBt<A(E/:]@F3|"XsoDia1L^!JlZj2Qd~uc'.indexOf(mE[UE]);
                    if (DE !== -WM[1])
                      if (lE < WM[0]) lE = DE;
                      else {
                        wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                        do {
                          wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                        } while (pE > WM[9]);
                        lE = -WM[1]
                      }
                  }
                  return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
                }(gM[EE]) : KM[EE]
              }(179), EE.encode = function(EE) {
                var mE, XE, uE, OE, lE = pE(EE);
                for (wM(mE = lE.length, XE = -WM[1], uE = void 0, OE = ""); ++XE < mE;) wM(uE = lE[XE], OE += CE(uE));
                return OE
              }, EE.decode = function(EE) {
                var mE, UE;
                for (wM(XE = pE(EE), uE = XE.length, OE = WM[0], mE = [], UE = void 0);
                  (UE = cE()) !== WM[138];) mE.push(UE);
                return lE(mE)
              })
            }(typeof exports === UE(180) + function(EE) {
              return typeof KM[EE] === WM[5] ? KM[EE] = function(EE) {
                var mE, XE, uE, OE, pE, lE, UE;
                for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                  var DE = 'W=64x#<2e;%qoLZ7,I/]Afurn?BjC|":m>R93cNdS}k8sy+[.*zh(1Y!`&_~O0^t)vUwKXDF@$Q5{glEViaJpPGTMHb'.indexOf(mE[UE]);
                  if (DE !== -WM[1])
                    if (lE < WM[0]) lE = DE;
                    else {
                      wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                      do {
                        wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                      } while (pE > WM[9]);
                      lE = -WM[1]
                    }
                }
                return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
              }(gM[EE]) : KM[EE]
            }(181) ? this.utf8 = {} : exports)
          }
          UE(165) in FM && AE(), wM(qE[WM[10]] = LE, CE[UE(WM[133])](qE));
          for (let oE = WM[0]; oE < WM[34]; oE++) {
            function JE(EE) {
              var mE, XE, uE, OE, pE, lE, UE;
              for (wM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = WM[0], pE = WM[0], lE = -WM[1]), UE = WM[0]; UE < XE; UE++) {
                var DE = 'ZGk`:nA;!tq3Pe~#s+mO61r%Tz>U7(|^?@"b$<{8y,4)x5w[09_vJ/&}]=2.*uLKDISfQFVjCNoWEhcYgiHlpadXBMR'.indexOf(mE[UE]);
                if (DE !== -WM[1])
                  if (lE < WM[0]) lE = DE;
                  else {
                    wM(lE += DE * WM[14], OE |= lE << pE, pE += (lE & WM[15]) > WM[16] ? WM[17] : WM[18]);
                    do {
                      wM(uE.push(OE & WM[3]), OE >>= WM[2], pE -= WM[2])
                    } while (pE > WM[9]);
                    lE = -WM[1]
                  }
              }
              return lE > -WM[1] && uE.push((OE | lE << pE) & WM[3]), NM(uE)
            }

            function TE(EE) {
              return typeof KM[EE] === WM[5] ? KM[EE] = JE(gM[EE]) : KM[EE]
            }

            function yE() {
              var EE = function(EE) {
                wM(this.capacity = EE, this.length = WM[0], this.map = {}, this.head = WM[19], this.tail = WM[19])
              };
              wM(EE.prototype.get = function(EE) {
                var mE = this.map[EE];
                return mE ? (this.remove(mE), this.insert(mE.key, mE.val), mE.val) : -WM[1]
              }, EE.prototype.put = function(EE, mE) {
                this.map[EE] ? (this.remove(this.map[EE]), this.insert(EE, mE)) : this.length === this.capacity ? (this.remove(this.head), this.insert(EE, mE)) : (this.insert(EE, mE), this.length++)
              }, EE.prototype.remove = function(EE) {
                var mE, XE = EE.prev;
                (mE = EE.next) && (mE.prev = XE), XE && (XE.next = mE), this.head === EE && (this.head = mE), this.tail === EE && (this.tail = XE), delete this.map[EE.key]
              }, EE.prototype.insert = function(EE, mE) {
                var XE = new List(EE, mE);
                wM(this.tail ? (this.tail.next = XE, XE.prev = this.tail, this.tail = XE) : (this.tail = XE, this.head = XE), this.map[EE] = XE)
              }, console.log(EE))
            }
            TE(182) in FM && yE(), wM(pE(CE, WM[0], WM[26], WM[2], WM[10]), pE(CE, WM[1], WM[32], WM[132], WM[17]), pE(CE, WM[12], WM[7], WM[34], WM[18]), pE(CE, WM[13], WM[9], WM[52], WM[27]), pE(CE, WM[0], WM[32], WM[34], WM[27]), pE(CE, WM[1], WM[7], WM[52], WM[10]), pE(CE, WM[12], WM[9], WM[2], WM[17]), pE(CE, WM[13], WM[26], WM[132], WM[18]))
          }
          for (let bE = WM[0]; bE < mE; bE++) {
            function HE() {
              var EE;
              wM(EE = function(mE, XE, uE) {
                var OE, pE, lE, UE = {};
                if (mE[XE + uE] !== WM[139]) return mE[XE + uE];
                if (XE === uE) return WM[134];
                for (OE = WM[0]; OE < XE.length; OE++) UE[XE[OE]] === WM[139] && (UE[XE[OE]] = WM[0]), UE[uE[OE]] === WM[139] && (UE[uE[OE]] = WM[0]), wM(UE[XE[OE]]++, UE[uE[OE]]--);
                for (pE in UE)
                  if (UE[pE] !== WM[0]) return mE[XE + uE] = WM[138], WM[138];
                for (lE = WM[1]; lE < XE.length; lE++)
                  if (EE(mE, XE.substr(WM[0], lE), uE.substr(WM[0], lE)) && EE(mE, XE.substr(lE), uE.substr(lE)) || EE(mE, XE.substr(WM[0], lE), uE.substr(uE.length - lE)) && EE(mE, XE.substr(lE), uE.substr(WM[0], uE.length - lE))) return mE[XE + uE] = WM[134], WM[134];
                return mE[XE + uE] = WM[138], WM[138]
              }, console.log((function(mE, XE) {
                return EE({}, mE, XE)
              })))
            }
            UE(183) in FM && HE(), CE[bE] += qE[bE]
          }
          const PE = Math[eE(184)](mE * WM[26], lE[eE(185)] - cE);
          for (let hE = WM[0]; hE < PE; hE++) {
            function jE() {
              var EE;
              wM(EE = function(mE, XE, uE, OE, pE, lE) {
                var UE, DE = WM[19];
                if (!(lE < WM[0])) {
                  if (lE === WM[0]) return mE.push(XE);
                  for (UE = uE; UE < OE && !(pE[UE] > lE); UE++) UE > uE && pE[UE] === pE[UE - WM[1]] || wM(DE = Array.from(XE), DE.push(pE[UE]), EE(mE, DE, UE + WM[1], OE, pE, lE - pE[UE]))
                }
              }, console.log((function(mE, XE) {
                var uE, OE = [];
                return wM(uE = mE.length, mE.sort(((EE, mE) => EE - mE)), EE(OE, [], WM[0], uE, mE, XE)), OE
              })))
            }
            eE(186) + "0" in FM && jE(), lE[cE + hE] ^= IE[hE]
          }
        }
      }
    })();
    const nM = ["b", 0, 1, 65, 3, "a", 9, 52, "e", "f", 4, 8, 255, "length", "c", 221, "undefined", void 0, 134, 199, 63, 6, "fromCodePoint", 7, 12, "push", 56, 159, 96, "g", 91, 66, 8191, 88, 13, 14, "d", 2, 111, 109, null, 204, 138, 10, 46, 129, 113, 86, 41, 222, 121, 17, 202, !1, !0, 218, 19, 225, 49, 105, 5, 123, 171, "i", 47, 53, 103, 126, 127, 128];

    function VM(...EE) {
      return EE[nM[13]] = nM[2], typeof ve !== nM[16] && ve ? (new ve).decode(new ne(EE[nM[1]])) : typeof Ve !== nM[16] && Ve ? Ve.from(EE[nM[1]]).toString("utf-8") : re(EE[nM[1]])
    }

    function YM() {}

    function kM() {
      kM = function() {}
    }
    kM(GM = {}, vM = ["(1%+%.zxBjzsgtu3$D1g[~:wOZN", "E(m/mY5B?+@R*kRrP*:VYYlaLG%2OHj{mIV~R5ervI{5OkV{B*PV", "M@Z#H`3r7=B5q,ptdhQ(L7R6TRP~QDWk", "$G(]RL$6iqeH64EGv_*{eN@)VK~", "W%O%M$gVS=]$.1uMqV*d[>JJH", "H1be8wzB%Nq,)(MD6RXyD,`ie1<t04j@nGQ~f)x+@0~24re!pI*Pr$5%oE", '>OPh1PTFcq%"W,xr113Wp?#7]1C~Z|7Lk@]/clK0}Gq,SkcQgqx', ':V5~"R}F`qEvx', "S6!/o%HyUw#kTv~ixNt,+0nr@Gf/6,K!dZ!/Qu22}q5YQ?,LF`)F[wA", "W%xNkN}#PKb", "0f,%z`:feZQD#(*f&VwVb<=x", '[MQ{7*Q$bqm97EBL5Re"dPjV#&"sFpsD".>X1gBF`fs$tH+i94QgK^A', "=2H]Y)Bxd", "v>Ok6$YwA&vXUsmrXx", "pwmyn9_BSwXNdIH&/.H", "LV:31]e$21N<UEn3_f3#Q)_aCE", "6R1~Z`@a!f~&;Y+3i`2hA^;KyqPFwO6i**M/%.Zm", "*f7,/rkyx1fV|mCp}RTW70yC]a={oH", ",GMetiS~:G}4>pZ", "$%^`lN47awpP%vltQwc#.LM&gqSVzEK&Oz^`]D!0]w/$an+C,w.hDyA", "t6eJvl4y9&^eOkNC!DhV,.MtF", 'ZeR3(OfaE>R",?BkyRf%T]zCR.xV>smtK"9~@]M8Y1w.AHI#<HEPSpA', 'pzlN|z]~NBt5}),kfbv%@~^tmNj"8Et3BD|#O2BB>Elg[>t3', "Gw0+;wKJUN|Ic)h", "}T,khg,af26=dO]3)V|#C,6~4E", "zHs~.0SXj2%=Yt`{@1N~(5Q~4RR3S7PMHNu`hOeKV;8WDB9k:E^`f", "P>j%FM>@J=Ys/>@MQn@l3<5x", "GNH/y];~b.8eLs2J3@CyK6fFJ1Y&)rZ", "W{Pg@gI021<", "Mh<#*60&<a{~qr(p|s=;ug<abGAyF1TG2MeJL?A", "Ci6F!$7w+K|WYOinOik#.L`8{1l>X|JfB&Te_D}fPGGgUk;a=`gW$R]06&", 'V,Un9`"%S1j3UE{r9qFJ:p4ye&DH0?)D8>9zryO$SZqsC,Si', 'v%p"pN~ieIBk(1JtcRB{j+:F#jrM}$,ikh~#SY4alww<+(E', "sqH#`w|xtfk)x", "3b8{]yba_=8el(EiozH", '"T[,A^iZ%ZU<u$<&GNO,WPbaM2hk(kqr#hR{P%Www0?"kn$M(zh/*Mf#VPl', "SiKNK67CmwV5R4k#xN#35gaa0f|I`4rD~wm", 'u"Hee<=x', "cfwV))]m6=*$(kc#9V4VA`:Fva0,yE9a4x", 'PN7"]sR6$Ifk?/LaxILJr>Qr(wW.hI1kPH!eE', "W.Wnsr!tQ0N", "H<z,lz^M1I4f=IopT,p{%v2y!GNsGS$k", "%M8{lud+bRJPbE|C/@g`XgFBpB84#(e#mb|d", '?Nq%ngj65I|4I1?!;D7(`I;~(aw"x', '[q53EwrrfN."S>oa##Q~m814AZyev,H{H`4NFY96E1q6RYL4owD{nN>x', "Nf9~HPXr=N}U[(gaKH|#fR&rk>A7dOTaOq)zJuE~kq:4J?%k@qj%H8X~(", "V@eJ9P^iIR,gBdC&F(;%wsD<{=^UEnkf`%=(W]96yf|+fOh", "l%P,pu&`&ZF?0YZay!z3c9Ha7&", "H2?`))p&xh", "}3F~+/f);EnPsB@<W@);+L5%wq2<I|{JEbR{K`VXKIqWe/h", 'S%u~e"z)#>/,bm', 'onq%?Oaa*BE/fD=<V&2(w2oJ72ux^><fnNo#Z)iZl&"4f/X', 'H`^n"rK`k>eGN?U{q*jXB|"x|Z0', '@zoW;R?ByGyxRYxfiR3`ZOk7B>vWutynh(8(ZOWx(w&)3HP3"R:(', "(zb/P^JJf&(/fDTpU%D($R0iWR/,>sOM:M)Fb.VtW&z$G7MtYH>+^)90;E5,x", "xNw%{uba/B!Rbp}COHQg*Mer@Bq=)OL{gM^nivQm", "DVyews&mHNqTwOQCB649jOhB$hn", "[q6P^|JtR.nq$kjr|%6{<<YxqId*84`nqit9n", '!nR(`p_7W+=)Tp"aEI{~b$!6_jR"!?=3"OvdJ', 'gTb#b<[ibf/W$kdJ}_JP4|Q8"qz1yE1LGIb`k<k#%I?2&d!{:sJ~|]RV6=', "o`,V5]&tK+m0QY!4", "xI^+V8yCE2q6_SFDWfwVp$j0dKUj;?:QX`xy9]aCkfQg~|oL(*NPY)K*ahP$A", 'U*Xkk9"x;fg$Fp*J8V@(qrYw;PJfE?3@^M|XqIa#oXQHLm', '9"R~;YL7hGmV:E;a4qD{6$CwV;H9/z~3S1f%>MQ~R2ltjBYL/OAJ>%A', "jO*W|]At1Z^U>sd4ph{(LDA", "_n8(ILG03RO=H]Q3RhG`V5o&*NyUfdjtn6m", "HeD{QpbB9>dN)(", 'jOZWYw"w}fN~(H3@_q6(Gpw7gTq"PH', "cR+37*`V)K1qF]y4z*P,SpTFkR}`+4Tp##P((M&m", "iR#`[9@a`RU=O7h", 'e1H/Jz}@o>gIwSe#Ez|e%.17ZRq6QYTLs"P,t7)x', 'N*4Nq+AXbRB?"tba@wBPsITYx1CE%EK@h2m', "9_0WHO,yR&", "^EXhD7f+80,.+I@M7w[NHO*JKh&VndHtoz19F8LFcf3q9,3r", "<D7,25*0,2=B84C{l1Z;|p4C!ED{X|V4k6g+i214uN?4hS}<~z8(ArV!wf", "QhAJp?2ybTY4$z#rvVH", "rH]%%%/&4Ex7}$lrawp{SYUCxjusSrfL$HIWA8A", "^!,%&wE6zGu4okZ4QGKV=~Y%]2y##/CLxhn/tpZsV", "[__`m/$M`fC", "m23W>L+B?EMk~>jr6DJ(", "Rhzh|]_aZEtPGks&<N#;pD!i|NR2iH", 'Bn.":gI&vIhJh/jr"!^#R+/V9.j=)O9nZ,K%PW!6;PFyV?;', "OwnyFPA", ")_^#[])x&a]j3H>fmjbW7%M`l2TJGzh", "Q%C%EY%BraJG94,LRO`%?0I&wq$+Uvjf", 'iV*#m/:<tGd@$>ya6%(F5YvMJ=]"*>Z', "kqnkF]XtpBL", 'x,G`P0P2IE<)(/.M@z!WoD<Be=]fsB`n`D7"CNHC!q3GQ?d{.R$h', "eNQ(r.KtUamVOH|i!R/N`RR$B>=qND%kVbz(", "aN7h))_)da*&h^<fC*Qlf", '@#2~?^nKt0QO{mWnvGi"{9A!e=P"64ak".!k%vRVBEL', "Gw^]9`qCI>;yx", "pD$N!D##o.j<x", 'Nni"k<4<oX*W$/6i]n+{>Wq)Yw/"bm$L', "[M<#.6^Zs03)&Yh", ']h6(C"22_=:Y3zmJHjP3N0GtGNN4(11L7%wei2AryfOTp,sDUOu`YpL77Z', "%NheI0&6,Ij62plfnz_`ZOOm", "g%eJYp`i2+kk=S)pc3)]H`lF|K+4=r}3h2#``R.0R>pgQ]&i{Ihy)YfCW&p", ")HDF,sA", "wR)3:7bB|N]g<05L16?Pbvt8I.mM|m}!;#hJb$A", "a1J(b<wCXBu4=SFt~H%X#$hB0EOjeHX4o%JPOs<7H", "j,R{TKF(", "Hut]PS$BH,h,cnn", "Vf=QY@&#iz&)qt#", 'v(zVfI3"Fq,<;n', "KuN1d;0qnfw^.{f`=mG3_p7L@8", "=9p^Ush9(*ctox3q.qvnzEWp,8", '2F:G}SI`j,n241~"$iSs1;.`Eq', "/;(3/P1(", 'u*7}]&q"5', "9&Y1F&DUU", "F*uSO&2ek", "HfwSk%~", "P*0f$$[4d{+", "^,p+_)v(", "y,18_1)(", 'ZjUoea{"', 'q=X!$aS"', "fjT(", 'jju9ra;"', "aA}lP", "Fj>fslu", 'Fj.74_<"', "Njs(", "(XqyN}[Q", "1$Xo4K?%", "C4#CVFHRCe", "nVvcMW0Q", "Jd~a", "54%a[", "W`Ia", "~VwCsTv", 'hXtY"{0Q']), kM(Ge = function(...EE) {
      kM(EE[nM[13]] = nM[1], EE[nM[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], EE[nM[2]] = nM[17], EE[nM[14]] = []);
      try {
        kM(EE[nM[2]] = Object, EE[nM[14]][nM[25]]("".__proto__.constructor.name))
      } catch (vM) {}
      EE: for (EE[nM[4]] = nM[1]; EE[nM[4]] < EE[nM[5]][nM[13]]; EE[nM[4]]++) try {
        for (EE[nM[2]] = EE[nM[5]][EE[nM[4]]](), EE[nM[15]] = nM[1]; EE[nM[15]] < EE[nM[14]][nM[13]]; EE[nM[15]]++)
          if (typeof EE[nM[2]][EE[nM[14]][EE[nM[15]]]] === nM[16]) continue EE;
        return EE[nM[2]]
      } catch (vM) {}
      return EE[nM[2]] || this
    }() || {}, ve = Ge.TextDecoder, ne = Ge.Uint8Array, Ve = Ge.qI, Ye = Ge.String || String, ke = Ge.Array || Array, re = function() {
      var EE, mE, XE = new ke(nM[69]);
      return kM(EE = Ye[nM[22]] || Ye.fromCharCode, mE = []),
        function(...uE) {
          for (kM(uE[nM[13]] = nM[2], uE[nM[5]] = nM[17], uE[-nM[19]] = nM[17], uE[-nM[18]] = uE[nM[1]][nM[13]], mE[nM[13]] = nM[1]), uE[nM[10]] = nM[1]; uE[nM[10]] < uE[-nM[18]];) kM(uE[-nM[19]] = uE[nM[1]][uE[nM[10]]++], uE[-nM[19]] <= nM[68] ? uE[nM[5]] = uE[-nM[19]] : uE[-nM[19]] <= 223 ? uE[nM[5]] = (31 & uE[-nM[19]]) << nM[21] | uE[nM[1]][uE[nM[10]]++] & nM[20] : uE[-nM[19]] <= 239 ? uE[nM[5]] = (15 & uE[-nM[19]]) << nM[24] | (uE[nM[1]][uE[nM[10]]++] & nM[20]) << nM[21] | uE[nM[1]][uE[nM[10]]++] & nM[20] : Ye[nM[22]] ? uE[nM[5]] = (uE[-nM[19]] & nM[23]) << 18 | (uE[nM[1]][uE[nM[10]]++] & nM[20]) << nM[24] | (uE[nM[1]][uE[nM[10]]++] & nM[20]) << nM[21] | uE[nM[1]][uE[nM[10]]++] & nM[20] : (uE[nM[5]] = nM[20], uE[nM[10]] += nM[4]), mE[nM[25]](XE[uE[nM[5]]] || (XE[uE[nM[5]]] = EE(uE[nM[5]]))));
          return mE.join("")
        }
    }()), (() => {
      function EE(...EE) {
        return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = function(...EE) {
          for (kM(EE[nM[13]] = nM[2], EE[nM[5]] = 'C(Bmn:rL8]MF9#uZUq>"z!6vwo{354Y/}=`p|;d_Ech~AgaPb1Ge<[fVTjKi$J,*ND%?S&Qs^)+yO7@2txIRlW.0HXk', EE[nM[0]] = "" + (EE[nM[1]] || ""), EE[-nM[27]] = EE[nM[0]].length, EE[nM[10]] = [], EE[nM[31]] = nM[1], EE[nM[21]] = nM[1], EE[nM[29]] = -nM[2]), EE[-nM[26]] = nM[1]; EE[-nM[26]] < EE[-nM[27]]; EE[-nM[26]]++)
            if (EE[nM[28]] = EE[nM[5]].indexOf(EE[nM[0]][EE[-nM[26]]]), EE[nM[28]] !== -nM[2])
              if (EE[nM[29]] < nM[1]) EE[nM[29]] = EE[nM[28]];
              else {
                kM(EE[nM[29]] += EE[nM[28]] * nM[30], EE[nM[31]] |= EE[nM[29]] << EE[nM[21]], EE[nM[21]] += (EE[nM[29]] & nM[32]) > nM[33] ? nM[34] : nM[35]);
                do {
                  kM(EE[nM[10]].push(EE[nM[31]] & nM[12]), EE[nM[31]] >>= nM[11], EE[nM[21]] -= nM[11])
                } while (EE[nM[21]] > nM[23]);
                EE[nM[29]] = -nM[2]
              } return EE[nM[29]] > -nM[2] && EE[nM[10]].push((EE[nM[31]] | EE[nM[29]] << EE[nM[21]]) & nM[12]), VM(EE[nM[10]])
        }(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
      } [][nM[13]] = nM[1], EE(101) in YM && function(...EE) {
        kM(EE[nM[13]] = nM[1], EE[nM[5]] = function(...EE) {
          for (kM(EE[nM[13]] = nM[2], EE[nM[2]] = EE[nM[1]].length, EE[nM[37]] = [], EE[nM[4]] = nM[1]), EE[nM[36]] = nM[1]; EE[nM[36]] < EE[nM[2]]; EE[nM[36]]++) EE[nM[37]].push(EE[nM[36]] !== nM[1] && EE[nM[1]][EE[nM[36]]] > EE[nM[1]][EE[nM[36]] - nM[2]] ? EE[nM[37]][EE[nM[36]] - nM[2]] + nM[2] : nM[2]);
          for (EE[-nM[20]] = EE[nM[2]] - nM[2]; EE[-nM[20]] >= nM[1]; EE[-nM[20]]--) EE[-nM[20]] !== EE[nM[2]] - nM[2] && EE[nM[1]][EE[-nM[20]]] > EE[nM[1]][EE[-nM[20]] + nM[2]] && (EE[nM[37]][EE[-nM[20]]] = Math.max(EE[nM[37]][EE[-nM[20]]], EE[nM[37]][EE[-nM[20]] + nM[2]] + nM[2])), EE[nM[4]] += EE[nM[37]][EE[-nM[20]]];
          return EE[nM[4]]
        }, console.log(EE[nM[5]]))
      }();
      const mE = nM[6],
        XE = EE(102) + EE(nM[66]) + EE(104),
        uE = {
          [nM[6]]: EE(nM[59]) + EE(106) + EE(107) + "1"
        },
        OE = (...mE) => {
          mE[nM[13]] = nM[2], EE(108) in YM && function(...EE) {
            function mE() {}
            EE[nM[13]] = nM[1], kM(EE[nM[5]] = function(...EE) {
              for (kM(EE[nM[13]] = nM[37], EE[nM[41]] = nM[1], EE[nM[0]] = nM[1], EE[nM[38]] = new mE(nM[1]), EE[nM[42]] = EE[nM[38]], EE[nM[8]] = EE[nM[1]], EE[nM[39]] = EE[nM[2]]); EE[nM[8]] !== nM[40] || EE[nM[39]] !== nM[40];) kM(EE[nM[0]] = (EE[nM[8]] ? EE[nM[8]].val : nM[1]) + (EE[nM[39]] ? EE[nM[39]].val : nM[1]) + EE[nM[41]], EE[nM[41]] = Math.floor(EE[nM[0]] / nM[43]), EE[nM[42]].next = new mE(EE[nM[0]] % nM[43]), EE[nM[42]] = EE[nM[42]].next, EE[nM[8]] = EE[nM[8]] ? EE[nM[8]].next : nM[40], EE[nM[39]] = EE[nM[39]] ? EE[nM[39]].next : nM[40]);
              return EE[nM[41]] && (EE[nM[42]].next = new mE(EE[nM[41]])), EE[nM[38]].next
            }, console.log(EE[nM[5]]))
          }();
          const XE = uE[mE[nM[1]]];
          if (!XE) {
            function OE(...EE) {
              for (kM(EE[nM[13]] = nM[2], EE[nM[2]] = '~HUyfu5kiRS_ve^JVps!@wEhPmXT3FC]xYn<9z)d4(j*`[g}bB6I:K#ZlL|ADr{20$;GM"1&ot>OW=7,Qca%8+/.Nq?', EE[nM[0]] = "" + (EE[nM[1]] || ""), EE[-nM[44]] = EE[nM[0]].length, EE[nM[10]] = [], EE[nM[45]] = nM[1], EE[-nM[46]] = nM[1], EE[nM[29]] = -nM[2]), EE[nM[11]] = nM[1]; EE[nM[11]] < EE[-nM[44]]; EE[nM[11]]++)
                if (EE[nM[6]] = EE[nM[2]].indexOf(EE[nM[0]][EE[nM[11]]]), EE[nM[6]] !== -nM[2])
                  if (EE[nM[29]] < nM[1]) EE[nM[29]] = EE[nM[6]];
                  else {
                    kM(EE[nM[29]] += EE[nM[6]] * nM[30], EE[nM[45]] |= EE[nM[29]] << EE[-nM[46]], EE[-nM[46]] += (EE[nM[29]] & nM[32]) > nM[33] ? nM[34] : nM[35]);
                    do {
                      kM(EE[nM[10]].push(EE[nM[45]] & nM[12]), EE[nM[45]] >>= nM[11], EE[-nM[46]] -= nM[11])
                    } while (EE[-nM[46]] > nM[23]);
                    EE[nM[29]] = -nM[2]
                  } return EE[nM[29]] > -nM[2] && EE[nM[10]].push((EE[nM[45]] | EE[nM[29]] << EE[-nM[46]]) & nM[12]), VM(EE[nM[10]])
            }

            function pE(...EE) {
              return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = OE(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
            }
            throw new Error(pE(nM[39]) + pE(110) + pE(nM[38]) + pE(112) + mE[nM[1]])
          }
          return [nM[1], nM[2], nM[37], nM[4], nM[10], nM[60], nM[21], nM[23]].map(((...EE) => (EE[nM[13]] = nM[2], parseInt(XE[function(...EE) {
            return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = function(...EE) {
              for (kM(EE[nM[13]] = nM[2], EE[nM[48]] = 'F,%N/?16(AzRC[50:X&J}gZ8y7oEQ"pPTLB]`rd9=!@xw_vj)I#+24.m<GMH*|;h{tiWYeaSnD3>fcsqU$Kl^uO~Vbk', EE[nM[37]] = "" + (EE[nM[1]] || ""), EE[nM[47]] = EE[nM[37]].length, EE[-nM[50]] = [], EE[-nM[49]] = nM[1], EE[-nM[7]] = nM[1], EE[nM[23]] = -nM[2]), EE[nM[11]] = nM[1]; EE[nM[11]] < EE[nM[47]]; EE[nM[11]]++)
                if (EE[nM[6]] = EE[nM[48]].indexOf(EE[nM[37]][EE[nM[11]]]), EE[nM[6]] !== -nM[2])
                  if (EE[nM[23]] < nM[1]) EE[nM[23]] = EE[nM[6]];
                  else {
                    kM(EE[nM[23]] += EE[nM[6]] * nM[30], EE[-nM[49]] |= EE[nM[23]] << EE[-nM[7]], EE[-nM[7]] += (EE[nM[23]] & nM[32]) > nM[33] ? nM[34] : nM[35]);
                    do {
                      kM(EE[-nM[50]].push(EE[-nM[49]] & nM[12]), EE[-nM[49]] >>= nM[11], EE[-nM[7]] -= nM[11])
                    } while (EE[-nM[7]] > nM[23]);
                    EE[nM[23]] = -nM[2]
                  } return EE[nM[23]] > -nM[2] && EE[-nM[50]].push((EE[-nM[49]] | EE[nM[23]] << EE[-nM[7]]) & nM[12]), VM(EE[-nM[50]])
            }(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
          }(nM[46])](EE[nM[1]] * nM[11], EE[nM[1]] * nM[11] + nM[11]), 16))))
        };
      kM(iM = (...XE) => (XE[nM[13]] = nM[2], EE(114) + "X" in YM && function(...EE) {
        kM(EE[nM[13]] = nM[1], EE[nM[5]] = function(...mE) {
          return mE[nM[13]] = nM[37], EE[nM[0]]({}, mE[nM[1]], mE[nM[2]])
        }, EE[nM[0]] = function(...mE) {
          if (kM(mE[nM[13]] = nM[4], mE[nM[5]] = {}), mE[nM[1]][mE[nM[2]] + mE[nM[37]]] !== nM[17]) return mE[nM[1]][mE[nM[2]] + mE[nM[37]]];
          if (mE[nM[2]] === mE[nM[37]]) return nM[54];
          for (mE[-nM[51]] = nM[1]; mE[-nM[51]] < mE[nM[2]].length; mE[-nM[51]]++) mE[nM[5]][mE[nM[2]][mE[-nM[51]]]] === nM[17] && (mE[nM[5]][mE[nM[2]][mE[-nM[51]]]] = nM[1]), mE[nM[5]][mE[nM[37]][mE[-nM[51]]]] === nM[17] && (mE[nM[5]][mE[nM[37]][mE[-nM[51]]]] = nM[1]), kM(mE[nM[5]][mE[nM[2]][mE[-nM[51]]]]++, mE[nM[5]][mE[nM[37]][mE[-nM[51]]]]--);
          for (mE[-nM[52]] in mE[nM[5]])
            if (mE[nM[5]][mE[-nM[52]]] !== nM[1]) return mE[nM[1]][mE[nM[2]] + mE[nM[37]]] = nM[53], nM[53];
          for (mE[nM[21]] = nM[2]; mE[nM[21]] < mE[nM[2]].length; mE[nM[21]]++)
            if (EE[nM[0]](mE[nM[1]], mE[nM[2]].substr(nM[1], mE[nM[21]]), mE[nM[37]].substr(nM[1], mE[nM[21]])) && EE[nM[0]](mE[nM[1]], mE[nM[2]].substr(mE[nM[21]]), mE[nM[37]].substr(mE[nM[21]])) || EE[nM[0]](mE[nM[1]], mE[nM[2]].substr(nM[1], mE[nM[21]]), mE[nM[37]].substr(mE[nM[37]].length - mE[nM[21]])) && EE[nM[0]](mE[nM[1]], mE[nM[2]].substr(mE[nM[21]]), mE[nM[37]].substr(nM[1], mE[nM[37]].length - mE[nM[21]]))) return mE[nM[1]][mE[nM[2]] + mE[nM[37]]] = nM[54], nM[54];
          return mE[nM[1]][mE[nM[2]] + mE[nM[37]]] = nM[53], nM[53]
        }, console.log(EE[nM[5]]))
      }(), XE[nM[1]] >= mE), sM = (...mE) => {
        function XE(...EE) {
          return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = function(...EE) {
            for (kM(EE[nM[13]] = nM[2], EE[nM[56]] = 'u%"08x}#+9(OYTWj3IZJ.sUF/v<qhPNDfRS&2n{^e$?=Gz*rg6;Ai`!o5Xd]t,HLQ1@maE)~|wVkl74B:_p>KMc[bCy', EE[nM[0]] = "" + (EE[nM[1]] || ""), EE[nM[55]] = EE[nM[0]].length, EE[nM[58]] = [], EE[nM[8]] = nM[1], EE[nM[6]] = nM[1], EE[nM[23]] = -nM[2]), EE[nM[11]] = nM[1]; EE[nM[11]] < EE[nM[55]]; EE[nM[11]]++)
              if (EE[-nM[57]] = EE[nM[56]].indexOf(EE[nM[0]][EE[nM[11]]]), EE[-nM[57]] !== -nM[2])
                if (EE[nM[23]] < nM[1]) EE[nM[23]] = EE[-nM[57]];
                else {
                  kM(EE[nM[23]] += EE[-nM[57]] * nM[30], EE[nM[8]] |= EE[nM[23]] << EE[nM[6]], EE[nM[6]] += (EE[nM[23]] & nM[32]) > nM[33] ? nM[34] : nM[35]);
                  do {
                    kM(EE[nM[58]].push(EE[nM[8]] & nM[12]), EE[nM[8]] >>= nM[11], EE[nM[6]] -= nM[11])
                  } while (EE[nM[6]] > nM[23]);
                  EE[nM[23]] = -nM[2]
                } return EE[nM[23]] > -nM[2] && EE[nM[58]].push((EE[nM[8]] | EE[nM[23]] << EE[nM[6]]) & nM[12]), VM(EE[nM[58]])
          }(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
        }
        mE[nM[13]] = nM[37], EE(115) + nM[8] in YM && function(...EE) {
          kM(EE[nM[13]] = nM[1], EE[nM[5]] = function(...mE) {
            return kM(mE[nM[13]] = nM[37], mE[nM[37]] = [], mE[nM[4]] = mE[nM[1]].length, mE[nM[1]].sort(((EE, mE) => EE - mE)), EE[-nM[59]](mE[nM[37]], [], nM[1], mE[nM[4]], mE[nM[1]], mE[nM[2]])), mE[nM[37]]
          }, EE[-nM[59]] = function(...mE) {
            if (kM(mE[nM[13]] = nM[21], mE[nM[21]] = nM[40]), !(mE[nM[60]] < nM[1])) {
              if (mE[nM[60]] === nM[1]) return mE[nM[1]].push(mE[nM[2]]);
              for (mE[nM[0]] = mE[nM[37]]; mE[nM[0]] < mE[nM[4]] && !(mE[nM[10]][mE[nM[0]]] > mE[nM[60]]); mE[nM[0]]++) mE[nM[0]] > mE[nM[37]] && mE[nM[10]][mE[nM[0]]] === mE[nM[10]][mE[nM[0]] - nM[2]] || kM(mE[nM[21]] = Array.from(mE[nM[2]]), mE[nM[21]].push(mE[nM[10]][mE[nM[0]]]), EE[-nM[59]](mE[nM[1]], mE[nM[21]], mE[nM[0]] + nM[2], mE[nM[4]], mE[nM[10]], mE[nM[60]] - mE[nM[10]][mE[nM[0]]]))
            }
          }, console.log(EE[nM[5]]))
        }();
        const uE = crypto[XE(116) + XE(117) + XE(118)](new Uint8Array(fM)),
          pE = SM[nM[0]][XE(119) + XE(120)](mE[nM[2]], {
            [XE(nM[50])]: nM[2]
          });
        BM(OE(mE[nM[1]]), uE, nM[2], pE);
        const lE = new Uint8Array(fM + pE[XE(122)]);
        return kM(lE[XE(nM[61])](uE), lE[XE(nM[61])](pE, fM)), lE
      }, RM = (...EE) => {
        function mE(...EE) {
          return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = function(...EE) {
            for (kM(EE[nM[13]] = nM[2], EE[nM[2]] = 'vLQfdIJrRca6H%#X$nj/qeo(D"[,5hwCYui9p>x8V2)g=~1M!B0`*_+s]&3t4<m;GAU:WlTk^EKO{yN@F}|S7Pb.z?Z', EE[nM[37]] = "" + (EE[nM[1]] || ""), EE[nM[47]] = EE[nM[37]].length, EE[nM[36]] = [], EE[nM[60]] = nM[1], EE[nM[6]] = nM[1], EE[nM[29]] = -nM[2]), EE[-nM[62]] = nM[1]; EE[-nM[62]] < EE[nM[47]]; EE[-nM[62]]++)
              if (EE[nM[63]] = EE[nM[2]].indexOf(EE[nM[37]][EE[-nM[62]]]), EE[nM[63]] !== -nM[2])
                if (EE[nM[29]] < nM[1]) EE[nM[29]] = EE[nM[63]];
                else {
                  kM(EE[nM[29]] += EE[nM[63]] * nM[30], EE[nM[60]] |= EE[nM[29]] << EE[nM[6]], EE[nM[6]] += (EE[nM[29]] & nM[32]) > nM[33] ? nM[34] : nM[35]);
                  do {
                    kM(EE[nM[36]].push(EE[nM[60]] & nM[12]), EE[nM[60]] >>= nM[11], EE[nM[6]] -= nM[11])
                  } while (EE[nM[6]] > nM[23]);
                  EE[nM[29]] = -nM[2]
                } return EE[nM[29]] > -nM[2] && EE[nM[36]].push((EE[nM[60]] | EE[nM[29]] << EE[nM[6]]) & nM[12]), VM(EE[nM[36]])
          }(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
        }
        if (EE[nM[13]] = nM[37], EE[nM[2]][mE(124)] < fM) {
          function lE(EE) {
            var mE, XE, uE, OE, pE, lE, UE;
            for (kM(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = nM[1], pE = nM[1], lE = -nM[2]), UE = nM[1]; UE < XE; UE++) {
              var DE = '=%uwYQS|zDE9c@]04pMG*a3$dN6sHnVhoIeFrbKfglR>(#&~"7}m.v{O5/PxZ[`,+;8?kCBJ1^)q:t2AU_iyj<!LTWX'.indexOf(mE[UE]);
              if (DE !== -nM[2])
                if (lE < nM[1]) lE = DE;
                else {
                  kM(lE += DE * nM[30], OE |= lE << pE, pE += (lE & nM[32]) > nM[33] ? nM[34] : nM[35]);
                  do {
                    kM(uE.push(OE & nM[12]), OE >>= nM[11], pE -= nM[11])
                  } while (pE > nM[23]);
                  lE = -nM[2]
                }
            }
            return lE > -nM[2] && uE.push((OE | lE << pE) & nM[12]), VM(uE)
          }

          function UE(...EE) {
            return EE[nM[13]] = nM[2], typeof GM[EE[nM[1]]] === nM[16] ? GM[EE[nM[1]]] = lE(vM[EE[nM[1]]]) : GM[EE[nM[1]]]
          }

          function DE(...EE) {
            kM(EE[nM[13]] = nM[1], EE[nM[5]] = function(...mE) {
              return kM(mE[nM[13]] = nM[2], mE[nM[5]] = []), (mE[nM[1]] === nM[2] || mE[nM[1]] >= nM[10]) && EE[nM[0]](mE[nM[5]], [], mE[nM[1]], nM[1]), mE[nM[5]]
            }, EE[nM[0]] = function(...mE) {
              for (mE[nM[13]] = nM[10], mE[nM[21]] = mE[nM[4]]; mE[nM[21]] < mE[nM[37]]; mE[nM[21]]++) {
                if (mE[nM[2]].length !== mE[nM[21]]) return;
                for (mE[nM[14]] = nM[1]; mE[nM[14]] < mE[nM[37]]; mE[nM[14]]++) EE[-nM[65]](mE[nM[2]], [mE[nM[21]], mE[nM[14]]]) && (kM(mE[nM[2]].push([mE[nM[21]], mE[nM[14]]]), EE[nM[0]](mE[nM[1]], mE[nM[2]], mE[nM[37]], mE[nM[21]] + nM[2])), mE[nM[2]].length === mE[nM[37]] && mE[nM[1]].push(EE[nM[4]](mE[nM[2]])), mE[nM[2]].pop())
              }
            }, EE[nM[4]] = function(...EE) {
              for (kM(EE[nM[13]] = nM[2], EE[nM[2]] = [], EE[nM[64]] = EE[nM[1]].length), EE[nM[4]] = nM[1]; EE[nM[4]] < EE[nM[64]]; EE[nM[4]]++)
                for (EE[nM[2]][EE[nM[4]]] = "", EE[nM[3]] = nM[1]; EE[nM[3]] < EE[nM[64]]; EE[nM[3]]++) EE[nM[2]][EE[nM[4]]] += EE[nM[1]][EE[nM[4]]][nM[2]] === EE[nM[3]] ? "Q" : ".";
              return EE[nM[2]]
            }, EE[-nM[65]] = function(...EE) {
              for (kM(EE[nM[13]] = nM[37], EE[nM[37]] = EE[nM[1]].length), EE[-nM[66]] = nM[1]; EE[-nM[66]] < EE[nM[37]]; EE[-nM[66]]++) {
                if (EE[nM[1]][EE[-nM[66]]][nM[1]] === EE[nM[2]][nM[1]] || EE[nM[1]][EE[-nM[66]]][nM[2]] === EE[nM[2]][nM[2]]) return nM[53];
                if (Math.abs((EE[nM[1]][EE[-nM[66]]][nM[1]] - EE[nM[2]][nM[1]]) / (EE[nM[1]][EE[-nM[66]]][nM[2]] - EE[nM[2]][nM[2]])) === nM[2]) return nM[53]
              }
              return nM[54]
            }, console.log(EE[nM[5]]))
          }
          throw UE(125) + "M" in YM && DE(), new Error(XE)
        }
        const uE = new Uint8Array(EE[nM[2]][mE(nM[67])](fM));
        BM(OE(EE[nM[1]]), EE[nM[2]][mE(nM[67])](nM[1], fM), nM[2], uE);
        const pE = new(SM[nM[0]][mE(nM[68]) + nM[8]])({
          [mE(nM[69])]: nM[54]
        });
        if (pE[mE(nM[45])](uE), pE[mE(130)] || !pE[mE(131)]) throw new Error(XE);
        return pE[mE(132)]
      })
    })();
    var rM = XE(42270);
    let ZM;
    var dM, aM;
    const tM = ["b", 0, 1, 11, 3, 209, 104, 49, "e", 6, "d", 8, 255, "length", 26, 250, 206, "undefined", void 0, "c", 240, 63, "fromCodePoint", 7, 12, "push", 70, 4, 29, 5, 132, 247, 105, 91, 174, 8191, 88, 13, 14, 87, "a", "qI", 96, 97, null, 2, 239, "h", 71, 9, 92, 93, 94, 95, "version"];

    function Ee(...EE) {
      return EE[tM[13]] = tM[2], typeof dM[EE[tM[1]]] === tM[17] ? dM[EE[tM[1]]] = function(...EE) {
        for (ue(EE[tM[13]] = tM[2], EE[-tM[5]] = 'wkHAsGOoN6[B:aY_"j.IZ(L!mKCi`d,W}f<2Q~>P0?9qxTl43^&b5vJ$gtnRy#7pM@D1*E+USuX|%VF=z)]re8/c;h{', EE[tM[0]] = "" + (EE[tM[1]] || ""), EE[tM[4]] = EE[tM[0]].length, EE[tM[10]] = [], EE[tM[8]] = tM[1], EE[tM[9]] = tM[1], EE[tM[7]] = -tM[2]), EE[tM[3]] = tM[1]; EE[tM[3]] < EE[tM[4]]; EE[tM[3]]++)
          if (EE[-tM[6]] = EE[-tM[5]].indexOf(EE[tM[0]][EE[tM[3]]]), EE[-tM[6]] !== -tM[2])
            if (EE[tM[7]] < tM[1]) EE[tM[7]] = EE[-tM[6]];
            else {
              ue(EE[tM[7]] += EE[-tM[6]] * tM[33], EE[tM[8]] |= EE[tM[7]] << EE[tM[9]], EE[tM[9]] += (EE[tM[7]] & tM[35]) > tM[36] ? tM[37] : tM[38]);
              do {
                ue(EE[tM[10]].push(EE[tM[8]] & tM[12]), EE[tM[8]] >>= tM[11], EE[tM[9]] -= tM[11])
              } while (EE[tM[9]] > tM[23]);
              EE[tM[7]] = -tM[2]
            } return EE[tM[7]] > -tM[2] && EE[tM[10]].push((EE[tM[8]] | EE[tM[7]] << EE[tM[9]]) & tM[12]), me(EE[tM[10]])
      }(aM[EE[tM[1]]]) : dM[EE[tM[1]]]
    }

    function me(EE) {
      return typeof ve !== tM[17] && ve ? (new ve).decode(new ne(EE)) : typeof Ve !== tM[17] && Ve ? Ve.from(EE).toString("utf-8") : re(EE)
    }

    function Xe() {}

    function ue() {
      ue = function() {}
    }

    function Oe(EE) {
      const mE = [];
      for (const XE of Object.keys(EE)) {
        const uE = EE[XE];
        for (const EE of Object.keys(uE)) mE.push({
          GE: XE,
          name: EE,
          ...uE[EE]
        })
      }
      return mE
    }
    ue(dM = {}, aM = [']O+`&g$d+a+(#mTI/<T[Q4&.NZ1ND~L`r<^b=>"lftYn.#b<fb1vC', "!}f|TVO5W:z+]K}Q|ToJte`:Vvf(VySWAsaofJ82K@ry:if~y~9|S7M,s", "U3~%0JqIs", "?3E[.%5XUaJovyO", "Y63J;%kc.yI$A>L?}_H", "LX9i(5q8b6BaiYm?rPLs!8.H", '#3Dv#<uak_To^s"Csd?|;rkvWy`@SAZiy@<iz%To}.]1VS)Pi0IS|7uo5I', "CU4`:/glsJ[SRrfjPq+os/%/)_8Q5_N~#WmO6yK4|Ya[9ay?G!*dJl`NRRb", "Z:=5d4UoI64(p>h!8w", "FTNFKrw", "puidhr>nItUk2]6IjCQd}*5nFB5D}UDj%7:WY7(o^J5uw", "{9vW0zrt,Dka6S<~8O_%+y:.;@2A:_5iHplusS7/d(T", "3Wc%l^{<9Yb", '"t0^5pU?9@}A#SBImdF`L5y/26J2k', 'iJHGx~DmoZ1p|Yh"$@8Xb~YM)t)VYGy99Z#X$n/5H69(OGBCQUV5zrYH', "~~N,>*sm.6y", "0C?i^+%.<:?2Sr>Kx<EW*vSX4pe+2rMmh`gOY)>:etqzw", "+udXbp55}_1zWYbiH.$`,0I)}DF+kKN", 'g6QX9^S.lv!%_i8?=<kbovf4tnE+AiHQx7nN"rDOl_6|Vm+W5JH', 'DWU^e58tOn81a#>KJY}6"UYm^to,bnc<=gDvUv#k', "a0Db2JVbxjf(erSW(@T[.tb!#NZii]ij?dGW+Qp!#vo4mA", 's.P6lnf)[YhXW&EK#RLf(%tdyBr+o>oWSTHbaQ)bN["<xU|PBl|CX>X/^tZ=w', 'wtFUdzcoNj#p$YAWET"fXE}mb6Fy`4Z0puG[k33H', "hj~$k=w", 'HpE5hRc!vM/X!RcL}*/5KUd)9YCbZU%P?t`dm&d?)Jk"tsh!>6H', "2J|vvSvoh7O=0sF0f*!,+)1d~IM2F^|Cd6;6", "TtBXPuqIB73uXCfjVKPs:EZnV7)_n^Wj6^5W]5baby{X1r~mBttOl^:H", "nA&i{%*,._DV03s,C_KJ:%ZH", '+3i[Jpd?ZI[i)yfQ/`kF"', "#ZkFRP7O5tGZL#N", "LX)J<8doby}E[Y[", "DJ8sH7=a^y(Ey3>.FBF5C0}HxjvstQ{`h@[dG<LzqBDKnKxIx:`XlV|?B@n.k", "q<S6oQ<H]6:,n~n?<Xbd[)+l7.G#uQz0+9MO!>@!]Ji=TKHQX9H", "g@v`3+e5&t)}9^sW/K3^GQE?]yt", "^W#Wxpy.k:k|6)AK@0dXUQ{z6@DuMS#!w2w,E3Ua*I(SFKFI1!C}jEE?G", "w_;O*Xo)5MM+w", ';3KFRSba+MB<_Y`?^6xd=T(vAJ{vq],,lONFqJVt)60$CG>WgAv$"', "/9>WWUDXs", 'UT/WT]@pvIl7)3"<KCc6+3AakDWop>I?J@9}$]t!Un)pL)*m+w', "sU=%*v`.%@Yj%_Z0/j#[U<;*B@O=,^`9u706t+D*5MCO6y0Io}H", '2t&bcfWdtYg`+Ee<CyF69*PI^6~=YH*KGJrCJl.X":', "aU4^#<%lO$9", "gUqS>#R2{B[~(SSWwyuJNQOlVR,@:r[", "d!b}|&7Xrt,7naY", '%7=`SQM,yj1`S_,m6^pJ{F,/yN+KZ4$d8@#[qz"51tr&NPA,9~jF6yak', '7W#o4+(E]yH,f"e</Y$%FQhdgZl7/E|CtY+`|$3,`R3', ")YB}e50:qR1z=rGI!U6|[/[ntn4sGSN", "z+@N+)`,btrVGG`2%Y!siu4o.:D`5AR9E3mF^|w", '7~RdSQEbzptVlK~IYy|&,0WdaYXu3"idVKAVK5d?I:MlEsXK{j@brE"m3(Cnk', '|jP^C%M.l_anz2U.Cy{N8T$?IMw"H)w9kXk,k$w', "0*,5J]Q:#Bc)k", "ilU%,UXO|7D2aeXKap}OPu0HAM%},GlIz@@bP4Q:EM#Kk", "L*p%$]c8TRDN]K*j9*Y$rFw", "*`[}`4.n/M|14rs>BC9iS)@tyj7u{H", "EW.byylz:Y", "JZhJ3bRdgjVVC^uI3@l5)%Cz3D8Qayd27j!^b|N,`RIi5_<j?OVU5Pw", '9@Nb+yv?,_y^8m(i1T*Xu3PoAI"<HKa', "&:mFge},hn`ERrg2xUgO%&Ua!nB|zS*,u385c5L/xNWR8Q>Kwp8U:", "XT3^9|G?ztU1}A`9fX4u:$LmjJXsuQEIt3SuY7}5SZ:!FE!d", "i@AGt=?t&_3W^3kmcZa[%&2)r6ma=Ydj(UEUwe$?A", '!JoJcR50Dp8&DE"P6pOWqbn*OnfjP+I?t7God#T4l(kJmrC9E9L%vSGp^pY]k', "$@^b4PsQZJ.E!RnQ`ZO5_)Iv&:~A~3ri4tJom4>m{j#Y:_k.U@/^D7>Q__", "e3CS>4:mg@32tS7,W_uJ=X[mqB", ";92SCRsmRgpBKsg<hTp%X7LH&p$", "5U[}P^znJn~u=is~Os_6", '.y]bH76K"DJ^C~0I}l8CLFC/C7q2@yS.jk', "uBrVBrf4d.Z=++iji_W6", "ugLoS)0:on:,us", 'RJoJ`UQQEJI3|YGI17MuglO9h7G"Da{?CX_6`', "(lDV#=0mpg~E4YD,X@a%4bKo|gDD(Q+.", 'Gt(W2zoo<tmmz_EmIJDN+EN,kJgYf"`QfJNbx#aoxg4R=C#jM7bVa', "Jb_FF%Wo{j", "fb>%j)w", "]+bVMQ_kSaZ%Sm8`y7aoFE4kk:XN8mG~!k", "YqIV6)znwDiEU+W9gj*dX%qk{Rtsi>p!jySO;rM.nY", "Tt>^)f95.6cLQiU>C*!s", "Wt/W,5h2Tv)V/Hw.TZmO", 'v@[i"UjIM6_*Y]zi}_1v?g^k', 'V*>5%3jvMyZ=Ny#dFORv2J>.K@Cake;";PxX@QZXs', 'tAF`:%[,KY^Y2>O>|TP%j71Ek6Dul^AWQ!1vnV=t".?[J^D~Xw', '<b+U"U~4Nn*_}AqK)+{dQ8`Nu@a#83>.~j1v~4G?|7/+pAj<:pt}@$Ik', "[U6Ox2f2i@?A#mm2SYS^O$0m7.~3gAo.otZoH)Va/M.7fs$<", 'lUJo"QwnK@J', "<t&}A<S5XZ|+XCPmS*pON<Zn%j[3/Ekqu!rNS&jabIs<k", "d6<}Y)R!p./)o]eLmC&}6Q=tVg.AA>f~R02SB&Bok_&EKGo", "a~YW[7O58a4%_UPIidA", 'nA[}Ny%O|N,%JK[Wu*aW"', "2yiSgb/0FBTD=YsWr9=^Q2VdxB", "dJi[&^IdK7%BDE>md@#XV3T8^_0", "M67`YXBkA:{Cn)}._.bNq].HcME2b>Hm!l~`$+K?$n~uGQ|KW_l5<0YNp.", 'X@VC3*"H', "%7T5K%_k", "4W8{8", "M$pRQz]q", "ezF{!#cq", "*RjBg", "ezF{|}Cq", "%CoSx", "gdWBU$#p", ")[wm}}<p", "thGIJu!A", "t*_y", "v$Mv_=sBvo", "v$=i>T]q", "vd0B", "L6*@(]$q", "vdYS"]), ue(Ge = function(...EE) {
      ue(EE[tM[13]] = tM[1], EE[tM[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], EE[-tM[14]] = tM[18], EE[-tM[15]] = []);
      try {
        ue(EE[-tM[14]] = Object, EE[-tM[15]][tM[25]]("".__proto__.constructor.name))
      } catch (aM) {}
      EE: for (EE[tM[10]] = tM[1]; EE[tM[10]] < EE[tM[16]][tM[13]]; EE[tM[10]]++) try {
        for (EE[-tM[14]] = EE[tM[16]][EE[tM[10]]](), EE[tM[8]] = tM[1]; EE[tM[8]] < EE[-tM[15]][tM[13]]; EE[tM[8]]++)
          if (typeof EE[-tM[14]][EE[-tM[15]][EE[tM[8]]]] === tM[17]) continue EE;
        return EE[-tM[14]]
      } catch (aM) {}
      return EE[-tM[14]] || this
    }() || {}, ve = Ge.TextDecoder, ne = Ge.Uint8Array, Ve = Ge[tM[41]], Ye = Ge.String || String, ke = Ge.Array || Array, re = function() {
      var EE, mE, XE = new ke(128);
      return ue(EE = Ye[tM[22]] || Ye.fromCharCode, mE = []),
        function(...uE) {
          for (ue(uE[tM[13]] = tM[2], uE[tM[2]] = tM[18], uE[-tM[20]] = tM[18], uE[tM[19]] = uE[tM[1]][tM[13]], mE[tM[13]] = tM[1]), uE[tM[10]] = tM[1]; uE[tM[10]] < uE[tM[19]];) ue(uE[-tM[20]] = uE[tM[1]][uE[tM[10]]++], uE[-tM[20]] <= 127 ? uE[tM[2]] = uE[-tM[20]] : uE[-tM[20]] <= 223 ? uE[tM[2]] = (31 & uE[-tM[20]]) << tM[9] | uE[tM[1]][uE[tM[10]]++] & tM[21] : uE[-tM[20]] <= tM[46] ? uE[tM[2]] = (15 & uE[-tM[20]]) << tM[24] | (uE[tM[1]][uE[tM[10]]++] & tM[21]) << tM[9] | uE[tM[1]][uE[tM[10]]++] & tM[21] : Ye[tM[22]] ? uE[tM[2]] = (uE[-tM[20]] & tM[23]) << 18 | (uE[tM[1]][uE[tM[10]]++] & tM[21]) << tM[24] | (uE[tM[1]][uE[tM[10]]++] & tM[21]) << tM[9] | uE[tM[1]][uE[tM[10]]++] & tM[21] : (uE[tM[2]] = tM[21], uE[tM[10]] += tM[4]), mE[tM[25]](XE[uE[tM[2]]] || (XE[uE[tM[2]]] = EE(uE[tM[2]]))));
          return mE.join("")
        }
    }()), Ee(90) in Xe && function(...EE) {
      EE[tM[13]] = tM[1]
    }(), ZM = (...EE) => {
      function mE(...EE) {
        return EE[tM[13]] = tM[2], typeof dM[EE[tM[1]]] === tM[17] ? dM[EE[tM[1]]] = function(...EE) {
          for (ue(EE[tM[13]] = tM[2], EE[tM[2]] = 'PpqurUnABiSKsYMdDltOCocbkVx8Qg1v{3>"5ef2_E.)aG]<wm~W*}R#,[`h$y6&?(|FN4/zZI:0!@TJ=9%j+HXL7^;', EE[-tM[31]] = "" + (EE[tM[1]] || ""), EE[tM[4]] = EE[-tM[31]].length, EE[-tM[39]] = [], EE[tM[8]] = tM[1], EE[-tM[34]] = tM[1], EE[tM[23]] = -tM[2]), EE[tM[11]] = tM[1]; EE[tM[11]] < EE[tM[4]]; EE[tM[11]]++)
            if (EE[-tM[32]] = EE[tM[2]].indexOf(EE[-tM[31]][EE[tM[11]]]), EE[-tM[32]] !== -tM[2])
              if (EE[tM[23]] < tM[1]) EE[tM[23]] = EE[-tM[32]];
              else {
                ue(EE[tM[23]] += EE[-tM[32]] * tM[33], EE[tM[8]] |= EE[tM[23]] << EE[-tM[34]], EE[-tM[34]] += (EE[tM[23]] & tM[35]) > tM[36] ? tM[37] : tM[38]);
                do {
                  ue(EE[-tM[39]].push(EE[tM[8]] & tM[12]), EE[tM[8]] >>= tM[11], EE[-tM[34]] -= tM[11])
                } while (EE[-tM[34]] > tM[23]);
                EE[tM[23]] = -tM[2]
              } return EE[tM[23]] > -tM[2] && EE[-tM[39]].push((EE[tM[8]] | EE[tM[23]] << EE[-tM[34]]) & tM[12]), me(EE[-tM[39]])
        }(aM[EE[tM[1]]]) : dM[EE[tM[1]]]
      }
      EE[tM[13]] = tM[2], Ee(tM[33]) + "r" in Xe && function() {
        var EE, mE = function(...mE) {
          return ue(mE[tM[13]] = tM[45], mE[tM[40]] = [], mE[tM[0]] = mE[tM[1]].length, mE[tM[1]].sort(((EE, mE) => EE - mE)), EE(mE[tM[40]], [], tM[1], mE[tM[0]], mE[tM[1]], mE[tM[2]])), mE[tM[40]]
        };
        ue(EE = function(mE, XE, uE, OE, pE, lE) {
          var UE, DE = tM[44];
          if (!(lE < tM[1])) {
            if (lE === tM[1]) return mE.push(XE);
            for (UE = uE; UE < OE && !(pE[UE] > lE); UE++) UE > uE && pE[UE] === pE[UE - tM[2]] || ue(DE = Array.from(XE), DE.push(pE[UE]), EE(mE, DE, UE + tM[2], OE, pE, lE - pE[UE]))
          }
        }, console.log(mE))
      }();
      const XE = iL[tM[41]][mE(tM[50])](EE[tM[1]][mE(tM[51])], EE[tM[1]][mE(tM[52]) + mE(tM[53])], EE[tM[1]][mE(tM[42]) + mE(tM[43])]),
        uE = XE[mE(tM[42]) + mE(tM[43])] >= tM[27] ? XE[mE(98) + mE(99)](tM[1]) : tM[44];
      if (uE === tM[44] || !(0, rM.j)(uE)) {
        function UE(...EE) {
          for (ue(EE[tM[13]] = tM[2], EE[tM[40]] = '8aAOBeogyI`>XYZ*Cz3cxVL^n0b}&5:t+fJ;ipr1@Nw4~$!s<jD?7%#9{)][h/dEm2UF(6q|.MW_lvu,GQHTkP=S"KR', EE[tM[45]] = "" + (EE[tM[1]] || ""), EE[tM[48]] = EE[tM[45]].length, EE[tM[46]] = [], EE[tM[8]] = tM[1], EE[tM[9]] = tM[1], EE[tM[23]] = -tM[2]), EE[tM[47]] = tM[1]; EE[tM[47]] < EE[tM[48]]; EE[tM[47]]++)
            if (EE[tM[49]] = EE[tM[40]].indexOf(EE[tM[45]][EE[tM[47]]]), EE[tM[49]] !== -tM[2])
              if (EE[tM[23]] < tM[1]) EE[tM[23]] = EE[tM[49]];
              else {
                ue(EE[tM[23]] += EE[tM[49]] * tM[33], EE[tM[8]] |= EE[tM[23]] << EE[tM[9]], EE[tM[9]] += (EE[tM[23]] & tM[35]) > tM[36] ? tM[37] : tM[38]);
                do {
                  ue(EE[tM[46]].push(EE[tM[8]] & tM[12]), EE[tM[8]] >>= tM[11], EE[tM[9]] -= tM[11])
                } while (EE[tM[9]] > tM[23]);
                EE[tM[23]] = -tM[2]
              } return EE[tM[23]] > -tM[2] && EE[tM[46]].push((EE[tM[8]] | EE[tM[23]] << EE[tM[9]]) & tM[12]), me(EE[tM[46]])
        }

        function DE(...EE) {
          return EE[tM[13]] = tM[2], typeof dM[EE[tM[1]]] === tM[17] ? dM[EE[tM[1]]] = UE(aM[EE[tM[1]]]) : dM[EE[tM[1]]]
        }
        return {
          [DE(100) + DE(101)]: !1,
          [tM[54]]: uE
        }
      }
      const OE = XE[mE(102)](tM[27]),
        pE = iM(uE) ? RM(uE, OE) : OE,
        lE = iL[tM[41]][mE(tM[50])](pE[mE(tM[51])], pE[mE(tM[52]) + mE(tM[53])], pE[mE(tM[42]) + mE(tM[43])]);
      return {
        [mE(103) + mE(tM[6])]: !0,
        [tM[54]]: uE,
        [mE(tM[32]) + mE(106)]: lE
      }
    };
    class pe extends Error {
      constructor(EE) {
        super(`Unsupported recording format: header ${null!==EE&&void 0!==EE?EE:"missing"}, reading v${rM.e.join(", v")}`), this.older = void 0, this.older = (0, rM.g)(EE)
      }
    }
    const le = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Ue = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      De = ["itemName", "amount", "position", "size", "attributes"],
      qe = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Ce = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Ic", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      Ie = ["selectedSlotIndex", "slots"],
      ce = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Le(EE) {
      return iL.qI.from(Uint8Array.from(EE))
    }

    function Me(EE) {
      return Array.from(EE)
    }

    function ee(EE, mE) {
      return {
        [EE]: {
          x: mE
        }
      }
    }

    function Ae(EE) {
      if (null === EE || "object" !== typeof EE || Array.isArray(EE)) return EE;
      const mE = Object.keys(EE);
      if (1 !== mE.length) return EE;
      const XE = EE[mE[0]];
      return null !== XE && "object" === typeof XE && !Array.isArray(XE) && "x" in XE ? XE.x : EE
    }

    function Pe(EE, mE) {
      return void 0 === mE ? null : BL.has(EE) ? null === mE ? null : JSON.stringify(mE) : mE
    }

    function oe(EE, mE) {
      return null === mE && BL.has(EE) ? null : "string" === typeof mE && BL.has(EE) ? JSON.parse(mE) : mE
    }

    function Je(EE, mE, XE) {
      return (0, Cm.H)(XE) ? null : ee(EE, Pe(mE, XE))
    }

    function Te(EE, mE) {
      return (0, Cm.H)(mE) ? null : oe(EE, Ae(mE))
    }

    function ye(EE) {
      const mE = {};
      for (const XE in EE) {
        const uE = EE[XE];
        mE[XE] = void 0 === uE ? null : uE
      }
      return mE
    }

    function be(EE) {
      const mE = {};
      for (const XE in EE) {
        const uE = EE[XE];
        null !== uE && void 0 !== uE && (mE[XE] = uE)
      }
      return mE
    }

    function He(EE, mE) {
      return Object.prototype.hasOwnProperty.call(EE, mE)
    }

    function he(EE, mE) {
      const XE = {};
      for (const uE in EE) {
        const OE = EE[uE];
        XE[uE] = mE(OE)
      }
      return XE
    }

    function je(EE, mE, XE) {
      const uE = [];
      for (let OE = 0; OE < mE.length; OE++) {
        const pE = mE[OE];
        He(EE, pE) && uE.push({
          i: OE,
          v: XE(pE, EE[pE])
        })
      }
      return uE
    }

    function ze(EE, mE, XE) {
      const uE = {};
      for (const OE of EE) {
        const EE = mE[OE.i];
        void 0 !== EE ? uE[EE] = XE(EE, OE.v) : console.error(`Unknown Partial field index ${OE.i}`)
      }
      return uE
    }

    function Qe(EE, mE) {
      return (0, Cm.H)(mE) ? null : "Ic" === EE ? function(EE) {
        return ee(NL, je(EE, qe, ((EE, mE) => Je(pM[EE], EE, mE))))
      }(mE) : Je(OM[EE], EE, mE)
    }

    function Se(EE, mE) {
      return (0, Cm.H)(mE) ? null : "Ic" === EE ? function(EE) {
        return (0, Cm.H)(EE) ? null : ze(EE, qe, Te)
      }(Ae(mE)) : Te(EE, mE)
    }

    function ie(EE) {
      const {
        type: mE,
        ...XE
      } = EE, uE = {};
      for (const lE in XE) {
        const EE = XE[lE];
        uE[lE] = Pe(lE, EE)
      }
      if ("chunkAdded" === mE || "chunkRemoved" === mE) uE.rle = Le(uE.rle);
      else if ("playSound" === mE) {
        const EE = uE.Qm;
        uE.Qm = (0, Cm.H)(EE) ? null : ye(EE)
      } else if ("customKillfeed" === mE) {
        var OE, pE;
        uE.killer = ye(null !== (OE = uE.killer) && void 0 !== OE ? OE : {}), uE.victim = ye(null !== (pE = uE.victim) && void 0 !== pE ? pE : {})
      }
      return {
        [mE]: uE
      }
    }

    function se(EE) {
      const mE = Object.keys(EE)[0],
        XE = EE[mE],
        uE = {};
      for (const lE in XE) {
        const EE = XE[lE];
        uE[lE] = oe(lE, EE)
      }
      if ("chunkAdded" === mE || "chunkRemoved" === mE) uE.rle = Me(uE.rle);
      else if ("playSound" === mE) {
        const EE = uE.Qm;
        uE.Qm = (0, Cm.H)(EE) ? null : be(EE)
      } else if ("customKillfeed" === mE) {
        var OE, pE;
        uE.killer = be(null !== (OE = uE.killer) && void 0 !== OE ? OE : {}), uE.victim = be(null !== (pE = uE.victim) && void 0 !== pE ? pE : {})
      } else "animateEntity" === mE && function(EE) {
        const mE = null === EE || void 0 === EE ? void 0 : EE.dO;
        if ((0, Cm.H)(mE)) return;
        for (const XE in mE) mE[XE].scale ??= []
      }(uE.animationScript);
      return {
        type: mE,
        ...uE
      }
    }

    function Re(EE) {
      var mE, XE;
      return (0, Cm.H)(EE) ? null : {
        name: EE.name,
        amount: null !== (mE = EE.amount) && void 0 !== mE ? mE : null,
        attributes: JSON.stringify(null !== (XE = EE.attributes) && void 0 !== XE ? XE : {})
      }
    }

    function Be(EE) {
      if ((0, Cm.H)(EE)) return null;
      const mE = EE;
      return {
        name: mE.name,
        amount: mE.amount,
        attributes: JSON.parse(mE.attributes)
      }
    }

    function fe(EE) {
      if ((0, Cm.H)(EE)) return null;
      const mE = Array.isArray(EE.slots),
        XE = je(EE, Ie, ((EE, mE) => {
          if ((0, Cm.H)(mE)) return null;
          if ("slots" === EE) {
            const EE = Array.isArray(mE) ? function(EE) {
              const mE = {};
              for (let XE = 0; XE < EE.length; XE++) mE[XE] = EE[XE];
              return mE
            }(mE) : mE;
            return ee(tL, function(EE) {
              const mE = {};
              for (const XE in EE) {
                const uE = EE[XE];
                mE[XE] = Re(uE)
              }
              return mE
            }(EE))
          }
          return ee(aL, mE)
        }));
      return {
        fullSlotsArray: mE,
        entries: XE
      }
    }

    function Ke(EE) {
      if ((0, Cm.H)(EE)) return;
      const mE = EE.fullSlotsArray;
      return ze(EE.entries, Ie, ((EE, XE) => {
        if ((0, Cm.H)(XE)) return null;
        if ("slots" === EE) {
          const EE = function(EE) {
            const mE = {};
            for (const XE in EE) {
              const uE = EE[XE];
              mE[Number(XE)] = Be(uE)
            }
            return mE
          }(Ae(XE));
          return mE ? function(EE) {
            const mE = [];
            for (let XE = 0; XE < Cm.l; XE++) mE.push(XE in EE ? EE[XE] : null);
            return mE
          }(EE) : EE
        }
        return Ae(XE)
      }))
    }

    function ge(EE) {
      return {
        entities: he(EE.entities, (EE => je(EE, Ce, Qe))),
        items: he(EE.items, (EE => je(EE, De, ((EE, mE) => Je(lM[EE], EE, mE))))),
        camera: EE.camera,
        hotbar: fe(EE.hotbar),
        playerHud: (0, Cm.H)(EE.playerHud) ? null : je(EE.playerHud, ce, ((EE, mE) => (0, Cm.H)(mE) ? null : function(EE, mE) {
          return {
            [EE]: mE
          }
        }("double", mE))),
        effects: (0, Cm.H)(EE.effects) ? null : Oe(EE.effects),
        uiElements: je(EE.uiElements, le, ((EE, mE) => (0, Cm.H)(mE) ? null : JSON.stringify(mE))),
        environment: je(EE.environment, Ue, ((EE, mE) => Je(UM[EE], EE, mE))),
        structuralEvents: EE.structuralEvents.map(ie),
        ephemeralEvents: EE.ephemeralEvents.map(ie)
      }
    }

    function We(EE) {
      var mE;
      const XE = {
          entities: he(EE.entities, (EE => {
            const mE = ze(EE, Ce, Se),
              XE = mE.type ? (0, SL.n)(mE.type) : null;
            return XE && (mE.type = "Mesh", mE.meshKind = XE.meshKind, mE.meshOpts = XE.meshOpts), mE
          })),
          items: he(EE.items, (EE => ze(EE, De, Te))),
          camera: {
            ...EE.camera,
            charging: null !== (mE = EE.camera.charging) && void 0 !== mE && mE
          },
          uiElements: ze(EE.uiElements, le, ((EE, mE) => "string" === typeof mE ? JSON.parse(mE) : mE)),
          environment: ze(EE.environment, Ue, Te),
          structuralEvents: EE.structuralEvents.map((EE => {
            const mE = se(EE);
            return "cc" === mE.type ? (mE.fromBlockData ??= null, mE.toBlockData ??= null) : "chunkAdded" !== mE.type && "chunkRemoved" !== mE.type || (mE.sharedBlockData ??= []), mE
          })),
          ephemeralEvents: EE.ephemeralEvents.map((EE => se(EE)))
        },
        uE = Ke(EE.hotbar);
      return void 0 !== uE && (XE.hotbar = uE), (0, Cm.H)(EE.playerHud) || (XE.playerHud = ze(EE.playerHud, ce, ((EE, mE) => (0, Cm.H)(mE) ? null : function(EE) {
        if (null === EE || "object" !== typeof EE || Array.isArray(EE)) return EE;
        const mE = Object.keys(EE);
        return 1 !== mE.length || "int" !== mE[0] && "double" !== mE[0] ? EE : EE[mE[0]]
      }(mE)))), (0, Cm.H)(EE.effects) || (XE.effects = function(EE) {
        const mE = {};
        for (const pE of EE) {
          var XE, uE, OE;
          mE[pE.GE] || (mE[pE.GE] = {}), mE[pE.GE][pE.name] = {
            icon: pE.icon,
            level: pE.level,
            displayName: null !== (XE = pE.displayName) && void 0 !== XE ? XE : null,
            endTick: null !== (uE = pE.endTick) && void 0 !== uE ? uE : null,
            showInNametag: null === (OE = pE.showInNametag) || void 0 === OE || OE
          }
        }
        return mE
      }(EE.effects)), XE
    }
    let xe, Ne;
    var Fe, we, Ge, ve, ne, Ve, Ye, ke, re, Ze, de;
    const ae = [1, "b", 0, 59, 78, 9, "g", "e", "f", 4, 8, 255, "length", 2, 84, "undefined", "a", void 0, "c", 144, 194, 63, 6, "fromCodePoint", 7, 12, "push", 91, 5, 134, 3, 90, null, "h", 10, "i", 249, 8191, 88, 13, 14, "d", 181, 208, 236, 25, 85, 174, !1, 103, ".", 52, !0, 197, 54, "Q", 242, 175, 60, 200, 56, 65, 211, 75, 210, 196, 129, 66, 115, 179, "qI", 24, 79, "version"];

    function te(...EE) {
      return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = function(...EE) {
        for (OA(EE[ae[12]] = ae[0], EE[ae[0]] = 'KLf5qPJ3)ABiGQY|Tm[1UnDIVua}CH:78!se,h?*Zv=_WX9bz;.EMkF"0Nd]p+wgtlx/@SjO(#R$c4r2`%<^~>{y&6o', EE[ae[1]] = "" + (EE[ae[2]] || ""), EE[ae[4]] = EE[ae[1]].length, EE[ae[9]] = [], EE[ae[7]] = ae[2], EE[ae[8]] = ae[2], EE[ae[6]] = -ae[0]), EE[-ae[3]] = ae[2]; EE[-ae[3]] < EE[ae[4]]; EE[-ae[3]]++)
          if (EE[ae[5]] = EE[ae[0]].indexOf(EE[ae[1]][EE[-ae[3]]]), EE[ae[5]] !== -ae[0])
            if (EE[ae[6]] < ae[2]) EE[ae[6]] = EE[ae[5]];
            else {
              OA(EE[ae[6]] += EE[ae[5]] * ae[27], EE[ae[7]] |= EE[ae[6]] << EE[ae[8]], EE[ae[8]] += (EE[ae[6]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
              do {
                OA(EE[ae[9]].push(EE[ae[7]] & ae[11]), EE[ae[7]] >>= ae[10], EE[ae[8]] -= ae[10])
              } while (EE[ae[8]] > ae[24]);
              EE[ae[6]] = -ae[0]
            } return EE[ae[6]] > -ae[0] && EE[ae[9]].push((EE[ae[7]] | EE[ae[6]] << EE[ae[8]]) & ae[11]), EA(EE[ae[9]])
      }(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
    }

    function EA(...EE) {
      return EE[ae[12]] = ae[0], typeof ve !== ae[15] && ve ? (new ve).decode(new ne(EE[ae[2]])) : typeof Ve !== ae[15] && Ve ? Ve.from(EE[ae[2]]).toString("utf-8") : re(EE[ae[2]])
    }

    function mA() {}

    function XA(EE, mE, XE, uE = {}, OE, pE, lE, UE) {
      if (pE || (pE = function(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = OE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }), OE || (OE = function(...EE) {
          for (OA(EE[ae[12]] = ae[0], EE[ae[34]] = 'u0,`541y=76b[YBG!9U}On:"qXiPT8CHfatxv>$M{Ql+~ELo]&d<R.WgmwkIJh)/A^Sze*2r%@#KF|V(jscN3p;_?DZ', EE[ae[13]] = "" + (EE[ae[2]] || ""), EE[ae[18]] = EE[ae[13]].length, EE[ae[41]] = [], EE[ae[28]] = ae[2], EE[ae[22]] = ae[2], EE[-ae[36]] = -ae[0]), EE[ae[33]] = ae[2]; EE[ae[33]] < EE[ae[18]]; EE[ae[33]]++)
            if (EE[ae[35]] = EE[ae[34]].indexOf(EE[ae[13]][EE[ae[33]]]), EE[ae[35]] !== -ae[0])
              if (EE[-ae[36]] < ae[2]) EE[-ae[36]] = EE[ae[35]];
              else {
                OA(EE[-ae[36]] += EE[ae[35]] * ae[27], EE[ae[28]] |= EE[-ae[36]] << EE[ae[22]], EE[ae[22]] += (EE[-ae[36]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(EE[ae[41]].push(EE[ae[28]] & ae[11]), EE[ae[28]] >>= ae[10], EE[ae[22]] -= ae[10])
                } while (EE[ae[22]] > ae[24]);
                EE[-ae[36]] = -ae[0]
              } return EE[-ae[36]] > -ae[0] && EE[ae[41]].push((EE[ae[28]] | EE[-ae[36]] << EE[ae[22]]) & ae[11]), EA(EE[ae[41]])
        }), OA(lE = void 0, UE = {
          [pE(80)]: function(...EE) {
            function mE(...EE) {
              return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = function(EE) {
                var mE, XE, uE, OE, pE, lE, UE;
                for (OA(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = ae[2], pE = ae[2], lE = -ae[0]), UE = ae[2]; UE < XE; UE++) {
                  var DE = 'Vwfv~)U&/AkKBC%qsl4+W,HN]S<xFeIzT=h.n{>;YX`3(7i"DMPL*dGOR6[EyZg|2J:p_?@c8^1jQra#tmb$95u!}0o'.indexOf(mE[UE]);
                  if (DE !== -ae[0])
                    if (lE < ae[2]) lE = DE;
                    else {
                      OA(lE += DE * ae[27], OE |= lE << pE, pE += (lE & ae[37]) > ae[38] ? ae[39] : ae[40]);
                      do {
                        OA(uE.push(OE & ae[11]), OE >>= ae[10], pE -= ae[10])
                      } while (pE > ae[24]);
                      lE = -ae[0]
                    }
                }
                return lE > -ae[0] && uE.push((OE | lE << pE) & ae[11]), EA(uE)
              }(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
            }
            OA([
              [EE[ae[1]], EE[ae[18]], EE[ae[13]]], EE[ae[7]]
            ] = de, console[mE(81)]("" + EE[ae[1]][mE(82)](ae[50]) + (mE(83) + mE(ae[14])) + EE[ae[13]][mE(ae[46]) + "me"] + mE(86) + EE[ae[18]]))
          }
        }), mE === pE(87) + pE(ae[38]) && (de = []), mE === pE(89) + pE(ae[31])) {
        function DE(...mE) {
          var XE;
          return mE[ae[12]] = ae[2],
            function(EE) {
              return typeof Fe[EE] === ae[15] ? Fe[EE] = function(...EE) {
                for (OA(EE[ae[12]] = ae[0], EE[-ae[43]] = 't8d/:ND>6sp0]vo5Yi(S.=qfeArLmEPT^9_}@uy+,|x#12`Va{g3?[Z~Hk&FWX)$nURQCJ<M;*hzOK!wl7cGI"4%bBj', EE[ae[13]] = "" + (EE[ae[2]] || ""), EE[ae[30]] = EE[ae[13]].length, EE[ae[45]] = [], EE[ae[28]] = ae[2], EE[-ae[44]] = ae[2], EE[ae[24]] = -ae[0]), EE[-ae[42]] = ae[2]; EE[-ae[42]] < EE[ae[30]]; EE[-ae[42]]++)
                  if (EE[ae[35]] = EE[-ae[43]].indexOf(EE[ae[13]][EE[-ae[42]]]), EE[ae[35]] !== -ae[0])
                    if (EE[ae[24]] < ae[2]) EE[ae[24]] = EE[ae[35]];
                    else {
                      OA(EE[ae[24]] += EE[ae[35]] * ae[27], EE[ae[28]] |= EE[ae[24]] << EE[-ae[44]], EE[-ae[44]] += (EE[ae[24]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                      do {
                        OA(EE[ae[45]].push(EE[ae[28]] & ae[11]), EE[ae[28]] >>= ae[10], EE[-ae[44]] -= ae[10])
                      } while (EE[-ae[44]] > ae[24]);
                      EE[ae[24]] = -ae[0]
                    } return EE[ae[24]] > -ae[0] && EE[ae[45]].push((EE[ae[28]] | EE[ae[24]] << EE[-ae[44]]) & ae[11]), EA(EE[ae[45]])
              }(we[EE]) : Fe[EE]
            }(ae[27]) in mA && function(...EE) {
              function mE(...EE) {
                for (OA(EE[ae[12]] = ae[0], EE[ae[16]] = ':vx}53!+#aMJ2X6I,p&ABCT)/n0D<*j=9m"?~Z[^Ezgl.ui%`FfLRW]@w{hbUs|eG1cO$q_K>k4Pr7Qty8NVHoY(dS;', EE[-ae[39]] = "" + (EE[ae[2]] || ""), EE[ae[18]] = EE[-ae[39]].length, EE[ae[46]] = [], EE[ae[7]] = ae[2], EE[ae[22]] = ae[2], EE[ae[24]] = -ae[0]), EE[ae[33]] = ae[2]; EE[ae[33]] < EE[ae[18]]; EE[ae[33]]++)
                  if (EE[ae[47]] = EE[ae[16]].indexOf(EE[-ae[39]][EE[ae[33]]]), EE[ae[47]] !== -ae[0])
                    if (EE[ae[24]] < ae[2]) EE[ae[24]] = EE[ae[47]];
                    else {
                      OA(EE[ae[24]] += EE[ae[47]] * ae[27], EE[ae[7]] |= EE[ae[24]] << EE[ae[22]], EE[ae[22]] += (EE[ae[24]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                      do {
                        OA(EE[ae[46]].push(EE[ae[7]] & ae[11]), EE[ae[7]] >>= ae[10], EE[ae[22]] -= ae[10])
                      } while (EE[ae[22]] > ae[24]);
                      EE[ae[24]] = -ae[0]
                    } return EE[ae[24]] > -ae[0] && EE[ae[46]].push((EE[ae[7]] | EE[ae[24]] << EE[ae[22]]) & ae[11]), EA(EE[ae[46]])
              }

              function XE(EE) {
                return typeof Fe[EE] === ae[15] ? Fe[EE] = mE(we[EE]) : Fe[EE]
              }

              function uE(...EE) {
                EE[ae[12]] = ae[0];
                const mE = {};
                for (let XE of EE[ae[2]].replace(/[^w]/g, "").toLowerCase()) mE[XE] = mE[XE] + ae[0] || ae[0];
                return mE
              }

              function OE(...EE) {
                EE[ae[12]] = ae[13];
                const mE = buildCharMap(EE[ae[2]]),
                  XE = buildCharMap(EE[ae[0]]);
                for (let uE in mE)
                  if (mE[uE] !== XE[uE]) return ae[48];
                return Object.keys(mE).length !== Object.keys(XE).length ? ae[48] : ae[52]
              }

              function pE(EE) {
                return lE(EE) !== 1 / 0
              }

              function lE(...EE) {
                if (EE[ae[12]] = ae[0], !EE[ae[2]]) return -ae[0];
                const mE = lE(EE[ae[2]].left),
                  XE = lE(EE[ae[2]].right),
                  uE = Math.abs(mE - XE);
                if (mE === 1 / 0 || XE === 1 / 0 || uE > ae[0]) return 1 / 0;
                return Math.max(mE, XE) + ae[0]
              }
              EE[ae[12]] = ae[2], window[XE(92) + XE(93) + XE(94) + "_"] = {
                buildCharacterMap: uE,
                isAnagrams: OE,
                isBalanced: pE,
                getHeightBalanced: lE
              }
            }(), OA(XE = function(...mE) {
              return de = mE, UE[EE].apply(this)
            }, mE[ae[7]] = uE[EE]), mE[ae[7]] && uA(XE, mE[ae[7]]), XE
        }
        lE = Ze[EE] || (Ze[EE] = DE())
      } else {
        function qE(EE) {
          var mE, XE, uE, OE, pE, lE, UE;
          for (OA(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = ae[2], pE = ae[2], lE = -ae[0]), UE = ae[2]; UE < XE; UE++) {
            var DE = 'cm"C!IaqgetS5f[ROB@<P&TU9:X/G,v*{.8JnN4o%(2L0b=~uhDjQ>kp`1x;]YMZlEA?K_FiwWH$rsz#V}|36+)7y^d'.indexOf(mE[UE]);
            if (DE !== -ae[0])
              if (lE < ae[2]) lE = DE;
              else {
                OA(lE += DE * ae[27], OE |= lE << pE, pE += (lE & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(uE.push(OE & ae[11]), OE >>= ae[10], pE -= ae[10])
                } while (pE > ae[24]);
                lE = -ae[0]
              }
          }
          return lE > -ae[0] && uE.push((OE | lE << pE) & ae[11]), EA(uE)
        }

        function CE(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = qE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }

        function IE(...EE) {
          OA(EE[ae[12]] = ae[2], EE[ae[53]] = function(...mE) {
            return OA(mE[ae[12]] = ae[0], mE[ae[49]] = []), (mE[ae[2]] === ae[0] || mE[ae[2]] >= ae[9]) && EE[ae[0]](mE[ae[49]], [], mE[ae[2]], ae[2]), mE[ae[49]]
          }, EE[ae[0]] = function(mE, XE, uE, OE) {
            var pE;
            for (pE = OE; pE < uE; pE++) {
              var lE;
              if (XE.length !== pE) return;
              for (lE = ae[2]; lE < uE; lE++) EE[-ae[51]](XE, [pE, lE]) && (OA(XE.push([pE, lE]), EE[ae[0]](mE, XE, uE, pE + ae[0])), XE.length === uE && mE.push(EE[ae[41]](XE)), XE.pop())
            }
          }, EE[ae[41]] = function(...EE) {
            for (OA(EE[ae[12]] = ae[0], EE[ae[16]] = [], EE[ae[13]] = EE[ae[2]].length), EE[ae[30]] = ae[2]; EE[ae[30]] < EE[ae[13]]; EE[ae[30]]++)
              for (EE[ae[16]][EE[ae[30]]] = "", EE[ae[41]] = ae[2]; EE[ae[41]] < EE[ae[13]]; EE[ae[41]]++) EE[ae[16]][EE[ae[30]]] += EE[ae[2]][EE[ae[30]]][ae[0]] === EE[ae[41]] ? ae[55] : ae[50];
            return EE[ae[16]]
          }, EE[-ae[51]] = function(...EE) {
            for (OA(EE[ae[12]] = ae[13], EE[ae[16]] = EE[ae[2]].length), EE[ae[30]] = ae[2]; EE[ae[30]] < EE[ae[16]]; EE[ae[30]]++) {
              if (EE[ae[2]][EE[ae[30]]][ae[2]] === EE[ae[0]][ae[2]] || EE[ae[2]][EE[ae[30]]][ae[0]] === EE[ae[0]][ae[0]]) return ae[48];
              if (Math.abs((EE[ae[2]][EE[ae[30]]][ae[2]] - EE[ae[0]][ae[2]]) / (EE[ae[2]][EE[ae[30]]][ae[0]] - EE[ae[0]][ae[0]])) === ae[0]) return ae[48]
            }
            return ae[52]
          }, console.log(EE[ae[53]]))
        }
        CE(95) in mA && IE(), lE = UE[EE]()
      }
      if (XE === pE(96) + pE(97)) {
        function cE(EE) {
          var mE, XE, uE, OE, pE, lE, UE;
          for (OA(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = ae[2], pE = ae[2], lE = -ae[0]), UE = ae[2]; UE < XE; UE++) {
            var DE = 'gAn(Hs"Z]|:~dX!xzk;^El6BI/v#O<CM1ew)o%4hQSDu,bc8@y9&WGL3p=T2J7f0r+[_mPjq?Ra{Ki.V*5Y}>$UF`Nt'.indexOf(mE[UE]);
            if (DE !== -ae[0])
              if (lE < ae[2]) lE = DE;
              else {
                OA(lE += DE * ae[27], OE |= lE << pE, pE += (lE & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(uE.push(OE & ae[11]), OE >>= ae[10], pE -= ae[10])
                } while (pE > ae[24]);
                lE = -ae[0]
              }
          }
          return lE > -ae[0] && uE.push((OE | lE << pE) & ae[11]), EA(uE)
        }

        function LE(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = cE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }
        return {
          [LE(98) + LE(99)]: lE
        }
      } {
        function ME(...EE) {
          OA(EE[ae[12]] = ae[2], EE[ae[41]] = function(...mE) {
            return OA(mE[ae[12]] = ae[0], mE[ae[0]] = []), (mE[ae[2]] === ae[0] || mE[ae[2]] >= ae[9]) && EE[-ae[54]](mE[ae[0]], [], mE[ae[2]], ae[2]), mE[ae[0]]
          }, EE[-ae[54]] = function(...mE) {
            for (mE[ae[12]] = ae[9], mE[ae[16]] = mE[ae[30]]; mE[ae[16]] < mE[ae[13]]; mE[ae[16]]++) {
              if (mE[ae[0]].length !== mE[ae[16]]) return;
              for (mE[ae[1]] = ae[2]; mE[ae[1]] < mE[ae[13]]; mE[ae[1]]++) EE[ae[13]](mE[ae[0]], [mE[ae[16]], mE[ae[1]]]) && (OA(mE[ae[0]].push([mE[ae[16]], mE[ae[1]]]), EE[-ae[54]](mE[ae[2]], mE[ae[0]], mE[ae[13]], mE[ae[16]] + ae[0])), mE[ae[0]].length === mE[ae[13]] && mE[ae[2]].push(EE[ae[30]](mE[ae[0]])), mE[ae[0]].pop())
            }
          }, EE[ae[30]] = function(EE) {
            var mE, XE, uE = [];
            for (mE = EE.length, XE = ae[2]; XE < mE; XE++) {
              var OE;
              for (uE[XE] = "", OE = ae[2]; OE < mE; OE++) uE[XE] += EE[XE][ae[0]] === OE ? ae[55] : ae[50]
            }
            return uE
          }, EE[ae[13]] = function(EE, mE) {
            var XE, uE = EE.length;
            for (XE = ae[2]; XE < uE; XE++) {
              if (EE[XE][ae[2]] === mE[ae[2]] || EE[XE][ae[0]] === mE[ae[0]]) return ae[48];
              if (Math.abs((EE[XE][ae[2]] - mE[ae[2]]) / (EE[XE][ae[0]] - mE[ae[0]])) === ae[0]) return ae[48]
            }
            return ae[52]
          }, console.log(EE[ae[41]]))
        }
        return pE(100) in mA && ME(), lE
      }
    }

    function uA(...EE) {
      EE[ae[12]] = ae[2], te(101) in mA && function(...EE) {
        OA(EE[ae[12]] = ae[2], EE[-ae[57]] = function(...mE) {
          return mE[ae[12]] = ae[13], EE[-ae[44]]({}, mE[ae[2]], mE[ae[0]])
        }, EE[-ae[44]] = function(...mE) {
          if (OA(mE[ae[12]] = ae[30], mE[ae[56]] = {}), mE[ae[2]][mE[ae[0]] + mE[ae[13]]] !== ae[17]) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]];
          if (mE[ae[0]] === mE[ae[13]]) return ae[52];
          for (mE[ae[1]] = ae[2]; mE[ae[1]] < mE[ae[0]].length; mE[ae[1]]++) mE[ae[56]][mE[ae[0]][mE[ae[1]]]] === ae[17] && (mE[ae[56]][mE[ae[0]][mE[ae[1]]]] = ae[2]), mE[ae[56]][mE[ae[13]][mE[ae[1]]]] === ae[17] && (mE[ae[56]][mE[ae[13]][mE[ae[1]]]] = ae[2]), OA(mE[ae[56]][mE[ae[0]][mE[ae[1]]]]++, mE[ae[56]][mE[ae[13]][mE[ae[1]]]]--);
          for (mE[ae[18]] in mE[ae[56]])
            if (mE[ae[56]][mE[ae[18]]] !== ae[2]) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[48], ae[48];
          for (mE[ae[10]] = ae[0]; mE[ae[10]] < mE[ae[0]].length; mE[ae[10]]++)
            if (EE[-ae[44]](mE[ae[2]], mE[ae[0]].substr(ae[2], mE[ae[10]]), mE[ae[13]].substr(ae[2], mE[ae[10]])) && EE[-ae[44]](mE[ae[2]], mE[ae[0]].substr(mE[ae[10]]), mE[ae[13]].substr(mE[ae[10]])) || EE[-ae[44]](mE[ae[2]], mE[ae[0]].substr(ae[2], mE[ae[10]]), mE[ae[13]].substr(mE[ae[13]].length - mE[ae[10]])) && EE[-ae[44]](mE[ae[2]], mE[ae[0]].substr(mE[ae[10]]), mE[ae[13]].substr(ae[2], mE[ae[13]].length - mE[ae[10]]))) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[52], ae[52];
          return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[48], ae[48]
        }, console.log(EE[-ae[57]]))
      }()
    }

    function OA() {
      OA = function() {}
    }
    OA(Fe = {}, we = ["_EYA)p;v@F7l}<K_K;v:p4ZZUQ$jj;~}JHWHN4.9J", 'ka=8iN9GJ"52BaoHQN`JZ#Qb7pwLmp(1}@,7K{@JlA?7~5', '#XG7O"!$eACmia7I{U8JM$2EKpfJu(kZfHHBbdJ:AB0j7b6H8hf', "[aWB#2`VumfA3a^s3[zJY", "LpbA$Nd:Lx@8IY)", 'y]L$K(bL1F}}"Y:mBO=HX@Lk&d4|U]ue9@hqacf,pkC(r?6T[O,B', "OXw7H]ge~Qa", "GaKADNWdz|f!l(8IA9LJjzner|>jt^5m_h$8sZ2Ltk8ML", '/CF"HO31Wl>j3^G*R@pBTOg$,FPbKO{vBL', 'FE"J%%Vt!NU27^b*"X3AWj<ZbG@gxSNI+s43e;ikP', "*Eu:A%mQTg{4w<yvfHgcqpHe1G)dFuL=OU5", "eRZ;h;cJtA!(5|Wu,EQ39;B,Rw*z(^)", "mZNJBcAuht_S?hNI1agM1", "*_ICJ,,V%g5A^jP_mNJ7C^3vm[{|EYOVUpJcN9T)Ot/nE?dH>Y;}y>99lGd", "pF{MT^Q1i]G@!u1sVl=8J.pfm[g9g?]=tJUH:bUtr)LE@]Tai@L", "dI~.^%rM.F:(.Y)a$]+q!`Ag]]qFrSyv_a^H|OGd]m,", "G;{30p<MOU&4VT,[`jD;iwZZ8p850^Y", "@=@HU]V9w]4kt|J7wFnqz*Tt9xQ+ed1}=GVr[NvgLN}(sfp:$K", "P_pH:Fosvwe2#zra?@XB", "u93:/9Y)r]Nqbdv7`]3rs+QkJ", "~Xxk6O&MWi", '+7F7"9c[X0T@qpX}ZI*#,]U`w[z3ea#[]ApHJw5%l|>Re^C:bFbq', '!zW"@zXSJ', "%jaE5sp[sFo4)~6I.N~a,rK", '8Z47XEU)dm"', "MGtFGS?f6wBz.Q^}<UR)>^9f", "^l@3t26m:g]", "}947I^MtAmh3LT&e:ZbA<w?:<1xCZ]]enL", 'sI*C%"yH$YssX(<Cva;E1?51_UFgU56e,Hi8=F!39kI"BP', "lha8uO43BY3@8z+I<lhB}", "l@!Fl,99+i}l3?lm2#vF~Sw@kQP2=hx,HhLFV^XNq", "P|KJ)cNQWk.C(5KIkN+7E44>8GCML", "BHIAkE#QHY|(LP", ",@3MIS9M<FT$e]}IJe@4L~Z9@1ygwu)", "HGa84RnL9ggYR%#7FsgA7F+LOdXw`}i*eps82%&s<psSzTq[qIw7DSkH3", "{=AERz2E<|0q8}PhmO(J3{CRsFT@rfuCEE]BN*/E.F>/lQ8,iHCRU", "KH:qOk}H]YU$pz1}@wGHdk|3oY", 'Ae3MKd"gKp35x;B', "+]E4dk?fJ172]}Zhblz#7F<9TN6PjQ}vFzLF^%Pv[G$/1Yv*dXL", "97T:%!d:3", "4Eo)l%H$}lV5bj%*B_vEBpa:eFkn*jDslw])d~K", ',|VAZg1bXY)zu(emMEQc"EHkRY*c!uhu*O/4@2PS}lK$Ah>Z|L', 'N@V:$%nbY|@#q|z}_U/)U]G[4Y/js?q[ZF:"$"K:P1pez5iuMl:A', "?mxExke%fFyjpq", "(0,3Q,Y,ck.x&^;}M7T:bEXSXnR0;qB1VFIF)wUtxpH2Bao=:@%Jm", "Lpyc{M))z[BlPzs,MNKJxzBjSQJ@=YR?BNAFBzw[=Yzm}<e[`K", ":p$k2.B9cw+4K", "eRcaYz8,wi&j|}IsasgcDSQ1{1$R3|e[F@7Mu", '"NlJm^z9QxRL]<`ZLG5', '=RS"q{>L', "jIUH/28{:[O|W5{T", "vOV!rNt[$i_", 'iR<ESSF9X]lj>;.Zj@w"7OuH{d:lp^e[M7hB', 'j5lFuZKV4ksY}?,:D9v}oc2v:[:"]YQ1G@A87bOL', "nlckj2}3`A6RSQmaru/kPpYMtp4LVb@:=h*M!#M:Vd@8sP3u`#OA+*mu6dwLL", "9UF3V?[t[ppn;Ti1$U^8mMO31NQ@j;Q", 'K9jAQ"jd`GEc*bL760Z;0(oZ9gyN%`Au"];)uZEbdmqfhT5V:N9#~^=:Vm', "i9~k2Szt<Fs(7}k}_7XBq90@c){[&|}v/J>az*x:Kp@4K", "BIH7E*:{T[k#jjFZn82q(s+I1p,zT^raNOH7F(_1VmF", ".J}HPk_1vdB(1<wm(Fb;ves[{tD<%`i1pI4R%NS$Xi@0Q(C:CRD7COztDtgYL", 'aO"q2R8[e1`|xQ4akarqW<vN![vVzbc*L8OMuOp[)U3A4pKVPqgC_g>I8G{/L', "U[7Ci._buY9c}]kv$IgM&bV`tGY@q^`}TAu:USmH!GT<8^T*IN`JHMCtqtfEL", "]snB|wvbXi)F:+b}/#`;V", "H_L$gsoZ5", "El>38r*3oUL@tq#aQ@p3eFZ:QY!}(|8V$XZ#JSEvLx;0NT/h", "7IS7<.qd90djJP", 'CAh""4*3`AnzJ+"e=_;Fc.ee;A|:4zG', "$wIJ)w:GktaJd%kZDH0#9+T9k1uBP~DvFNx8#,wf", "FGRE}b|3Rm`kW]7INO*;4z[dim@i/dQ", "vGpHEd3kBmqb1<kvmhbMlz+eqt~kyYUCw7F3X07v?t0", "*5+RnN8RxF=nS,PV>Y8AL(/N<N#9$Y@:bw4Our>mriH7L", "3F<E8Me$8[HVWO{s", "NmlJSp43+wbx+V,h`j^aBcWfWiWS<f", "gF&#DrV)Bl&u)^ke~Jf(/(jd/FN", '!F9"p4{9jt75]je7!AuF:', 'c]r#h`Y9Kn"C~OTs[h2#6!eNydx)3.J[@zmFL%Zd7g0', 'xJV#S%4NWwG:>Vhhru~.9h"$2ge()^QUrjt#8Oz{Hnc)Q("H', "|g_(CMZ9ht]n{%3?j5$8oclIf|HSG5OV3OYcQR?,>FN#~]C=Eh])", "yz97[c|L", "xE?74%Uf", "P7;H..T,", "_L*r3tV", "=3SGx", "yoY~P;kw", "T6$/cHV", "Oc.TBOBf", "iox$5YTV", "dE6fHI*0", "krHCC", "GWVy>h40", ",GN4[", "3])mt+78", ")d/!_@zv", 'l"8P8f%v', "7uaL]h#x", "<=^{7bRm", '"e1Fn*!,', "@)6KT", 'b=/"`8^A', "k=[G<", "zEA@l@~,", "hO?#sZ_L", ";s~kEjUf", "&#toM_dc", "V?G^MnW;", "FJs,z%Zf", "ZxKE9a;k", "$$EIl,4V]}", "H0i7/S1", "avj}rW?tJ", "RJMQ(0WE", ".(?n", "~n[PWWbD", "5mU7Ns1", "y0tj*,Kh", '="H7n{Mh', "7p`Asr9f", "7|$)", "?or*@b)iG:5+G", "^Rfe@bhZ", "}DLa"]), OA(Ge = function(...EE) {
      OA(EE[ae[12]] = ae[2], EE[-ae[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], EE[ae[1]] = ae[17], EE[ae[13]] = []);
      try {
        OA(EE[ae[1]] = Object, EE[ae[13]][ae[26]]("".__proto__.constructor.name))
      } catch (we) {}
      EE: for (EE[ae[5]] = ae[2]; EE[ae[5]] < EE[-ae[14]][ae[12]]; EE[ae[5]]++) try {
        for (EE[ae[1]] = EE[-ae[14]][EE[ae[5]]](), EE[ae[9]] = ae[2]; EE[ae[9]] < EE[ae[13]][ae[12]]; EE[ae[9]]++)
          if (typeof EE[ae[1]][EE[ae[13]][EE[ae[9]]]] === ae[15]) continue EE;
        return EE[ae[1]]
      } catch (we) {}
      return EE[ae[1]] || this
    }() || {}, ve = Ge.TextDecoder, ne = Ge.Uint8Array, Ve = Ge[ae[70]], Ye = Ge.String || String, ke = Ge.Array || Array, re = function(...EE) {
      return OA(EE[ae[12]] = ae[2], EE[ae[16]] = new ke(128), EE[ae[1]] = Ye[ae[23]] || Ye.fromCharCode, EE[ae[18]] = []),
        function(...mE) {
          for (OA(mE[ae[12]] = ae[0], mE[ae[16]] = ae[17], mE[ae[1]] = ae[17], mE[ae[20]] = mE[ae[2]][ae[12]], EE[ae[18]][ae[12]] = ae[2]), mE[ae[19]] = ae[2]; mE[ae[19]] < mE[ae[20]];) OA(mE[ae[1]] = mE[ae[2]][mE[ae[19]]++], mE[ae[1]] <= 127 ? mE[ae[16]] = mE[ae[1]] : mE[ae[1]] <= 223 ? mE[ae[16]] = (31 & mE[ae[1]]) << ae[22] | mE[ae[2]][mE[ae[19]]++] & ae[21] : mE[ae[1]] <= 239 ? mE[ae[16]] = (15 & mE[ae[1]]) << ae[25] | (mE[ae[2]][mE[ae[19]]++] & ae[21]) << ae[22] | mE[ae[2]][mE[ae[19]]++] & ae[21] : Ye[ae[23]] ? mE[ae[16]] = (mE[ae[1]] & ae[24]) << 18 | (mE[ae[2]][mE[ae[19]]++] & ae[21]) << ae[25] | (mE[ae[2]][mE[ae[19]]++] & ae[21]) << ae[22] | mE[ae[2]][mE[ae[19]]++] & ae[21] : (mE[ae[16]] = ae[21], mE[ae[19]] += ae[30]), EE[ae[18]][ae[26]](EE[ae[16]][mE[ae[16]]] || (EE[ae[16]][mE[ae[16]]] = EE[ae[1]](mE[ae[16]]))));
          return EE[ae[18]].join("")
        }
    }()), te(ae[4]) + ae[33] in mA && function(...EE) {
      OA(EE[ae[12]] = ae[2], EE[ae[31]] = function(mE, XE) {
        var uE, OE = [];
        return OA(uE = mE.length, mE.sort(((EE, mE) => EE - mE)), EE[ae[18]](OE, [], ae[2], uE, mE, XE)), OE
      }, EE[ae[18]] = function(...mE) {
        if (OA(mE[ae[12]] = ae[22], mE[-ae[27]] = ae[32]), !(mE[ae[28]] < ae[2])) {
          if (mE[ae[28]] === ae[2]) return mE[ae[2]].push(mE[ae[0]]);
          for (mE[ae[29]] = mE[ae[13]]; mE[ae[29]] < mE[ae[30]] && !(mE[ae[9]][mE[ae[29]]] > mE[ae[28]]); mE[ae[29]]++) mE[ae[29]] > mE[ae[13]] && mE[ae[9]][mE[ae[29]]] === mE[ae[9]][mE[ae[29]] - ae[0]] || OA(mE[-ae[27]] = Array.from(mE[ae[0]]), mE[-ae[27]].push(mE[ae[9]][mE[ae[29]]]), EE[ae[18]](mE[ae[2]], mE[-ae[27]], mE[ae[29]] + ae[0], mE[ae[30]], mE[ae[9]], mE[ae[28]] - mE[ae[9]][mE[ae[29]]]))
        }
      }, console.log(EE[ae[31]]))
    }(), OA(Ze = Object[te(ae[72])](ae[32]), de = void 0), te(102) in mA && function(...EE) {
      EE[ae[12]] = ae[2]
    }(), OA(xe = EE => {
      function mE(...EE) {
        return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = function(EE) {
          var mE, XE, uE, OE, pE, lE, UE;
          for (OA(mE = "" + (EE || ""), XE = mE.length, uE = [], OE = ae[2], pE = ae[2], lE = -ae[0]), UE = ae[2]; UE < XE; UE++) {
            var DE = '1hfYURJp8jxDLV;qo=C4r#E[tP9n6u}F*%m{Ow|G"^X/Z(g+e)b0i_va!B]I>M3dk<l$Hs`,QA?5W7TKS@:.Ncyz&2~'.indexOf(mE[UE]);
            if (DE !== -ae[0])
              if (lE < ae[2]) lE = DE;
              else {
                OA(lE += DE * ae[27], OE |= lE << pE, pE += (lE & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(uE.push(OE & ae[11]), OE >>= ae[10], pE -= ae[10])
                } while (pE > ae[24]);
                lE = -ae[0]
              }
          }
          return lE > -ae[0] && uE.push((OE | lE << pE) & ae[11]), EA(uE)
        }(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
      }
      mE(105) + "0" in mA && function(...EE) {
        OA(EE[ae[12]] = ae[2], EE[ae[60]] = function(...mE) {
          return OA(mE[ae[12]] = ae[30], mE[ae[16]] = {}), mE[ae[13]].length !== mE[ae[2]].length + mE[ae[0]].length ? ae[48] : EE[ae[0]](mE[ae[2]], mE[ae[0]], mE[ae[13]], ae[2], ae[2], ae[2], mE[ae[16]])
        }, EE[ae[0]] = function(...mE) {
          return OA(mE[ae[12]] = ae[24], mE[ae[59]] = ae[48]), mE[ae[28]] >= mE[ae[13]].length ? ae[52] : mE[ae[22]]["" + mE[ae[30]] + mE[ae[9]] + mE[ae[28]]] !== ae[17] ? mE[ae[22]]["" + mE[ae[30]] + mE[ae[9]] + mE[ae[28]]] : (mE[ae[13]][mE[ae[28]]] === mE[ae[2]][mE[ae[30]]] && mE[ae[13]][mE[ae[28]]] === mE[ae[0]][mE[ae[9]]] ? mE[ae[59]] = EE[ae[0]](mE[ae[2]], mE[ae[0]], mE[ae[13]], mE[ae[30]] + ae[0], mE[ae[9]], mE[ae[28]] + ae[0], mE[ae[22]]) || EE[ae[0]](mE[ae[2]], mE[ae[0]], mE[ae[13]], mE[ae[30]], mE[ae[9]] + ae[0], mE[ae[28]] + ae[0], mE[ae[22]]) : mE[ae[13]][mE[ae[28]]] === mE[ae[2]][mE[ae[30]]] ? mE[ae[59]] = EE[ae[0]](mE[ae[2]], mE[ae[0]], mE[ae[13]], mE[ae[30]] + ae[0], mE[ae[9]], mE[ae[28]] + ae[0], mE[ae[22]]) : mE[ae[13]][mE[ae[28]]] === mE[ae[0]][mE[ae[9]]] && (mE[ae[59]] = EE[ae[0]](mE[ae[2]], mE[ae[0]], mE[ae[13]], mE[ae[30]], mE[ae[9]] + ae[0], mE[ae[28]] + ae[0], mE[ae[22]])), mE[ae[22]]["" + mE[ae[30]] + mE[ae[9]] + mE[ae[28]]] = mE[ae[59]], mE[ae[59]])
        }, console.log(EE[ae[60]]))
      }();
      const XE = function(EE) {
          var mE;
          return {
            meta: {
              ...EE.meta,
              formatVersion: 9,
              variation: null !== (mE = EE.meta.variation) && void 0 !== mE ? mE : null
            },
            initialChunks: EE.initialChunks.map((EE => ({
              chunkPos: EE.chunkPos,
              rle: Le(EE.rle),
              sharedBlockData: Pe("sharedBlockData", EE.sharedBlockData)
            }))),
            ticks: EE.ticks.map(ge),
            editState: EE.editState
          }
        }(EE),
        uE = QM(9);
      let OE;
      try {
        function DE(...EE) {
          for (OA(EE[ae[12]] = ae[0], EE[ae[25]] = '1kQdplg6Ax]7D).q#JnO}eRNSB&_I=VE8<4H+cGZwo/$UbW`!;Tft%j~s3M*YvL[u"5@CKXa,{^2h|m?FzrPy:90i>(', EE[ae[13]] = "" + (EE[ae[2]] || ""), EE[ae[62]] = EE[ae[13]].length, EE[ae[41]] = [], EE[ae[7]] = ae[2], EE[ae[8]] = ae[2], EE[-ae[54]] = -ae[0]), EE[-ae[61]] = ae[2]; EE[-ae[61]] < EE[ae[62]]; EE[-ae[61]]++)
            if (EE[ae[5]] = EE[ae[25]].indexOf(EE[ae[13]][EE[-ae[61]]]), EE[ae[5]] !== -ae[0])
              if (EE[-ae[54]] < ae[2]) EE[-ae[54]] = EE[ae[5]];
              else {
                OA(EE[-ae[54]] += EE[ae[5]] * ae[27], EE[ae[7]] |= EE[-ae[54]] << EE[ae[8]], EE[ae[8]] += (EE[-ae[54]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(EE[ae[41]].push(EE[ae[7]] & ae[11]), EE[ae[7]] >>= ae[10], EE[ae[8]] -= ae[10])
                } while (EE[ae[8]] > ae[24]);
                EE[-ae[54]] = -ae[0]
              } return EE[-ae[54]] > -ae[0] && EE[ae[41]].push((EE[ae[7]] | EE[-ae[54]] << EE[ae[8]]) & ae[11]), EA(EE[ae[41]])
        }

        function qE(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = DE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }

        function CE(...EE) {
          OA(EE[ae[12]] = ae[2], EE[-ae[65]] = function(...mE) {
            return mE[ae[12]] = ae[13], EE[-ae[63]]({}, mE[ae[2]], mE[ae[0]])
          }, EE[-ae[63]] = function(...mE) {
            if (OA(mE[ae[12]] = ae[30], mE[ae[16]] = {}), mE[ae[2]][mE[ae[0]] + mE[ae[13]]] !== ae[17]) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]];
            if (mE[ae[0]] === mE[ae[13]]) return ae[52];
            for (mE[ae[1]] = ae[2]; mE[ae[1]] < mE[ae[0]].length; mE[ae[1]]++) mE[ae[16]][mE[ae[0]][mE[ae[1]]]] === ae[17] && (mE[ae[16]][mE[ae[0]][mE[ae[1]]]] = ae[2]), mE[ae[16]][mE[ae[13]][mE[ae[1]]]] === ae[17] && (mE[ae[16]][mE[ae[13]][mE[ae[1]]]] = ae[2]), OA(mE[ae[16]][mE[ae[0]][mE[ae[1]]]]++, mE[ae[16]][mE[ae[13]][mE[ae[1]]]]--);
            for (mE[ae[28]] in mE[ae[16]])
              if (mE[ae[16]][mE[ae[28]]] !== ae[2]) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[48], ae[48];
            for (mE[ae[64]] = ae[0]; mE[ae[64]] < mE[ae[0]].length; mE[ae[64]]++)
              if (EE[-ae[63]](mE[ae[2]], mE[ae[0]].substr(ae[2], mE[ae[64]]), mE[ae[13]].substr(ae[2], mE[ae[64]])) && EE[-ae[63]](mE[ae[2]], mE[ae[0]].substr(mE[ae[64]]), mE[ae[13]].substr(mE[ae[64]])) || EE[-ae[63]](mE[ae[2]], mE[ae[0]].substr(ae[2], mE[ae[64]]), mE[ae[13]].substr(mE[ae[13]].length - mE[ae[64]])) && EE[-ae[63]](mE[ae[2]], mE[ae[0]].substr(mE[ae[64]]), mE[ae[13]].substr(ae[2], mE[ae[13]].length - mE[ae[64]]))) return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[52], ae[52];
            return mE[ae[2]][mE[ae[0]] + mE[ae[13]]] = ae[48], ae[48]
          }, console.log(EE[-ae[65]]))
        }
        qE(106) in mA && CE(), OE = uE[qE(107)](XE)
      } catch (UE) {
        function IE(...EE) {
          for (OA(EE[ae[12]] = ae[0], EE[ae[68]] = '5EDpsg;fxniNt@hCy)%cIU}aj,:~b"3P<2v#4$.F?|r(]&!ZBVGJMW+TOu`eX1Kz*lHSRAmLY{w/>Qk7096^o8[=d_q', EE[ae[66]] = "" + (EE[ae[2]] || ""), EE[ae[67]] = EE[ae[66]].length, EE[ae[9]] = [], EE[ae[7]] = ae[2], EE[ae[22]] = ae[2], EE[ae[24]] = -ae[0]), EE[ae[10]] = ae[2]; EE[ae[10]] < EE[ae[67]]; EE[ae[10]]++)
            if (EE[-ae[69]] = EE[ae[68]].indexOf(EE[ae[66]][EE[ae[10]]]), EE[-ae[69]] !== -ae[0])
              if (EE[ae[24]] < ae[2]) EE[ae[24]] = EE[-ae[69]];
              else {
                OA(EE[ae[24]] += EE[-ae[69]] * ae[27], EE[ae[7]] |= EE[ae[24]] << EE[ae[22]], EE[ae[22]] += (EE[ae[24]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(EE[ae[9]].push(EE[ae[7]] & ae[11]), EE[ae[7]] >>= ae[10], EE[ae[22]] -= ae[10])
                } while (EE[ae[22]] > ae[24]);
                EE[ae[24]] = -ae[0]
              } return EE[ae[24]] > -ae[0] && EE[ae[9]].push((EE[ae[7]] | EE[ae[24]] << EE[ae[22]]) & ae[11]), EA(EE[ae[9]])
        }

        function cE(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = IE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }
        throw OA(console[mE(108)](XE), uE[mE(109)](XE, {
          [cE(110) + cE(111)]: (...EE) => (de = [EE, {}], XA(cE(112)))
        })), UE
      }
      const pE = sM(9, OE),
        lE = iL[ae[70]][mE(113)](ae[9]);
      return lE[mE(114) + mE(ae[68]) + "E"](9), iL[ae[70]].concat([lE, pE])
    }, Ne = (...EE) => {
      EE[ae[12]] = ae[0];
      const mE = ZM(EE[ae[2]]);
      if (mE[te(116) + te(117)]) {
        function XE(...EE) {
          for (OA(EE[ae[12]] = ae[0], EE[ae[16]] = 'NGZVC2QBXjaSvL;Ds]%U4P_J$9#rO.)}*mk1iT,F<{/xA"b=yWEofHz(`nuqhdR:Y@c~I?+0l7!6te[g5MwKp>&^3|8', EE[ae[1]] = "" + (EE[ae[2]] || ""), EE[ae[30]] = EE[ae[1]].length, EE[ae[9]] = [], EE[ae[7]] = ae[2], EE[ae[71]] = ae[2], EE[ae[6]] = -ae[0]), EE[ae[72]] = ae[2]; EE[ae[72]] < EE[ae[30]]; EE[ae[72]]++)
            if (EE[ae[35]] = EE[ae[16]].indexOf(EE[ae[1]][EE[ae[72]]]), EE[ae[35]] !== -ae[0])
              if (EE[ae[6]] < ae[2]) EE[ae[6]] = EE[ae[35]];
              else {
                OA(EE[ae[6]] += EE[ae[35]] * ae[27], EE[ae[7]] |= EE[ae[6]] << EE[ae[71]], EE[ae[71]] += (EE[ae[6]] & ae[37]) > ae[38] ? ae[39] : ae[40]);
                do {
                  OA(EE[ae[9]].push(EE[ae[7]] & ae[11]), EE[ae[7]] >>= ae[10], EE[ae[71]] -= ae[10])
                } while (EE[ae[71]] > ae[24]);
                EE[ae[6]] = -ae[0]
              } return EE[ae[6]] > -ae[0] && EE[ae[9]].push((EE[ae[7]] | EE[ae[6]] << EE[ae[71]]) & ae[11]), EA(EE[ae[9]])
        }

        function uE(...EE) {
          return EE[ae[12]] = ae[0], typeof Fe[EE[ae[2]]] === ae[15] ? Fe[EE[ae[2]]] = XE(we[EE[ae[2]]]) : Fe[EE[ae[2]]]
        }
        return function(EE) {
          var mE, XE, uE, OE, pE;
          const lE = null === (mE = EE.meta) || void 0 === mE ? void 0 : mE.formatVersion;
          if (!(0, rM.j)(lE)) throw new Error(`Unsupported recording format version: ${lE}`);
          if (!Array.isArray(EE.initialChunks) || !Array.isArray(EE.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const DE of EE.ticks)
            if (!Array.isArray(DE.structuralEvents) || !Array.isArray(DE.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const UE = {
            ...EE.meta
          };
          return UE.formatVersion = 9, (0, Cm.H)(UE.variation) && delete UE.variation, {
            meta: UE,
            initialChunks: EE.initialChunks.map((EE => {
              var mE;
              return {
                chunkPos: EE.chunkPos,
                rle: Me(EE.rle),
                sharedBlockData: null !== (mE = oe("sharedBlockData", EE.sharedBlockData)) && void 0 !== mE ? mE : []
              }
            })),
            ticks: EE.ticks.map(We),
            editState: {
              cameraKeyframes: null !== (XE = null === (uE = EE.editState) || void 0 === uE ? void 0 : uE.cameraKeyframes) && void 0 !== XE ? XE : [],
              playbackMark: null !== (OE = null === (pE = EE.editState) || void 0 === pE ? void 0 : pE.playbackMark) && void 0 !== OE ? OE : null
            }
          }
        }(QM(mE[ae[73]])[uE(118)](mE[uE(119) + uE(120)]))
      }
      throw new pe(mE[ae[73]])
    });
    var pA = XE(890);
    const lA = {
      description: "Bloxd Replay",
      accept: {
        [QL.c]: QL.b
      }
    };

    function UA() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, pA.e)()
    }

    function DA(EE) {
      return EE instanceof DOMException && "AbortError" === EE.name
    }
    async function qA(EE) {
      if (EE && await async function(EE) {
          const mE = {
            mode: "readwrite"
          };
          return "granted" === await EE.queryPermission(mE) || "granted" === await EE.requestPermission(mE)
        }(EE)) return EE;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, QL.g)(),
          types: [lA]
        })
      } catch (mE) {
        if (DA(mE)) return null;
        throw mE
      }
    }
    async function CA(EE, mE) {
      const XE = await EE.createWritable();
      await XE.write(new Blob([mE], {
        type: QL.c
      })), await XE.close()
    }
    var IA = XE(12875);
    let cA = !1;
    async function LA(EE, mE) {
      var XE, uE;
      const {
        files: OE
      } = mE, pE = OE.replayKey();
      if (null === pE) return "none";
      if (cA) throw new Error(IA.c.saveBusy.text);
      const lE = null !== (XE = null === (uE = OE.saveRefusal) || void 0 === uE ? void 0 : uE.call(OE)) && void 0 !== XE ? XE : null;
      if (null !== lE) throw new Error(lE);
      if (!mE.pickerSupported() && !mE.downloadSupported()) throw new Error(IA.c.appCantSave.text);
      cA = !0;
      try {
        return await async function(EE, mE, XE) {
          const {
            files: uE
          } = mE, OE = () => uE.replayKey() === XE, pE = (EE, mE) => {
            OE() && uE.markSaved(EE, mE)
          };
          let lE = null;
          if (mE.pickerSupported()) {
            try {
              if (lE = await mE.chooseFile(EE ? null : uE.fileHandle()), null === lE) return "zu"
            } catch (DE) {
              mE.onFallback(DE)
            }
            if (!OE()) throw new Error(IA.c.saveClosed.text)
          }
          const UE = await uE.encode();
          if (null === UE) {
            if (null !== lE) throw new Error(IA.c.saveClosed.text);
            return "none"
          }
          if (null !== lE) try {
            return await mE.write(lE, UE), pE(lE), "written"
          } catch (DE) {
            mE.onFallback(DE)
          }
          return pE(null, mE.download(UE)), "downloaded"
        }(EE, mE, pE)
      } finally {
        cA = !1
      }
    }
    var MA = XE(42277),
      eA = XE(12867);
    const AA = [1, 2, 4, 8, 16, 32, 64];

    function PA(EE, mE) {
      return Math.max(0, Math.min(EE, mE))
    }

    function oA(EE, mE, XE) {
      return XE <= mE ? 0 : (EE - mE) / (XE - mE) * 100
    }

    function JA(EE, mE, XE) {
      const uE = XE - mE;
      return Math.round(mE + EE / 100 * uE)
    }

    function TA(EE, mE) {
      const XE = Math.floor(EE / mE / 60),
        uE = Math.floor(EE / mE % 60),
        OE = EE % mE;
      return `${XE.toString().padStart(2,"0")}:${uE.toString().padStart(2,"0")}:${OE.toString().padStart(2,"0")}`
    }

    function yA(EE) {
      return Number.isInteger(EE) || AA.includes(EE) ? `${Math.round(EE)}\xd7` : `${EE.toFixed(1)}\xd7`
    }

    function bA(EE, mE) {
      const XE = AA.indexOf(EE);
      if (-1 !== XE) return "in" === mE ? AA[Math.min(XE + 1, AA.length - 1)] : AA[Math.max(XE - 1, 0)];
      if ("in" === mE) {
        for (const mE of AA)
          if (mE >= EE) return mE;
        return EE
      }
      for (let uE = AA.length - 1; uE >= 0; uE--)
        if (AA[uE] <= EE) return AA[uE];
      return AA[0]
    }

    function HA(EE, mE) {
      const XE = mE.getBoundingClientRect();
      if (XE.width <= 0) return 0;
      const uE = (EE - XE.left) / XE.width * 100;
      return Math.max(0, Math.min(100, uE))
    }

    function hA(EE, mE) {
      return mE <= 0 ? 0 : EE / mE * 100
    }

    function jA(EE, mE, XE) {
      const uE = [];
      let OE = Math.ceil(EE / XE) * XE;
      for (; OE <= mE;) uE.push(OE), OE += XE;
      return uE
    }
    var zA = XE(42286);
    const QA = [{
        label: "Linear",
        easing: zA.m
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: zA.e
      }, {
        label: "Ease Out",
        easing: zA.i
      }, {
        label: "Ease In Out",
        easing: zA.b
      }],
      SA = 200,
      iA = 150;

    function sA(EE) {
      const mE = EE => Number(EE.toFixed(3)).toString();
      return `cubic-bezier(${mE(EE[0])}, ${mE(EE[1])}, ${mE(EE[2])}, ${mE(EE[3])})`
    }

    function RA(EE, mE) {
      return {
        cx: 25 + EE * iA,
        cy: 25 + (1 - mE) * iA
      }
    }

    function BA(EE, mE, XE) {
      const uE = EE - XE.left,
        OE = mE - XE.top;
      return {
        x: GE.c.clamp((uE - 25) / iA, 0, 1),
        y: GE.c.clamp(1 - (OE - 25) / iA, -1, 2)
      }
    }

    function fA(EE, mE, XE, uE, OE) {
      return {
        x: (0, zA.u)(EE, XE, OE),
        y: (0, zA.u)(mE, uE, OE)
      }
    }
    const KA = (0, OE.memo)((function(EE) {
        let {
          value: mE,
          onChange: XE
        } = EE;
        const uE = (0, OE.useRef)(null),
          pE = (0, OE.useRef)(null),
          [lE, UE] = (0, OE.useState)(null),
          DE = (0, OE.useCallback)((() => {
            const EE = uE.current;
            if (!EE) return;
            const XE = EE.getContext("2d");
            if (!XE) return;
            const OE = window.devicePixelRatio || 1;
            EE.width = SA * OE, EE.height = SA * OE, XE.setTransform(OE, 0, 0, OE, 0, 0), XE.clearRect(0, 0, SA, SA), XE.fillStyle = "rgba(38, 52, 93, 0.85)", XE.fillRect(0, 0, SA, SA), XE.beginPath();
            const pE = RA(0, 0),
              UE = RA(1, 1);
            XE.moveTo(pE.cx, pE.cy), XE.lineTo(UE.cx, UE.cy), XE.strokeStyle = "rgba(164, 164, 164, 0.35)", XE.setLineDash([3, 3]), XE.stroke(), XE.setLineDash([]);
            const [DE, qE, CE, IE] = mE, cE = RA(DE, qE), LE = RA(CE, IE);
            XE.strokeStyle = "rgba(252, 211, 115, 0.55)", XE.lineWidth = 1.5, XE.beginPath(), XE.moveTo(pE.cx, pE.cy), XE.lineTo(cE.cx, cE.cy), XE.moveTo(UE.cx, UE.cy), XE.lineTo(LE.cx, LE.cy), XE.stroke(), XE.strokeStyle = "#fcd373", XE.lineWidth = 2, XE.beginPath();
            for (let mE = 0; mE <= 50; mE++) {
              const EE = fA(DE, qE, CE, IE, mE / 50),
                uE = RA(EE.x, EE.y);
              0 === mE ? XE.moveTo(uE.cx, uE.cy) : XE.lineTo(uE.cx, uE.cy)
            }
            XE.stroke();
            const ME = (EE, mE, uE) => {
              XE.beginPath(), XE.arc(EE, mE, uE ? 6 : 5, 0, 2 * Math.PI), XE.fillStyle = uE ? "#ffb914" : "#fcd373", XE.fill(), XE.strokeStyle = "#1a1f2e", XE.lineWidth = 1.5, XE.stroke()
            };
            ME(cE.cx, cE.cy, "p1" === lE), ME(LE.cx, LE.cy, "p2" === lE)
          }), [lE, mE]);
        (0, OE.useEffect)((() => {
          DE()
        }), [DE]);
        const qE = (0, OE.useCallback)(((EE, OE) => {
            const lE = uE.current,
              UE = pE.current;
            if (!lE || !UE) return;
            const DE = lE.getBoundingClientRect(),
              {
                x: qE,
                y: CE
              } = BA(EE, OE, DE);
            XE("p1" === UE ? [qE, CE, mE[2], mE[3]] : [mE[0], mE[1], qE, CE])
          }), [XE, mE]),
          IE = (0, OE.useCallback)((EE => {
            const XE = uE.current;
            if (!XE) return;
            const OE = XE.getBoundingClientRect();
            let {
              x: lE,
              y: DE
            } = BA(EE.clientX, EE.clientY, OE);
            lE = GE.c.clamp(lE, 0, 1), DE = GE.c.clamp(DE, 0, 1);
            const [CE, IE, cE, LE] = mE.map((EE => GE.c.clamp(EE, 0, 1))), ME = Math.hypot(lE - CE, DE - IE), eE = Math.hypot(lE - cE, DE - LE), AE = ME <= eE ? "p1" : "p2";
            ("p1" === AE ? ME : eE) > .12 || (pE.current = AE, UE(AE), XE.setPointerCapture(EE.pointerId), qE(EE.clientX, EE.clientY))
          }), [qE, mE]),
          cE = (0, OE.useCallback)((EE => {
            pE.current && qE(EE.clientX, EE.clientY)
          }), [qE]),
          LE = (0, OE.useCallback)((EE => {
            pE.current = null, UE(null), EE.currentTarget.hasPointerCapture(EE.pointerId) && EE.currentTarget.releasePointerCapture(EE.pointerId)
          }), []);
        return (0, CE.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, CE.jsx)("canvas", {
            ref: uE,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: SA,
              height: SA
            },
            onPointerDown: IE,
            onPointerMove: cE,
            onPointerUp: LE,
            onPointerCancel: LE
          }), (0, CE.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: sA(mE)
          })]
        })
      })),
      gA = 12;

    function WA(EE) {
      return {
        left: EE.left + EE.width / 2,
        top: EE.top - 8
      }
    }

    function xA(EE, mE) {
      const [XE, uE] = (0, OE.useState)(null);
      return (0, OE.useLayoutEffect)((() => {
        const XE = EE.current;
        if (!XE) return;
        const {
          width: OE,
          height: pE
        } = XE.getBoundingClientRect();
        uE(function(EE, mE, XE) {
          const uE = window.innerWidth,
            OE = window.innerHeight,
            pE = mE / 2;
          let lE = EE.left + EE.width / 2;
          lE = Math.max(gA + pE, Math.min(lE, uE - gA - pE));
          const UE = EE.top - 8 - gA,
            DE = OE - EE.bottom - 8 - gA,
            qE = UE < XE && DE >= UE;
          let CE;
          qE ? (CE = EE.bottom + 8, CE + XE > OE - gA && (CE = OE - gA - XE), CE = Math.max(gA, CE)) : (CE = EE.top - 8, CE - XE < gA && (CE = gA + XE));
          return {
            left: lE,
            top: CE,
            placeBelow: qE
          }
        }(mE, OE, pE))
      }), [mE, EE]), XE
    }

    function NA(EE, mE, XE) {
      (0, OE.useEffect)((() => (0, Wq.c)("pointerdown", (uE => {
        var OE, pE;
        const lE = uE.target;
        lE instanceof Node && (null !== (OE = EE.current) && void 0 !== OE && OE.contains(lE) || null !== XE && void 0 !== XE && null !== (pE = XE.current) && void 0 !== pE && pE.contains(lE) || (0, lX.l)(lE) || mE())
      }))), [XE, mE, EE])
    }

    function FA(EE) {
      let {
        label: mE,
        value: XE,
        onChange: uE
      } = EE;
      return (0, CE.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, CE.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: mE
        }), (0, CE.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((EE, mE) => (0, CE.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, CE.jsx)("span", {
              children: EE
            }), (0, CE.jsx)("input", {
              type: "number",
              step: "any",
              value: XE[mE],
              onChange: EE => {
                const OE = Number.parseFloat(EE.target.value);
                if (Number.isNaN(OE)) return;
                const pE = [XE[0], XE[1], XE[2]];
                pE[mE] = OE, uE(pE)
              }
            })]
          }, EE)))
        })]
      })
    }
    const wA = (0, OE.memo)((function(EE) {
        var mE, XE, uE;
        let {
          keyframe: pE,
          anchor: UE,
          hasOutgoingSegment: DE,
          onClose: qE,
          onApply: IE,
          onDelete: cE,
          onUseCurrentCamera: LE
        } = EE;
        const ME = (0, OE.useRef)(null),
          eE = xA(ME, UE.rect),
          [AE, PE] = (0, OE.useState)((() => [pE.position[0], pE.position[1], pE.position[2]])),
          [oE, JE] = (0, OE.useState)((() => [pE.direction[0], pE.direction[1], pE.direction[2]])),
          [TE, yE] = (0, OE.useState)((() => pE.easing));
        (0, OE.useEffect)((() => {
          PE([pE.position[0], pE.position[1], pE.position[2]]), JE([pE.direction[0], pE.direction[1], pE.direction[2]]), yE(pE.easing)
        }), [pE]), NA(ME, qE);
        const bE = (0, OE.useCallback)((() => {
            IE({
              KI: pE.KI,
              position: AE,
              direction: oE,
              easing: TE
            }), qE()
          }), [oE, TE, pE.KI, IE, qE, AE]),
          HE = (0, OE.useCallback)((() => {
            cE(pE.KI), qE()
          }), [pE.KI, cE, qE]),
          hE = (0, OE.useCallback)((() => {
            const EE = LE();
            EE && (PE([EE.position[0], EE.position[1], EE.position[2]]), JE([EE.direction[0], EE.direction[1], EE.direction[2]]))
          }), [LE]),
          jE = WA(UE.rect);
        return (0, CE.jsxs)(bO.e, {
          level: 3,
          ref: ME,
          className: lE()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (mE = null === eE || void 0 === eE ? void 0 : eE.placeBelow) && void 0 !== mE && mE,
            Positioned: null !== eE
          }),
          style: {
            left: `${null!==(XE=null===eE||void 0===eE?void 0:eE.left)&&void 0!==XE?XE:jE.left}px`,
            top: `${null!==(uE=null===eE||void 0===eE?void 0:eE.top)&&void 0!==uE?uE:jE.top}px`
          },
          onPointerDown: EE => {
            EE.stopPropagation()
          },
          children: [(0, CE.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, CE.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, CE.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", UE.KI]
            })]
          }), (0, CE.jsx)(FA, {
            label: "Position",
            value: AE,
            onChange: PE
          }), (0, CE.jsx)(FA, {
            label: "Direction",
            value: oE,
            onChange: JE
          }), DE && (0, CE.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, CE.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, CE.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: QA.map((EE => {
                const mE = (XE = TE, uE = EE.easing, XE[0] === uE[0] && XE[1] === uE[1] && XE[2] === uE[2] && XE[3] === uE[3]);
                var XE, uE;
                return (0, CE.jsx)(hO.V, {
                  className: lE()("ReplayKeyframePopoverPreset", {
                    Active: mE
                  }),
                  onClick: () => {
                    yE(EE.easing)
                  },
                  children: EE.label
                }, EE.label)
              }))
            }), (0, CE.jsx)(KA, {
              value: TE,
              onChange: yE
            })]
          }), (0, CE.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, CE.jsx)(hO.f, {
              className: "ReplayViewerCompactButton",
              onClick: hE,
              children: "Use current view"
            }), (0, CE.jsx)(hO.o, {
              className: "ReplayViewerCompactButton",
              onClick: bE,
              children: "Apply"
            }), (0, CE.jsx)(hO.P, {
              className: "ReplayViewerCompactButton",
              onClick: HE,
              children: "Delete"
            })]
          })]
        })
      })),
      GA = (0, OE.memo)((function(EE) {
        var mE, XE, uE;
        let {
          anchor: pE,
          hasPlaybackMark: UE,
          onClose: DE,
          onMark: qE,
          onZoom: IE,
          onCrop: cE,
          onDeleteKeyframes: LE,
          onClearMark: ME
        } = EE;
        const eE = (0, OE.useRef)(null),
          AE = xA(eE, pE.rect),
          PE = WA(pE.rect),
          oE = {
            startTick: pE.startTick,
            endTick: pE.endTick
          },
          JE = pE.endTick > pE.startTick;
        return NA(eE, DE), (0, CE.jsx)(bO.e, {
          level: 3,
          ref: eE,
          className: lE()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (mE = null === AE || void 0 === AE ? void 0 : AE.placeBelow) && void 0 !== mE && mE,
            Positioned: null !== AE
          }),
          style: {
            left: `${null!==(XE=null===AE||void 0===AE?void 0:AE.left)&&void 0!==XE?XE:PE.left}px`,
            top: `${null!==(uE=null===AE||void 0===AE?void 0:AE.top)&&void 0!==uE?uE:PE.top}px`
          },
          onPointerDown: EE => {
            EE.stopPropagation()
          },
          children: (0, CE.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, CE.jsx)(hO.o, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                qE(oE)
              },
              disabled: !JE,
              children: (0, CE.jsx)("span", {
                children: " Play range "
              })
            }), (0, CE.jsx)(hO.f, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                IE(oE)
              },
              children: (0, CE.jsx)("span", {
                children: " Zoom "
              })
            }), (0, CE.jsx)(hO.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                cE(oE)
              },
              disabled: !JE,
              children: (0, CE.jsx)("span", {
                children: " Crop "
              })
            }), (0, CE.jsx)(hO.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                LE(oE)
              },
              children: (0, CE.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), UE && (0, CE.jsx)(hO.V, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                ME()
              },
              children: (0, CE.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var vA = XE(5044);

    function nA(EE) {
      EE.stopPropagation()
    }

    function VA(EE) {
      let {
        cluster: mE,
        Lc: XE,
        onSeek: uE
      } = EE;
      const [OE] = mE.markers, pE = mE.markers.length, lE = mE.markers.every((EE => EE.tone === OE.tone));
      return (0, CE.jsx)(pD.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, CE.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: mE.markers.map(((EE, mE) => (0, CE.jsxs)("div", {
            children: [(0, CE.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: TA(EE.KI, XE)
            }), " ", EE.label]
          }, mE)))
        }),
        children: (0, CE.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": lE ? OE.tone : "neutral",
          style: {
            left: `${mE.left}%`
          },
          onPointerDown: nA,
          onClick: () => {
            uE(OE.KI)
          },
          "aria-label": 1 === pE ? OE.label : `${pE} moments, the first: ${OE.label}`,
          children: 1 === pE ? (0, CE.jsx)(fE.d, {
            name: OE.icon
          }) : pE
        })
      })
    }
    const YA = (0, OE.memo)((function(EE) {
        let {
          moments: mE,
          viewStart: XE,
          viewEnd: uE,
          Lc: pE,
          onSeekMoment: lE
        } = EE;
        const UE = (0, OE.useRef)(null),
          [DE, qE] = (0, OE.useState)({
            track: 0,
            marker: 0
          });
        (0, OE.useEffect)((() => {
          const EE = UE.current,
            mE = () => {
              qE({
                track: EE.clientWidth,
                marker: parseFloat(getComputedStyle(EE).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            XE = new ResizeObserver(mE);
          XE.observe(EE), window.addEventListener("resize", mE);
          const uE = window.matchMedia("(pointer: coarse)");
          return uE.addEventListener("change", mE), () => {
            XE.disconnect(), window.removeEventListener("resize", mE), uE.removeEventListener("change", mE)
          }
        }), []);
        const IE = (0, OE.useMemo)((() => DE.track > 0 ? function(EE, mE, XE, uE, OE) {
          const pE = [];
          for (const lE of EE) {
            const EE = oA(lE.KI, mE, XE),
              UE = pE[pE.length - 1];
            void 0 !== UE && (EE - UE.left) / 100 * uE < OE ? UE.markers.push(lE) : pE.push({
              left: EE,
              markers: [lE]
            })
          }
          return pE.flatMap((EE => {
            const uE = EE.markers.filter((EE => EE.KI >= mE)),
              OE = 0 === uE.length ? -1 : oA(uE[0].KI, mE, XE);
            return OE >= 0 && OE <= 100 ? [{
              left: OE,
              markers: uE
            }] : []
          }))
        }(mE.markers, XE, uE, DE.track, DE.marker) : []), [mE.markers, uE, XE, DE]);
        return (0, CE.jsx)("div", {
          ref: UE,
          className: "ReplayTimelineMoments",
          children: IE.map((EE => (0, CE.jsx)(VA, {
            cluster: EE,
            Lc: pE,
            onSeek: lE
          }, EE.markers[0].KI)))
        })
      })),
      kA = (0, OE.memo)((function(EE) {
        let {
          moments: mE
        } = EE;
        return null === mE.followed ? null : (0, CE.jsx)(vA.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, CE.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: mE.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: mE.scope,
          onChange: mE.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      rA = (0, OE.memo)((function(EE) {
        var mE, XE;
        let {
          maxTick: uE,
          displayTick: pE,
          Lc: UE,
          cameraKeyframes: DE,
          playbackMark: qE,
          moments: IE,
          onSeek: cE,
          onPause: LE,
          onScrubTickChange: ME,
          onMoveCameraKeyframe: eE,
          onUpdateCameraKeyframe: AE,
          onDeleteCameraKeyframe: PE,
          onUseCurrentCamera: oE,
          onMarkRange: JE,
          onCropRange: TE,
          onDeleteKeyframesInRange: yE,
          onClearMark: bE,
          zoomLevel: HE,
          onZoomLevelChange: hE
        } = EE;
        const jE = (0, OE.useRef)(null),
          zE = (0, OE.useRef)(null),
          QE = (0, OE.useRef)(!1),
          SE = (0, OE.useRef)(!1),
          iE = (0, OE.useRef)(HE),
          sE = (0, OE.useRef)(null),
          RE = (0, OE.useRef)(null),
          BE = (0, OE.useRef)(null),
          fE = (0, OE.useRef)(null),
          [KE, gE] = (0, OE.useState)(null),
          [WE, xE] = (0, OE.useState)(pE),
          [NE, FE] = (0, OE.useState)(null),
          [wE, GE] = (0, OE.useState)(null),
          [vE, nE] = (0, OE.useState)(null),
          [VE, YE] = (0, OE.useState)(null),
          kE = (0, OE.useMemo)((() => DE.map((EE => EE.KI))), [DE]),
          rE = null !== KE && void 0 !== KE ? KE : pE,
          {
            viewStart: ZE,
            viewEnd: dE
          } = (0, OE.useMemo)((() => function(EE) {
            const mE = EE.maxTick + 1,
              XE = Math.max(1, Math.ceil(mE / EE.zoomLevel)),
              uE = Math.floor(XE / 2);
            let OE = EE.centerTick - uE;
            return OE = Math.max(0, Math.min(OE, EE.maxTick - XE + 1)), {
              viewStart: OE,
              viewEnd: Math.min(EE.maxTick, OE + XE - 1)
            }
          }({
            maxTick: uE,
            zoomLevel: HE,
            centerTick: WE
          })), [uE, HE, WE]);
        (0, OE.useEffect)((() => {
          if (null !== KE || null !== RE.current || null !== BE.current || null !== fE.current) return;
          if (QE.current) return void(QE.current = !1);
          if (SE.current) return void(SE.current = !1);
          const EE = iE.current !== HE;
          iE.current = HE, EE && xE(pE)
        }), [HE, pE, KE]);
        const aE = (0, OE.useCallback)((EE => {
            let mE = PA(EE, uE);
            return qE && (mE = Math.max(qE.inTick, Math.min(mE, qE.outTick))), mE
          }), [uE, qE]),
          tE = (0, OE.useCallback)((EE => {
            var mE;
            const XE = function(EE, mE, XE, uE) {
              const OE = null !== XE && (EE < XE.inTick || EE > XE.outTick),
                pE = null !== XE && null !== uE && XE.inTick === uE.inTick && XE.outTick === uE.outTick;
              return {
                KI: Math.max(0, EE - 3 * mE),
                clearMark: OE && pE,
                pastMark: OE && !pE
              }
            }(EE, UE, qE, null !== (mE = null === IE || void 0 === IE ? void 0 : IE.gameMark) && void 0 !== mE ? mE : null);
            XE.clearMark && bE(), XE.pastMark ? (LE(), cE(XE.KI, {
              ignorePlaybackMark: !0
            })) : cE(XE.KI)
          }), [null === IE || void 0 === IE ? void 0 : IE.gameMark, bE, LE, cE, qE, UE]),
          Em = (0, OE.useCallback)(((EE, mE) => {
            const XE = aE(EE);
            cE(XE), mE && xE(XE)
          }), [aE, cE]),
          mm = (0, OE.useCallback)(((EE, mE) => {
            const XE = aE(EE);
            gE(XE), ME(XE), Em(XE, mE)
          }), [aE, Em, ME]),
          Xm = (0, OE.useCallback)((() => {
            gE((EE => (null !== EE && xE(EE), null))), ME(null)
          }), [ME]),
          um = (0, OE.useCallback)((() => {
            nE(null), YE(null)
          }), []),
          Om = (0, OE.useCallback)((EE => {
            const mE = jE.current;
            if (!mE) return 0;
            return PA(JA(HA(EE, mE), ZE, dE), uE)
          }), [uE, dE, ZE]),
          pm = (0, OE.useCallback)((EE => {
            const mE = zE.current;
            if (!mE) return 0;
            return PA(JA(HA(EE, mE), 0, uE), uE)
          }), [uE]),
          lm = (0, OE.useMemo)((() => {
            if (!NE) return [...kE];
            const EE = kE.filter((EE => EE !== NE.fromTick));
            return EE.push(NE.previewTick), EE.sort(((EE, mE) => EE - mE)), EE
          }), [kE, NE]),
          Um = (0, OE.useMemo)((() => {
            var EE;
            return wE && null !== (EE = DE.find((EE => EE.KI === wE.KI))) && void 0 !== EE ? EE : null
          }), [DE, wE]),
          Dm = (0, OE.useMemo)((() => !!Um && DE.some((EE => EE.KI > Um.KI))), [DE, Um]);
        (0, OE.useEffect)((() => {
          wE && !Um && GE(null)
        }), [wE, Um]), (0, OE.useEffect)((() => {
          if (!VE) return () => {};
          const EE = EE => {
            "Escape" === EE.key && um()
          };
          return window.addEventListener("keydown", EE), () => {
            window.removeEventListener("keydown", EE)
          }
        }), [um, VE]);
        const qm = (0, OE.useCallback)(((EE, mE) => {
            um(), LE(), cE(EE, {
              ignorePlaybackMark: !0
            }), GE({
              KI: EE,
              rect: mE.getBoundingClientRect()
            })
          }), [um, LE, cE]),
          Cm = (0, OE.useCallback)(((EE, mE) => XE => {
            0 === XE.button && (XE.stopPropagation(), GE(null), um(), LE(), sE.current = {
              fromTick: EE,
              startX: XE.clientX,
              startY: XE.clientY,
              didDrag: !1,
              track: mE
            }, FE({
              fromTick: EE,
              previewTick: EE,
              track: mE
            }), XE.currentTarget.setPointerCapture(XE.pointerId))
          }), [um, LE]),
          Im = (0, OE.useCallback)((EE => {
            if (!NE) return;
            EE.stopPropagation();
            const mE = sE.current;
            if (mE && !mE.didDrag) {
              const XE = EE.clientX - mE.startX,
                uE = EE.clientY - mE.startY;
              Math.hypot(XE, uE) > 5 && (mE.didDrag = !0)
            }
            const XE = "detail" === NE.track ? Om(EE.clientX) : pm(EE.clientX);
            XE !== NE.previewTick && FE({
              ...NE,
              previewTick: XE
            })
          }), [NE, Om, pm]),
          cm = (0, OE.useCallback)((EE => {
            if (!NE) return;
            EE.stopPropagation();
            const mE = sE.current,
              XE = "detail" === NE.track ? Om(EE.clientX) : pm(EE.clientX);
            mE && !mE.didDrag ? qm(mE.fromTick, EE.currentTarget) : XE !== NE.fromTick && eE(NE.fromTick, XE), FE(null), sE.current = null, EE.currentTarget.releasePointerCapture(EE.pointerId)
          }), [NE, eE, qm, Om, pm]),
          Lm = (0, OE.useCallback)((EE => {
            if (0 !== EE.button) return;
            GE(null), LE();
            const mE = Om(EE.clientX);
            RE.current = {
              pointerId: EE.pointerId,
              startX: EE.clientX,
              startY: EE.clientY,
              startTick: mE,
              currentTick: mE,
              didSelect: !1
            }, nE(null), YE(null), EE.currentTarget.setPointerCapture(EE.pointerId)
          }), [LE, Om]),
          Mm = (0, OE.useCallback)((EE => {
            const mE = RE.current;
            if (!mE || mE.pointerId !== EE.pointerId) return;
            const XE = Om(EE.clientX);
            if (mE.currentTick = XE, !mE.didSelect) {
              const XE = EE.clientX - mE.startX,
                uE = EE.clientY - mE.startY;
              if (Math.hypot(XE, uE) <= 5) return;
              mE.didSelect = !0
            }
            const uE = Math.min(mE.startTick, XE),
              OE = Math.max(mE.startTick, XE);
            nE({
              startTick: uE,
              endTick: OE
            })
          }), [Om]),
          em = (0, OE.useCallback)((EE => {
            const mE = RE.current;
            if (!mE || mE.pointerId !== EE.pointerId) return;
            if (RE.current = null, EE.currentTarget.releasePointerCapture(EE.pointerId), !mE.didSelect) return um(), void Em(mE.startTick, !0);
            const XE = Om(EE.clientX),
              uE = Math.min(mE.startTick, XE),
              OE = Math.max(mE.startTick, XE),
              pE = {
                startTick: uE,
                endTick: OE
              };
            nE(pE);
            const lE = jE.current;
            if (!lE) return;
            const UE = lE.getBoundingClientRect(),
              DE = oA(uE, ZE, dE) / 100,
              qE = oA(OE, ZE, dE) / 100,
              CE = UE.left + DE * UE.width,
              IE = UE.left + qE * UE.width;
            YE({
              ...pE,
              rect: new DOMRect(CE, UE.top, Math.max(IE - CE, 1), UE.height)
            })
          }), [um, Em, Om, dE, ZE]),
          Am = (0, OE.useCallback)((EE => mE => {
            if (0 !== mE.button) return;
            mE.stopPropagation(), GE(null), um(), LE(), BE.current = {
              pointerId: mE.pointerId,
              track: EE
            }, mE.currentTarget.setPointerCapture(mE.pointerId);
            const XE = "detail" === EE ? Om(mE.clientX) : pm(mE.clientX);
            mm(XE, !1)
          }), [um, LE, mm, Om, pm]),
          Pm = (0, OE.useCallback)((EE => {
            const mE = BE.current;
            if (!mE || mE.pointerId !== EE.pointerId) return;
            EE.stopPropagation();
            const XE = "detail" === mE.track ? Om(EE.clientX) : pm(EE.clientX);
            mm(XE, !1)
          }), [mm, Om, pm]),
          om = (0, OE.useCallback)((EE => {
            const mE = BE.current;
            mE && mE.pointerId === EE.pointerId && (EE.stopPropagation(), BE.current = null, EE.currentTarget.releasePointerCapture(EE.pointerId), Xm())
          }), [Xm]),
          Jm = (0, OE.useCallback)((EE => {
            0 === EE.button && (um(), LE(), fE.current = {
              pointerId: EE.pointerId
            }, EE.currentTarget.setPointerCapture(EE.pointerId), mm(pm(EE.clientX), !0))
          }), [um, LE, mm, pm]),
          Tm = (0, OE.useCallback)((EE => {
            const mE = fE.current;
            mE && mE.pointerId === EE.pointerId && mm(pm(EE.clientX), !0)
          }), [mm, pm]),
          ym = (0, OE.useCallback)((EE => {
            const mE = fE.current;
            mE && mE.pointerId === EE.pointerId && (fE.current = null, EE.currentTarget.releasePointerCapture(EE.pointerId), Xm())
          }), [Xm]),
          bm = (0, OE.useCallback)((EE => {
            const mE = Math.max(1, EE.endTick - EE.startTick + 1),
              XE = uE + 1,
              OE = XE / mE,
              pE = Math.max(1, Math.ceil(XE / OE)),
              lE = EE.startTick + Math.floor((pE - 1) / 2);
            SE.current = !0, iE.current = OE, xE(PA(lE, uE)), hE(OE), um()
          }), [um, uE, hE]),
          Hm = (0, OE.useCallback)((EE => {
            JE(EE), um()
          }), [um, JE]),
          hm = (0, OE.useCallback)((EE => {
            TE(EE), um()
          }), [um, TE]),
          jm = (0, OE.useCallback)((EE => {
            yE(EE), um()
          }), [um, yE]),
          zm = (0, OE.useCallback)((() => {
            bE(), um()
          }), [um, bE]);
        (0, OE.useEffect)((() => {
          const EE = jE.current;
          if (!EE) return () => {};
          const mE = mE => {
            mE.preventDefault();
            const XE = PA(JA(HA(mE.clientX, EE), ZE, dE), uE),
              OE = mE.deltaY < 0 ? "in" : "out",
              pE = bA(HE, OE);
            pE !== HE && (QE.current = !0, xE(XE), hE(pE))
          };
          return EE.addEventListener("wheel", mE, {
            passive: !1
          }), () => {
            EE.removeEventListener("wheel", mE)
          }
        }), [uE, hE, dE, ZE, HE]);
        const Qm = oA(rE, ZE, dE),
          Sm = hA(rE, uE),
          im = hA(ZE, uE),
          sm = uE > 0 ? hA(dE, uE) : 100,
          Rm = null !== qE,
          Bm = null !== (mE = null === qE || void 0 === qE ? void 0 : qE.inTick) && void 0 !== mE ? mE : 0,
          fm = null !== (XE = null === qE || void 0 === qE ? void 0 : qE.outTick) && void 0 !== XE ? XE : uE,
          Km = hA(Bm, uE),
          gm = Math.max(hA(fm, uE) - Km, 0),
          Wm = oA(Math.max(Bm, ZE), ZE, dE),
          xm = oA(Math.min(fm, dE), ZE, dE),
          Nm = Math.max(xm - Wm, 0),
          Fm = Rm && fm >= ZE && Bm <= dE,
          wm = oA(Bm, ZE, dE),
          Gm = oA(fm, ZE, dE),
          nm = Rm && Bm >= ZE && Bm <= dE,
          Vm = Rm && fm >= ZE && fm <= dE,
          Ym = hA(Bm, uE),
          km = hA(fm, uE),
          rm = null !== vE && void 0 !== vE ? vE : VE ? {
            startTick: VE.startTick,
            endTick: VE.endTick
          } : null,
          Zm = rm ? oA(Math.max(rm.startTick, ZE), ZE, dE) : 0,
          dm = rm ? oA(Math.min(rm.endTick, dE), ZE, dE) : 0,
          am = Math.max(dm - Zm, 0),
          tm = null !== rm && rm.endTick >= ZE && rm.startTick <= dE,
          EX = (0, OE.useMemo)((() => jA(0, uE, UE)), [uE, UE]),
          mX = (0, OE.useMemo)((() => jA(ZE, dE, UE)), [ZE, dE, UE]),
          XX = (0, OE.useMemo)((() => lm.filter((EE => EE >= ZE && EE <= dE))), [lm, dE, ZE]),
          uX = (0, OE.useCallback)(((EE, mE, XE) => {
            const OE = "detail" === mE ? oA(EE, ZE, dE) : hA(EE, uE),
              pE = null !== NE && XE === NE.fromTick,
              UE = null !== wE && wE.KI === XE;
            return (0, CE.jsx)("button", {
              type: "button",
              className: lE()("ReplayTimelineCameraKeyframeMarker", "detail" === mE ? "Detail" : "Overview", {
                Dragging: pE,
                Selected: UE
              }),
              style: {
                left: `${OE}%`
              },
              onPointerDown: Cm(XE, mE),
              onPointerMove: Im,
              onPointerUp: cm,
              onPointerCancel: cm,
              "aria-label": `Camera keyframe at tick ${XE}`
            }, `cam-${mE}-${XE}`)
          }), [Cm, wE, cm, NE, uE, Im, dE, ZE]),
          OX = (0, OE.useCallback)((EE => NE && EE === NE.previewTick ? NE.fromTick : EE), [NE]);
        return uE <= 0 ? null : (0, CE.jsxs)("div", {
          className: "ReplayTimeline",
          children: [wE && Um && (0, QX.createPortal)((0, CE.jsx)(wA, {
            keyframe: Um,
            anchor: wE,
            hasOutgoingSegment: Dm,
            onClose: () => {
              GE(null)
            },
            onApply: AE,
            onDelete: PE,
            onUseCurrentCamera: oE
          }), document.body), VE && (0, QX.createPortal)((0, CE.jsx)(GA, {
            anchor: VE,
            hasPlaybackMark: Rm,
            onClose: um,
            onMark: Hm,
            onZoom: bm,
            onCrop: hm,
            onDeleteKeyframes: jm,
            onClearMark: zm
          }), document.body), (0, CE.jsxs)("div", {
            className: lE()("ReplayTimelineOverviewSection", {
              Hidden: HE <= 1
            }),
            children: [(0, CE.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, CE.jsxs)("div", {
              ref: zE,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Jm,
              onPointerMove: Tm,
              onPointerUp: ym,
              onPointerCancel: ym,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": uE,
              "aria-valuenow": rE,
              tabIndex: 0,
              children: [EX.map((EE => {
                const mE = hA(EE, uE);
                return (0, CE.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${mE}%`
                  }
                }, EE)
              })), Rm && (0, CE.jsxs)(CE.Fragment, {
                children: [(0, CE.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Km}%`,
                    width: `${gm}%`
                  }
                }), (0, CE.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Ym}%`
                  },
                  "aria-hidden": !0
                }), (0, CE.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${km}%`
                  },
                  "aria-hidden": !0
                })]
              }), lm.map((EE => uX(EE, "overview", OX(EE)))), (0, CE.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${im}%`,
                  width: `${Math.max(sm-im,.5)}%`
                }
              }), (0, CE.jsx)("button", {
                type: "button",
                className: lE()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== KE
                }),
                style: {
                  left: `${Sm}%`
                },
                onPointerDown: Am("overview"),
                onPointerMove: Pm,
                onPointerUp: om,
                onPointerCancel: om,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, CE.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, CE.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, CE.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), IE && (0, CE.jsx)(kA, {
                moments: IE
              }), (0, CE.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [TA(ZE, UE), " \u2013 ", TA(dE, UE), HE > 1 && (0, CE.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: yA(HE)
                })]
              })]
            }), (0, CE.jsxs)("div", {
              ref: jE,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Lm,
              onPointerMove: Mm,
              onPointerUp: em,
              onPointerCancel: em,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": ZE,
              "aria-valuemax": dE,
              "aria-valuenow": rE,
              tabIndex: 0,
              children: [mX.map((EE => {
                const mE = oA(EE, ZE, dE);
                return (0, CE.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${mE}%`
                  }
                }, EE)
              })), Fm && (0, CE.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Wm}%`,
                  width: `${Nm}%`
                }
              }), nm && (0, CE.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${wm}%`
                },
                "aria-label": `Play range start at tick ${Bm}`
              }), Vm && (0, CE.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Gm}%`
                },
                "aria-label": `Play range end at tick ${fm}`
              }), tm && rm && (0, CE.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Zm}%`,
                  width: `${am}%`
                }
              }), IE && (0, CE.jsx)(YA, {
                moments: IE,
                viewStart: ZE,
                viewEnd: dE,
                Lc: UE,
                onSeekMoment: tE
              }), XX.map((EE => uX(EE, "detail", OX(EE)))), (0, CE.jsx)("button", {
                type: "button",
                className: lE()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== KE
                }),
                style: {
                  left: `${Qm}%`
                },
                onPointerDown: Am("detail"),
                onPointerMove: Pm,
                onPointerUp: om,
                onPointerCancel: om,
                "aria-label": "Scrub playhead"
              })]
            }), (0, CE.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, CE.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var ZA = XE(39044);
    const dA = (0, OE.memo)((function(EE) {
      let {
        enabled: mE
      } = EE;
      const XE = (0, OE.useRef)(!1),
        uE = (0, OE.useRef)(null),
        [pE, UE] = (0, OE.useState)(!1),
        DE = (0, OE.useCallback)((EE => {
          mE && 0 === EE.button && (XE.current = !0, UE(!0), uE.current = {
            x: EE.clientX,
            y: EE.clientY
          }, EE.currentTarget.setPointerCapture(EE.pointerId))
        }), [mE]),
        qE = (0, OE.useCallback)((EE => {
          if (!mE || !XE.current || !uE.current) return;
          const OE = EE.clientX - uE.current.x,
            pE = EE.clientY - uE.current.y;
          uE.current = {
            x: EE.clientX,
            y: EE.clientY
          }, LE.gameBridge.send("dragReplayCamera", {
            dx: OE,
            dy: pE
          })
        }), [mE]),
        IE = (0, OE.useCallback)((EE => {
          XE.current && (XE.current = !1, UE(!1), uE.current = null, EE.currentTarget.releasePointerCapture(EE.pointerId))
        }), []);
      return mE ? (0, CE.jsx)("div", {
        className: lE()("ReplayViewerCameraDragSurface", {
          Dragging: pE
        }),
        onPointerDown: DE,
        onPointerMove: qE,
        onPointerUp: IE,
        onPointerCancel: IE,
        "aria-hidden": !0
      }) : null
    }));
    var aA = XE(7249),
      tA = XE(7240),
      EP = XE(6828);
    const mP = (0, OE.memo)((function(EE) {
        var mE, XE, uE;
        let {
          anchorRect: pE,
          anchorRef: UE,
          onClose: qE
        } = EE;
        const IE = (0, OE.useRef)(null),
          cE = xA(IE, pE),
          [LE, ME] = (0, OE.useState)(tA.b),
          eE = (0, OE.useMemo)((() => Object.values(LE).every((EE => EE))), [LE]);
        (0, DE.c)("replayViewer|uiVisibilityChanged", (() => {
          ME((0, tA.b)())
        })), NA(IE, qE, UE);
        const AE = (0, OE.useCallback)(((EE, mE) => {
            (0, tA.i)(EE, mE), ME((0, tA.b)())
          }), []),
          PE = (0, OE.useCallback)((EE => {
            for (const {
                group: mE
              }
              of aA.h)(0, tA.i)(mE, EE);
            ME((0, tA.b)())
          }), []),
          oE = WA(pE);
        return (0, QX.createPortal)((0, CE.jsxs)(bO.e, {
          level: 3,
          ref: IE,
          className: lE()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (mE = null === cE || void 0 === cE ? void 0 : cE.placeBelow) && void 0 !== mE && mE,
            Positioned: null !== cE
          }),
          style: {
            left: `${null!==(XE=null===cE||void 0===cE?void 0:cE.left)&&void 0!==XE?XE:oE.left}px`,
            top: `${null!==(uE=null===cE||void 0===cE?void 0:cE.top)&&void 0!==uE?uE:oE.top}px`
          },
          onPointerDown: EE => {
            EE.stopPropagation()
          },
          children: [(0, CE.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, CE.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, CE.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, CE.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, CE.jsx)(EP.c, {
                checked: eE,
                onChange: EE => {
                  PE(EE.target.checked)
                }
              }), (0, CE.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), aA.h.map((EE => {
              let {
                group: mE,
                label: XE
              } = EE;
              return (0, CE.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, CE.jsx)(EP.c, {
                  checked: LE[mE],
                  onChange: EE => {
                    AE(mE, EE.target.checked)
                  }
                }), (0, CE.jsx)("span", {
                  children: XE
                })]
              }, mE)
            }))]
          })]
        }), document.body)
      })),
      XP = (0, OE.memo)((function(EE) {
        let {
          disabled: mE
        } = EE;
        const XE = (0, OE.useRef)(null),
          [uE, pE] = (0, OE.useState)(!1),
          [lE, UE] = (0, OE.useState)(null),
          DE = (0, OE.useCallback)((() => {
            XE.current && (UE(XE.current.getBoundingClientRect()), pE((EE => !EE)))
          }), []),
          qE = (0, OE.useCallback)((() => {
            pE(!1)
          }), []);
        return (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsx)("div", {
            ref: XE,
            children: (0, CE.jsx)(hO.f, {
              className: "ReplayViewerActionButton",
              onClick: DE,
              disabled: mE,
              children: (0, CE.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), uE && lE && (0, CE.jsx)(mP, {
            anchorRect: lE,
            anchorRef: XE,
            onClose: qE
          })]
        })
      })),
      uP = ["freeCamUp", "freeCamDown"];

    function OP(EE, mE) {
      LE.gameBridge.send("holdReplayFreecamVertical", {
        action: EE,
        held: mE
      })
    }
    const pP = (0, OE.memo)((function() {
      (0, OE.useEffect)((() => () => {
        ! function() {
          LE.gameBridge.send("moveReplayFreecam", null);
          for (const EE of uP) OP(EE, !1)
        }()
      }), []);
      const EE = (0, OE.useCallback)((EE => {
          LE.gameBridge.send("moveReplayFreecam", EE)
        }), []),
        mE = (0, OE.useCallback)((EE => ({
          onTouchStart: mE => {
            mE.preventDefault(), mE.stopPropagation(), OP(EE, !0)
          },
          onTouchEnd: mE => {
            mE.preventDefault(), mE.stopPropagation(), OP(EE, !1)
          },
          onTouchCancel: mE => {
            mE.preventDefault(), mE.stopPropagation(), OP(EE, !1)
          }
        })), []);
      return (0, CE.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, CE.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, CE.jsx)(Mu, {
            onMove: EE,
            mode: "pinned"
          })
        }), (0, CE.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, CE.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...mE("freeCamUp"),
            children: (0, CE.jsx)(fE.d, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, CE.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...mE("freeCamDown"),
            children: (0, CE.jsx)(fE.d, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var lP = XE(6125),
      UP = XE(39072),
      DP = XE(39038),
      qP = XE(39056),
      CP = XE(39070);
    const IP = [],
      cP = (0, OE.memo)((function() {
        const EE = (0, Qm.i)(),
          {
            gameState: mE
          } = (0, oE.m)(["gameState"]),
          XE = "inGame" === mE;
        return (0, VE.e)("replayViewerRequested", (EE => {
          (0, Qm.f)("toggle" === EE ? !(0, Qm.d)() : "open" === EE)
        })), (0, OE.useEffect)((() => {
          if (!XE) return;
          const EE = (0, eA.p)();
          (0, MA.d)().then((mE => null !== mE ? ((0, Qm.f)(!0), (0, ZA.g)(mE.bytes, mE.source)) : null === EE ? void 0 : (0, DP.h)(EE))).catch((EE => {
            (0, Qm.f)(!0), (0, UP.f)(EE)
          }))
        }), [XE]), EE ? (0, CE.jsx)(LP, {}) : null
      })),
      LP = (0, OE.memo)((function() {
        var EE, mE, XE, uE, pE, UE, DE, qE, IE, cE, ME, eE, AE;
        const PE = OE.useRef(null),
          [JE, TE] = (0, OE.useState)(1),
          [yE, bE] = (0, OE.useState)(null),
          [HE, hE] = (0, OE.useState)(!1),
          {
            isTouchScreen: jE
          } = (0, oE.m)(["isTouchScreen"]),
          zE = (0, VE.k)("replay"),
          QE = (0, VE.k)("replayEdits"),
          SE = null !== zE,
          iE = null !== (EE = null === zE || void 0 === zE ? void 0 : zE.KI) && void 0 !== EE ? EE : 0,
          sE = null !== (mE = null === zE || void 0 === zE ? void 0 : zE.totalTicks) && void 0 !== mE ? mE : 0,
          RE = Math.max(0, sE - 1),
          BE = null !== (XE = null === zE || void 0 === zE ? void 0 : zE.playing) && void 0 !== XE && XE,
          KE = null !== (uE = null === zE || void 0 === zE ? void 0 : zE.speed) && void 0 !== uE ? uE : 1,
          gE = null !== (pE = null === zE || void 0 === zE ? void 0 : zE.Lc) && void 0 !== pE ? pE : 20,
          WE = null !== yE && void 0 !== yE ? yE : iE,
          xE = null !== (UE = null === zE || void 0 === zE ? void 0 : zE.freecam) && void 0 !== UE && UE,
          NE = null !== (DE = null === zE || void 0 === zE ? void 0 : zE.cameraMode) && void 0 !== DE ? DE : "recording",
          FE = null !== (qE = null === QE || void 0 === QE ? void 0 : QE.cameraKeyframes) && void 0 !== qE ? qE : IP,
          wE = null !== (IE = null === QE || void 0 === QE ? void 0 : QE.playbackMark) && void 0 !== IE ? IE : null,
          GE = (0, ZA.j)(null !== (cE = null === zE || void 0 === zE ? void 0 : zE.id) && void 0 !== cE ? cE : null),
          vE = null !== (ME = null === QE || void 0 === QE ? void 0 : QE.fileName) && void 0 !== ME ? ME : null,
          nE = null !== (eE = null === QE || void 0 === QE ? void 0 : QE.unsavedChanges) && void 0 !== eE && eE,
          YE = null !== (AE = null === QE || void 0 === QE ? void 0 : QE.suggestSaveAs) && void 0 !== AE && AE,
          kE = (0, VE.k)("replayVideoExporting"),
          rE = !kE && SE && ("freecam" === NE || ("recording" === NE || "keyframe" === NE) && !BE),
          ZE = jE && SE && "freecam" === NE && !kE && !HE;
        (0, XX.c)(!0, !0, "ReplayViewerOverlay"), (0, OE.useEffect)((() => {
          LE.gameBridge.send("syncReplayCameraMode", null)
        }), [xE]);
        const dE = (0, OE.useCallback)(((EE, mE) => {
            LE.gameBridge.send("seekReplay", {
              KI: EE,
              ignorePlaybackMark: null === mE || void 0 === mE ? void 0 : mE.ignorePlaybackMark
            })
          }), []),
          aE = (0, OE.useCallback)((() => {
            LE.gameBridge.send("setReplayPlaying", !1)
          }), []),
          tE = (0, OE.useCallback)(((EE, mE) => {
            LE.gameBridge.send("moveReplayCameraKeyframe", {
              from: EE,
              to: mE
            })
          }), []),
          Em = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("setReplayCameraKeyframe", EE)
          }), []),
          mm = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("deleteReplayCameraKeyframes", {
              start: EE,
              end: EE
            })
          }), []),
          Xm = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("deleteReplayCameraKeyframes", {
              start: EE.startTick,
              end: EE.endTick
            })
          }), []),
          um = (0, OE.useCallback)((() => LE.gameBridge.lookup("replayCamera", null)), []),
          Om = (0, OE.useCallback)((EE => {
            bE(EE)
          }), []),
          pm = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("setReplayPlaybackMark", {
              inTick: EE.startTick,
              outTick: EE.endTick
            })
          }), []),
          lm = (0, OE.useCallback)((() => {
            LE.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Um = (0, OE.useCallback)((EE => {
            const mE = LE.gameBridge.latest("replay");
            if (null === mE || EE.endTick <= EE.startTick) return;
            const XE = EE.startTick,
              uE = EE.endTick;
            Ru.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((EE => {
              var OE;
              if (!0 !== EE) return;
              if ((null === (OE = LE.gameBridge.latest("replay")) || void 0 === OE ? void 0 : OE.id) !== mE.id) return;
              LE.gameBridge.send("cropReplay", {
                start: XE,
                end: uE
              }) && ((0, ZA.e)(mE.id, XE, uE), bE(null), TE(1))
            }))
          }), []),
          Dm = (0, OE.useCallback)(((EE, mE) => {
            TE(1), bE(null), (0, ZA.g)(EE, mE).catch(UP.f)
          }), []),
          qm = (0, OE.useCallback)(((EE, mE) => {
            (0, qP.b)().then((XE => {
              XE && Dm(EE, mE)
            }))
          }), [Dm]),
          Cm = (0, OE.useCallback)((EE => {
            var mE;
            const XE = null === (mE = EE.target.files) || void 0 === mE ? void 0 : mE[0];
            if (EE.target.value = "", !XE) return;
            const uE = new FileReader;
            uE.onload = () => {
              qm(new Uint8Array(uE.result), {
                fileName: XE.name
              })
            }, uE.onerror = () => {
              (0, UP.f)(uE.error)
            }, uE.readAsArrayBuffer(XE)
          }), [qm]),
          Im = (0, OE.useCallback)((() => {
            const EE = () => {
              null !== PE.current && (0, lP.h)(PE.current)
            };
            UA() ? async function() {
              try {
                const [EE] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [lA]
                }), mE = await EE.getFile();
                return {
                  handle: EE,
                  bytes: new Uint8Array(await mE.arrayBuffer())
                }
              } catch (EE) {
                if (DA(EE)) return null;
                throw EE
              }
            }().then((EE => {
              EE && qm(EE.bytes, {
                fileHandle: EE.handle
              })
            })).catch((mE => {
              console.error(mE), Ru.NotificationProvider.showPromptPopup({
                title: UP.e,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((mE => {
                !0 === mE && EE()
              }))
            })): EE()
          }), [qm]),
          cm = (0, OE.useCallback)((async function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let mE;
            try {
              mE = await LA(EE, {
                files: (0, jL.d)(),
                pickerSupported: UA,
                chooseFile: qA,
                write: CA,
                downloadSupported: QL.e,
                download: QL.f,
                onFallback: console.error
              })
            } catch (XE) {
              return void(0, UP.j)("Failed to save recording", XE)
            }
            "written" !== mE && "downloaded" !== mE || (() => {
              const EE = Ru.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                EE.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          Lm = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("replayAction", EE)
          }), []),
          Mm = (0, OE.useCallback)((EE => {
            TE((mE => bA(mE, EE)))
          }), []),
          em = (0, OE.useCallback)((EE => {
            if (!LE.gameBridge.latest("replayVideoExporting")) switch (EE) {
              case "replayLoad":
                Im();
                break;
              case "replaySave":
                cm(!1);
                break;
              case "replaySaveAs":
                cm(!0);
                break;
              case "replayTimelineZoomIn":
                Mm("in");
                break;
              case "replayTimelineZoomOut":
                Mm("out")
            }
          }), [Im, cm, Mm]);
        (0, VE.e)("replayUiActionRequested", em);
        const Am = (0, OE.useCallback)((EE => {
            LE.gameBridge.send("setReplayCameraMode", EE)
          }), []),
          Pm = SE ? hO.f : hO.o,
          om = nE && !YE ? hO.o : hO.f,
          Jm = nE && YE ? hO.o : hO.f;
        return (0, CE.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, CE.jsx)(dA, {
            enabled: rE
          }), ZE && (0, CE.jsx)(pP, {}), (0, CE.jsx)("input", {
            ref: PE,
            type: "file",
            accept: QL.b,
            className: "ReplayViewerFileInput",
            onChange: Cm
          }), (0, CE.jsxs)("div", {
            className: lE()("ReplayViewerBar", {
              Collapsed: HE
            }),
            children: [(0, CE.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                HE ? hE(!1) : SE ? hE(!0) : (0, Qm.b)()
              },
              "aria-expanded": !HE,
              "aria-label": HE ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, CE.jsx)(fE.d, {
                name: HE ? "angle-up" : "angle-down"
              })
            }), !HE && (0, CE.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [SE && sE > 0 && (0, CE.jsx)(rA, {
                maxTick: RE,
                displayTick: WE,
                Lc: gE,
                cameraKeyframes: FE,
                playbackMark: wE,
                moments: GE,
                onSeek: dE,
                onPause: aE,
                onScrubTickChange: Om,
                onMoveCameraKeyframe: tE,
                onUpdateCameraKeyframe: Em,
                onDeleteCameraKeyframe: mm,
                onUseCurrentCamera: um,
                onMarkRange: pm,
                onCropRange: Um,
                onDeleteKeyframesInRange: Xm,
                onClearMark: lm,
                zoomLevel: JE,
                onZoomLevelChange: TE
              }, RE), (0, CE.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, CE.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, CE.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [SE && (0, CE.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== vE && void 0 !== vE ? vE : "Unsaved recording", nE ? " *" : ""]
                    }), (0, CE.jsxs)(Pm, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        em("replayLoad")
                      },
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, CE.jsxs)(hO.f, {
                      className: "ReplayViewerActionButton",
                      onClick: Qm.b,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, CE.jsxs)(om, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        em("replaySave")
                      },
                      disabled: !SE,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, CE.jsxs)(hO.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LE.gameBridge.send("leaveGame", {
                          reloadPath: (0, CP.g)()
                        })
                      },
                      disabled: !SE,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, CE.jsxs)(Jm, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        em("replaySaveAs")
                      },
                      disabled: !SE,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, CE.jsxs)(hO.f, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        LE.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !SE || 0 === sE || kE,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, CE.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, CE.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, CE.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, CE.jsx)(vc.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, CE.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, CE.jsx)(pD.g, {
                        tooltipInner: (0, CE.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, CE.jsxs)(hO.V, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === NE,
                          onClick: () => {
                            Am("recording")
                          },
                          disabled: !SE,
                          children: ["Recorded ", (0, CE.jsx)(fE.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, CE.jsx)(pD.g, {
                        tooltipInner: (0, CE.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, CE.jsxs)(hO.V, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === NE,
                          onClick: () => {
                            Am("freecam")
                          },
                          disabled: !SE,
                          children: ["Free ", (0, CE.jsx)(fE.d, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, CE.jsx)(pD.g, {
                        tooltipInner: (0, CE.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, CE.jsxs)(hO.V, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === NE,
                          onClick: () => {
                            Am("keyframe")
                          },
                          disabled: !SE,
                          children: ["Preview ", (0, CE.jsx)(fE.d, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, CE.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, CE.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, CE.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, CE.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: TA(WE, gE)
                      }), (0, CE.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, CE.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: TA(RE, gE)
                      })]
                    }), (0, CE.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", WE, " / ", RE]
                    })]
                  }), (0, CE.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, CE.jsxs)(hO.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Lm("replaySkipBack")
                      },
                      disabled: !SE,
                      children: [(0, CE.jsxs)("span", {
                        children: [" ", (0, CE.jsx)(fE.d, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, CE.jsx)(vc.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, CE.jsxs)(hO.o, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        LE.gameBridge.send("setReplayPlaying", !BE)
                      },
                      disabled: !SE,
                      children: [(0, CE.jsxs)("span", {
                        children: [" ", BE ? (0, CE.jsx)(fE.d, {
                          name: "pause"
                        }) : (0, CE.jsx)(fE.d, {
                          name: "play"
                        }), " "]
                      }), (0, CE.jsx)(vc.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, CE.jsxs)(hO.f, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        Lm("replaySkipForward")
                      },
                      disabled: !SE,
                      children: [(0, CE.jsxs)("span", {
                        children: [" ", (0, CE.jsx)(fE.d, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, CE.jsx)(vc.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, CE.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, CE.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, CE.jsxs)(hO.o, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Lm("replayRecordKeyframe")
                      },
                      disabled: !SE,
                      children: [(0, CE.jsx)(vc.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, CE.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, CE.jsx)(XP, {
                      disabled: !SE
                    }), wE && (0, CE.jsx)(hO.V, {
                      className: "ReplayViewerActionButton",
                      onClick: lm,
                      disabled: !SE,
                      children: (0, CE.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, CE.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, CE.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, CE.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, CE.jsx)(hO.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Lm("replaySpeedDown")
                        },
                        disabled: !SE || (0, zL.h)(KE),
                        children: (0, CE.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, CE.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [KE, "\xd7"]
                      }), (0, CE.jsx)(hO.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Lm("replaySpeedUp")
                        },
                        disabled: !SE || (0, zL.e)(KE),
                        children: (0, CE.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, CE.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, CE.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, CE.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, CE.jsxs)(hO.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          em("replayTimelineZoomOut")
                        },
                        disabled: !SE || JE <= AA[0],
                        children: [(0, CE.jsx)("span", {
                          children: " \u2212 "
                        }), (0, CE.jsx)(vc.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, CE.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: yA(JE)
                      }), (0, CE.jsxs)(hO.f, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          em("replayTimelineZoomIn")
                        },
                        disabled: !SE || JE >= AA[AA.length - 1],
                        children: [(0, CE.jsx)("span", {
                          children: " + "
                        }), (0, CE.jsx)(vc.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, CE.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !SE && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var MP = XE(1817);

    function eP() {
      const [, EE] = (0, OE.useState)(0);
      return (0, DE.c)("replayViewer|uiVisibilityChanged", (() => {
          EE((EE => EE + 1))
        })), (0, DE.c)("replayViewer|replayLoaded", (() => {
          EE((EE => EE + 1))
        })),
        function() {
          if (!(0, MP.e)()) return {};
          const EE = {
              [aA.d]: "true"
            },
            mE = (0, tA.b)();
          for (const {
              group: XE,
              dataAttr: uE
            }
            of aA.h) uE && !mE[XE] && (EE[uE] = "true");
          return EE
        }()
    }
    var AP = XE(38798),
      PP = XE(12572);
    const oP = new Set(Object.values(vE.r));

    function JP(EE) {
      LE.gameBridge.send("pressCustomButton", {
        id: EE,
        down: !0
      }), LE.gameBridge.send("pressCustomButton", {
        id: EE,
        down: !1
      })
    }
    var TP = XE(12562);
    const yP = (0, OE.memo)((function() {
      var EE, mE, XE;
      const uE = (0, JE.l)("customButtons");
      (0, OE.useEffect)((() => uE ? (LE.gameBridge.send("bindCustomButtonKeys", uE.filter(PP.g).map((EE => {
        let {
          id: mE,
          keycode: XE
        } = EE;
        return {
          id: mE,
          keycode: XE
        }
      }))), () => {
        LE.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [uE]);
      const pE = (0, wE.e)(),
        lE = null !== (EE = null === uE || void 0 === uE ? void 0 : uE.filter((EE => {
          return (0, PP.g)(EE) && !(pE && (mE = EE.id, oP.has(mE)));
          var mE
        }))) && void 0 !== EE ? EE : [],
        UE = (0, TP.h)(),
        DE = null !== (mE = null === (XE = (0, DX.b)()) || void 0 === XE ? void 0 : XE.hideButtonHints) && void 0 !== mE && mE,
        qE = "customButton" !== (null === UE || void 0 === UE ? void 0 : UE.kind) || DE ? null : UE.id,
        IE = lE.length > 0,
        cE = (0, OE.useRef)(null);
      return (0, OE.useLayoutEffect)((() => {
        if (!IE) return () => {};
        const EE = cE.current,
          mE = EE.closest(".InGameUi"),
          XE = () => {
            mE.style.setProperty("--custom-buttons-top", `${EE.offsetTop}px`)
          };
        XE();
        const uE = new ResizeObserver(XE);
        return uE.observe(EE), uE.observe(EE.parentElement), () => {
          uE.disconnect(), mE.style.removeProperty("--custom-buttons-top")
        }
      }), [IE]), (0, CE.jsx)("div", {
        ref: cE,
        className: "" + ((0, uX.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: lE.map((EE => {
          var mE, XE;
          return (0, CE.jsx)(bP, {
            button: EE,
            padGlyph: EE.id === qE && null !== (mE = null === (XE = (0, nm.h)()) || void 0 === XE ? void 0 : XE.getBoundButton("actionButton")) && void 0 !== mE ? mE : null
          }, EE.id)
        }))
      })
    }));

    function bP(EE) {
      let {
        button: mE,
        padGlyph: XE
      } = EE;
      const uE = (0, OE.useRef)(null),
        pE = () => {
          null !== uE.current && (uE.current = null, LE.gameBridge.send("pressCustomButton", {
            id: mE.id,
            down: !1
          }))
        };
      (0, OE.useEffect)((() => pE), []);
      const lE = (0, Tu.c)(pE, {
          pressesOnPointerDown: !0
        }),
        UE = EE => {
          uE.current === EE.pointerId && pE()
        };
      return (0, CE.jsxs)("div", {
        className: "CustomIcon",
        ...lE,
        onLostPointerCapture: UE,
        children: [(0, CE.jsx)(NE.c, {
          icon: mE.icon,
          keyboardHint: (0, PP.c)(mE.keycode),
          padGlyph: XE,
          onPointerDown: EE => {
            try {
              EE.currentTarget.setPointerCapture(EE.pointerId)
            } catch {
              return
            }
            null === uE.current && LE.gameBridge.send("pressCustomButton", {
              id: mE.id,
              down: !0
            }), uE.current = EE.pointerId
          },
          onPointerUp: UE,
          onPointerCancel: UE,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), mE.description && (0, CE.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: mE.description
        })]
      })
    }
    const HP = {
        [vE.r.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [vE.r.next]: "sessionBasedGame:spectatorNextPlayer",
        [vE.r.swapView]: "sessionBasedGame:spectatorSwapView",
        [vE.r.flyFree]: "sessionBasedGame:spectatorFreecam",
        [vE.r.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [vE.r.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      hP = new Set([vE.r.previous, vE.r.next, vE.r.swapView]);

    function jP(EE, mE) {
      return [...document.querySelectorAll(EE)].flatMap((EE => {
        const XE = EE.getBoundingClientRect();
        return XE.width > 0 && mE(XE) && "hidden" !== getComputedStyle(EE).visibility ? [XE] : []
      }))
    }

    function zP(EE) {
      return null === EE.watching ? "flying" : EE.close ? "close" : "chase"
    }
    const QP = (0, OE.memo)((function() {
        const EE = (0, JE.l)("_spectatorHud"),
          {
            t: mE
          } = (0, yE.F)();
        return EE ? (0, CE.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": zP(EE),
          children: (0, CE.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, CE.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, CE.jsx)(fE.d, {
                name: "eye"
              }), mE("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      SP = (0, OE.memo)((function() {
        const EE = (0, JE.l)("_spectatorHud"),
          mE = (0, JE.l)("customButtons"),
          {
            t: XE
          } = (0, yE.F)();
        if (!EE) return null;
        const uE = (null !== mE && void 0 !== mE ? mE : []).filter((EE => void 0 !== HP[EE.id]));
        return 0 === uE.length ? null : (0, CE.jsx)(iP, {
          children: uE.map((EE => (0, CE.jsx)(sP, {
            button: EE,
            label: XE(HP[EE.id])
          }, EE.id)))
        })
      }));

    function iP(EE) {
      let {
        children: mE
      } = EE;
      const XE = (0, OE.useRef)(null),
        {
          isTouchScreen: uE
        } = (0, oE.m)(["isTouchScreen"]),
        pE = (0, OE.useRef)(null);
      return (0, DE.c)(cm.e, (() => {
        var EE;
        null === (EE = pE.current) || void 0 === EE || EE.call(pE)
      })), (0, OE.useLayoutEffect)((() => {
        const EE = XE.current;
        if (!uE || !EE) return;
        const mE = () => {
          EE.style.removeProperty("translate");
          const mE = EE.getBoundingClientRect(),
            XE = jP(".JoystickBase, .TouchSprintHit", (EE => EE.left < mE.right && EE.right > mE.left && EE.bottom > mE.top)).map((EE => EE.top)),
            uE = (0, cm.p)(mE.left, mE.right, -1 / 0);
          null !== uE && XE.push(uE);
          let OE = 0 === XE.length ? 0 : mE.bottom + 6 - Math.min(...XE);
          for (let EE = 0; OE > 0 && EE < 3; EE++) {
            const EE = mE.top - OE,
              XE = mE.bottom - OE,
              uE = jP(".Joystick.Resting .JoystickBase, .TouchSprintHit", (uE => uE.left < mE.right && uE.right > mE.left && uE.top < XE + 6 && uE.bottom > EE)).map((EE => EE.top));
            if (0 === uE.length) break;
            OE = mE.bottom + 6 - Math.min(...uE)
          }
          OE > 0 && EE.style.setProperty("translate", `0 ${-Math.ceil(OE)}px`)
        };
        pE.current = mE, mE();
        const OE = new ResizeObserver(mE);
        return OE.observe(EE), OE.observe(EE.parentElement), window.addEventListener("resize", mE), () => {
          pE.current = null, OE.disconnect(), window.removeEventListener("resize", mE), EE.style.removeProperty("translate")
        }
      }), [uE]), (0, CE.jsx)("div", {
        ref: XE,
        className: "SpectatorControlsBar",
        children: mE
      })
    }

    function sP(EE) {
      let {
        button: mE,
        label: XE
      } = EE;
      const uE = mE.id === vE.r.playAgain,
        OE = hP.has(mE.id),
        pE = uE ? hO.o : hO.f,
        UE = (0, PP.c)(mE.keycode);
      return (0, CE.jsx)(pE, {
        className: lE()("SpectatorButton", {
          SpectatorIconButton: OE,
          SpectatorPlayAgain: uE
        }),
        onClick: () => {
          JP(mE.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: OE ? XE : void 0,
        title: OE ? void 0 === UE ? XE : `${XE} (${UE})` : void 0,
        children: (0, CE.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, CE.jsx)(fE.d, {
            name: mE.icon
          }), !OE && (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: XE
            }), (0, CE.jsx)(vc.c, {
              className: "SpectatorButtonKey",
              keyCode: mE.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var RP = XE(42288),
      BP = XE(1182);

    function fP(EE) {
      const mE = oE.e.get("clientEscMenuOptions");
      return "mouse" === EE ? mE.mouseSensitivity : (0, BP.q)(mE)
    }
    const KP = (0, OE.memo)((function() {
      const EE = (0, JE.l)("_spectatorHud");
      return EE && null !== EE.watching ? (0, CE.jsx)(gP, {}) : null
    }));

    function gP() {
      const EE = (0, OE.useRef)(null);
      return (0, OE.useEffect)((() => {
        const mE = EE.current,
          XE = (0, IX.s)(mE);
        let uE = null;
        const OE = EE => {
            if (null !== uE && uE.pointerId !== EE.pointerId) return;
            const XE = 0 === EE.button || 2 === EE.button && "mouse" === EE.pointerType;
            if (uE = XE ? {
                pointerId: EE.pointerId,
                button: EE.button,
                x: EE.clientX,
                y: EE.clientY,
                dragging: !1,
                lastX: EE.clientX,
                lastY: EE.clientY,
                sensitivity: fP(EE.pointerType)
              } : null, null !== uE) try {
              mE.setPointerCapture(EE.pointerId)
            } catch {}
          },
          pE = (EE, mE) => {
            if (EE.dragging)(0, RP.d)(mE.clientX - EE.lastX, mE.clientY - EE.lastY, EE.sensitivity);
            else {
              if (Math.hypot(mE.clientX - EE.x, mE.clientY - EE.y) <= 12) return;
              EE.dragging = !0
            }
            EE.lastX = mE.clientX, EE.lastY = mE.clientY
          },
          lE = EE => {
            var mE;
            (null === (mE = uE) || void 0 === mE ? void 0 : mE.pointerId) === EE.pointerId && pE(uE, EE)
          },
          UE = EE => {
            var mE;
            if ((null === (mE = uE) || void 0 === mE ? void 0 : mE.pointerId) !== EE.pointerId) return;
            const XE = uE;
            uE = null, XE.dragging ? pE(XE, EE) : XE.button === EE.button && Math.hypot(EE.clientX - XE.x, EE.clientY - XE.y) <= 12 && JP(2 === XE.button ? vE.r.previous : vE.r.view)
          },
          DE = EE => {
            var mE;
            (null === (mE = uE) || void 0 === mE ? void 0 : mE.pointerId) === EE.pointerId && (uE = null)
          };
        return mE.addEventListener("pointerdown", OE), mE.addEventListener("pointermove", lE), mE.addEventListener("pointerup", UE), mE.addEventListener("pointercancel", DE), mE.addEventListener("lostpointercapture", DE), () => {
          XE(), mE.removeEventListener("pointerdown", OE), mE.removeEventListener("pointermove", lE), mE.removeEventListener("pointerup", UE), mE.removeEventListener("pointercancel", DE), mE.removeEventListener("lostpointercapture", DE), (0, RP.h)()
        }
      }), []), (0, CE.jsx)("div", {
        ref: EE,
        className: "SpectatorViewCatcher"
      })
    }
    const WP = function(EE) {
      const mE = new URLSearchParams(EE).get("prepaint");
      return "zero" === mE || "near" === mE ? mE : null
    }("undefined" === typeof window ? "" : window.location.search);

    function xP(EE) {
      null !== WP && console.log(`[prepaint] ${EE} at ${Math.round(performance.now())} ms`)
    }
    var NP = XE(42293),
      FP = XE(12680);

    function wP(EE) {
      return function(EE) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return EE("hidden"), () => {};
        let mE, XE = !1;
        const uE = uE => {
            XE || (XE = !0, cancelAnimationFrame(OE), clearTimeout(mE), clearTimeout(pE), EE(uE))
          },
          OE = requestAnimationFrame((() => {
            mE = setTimeout((() => {
              uE("frame")
            }), 0)
          })),
          pE = setTimeout((() => {
            uE("backstop")
          }), 1e3);
        return () => {
          XE = !0, cancelAnimationFrame(OE), clearTimeout(mE), clearTimeout(pE)
        }
      }((mE => {
        xP(`starting what waited for the show (${mE})`), (0, QX.unstable_batchedUpdates)(EE)
      }))
    }
    const GP = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var vP = XE(4449),
      nP = XE(6925);
    const VP = (0, vP.b)() ? (0, OE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(290)]).then((() => XE(53972))))) : null,
      YP = (0, OE.memo)((function(EE) {
        let {
          shown: mE
        } = EE;
        const XE = function(EE) {
            const [mE] = (0, OE.useState)((() => new eE.f(EE, null === WP || EE ? null : wP)));
            return (0, OE.useEffect)((() => () => {
              mE.dispose()
            }), [mE]), mE
          }(mE),
          [pE] = (0, OE.useState)((() => mE ? null : new NP.g(void 0, void 0, (EE => {
            uE.c.noteWorkDuringAdmissionWait(EE)
          }))));
        return (0, OE.useEffect)((() => null === pE ? void 0 : (0, NP.q)(pE)), [pE]), (0, OE.useLayoutEffect)((() => {
          mE && (null === pE || void 0 === pE || pE.show(), XE.show())
        }), [mE, XE, pE]), (0, CE.jsx)(eE.e.Provider, {
          value: XE,
          children: (0, CE.jsx)(NP.c.Provider, {
            value: pE,
            children: (0, CE.jsx)(kP, {})
          })
        })
      })),
      kP = (0, OE.memo)((function() {
        const {
          isUiHidden: EE,
          isUiHiddenByCamera: mE,
          isUiHiddenByPostMatch: XE,
          isChatFoldedByPostMatch: uE,
          worldPanelHud: pE,
          isTouchScreen: UE
        } = (0, oE.m)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), DE = (0, ec.f)(), qE = (0, SX.d)("experimentalNewHud"), IE = eP(), cE = (0, eE.h)(), LE = (0, OE.useRef)(null), ME = (0, JE.l)("showKillfeed");
        return function() {
            const EE = (0, eE.h)();
            (0, OE.useEffect)((() => EE.whenShown(AE)), [EE])
          }(),
          function() {
            const EE = (0, JE.l)("inventoryColourOverride");
            (0, OE.useEffect)((() => {
              if (!EE) return;
              const {
                panel: mE,
                slot: XE,
                slotSelected: uE,
                slotUnavailable: OE
              } = Ym(EE), pE = document.documentElement.style;
              return pE.setProperty("--InventoryPanelColour", mE), pE.setProperty("--InventorySlotColour", XE), pE.setProperty("--InventorySlotSelectedColour", uE), pE.setProperty("--InventorySlotUnavailableColour", OE), () => {
                pE.removeProperty("--InventoryPanelColour"), pE.removeProperty("--InventorySlotColour"), pE.removeProperty("--InventorySlotSelectedColour"), pE.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [EE])
          }(), tm(), (0, ec.k)(), (0, OE.useLayoutEffect)((() => cE.atShow((() => {
            var EE;
            null === (EE = LE.current) || void 0 === EE || EE.classList.remove("PreMounted")
          }))), [cE]),
          function(EE, mE) {
            const XE = (0, OE.useContext)(NP.c);
            (0, OE.useEffect)((() => {
              const uE = WP;
              if (null === uE || null === XE || mE.shown) return;
              let OE = !1,
                pE = null;
              const lE = () => {
                  var mE, XE, OE;
                  null === (mE = pE) || void 0 === mE || mE(), pE = null, null === (XE = EE.current) || void 0 === XE || XE.classList.remove(GP[uE]), null === (OE = EE.current) || void 0 === OE || OE.removeAttribute("inert")
                },
                UE = XE.whenAllMounted((() => {
                  const mE = EE.current;
                  null === mE || oE.e.get("isAppSkipped") ? xP(null === mE ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (OE = !0, mE.setAttribute("inert", ""), mE.classList.add(GP[uE]), xP(`drawing ${uE}`), pE = (0, FP.f)((() => {
                    pE = null, lE(), xP("drawn")
                  })))
                })),
                DE = mE.atShow((() => {
                  null !== pE ? (lE(), xP("cut short as the UI showed")) : OE || xP("not drawn before the UI showed")
                }));
              return () => {
                UE(), DE(), lE()
              }
            }), [EE, mE, XE])
          }(LE, cE), (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsxs)("div", {
              ref: LE,
              className: lE()("InGameUi", {
                PreMounted: !cE.shown,
                Hidden: EE,
                HiddenByCamera: mE,
                HiddenByPostMatch: XE,
                ChatFoldedByPostMatch: uE,
                HiddenByWorldPanel: null !== pE,
                WorldPanelTouchControl: "touchControls" === pE,
                [nP.c]: qE
              }),
              ...IE,
              children: [(0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(KP, {}), (0, CE.jsx)(Wp, {}), (0, CE.jsx)(ml, {})]
              }), (0, CE.jsx)(eE.g, {
                children: (0, CE.jsx)(ul, {})
              }), (0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(Wc, {}), (0, CE.jsx)(Vc, {}), UE && (0, CE.jsx)(kc, {})]
              }), (0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(LO, {}), (0, CE.jsx)(Hl, {}), (0, CE.jsx)(Gl, {}), (0, CE.jsx)(Vl, {}), (0, CE.jsx)(Zl, {})]
              }), (0, CE.jsx)(eE.g, {
                children: (0, CE.jsx)(lp, {
                  children: (0, CE.jsx)(pp, {})
                })
              }), (0, CE.jsx)(eE.g, {
                children: (0, CE.jsx)(hp, {})
              }), (0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(wc.d, {}), (0, CE.jsx)(cP, {})]
              }), null, (0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(pL.h, {}), (0, CE.jsx)(lL.g, {})]
              }), (0, CE.jsx)(NP.j, {
                children: (0, CE.jsx)(eO.m, {})
              }), (0, CE.jsxs)(NP.j, {
                children: [qE && (0, CE.jsx)(bL, {
                  showChat: DE
                }), !qE && (0, CE.jsx)(mo, {
                  showChat: DE
                })]
              }), (0, CE.jsxs)(NP.j, {
                children: [(0, CE.jsx)(DL, {}), (0, CE.jsx)(Fc, {}), (0, CE.jsx)(QP, {}), (0, CE.jsx)(eO.k, {})]
              }), (0, CE.jsx)(TL, {
                position: "topRight"
              }), (0, CE.jsxs)("div", {
                className: lE()("RightElements", {
                  RightElementsTouchscreen: UE
                }),
                "data-camera-keeper-host": "",
                children: [(0, CE.jsxs)("div", {
                  className: Cl.x,
                  "data-holds-camera-keeper": "",
                  children: [(0, CE.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, CE.jsx)(NP.j, {
                      children: !qE && (0, CE.jsx)(sc.d, {})
                    }), (0, CE.jsx)(NP.j, {
                      children: (0, CE.jsx)(KE, {})
                    }), (0, CE.jsxs)("div", {
                      className: Cl.z,
                      "data-holds-camera-keeper": "",
                      children: [(0, CE.jsx)(NP.j, {
                        children: (0, CE.jsx)(DU.d, {})
                      }), uX.featureFlags.useSocialFeatures && (0, CE.jsx)(eE.g, {
                        children: (0, CE.jsx)(qU.b, {
                          placement: "inGame"
                        })
                      })]
                    }), uX.featureFlags.useSocialFeatures && (0, CE.jsx)(eE.g, {
                      children: (0, CE.jsx)(JU, {})
                    }), uX.featureFlags.useSocialFeatures && (0, CE.jsx)(eE.g, {
                      children: (0, CE.jsx)(iU, {})
                    }), ME && (0, CE.jsx)(eE.g, {
                      children: (0, CE.jsx)(ol, {})
                    }), (0, CE.jsx)(NP.j, {
                      children: (0, CE.jsx)(AP.c, {})
                    })]
                  }), uX.featureFlags.useSocialFeatures && !qE && (0, CE.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, CE.jsx)(NP.j, {
                      children: (0, CE.jsx)(Kc.d, {})
                    })
                  })]
                }), (0, CE.jsxs)(NP.j, {
                  children: [(0, CE.jsx)(eO.e, {
                    placement: "topRight"
                  }), (0, CE.jsx)(Xo, {})]
                })]
              }), VP && (0, CE.jsx)(OE.Suspense, {
                fallback: null,
                children: (0, CE.jsx)(VP, {})
              }), (0, CE.jsx)("div", {
                className: "LeftCentre",
                children: (0, CE.jsx)(NP.j, {
                  children: (0, CE.jsx)(yP, {})
                })
              }), (0, CE.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": UE ? "" : void 0,
                children: [(0, CE.jsxs)(eE.g, {
                  children: [(0, CE.jsx)(PE.e, {}), (0, CE.jsx)(sE, {})]
                }), (0, CE.jsx)(NP.j, {
                  children: (0, CE.jsx)(ZP, {})
                }), (0, CE.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": UE ? "" : void 0,
                  children: [(0, CE.jsx)("div", {
                    className: lE()("BottomLeftElements", {
                      Touch: UE
                    }),
                    children: (0, CE.jsxs)(NP.j, {
                      children: [(0, CE.jsx)(KU, {}), !UE && !qE && (0, CE.jsx)(eL.b, {}), (0, CE.jsx)(TL, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, CE.jsx)(NP.j, {
                    children: (0, CE.jsx)(Eo, {
                      isTouchScreen: UE
                    })
                  }), (0, CE.jsx)(NP.j, {
                    children: (0, CE.jsx)(al, {
                      isTouchScreen: UE
                    })
                  })]
                })]
              }), (0, CE.jsx)("div", {
                className: "MiddleLeft"
              }), UE && (0, CE.jsx)(NP.j, {
                children: (0, CE.jsx)(wu, {})
              }), (0, CE.jsx)("div", {
                className: "CameraFadeHost",
                ref: IX.q
              })]
            }), (0, CE.jsx)(eE.g, {
              children: (0, CE.jsx)(HL.c, {})
            }), (0, CE.jsx)(eE.g, {
              children: (0, CE.jsx)(uL, {})
            }), (0, CE.jsx)(NP.j, {
              first: !0,
              children: (0, CE.jsx)(Mc, {})
            }), (0, CE.jsx)(NP.j, {
              first: !0,
              children: (0, CE.jsx)(hL.k, {})
            }), (0, CE.jsx)(eE.g, {
              children: (0, CE.jsx)(rP, {})
            })]
          })
      }));

    function rP() {
      return (0, OE.useEffect)((() => {
        const EE = setTimeout((() => {
          (0, cE.j)()
        }), 0);
        return () => {
          clearTimeout(EE), cE.n.qP(!1)
        }
      }), []), null
    }
    const ZP = (0, OE.memo)((function() {
        const EE = (0, DE.f)("aimingOverlay", "none");
        (0, jE.b)();
        const mE = (0, JE.o)("middleTextUpper"),
          XE = (0, JE.o)("middleTextLower"),
          uE = "sniper" === EE;
        return (0, CE.jsxs)("div", {
          className: "MiddleTextBottom",
          style: uE ? {
            visibility: "hidden"
          } : {},
          children: [(0, CE.jsx)(tP, {
            text: mE,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: dP,
            shown: !uE
          }), (0, CE.jsx)(tP, {
            text: XE,
            className: "MiddleText",
            maxHeightFraction: aP,
            shown: !uE
          })]
        })
      })),
      dP = .3,
      aP = .2;

    function tP(EE) {
      let {
        text: mE,
        className: XE,
        maxHeightFraction: uE,
        shown: pE
      } = EE;
      const lE = (0, OE.useRef)(null),
        UE = (0, OE.useRef)(null);
      return function(EE, mE, XE, uE) {
        (0, OE.useLayoutEffect)((() => {
          const uE = EE.current,
            OE = mE.current;
          if (!uE || !OE) return;
          let pE = -1,
            lE = -1;
          const UE = EE => (OE.style.setProperty("zoom", String(EE)), uE.getBoundingClientRect().height),
            DE = () => {
              const EE = document.documentElement.clientHeight * XE;
              let mE = 1;
              if (UE(1) > EE) {
                let XE = .5,
                  uE = 1;
                for (let mE = 0; mE < 6; mE++) {
                  const mE = (XE + uE) / 2;
                  UE(mE) <= EE ? XE = mE : uE = mE
                }
                mE = XE
              }
              lE = UE(mE), pE = uE.getBoundingClientRect().width
            };
          DE();
          let qE = 0;
          const CE = () => {
              cancelAnimationFrame(qE), qE = requestAnimationFrame(DE)
            },
            IE = new ResizeObserver((() => {
              const {
                width: EE,
                height: mE
              } = uE.getBoundingClientRect();
              EE === pE && mE === lE || CE()
            }));
          return IE.observe(uE), window.addEventListener("resize", CE), () => {
            IE.disconnect(), window.removeEventListener("resize", CE), cancelAnimationFrame(qE), OE.style.removeProperty("zoom")
          }
        }), [EE, mE, XE, uE])
      }(lE, UE, uE, mE.content), (0, pO.c)(pE && mE.hasText, UE, mE.content), (0, CE.jsx)("div", {
        ref: lE,
        className: "MiddleTextFit",
        children: (0, CE.jsx)(UL, {
          ref: UE,
          text: mE,
          className: XE
        })
      })
    }
    const Eo = (0, OE.memo)((function(EE) {
        let {
          isTouchScreen: mE
        } = EE;
        const XE = (0, DE.f)("aimingOverlay", "none");
        (0, jE.b)();
        const uE = (0, JE.l)("useInventory"),
          OE = mE ? 1 : Gm.d.scale();
        return (0, CE.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === XE ? "hidden" : void 0,
            zoom: 1 === OE ? void 0 : OE
          },
          children: [(0, CE.jsx)(IE, {}), (0, CE.jsx)(eO.e, {}), (0, CE.jsx)(SP, {}), (0, CE.jsx)(AO, {}), (0, CE.jsx)(eE.g, {
            children: (0, CE.jsx)(Bc, {})
          }), (0, CE.jsxs)("div", {
            className: "HotBarRow",
            children: [uE ? (0, CE.jsx)(gm, {}) : (0, CE.jsx)(xm, {}), (0, CE.jsx)(Vm, {}), (0, CE.jsx)(TL, {
              position: "hotbar"
            })]
          })]
        })
      })),
      mo = (0, OE.memo)((function(EE) {
        let {
          showChat: mE
        } = EE;
        const {
          clientEscMenuOptions: XE,
          sessionReplayRecording: uE,
          isTouchScreen: pE
        } = (0, oE.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, jE.b)();
        const UE = (0, JE.l)("hideCoordinates"),
          DE = (0, OE.useRef)(null);
        return (0, OE.useLayoutEffect)((() => (0, Cl.P)(DE.current, document.documentElement, Cl.j)), []), UU(DE), (0, CE.jsxs)(CE.Fragment, {
          children: [(0, CE.jsxs)("div", {
            className: lE()(Cl.s, {
              Touchscreen: pE
            }),
            ref: DE,
            children: [(0, CE.jsx)(LL, {
              logoFace: !0
            }), (0, CE.jsx)(jc, {
              show: XE.showFPS,
              asText: uE
            }), !UE && XE.showCoordinates && (0, CE.jsx)(Sc, {}), !UE && XE.showChunkCoordinates && (0, CE.jsx)(ic, {}), (0, CE.jsx)(oL, {})]
          }), (0, CE.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, CE.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: mE && (0, CE.jsx)(BX, {})
            })
          })]
        })
      })),
      Xo = (0, OE.memo)((function() {
        var EE, mE;
        (0, jE.b)();
        const XE = (0, JE.o)("RightInfoText"),
          uE = null !== (EE = null === (mE = (0, JE.l)("survivalOnboarding")) || void 0 === mE ? void 0 : mE.goals) && void 0 !== EE ? EE : null,
          [pE, UE] = (0, OE.useState)(null);
        (0, cm.u)(pE, ".RightElements");
        const DE = (0, OE.useRef)(null),
          IE = (0, Pp.g)(DE, "y", String(XE.hasText)),
          {
            isTouchScreen: cE
          } = (0, oE.m)(["isTouchScreen"]);
        return XE.hasText || uE ? (0, CE.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, CE.jsxs)("div", {
            ref: UE,
            className: "RightInfoStack",
            children: [uE && (0, CE.jsx)(BE, {
              goals: uE
            }), (0, CE.jsx)(UL, {
              ref: DE,
              text: XE,
              className: lE()("RightInfoDiv", {
                Scrollable: cE && (IE.before || IE.after)
              }),
              children: (0, CE.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, CE.jsx)(qE.c, {
                  text: XE.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  42308: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => hE
    });
    var uE = XE(86),
      OE = XE(105),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(25),
      DE = XE(6181),
      qE = XE(33),
      CE = XE(1530),
      IE = XE(41708),
      cE = XE(12689),
      LE = XE(1441),
      ME = XE(4559),
      eE = XE(12639),
      AE = XE(12670),
      PE = XE(42256),
      oE = XE(41795),
      JE = XE(12680),
      TE = XE(4950),
      yE = XE(1726),
      bE = XE(831);
    XE(12706);
    var HE = XE(1412);

    function hE() {
      const {
        t: EE
      } = (0, CE.F)(), {
        userContext: mE
      } = (0, LE.d)(), XE = (0, uE.useMemo)((() => (0, eE.j)((0, ME.v)(mE))), [mE, mE.getOwnedCosmeticPacks(), mE.dailyDrop]), pE = (0, uE.useRef)(XE);
      pE.current = XE;
      const [lE, hE] = (0, uE.useState)(null), [zE, QE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        (0, TE.k)();
        const EE = function() {
          return EE = (0, yE.g)("joinWarm"), mE = bE.b.join_wait_prewarm_v1, "on" === EE ? null : "off" === EE ? "joinWarm=off" : "join_waits" === mE ? null : "control arm";
          var EE, mE
        }();
        if (null !== EE) return void(0, cE.u)(EE);
        const mE = "nearZero" === (0, AE.f)();
        let XE, uE = !1,
          OE = !1,
          lE = () => {},
          CE = null,
          LE = !1,
          ME = "pending",
          HE = null;
        const jE = () => !uE && (0, IE.e)() && !UE.e.get("isAppSkipped"),
          zE = () => {
            const EE = (0, eE.d)(pE.current),
              mE = EE.join(" ");
            if (null === HE || HE.urls !== mE) {
              const XE = {
                urls: mE,
                decoded: "pending"
              };
              HE = XE, (0, JE.j)(EE, JE.e, {
                lowPriority: !0
              }).then((EE => {
                XE.decoded = EE, sE()
              }))
            }
            return "decoded" === HE.decoded
          },
          SE = () => {
            let EE = !1;
            if (mE) {
              const mE = (0, eE.i)(pE.current),
                uE = mE >= 0 && !(0, TE.m)("emote wheel highlight");
              if (!(0, TE.m)("emote wheel closed") || uE && !LE) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (uE) {
                var XE;
                if (zE()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: mE
                };
                EE = "pending" === (null === (XE = HE) || void 0 === XE ? void 0 : XE.decoded)
              }
            }
            const uE = (0, PE.p)("all");
            if (void 0 !== uE) {
              if ("decoded" === ME) return {
                kind: "line",
                look: (0, TE.e)(PE.l[uE][0]),
                line: uE
              };
              EE = EE || "pending" === ME
            }
            return EE ? "wait" : null
          },
          iE = (EE, mE) => {
            const XE = performance.now(),
              pE = (0, TE.n)(EE.look),
              UE = lE => {
                CE = null, uE || ("line" === EE.kind ? QE(null) : hE({
                  SI: !1,
                  highlightSlotIdx: null
                })), lE && pE(), (0, cE.q)(EE.look, lE ? "drawn" : "cut short as the join's waits closed", performance.now() - XE), mE(), OE = !1
              };
            CE = () => {
              lE(), UE(!1)
            }, "line" === EE.kind ? QE(EE.line) : (LE = !0, hE({
              SI: !0,
              highlightSlotIdx: EE.highlightSlotIdx
            })), lE = (0, JE.f)((() => {
              if ("emote wheel highlight" !== EE.look) return UE(!0), void sE();
              const mE = setTimeout((() => {
                UE(!0), sE()
              }), AE.b);
              lE = () => {
                clearTimeout(mE)
              }
            }))
          };

        function sE() {
          if (OE || !jE()) return;
          const EE = SE();
          if ("wait" !== EE) {
            if (null === EE) return LE = !1, void hE(null);
            OE = !0, lE = (0, JE.t)(JE.m, (EE => {
              const mE = jE() ? SE() : null;
              if ("wait" === mE || null === mE) return EE(), OE = !1, void sE();
              iE(mE, EE)
            }))
          }
        }
        const RE = () => {
            null !== CE ? CE() : (lE(), OE = !1)
          },
          BE = () => {
            RE(), LE = !1, hE(null)
          };
        (0, JE.j)(Object.values(oE.e), PE.d, {
          lowPriority: !0
        }).then((EE => {
          ME = EE, sE()
        })), zE();
        const fE = (0, IE.f)((() => {
            clearTimeout(XE), (0, IE.e)() ? sE() : XE = setTimeout((() => {
              (0, IE.e)() || BE()
            }), 0)
          })),
          KE = DE.c.onShownPackChange(TE.k),
          gE = qE.n.subscribe("appManagerUpdated|isAppSkipped", (EE => {
            EE ? BE() : sE()
          }));
        return sE(), () => {
          uE = !0, clearTimeout(XE), fE(), KE(), qE.n.unsubscribe(gE), RE()
        }
      }), []), (0, HE.jsxs)(HE.Fragment, {
        children: [null !== lE && (0, OE.createPortal)((0, HE.jsx)(jE, {
          slots: XE,
          look: lE,
          centreLabel: (0, eE.e)(XE, lE.highlightSlotIdx, EE)
        }), document.body), null !== zE && (0, HE.jsx)(PE.g, {
          index: zE
        })]
      })
    }

    function jE(EE) {
      let {
        slots: mE,
        look: XE,
        centreLabel: OE
      } = EE;
      const pE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = pE.current) || void 0 === EE || EE.toggleAttribute("inert", !0)
      }), []), (0, HE.jsx)("div", {
        ref: pE,
        className: lE()((0, eE.g)({
          closed: !0,
          closedDrawing: XE.SI,
          closedHighlight: null !== XE.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, HE.jsx)(eE.b, {
          slots: mE,
          highlightedSlotIdx: XE.highlightSlotIdx,
          centreLabel: OE
        })
      })
    }
  },
  42297: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => zE
    });
    var uE = XE(86),
      OE = XE(42306),
      pE = XE(2599),
      lE = XE(2819),
      UE = XE(735),
      DE = XE(33),
      qE = XE(1392),
      CE = XE.n(qE),
      IE = XE(41764),
      cE = XE(4920),
      LE = XE(5513),
      ME = XE(4937),
      eE = XE(4924),
      AE = XE(6613),
      PE = XE(41772),
      oE = XE(25),
      JE = XE(2686),
      TE = XE(4206),
      yE = XE(441),
      bE = XE(7970),
      HE = XE(2682),
      hE = XE(129),
      jE = XE(1412);
    const zE = (0, uE.memo)((function() {
      const EE = (0, OE.c)(),
        mE = (0, HE.k)("players"),
        XE = (0, HE.k)("lobbyLeaderboardRows"),
        lE = (0, HE.k)("hiddenPlayerNames"),
        DE = (0, uE.useRef)(null),
        [qE, IE] = (0, uE.useReducer)((EE => EE + 1), 0);
      if ((0, uE.useEffect)((() => (0, JE.e)((() => {
          IE()
        }))), []), !EE) return null;
      const cE = [...mE.ids],
        ME = {},
        eE = {};
      for (const uE of cE) {
        var AE, PE;
        ME[uE] = null === (AE = XE[uE]) || void 0 === AE ? void 0 : AE.colour;
        const EE = null === (PE = XE[uE]) || void 0 === PE ? void 0 : PE.values;
        EE && (eE[uE] = {
          ...EE
        })
      }
      const oE = Object.keys(EE);
      oE.sort(((mE, XE) => EE[mE].sortPriority - EE[XE].sortPriority)), cE.sort(((mE, XE) => {
        if (!eE[mE] || !eE[XE]) return 0;
        for (const uE of oE) {
          const OE = eE[mE][uE],
            pE = eE[XE][uE];
          let lE = 0;
          if ("string" == typeof OE && "string" == typeof pE ? lE = OE.localeCompare(pE) : "number" == typeof OE && "number" == typeof pE ? lE = OE - pE : "number" == typeof OE && "string" == typeof pE ? lE = 1 : "string" == typeof OE && "number" == typeof pE && (lE = -1), lE) return lE * ("ascending" === EE[uE].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const uE of cE) {
        var hE, zE, SE;
        const {
          name: EE,
          ranks: OE,
          cosmetics: pE
        } = mE.byId[uE], lE = [], DE = null !== (hE = null === (zE = XE[uE]) || void 0 === zE || null === (SE = zE.tags) || void 0 === SE ? void 0 : SE.flatMap((EE => 0 === EE.length ? EE : [...EE, String.fromCharCode(8198)]))) && void 0 !== hE ? hE : [];
        lE.push(...DE), lE.push(...(0, yE.q)(OE, EE, (null === pE || void 0 === pE ? void 0 : pE.nameColour) === UE.e || null === pE || void 0 === pE ? void 0 : pE.nameColour)), eE[uE] ??= {}, eE[uE].name = lE
      }

      function iE(EE, XE) {
        if (eE[EE] && void 0 !== eE[EE][XE]) {
          if ("name" === XE) {
            const {
              name: uE,
              cosmetics: OE
            } = mE.byId[EE];
            return (0, jE.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [OE && (0, jE.jsx)(TE.e, {
                cosmetics: OE
              }), " ", (0, jE.jsx)(pE.c, {
                text: eE[EE][XE],
                friendBadgeFor: (0, JE.i)(uE, lE) ? uE : void 0
              })]
            })
          }
          return (0, jE.jsx)(pE.c, {
            text: eE[EE][XE]
          })
        }
        return ""
      }
      const sE = Object.keys(EE).filter((mE => !0 !== EE[mE].hidden)).map((mE => {
        var XE;
        return {
          key: mE,
          header: (0, jE.jsx)("div", {
            className: CE()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === mE
            }),
            children: (0, jE.jsx)(pE.c, {
              text: null !== (XE = EE[mE].displayName) && void 0 !== XE ? XE : ""
            })
          })
        }
      }));
      return (0, jE.jsx)("div", {
        ref: DE,
        className: "LobbyLeaderboard",
        children: (0, jE.jsx)(bE.e, {
          columns: sE,
          rows: cE,
          getRowKey: EE => EE,
          renderRow: XE => {
            const uE = XE !== mE.localId;
            return (0, jE.jsx)(QE, {
              playerId: XE,
              playerName: mE.byId[XE].name,
              isOtherPlayer: uE,
              opensProfileCard: (0, LE.k)(uE, mE.byId[XE].name, lE),
              lobbyLeaderboardInfo: EE,
              getPlayerValue: iE,
              playerColors: ME
            })
          }
        })
      })
    }));

    function QE(EE) {
      let {
        playerId: mE,
        playerName: XE,
        isOtherPlayer: OE,
        opensProfileCard: pE,
        lobbyLeaderboardInfo: UE,
        getPlayerValue: qE,
        playerColors: JE
      } = EE;
      const TE = (0, uE.useRef)(null),
        yE = JE[mE],
        bE = (0, uE.useMemo)((() => (0, lE.b)(yE, (EE => CSS.supports("color", EE)))), [yE]),
        HE = Object.keys(UE).filter((EE => !0 !== UE[EE].hidden));
      var zE, QE, SE;
      zE = TE, QE = bE.backgroundImage, SE = HE.join("\n"), (0, uE.useLayoutEffect)((() => {
        const EE = zE.current;
        if (!QE || !EE) return;
        const mE = [...EE.querySelectorAll(".LobbyLeaderboardValueBg")],
          XE = mE.map((EE => EE.parentElement)),
          uE = () => {
            const uE = EE.offsetWidth,
              OE = XE.map((EE => EE.offsetLeft + EE.clientLeft));
            mE.forEach(((EE, mE) => {
              EE.style.backgroundSize = `${uE}px 100%`, EE.style.backgroundPosition = OE[0] - OE[mE] + "px 0"
            }))
          };
        uE();
        const OE = new ResizeObserver(uE);
        for (const pE of XE) OE.observe(pE);
        return () => {
          OE.disconnect();
          for (const EE of mE) EE.style.backgroundSize = "", EE.style.backgroundPosition = ""
        }
      }), [zE, QE, SE]), (0, uE.useEffect)((() => () => {
        cE.d.closeIfOwner(TE)
      }), []);
      const iE = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            DE.n.DI("OpenReportMenu", {
              playerEId: mE,
              playerName: XE,
              iD: null,
              serverChatMsgId: null
            })
          }
        },
        sE = () => ({
          ...(0, LE.i)(mE, XE),
          showLocation: !1,
          status: null,
          extraActions: [iE],
          moderationActions: null === XE ? [] : (0, PE.b)(XE),
          friendRequestSource: "leaderboard"
        });
      return (0, jE.jsxs)("tr", {
        ref: TE,
        className: CE()({
          LobbyLeaderboardOwnRow: !OE
        }),
        "data-pad-focusable": pE || void 0,
        [cE.h]: pE || void 0,
        onClick: pE ? () => {
          var EE;
          cE.d.toggle(TE, {
            ...sE(),
            anchor: null !== (EE = TE.current.querySelector(".PlayerPfpAndName")) && void 0 !== EE ? EE : TE.current
          })
        } : void 0,
        onContextMenu: pE ? EE => {
          (0, ME.d)(TE, EE, sE(), oE.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: pE ? EE => {
          (0, eE.b)(EE, (() => (0, LE.i)(mE, XE).playerSocialPreview))
        } : void 0,
        children: [HE.map((EE => (0, jE.jsxs)("td", {
          className: CE()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === EE,
            LobbyLeaderboardValueHighlighted: !OE
          }),
          children: [(0, jE.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: qE(mE, EE)
          }), (0, jE.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: bE
          })]
        }, EE))), OE && !pE && (0, jE.jsx)(IE.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: TE,
          options: [{
            icon: iE.icon,
            text: iE.text,
            onPointerDown: iE.onClick
          }, ...null === XE || hE.featureFlags.useSocialFeatures ? [] : (0, AE.e)(null, XE)]
        })]
      })
    }
  },
  41951: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => TE,
      i: () => yE,
      m: () => HE,
      p: () => JE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(2682),
      UE = XE(1897),
      DE = XE(4206),
      qE = XE(2599),
      CE = XE(41944),
      IE = XE(41953),
      cE = XE(7880);
    const LE = 3,
      ME = PE((0, cE.d)("#35436e"));

    function eE(EE) {
      const mE = (0, cE.d)(EE);
      if (AE(mE)) return EE;
      for (let XE = 5; XE < 100; XE += 5) {
        const EE = (0, cE.d)((0, cE.g)(mE.map((EE => EE + (255 - EE) * XE / 100))));
        if (AE(EE)) return (0, cE.g)(EE)
      }
      return "#ffffff"
    }

    function AE(EE) {
      return mE = PE(EE), XE = ME, (Math.max(mE, XE) + .05) / (Math.min(mE, XE) + .05) >= LE;
      var mE, XE
    }

    function PE(EE) {
      const [mE, XE, uE] = EE.map((EE => {
        const mE = EE / 255;
        return mE <= .03928 ? mE / 12.92 : ((mE + .055) / 1.055) ** 2.4
      }));
      return .2126 * mE + .7152 * XE + .0722 * uE
    }
    var oE = XE(1412);

    function JE(EE) {
      var mE;
      let {
        AI: XE,
        group: uE
      } = EE;
      const OE = null === (mE = XE.teamLabels) || void 0 === mE ? void 0 : mE[uE.team];
      return (0, oE.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === uE.colour ? void 0 : eE(uE.colour)
        },
        children: [void 0 !== OE && (0, oE.jsx)(qE.c, {
          text: OE
        }), void 0 === OE && uE.team]
      })
    }

    function TE(EE) {
      let {
        row: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)();
      return mE.isMvp || mE.isSvp ? (0, oE.jsx)("span", {
        className: OE()("PostMatchTag", mE.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: XE(mE.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function yE(EE) {
      let {
        row: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)();
      return !0 !== mE.left ? null : (0, oE.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: XE("postMatch:left")
      })
    }
    const bE = 6;

    function HE(EE) {
      let {
        view: mE
      } = EE;
      const XE = mE.groups.flatMap((EE => {
        if (mE.AI.teams || EE.rows.length <= bE) return [{
          key: EE.team,
          group: EE
        }];
        const XE = Math.ceil(EE.rows.length / 2);
        return [{
          key: `${EE.team}-1`,
          group: {
            ...EE,
            rows: EE.rows.slice(0, XE)
          }
        }, {
          key: `${EE.team}-2`,
          group: {
            ...EE,
            rows: EE.rows.slice(XE)
          }
        }]
      }));
      return (0, oE.jsx)("div", {
        className: OE()("PostMatchScoreboard", {
          SingleTable: 1 === XE.length
        }),
        children: XE.map((EE => (0, oE.jsx)(hE, {
          view: mE,
          group: EE.group
        }, EE.key)))
      })
    }

    function hE(EE) {
      var mE;
      let {
        view: XE,
        group: uE
      } = EE;
      const {
        t: qE
      } = (0, pE.F)(), cE = (0, lE.k)("players"), {
        columns: LE
      } = XE.AI, ME = !XE.AI.teams;
      return (0, oE.jsxs)("table", {
        className: OE()("PostMatchTable", {
          Won: uE.won
        }),
        style: {
          "--teamColour": null !== (mE = uE.colour) && void 0 !== mE ? mE : void 0
        },
        children: [(0, oE.jsx)("thead", {
          children: (0, oE.jsxs)("tr", {
            children: [(0, oE.jsxs)("th", {
              className: "PostMatchTableName",
              children: [ME && qE("postMatch:player"), !ME && (0, oE.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, oE.jsx)(JE, {
                  AI: XE.AI,
                  group: uE
                }), uE.won && (0, oE.jsx)(UE.d, {
                  name: "trophy"
                })]
              })]
            }), LE.map((EE => (0, oE.jsx)("th", {
              children: (0, oE.jsx)(IE.b, {
                column: EE
              })
            }, EE.key)))]
          })
        }), (0, oE.jsx)("tbody", {
          children: uE.rows.map((EE => {
            const mE = (0, CE.p)(EE, cE.byId);
            return (0, oE.jsxs)("tr", {
              className: OE()({
                IsLocal: EE.isLocal,
                Won: EE.won,
                Left: !0 === EE.left
              }),
              children: [(0, oE.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, oE.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [ME && (0, oE.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, CE.m)(EE)
                  }), (0, oE.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: mE && (0, oE.jsx)(DE.e, {
                      cosmetics: mE
                    })
                  }), (0, oE.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: EE.name
                  }), (0, oE.jsx)(TE, {
                    row: EE
                  }), (0, oE.jsx)(yE, {
                    row: EE
                  })]
                })
              }), LE.map((mE => {
                var XE;
                return (0, oE.jsx)("td", {
                  children: null !== (XE = EE.stats[mE.key]) && void 0 !== XE ? XE : 0
                }, mE.key)
              }))]
            }, EE.index)
          }))
        })]
      })
    }
  },
  41953: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    var uE = XE(1897),
      OE = XE(2778),
      pE = XE(2599),
      lE = XE(1412);

    function UE(EE) {
      let {
        column: mE
      } = EE;
      const XE = mE.icon;
      return void 0 === XE ? null : "item" in XE ? (0, lE.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, lE.jsx)(OE.e, {
          itemName: XE.item,
          amount: 0
        })
      }) : (0, lE.jsx)(uE.d, {
        className: "PostMatchStatIcon",
        name: XE.icon
      })
    }

    function DE(EE) {
      let {
        column: mE
      } = EE;
      return (0, lE.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, lE.jsx)(UE, {
          column: mE
        }), (0, lE.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, lE.jsx)(pE.c, {
            text: mE.label
          })
        })]
      })
    }
  },
  41944: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      c: () => IE,
      g: () => UE,
      i: () => qE,
      m: () => CE,
      p: () => cE,
      s: () => AE,
      v: () => ME,
      x: () => lE
    });
    var uE = XE(460),
      OE = XE(7212);
    const pE = 4;

    function lE(EE) {
      return Math.min(EE.winners.length, pE)
    }

    function UE(EE, mE) {
      var XE;
      const OE = new Set(EE.winnerIndices),
        pE = new Set(EE.svpIndices),
        lE = EE.players.map(((XE, lE) => {
          var UE;
          return {
            ...XE,
            index: lE,
            isLocal: null !== mE && XE.id === mE,
            won: OE.has(lE),
            isMvp: EE.mvpIndex === lE,
            isSvp: pE.has(lE),
            colour: EE.teams && null !== XE.team && null !== (UE = (0, uE.$)(XE.team)) && void 0 !== UE ? UE : null
          }
        })),
        UE = null !== (XE = lE.find((EE => EE.isLocal))) && void 0 !== XE ? XE : null,
        qE = EE.teams ? function(EE) {
          const mE = new Map;
          for (const uE of EE) {
            var XE;
            const EE = null !== (XE = uE.team) && void 0 !== XE ? XE : "";
            let OE = mE.get(EE);
            void 0 === OE && (OE = {
              team: EE,
              colour: uE.colour,
              won: !1,
              rows: []
            }, mE.set(EE, OE)), OE.won ||= uE.won, OE.rows.push(uE)
          }
          return [...mE.values()]
        }(lE) : [{
          team: "",
          colour: null,
          won: !1,
          rows: lE
        }];
      return {
        AI: EE,
        result: DE(EE, UE),
        rows: lE,
        local: UE,
        groups: qE,
        winners: lE.filter((EE => EE.won && !0 !== EE.left)),
        winningGroup: EE.teams ? qE.find((EE => EE.won)) : void 0,
        advanced: LE(EE, lE)
      }
    }

    function DE(EE, mE) {
      switch (EE.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === mE ? "over" : mE.won ? "victory" : "defeat"
      }
    }

    function qE(EE) {
      return EE.players.some((EE => null !== EE.place))
    }

    function CE(EE) {
      var mE;
      return !0 === EE.left ? EE.index + 1 : null !== (mE = EE.place) && void 0 !== mE ? mE : EE.index + 1
    }

    function IE(EE, mE) {
      var XE, uE;
      const pE = null === (XE = mE[EE.id]) || void 0 === XE ? void 0 : XE.cosmetics;
      return pE ? Object.entries((0, OE.k)(pE)) : null !== (uE = EE.cosmetics) && void 0 !== uE ? uE : []
    }

    function cE(EE, mE) {
      var XE;
      const uE = null === (XE = mE[EE.id]) || void 0 === XE ? void 0 : XE.cosmetics;
      return uE || (void 0 !== EE.cosmetics ? Object.fromEntries(EE.cosmetics) : void 0)
    }

    function LE(EE, mE) {
      return EE.advanced.map((EE => ({
        ...EE,
        columns: EE.columns.filter((EE => mE.some((mE => {
          var XE;
          return 0 !== (null !== (XE = mE.stats[EE.key]) && void 0 !== XE ? XE : 0)
        }))))
      }))).filter((EE => EE.columns.length > 0))
    }

    function ME(EE) {
      var mE;
      const XE = null === (mE = EE.winningGroup) || void 0 === mE ? void 0 : mE.rows;
      return EE.groups.every((EE => 1 === EE.rows.length)) && 1 === (null === XE || void 0 === XE ? void 0 : XE.length) && !0 !== XE[0].left ? XE[0] : void 0
    }
    const eE = 3e3;

    function AE(EE) {
      return "coop" !== EE.outcome
    }
  },
  42227: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => yE,
      e: () => TE
    });
    var uE = XE(3969),
      OE = XE(1979),
      pE = XE(86),
      lE = XE(42235),
      UE = XE(3933),
      DE = XE(1649),
      qE = XE(2630),
      CE = XE(2599),
      IE = XE(1991),
      cE = XE(1530),
      LE = XE(42244),
      ME = XE(1392),
      eE = XE.n(ME),
      AE = XE(1806),
      PE = XE(1897),
      oE = XE(1623),
      JE = XE(1412);
    const TE = "SleepingOverlay";

    function yE() {
      const {
        t: EE
      } = (0, cE.F)(), [mE, XE] = (0, pE.useState)(!1), [ME, yE] = (0, pE.useState)(null), [HE, hE] = (0, pE.useState)(1), [jE, zE] = (0, pE.useState)(!1), [QE, SE] = (0, pE.useState)(!1), iE = (0, pE.useRef)(0), sE = (0, pE.useRef)(!1), RE = (0, pE.useRef)(!1), BE = (0, pE.useRef)(), fE = (0, pE.useRef)(null);

      function KE() {
        const EE = null !== ME && void 0 !== ME ? ME : "Rested Speed";
        qE.gameBridge.send("wakeUp", QE ? EE : null), fE.current = null, XE(!1), yE(null), hE(1), zE(!1), SE(!1)
      }

      function gE() {
        return !jE && (KE(), !0)
      }
      return (0, OE.c)("PlayerPhysicsTypeUpdate", (EE => {
        EE !== fE.current && (fE.current = EE, EE === lE.q.SLEEPING ? (RE.current || (iE.current = qE.gameBridge.lookup("cameraZoom", null), RE.current = !0), sE.current = !0, qE.gameBridge.send("setCameraZoom", 3), XE(!0), hE(function() {
          for (const EE of qE.gameBridge.lookup("blocksStandingOn", null)) {
            if (LE.b.leafBeds.includes(EE)) return console.log(`Found leaf bed: ${EE}`), 1;
            if (LE.b.woolBeds.includes(EE)) return console.log(`Found woold bed: ${EE}`), 2;
            if (LE.b.strongBeds.includes(EE)) return console.log(`Found strong bed ${EE}`), 3
          }
          return 1
        }())) : (RE.current = !1, XE(!1), yE(null), hE(1)))
      })), (0, pE.useEffect)((() => () => {
        (0, DE.p)(TE)
      }), []), (0, pE.useEffect)((() => {
        mE ? (0, DE.t)(TE) : ((0, DE.p)(TE), sE.current && (qE.gameBridge.send("setCameraZoom", iE.current), sE.current = !1))
      }), [mE]), (0, oE.q)("overlay", BE, gE, mE), (0, JE.jsx)(uE.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: mE,
        timeout: 300,
        nodeRef: BE,
        unmountOnExit: !0,
        children: (0, JE.jsx)("div", {
          ref: BE,
          onClick: EE => {
            gE() && EE.stopPropagation()
          },
          children: (0, JE.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, JE.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: UE.k.map((mE => (0, JE.jsxs)(bE, {
                restedEffect: mE,
                YC: ME,
                setChosenRestedEffect: yE,
                children: [(0, JE.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, JE.jsx)(CE.c, {
                    text: [{
                      icon: mE
                    }]
                  }), UE.i[mE].shortName]
                }), (0, JE.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: EE(UE.i[mE].description, {
                    time: UE.i[mE].effectLevelDurations[HE] / 6e4
                  })
                })]
              }, mE)))
            }), (0, JE.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, JE.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, JE.jsxs)(IE.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: EE => {
                  QE ? KE() : (zE(!0), (0, AE.hb)((() => {
                    zE(!1), SE(!0)
                  }), !0)), EE.stopPropagation()
                },
                loading: jE,
                children: [!QE && (0, JE.jsxs)(JE.Fragment, {
                  children: [(0, JE.jsx)(PE.d, {
                    name: "film"
                  }), " ", EE("classicGame:watchAdToGetRestedPerk")]
                }), QE && EE("classicGame:wakeUp")]
              }), (0, JE.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, JE.jsx)("div", {
                  className: eE()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HE
                  }),
                  children: (0, JE.jsx)(CE.c, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const bE = (0, pE.memo)((function(EE) {
      let {
        children: mE,
        restedEffect: XE,
        YC: uE,
        setChosenRestedEffect: OE
      } = EE;
      return XE === uE ? (0, JE.jsx)(IE.o, {
        onClick: EE => {
          EE.stopPropagation()
        },
        children: mE
      }) : (0, JE.jsx)(IE.j, {
        onClick: EE => {
          OE(XE), EE.stopPropagation()
        },
        children: mE
      })
    }))
  },
  7970: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1412);

    function UE(EE) {
      let {
        columns: mE,
        rows: XE,
        getRowKey: OE,
        renderRow: UE,
        className: DE
      } = EE;
      return (0, lE.jsxs)("table", {
        className: pE()("Table", DE),
        children: [(0, lE.jsx)("thead", {
          children: (0, lE.jsx)("tr", {
            children: mE.map((EE => (0, lE.jsx)("th", {
              children: EE.header
            }, EE.key)))
          })
        }), (0, lE.jsx)("tbody", {
          children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
            children: UE(EE, mE)
          }, OE(EE))))
        })]
      })
    }
  },
  42e3: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(12553),
      OE = XE(2682),
      pE = XE(1979);

    function lE(EE) {
      (0, OE.e)("shotDamageToShow", EE);
      const mE = (0, uE.f)(EE);
      (0, pE.c)("yourAttackHit", mE), (0, pE.c)("localGunHitmarker", EE), (0, pE.c)("damagedByOtherPlayer", mE)
    }
  },
  41928: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      d: () => DE
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(1979);
    const lE = "crouchKeyHint";

    function UE(EE) {
      OE.n.DI(lE, EE)
    }

    function DE() {
      const [EE, mE] = (0, uE.useState)(!1), XE = (0, uE.useRef)(null);
      return (0, pE.c)("crouchKeyHint", (EE => {
        null !== XE.current && clearTimeout(XE.current), mE(EE > 0), XE.current = EE > 0 ? setTimeout((() => {
          mE(!1)
        }), EE) : null
      })), (0, uE.useEffect)((() => () => {
        null !== XE.current && clearTimeout(XE.current)
      }), []), EE
    }
  },
  41935: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(146),
      OE = XE(25),
      pE = XE(2682),
      lE = XE(1806),
      UE = XE(2050);

    function DE() {
      const EE = (0, UE.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: mE,
          review: XE
        } = (0, pE.k)("connectedGame");
      return () => {
        XE ? (0, UE.navigateToHomePage)() : (0, lE.jb)((() => {
          (0, OE.l)("inGameReplay"), EE((0, uE.c)(mE))
        }), "video_start")
      }
    }
  },
  41992: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function OE(EE, mE, XE) {
      const OE = Math.abs(EE - mE),
        pE = Date.now() - XE;
      for (const lE of uE)
        if (EE < lE.maxDist) return OE >= lE.hardUpdateDist || pE > lE.timeBetweenSoftChecks && OE >= lE.softUpdateDist;
      return !1
    }
  },
  42277: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      d: () => cE
    });
    var uE = XE(756),
      OE = XE(51),
      pE = XE(12875);
    const lE = "replayFileKeptForReload",
      UE = "replayFileKeptForReloadAt",
      DE = "replayFileKeptForReloadTab",
      qE = 3e5,
      CE = 5e3;
    async function IE(EE, mE) {
      const XE = Date.now(),
        pE = {
          at: XE,
          bytes: EE,
          source: mE
        },
        qE = await Promise.race([(async () => await OE.e.setItem(UE, XE) && OE.e.setItem(lE, pE))(), (0, uE.N)(CE).then((() => !1))]);
      qE || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const IE = {
        at: XE,
        II: qE
      };
      OE.j.setItem(DE, IE)
    }
    async function cE() {
      var EE;
      const mE = OE.j.getItem(DE);
      null !== mE && OE.j.removeItem(DE);
      const XE = Date.now(),
        uE = await OE.e.getItem(UE),
        CE = null !== mE && XE - mE.at <= qE,
        IE = null !== mE && uE === mE.at;
      let cE = null;
      if (null !== uE && (IE || ("number" !== typeof uE || XE - uE > qE)) && (cE = CE && IE && mE.II ? await OE.e.getItem(lE) : null, await Promise.all([OE.e.removeItem(UE), OE.e.removeItem(lE)])), !CE) return null;
      if ((null === (EE = cE) || void 0 === EE ? void 0 : EE.at) !== mE.at) throw new Error(pE.c.replayNotKept.text);
      return {
        bytes: cE.bytes,
        source: cE.source
      }
    }
  },
  42270: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      g: () => pE,
      j: () => OE
    });
    const uE = [9];

    function OE(EE) {
      return uE.includes(EE)
    }

    function pE(EE) {
      return null !== EE && EE >= 3 && EE < uE[0]
    }
  },
  42264: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE,
      i: () => OE
    });
    const uE = [.25, .5, 1, 2, 4, 8, 16];

    function OE(EE, mE) {
      const XE = uE;
      let OE = XE.indexOf(EE);
      return -1 === OE && (OE = XE.findIndex((mE => mE >= EE)), -1 === OE && (OE = XE.length - 1)), "up" === mE ? XE[Math.min(OE + 1, XE.length - 1)] : XE[Math.max(OE - 1, 0)]
    }

    function pE(EE) {
      return EE <= uE[0]
    }

    function lE(EE) {
      return EE >= uE[uE.length - 1]
    }
  },
  41747: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      d: () => pE,
      h: () => cE,
      l: () => UE,
      n: () => DE,
      r: () => LE,
      v: () => qE
    });
    var uE = XE(33),
      OE = XE(1817);
    const pE = "clientGameKillfeedChanged";
    let lE = null;

    function UE() {
      return (0, OE.e)() ? null : lE
    }

    function DE() {
      uE.n.DI(pE)
    }

    function qE(EE) {
      return lE = EE, DE(), () => {
        lE === EE && (lE = null, DE())
      }
    }
    const CE = "clientGameHeldItemLabelChanged";
    let IE = null;

    function cE() {
      return (0, OE.e)() ? null : IE
    }

    function LE(EE) {
      return IE = EE, uE.n.DI(CE), () => {
        IE === EE && (IE = null, uE.n.DI(CE))
      }
    }
  },
  38393: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      soundManager: () => SE,
      soundVolumes: () => jE
    });
    var uE = XE(13259),
      OE = XE(939),
      pE = XE(7917),
      lE = XE(13256),
      UE = XE(38398),
      DE = XE(38456),
      qE = XE(3359);

    function CE(EE) {
      return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
    }
    var IE = XE(475),
      cE = XE.n(IE),
      LE = XE(38453),
      ME = XE(33),
      eE = XE(25),
      AE = XE(38407),
      PE = XE(38410),
      oE = XE(38414),
      JE = XE(38422),
      TE = XE(38427),
      yE = XE(38439),
      bE = XE(38446),
      HE = XE(38448);
    const hE = new Set(["note"]),
      jE = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const zE = {
      stop: () => zE,
      fade: () => zE,
      rate: () => zE,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => zE,
      setPannerAttr: () => zE,
      setPosition: () => zE,
      setMuffle: () => zE
    };
    class QE {
      constructor(EE, mE) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
          src: [...(0, uE.k)(EE).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = this._howl.play(lE.b);
        EE && this._howl.loop(!0, mE);
        let XE = 1;
        (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
        const uE = {
          stop: () => {
            var EE;
            return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
          },
          fade: (EE, XE, OE) => {
            var pE;
            return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
          },
          rate: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.rate(EE, mE), uE
          },
          stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
          isAlive: () => {
            const EE = this._howl._soundById(mE);
            return !this._loadFailed && !!EE && !EE._ended
          },
          getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
          getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => XE,
          setRelativeVolume: EE => {
            if (EE > 1) throw new Error("Volume should be <= 1");
            XE = eE.e.get("soundOnFromAd") ? EE : 0;
            const OE = this.liveHowl();
            return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
          },
          setPannerAttr: EE => {
            let {
              coneInnerAngle: XE,
              coneOuterAngle: OE = 360,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            } = EE;
            return this._setPannerAttr({
              id: mE,
              coneInnerAngle: XE,
              coneOuterAngle: OE,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            }), uE
          },
          setPosition: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
          },
          setMuffle: EE => {
            const XE = this.liveHowl();
            return XE && (0, HE.c)(XE, mE, EE), uE
          }
        };
        return uE
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lE.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(EE) {
        this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
      }
      _setPannerAttr(EE) {
        let {
          id: mE,
          coneInnerAngle: XE = 360,
          coneOuterAngle: uE = 360,
          coneOuterGain: OE = 0,
          distanceModel: pE = "inverse",
          maxDistance: lE = 1e3,
          panningModel: UE = "HRTF",
          refDistance: DE = LE.f,
          rolloffFactor: qE = 1
        } = EE;
        const CE = this.liveHowl();
        if (null === CE) return;
        CE.pannerAttr({
          coneOuterAngle: uE
        }, mE);
        const IE = {
          coneInnerAngle: XE,
          coneOuterAngle: uE,
          coneOuterGain: OE,
          distanceModel: pE,
          maxDistance: lE,
          panningModel: UE,
          refDistance: DE,
          rolloffFactor: qE
        };
        CE.pannerAttr(IE, mE)
      }
    }
    const SE = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
          const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const XE of mE) XE.setGlobalVolume(EE)
        }))
      }
      play(EE, mE) {
        var XE;
        let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
          UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
          DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
          IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var ME;
        (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
        const eE = (0, uE.d)(EE),
          PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
        if (!pE) {
          const EE = PE.play(IE);
          return EE.setRelativeVolume(mE), EE
        }
        const oE = (0, qE.h)(),
          JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
          TE = oE.iW.Fy(oE.sG);
        if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
        let yE;
        if (!IE) {
          if (!this.spatialVoices.admit({
              group: hE.has(eE) ? null : (0, AE.j)(EE),
              loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
              startMs: performance.now(),
              getDurationMs: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
              },
              isAlive: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.isAlive()) && void 0 !== EE && EE
              },
              canStop: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.stopsAtOnce()) && void 0 !== EE && EE
              },
              stop: () => {
                var EE;
                null === (EE = yE) || void 0 === EE || EE.stop()
              }
            })) return zE
        }
        return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
          refDistance: DE
        }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
      }
      preload(EE) {
        const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
        if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
        for (const XE of mE) this.loadSound(this.stereoSounds, XE)
      }
      preloadAtIdle(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
        const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
        for (const OE of XE) this.idlePreloads.add(OE);
        const uE = this.idlePreloadGeneration;
        (0, oE.e)(XE, {
          ...mE,
          zu: () => uE !== this.idlePreloadGeneration,
          fetchFile: EE => {
            this.idlePreloads.delete(EE);
            try {
              return this.preload(EE), Promise.resolve()
            } catch (mE) {
              return Promise.reject(mE)
            }
          }
        })
      }
      loadSound(EE, mE) {
        const XE = EE[mE];
        if (XE) return XE;
        const OE = this.makeSound(EE, mE);
        for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
          var pE;
          EE[lE] || this.makeSound(EE, lE)
        }
        return OE
      }
      makeSound(EE, mE) {
        (0, TE.d)(mE);
        const XE = new QE(mE, eE.e.get("soundVolume"));
        return EE[mE] = XE, XE
      }
      freeSoundsAfterGame() {
        (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const EE of [this.stereoSounds, this.spatialSounds])
          for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
      }
    }
  },
  41171: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => bE,
      h: () => QE,
      l: () => SE,
      m: () => iE
    });
    var uE = XE(41179),
      OE = XE(10471),
      pE = XE(10548),
      lE = XE(41181),
      UE = XE(41183),
      DE = XE(41190),
      qE = XE(10872),
      CE = XE(11013),
      IE = XE(41198),
      cE = XE(11243),
      LE = XE(10325),
      ME = XE(11528),
      eE = XE(41200),
      AE = XE(41208),
      PE = XE(11557),
      oE = XE(41210),
      JE = XE(41214),
      TE = XE(460);
    const yE = {
        redTeam: pE.d,
        blueTeam: AE.e,
        greenTeam: JE.h,
        yellowTeam: PE.d,
        cyanTeam: DE.g,
        whiteTeam: LE.faPlus,
        pinkTeam: CE.h,
        grayTeam: IE.f,
        blackTeam: eE.c,
        orangeTeam: oE.e,
        lilacTeam: lE.e,
        purpleTeam: cE.i,
        magentaTeam: UE.f,
        brownTeam: uE.f,
        limeTeam: OE.faBolt,
        lightGrayTeam: qE.h,
        lightBlueTeam: ME.d
      },
      bE = Object.fromEntries(Object.values(yE).map((EE => [HE(EE), EE])));

    function HE(EE) {
      return `team-${EE.iconName}`
    }
    const hE = new Map;
    for (const [sE, RE] of Object.entries(yE)) {
      const EE = HE(RE),
        mE = TE.r[sE];
      mE && hE.set(mE.toLowerCase(), {
        icon: EE,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jE = !1;
    const zE = new Set;

    function QE(EE) {
      if (EE !== jE) {
        jE = EE;
        for (const EE of zE) EE()
      }
    }

    function SE(EE) {
      var mE;
      return "string" === typeof EE && jE && null !== (mE = hE.get(EE.toLowerCase())) && void 0 !== mE ? mE : null
    }

    function iE(EE) {
      return zE.add(EE), () => {
        zE.delete(EE)
      }
    }
  },
  42247: (EE, mE, XE) => {
    function uE(EE) {
      return EE.includes("Leaf Bed")
    }

    function OE(EE) {
      return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
    }

    function pE(EE) {
      return EE.includes(" Strongbed")
    }

    function lE(EE) {
      return uE(EE) || OE(EE) || pE(EE)
    }
    XE.d(mE, {
      d: () => lE,
      e: () => uE,
      g: () => pE,
      j: () => OE
    })
  },
  42244: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(42247),
      OE = XE(9704);
    let pE = null;

    function lE() {
      if (null !== pE) return pE;
      const EE = [],
        mE = [],
        XE = [],
        lE = [];
      for (const pE of Object.keys(OE.l))(0, uE.e)(pE) ? EE.push(pE) : (0, uE.j)(pE) && mE.push(pE), (0, uE.g)(pE) && XE.push(pE), (pE.includes(" Bed Head") || pE.includes(" Strongbed Head")) && lE.push(pE);
      return pE = {
        leafBeds: EE,
        woolBeds: mE,
        strongBeds: XE,
        beds: [...EE, ...mE, ...XE],
        bedHeads: lE
      }, pE
    }
    const UE = {
      get leafBeds() {
        return lE().leafBeds
      },
      get woolBeds() {
        return lE().woolBeds
      },
      get strongBeds() {
        return lE().strongBeds
      },
      get beds() {
        return lE().beds
      },
      get bedHeads() {
        return lE().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  13945: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21937: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23951: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23957: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23963: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23965: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23972: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);