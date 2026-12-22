export const id = 222;
export const ids = [222];
export const modules = {
  12847: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF,
      h: () => GF,
      j: () => eF,
      m: () => JF,
      p: () => CF,
      t: () => AF
    });
    yF(70);
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(727),
      ZF = yF(3305),
      pF = yF(1469),
      uF = yF(4963),
      HF = yF(12853),
      NF = yF(1343);

    function rF(FF) {
      return (0, HF.v)(FF, UF.j, HF.i, HF.l, HF.m)
    }

    function AF(FF) {
      const LF = [];
      for (let EF = 0; EF < UF.j; EF++) {
        var yF;
        LF.push(null !== (yF = FF[EF]) && void 0 !== yF ? yF : null)
      }
      return LF
    }

    function CF(FF) {
      return FF.findIndex((FF => null !== FF))
    }

    function JF(FF) {
      let {
        closed: LF,
        closedDrawing: yF,
        closedHighlight: EF,
        pad: UF = !1
      } = FF;
      return VF()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: UF,
        EmoteWheelOverlayClosed: LF,
        EmoteWheelOverlayClosedDrawing: LF && yF,
        EmoteWheelOverlayClosedHighlight: LF && EF
      })
    }

    function GF(FF) {
      return FF.flatMap((FF => {
        const LF = null !== FF ? (0, uF.d)("emote", FF) : null;
        return null !== LF ? [LF] : []
      }))
    }

    function eF(FF, LF, yF) {
      const EF = null !== LF ? FF[LF] : null;
      return null !== EF ? (0, ZF.i)(EF).displayName : yF("emotes:pickEmote")
    }

    function bF(FF) {
      let {
        slots: LF,
        highlightedSlotIdx: yF,
        centreLabel: EF,
        onSelect: AF
      } = FF;
      const {
        t: CF
      } = (0, pF.H)();
      return (0, NF.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * HF.r + "rem",
          height: 2 * HF.r + "rem"
        },
        children: [(0, NF.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${HF.p} ${HF.p}`,
          children: [LF.map(((FF, LF) => (0, NF.jsx)("path", {
            d: rF(LF),
            className: VF()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: LF === yF,
              EmoteWheelWedgeDisabled: null === FF
            }),
            onClick: LF => {
              LF.stopPropagation(), null !== FF && (null === AF || void 0 === AF || AF(FF))
            },
            "aria-label": null !== FF ? (0, ZF.i)(FF).displayName : CF("emotes:emptySlot")
          }, LF))), (0, NF.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: HF.i,
            cy: HF.i,
            r: HF.m
          }), (0, NF.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: HF.i,
            cy: HF.i,
            r: HF.l
          }), null !== yF && (0, NF.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: rF(yF)
          })]
        }), LF.map(((FF, LF) => {
          const EF = (0, HF.C)(LF, UF.j),
            ZF = HF.e * Math.cos(EF),
            pF = HF.e * Math.sin(EF);
          return (0, NF.jsx)("div", {
            className: VF()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: LF === yF,
              EmoteWheelSlotIconDisabled: null === FF
            }),
            style: {
              left: `calc(50% + ${ZF}rem)`,
              top: `calc(50% + ${pF}rem)`,
              backgroundImage: null !== FF ? `url(${(0,uF.d)("emote",FF)})` : void 0
            },
            "aria-hidden": !0
          }, LF)
        })), (0, NF.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: EF
        })]
      })
    }
  },
  12839: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => kF,
      h: () => fF,
      k: () => tF
    });
    var EF = yF(70),
      VF = yF(6981),
      UF = yF(1374),
      ZF = yF(1920),
      pF = yF(22),
      uF = yF(6397),
      HF = yF(3305),
      NF = yF(727),
      rF = yF(2639),
      AF = yF(2687),
      CF = yF(1469),
      JF = yF(15),
      GF = yF(2172),
      eF = yF(12847),
      bF = yF(12861),
      vF = yF(12853),
      QF = yF(12863),
      MF = yF(12740),
      wF = yF(12865),
      aF = yF(4570),
      RF = yF(12870),
      qF = (yF(12910), yF(1343));
    let gF = null;

    function fF() {
      return null !== gF
    }

    function tF() {
      return "pad" === gF
    }

    function XF() {
      return "inGame" === JF.b.get("gameState") && !(0, GF.p)()
    }
    const kF = (0, EF.memo)((function() {
      const {
        t: FF
      } = (0, CF.H)(), {
        userContext: LF
      } = (0, UF.e)(), [yF, JF] = (0, EF.useState)(null), [tF, kF] = (0, EF.useState)(null), PF = (0, EF.useRef)(null), nF = (0, EF.useCallback)((FF => {
        PF.current = FF, kF(FF)
      }), []), IF = (0, EF.useRef)(0), DF = (0, EF.useRef)(null), WF = (0, EF.useRef)({
        x: 0,
        y: 0
      }), KF = (0, EF.useRef)(null), [cF, mF] = (0, EF.useState)(0), hF = (0, EF.useMemo)((() => {
        const FF = (0, aF.y)(LF);
        return (0, eF.t)(FF)
      }), [LF, cF, LF.getOwnedCosmeticPacks(), LF.dailyDrop]), {
        keptInPlace: zF,
        closedDrawing: BF,
        closedHighlightSlotIdx: oF,
        faceKey: sF,
        noteOpen: SF,
        noteClose: lF
      } = (0, RF.g)(hF, fF);
      (0, AF.c)("cosmeticsUpdated", (FF => {
        FF.some((FF => FF.local && "emote" === FF.SF)) && mF((FF => FF + 1))
      }));
      const OF = (0, EF.useRef)(!1),
        jF = (0, EF.useCallback)((function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === FF && (0, QF.h)(), OF.current = LF, SF(FF), WF.current = {
            x: 0,
            y: 0
          }, nF(null), JF(FF)
        }), [nF, SF]),
        YF = (0, EF.useCallback)((() => {
          lF(), JF(null), nF(null), WF.current = {
            x: 0,
            y: 0
          }
        }), [nF, lF]),
        xF = (0, EF.useCallback)((FF => {
          if (Date.now() < IF.current) return;
          const LF = (0, HF.i)(FF),
            yF = !!LF.holdUntilMove,
            EF = yF ? 600 : Math.ceil(1e3 * LF.animation.animation_length / HF.b) + 200;
          IF.current = Date.now() + EF, DF.current = FF, rF.gameBridge.send("playEmote", FF), rF.gameBridge.send("applyTemporaryThirdPerson", yF ? {} : {
            durationMs: EF
          })
        }), []);
      (0, ZF.f)("requestToggleEmoteWheel", (() => {
        null === yF ? XF() && jF("click") : YF()
      })), (0, ZF.f)("requestEmoteWheelHoldOpen", (() => {
        null === yF && XF() && jF((0, bF.d)() ? "hold" : "click")
      })), (0, ZF.f)("requestEmoteWheelPadOpen", (FF => {
        null !== yF || !XF() || (0, MF.b)() || (0, wF.t)() || jF("pad", FF)
      })), (0, ZF.f)("requestEmoteRepeatLast", (() => {
        if (null !== yF || !XF() || (0, MF.b)() || (0, wF.t)()) return;
        const FF = DF.current;
        null !== FF && hF.includes(FF) ? xF(FF) : jF("pad", !0)
      }));
      const TF = () => {
        const FF = PF.current,
          LF = null !== FF ? hF[FF] : null;
        null !== LF && "pad" === yF && Date.now() < IF.current || (YF(), null !== LF && xF(LF))
      };
      (0, ZF.f)("emoteWheelPadAim", (FF => {
        if ("pad" !== yF) return;
        const LF = (0, vF.E)(FF, NF.j, PF.current);
        nF(null !== LF && null !== hF[LF] ? LF : null)
      })), (0, ZF.f)("requestEmoteWheelPadCommit", (FF => {
        "pad" !== yF || FF && OF.current || TF()
      })), (0, ZF.f)("appManagerUpdated|activeInputDevice", (FF => {
        null !== yF && "pad" === yF !== ("gamepad" === FF) && YF()
      })), (0, EF.useLayoutEffect)((() => (gF = yF, (0, uF.t)("emoteWheel", "pad" === yF), pF.j.Hr(uF.n), () => {
        gF = null, (0, uF.t)("emoteWheel", !1), pF.j.Hr(uF.n)
      })), [yF]), (0, ZF.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === yF && TF()
      })), (0, ZF.f)("requestEmoteWheelClose", (() => {
        null !== yF && YF()
      })), (0, ZF.f)("appManagerUpdated|gameState", (FF => {
        "inGame" !== FF && YF()
      })), (0, ZF.f)("appManagerUpdated|menuStack", (() => {
        (0, GF.p)() && YF()
      })), (0, ZF.f)("pointerLockUpdate", (FF => {
        FF || "hold" !== yF || YF()
      })), (0, EF.useEffect)((() => {
        if (null === yF) return;
        const FF = FF => {
          "Escape" === FF.key && (FF.stopImmediatePropagation(), FF.preventDefault(), YF())
        };
        return document.addEventListener("keydown", FF, !0), () => {
          document.removeEventListener("keydown", FF, !0)
        }
      }), [yF, YF]), (0, VF.c)(!0, "click" === yF, "EmoteWheelOverlay"), (0, EF.useEffect)((() => {
        if ("hold" === yF) return rF.gameBridge.send("holdEmoteWheel", !0), () => {
          rF.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [yF]), (0, EF.useEffect)((() => {
        if ("hold" !== yF) return;
        const FF = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          LF = vF.r * FF,
          EF = vF.q * FF,
          VF = FF => {
            let yF = WF.current.x + FF.movementX,
              VF = WF.current.y + FF.movementY;
            const UF = Math.hypot(yF, VF);
            if (UF > LF) {
              const FF = LF / UF;
              yF *= FF, VF *= FF
            }
            WF.current = {
              x: yF,
              y: VF
            }, nF(function(FF, LF, yF, EF) {
              if (Math.hypot(FF, LF) < yF) return null;
              const VF = (0, vF.y)(FF, LF, NF.j);
              return null === EF[VF] ? null : VF
            }(yF, VF, EF, hF))
          };
        return document.addEventListener("mousemove", VF), () => {
          document.removeEventListener("mousemove", VF)
        }
      }), [yF, hF, nF]);
      const iF = null === yF,
        dF = !iF || zF;
      if ((0, EF.useLayoutEffect)((() => {
          var FF;
          null === (FF = KF.current) || void 0 === FF || FF.toggleAttribute("inert", iF)
        }), [iF, dF]), !dF) return null;
      const FL = iF ? oF : "hold" === yF || "pad" === yF ? tF : null,
        LL = (0, eF.j)(hF, iF ? oF : tF, FF);
      return (0, qF.jsx)("div", {
        ref: KF,
        className: (0, eF.m)({
          closed: iF,
          closedDrawing: BF,
          closedHighlight: null !== oF,
          pad: "pad" === yF
        }),
        "aria-hidden": !!iF || void 0,
        onMouseDown: iF ? void 0 : FF => {
          FF.target === FF.currentTarget && YF()
        },
        children: (0, qF.jsx)(eF.e, {
          slots: hF,
          highlightedSlotIdx: FL,
          centreLabel: LL,
          onSelect: iF ? void 0 : FF => {
            YF(), xF(FF)
          }
        }, sF)
      })
    }))
  },
  12789: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => UF
    });
    var EF = yF(2618);
    const VF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      UF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && VF.test(FF.keycode),
      ZF = FF => "Space" === FF ? "_" : EF.g[FF]
  },
  12861: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(15);

    function VF() {
      return !EF.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12881: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => rF,
      e: () => GF,
      h: () => JF,
      i: () => QF,
      j: () => eF,
      k: () => vF,
      m: () => bF
    });
    var EF = yF(70),
      VF = yF(4231),
      UF = yF(22),
      ZF = yF(15),
      pF = yF(12889),
      uF = yF(12878),
      HF = yF(894),
      NF = yF(4932);
    const rF = 2e3,
      AF = 2,
      CF = 8;

    function JF(FF, LF) {
      let {
        lowPriority: yF = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = FF.map((FF => {
        const LF = new Image;
        return yF && (LF.fetchPriority = "low"), LF.src = FF, LF.decode().catch((() => {}))
      }));
      return new Promise((FF => {
        const yF = setTimeout((() => {
          FF("timed out")
        }), LF);
        Promise.all(EF).then((() => {
          clearTimeout(yF), FF("decoded")
        }))
      }))
    }

    function GF(FF) {
      let LF = 0,
        yF = 0;
      const EF = () => {
        LF++, LF > AF ? FF() : yF = requestAnimationFrame(EF)
      };
      return yF = requestAnimationFrame(EF), () => {
        cancelAnimationFrame(yF)
      }
    }

    function eF(FF) {
      let LF = () => {};
      const yF = () => {
        LF = (0, HF.i)((LF => {
          LF.timeRemaining() < CF ? yF() : FF()
        }))
      };
      return yF(), () => {
        LF()
      }
    }

    function bF(FF, LF) {
      let yF = () => {},
        EF = null;
      const VF = () => {
        yF = FF((() => {
          const FF = (0, NF.f)();
          null !== FF ? (EF = FF, LF(FF)) : yF = (0, NF.t)(VF)
        }))
      };
      return VF(), () => {
        var FF;
        yF(), null === (FF = EF) || void 0 === FF || FF()
      }
    }

    function vF(FF, LF) {
      return bF((LF => function(FF, LF) {
        let yF, EF = !1,
          VF = () => {};
        const UF = () => {
          if (EF) return;
          const ZF = FF.pollMsUntilIdle();
          ZF > 0 ? yF = setTimeout(UF, ZF) : VF = (0, HF.i)((yF => {
            EF || (yF.timeRemaining() < CF || FF.pollMsUntilIdle() > 0 ? UF() : LF())
          }))
        };
        return UF(), () => {
          EF = !0, clearTimeout(yF), VF()
        }
      }(FF, LF)), LF)
    }

    function QF(FF, LF) {
      let {
        drawsOnShow: yF = !1,
        keepsWatching: HF = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const NF = yF || HF,
        rF = (0, VF.l)(),
        [AF, CF] = (0, EF.useState)((() => rF.shown || !NF && ZF.b.get("isAppSkipped"))),
        [JF, eF] = (0, EF.useState)(!1);
      return (0, EF.useEffect)((() => {
        if (AF) return;
        let yF, EF = !1,
          VF = () => {},
          JF = performance.now(),
          bF = () => {},
          QF = !NF,
          MF = null,
          wF = null,
          aF = !1,
          RF = null,
          qF = () => {};
        const gF = () => {
            var FF;
            qF(), null === (FF = RF) || void 0 === FF || FF.stop(), RF = null
          },
          fF = LF => {
            EF || (EF = !0, gF(), CF(!0), (0, pF.A)(FF, LF, performance.now() - JF))
          },
          tF = NF ? () => {} : rF.whenShown((() => {
            fF("cut short as the in-game UI showed")
          })),
          XF = UF.j.subscribe("appManagerUpdated|isAppSkipped", (LF => {
            if (LF && QF && HF && null !== wF) yF = wF, QF = !1, aF = !0, VF(), VF = () => {}, gF(), qF = () => {}, eF(!0), MF = yF, (0, pF.A)(FF, "paused by a full-screen prompt", performance.now() - JF);
            else if (LF && QF) fF("cut short by a full-screen prompt");
            else if (!LF && null !== MF) {
              const FF = MF;
              MF = null, FF()
            }
            var yF
          }));
        return QF && ZF.b.get("isAppSkipped") && fF("cut short by a full-screen prompt"), EF || LF({
          over: () => EF,
          paused: () => aF,
          afterFrames: FF => {
            aF || (VF = GF((() => {
              EF || aF || FF()
            })))
          },
          whenShown: FF => {
            const LF = () => {
              EF || (QF = !0, aF ? (aF = !1, FF(), eF(!1)) : (JF = performance.now(), FF()))
            };
            HF && (wF = LF), bF = rF.whenShown((() => {
              ZF.b.get("isAppSkipped") ? MF = LF : LF()
            }))
          },
          whenIdle: FF => {
            aF || (qF = vF(RF ??= (0, uF.e)(), (LF => {
              EF || aF ? LF() : FF(LF)
            })))
          },
          after: (FF, LF) => {
            yF = setTimeout((() => {
              EF || LF()
            }), FF)
          },
          finish: fF
        }), () => {
          EF = !0, clearTimeout(yF), VF(), gF(), tF(), bF(), UF.j.unsubscribe(XF)
        }
      }), []), !AF && !JF
    }
  },
  12853: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => NF,
      D: () => AF,
      E: () => CF,
      e: () => UF,
      i: () => pF,
      l: () => HF,
      m: () => uF,
      p: () => ZF,
      q: () => VF,
      r: () => EF,
      v: () => JF,
      y: () => rF
    });
    const EF = 14,
      VF = 6,
      UF = (EF + VF) / 2,
      ZF = 200,
      pF = ZF / 2,
      uF = ZF / 2 - 1,
      HF = VF / EF * (ZF / 2),
      NF = (FF, LF) => -Math.PI / 2 + 2 * FF * Math.PI / LF,
      rF = (FF, LF, yF) => {
        const EF = 2 * Math.PI / yF;
        return (Math.round((Math.atan2(LF, FF) + Math.PI / 2) / EF) % yF + yF) % yF
      },
      AF = .5,
      CF = (FF, LF, yF) => Math.hypot(FF.x, FF.y) < AF ? yF : rF(FF.x, FF.y, LF),
      JF = (FF, LF, yF, EF, VF) => {
        const UF = Math.PI / LF,
          ZF = NF(FF, LF),
          pF = ZF - UF,
          uF = ZF + UF,
          HF = (FF, LF) => `${yF+FF*Math.cos(LF)} ${yF+FF*Math.sin(LF)}`;
        return [`M ${HF(EF,pF)}`, `L ${HF(VF,pF)}`, `A ${VF} ${VF} 0 0 1 ${HF(VF,uF)}`, `L ${HF(EF,uF)}`, `A ${EF} ${EF} 0 0 0 ${HF(EF,pF)}`, "Z"].join(" ")
      }
  },
  12870: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => rF,
      e: () => CF,
      g: () => JF
    });
    var EF = yF(70),
      VF = yF(15),
      UF = yF(12878),
      ZF = yF(12881),
      pF = yF(4932),
      uF = yF(12847),
      HF = yF(12889),
      NF = yF(1669);
    const rF = 150,
      AF = 1e3;

    function CF() {
      const FF = (0, NF.k)("wheelClosedDraw");
      return "zero" === FF || "off" === FF ? FF : "nearZero"
    }

    function JF(FF, LF) {
      const [yF, NF] = (0, EF.useState)(!1), [JF, GF] = (0, EF.useState)(!1), [eF, bF] = (0, EF.useState)(null), [vF, QF] = (0, EF.useState)(0), MF = (0, EF.useRef)(null), wF = (0, EF.useRef)(FF);
      wF.current = FF;
      const aF = (0, EF.useRef)(LF);
      aF.current = LF;
      const RF = (0, EF.useRef)(!1),
        qF = (0, EF.useCallback)((() => {
          RF.current && (RF.current = !1, (0, HF.k)(wF.current))
        }), []);
      (0, EF.useEffect)((() => qF), [qF]);
      const gF = (0, EF.useCallback)((FF => {
        const LF = MF.current;
        RF.current = !0, (0, HF.q)(FF, wF.current, null !== LF), null !== LF && (LF(), QF((FF => FF + 1))), NF(!0)
      }), []);
      return (0, EF.useEffect)((() => {
        const FF = CF();
        if ("off" === FF) return void(0, HF.h)();
        const LF = "nearZero" === FF,
          yF = LF ? "closed draw" : "closed raster at opacity 0",
          EF = (0, UF.e)(),
          JF = performance.now();
        let eF, vF = !1,
          QF = () => {},
          RF = () => {};
        const qF = () => {
            QF(), RF(), clearTimeout(eF)
          },
          gF = FF => {
            vF = !0, EF.stop(), (0, HF.l)(FF, performance.now() - JF, LF ? .004 : 0)
          },
          fF = FF => {
            QF = (0, ZF.k)(EF, (LF => {
              if (aF.current() || VF.b.get("isAppSkipped")) return LF(), void(eF = setTimeout((() => {
                fF(FF)
              }), AF));
              FF(LF)
            }))
          },
          tF = () => {
            fF((FF => {
              if ((0, pF.p)("emote wheel highlight")) return FF(), void gF("its highlight drawn in the join's waits");
              const EF = (0, uF.p)(wF.current);
              if (EF < 0) return FF(), void gF("with no emote to highlight");
              const VF = () => {
                MF.current = null, bF(null), GF(!1)
              };
              MF.current = () => {
                qF(), VF(), tF()
              }, GF(LF), bF(EF);
              const UF = (0, pF.r)("emote wheel highlight");
              RF = (0, ZF.e)((() => {
                eF = setTimeout((() => {
                  VF(), (0, HF.m)(yF, wF.current), LF && UF(), FF(), gF("with its highlight")
                }), rF)
              }))
            }))
          };
        return fF((FF => {
          NF(!0), GF(LF);
          const EF = (0, pF.r)("emote wheel closed");
          RF = (0, ZF.e)((() => {
            GF(!1), (0, HF.m)(yF, wF.current), LF && EF(), FF(), (0, pF.p)("emote wheel highlight") ? gF("its highlight drawn in the join's waits") : (0, ZF.h)((0, uF.h)(wF.current), ZF.c).then((() => {
              vF || tF()
            }))
          }))
        })), () => {
          vF = !0, qF(), EF.stop(), MF.current = null
        }
      }), []), {
        keptInPlace: yF,
        closedDrawing: JF,
        closedHighlightSlotIdx: eF,
        faceKey: vF,
        noteOpen: gF,
        noteClose: qF
      }
    }
  },
  12925: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(70),
      VF = yF(12810),
      UF = yF(4224);

    function ZF() {
      const FF = (0, UF.j)("shopInfo"),
        [, LF] = (0, EF.useState)((() => (0, VF.d)(FF)));
      return (0, UF.g)("shopInfo", (FF => {
        LF((0, VF.d)(FF))
      })), !(0, VF.d)(FF)
    }
  },
  12781: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      d: () => ZF,
      h: () => pF,
      l: () => VF
    });
    var EF = yF(12789);
    const VF = FF => {
        const LF = [];
        FF.holdingGun && LF.push({
          kind: "reload"
        }), FF.touchscreenActionButton && LF.push({
          kind: "touchButton",
          label: FF.touchscreenActionButton
        });
        for (const UF of null !== (yF = null === (VF = FF.customButtons) || void 0 === VF ? void 0 : VF.filter(EF.f)) && void 0 !== yF ? yF : []) {
          var yF, VF;
          LF.push({
            kind: "customButton",
            id: UF.id,
            icon: UF.icon,
            description: UF.description
          })
        }
        return LF
      },
      UF = FF => FF.length >= 2,
      ZF = FF => "specialAction" !== FF.kind,
      pF = (FF, LF) => {
        if (null === FF || null === LF) return FF === LF;
        if (FF.kind !== LF.kind) return !1;
        switch (FF.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return FF.action === LF.action;
          case "customButton":
            return FF.id === LF.id && FF.icon === LF.icon;
          case "touchButton":
            return FF.label === LF.label
        }
      }
  },
  12772: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      e: () => CF,
      f: () => rF,
      j: () => JF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(1920),
      ZF = yF(12781),
      pF = yF(12793);
    let uF = null;
    const HF = () => uF,
      NF = FF => {
        (0, ZF.h)(uF, FF) || (uF = FF, VF.j.Hr(pF.h, uF))
      },
      rF = () => {
        const [FF, LF] = (0, EF.useState)(HF);
        return (0, UF.f)(pF.h, LF), FF
      };
    let AF = !1;
    const CF = FF => {
        FF !== AF && (AF = FF, VF.j.Hr(pF.k, FF))
      },
      JF = () => {
        const [FF, LF] = (0, EF.useState)(AF);
        return (0, UF.f)(pF.k, LF), FF
      }
  },
  12793: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => EF,
      k: () => VF,
      m: () => pF,
      p: () => uF,
      s: () => HF,
      u: () => ZF
    });
    const EF = "controllerActionHintChanged",
      VF = "controllerActionWheelHintChanged",
      UF = "controllerOpenChat",
      ZF = "controllerSneakToggledChanged",
      pF = "controllerAttackLatchedChanged",
      uF = "controllerDropStackHoldChanged",
      HF = "controllerPickBlockHintChanged"
  },
  12721: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      e: () => UF,
      f: () => uF,
      i: () => pF
    });
    var EF = yF(1920),
      VF = yF(1867);
    const UF = "controllerInventoryCursorChanged",
      ZF = {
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
      pF = () => {
        var FF, LF;
        return (0, EF.g)(UF, null !== (FF = null === (LF = (0, VF.d)()) || void 0 === LF ? void 0 : LF.getInventoryCursorState()) && void 0 !== FF ? FF : ZF)
      },
      uF = () => {
        var FF, LF;
        return null !== (FF = null === (LF = (0, VF.d)()) || void 0 === LF ? void 0 : LF.isPadSteppingSlots()) && void 0 !== FF && FF
      }
  },
  12717: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      g: () => pF,
      i: () => uF,
      l: () => ZF,
      n: () => UF,
      q: () => NF,
      u: () => rF
    });
    let EF = null;
    const VF = new Set,
      UF = FF => (EF = FF, () => {
        if (EF === FF) {
          EF = null;
          for (const FF of VF) FF()
        }
      }),
      ZF = FF => (VF.add(FF), () => {
        VF.delete(FF)
      }),
      pF = () => EF,
      uF = () => null !== EF;
    let HF = null;
    const NF = FF => {
        HF = FF
      },
      rF = () => {
        const FF = HF;
        return HF = null, FF
      },
      AF = (FF, LF) => {
        var yF, EF;
        return null !== (yF = null !== (EF = FF.find((FF => FF.element === LF))) && void 0 !== EF ? EF : FF.find((FF => FF.element.contains(LF)))) && void 0 !== yF ? yF : null
      }
  },
  12728: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => ZF
    });
    var EF = yF(70);
    const VF = new WeakMap,
      UF = FF => {
        var LF, yF;
        return null !== (LF = null === (yF = VF.get(FF)) || void 0 === yF ? void 0 : yF.current) && void 0 !== LF ? LF : null
      },
      ZF = (FF, LF) => {
        const yF = (0, EF.useRef)(LF);
        yF.current = LF;
        const UF = (0, EF.useRef)(null);
        (0, EF.useEffect)((() => {
          const LF = FF.current,
            EF = UF.current;
          LF !== EF && (EF && VF.get(EF) === yF && VF.delete(EF), UF.current = LF, LF && VF.set(LF, yF))
        })), (0, EF.useEffect)((() => () => {
          const FF = UF.current;
          FF && VF.get(FF) === yF && VF.delete(FF), UF.current = null
        }), [])
      }
  },
  12916: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => uF,
      i: () => pF
    });
    yF(22);
    var EF = yF(2633),
      VF = yF(1867),
      UF = yF(1842);
    const ZF = FF => {
        var LF, yF;
        return (0, UF.m)() && null !== (LF = null === (yF = (0, VF.d)()) || void 0 === yF ? void 0 : yF.getGlyphForNoaAction(FF)) && void 0 !== LF ? LF : null
      },
      pF = "controllerGlyph:",
      uF = FF => FF.startsWith(pF);
    UF.e, EF.d, EF.b
  },
  12210: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => uF,
      e: () => UF
    });
    const EF = (FF, LF) => {
        var yF, EF;
        return null !== (yF = FF && (null === (EF = Object.getOwnPropertyDescriptor(FF, LF)) || void 0 === EF ? void 0 : EF.get)) && void 0 !== yF ? yF : null
      },
      VF = FF => {
        const LF = FF.vendorName;
        return "string" === typeof LF ? LF : void 0
      },
      UF = FF => {
        const LF = FF;
        return {
          index: LF.index,
          id: LF.id,
          connected: LF.connected,
          mapping: LF.mapping,
          buttons: Array.from(LF.buttons, (FF => ({
            pressed: FF.pressed,
            value: FF.value
          }))),
          axes: Array.from(LF.axes),
          vendorName: VF(FF)
        }
      },
      ZF = ((FF, LF) => {
        const yF = EF(FF, "index"),
          UF = EF(FF, "id"),
          ZF = EF(FF, "connected"),
          pF = EF(FF, "mapping"),
          uF = EF(FF, "buttons"),
          HF = EF(FF, "axes"),
          NF = EF(LF, "pressed"),
          rF = EF(LF, "value");
        return yF && UF && ZF && pF && uF && HF && NF && rF ? FF => {
          const LF = uF.call(FF),
            EF = HF.call(FF),
            AF = {
              index: Number(yF.call(FF)),
              id: String(UF.call(FF)),
              connected: !0 === ZF.call(FF),
              mapping: String(pF.call(FF)),
              buttons: [],
              axes: [],
              vendorName: VF(FF)
            };
          for (let yF = 0; yF < LF.length; yF++) AF.buttons.push({
            pressed: !0 === NF.call(LF[yF]),
            value: Number(rF.call(LF[yF]))
          });
          for (let yF = 0; yF < EF.length; yF++) AF.axes.push(Number(EF[yF]));
          return AF
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      pF = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      uF = () => pF ? pF.call(navigator) : []
  },
  12208: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => EF,
      g: () => UF,
      k: () => VF
    });
    const EF = {
        min: .1,
        max: .3
      },
      VF = 1e3,
      UF = 100;
    class ZF {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(FF, LF) {
        const yF = null === this.lastMs ? 0 : Math.min(Math.max(0, LF - this.lastMs), UF);
        this.lastMs = LF;
        const ZF = Math.hypot(FF.x, FF.y);
        if (ZF >= EF.max) return this.anchor = null, void(this.returning = !0);
        ZF >= EF.min || (this.returning = !1);
        const pF = this.anchor;
        if (!pF || Math.hypot(FF.x - pF.x, FF.y - pF.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: FF.x,
          y: FF.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += yF, this.steadyMs < VF) return;
        const uF = Math.max(ZF, Math.hypot(pF.x, pF.y));
        uF < EF.min ? this.deadzone = 0 : this.returning && (this.deadzone = uF + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(FF) {
        return Math.hypot(FF.x, FF.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : FF
      }
    }
  },
  12218: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = FF => ({
        pressed: FF,
        value: FF ? 1 : 0
      }),
      VF = FF => {
        const LF = LF => {
            var yF;
            return null !== (yF = FF.buttons[LF]) && void 0 !== yF ? yF : EF(!1)
          },
          yF = LF => {
            var yF;
            return null !== (yF = FF.axes[LF]) && void 0 !== yF ? yF : 0
          },
          VF = FF.axes.length > 9,
          UF = VF ? (FF => {
            const LF = 0 !== FF;
            return {
              up: LF && (FF >= -1 && FF < -.7 || FF >= .95 && FF <= 1),
              right: LF && FF >= -.75 && FF < -.1,
              down: LF && FF >= -.2 && FF < .45,
              left: LF && FF >= .4 && FF <= 1
            }
          })(yF(9)) : {
            up: yF(5) < -.5,
            down: yF(5) > .5,
            left: yF(4) < -.5,
            right: yF(4) > .5
          };
        return {
          ...FF,
          mapping: "standard",
          buttons: [LF(1), LF(2), LF(0), LF(3), LF(4), LF(5), LF(6), LF(7), LF(8), LF(9), LF(10), LF(11), EF(UF.up), EF(UF.down), EF(UF.left), EF(UF.right), LF(12)],
          axes: [yF(0), yF(1), yF(2), yF(VF ? 5 : 3)]
        }
      }
  },
  12865: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      i: () => ZF,
      l: () => UF,
      n: () => EF,
      r: () => pF,
      t: () => HF,
      v: () => NF
    });
    const EF = "controllerActionWheelOpen",
      VF = "controllerActionWheelAim",
      UF = "controllerActionWheelCommit",
      ZF = "controllerActionWheelClose",
      pF = "controllerActionWheelPick";
    let uF = !1;
    const HF = () => uF,
      NF = FF => {
        uF = FF
      }
  },
  12863: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => VF
    });
    let EF = 0;
    const VF = () => {
        EF++
      },
      UF = () => EF
  },
  12740: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      e: () => VF,
      h: () => ZF,
      j: () => UF,
      m: () => EF,
      o: () => HF
    });
    const EF = "controllerQuickChatWheelOpen",
      VF = "controllerQuickChatWheelAim",
      UF = "controllerQuickChatWheelCommit",
      ZF = "controllerQuickChatWheelClose";
    let pF = !1;
    const uF = () => pF,
      HF = FF => {
        pF = FF
      }
  },
  12905: (FF, LF, yF) => {
    function EF(FF, LF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(LF * FF.length))]
    }

    function VF(FF) {
      return FF.toFixed(1)
    }
    yF.d(LF, {
      b: () => VF,
      f: () => EF
    })
  },
  12889: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => JF,
      D: () => kF,
      H: () => CF,
      d: () => eF,
      e: () => GF,
      h: () => MF,
      k: () => WF,
      l: () => bF,
      m: () => nF,
      q: () => DF,
      s: () => qF,
      v: () => vF,
      z: () => QF
    });
    var EF = yF(22),
      VF = yF(12898),
      UF = yF(12905),
      ZF = yF(1669);
    const pF = 40;
    let uF = !1,
      HF = null,
      NF = null,
      rF = 0;

    function AF() {
      let FF = 0;
      return LF => {
        FF >= pF || (FF++, (0, ZF.i)("frame", `${LF} at ${(0,UF.b)(performance.now())} ms${FF===pF?" (last of these lines)":""}`))
      }
    }

    function CF() {
      if (rF = 0, uF) return;
      uF = !0, document.hidden && (HF = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (HF = performance.now(), NF = null) : NF = performance.now()
      }));
      const FF = AF();
      EF.j.subscribe("cameraZoomSet", (LF => {
        0 === rF && LF > 0 ? FF(`zoom left first person (to ${LF.toFixed(1)})`) : rF > 0 && 0 === LF && FF("zoom back to first person"), rF = LF
      }));
      const LF = AF(),
        yF = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [VF, UF] of Object.entries(yF)) EF.j.subscribe(VF, (() => {
        LF(`emote wheel asked for (${UF})`)
      }))
    }

    function JF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `${FF} prewarm ${LF} after ${Math.round(yF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function GF(FF, LF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `chat effect prewarm scope ${FF}, worn in the room: [${LF.join(", ")}], at ${(0,UF.b)(performance.now())} ms`)
    }

    function eF(FF, LF, yF) {
      if ((0, ZF.o)("frame")) {
        const EF = "menu" === yF ? "for the menu's tiles" : "for a player present";
        (0, ZF.i)("frame", `chat effect prewarm drew ${FF} ${EF} after ${Math.round(LF)} ms, at ${(0,UF.b)(performance.now())} ms`)
      }
    }

    function bF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `emote wheel drawn closed (opacity ${yF}) ${FF} after ${Math.round(LF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function vF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `join wait prewarm ${FF} ${LF} after ${Math.round(yF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function QF(FF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `join wait prewarm off (${FF}), at ${(0,UF.b)(performance.now())} ms`)
    }

    function MF() {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,UF.b)(performance.now())} ms`)
    }
    const wF = 1e3,
      aF = 5e3,
      RF = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function qF(FF) {
      var LF;
      RF.watching && (RF.frames++, RF.longestMs = Math.max(RF.longestMs, FF), null !== (LF = tF) && void 0 !== LF && LF.tailOver && IF())
    }
    let gF = "unknown",
      fF = null,
      tF = null,
      XF = 0;

    function kF(FF) {
      gF = FF
    }

    function PF(FF) {
      return FF.join(",")
    }

    function nF(FF, LF) {
      fF = {
        atMs: performance.now(),
        by: FF,
        slots: PF(LF)
      }
    }

    function IF() {
      var FF;
      const LF = tF;
      if (null === LF) return;
      tF = null, null !== LF.timer && clearTimeout(LF.timer);
      const {
        longestMs: yF,
        frames: EF
      } = RF;
      RF.watching = !1;
      const VF = performance.now(),
        uF = null !== (FF = LF.closedMs) && void 0 !== FF ? FF : VF,
        HF = `to ${Math.round(VF-uF)} ms after its close ${Math.round(uF-LF.openedMs)} ms in`,
        NF = 0 === EF ? "no drawn frames counted" : `longest frame ${(0,UF.b)(yF)} ms of ${EF}`;
      XF++, (0, ZF.i)("frame", `${LF.text}; ${NF} ${HF}${XF===pF?" (last of these lines)":""}`)
    }

    function DF(FF, LF, yF) {
      if (null !== tF && null === tF.closedMs) return;
      if (IF(), !(0, ZF.o)("frame") || XF >= pF) return;
      const EF = performance.now(),
        uF = (0, VF.c)(),
        rF = [`emote wheel opened (${FF}) at ${(0,UF.b)(EF)} ms`];
      null === fF ? rF.push("never drawn before", null === uF ? "no render loss" : "a render loss before") : rF.push(`last drawn ${Math.round(EF-fF.atMs)} ms before (${fF.by})`, fF.slots === PF(LF) ? "slots same" : "slots changed", null !== uF && uF >= fF.atMs ? "a render loss since" : "no render loss since"), rF.push(yF ? "face drawn afresh" : "face same", function(FF) {
        return null === HF ? "page not hidden since the frame topic started" : null === NF ? `page hidden ${Math.round(FF-HF)} ms before, not shown since` : `page last hidden ${Math.round(FF-HF)} ms before (for ${Math.round(NF-HF)} ms)`
      }(EF), `backend ${gF}`), tF = {
        openedMs: EF,
        closedMs: null,
        tailOver: !1,
        text: rF.join(", "),
        timer: null
      }, RF.longestMs = 0, RF.frames = 0, RF.watching = !0
    }

    function WF(FF) {
      nF("open", FF);
      const LF = tF;
      null !== LF && null === LF.closedMs && (LF.closedMs = performance.now(), LF.timer = setTimeout((() => {
        LF.tailOver = !0, LF.timer = setTimeout(IF, aF)
      }), wF))
    }
  },
  12878: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF
    });
    var EF = yF(1591),
      VF = yF(2384),
      UF = yF(12210),
      ZF = yF(1874),
      pF = yF(12208),
      uF = yF(1882),
      HF = yF(12218),
      NF = yF(1167);
    const rF = 2e3,
      AF = 300,
      CF = .25,
      JF = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      GF = ["pointermove", "touchmove"];

    function eF() {
      let FF = performance.now();
      const LF = function(FF) {
          const LF = new Map,
            yF = (yF, EF, VF) => {
              var UF;
              if ("standard" === yF.mapping) return yF.axes.slice(0, 4);
              if (!(0, ZF.d)(yF, FF)) return [];
              const uF = `${EF}:${yF.id}`,
                HF = null !== (UF = LF.get(uF)) && void 0 !== UF ? UF : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return LF.set(uF, HF), yF.axes.slice(0, 4).map(((FF, LF) => {
                if (!HF.counts[LF]) {
                  var yF;
                  const EF = Math.abs(FF) <= CF ? null !== (yF = HF.sinceMs[LF]) && void 0 !== yF ? yF : VF : null;
                  HF.sinceMs[LF] = EF, HF.counts[LF] = null !== EF && VF - EF >= pF.k
                }
                return HF.counts[LF] ? FF : 0
              }))
            };
          return () => function(FF) {
            let LF = [];
            try {
              LF = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const yF = performance.now();
            for (const [EF, VF] of Array.from(LF).entries()) {
              if (!VF) continue;
              const LF = (0, UF.e)(VF),
                ZF = (0, uF.d)(LF) ? (0, HF.d)(LF) : LF,
                pF = FF(ZF, EF, yF);
              if (ZF.buttons.some((FF => FF.pressed)) || pF.some((FF => Math.abs(FF) > CF))) return !0
            }
            return !1
          }(yF)
        }((0, ZF.e)()),
        yF = new Set,
        eF = new Set,
        bF = LF => {
          FF = performance.now(), LF instanceof KeyboardEvent ? "keyup" === LF.type ? ("Meta" === LF.key && yF.clear(), yF.delete(LF.code)) : LF.metaKey || yF.add(LF.code) : "pointerdown" === LF.type ? eF.add(LF.pointerId) : "pointerup" !== LF.type && "pointercancel" !== LF.type || eF.delete(LF.pointerId)
        },
        vF = () => {
          yF.clear(), eF.clear()
        };
      for (const EF of JF) window.addEventListener(EF, bF, {
        capture: !0,
        passive: !0
      });
      const QF = GF.map((FF => (0, NF.e)(FF, bF)));
      return window.addEventListener("blur", vF), {
        pollMsUntilIdle: () => {
          const UF = performance.now();
          return (yF.size > 0 || eF.size > 0 || "visible" !== document.visibilityState || (0, VF.g)(document.activeElement) || LF()) && (FF = UF), Math.max(0, FF + ((0, EF.j)() ? AF : rF) - UF)
        },
        stop: () => {
          for (const FF of JF) window.removeEventListener(FF, bF, {
            capture: !0
          });
          for (const FF of QF) FF();
          window.removeEventListener("blur", vF)
        }
      }
    }
  },
  12810: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(12816),
      VF = yF(698),
      UF = yF(784);

    function ZF(FF) {
      var LF, yF;
      if ((0, VF.J)(FF)) return !0;
      const ZF = null !== (LF = null === (yF = UF.siteUsedData[UF.siteUsed]) || void 0 === yF ? void 0 : yF.adConfig.showRewardedAds) && void 0 !== LF && LF;
      for (const VF in FF) {
        const LF = FF[VF];
        if (null !== LF && void 0 !== LF && LF.items)
          for (const FF in LF.items)
            if ((0, EF.j)(LF.items[FF], ZF)) return !1
      }
      return !0
    }
  },
  12910: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);