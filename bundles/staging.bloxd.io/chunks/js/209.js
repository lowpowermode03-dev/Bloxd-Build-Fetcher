export const id = 209;
export const ids = [209];
export const modules = {
  12639: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => PE,
      d: () => eE,
      e: () => AE,
      g: () => ME,
      i: () => LE,
      j: () => cE
    });
    XE(86);
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(787),
      lE = XE(3291),
      UE = XE(1530),
      DE = XE(4976),
      qE = XE(12642),
      CE = XE(1412);

    function IE(EE) {
      return (0, qE.u)(EE, pE.o, qE.d, qE.g, qE.i)
    }

    function cE(EE) {
      const mE = [];
      for (let uE = 0; uE < pE.o; uE++) {
        var XE;
        mE.push(null !== (XE = EE[uE]) && void 0 !== XE ? XE : null)
      }
      return mE
    }

    function LE(EE) {
      return EE.findIndex((EE => null !== EE))
    }

    function ME(EE) {
      let {
        closed: mE,
        closedDrawing: XE,
        closedHighlight: uE,
        pad: pE = !1
      } = EE;
      return OE()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: pE,
        EmoteWheelOverlayClosed: mE,
        EmoteWheelOverlayClosedDrawing: mE && XE,
        EmoteWheelOverlayClosedHighlight: mE && uE
      })
    }

    function eE(EE) {
      return EE.flatMap((EE => {
        const mE = null !== EE ? (0, DE.e)("emote", EE) : null;
        return null !== mE ? [mE] : []
      }))
    }

    function AE(EE, mE, XE) {
      const uE = null !== mE ? EE[mE] : null;
      return null !== uE ? (0, lE.l)(uE).displayName : XE("emotes:pickEmote")
    }

    function PE(EE) {
      let {
        slots: mE,
        highlightedSlotIdx: XE,
        centreLabel: uE,
        onSelect: cE
      } = EE;
      const {
        t: LE
      } = (0, UE.F)();
      return (0, CE.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * qE.q + "rem",
          height: 2 * qE.q + "rem"
        },
        children: [(0, CE.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${qE.m} ${qE.m}`,
          children: [mE.map(((EE, mE) => (0, CE.jsx)("path", {
            d: IE(mE),
            className: OE()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: mE === XE,
              EmoteWheelWedgeDisabled: null === EE
            }),
            onClick: mE => {
              mE.stopPropagation(), null !== EE && (null === cE || void 0 === cE || cE(EE))
            },
            "aria-label": null !== EE ? (0, lE.l)(EE).displayName : LE("emotes:emptySlot")
          }, mE))), (0, CE.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: qE.d,
            cy: qE.d,
            r: qE.i
          }), (0, CE.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: qE.d,
            cy: qE.d,
            r: qE.g
          }), null !== XE && (0, CE.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: IE(XE)
          })]
        }), mE.map(((EE, mE) => {
          const uE = (0, qE.x)(mE, pE.o),
            lE = qE.c * Math.cos(uE),
            UE = qE.c * Math.sin(uE);
          return (0, CE.jsx)("div", {
            className: OE()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: mE === XE,
              EmoteWheelSlotIconDisabled: null === EE
            }),
            style: {
              left: `calc(50% + ${lE}rem)`,
              top: `calc(50% + ${UE}rem)`,
              backgroundImage: null !== EE ? `url(${(0,DE.e)("emote",EE)})` : void 0
            },
            "aria-hidden": !0
          }, mE)
        })), (0, CE.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: uE
        })]
      })
    }
  },
  12636: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => iE,
      e: () => zE,
      i: () => QE
    });
    var uE = XE(86),
      OE = XE(7001),
      pE = XE(1441),
      lE = XE(1979),
      UE = XE(33),
      DE = XE(6464),
      qE = XE(3291),
      CE = XE(787),
      IE = XE(2630),
      cE = XE(2682),
      LE = XE(1530),
      ME = XE(25),
      eE = XE(2200),
      AE = XE(12639),
      PE = XE(12650),
      oE = XE(12642),
      JE = XE(12658),
      TE = XE(12525),
      yE = XE(12667),
      bE = XE(4559),
      HE = XE(12670),
      hE = (XE(12706), XE(1412));
    let jE = null;

    function zE() {
      return null !== jE
    }

    function QE() {
      return "pad" === jE
    }

    function SE() {
      return "inGame" === ME.e.get("gameState") && !(0, eE.v)()
    }
    const iE = (0, uE.memo)((function() {
      const {
        t: EE
      } = (0, LE.F)(), {
        userContext: mE
      } = (0, pE.d)(), [XE, ME] = (0, uE.useState)(null), [QE, iE] = (0, uE.useState)(null), sE = (0, uE.useRef)(null), RE = (0, uE.useCallback)((EE => {
        sE.current = EE, iE(EE)
      }), []), BE = (0, uE.useRef)(0), fE = (0, uE.useRef)(null), KE = (0, uE.useRef)({
        x: 0,
        y: 0
      }), gE = (0, uE.useRef)(null), [WE, xE] = (0, uE.useState)(0), NE = (0, uE.useMemo)((() => {
        const EE = (0, bE.v)(mE);
        return (0, AE.j)(EE)
      }), [mE, WE, mE.getOwnedCosmeticPacks(), mE.dailyDrop]), {
        keptInPlace: FE,
        closedDrawing: wE,
        closedHighlightSlotIdx: GE,
        faceKey: vE,
        noteOpen: nE,
        noteClose: VE
      } = (0, HE.i)(NE, zE);
      (0, cE.e)("cosmeticsUpdated", (EE => {
        EE.some((EE => EE.local && "emote" === EE.Vm)) && xE((EE => EE + 1))
      }));
      const YE = (0, uE.useRef)(!1),
        kE = (0, uE.useCallback)((function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === EE && (0, JE.f)(), YE.current = mE, nE(EE), KE.current = {
            x: 0,
            y: 0
          }, RE(null), ME(EE)
        }), [RE, nE]),
        rE = (0, uE.useCallback)((() => {
          VE(), ME(null), RE(null), KE.current = {
            x: 0,
            y: 0
          }
        }), [RE, VE]),
        ZE = (0, uE.useCallback)((EE => {
          if (Date.now() < BE.current) return;
          const mE = (0, qE.l)(EE),
            XE = !!mE.holdUntilMove,
            uE = XE ? 600 : Math.ceil(1e3 * mE.animation.animation_length / qE.e) + 200;
          BE.current = Date.now() + uE, fE.current = EE, IE.gameBridge.send("playEmote", EE), IE.gameBridge.send("applyTemporaryThirdPerson", XE ? {} : {
            durationMs: uE
          })
        }), []);
      (0, lE.c)("requestToggleEmoteWheel", (() => {
        null === XE ? SE() && kE("click") : rE()
      })), (0, lE.c)("requestEmoteWheelHoldOpen", (() => {
        null === XE && SE() && kE((0, PE.c)() ? "hold" : "click")
      })), (0, lE.c)("requestEmoteWheelPadOpen", (EE => {
        null !== XE || !SE() || (0, TE.d)() || (0, yE.s)() || kE("pad", EE)
      })), (0, lE.c)("requestEmoteRepeatLast", (() => {
        if (null !== XE || !SE() || (0, TE.d)() || (0, yE.s)()) return;
        const EE = fE.current;
        null !== EE && NE.includes(EE) ? ZE(EE) : kE("pad", !0)
      }));
      const dE = () => {
        const EE = sE.current,
          mE = null !== EE ? NE[EE] : null;
        null !== mE && "pad" === XE && Date.now() < BE.current || (rE(), null !== mE && ZE(mE))
      };
      (0, lE.c)("emoteWheelPadAim", (EE => {
        if ("pad" !== XE) return;
        const mE = (0, oE.F)(EE, CE.o, sE.current);
        RE(null !== mE && null !== NE[mE] ? mE : null)
      })), (0, lE.c)("requestEmoteWheelPadCommit", (EE => {
        "pad" !== XE || EE && YE.current || dE()
      })), (0, lE.c)("appManagerUpdated|activeInputDevice", (EE => {
        null !== XE && "pad" === XE !== ("gamepad" === EE) && rE()
      })), (0, uE.useLayoutEffect)((() => (jE = XE, (0, DE.u)("emoteWheel", "pad" === XE), UE.n.DI(DE.n), () => {
        jE = null, (0, DE.u)("emoteWheel", !1), UE.n.DI(DE.n)
      })), [XE]), (0, lE.c)("requestEmoteWheelHoldRelease", (() => {
        "hold" === XE && dE()
      })), (0, lE.c)("requestEmoteWheelClose", (() => {
        null !== XE && rE()
      })), (0, lE.c)("appManagerUpdated|gameState", (EE => {
        "inGame" !== EE && rE()
      })), (0, lE.c)("appManagerUpdated|menuStack", (() => {
        (0, eE.v)() && rE()
      })), (0, lE.c)("pointerLockUpdate", (EE => {
        EE || "hold" !== XE || rE()
      })), (0, uE.useEffect)((() => {
        if (null === XE) return;
        const EE = EE => {
          "Escape" === EE.key && (EE.stopImmediatePropagation(), EE.preventDefault(), rE())
        };
        return document.addEventListener("keydown", EE, !0), () => {
          document.removeEventListener("keydown", EE, !0)
        }
      }), [XE, rE]), (0, OE.c)(!0, "click" === XE, "EmoteWheelOverlay"), (0, uE.useEffect)((() => {
        if ("hold" === XE) return IE.gameBridge.send("holdEmoteWheel", !0), () => {
          IE.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [XE]), (0, uE.useEffect)((() => {
        if ("hold" !== XE) return;
        const EE = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          mE = oE.q * EE,
          uE = oE.n * EE,
          OE = EE => {
            let XE = KE.current.x + EE.movementX,
              OE = KE.current.y + EE.movementY;
            const pE = Math.hypot(XE, OE);
            if (pE > mE) {
              const EE = mE / pE;
              XE *= EE, OE *= EE
            }
            KE.current = {
              x: XE,
              y: OE
            }, RE(function(EE, mE, XE, uE) {
              if (Math.hypot(EE, mE) < XE) return null;
              const OE = (0, oE.w)(EE, mE, CE.o);
              return null === uE[OE] ? null : OE
            }(XE, OE, uE, NE))
          };
        return document.addEventListener("mousemove", OE), () => {
          document.removeEventListener("mousemove", OE)
        }
      }), [XE, NE, RE]);
      const aE = null === XE,
        tE = !aE || FE;
      if ((0, uE.useLayoutEffect)((() => {
          var EE;
          null === (EE = gE.current) || void 0 === EE || EE.toggleAttribute("inert", aE)
        }), [aE, tE]), !tE) return null;
      const Em = aE ? GE : "hold" === XE || "pad" === XE ? QE : null,
        mm = (0, AE.e)(NE, aE ? GE : QE, EE);
      return (0, hE.jsx)("div", {
        ref: gE,
        className: (0, AE.g)({
          closed: aE,
          closedDrawing: wE,
          closedHighlight: null !== GE,
          pad: "pad" === XE
        }),
        "aria-hidden": !!aE || void 0,
        onMouseDown: aE ? void 0 : EE => {
          EE.target === EE.currentTarget && rE()
        },
        children: (0, hE.jsx)(AE.b, {
          slots: NE,
          highlightedSlotIdx: Em,
          centreLabel: mm,
          onSelect: aE ? void 0 : EE => {
            rE(), ZE(EE)
          }
        }, vE)
      })
    }))
  },
  12572: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      g: () => pE
    });
    var uE = XE(2614);
    const OE = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      pE = EE => "string" === typeof EE.icon && "" !== EE.icon && "string" === typeof EE.keycode && OE.test(EE.keycode),
      lE = EE => "Space" === EE ? "_" : uE.h[EE]
  },
  12650: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(25);

    function OE() {
      return !uE.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12680: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      f: () => eE,
      j: () => ME,
      k: () => JE,
      m: () => AE,
      q: () => oE,
      t: () => PE
    });
    var uE = XE(86),
      OE = XE(4256),
      pE = XE(33),
      lE = XE(25),
      UE = XE(12689),
      DE = XE(12676),
      qE = XE(962),
      CE = XE(4950);
    const IE = 2e3,
      cE = 2,
      LE = 8;

    function ME(EE, mE) {
      let {
        lowPriority: XE = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uE = EE.map((EE => {
        const mE = new Image;
        return XE && (mE.fetchPriority = "low"), mE.src = EE, mE.decode().catch((() => {}))
      }));
      return new Promise((EE => {
        const XE = setTimeout((() => {
          EE("timed out")
        }), mE);
        Promise.all(uE).then((() => {
          clearTimeout(XE), EE("decoded")
        }))
      }))
    }

    function eE(EE) {
      let mE = 0,
        XE = 0;
      const uE = () => {
        mE++, mE > cE ? EE() : XE = requestAnimationFrame(uE)
      };
      return XE = requestAnimationFrame(uE), () => {
        cancelAnimationFrame(XE)
      }
    }

    function AE(EE) {
      let mE = () => {};
      const XE = () => {
        mE = (0, qE.g)((mE => {
          mE.timeRemaining() < LE ? XE() : EE()
        }))
      };
      return XE(), () => {
        mE()
      }
    }

    function PE(EE, mE) {
      let XE = () => {},
        uE = null;
      const OE = () => {
        XE = EE((() => {
          const EE = (0, CE.g)();
          null !== EE ? (uE = EE, mE(EE)) : XE = (0, CE.t)(OE)
        }))
      };
      return OE(), () => {
        var EE;
        XE(), null === (EE = uE) || void 0 === EE || EE()
      }
    }

    function oE(EE, mE) {
      return PE((mE => function(EE, mE) {
        let XE, uE = !1,
          OE = () => {};
        const pE = () => {
          if (uE) return;
          const lE = EE.pollMsUntilIdle();
          lE > 0 ? XE = setTimeout(pE, lE) : OE = (0, qE.g)((XE => {
            uE || (XE.timeRemaining() < LE || EE.pollMsUntilIdle() > 0 ? pE() : mE())
          }))
        };
        return pE(), () => {
          uE = !0, clearTimeout(XE), OE()
        }
      }(EE, mE)), mE)
    }

    function JE(EE, mE) {
      let {
        drawsOnShow: XE = !1,
        keepsWatching: qE = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const CE = XE || qE,
        IE = (0, OE.h)(),
        [cE, LE] = (0, uE.useState)((() => IE.shown || !CE && lE.e.get("isAppSkipped"))),
        [ME, AE] = (0, uE.useState)(!1);
      return (0, uE.useEffect)((() => {
        if (cE) return;
        let XE, uE = !1,
          OE = () => {},
          ME = performance.now(),
          PE = () => {},
          JE = !CE,
          TE = null,
          yE = null,
          bE = !1,
          HE = null,
          hE = () => {};
        const jE = () => {
            var EE;
            hE(), null === (EE = HE) || void 0 === EE || EE.stop(), HE = null
          },
          zE = mE => {
            uE || (uE = !0, jE(), LE(!0), (0, UE.y)(EE, mE, performance.now() - ME))
          },
          QE = CE ? () => {} : IE.whenShown((() => {
            zE("cut short as the in-game UI showed")
          })),
          SE = pE.n.subscribe("appManagerUpdated|isAppSkipped", (mE => {
            if (mE && JE && qE && null !== yE) XE = yE, JE = !1, bE = !0, OE(), OE = () => {}, jE(), hE = () => {}, AE(!0), TE = XE, (0, UE.y)(EE, "paused by a full-screen prompt", performance.now() - ME);
            else if (mE && JE) zE("cut short by a full-screen prompt");
            else if (!mE && null !== TE) {
              const EE = TE;
              TE = null, EE()
            }
            var XE
          }));
        return JE && lE.e.get("isAppSkipped") && zE("cut short by a full-screen prompt"), uE || mE({
          over: () => uE,
          paused: () => bE,
          afterFrames: EE => {
            bE || (OE = eE((() => {
              uE || bE || EE()
            })))
          },
          whenShown: EE => {
            const mE = () => {
              uE || (JE = !0, bE ? (bE = !1, EE(), AE(!1)) : (ME = performance.now(), EE()))
            };
            qE && (yE = mE), PE = IE.whenShown((() => {
              lE.e.get("isAppSkipped") ? TE = mE : mE()
            }))
          },
          whenIdle: EE => {
            bE || (hE = oE(HE ??= (0, DE.d)(), (mE => {
              uE || bE ? mE() : EE(mE)
            })))
          },
          after: (EE, mE) => {
            XE = setTimeout((() => {
              uE || mE()
            }), EE)
          },
          finish: zE
        }), () => {
          uE = !0, clearTimeout(XE), OE(), jE(), QE(), PE(), pE.n.unsubscribe(SE)
        }
      }), []), !cE && !ME
    }
  },
  12642: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => cE,
      F: () => LE,
      c: () => pE,
      d: () => UE,
      g: () => qE,
      i: () => DE,
      m: () => lE,
      n: () => OE,
      q: () => uE,
      u: () => ME,
      w: () => IE,
      x: () => CE
    });
    const uE = 14,
      OE = 6,
      pE = (uE + OE) / 2,
      lE = 200,
      UE = lE / 2,
      DE = lE / 2 - 1,
      qE = OE / uE * (lE / 2),
      CE = (EE, mE) => -Math.PI / 2 + 2 * EE * Math.PI / mE,
      IE = (EE, mE, XE) => {
        const uE = 2 * Math.PI / XE;
        return (Math.round((Math.atan2(mE, EE) + Math.PI / 2) / uE) % XE + XE) % XE
      },
      cE = .5,
      LE = (EE, mE, XE) => Math.hypot(EE.x, EE.y) < cE ? XE : IE(EE.x, EE.y, mE),
      ME = (EE, mE, XE, uE, OE) => {
        const pE = Math.PI / mE,
          lE = CE(EE, mE),
          UE = lE - pE,
          DE = lE + pE,
          qE = (EE, mE) => `${XE+EE*Math.cos(mE)} ${XE+EE*Math.sin(mE)}`;
        return [`M ${qE(uE,UE)}`, `L ${qE(OE,UE)}`, `A ${OE} ${OE} 0 0 1 ${qE(OE,DE)}`, `L ${qE(uE,DE)}`, `A ${uE} ${uE} 0 0 0 ${qE(uE,UE)}`, "Z"].join(" ")
      }
  },
  12670: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      f: () => LE,
      i: () => ME
    });
    var uE = XE(86),
      OE = XE(25),
      pE = XE(12676),
      lE = XE(12680),
      UE = XE(4950),
      DE = XE(12639),
      qE = XE(12689),
      CE = XE(1726);
    const IE = 150,
      cE = 1e3;

    function LE() {
      const EE = (0, CE.g)("wheelClosedDraw");
      return "zero" === EE || "off" === EE ? EE : "nearZero"
    }

    function ME(EE, mE) {
      const [XE, CE] = (0, uE.useState)(!1), [ME, eE] = (0, uE.useState)(!1), [AE, PE] = (0, uE.useState)(null), [oE, JE] = (0, uE.useState)(0), TE = (0, uE.useRef)(null), yE = (0, uE.useRef)(EE);
      yE.current = EE;
      const bE = (0, uE.useRef)(mE);
      bE.current = mE;
      const HE = (0, uE.useRef)(!1),
        hE = (0, uE.useCallback)((() => {
          HE.current && (HE.current = !1, (0, qE.j)(yE.current))
        }), []);
      (0, uE.useEffect)((() => hE), [hE]);
      const jE = (0, uE.useCallback)((EE => {
        const mE = TE.current;
        HE.current = !0, (0, qE.n)(EE, yE.current, null !== mE), null !== mE && (mE(), JE((EE => EE + 1))), CE(!0)
      }), []);
      return (0, uE.useEffect)((() => {
        const EE = LE();
        if ("off" === EE) return void(0, qE.g)();
        const mE = "nearZero" === EE,
          XE = mE ? "closed draw" : "closed raster at opacity 0",
          uE = (0, pE.d)(),
          ME = performance.now();
        let AE, oE = !1,
          JE = () => {},
          HE = () => {};
        const hE = () => {
            JE(), HE(), clearTimeout(AE)
          },
          jE = EE => {
            oE = !0, uE.stop(), (0, qE.k)(EE, performance.now() - ME, mE ? .004 : 0)
          },
          zE = EE => {
            JE = (0, lE.q)(uE, (mE => {
              if (bE.current() || OE.e.get("isAppSkipped")) return mE(), void(AE = setTimeout((() => {
                zE(EE)
              }), cE));
              EE(mE)
            }))
          },
          QE = () => {
            zE((EE => {
              if ((0, UE.m)("emote wheel highlight")) return EE(), void jE("its highlight drawn in the join's waits");
              const uE = (0, DE.i)(yE.current);
              if (uE < 0) return EE(), void jE("with no emote to highlight");
              const OE = () => {
                TE.current = null, PE(null), eE(!1)
              };
              TE.current = () => {
                hE(), OE(), QE()
              }, eE(mE), PE(uE);
              const pE = (0, UE.n)("emote wheel highlight");
              HE = (0, lE.f)((() => {
                AE = setTimeout((() => {
                  OE(), (0, qE.m)(XE, yE.current), mE && pE(), EE(), jE("with its highlight")
                }), IE)
              }))
            }))
          };
        return zE((EE => {
          CE(!0), eE(mE);
          const uE = (0, UE.n)("emote wheel closed");
          HE = (0, lE.f)((() => {
            eE(!1), (0, qE.m)(XE, yE.current), mE && uE(), EE(), (0, UE.m)("emote wheel highlight") ? jE("its highlight drawn in the join's waits") : (0, lE.j)((0, DE.d)(yE.current), lE.e).then((() => {
              oE || QE()
            }))
          }))
        })), () => {
          oE = !0, hE(), uE.stop(), TE.current = null
        }
      }), []), {
        keptInPlace: XE,
        closedDrawing: ME,
        closedHighlightSlotIdx: AE,
        faceKey: oE,
        noteOpen: jE,
        noteClose: hE
      }
    }
  },
  12726: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE
    });
    var uE = XE(86),
      OE = XE(12604),
      pE = XE(4247);

    function lE() {
      const EE = (0, pE.l)("shopInfo"),
        [, mE] = (0, uE.useState)((() => (0, OE.e)(EE)));
      return (0, pE.h)("shopInfo", (EE => {
        mE((0, OE.e)(EE))
      })), !(0, OE.e)(EE)
    }
  },
  12564: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => lE,
      i: () => UE,
      m: () => OE
    });
    var uE = XE(12572);
    const OE = EE => {
        const mE = [];
        EE.holdingGun && mE.push({
          kind: "reload"
        }), EE.touchscreenActionButton && mE.push({
          kind: "touchButton",
          label: EE.touchscreenActionButton
        });
        for (const pE of null !== (XE = null === (OE = EE.customButtons) || void 0 === OE ? void 0 : OE.filter(uE.g)) && void 0 !== XE ? XE : []) {
          var XE, OE;
          mE.push({
            kind: "customButton",
            id: pE.id,
            icon: pE.icon,
            description: pE.description
          })
        }
        return mE
      },
      pE = EE => EE.length >= 2,
      lE = EE => "specialAction" !== EE.kind,
      UE = (EE, mE) => {
        if (null === EE || null === mE) return EE === mE;
        if (EE.kind !== mE.kind) return !1;
        switch (EE.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return EE.action === mE.action;
          case "customButton":
            return EE.id === mE.id && EE.icon === mE.icon;
          case "touchButton":
            return EE.label === mE.label
        }
      }
  },
  12562: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      e: () => LE,
      h: () => IE,
      j: () => ME
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(1979),
      lE = XE(12564),
      UE = XE(12580);
    let DE = null;
    const qE = () => DE,
      CE = EE => {
        (0, lE.i)(DE, EE) || (DE = EE, OE.n.DI(UE.f, DE))
      },
      IE = () => {
        const [EE, mE] = (0, uE.useState)(qE);
        return (0, pE.c)(UE.f, mE), EE
      };
    let cE = !1;
    const LE = EE => {
        EE !== cE && (cE = EE, OE.n.DI(UE.g, EE))
      },
      ME = () => {
        const [EE, mE] = (0, uE.useState)(cE);
        return (0, pE.c)(UE.g, mE), EE
      }
  },
  12580: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => uE,
      g: () => OE,
      j: () => UE,
      n: () => DE,
      r: () => qE,
      t: () => lE
    });
    const uE = "controllerActionHintChanged",
      OE = "controllerActionWheelHintChanged",
      pE = "controllerOpenChat",
      lE = "controllerSneakToggledChanged",
      UE = "controllerAttackLatchedChanged",
      DE = "controllerDropStackHoldChanged",
      qE = "controllerPickBlockHintChanged"
  },
  12504: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => pE,
      g: () => DE,
      j: () => UE
    });
    var uE = XE(1979),
      OE = XE(1931);
    const pE = "controllerInventoryCursorChanged",
      lE = {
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
      UE = () => {
        var EE, mE;
        return (0, uE.f)(pE, null !== (EE = null === (mE = (0, OE.h)()) || void 0 === mE ? void 0 : mE.getInventoryCursorState()) && void 0 !== EE ? EE : lE)
      },
      DE = () => {
        var EE, mE;
        return null !== (EE = null === (mE = (0, OE.h)()) || void 0 === mE ? void 0 : mE.isPadSteppingSlots()) && void 0 !== EE && EE
      }
  },
  12502: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      e: () => UE,
      i: () => DE,
      l: () => lE,
      n: () => pE,
      q: () => CE,
      s: () => IE
    });
    let uE = null;
    const OE = new Set,
      pE = EE => (uE = EE, () => {
        if (uE === EE) {
          uE = null;
          for (const EE of OE) EE()
        }
      }),
      lE = EE => (OE.add(EE), () => {
        OE.delete(EE)
      }),
      UE = () => uE,
      DE = () => null !== uE;
    let qE = null;
    const CE = EE => {
        qE = EE
      },
      IE = () => {
        const EE = qE;
        return qE = null, EE
      },
      cE = (EE, mE) => {
        var XE, uE;
        return null !== (XE = null !== (uE = EE.find((EE => EE.element === mE))) && void 0 !== uE ? uE : EE.find((EE => EE.element.contains(mE)))) && void 0 !== XE ? XE : null
      }
  },
  12508: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      g: () => lE
    });
    var uE = XE(86);
    const OE = new WeakMap,
      pE = EE => {
        var mE, XE;
        return null !== (mE = null === (XE = OE.get(EE)) || void 0 === XE ? void 0 : XE.current) && void 0 !== mE ? mE : null
      },
      lE = (EE, mE) => {
        const XE = (0, uE.useRef)(mE);
        XE.current = mE;
        const pE = (0, uE.useRef)(null);
        (0, uE.useEffect)((() => {
          const mE = EE.current,
            uE = pE.current;
          mE !== uE && (uE && OE.get(uE) === XE && OE.delete(uE), pE.current = mE, mE && OE.set(mE, XE))
        })), (0, uE.useEffect)((() => () => {
          const EE = pE.current;
          EE && OE.get(EE) === XE && OE.delete(EE), pE.current = null
        }), [])
      }
  },
  12713: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      g: () => DE,
      i: () => UE
    });
    XE(33);
    var uE = XE(2628),
      OE = XE(1931),
      pE = XE(1912);
    const lE = EE => {
        var mE, XE;
        return (0, pE.k)() && null !== (mE = null === (XE = (0, OE.h)()) || void 0 === XE ? void 0 : XE.getGlyphForNoaAction(EE)) && void 0 !== mE ? mE : null
      },
      UE = "controllerGlyph:",
      DE = EE => EE.startsWith(UE);
    pE.d, uE.d, uE.b
  },
  11983: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      g: () => DE,
      i: () => pE
    });
    const uE = (EE, mE) => {
        var XE, uE;
        return null !== (XE = EE && (null === (uE = Object.getOwnPropertyDescriptor(EE, mE)) || void 0 === uE ? void 0 : uE.get)) && void 0 !== XE ? XE : null
      },
      OE = EE => {
        const mE = EE.vendorName;
        return "string" === typeof mE ? mE : void 0
      },
      pE = EE => {
        const mE = EE;
        return {
          index: mE.index,
          id: mE.id,
          connected: mE.connected,
          mapping: mE.mapping,
          buttons: Array.from(mE.buttons, (EE => ({
            pressed: EE.pressed,
            value: EE.value
          }))),
          axes: Array.from(mE.axes),
          vendorName: OE(EE)
        }
      },
      lE = ((EE, mE) => {
        const XE = uE(EE, "index"),
          pE = uE(EE, "id"),
          lE = uE(EE, "connected"),
          UE = uE(EE, "mapping"),
          DE = uE(EE, "buttons"),
          qE = uE(EE, "axes"),
          CE = uE(mE, "pressed"),
          IE = uE(mE, "value");
        return XE && pE && lE && UE && DE && qE && CE && IE ? EE => {
          const mE = DE.call(EE),
            uE = qE.call(EE),
            cE = {
              index: Number(XE.call(EE)),
              id: String(pE.call(EE)),
              connected: !0 === lE.call(EE),
              mapping: String(UE.call(EE)),
              buttons: [],
              axes: [],
              vendorName: OE(EE)
            };
          for (let XE = 0; XE < mE.length; XE++) cE.buttons.push({
            pressed: !0 === CE.call(mE[XE]),
            value: Number(IE.call(mE[XE]))
          });
          for (let XE = 0; XE < uE.length; XE++) cE.axes.push(Number(uE[XE]));
          return cE
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      UE = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      DE = () => UE ? UE.call(navigator) : []
  },
  11977: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => uE,
      l: () => pE,
      n: () => OE
    });
    const uE = {
        min: .1,
        max: .3
      },
      OE = 1e3,
      pE = 100;
    class lE {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(EE, mE) {
        const XE = null === this.lastMs ? 0 : Math.min(Math.max(0, mE - this.lastMs), pE);
        this.lastMs = mE;
        const lE = Math.hypot(EE.x, EE.y);
        if (lE >= uE.max) return this.anchor = null, void(this.returning = !0);
        lE >= uE.min || (this.returning = !1);
        const UE = this.anchor;
        if (!UE || Math.hypot(EE.x - UE.x, EE.y - UE.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: EE.x,
          y: EE.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += XE, this.steadyMs < OE) return;
        const DE = Math.max(lE, Math.hypot(UE.x, UE.y));
        DE < uE.min ? this.deadzone = 0 : this.returning && (this.deadzone = DE + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(EE) {
        return Math.hypot(EE.x, EE.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : EE
      }
    }
  },
  11988: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    const uE = EE => ({
        pressed: EE,
        value: EE ? 1 : 0
      }),
      OE = EE => {
        const mE = mE => {
            var XE;
            return null !== (XE = EE.buttons[mE]) && void 0 !== XE ? XE : uE(!1)
          },
          XE = mE => {
            var XE;
            return null !== (XE = EE.axes[mE]) && void 0 !== XE ? XE : 0
          },
          OE = EE.axes.length > 9,
          pE = OE ? (EE => {
            const mE = 0 !== EE;
            return {
              up: mE && (EE >= -1 && EE < -.7 || EE >= .95 && EE <= 1),
              right: mE && EE >= -.75 && EE < -.1,
              down: mE && EE >= -.2 && EE < .45,
              left: mE && EE >= .4 && EE <= 1
            }
          })(XE(9)) : {
            up: XE(5) < -.5,
            down: XE(5) > .5,
            left: XE(4) < -.5,
            right: XE(4) > .5
          };
        return {
          ...EE,
          mapping: "standard",
          buttons: [mE(1), mE(2), mE(0), mE(3), mE(4), mE(5), mE(6), mE(7), mE(8), mE(9), mE(10), mE(11), uE(pE.up), uE(pE.down), uE(pE.left), uE(pE.right), mE(12)],
          axes: [XE(0), XE(1), XE(2), XE(OE ? 5 : 3)]
        }
      }
  },
  12529: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      h: () => OE
    });
    let uE = null;
    const OE = function(EE) {
        const mE = {
          cycle: EE,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return uE = mE, () => {
          uE === mE && (uE = null)
        }
      },
      pE = () => {
        var EE;
        return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
      }
  },
  12667: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      g: () => lE,
      i: () => pE,
      m: () => uE,
      p: () => UE,
      s: () => qE,
      u: () => CE
    });
    const uE = "controllerActionWheelOpen",
      OE = "controllerActionWheelAim",
      pE = "controllerActionWheelCommit",
      lE = "controllerActionWheelClose",
      UE = "controllerActionWheelPick";
    let DE = !1;
    const qE = () => DE,
      CE = EE => {
        DE = EE
      }
  },
  12658: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      f: () => OE
    });
    let uE = 0;
    const OE = () => {
        uE++
      },
      pE = () => uE
  },
  12525: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE,
      f: () => OE,
      i: () => lE,
      l: () => pE,
      o: () => uE,
      r: () => qE
    });
    const uE = "controllerQuickChatWheelOpen",
      OE = "controllerQuickChatWheelAim",
      pE = "controllerQuickChatWheelCommit",
      lE = "controllerQuickChatWheelClose";
    let UE = !1;
    const DE = () => UE,
      qE = EE => {
        UE = EE
      }
  },
  12701: (EE, mE, XE) => {
    function uE(EE, mE) {
      return 0 === EE.length ? 0 : EE[Math.min(EE.length - 1, Math.floor(mE * EE.length))]
    }

    function OE(EE) {
      return EE.toFixed(1)
    }
    XE.d(mE, {
      b: () => OE,
      e: () => uE
    })
  },
  12689: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => iE,
      D: () => LE,
      b: () => AE,
      f: () => eE,
      g: () => TE,
      j: () => KE,
      k: () => PE,
      m: () => RE,
      n: () => fE,
      p: () => hE,
      q: () => oE,
      u: () => JE,
      y: () => ME
    });
    var uE = XE(33),
      OE = XE(12698),
      pE = XE(12701),
      lE = XE(1726);
    const UE = 40;
    let DE = !1,
      qE = null,
      CE = null,
      IE = 0;

    function cE() {
      let EE = 0;
      return mE => {
        EE >= UE || (EE++, (0, lE.f)("frame", `${mE} at ${(0,pE.b)(performance.now())} ms${EE===UE?" (last of these lines)":""}`))
      }
    }

    function LE() {
      if (IE = 0, DE) return;
      DE = !0, document.hidden && (qE = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (qE = performance.now(), CE = null) : CE = performance.now()
      }));
      const EE = cE();
      uE.n.subscribe("cameraZoomSet", (mE => {
        0 === IE && mE > 0 ? EE(`zoom left first person (to ${mE.toFixed(1)})`) : IE > 0 && 0 === mE && EE("zoom back to first person"), IE = mE
      }));
      const mE = cE(),
        XE = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [OE, pE] of Object.entries(XE)) uE.n.subscribe(OE, (() => {
        mE(`emote wheel asked for (${pE})`)
      }))
    }

    function ME(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `${EE} prewarm ${mE} after ${Math.round(XE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function eE(EE, mE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `chat effect prewarm scope ${EE}, worn in the room: [${mE.join(", ")}], at ${(0,pE.b)(performance.now())} ms`)
    }

    function AE(EE, mE, XE) {
      if ((0, lE.k)("frame")) {
        const uE = "menu" === XE ? "for the menu's tiles" : "for a player present";
        (0, lE.f)("frame", `chat effect prewarm drew ${EE} ${uE} after ${Math.round(mE)} ms, at ${(0,pE.b)(performance.now())} ms`)
      }
    }

    function PE(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `emote wheel drawn closed (opacity ${XE}) ${EE} after ${Math.round(mE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function oE(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `join wait prewarm ${EE} ${mE} after ${Math.round(XE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function JE(EE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `join wait prewarm off (${EE}), at ${(0,pE.b)(performance.now())} ms`)
    }

    function TE() {
      (0, lE.k)("frame") && (0, lE.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,pE.b)(performance.now())} ms`)
    }
    const yE = 1e3,
      bE = 5e3,
      HE = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function hE(EE) {
      var mE;
      HE.watching && (HE.frames++, HE.longestMs = Math.max(HE.longestMs, EE), null !== (mE = QE) && void 0 !== mE && mE.tailOver && BE())
    }
    let jE = "unknown",
      zE = null,
      QE = null,
      SE = 0;

    function iE(EE) {
      jE = EE
    }

    function sE(EE) {
      return EE.join(",")
    }

    function RE(EE, mE) {
      zE = {
        atMs: performance.now(),
        by: EE,
        slots: sE(mE)
      }
    }

    function BE() {
      var EE;
      const mE = QE;
      if (null === mE) return;
      QE = null, null !== mE.timer && clearTimeout(mE.timer);
      const {
        longestMs: XE,
        frames: uE
      } = HE;
      HE.watching = !1;
      const OE = performance.now(),
        DE = null !== (EE = mE.closedMs) && void 0 !== EE ? EE : OE,
        qE = `to ${Math.round(OE-DE)} ms after its close ${Math.round(DE-mE.openedMs)} ms in`,
        CE = 0 === uE ? "no drawn frames counted" : `longest frame ${(0,pE.b)(XE)} ms of ${uE}`;
      SE++, (0, lE.f)("frame", `${mE.text}; ${CE} ${qE}${SE===UE?" (last of these lines)":""}`)
    }

    function fE(EE, mE, XE) {
      if (null !== QE && null === QE.closedMs) return;
      if (BE(), !(0, lE.k)("frame") || SE >= UE) return;
      const uE = performance.now(),
        DE = (0, OE.c)(),
        IE = [`emote wheel opened (${EE}) at ${(0,pE.b)(uE)} ms`];
      null === zE ? IE.push("never drawn before", null === DE ? "no render loss" : "a render loss before") : IE.push(`last drawn ${Math.round(uE-zE.atMs)} ms before (${zE.by})`, zE.slots === sE(mE) ? "slots same" : "slots changed", null !== DE && DE >= zE.atMs ? "a render loss since" : "no render loss since"), IE.push(XE ? "face drawn afresh" : "face same", function(EE) {
        return null === qE ? "page not hidden since the frame topic started" : null === CE ? `page hidden ${Math.round(EE-qE)} ms before, not shown since` : `page last hidden ${Math.round(EE-qE)} ms before (for ${Math.round(CE-qE)} ms)`
      }(uE), `backend ${jE}`), QE = {
        openedMs: uE,
        closedMs: null,
        tailOver: !1,
        text: IE.join(", "),
        timer: null
      }, HE.longestMs = 0, HE.frames = 0, HE.watching = !0
    }

    function KE(EE) {
      RE("open", EE);
      const mE = QE;
      null !== mE && null === mE.closedMs && (mE.closedMs = performance.now(), mE.timer = setTimeout((() => {
        mE.tailOver = !0, mE.timer = setTimeout(BE, bE)
      }), yE))
    }
  },
  12676: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => AE
    });
    var uE = XE(1649),
      OE = XE(2394),
      pE = XE(11983),
      lE = XE(1937),
      UE = XE(11977),
      DE = XE(1947),
      qE = XE(11988),
      CE = XE(1255);
    const IE = 2e3,
      cE = 300,
      LE = .25,
      ME = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      eE = ["pointermove", "touchmove"];

    function AE() {
      let EE = performance.now();
      const mE = function(EE) {
          const mE = new Map,
            XE = (XE, uE, OE) => {
              var pE;
              if ("standard" === XE.mapping) return XE.axes.slice(0, 4);
              if (!(0, lE.d)(XE, EE)) return [];
              const DE = `${uE}:${XE.id}`,
                qE = null !== (pE = mE.get(DE)) && void 0 !== pE ? pE : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return mE.set(DE, qE), XE.axes.slice(0, 4).map(((EE, mE) => {
                if (!qE.counts[mE]) {
                  var XE;
                  const uE = Math.abs(EE) <= LE ? null !== (XE = qE.sinceMs[mE]) && void 0 !== XE ? XE : OE : null;
                  qE.sinceMs[mE] = uE, qE.counts[mE] = null !== uE && OE - uE >= UE.n
                }
                return qE.counts[mE] ? EE : 0
              }))
            };
          return () => function(EE) {
            let mE = [];
            try {
              mE = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const XE = performance.now();
            for (const [uE, OE] of Array.from(mE).entries()) {
              if (!OE) continue;
              const mE = (0, pE.i)(OE),
                lE = (0, DE.g)(mE) ? (0, qE.d)(mE) : mE,
                UE = EE(lE, uE, XE);
              if (lE.buttons.some((EE => EE.pressed)) || UE.some((EE => Math.abs(EE) > LE))) return !0
            }
            return !1
          }(XE)
        }((0, lE.f)()),
        XE = new Set,
        AE = new Set,
        PE = mE => {
          EE = performance.now(), mE instanceof KeyboardEvent ? "keyup" === mE.type ? ("Meta" === mE.key && XE.clear(), XE.delete(mE.code)) : mE.metaKey || XE.add(mE.code) : "pointerdown" === mE.type ? AE.add(mE.pointerId) : "pointerup" !== mE.type && "pointercancel" !== mE.type || AE.delete(mE.pointerId)
        },
        oE = () => {
          XE.clear(), AE.clear()
        };
      for (const uE of ME) window.addEventListener(uE, PE, {
        capture: !0,
        passive: !0
      });
      const JE = eE.map((EE => (0, CE.b)(EE, PE)));
      return window.addEventListener("blur", oE), {
        pollMsUntilIdle: () => {
          const pE = performance.now();
          return (XE.size > 0 || AE.size > 0 || "visible" !== document.visibilityState || (0, OE.f)(document.activeElement) || mE()) && (EE = pE), Math.max(0, EE + ((0, uE.h)() ? cE : IE) - pE)
        },
        stop: () => {
          for (const EE of ME) window.removeEventListener(EE, PE, {
            capture: !0
          });
          for (const EE of JE) EE();
          window.removeEventListener("blur", oE)
        }
      }
    }
  },
  12604: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(12613),
      OE = XE(756),
      pE = XE(848);

    function lE(EE) {
      var mE, XE;
      if ((0, OE.H)(EE)) return !0;
      const lE = null !== (mE = null === (XE = pE.siteUsedData[pE.siteUsed]) || void 0 === XE ? void 0 : XE.adConfig.showRewardedAds) && void 0 !== mE && mE;
      for (const OE in EE) {
        const mE = EE[OE];
        if (null !== mE && void 0 !== mE && mE.items)
          for (const EE in mE.items)
            if ((0, uE.m)(mE.items[EE], lE)) return !1
      }
      return !0
    }
  },
  12706: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);