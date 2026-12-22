export const id = 222;
export const ids = [222];
export const modules = {
  12680: (II, LI, eI) => {
    eI.d(LI, {
      d: () => BI,
      f: () => cI,
      g: () => JI,
      h: () => vI,
      l: () => HI,
      m: () => TI
    });
    eI(73);
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(757),
      KI = eI(3202),
      SI = eI(1438),
      fI = eI(4895),
      GI = eI(12686),
      uI = eI(1336);

    function yI(II) {
      return (0, GI.t)(II, aI.i, GI.g, GI.h, GI.k)
    }

    function TI(II) {
      const LI = [];
      for (let AI = 0; AI < aI.i; AI++) {
        var eI;
        LI.push(null !== (eI = II[AI]) && void 0 !== eI ? eI : null)
      }
      return LI
    }

    function HI(II) {
      return II.findIndex((II => null !== II))
    }

    function vI(II) {
      let {
        closed: LI,
        closedDrawing: eI,
        closedHighlight: AI,
        pad: aI = !1
      } = II;
      return XI()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: aI,
        EmoteWheelOverlayClosed: LI,
        EmoteWheelOverlayClosedDrawing: LI && eI,
        EmoteWheelOverlayClosedHighlight: LI && AI
      })
    }

    function cI(II) {
      return II.flatMap((II => {
        const LI = null !== II ? (0, fI.g)("emote", II) : null;
        return null !== LI ? [LI] : []
      }))
    }

    function JI(II, LI, eI) {
      const AI = null !== LI ? II[LI] : null;
      return null !== AI ? (0, KI.h)(AI).displayName : eI("emotes:pickEmote")
    }

    function BI(II) {
      let {
        slots: LI,
        highlightedSlotIdx: eI,
        centreLabel: AI,
        onSelect: TI
      } = II;
      const {
        t: HI
      } = (0, SI.C)();
      return (0, uI.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * GI.r + "rem",
          height: 2 * GI.r + "rem"
        },
        children: [(0, uI.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${GI.m} ${GI.m}`,
          children: [LI.map(((II, LI) => (0, uI.jsx)("path", {
            d: yI(LI),
            className: XI()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: LI === eI,
              EmoteWheelWedgeDisabled: null === II
            }),
            onClick: LI => {
              LI.stopPropagation(), null !== II && (null === TI || void 0 === TI || TI(II))
            },
            "aria-label": null !== II ? (0, KI.h)(II).displayName : HI("emotes:emptySlot")
          }, LI))), (0, uI.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: GI.g,
            cy: GI.g,
            r: GI.k
          }), (0, uI.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: GI.g,
            cy: GI.g,
            r: GI.h
          }), null !== eI && (0, uI.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: yI(eI)
          })]
        }), LI.map(((II, LI) => {
          const AI = (0, GI.z)(LI, aI.i),
            KI = GI.d * Math.cos(AI),
            SI = GI.d * Math.sin(AI);
          return (0, uI.jsx)("div", {
            className: XI()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: LI === eI,
              EmoteWheelSlotIconDisabled: null === II
            }),
            style: {
              left: `calc(50% + ${KI}rem)`,
              top: `calc(50% + ${SI}rem)`,
              backgroundImage: null !== II ? `url(${(0,fI.g)("emote",II)})` : void 0
            },
            "aria-hidden": !0
          }, LI)
        })), (0, uI.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: AI
        })]
      })
    }
  },
  12677: (II, LI, eI) => {
    eI.d(LI, {
      c: () => lI,
      g: () => sI,
      j: () => WI
    });
    var AI = eI(73),
      XI = eI(6826),
      aI = eI(1367),
      KI = eI(1840),
      SI = eI(29),
      fI = eI(6265),
      GI = eI(3202),
      uI = eI(757),
      yI = eI(2532),
      TI = eI(2593),
      HI = eI(1438),
      vI = eI(26),
      cI = eI(2089),
      JI = eI(12680),
      BI = eI(12694),
      hI = eI(12686),
      pI = eI(12698),
      zI = eI(12577),
      dI = eI(12700),
      CI = eI(4473),
      wI = eI(12709),
      mI = (eI(12751), eI(1336));
    let UI = null;

    function sI() {
      return null !== UI
    }

    function WI() {
      return "pad" === UI
    }

    function FI() {
      return "inGame" === vI.e.get("gameState") && !(0, cI.x)()
    }
    const lI = (0, AI.memo)((function() {
      const {
        t: II
      } = (0, HI.C)(), {
        userContext: LI
      } = (0, aI.d)(), [eI, vI] = (0, AI.useState)(null), [WI, lI] = (0, AI.useState)(null), nI = (0, AI.useRef)(null), DI = (0, AI.useCallback)((II => {
        nI.current = II, lI(II)
      }), []), OI = (0, AI.useRef)(0), MI = (0, AI.useRef)(null), NI = (0, AI.useRef)({
        x: 0,
        y: 0
      }), ZI = (0, AI.useRef)(null), [jI, QI] = (0, AI.useState)(0), iI = (0, AI.useMemo)((() => {
        const II = (0, CI.u)(LI);
        return (0, JI.m)(II)
      }), [LI, jI, LI.getOwnedCosmeticPacks(), LI.dailyDrop]), {
        keptInPlace: VI,
        closedDrawing: EI,
        closedHighlightSlotIdx: xI,
        faceKey: YI,
        noteOpen: rI,
        noteClose: RI
      } = (0, wI.g)(iI, sI);
      (0, TI.c)("cosmeticsUpdated", (II => {
        II.some((II => II.local && "emote" === II.rI)) && QI((II => II + 1))
      }));
      const qI = (0, AI.useRef)(!1),
        tI = (0, AI.useCallback)((function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === II && (0, pI.d)(), qI.current = LI, rI(II), NI.current = {
            x: 0,
            y: 0
          }, DI(null), vI(II)
        }), [DI, rI]),
        gI = (0, AI.useCallback)((() => {
          RI(), vI(null), DI(null), NI.current = {
            x: 0,
            y: 0
          }
        }), [DI, RI]),
        PI = (0, AI.useCallback)((II => {
          if (Date.now() < OI.current) return;
          const LI = (0, GI.h)(II),
            eI = !!LI.holdUntilMove,
            AI = eI ? 600 : Math.ceil(1e3 * LI.animation.animation_length / GI.c) + 200;
          OI.current = Date.now() + AI, MI.current = II, yI.gameBridge.send("playEmote", II), yI.gameBridge.send("applyTemporaryThirdPerson", eI ? {} : {
            durationMs: AI
          })
        }), []);
      (0, KI.i)("requestToggleEmoteWheel", (() => {
        null === eI ? FI() && tI("click") : gI()
      })), (0, KI.i)("requestEmoteWheelHoldOpen", (() => {
        null === eI && FI() && tI((0, BI.c)() ? "hold" : "click")
      })), (0, KI.i)("requestEmoteWheelPadOpen", (II => {
        null !== eI || !FI() || (0, zI.b)() || (0, dI.r)() || tI("pad", II)
      })), (0, KI.i)("requestEmoteRepeatLast", (() => {
        if (null !== eI || !FI() || (0, zI.b)() || (0, dI.r)()) return;
        const II = MI.current;
        null !== II && iI.includes(II) ? PI(II) : tI("pad", !0)
      }));
      const bI = () => {
        const II = nI.current,
          LI = null !== II ? iI[II] : null;
        null !== LI && "pad" === eI && Date.now() < OI.current || (gI(), null !== LI && PI(LI))
      };
      (0, KI.i)("emoteWheelPadAim", (II => {
        if ("pad" !== eI) return;
        const LI = (0, hI.E)(II, uI.i, nI.current);
        DI(null !== LI && null !== iI[LI] ? LI : null)
      })), (0, KI.i)("requestEmoteWheelPadCommit", (II => {
        "pad" !== eI || II && qI.current || bI()
      })), (0, KI.i)("appManagerUpdated|activeInputDevice", (II => {
        null !== eI && "pad" === eI !== ("gamepad" === II) && gI()
      })), (0, AI.useLayoutEffect)((() => (UI = eI, (0, fI.y)("emoteWheel", "pad" === eI), SI.i.zy(fI.r), () => {
        UI = null, (0, fI.y)("emoteWheel", !1), SI.i.zy(fI.r)
      })), [eI]), (0, KI.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === eI && bI()
      })), (0, KI.i)("requestEmoteWheelClose", (() => {
        null !== eI && gI()
      })), (0, KI.i)("appManagerUpdated|gameState", (II => {
        "inGame" !== II && gI()
      })), (0, KI.i)("appManagerUpdated|menuStack", (() => {
        (0, cI.x)() && gI()
      })), (0, KI.i)("pointerLockUpdate", (II => {
        II || "hold" !== eI || gI()
      })), (0, AI.useEffect)((() => {
        if (null === eI) return;
        const II = II => {
          "Escape" === II.key && (II.stopImmediatePropagation(), II.preventDefault(), gI())
        };
        return document.addEventListener("keydown", II, !0), () => {
          document.removeEventListener("keydown", II, !0)
        }
      }), [eI, gI]), (0, XI.d)(!0, "click" === eI, "EmoteWheelOverlay"), (0, AI.useEffect)((() => {
        if ("hold" === eI) return yI.gameBridge.send("holdEmoteWheel", !0), () => {
          yI.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [eI]), (0, AI.useEffect)((() => {
        if ("hold" !== eI) return;
        const II = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          LI = hI.r * II,
          AI = hI.n * II,
          XI = II => {
            let eI = NI.current.x + II.movementX,
              XI = NI.current.y + II.movementY;
            const aI = Math.hypot(eI, XI);
            if (aI > LI) {
              const II = LI / aI;
              eI *= II, XI *= II
            }
            NI.current = {
              x: eI,
              y: XI
            }, DI(function(II, LI, eI, AI) {
              if (Math.hypot(II, LI) < eI) return null;
              const XI = (0, hI.x)(II, LI, uI.i);
              return null === AI[XI] ? null : XI
            }(eI, XI, AI, iI))
          };
        return document.addEventListener("mousemove", XI), () => {
          document.removeEventListener("mousemove", XI)
        }
      }), [eI, iI, DI]);
      const kI = null === eI,
        oI = !kI || VI;
      if ((0, AI.useLayoutEffect)((() => {
          var II;
          null === (II = ZI.current) || void 0 === II || II.toggleAttribute("inert", kI)
        }), [kI, oI]), !oI) return null;
      const IL = kI ? xI : "hold" === eI || "pad" === eI ? WI : null,
        LL = (0, JI.g)(iI, kI ? xI : WI, II);
      return (0, mI.jsx)("div", {
        ref: ZI,
        className: (0, JI.h)({
          closed: kI,
          closedDrawing: EI,
          closedHighlight: null !== xI,
          pad: "pad" === eI
        }),
        "aria-hidden": !!kI || void 0,
        onMouseDown: kI ? void 0 : II => {
          II.target === II.currentTarget && gI()
        },
        children: (0, mI.jsx)(JI.d, {
          slots: iI,
          highlightedSlotIdx: IL,
          centreLabel: LL,
          onSelect: kI ? void 0 : II => {
            gI(), PI(II)
          }
        }, YI)
      })
    }))
  },
  12625: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(2510);
    const XI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      aI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && XI.test(II.keycode),
      KI = II => "Space" === II ? "_" : AI.l[II]
  },
  12694: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(26);

    function XI() {
      return !AI.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12724: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      h: () => cI,
      j: () => vI,
      k: () => pI,
      m: () => JI,
      n: () => hI,
      r: () => BI
    });
    var AI = eI(73),
      XI = eI(4129),
      aI = eI(29),
      KI = eI(26),
      SI = eI(12729),
      fI = eI(12717),
      GI = eI(915),
      uI = eI(4850);
    const yI = 2e3,
      TI = 2,
      HI = 8;

    function vI(II, LI) {
      let {
        lowPriority: eI = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AI = II.map((II => {
        const LI = new Image;
        return eI && (LI.fetchPriority = "low"), LI.src = II, LI.decode().catch((() => {}))
      }));
      return new Promise((II => {
        const eI = setTimeout((() => {
          II("timed out")
        }), LI);
        Promise.all(AI).then((() => {
          clearTimeout(eI), II("decoded")
        }))
      }))
    }

    function cI(II) {
      let LI = 0,
        eI = 0;
      const AI = () => {
        LI++, LI > TI ? II() : eI = requestAnimationFrame(AI)
      };
      return eI = requestAnimationFrame(AI), () => {
        cancelAnimationFrame(eI)
      }
    }

    function JI(II) {
      let LI = () => {};
      const eI = () => {
        LI = (0, GI.f)((LI => {
          LI.timeRemaining() < HI ? eI() : II()
        }))
      };
      return eI(), () => {
        LI()
      }
    }

    function BI(II, LI) {
      let eI = () => {},
        AI = null;
      const XI = () => {
        eI = II((() => {
          const II = (0, uI.f)();
          null !== II ? (AI = II, LI(II)) : eI = (0, uI.t)(XI)
        }))
      };
      return XI(), () => {
        var II;
        eI(), null === (II = AI) || void 0 === II || II()
      }
    }

    function hI(II, LI) {
      return BI((LI => function(II, LI) {
        let eI, AI = !1,
          XI = () => {};
        const aI = () => {
          if (AI) return;
          const KI = II.pollMsUntilIdle();
          KI > 0 ? eI = setTimeout(aI, KI) : XI = (0, GI.f)((eI => {
            AI || (eI.timeRemaining() < HI || II.pollMsUntilIdle() > 0 ? aI() : LI())
          }))
        };
        return aI(), () => {
          AI = !0, clearTimeout(eI), XI()
        }
      }(II, LI)), LI)
    }

    function pI(II, LI) {
      let {
        drawsOnShow: eI = !1,
        keepsWatching: GI = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uI = eI || GI,
        yI = (0, XI.n)(),
        [TI, HI] = (0, AI.useState)((() => yI.shown || !uI && KI.e.get("isAppSkipped"))),
        [vI, JI] = (0, AI.useState)(!1);
      return (0, AI.useEffect)((() => {
        if (TI) return;
        let eI, AI = !1,
          XI = () => {},
          vI = performance.now(),
          BI = () => {},
          pI = !uI,
          zI = null,
          dI = null,
          CI = !1,
          wI = null,
          mI = () => {};
        const UI = () => {
            var II;
            mI(), null === (II = wI) || void 0 === II || II.stop(), wI = null
          },
          sI = LI => {
            AI || (AI = !0, UI(), HI(!0), (0, SI.A)(II, LI, performance.now() - vI))
          },
          WI = uI ? () => {} : yI.whenShown((() => {
            sI("cut short as the in-game UI showed")
          })),
          FI = aI.i.subscribe("appManagerUpdated|isAppSkipped", (LI => {
            if (LI && pI && GI && null !== dI) eI = dI, pI = !1, CI = !0, XI(), XI = () => {}, UI(), mI = () => {}, JI(!0), zI = eI, (0, SI.A)(II, "paused by a full-screen prompt", performance.now() - vI);
            else if (LI && pI) sI("cut short by a full-screen prompt");
            else if (!LI && null !== zI) {
              const II = zI;
              zI = null, II()
            }
            var eI
          }));
        return pI && KI.e.get("isAppSkipped") && sI("cut short by a full-screen prompt"), AI || LI({
          over: () => AI,
          paused: () => CI,
          afterFrames: II => {
            CI || (XI = cI((() => {
              AI || CI || II()
            })))
          },
          whenShown: II => {
            const LI = () => {
              AI || (pI = !0, CI ? (CI = !1, II(), JI(!1)) : (vI = performance.now(), II()))
            };
            GI && (dI = LI), BI = yI.whenShown((() => {
              KI.e.get("isAppSkipped") ? zI = LI : LI()
            }))
          },
          whenIdle: II => {
            CI || (mI = hI(wI ??= (0, fI.c)(), (LI => {
              AI || CI ? LI() : II(LI)
            })))
          },
          after: (II, LI) => {
            eI = setTimeout((() => {
              AI || LI()
            }), II)
          },
          finish: sI
        }), () => {
          AI = !0, clearTimeout(eI), XI(), UI(), WI(), BI(), aI.i.unsubscribe(FI)
        }
      }), []), !TI && !vI
    }
  },
  12686: (II, LI, eI) => {
    eI.d(LI, {
      A: () => TI,
      E: () => HI,
      d: () => aI,
      g: () => SI,
      h: () => GI,
      k: () => fI,
      m: () => KI,
      n: () => XI,
      r: () => AI,
      t: () => vI,
      x: () => yI,
      z: () => uI
    });
    const AI = 14,
      XI = 6,
      aI = (AI + XI) / 2,
      KI = 200,
      SI = KI / 2,
      fI = KI / 2 - 1,
      GI = XI / AI * (KI / 2),
      uI = (II, LI) => -Math.PI / 2 + 2 * II * Math.PI / LI,
      yI = (II, LI, eI) => {
        const AI = 2 * Math.PI / eI;
        return (Math.round((Math.atan2(LI, II) + Math.PI / 2) / AI) % eI + eI) % eI
      },
      TI = .5,
      HI = (II, LI, eI) => Math.hypot(II.x, II.y) < TI ? eI : yI(II.x, II.y, LI),
      vI = (II, LI, eI, AI, XI) => {
        const aI = Math.PI / LI,
          KI = uI(II, LI),
          SI = KI - aI,
          fI = KI + aI,
          GI = (II, LI) => `${eI+II*Math.cos(LI)} ${eI+II*Math.sin(LI)}`;
        return [`M ${GI(AI,SI)}`, `L ${GI(XI,SI)}`, `A ${XI} ${XI} 0 0 1 ${GI(XI,fI)}`, `L ${GI(AI,fI)}`, `A ${AI} ${AI} 0 0 0 ${GI(AI,SI)}`, "Z"].join(" ")
      }
  },
  12709: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      f: () => HI,
      g: () => vI
    });
    var AI = eI(73),
      XI = eI(26),
      aI = eI(12717),
      KI = eI(12724),
      SI = eI(4850),
      fI = eI(12680),
      GI = eI(12729),
      uI = eI(1615);
    const yI = 150,
      TI = 1e3;

    function HI() {
      const II = (0, uI.o)("wheelClosedDraw");
      return "zero" === II || "off" === II ? II : "nearZero"
    }

    function vI(II, LI) {
      const [eI, uI] = (0, AI.useState)(!1), [vI, cI] = (0, AI.useState)(!1), [JI, BI] = (0, AI.useState)(null), [hI, pI] = (0, AI.useState)(0), zI = (0, AI.useRef)(null), dI = (0, AI.useRef)(II);
      dI.current = II;
      const CI = (0, AI.useRef)(LI);
      CI.current = LI;
      const wI = (0, AI.useRef)(!1),
        mI = (0, AI.useCallback)((() => {
          wI.current && (wI.current = !1, (0, GI.k)(dI.current))
        }), []);
      (0, AI.useEffect)((() => mI), [mI]);
      const UI = (0, AI.useCallback)((II => {
        const LI = zI.current;
        wI.current = !0, (0, GI.q)(II, dI.current, null !== LI), null !== LI && (LI(), pI((II => II + 1))), uI(!0)
      }), []);
      return (0, AI.useEffect)((() => {
        const II = HI();
        if ("off" === II) return void(0, GI.g)();
        const LI = "nearZero" === II,
          eI = LI ? "closed draw" : "closed raster at opacity 0",
          AI = (0, aI.c)(),
          vI = performance.now();
        let JI, hI = !1,
          pI = () => {},
          wI = () => {};
        const mI = () => {
            pI(), wI(), clearTimeout(JI)
          },
          UI = II => {
            hI = !0, AI.stop(), (0, GI.n)(II, performance.now() - vI, LI ? .004 : 0)
          },
          sI = II => {
            pI = (0, KI.n)(AI, (LI => {
              if (CI.current() || XI.e.get("isAppSkipped")) return LI(), void(JI = setTimeout((() => {
                sI(II)
              }), TI));
              II(LI)
            }))
          },
          WI = () => {
            sI((II => {
              if ((0, SI.n)("emote wheel highlight")) return II(), void UI("its highlight drawn in the join's waits");
              const AI = (0, fI.l)(dI.current);
              if (AI < 0) return II(), void UI("with no emote to highlight");
              const XI = () => {
                zI.current = null, BI(null), cI(!1)
              };
              zI.current = () => {
                mI(), XI(), WI()
              }, cI(LI), BI(AI);
              const aI = (0, SI.o)("emote wheel highlight");
              wI = (0, KI.h)((() => {
                JI = setTimeout((() => {
                  XI(), (0, GI.p)(eI, dI.current), LI && aI(), II(), UI("with its highlight")
                }), yI)
              }))
            }))
          };
        return sI((II => {
          uI(!0), cI(LI);
          const AI = (0, SI.o)("emote wheel closed");
          wI = (0, KI.h)((() => {
            cI(!1), (0, GI.p)(eI, dI.current), LI && AI(), II(), (0, SI.n)("emote wheel highlight") ? UI("its highlight drawn in the join's waits") : (0, KI.j)((0, fI.f)(dI.current), KI.e).then((() => {
              hI || WI()
            }))
          }))
        })), () => {
          hI = !0, mI(), AI.stop(), zI.current = null
        }
      }), []), {
        keptInPlace: eI,
        closedDrawing: vI,
        closedHighlightSlotIdx: JI,
        faceKey: hI,
        noteOpen: UI,
        noteClose: mI
      }
    }
  },
  12768: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73),
      XI = eI(12656),
      aI = eI(4126);

    function KI() {
      const II = (0, aI.j)("shopInfo"),
        [, LI] = (0, AI.useState)((() => (0, XI.e)(II)));
      return (0, aI.g)("shopInfo", (II => {
        LI((0, XI.e)(II))
      })), !(0, XI.e)(II)
    }
  },
  12617: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      i: () => KI,
      l: () => SI,
      o: () => XI
    });
    var AI = eI(12625);
    const XI = II => {
        const LI = [];
        II.holdingGun && LI.push({
          kind: "reload"
        }), II.touchscreenActionButton && LI.push({
          kind: "touchButton",
          label: II.touchscreenActionButton
        });
        for (const aI of null !== (eI = null === (XI = II.customButtons) || void 0 === XI ? void 0 : XI.filter(AI.g)) && void 0 !== eI ? eI : []) {
          var eI, XI;
          LI.push({
            kind: "customButton",
            id: aI.id,
            icon: aI.icon,
            description: aI.description
          })
        }
        return LI
      },
      aI = II => II.length >= 2,
      KI = II => "specialAction" !== II.kind,
      SI = (II, LI) => {
        if (null === II || null === LI) return II === LI;
        if (II.kind !== LI.kind) return !1;
        switch (II.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return II.action === LI.action;
          case "customButton":
            return II.id === LI.id && II.icon === LI.icon;
          case "touchButton":
            return II.label === LI.label
        }
      }
  },
  12610: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => HI,
      g: () => yI,
      j: () => vI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(1840),
      KI = eI(12617),
      SI = eI(12633);
    let fI = null;
    const GI = () => fI,
      uI = II => {
        (0, KI.l)(fI, II) || (fI = II, XI.i.zy(SI.f, fI))
      },
      yI = () => {
        const [II, LI] = (0, AI.useState)(GI);
        return (0, aI.i)(SI.f, LI), II
      };
    let TI = !1;
    const HI = II => {
        II !== TI && (TI = II, XI.i.zy(SI.h, II))
      },
      vI = () => {
        const [II, LI] = (0, AI.useState)(TI);
        return (0, aI.i)(SI.h, LI), II
      }
  },
  12633: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => AI,
      h: () => XI,
      j: () => SI,
      l: () => fI,
      p: () => GI,
      r: () => KI
    });
    const AI = "controllerActionHintChanged",
      XI = "controllerActionWheelHintChanged",
      aI = "controllerOpenChat",
      KI = "controllerSneakToggledChanged",
      SI = "controllerAttackLatchedChanged",
      fI = "controllerDropStackHoldChanged",
      GI = "controllerPickBlockHintChanged"
  },
  12547: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      e: () => aI,
      f: () => fI,
      g: () => SI
    });
    var AI = eI(1840),
      XI = eI(1794);
    const aI = "controllerInventoryCursorChanged",
      KI = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      SI = () => {
        var II, LI;
        return (0, AI.m)(aI, null !== (II = null === (LI = (0, XI.i)()) || void 0 === LI ? void 0 : LI.getInventoryCursorState()) && void 0 !== II ? II : KI)
      },
      fI = () => {
        var II, LI;
        return null !== (II = null === (LI = (0, XI.i)()) || void 0 === LI ? void 0 : LI.isPadSteppingSlots()) && void 0 !== II && II
      }
  },
  12544: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      h: () => SI,
      l: () => fI,
      m: () => KI,
      n: () => aI,
      q: () => uI,
      r: () => yI
    });
    let AI = null;
    const XI = new Set,
      aI = II => (AI = II, () => {
        if (AI === II) {
          AI = null;
          for (const II of XI) II()
        }
      }),
      KI = II => (XI.add(II), () => {
        XI.delete(II)
      }),
      SI = () => AI,
      fI = () => null !== AI;
    let GI = null;
    const uI = II => {
        GI = II
      },
      yI = () => {
        const II = GI;
        return GI = null, II
      },
      TI = (II, LI) => {
        var eI, AI;
        return null !== (eI = null !== (AI = II.find((II => II.element === LI))) && void 0 !== AI ? AI : II.find((II => II.element.contains(LI)))) && void 0 !== eI ? eI : null
      }
  },
  12554: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => KI
    });
    var AI = eI(73);
    const XI = new WeakMap,
      aI = II => {
        var LI, eI;
        return null !== (LI = null === (eI = XI.get(II)) || void 0 === eI ? void 0 : eI.current) && void 0 !== LI ? LI : null
      },
      KI = (II, LI) => {
        const eI = (0, AI.useRef)(LI);
        eI.current = LI;
        const aI = (0, AI.useRef)(null);
        (0, AI.useEffect)((() => {
          const LI = II.current,
            AI = aI.current;
          LI !== AI && (AI && XI.get(AI) === eI && XI.delete(AI), aI.current = LI, LI && XI.set(LI, eI))
        })), (0, AI.useEffect)((() => () => {
          const II = aI.current;
          II && XI.get(II) === eI && XI.delete(II), aI.current = null
        }), [])
      }
  },
  12757: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      f: () => fI,
      h: () => SI
    });
    eI(29);
    var AI = eI(2528),
      XI = eI(1794),
      aI = eI(1784);
    const KI = II => {
        var LI, eI;
        return (0, aI.j)() && null !== (LI = null === (eI = (0, XI.i)()) || void 0 === eI ? void 0 : eI.getGlyphForNoaAction(II)) && void 0 !== LI ? LI : null
      },
      SI = "controllerGlyph:",
      fI = II => II.startsWith(SI);
    aI.c, AI.f, AI.d
  },
  12033: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => fI,
      h: () => aI
    });
    const AI = (II, LI) => {
        var eI, AI;
        return null !== (eI = II && (null === (AI = Object.getOwnPropertyDescriptor(II, LI)) || void 0 === AI ? void 0 : AI.get)) && void 0 !== eI ? eI : null
      },
      XI = II => {
        const LI = II.vendorName;
        return "string" === typeof LI ? LI : void 0
      },
      aI = II => {
        const LI = II;
        return {
          index: LI.index,
          id: LI.id,
          connected: LI.connected,
          mapping: LI.mapping,
          buttons: Array.from(LI.buttons, (II => ({
            pressed: II.pressed,
            value: II.value
          }))),
          axes: Array.from(LI.axes),
          vendorName: XI(II)
        }
      },
      KI = ((II, LI) => {
        const eI = AI(II, "index"),
          aI = AI(II, "id"),
          KI = AI(II, "connected"),
          SI = AI(II, "mapping"),
          fI = AI(II, "buttons"),
          GI = AI(II, "axes"),
          uI = AI(LI, "pressed"),
          yI = AI(LI, "value");
        return eI && aI && KI && SI && fI && GI && uI && yI ? II => {
          const LI = fI.call(II),
            AI = GI.call(II),
            TI = {
              index: Number(eI.call(II)),
              id: String(aI.call(II)),
              connected: !0 === KI.call(II),
              mapping: String(SI.call(II)),
              buttons: [],
              axes: [],
              vendorName: XI(II)
            };
          for (let eI = 0; eI < LI.length; eI++) TI.buttons.push({
            pressed: !0 === uI.call(LI[eI]),
            value: Number(yI.call(LI[eI]))
          });
          for (let eI = 0; eI < AI.length; eI++) TI.axes.push(Number(AI[eI]));
          return TI
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      SI = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      fI = () => SI ? SI.call(navigator) : []
  },
  12029: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => AI,
      j: () => aI,
      l: () => XI
    });
    const AI = {
        min: .1,
        max: .3
      },
      XI = 1e3,
      aI = 100;
    class KI {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(II, LI) {
        const eI = null === this.lastMs ? 0 : Math.min(Math.max(0, LI - this.lastMs), aI);
        this.lastMs = LI;
        const KI = Math.hypot(II.x, II.y);
        if (KI >= AI.max) return this.anchor = null, void(this.returning = !0);
        KI >= AI.min || (this.returning = !1);
        const SI = this.anchor;
        if (!SI || Math.hypot(II.x - SI.x, II.y - SI.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: II.x,
          y: II.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += eI, this.steadyMs < XI) return;
        const fI = Math.max(KI, Math.hypot(SI.x, SI.y));
        fI < AI.min ? this.deadzone = 0 : this.returning && (this.deadzone = fI + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(II) {
        return Math.hypot(II.x, II.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : II
      }
    }
  },
  12041: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = II => ({
        pressed: II,
        value: II ? 1 : 0
      }),
      XI = II => {
        const LI = LI => {
            var eI;
            return null !== (eI = II.buttons[LI]) && void 0 !== eI ? eI : AI(!1)
          },
          eI = LI => {
            var eI;
            return null !== (eI = II.axes[LI]) && void 0 !== eI ? eI : 0
          },
          XI = II.axes.length > 9,
          aI = XI ? (II => {
            const LI = 0 !== II;
            return {
              up: LI && (II >= -1 && II < -.7 || II >= .95 && II <= 1),
              right: LI && II >= -.75 && II < -.1,
              down: LI && II >= -.2 && II < .45,
              left: LI && II >= .4 && II <= 1
            }
          })(eI(9)) : {
            up: eI(5) < -.5,
            down: eI(5) > .5,
            left: eI(4) < -.5,
            right: eI(4) > .5
          };
        return {
          ...II,
          mapping: "standard",
          buttons: [LI(1), LI(2), LI(0), LI(3), LI(4), LI(5), LI(6), LI(7), LI(8), LI(9), LI(10), LI(11), AI(aI.up), AI(aI.down), AI(aI.left), AI(aI.right), LI(12)],
          axes: [eI(0), eI(1), eI(2), eI(XI ? 5 : 3)]
        }
      }
  },
  12700: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => KI,
      i: () => aI,
      l: () => AI,
      n: () => SI,
      r: () => GI,
      s: () => uI
    });
    const AI = "controllerActionWheelOpen",
      XI = "controllerActionWheelAim",
      aI = "controllerActionWheelCommit",
      KI = "controllerActionWheelClose",
      SI = "controllerActionWheelPick";
    let fI = !1;
    const GI = () => fI,
      uI = II => {
        fI = II
      }
  },
  12698: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      d: () => XI
    });
    let AI = 0;
    const XI = () => {
        AI++
      },
      aI = () => AI
  },
  12577: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      c: () => XI,
      g: () => KI,
      h: () => aI,
      j: () => AI,
      m: () => GI
    });
    const AI = "controllerQuickChatWheelOpen",
      XI = "controllerQuickChatWheelAim",
      aI = "controllerQuickChatWheelCommit",
      KI = "controllerQuickChatWheelClose";
    let SI = !1;
    const fI = () => SI,
      GI = II => {
        SI = II
      }
  },
  12742: (II, LI, eI) => {
    function AI(II, LI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(LI * II.length))]
    }

    function XI(II) {
      return II.toFixed(1)
    }
    eI.d(LI, {
      b: () => XI,
      d: () => AI
    })
  },
  12729: (II, LI, eI) => {
    eI.d(LI, {
      A: () => vI,
      D: () => lI,
      E: () => HI,
      c: () => JI,
      e: () => cI,
      g: () => zI,
      k: () => NI,
      n: () => BI,
      p: () => DI,
      q: () => MI,
      t: () => mI,
      u: () => hI,
      w: () => pI
    });
    var AI = eI(29),
      XI = eI(12736),
      aI = eI(12742),
      KI = eI(1615);
    const SI = 40;
    let fI = !1,
      GI = null,
      uI = null,
      yI = 0;

    function TI() {
      let II = 0;
      return LI => {
        II >= SI || (II++, (0, KI.l)("frame", `${LI} at ${(0,aI.b)(performance.now())} ms${II===SI?" (last of these lines)":""}`))
      }
    }

    function HI() {
      if (yI = 0, fI) return;
      fI = !0, document.hidden && (GI = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (GI = performance.now(), uI = null) : uI = performance.now()
      }));
      const II = TI();
      AI.i.subscribe("cameraZoomSet", (LI => {
        0 === yI && LI > 0 ? II(`zoom left first person (to ${LI.toFixed(1)})`) : yI > 0 && 0 === LI && II("zoom back to first person"), yI = LI
      }));
      const LI = TI(),
        eI = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [XI, aI] of Object.entries(eI)) AI.i.subscribe(XI, (() => {
        LI(`emote wheel asked for (${aI})`)
      }))
    }

    function vI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `${II} prewarm ${LI} after ${Math.round(eI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function cI(II, LI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `chat effect prewarm scope ${II}, worn in the room: [${LI.join(", ")}], at ${(0,aI.b)(performance.now())} ms`)
    }

    function JI(II, LI, eI) {
      if ((0, KI.q)("frame")) {
        const AI = "menu" === eI ? "for the menu's tiles" : "for a player present";
        (0, KI.l)("frame", `chat effect prewarm drew ${II} ${AI} after ${Math.round(LI)} ms, at ${(0,aI.b)(performance.now())} ms`)
      }
    }

    function BI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `emote wheel drawn closed (opacity ${eI}) ${II} after ${Math.round(LI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function hI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `join wait prewarm ${II} ${LI} after ${Math.round(eI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function pI(II) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `join wait prewarm off (${II}), at ${(0,aI.b)(performance.now())} ms`)
    }

    function zI() {
      (0, KI.q)("frame") && (0, KI.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,aI.b)(performance.now())} ms`)
    }
    const dI = 1e3,
      CI = 5e3,
      wI = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function mI(II) {
      var LI;
      wI.watching && (wI.frames++, wI.longestMs = Math.max(wI.longestMs, II), null !== (LI = WI) && void 0 !== LI && LI.tailOver && OI())
    }
    let UI = "unknown",
      sI = null,
      WI = null,
      FI = 0;

    function lI(II) {
      UI = II
    }

    function nI(II) {
      return II.join(",")
    }

    function DI(II, LI) {
      sI = {
        atMs: performance.now(),
        by: II,
        slots: nI(LI)
      }
    }

    function OI() {
      var II;
      const LI = WI;
      if (null === LI) return;
      WI = null, null !== LI.timer && clearTimeout(LI.timer);
      const {
        longestMs: eI,
        frames: AI
      } = wI;
      wI.watching = !1;
      const XI = performance.now(),
        fI = null !== (II = LI.closedMs) && void 0 !== II ? II : XI,
        GI = `to ${Math.round(XI-fI)} ms after its close ${Math.round(fI-LI.openedMs)} ms in`,
        uI = 0 === AI ? "no drawn frames counted" : `longest frame ${(0,aI.b)(eI)} ms of ${AI}`;
      FI++, (0, KI.l)("frame", `${LI.text}; ${uI} ${GI}${FI===SI?" (last of these lines)":""}`)
    }

    function MI(II, LI, eI) {
      if (null !== WI && null === WI.closedMs) return;
      if (OI(), !(0, KI.q)("frame") || FI >= SI) return;
      const AI = performance.now(),
        fI = (0, XI.d)(),
        yI = [`emote wheel opened (${II}) at ${(0,aI.b)(AI)} ms`];
      null === sI ? yI.push("never drawn before", null === fI ? "no render loss" : "a render loss before") : yI.push(`last drawn ${Math.round(AI-sI.atMs)} ms before (${sI.by})`, sI.slots === nI(LI) ? "slots same" : "slots changed", null !== fI && fI >= sI.atMs ? "a render loss since" : "no render loss since"), yI.push(eI ? "face drawn afresh" : "face same", function(II) {
        return null === GI ? "page not hidden since the frame topic started" : null === uI ? `page hidden ${Math.round(II-GI)} ms before, not shown since` : `page last hidden ${Math.round(II-GI)} ms before (for ${Math.round(uI-GI)} ms)`
      }(AI), `backend ${UI}`), WI = {
        openedMs: AI,
        closedMs: null,
        tailOver: !1,
        text: yI.join(", "),
        timer: null
      }, wI.longestMs = 0, wI.frames = 0, wI.watching = !0
    }

    function NI(II) {
      DI("open", II);
      const LI = WI;
      null !== LI && null === LI.closedMs && (LI.closedMs = performance.now(), LI.timer = setTimeout((() => {
        LI.tailOver = !0, LI.timer = setTimeout(OI, CI)
      }), dI))
    }
  },
  12717: (II, LI, eI) => {
    eI.d(LI, {
      c: () => JI
    });
    var AI = eI(1565),
      XI = eI(2299),
      aI = eI(12033),
      KI = eI(1796),
      SI = eI(12029),
      fI = eI(1808),
      GI = eI(12041),
      uI = eI(1200);
    const yI = 2e3,
      TI = 300,
      HI = .25,
      vI = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      cI = ["pointermove", "touchmove"];

    function JI() {
      let II = performance.now();
      const LI = function(II) {
          const LI = new Map,
            eI = (eI, AI, XI) => {
              var aI;
              if ("standard" === eI.mapping) return eI.axes.slice(0, 4);
              if (!(0, KI.b)(eI, II)) return [];
              const fI = `${AI}:${eI.id}`,
                GI = null !== (aI = LI.get(fI)) && void 0 !== aI ? aI : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return LI.set(fI, GI), eI.axes.slice(0, 4).map(((II, LI) => {
                if (!GI.counts[LI]) {
                  var eI;
                  const AI = Math.abs(II) <= HI ? null !== (eI = GI.sinceMs[LI]) && void 0 !== eI ? eI : XI : null;
                  GI.sinceMs[LI] = AI, GI.counts[LI] = null !== AI && XI - AI >= SI.l
                }
                return GI.counts[LI] ? II : 0
              }))
            };
          return () => function(II) {
            let LI = [];
            try {
              LI = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const eI = performance.now();
            for (const [AI, XI] of Array.from(LI).entries()) {
              if (!XI) continue;
              const LI = (0, aI.h)(XI),
                KI = (0, fI.c)(LI) ? (0, GI.d)(LI) : LI,
                SI = II(KI, AI, eI);
              if (KI.buttons.some((II => II.pressed)) || SI.some((II => Math.abs(II) > HI))) return !0
            }
            return !1
          }(eI)
        }((0, KI.f)()),
        eI = new Set,
        JI = new Set,
        BI = LI => {
          II = performance.now(), LI instanceof KeyboardEvent ? "keyup" === LI.type ? ("Meta" === LI.key && eI.clear(), eI.delete(LI.code)) : LI.metaKey || eI.add(LI.code) : "pointerdown" === LI.type ? JI.add(LI.pointerId) : "pointerup" !== LI.type && "pointercancel" !== LI.type || JI.delete(LI.pointerId)
        },
        hI = () => {
          eI.clear(), JI.clear()
        };
      for (const AI of vI) window.addEventListener(AI, BI, {
        capture: !0,
        passive: !0
      });
      const pI = cI.map((II => (0, uI.e)(II, BI)));
      return window.addEventListener("blur", hI), {
        pollMsUntilIdle: () => {
          const aI = performance.now();
          return (eI.size > 0 || JI.size > 0 || "visible" !== document.visibilityState || (0, XI.i)(document.activeElement) || LI()) && (II = aI), Math.max(0, II + ((0, AI.j)() ? TI : yI) - aI)
        },
        stop: () => {
          for (const II of vI) window.removeEventListener(II, BI, {
            capture: !0
          });
          for (const II of pI) II();
          window.removeEventListener("blur", hI)
        }
      }
    }
  },
  12656: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(12660),
      XI = eI(725),
      aI = eI(813);

    function KI(II) {
      var LI, eI;
      if ((0, XI.G)(II)) return !0;
      const KI = null !== (LI = null === (eI = aI.siteUsedData[aI.siteUsed]) || void 0 === eI ? void 0 : eI.adConfig.showRewardedAds) && void 0 !== LI && LI;
      for (const XI in II) {
        const LI = II[XI];
        if (null !== LI && void 0 !== LI && LI.items)
          for (const II in LI.items)
            if ((0, AI.j)(LI.items[II], KI)) return !1
      }
      return !0
    }
  },
  12751: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);