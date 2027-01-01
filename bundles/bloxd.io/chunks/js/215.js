export const id = 215;
export const ids = [215];
export const modules = {
  13877: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC,
      e: () => iC,
      f: () => tC,
      h: () => NC,
      j: () => MC,
      m: () => nC
    });
    zC(81);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(830),
      gC = zC(3824),
      yC = zC(1598),
      kC = zC(5884),
      GC = zC(13882),
      vC = zC(1449);

    function pC(CC) {
      return (0, GC.p)(CC, cC.m, GC.d, GC.g, GC.j)
    }

    function nC(CC) {
      const FC = [];
      for (let IC = 0; IC < cC.m; IC++) {
        var zC;
        FC.push(null !== (zC = CC[IC]) && void 0 !== zC ? zC : null)
      }
      return FC
    }

    function MC(CC) {
      return CC.findIndex((CC => null !== CC))
    }

    function NC(CC) {
      let {
        closed: FC,
        closedDrawing: zC,
        closedHighlight: IC,
        pad: cC = !1
      } = CC;
      return wC()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: cC,
        EmoteWheelOverlayClosed: FC,
        EmoteWheelOverlayClosedDrawing: FC && zC,
        EmoteWheelOverlayClosedHighlight: FC && IC
      })
    }

    function iC(CC) {
      return CC.flatMap((CC => {
        const FC = null !== CC ? (0, kC.g)("emote", CC) : null;
        return null !== FC ? [FC] : []
      }))
    }

    function tC(CC, FC, zC) {
      const IC = null !== FC ? CC[FC] : null;
      return null !== IC ? (0, gC.h)(IC).displayName : zC("emotes:pickEmote")
    }

    function JC(CC) {
      let {
        slots: FC,
        highlightedSlotIdx: zC,
        centreLabel: IC,
        onSelect: nC
      } = CC;
      const {
        t: MC
      } = (0, yC.D)();
      return (0, vC.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * GC.o + "rem",
          height: 2 * GC.o + "rem"
        },
        children: [(0, vC.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${GC.k} ${GC.k}`,
          children: [FC.map(((CC, FC) => (0, vC.jsx)("path", {
            d: pC(FC),
            "data-click-sound": nC && null !== CC ? "on" : void 0,
            className: wC()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: FC === zC,
              EmoteWheelWedgeDisabled: null === CC
            }),
            onClick: FC => {
              FC.stopPropagation(), null !== CC && (null === nC || void 0 === nC || nC(CC))
            },
            "aria-label": null !== CC ? (0, gC.h)(CC).displayName : MC("emotes:emptySlot")
          }, FC))), (0, vC.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: GC.d,
            cy: GC.d,
            r: GC.j
          }), (0, vC.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: GC.d,
            cy: GC.d,
            r: GC.g
          }), null !== zC && (0, vC.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: pC(zC)
          })]
        }), FC.map(((CC, FC) => {
          const IC = (0, GC.x)(FC, cC.m),
            gC = GC.c * Math.cos(IC),
            yC = GC.c * Math.sin(IC);
          return (0, vC.jsx)("div", {
            className: wC()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: FC === zC,
              EmoteWheelSlotIconDisabled: null === CC
            }),
            style: {
              left: `calc(50% + ${gC}rem)`,
              top: `calc(50% + ${yC}rem)`,
              backgroundImage: null !== CC ? `url(${(0,kC.g)("emote",CC)})` : void 0
            },
            "aria-hidden": !0
          }, FC)
        })), (0, vC.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: IC
        })]
      })
    }
  },
  13870: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => ZC,
      h: () => RC,
      i: () => OC
    });
    var IC = zC(81),
      wC = zC(7833),
      cC = zC(1473),
      gC = zC(1981),
      yC = zC(37),
      kC = zC(7241),
      GC = zC(3824),
      vC = zC(830),
      pC = zC(2744),
      nC = zC(2808),
      MC = zC(1598),
      NC = zC(29),
      iC = zC(2229),
      tC = zC(13877),
      JC = zC(13889),
      fC = zC(13882),
      UC = zC(13891),
      SC = zC(13786),
      PC = zC(13899),
      WC = zC(5466),
      VC = zC(13903),
      aC = (zC(13930), zC(1449));
    let HC = null;

    function RC() {
      return null !== HC
    }

    function OC() {
      return "pad" === HC
    }

    function bC() {
      return "inGame" === NC.b.get("gameState") && !(0, iC.q)()
    }

    function xC(CC, FC, zC, IC) {
      if (Math.hypot(CC, FC) < zC) return null;
      const wC = (0, fC.t)(CC, FC, vC.m);
      return null === IC[wC] ? null : wC
    }
    const ZC = (0, IC.memo)((function() {
      const {
        t: CC
      } = (0, MC.D)(), {
        userContext: FC
      } = (0, cC.d)(), [zC, NC] = (0, IC.useState)(null), [OC, ZC] = (0, IC.useState)(null), EC = (0, IC.useRef)(null), QC = (0, IC.useCallback)((CC => {
        EC.current = CC, ZC(CC)
      }), []), DC = (0, IC.useRef)(0), uC = (0, IC.useRef)(null), qC = (0, IC.useRef)({
        x: 0,
        y: 0
      }), dC = (0, IC.useRef)(null), [hC, TC] = (0, IC.useState)(0), BC = (0, IC.useMemo)((() => {
        const CC = (0, WC.y)(FC);
        return (0, tC.m)(CC)
      }), [FC, hC, FC.getOwnedCosmeticPacks(), FC.dailyDrop]), {
        keptInPlace: XC,
        closedDrawing: mC,
        closedHighlightSlotIdx: LC,
        faceKey: lC,
        noteOpen: eC,
        noteClose: sC
      } = (0, VC.h)(BC, RC);
      (0, nC.e)("cosmeticsUpdated", (CC => {
        CC.some((CC => CC.local && "emote" === CC.Pc)) && TC((CC => CC + 1))
      }));
      const jC = (0, IC.useRef)(!1),
        KC = (0, IC.useCallback)((function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === CC && (0, UC.f)(), jC.current = FC, eC(CC), qC.current = {
            x: 0,
            y: 0
          }, QC(null), NC(CC)
        }), [QC, eC]),
        YC = (0, IC.useCallback)((() => {
          sC(), NC(null), QC(null), qC.current = {
            x: 0,
            y: 0
          }
        }), [QC, sC]),
        rC = (0, IC.useCallback)((CC => {
          if (Date.now() < DC.current) return;
          const FC = (0, GC.h)(CC),
            zC = !!FC.holdUntilMove,
            IC = zC ? 600 : Math.ceil(1e3 * FC.animation.animation_length / GC.e) + 200;
          DC.current = Date.now() + IC, uC.current = CC, pC.gameBridge.send("playEmote", CC), pC.gameBridge.send("applyTemporaryThirdPerson", zC ? {} : {
            durationMs: IC
          })
        }), []);
      (0, gC.d)("requestToggleEmoteWheel", (() => {
        null === zC ? bC() && KC("click") : YC()
      })), (0, gC.d)("requestEmoteWheelHoldOpen", (() => {
        null === zC && bC() && KC((0, JC.b)() ? "hold" : "click")
      })), (0, gC.d)("requestEmoteWheelPadOpen", (CC => {
        null !== zC || !bC() || (0, SC.c)() || (0, PC.q)() || KC("pad", CC)
      })), (0, gC.d)("requestEmoteRepeatLast", (() => {
        if (null !== zC || !bC() || (0, SC.c)() || (0, PC.q)()) return;
        const CC = uC.current;
        null !== CC && BC.includes(CC) ? rC(CC) : KC("pad", !0)
      }));
      const AC = () => {
        const CC = EC.current,
          FC = null !== CC ? BC[CC] : null;
        null !== FC && "pad" === zC && Date.now() < DC.current || (YC(), null !== FC && rC(FC))
      };
      (0, gC.d)("emoteWheelPadAim", (CC => {
        if ("pad" !== zC) return;
        const FC = (0, fC.F)(CC, vC.m, EC.current);
        QC(null !== FC && null !== BC[FC] ? FC : null)
      })), (0, gC.d)("requestEmoteWheelPadCommit", (CC => {
        "pad" !== zC || CC && jC.current || AC()
      })), (0, gC.d)("appManagerUpdated|activeInputDevice", (CC => {
        null !== zC && "pad" === zC !== ("gamepad" === CC) && YC()
      })), (0, IC.useLayoutEffect)((() => (HC = zC, (0, kC.w)("emoteWheel", "pad" === zC), yC.k.sp(kC.m), () => {
        HC = null, (0, kC.w)("emoteWheel", !1), yC.k.sp(kC.m)
      })), [zC]), (0, gC.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === zC && AC()
      })), (0, gC.d)("requestEmoteWheelClose", (() => {
        null !== zC && YC()
      })), (0, gC.d)("appManagerUpdated|gameState", (CC => {
        "inGame" !== CC && YC()
      })), (0, gC.d)("appManagerUpdated|menuStack", (() => {
        (0, iC.q)() && YC()
      })), (0, gC.d)("pointerLockUpdate", (CC => {
        CC || "hold" !== zC || YC()
      })), (0, IC.useEffect)((() => {
        if (null === zC) return;
        const CC = CC => {
          "Escape" === CC.key && (CC.stopImmediatePropagation(), CC.preventDefault(), YC())
        };
        return document.addEventListener("keydown", CC, !0), () => {
          document.removeEventListener("keydown", CC, !0)
        }
      }), [zC, YC]), (0, wC.b)(!0, "click" === zC, "EmoteWheelOverlay"), (0, IC.useEffect)((() => {
        if ("hold" === zC) return pC.gameBridge.send("holdEmoteWheel", !0), () => {
          pC.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [zC]), (0, IC.useEffect)((() => {
        if ("hold" !== zC) return;
        const CC = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          FC = fC.o * CC,
          IC = fC.l * CC,
          wC = CC => {
            let zC = qC.current.x + CC.movementX,
              wC = qC.current.y + CC.movementY;
            const cC = Math.hypot(zC, wC);
            if (cC > FC) {
              const CC = FC / cC;
              zC *= CC, wC *= CC
            }
            qC.current = {
              x: zC,
              y: wC
            }, QC(xC(zC, wC, IC, BC))
          };
        return document.addEventListener("mousemove", wC), () => {
          document.removeEventListener("mousemove", wC)
        }
      }), [zC, BC, QC]);
      const oC = null === zC,
        CF = !oC || XC;
      if ((0, IC.useLayoutEffect)((() => {
          var CC;
          null === (CC = dC.current) || void 0 === CC || CC.toggleAttribute("inert", oC)
        }), [oC, CF]), !CF) return null;
      const FF = oC ? LC : "hold" === zC || "pad" === zC ? OC : null,
        zF = (0, tC.f)(BC, oC ? LC : OC, CC);
      return (0, aC.jsx)("div", {
        ref: dC,
        className: (0, tC.h)({
          closed: oC,
          closedDrawing: mC,
          closedHighlight: null !== LC,
          pad: "pad" === zC
        }),
        "aria-hidden": !!oC || void 0,
        onMouseDown: oC ? void 0 : CC => {
          CC.target === CC.currentTarget && YC()
        },
        children: (0, aC.jsx)(tC.d, {
          slots: BC,
          highlightedSlotIdx: FF,
          centreLabel: zF,
          onSelect: oC ? void 0 : CC => {
            YC(), rC(CC)
          }
        }, lC)
      })
    }))
  },
  13823: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => cC
    });
    var IC = zC(2726);
    const wC = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      cC = CC => "string" === typeof CC.icon && "" !== CC.icon && "string" === typeof CC.keycode && wC.test(CC.keycode),
      gC = CC => "Space" === CC ? "_" : IC.f[CC]
  },
  13889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(29);

    function wC() {
      return !IC.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13915: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      i: () => iC,
      l: () => NC,
      p: () => SC,
      q: () => JC,
      r: () => UC,
      t: () => fC
    });
    var IC = zC(81),
      wC = zC(5099),
      cC = zC(37),
      gC = zC(29),
      yC = zC(13921),
      kC = zC(13912),
      GC = zC(1021),
      vC = zC(5853);
    const pC = 2e3,
      nC = 2,
      MC = 8;

    function NC(CC, FC) {
      let {
        lowPriority: zC = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = CC.map((CC => {
        const FC = new Image;
        return zC && (FC.fetchPriority = "low"), FC.src = CC, FC.decode().catch((() => {}))
      }));
      return new Promise((CC => {
        const zC = setTimeout((() => {
          CC("timed out")
        }), FC);
        Promise.all(IC).then((() => {
          clearTimeout(zC), CC("decoded")
        }))
      }))
    }

    function iC(CC) {
      let FC = 0,
        zC = 0;
      const IC = () => {
        FC++, FC > nC ? CC() : zC = requestAnimationFrame(IC)
      };
      return zC = requestAnimationFrame(IC), () => {
        cancelAnimationFrame(zC)
      }
    }

    function tC(CC, FC) {
      let zC, IC = !1,
        wC = () => {};
      const cC = () => {
        if (IC) return;
        const gC = CC.pollMsUntilIdle();
        gC > 0 ? zC = setTimeout(cC, gC) : wC = (0, GC.g)((zC => {
          IC || (zC.timeRemaining() < MC || CC.pollMsUntilIdle() > 0 ? cC() : FC())
        }))
      };
      return cC(), () => {
        IC = !0, clearTimeout(zC), wC()
      }
    }

    function JC(CC) {
      let FC = () => {};
      const zC = () => {
        FC = (0, GC.g)((FC => {
          FC.timeRemaining() < MC ? zC() : CC()
        }))
      };
      return zC(), () => {
        FC()
      }
    }

    function fC(CC, FC) {
      let zC = () => {},
        IC = null;
      const wC = () => {
        zC = CC((() => {
          const CC = (0, vC.f)();
          null !== CC ? (IC = CC, FC(CC)) : zC = (0, vC.p)(wC)
        }))
      };
      return wC(), () => {
        var CC;
        zC(), null === (CC = IC) || void 0 === CC || CC()
      }
    }

    function UC(CC, FC) {
      return fC((FC => tC(CC, FC)), FC)
    }

    function SC(CC, FC) {
      let {
        drawsOnShow: zC = !1,
        keepsWatching: GC = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const vC = zC || GC,
        pC = (0, wC.k)(),
        [nC, MC] = (0, IC.useState)((() => pC.shown || !vC && gC.b.get("isAppSkipped"))),
        [NC, tC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        if (nC) return;
        let zC, IC = !1,
          wC = () => {},
          NC = performance.now(),
          JC = () => {},
          fC = !vC,
          SC = null,
          PC = null,
          WC = !1,
          VC = null,
          aC = () => {};
        const HC = () => {
            var CC;
            aC(), null === (CC = VC) || void 0 === CC || CC.stop(), VC = null
          },
          RC = FC => {
            IC || (IC = !0, HC(), MC(!0), (0, yC.I)(CC, FC, performance.now() - NC))
          },
          OC = vC ? () => {} : pC.whenShown((() => {
            RC("cut short as the in-game UI showed")
          })),
          bC = cC.k.subscribe("appManagerUpdated|isAppSkipped", (FC => {
            if (FC && fC && GC && null !== PC) zC = PC, fC = !1, WC = !0, wC(), wC = () => {}, HC(), aC = () => {}, tC(!0), SC = zC, (0, yC.I)(CC, "paused by a full-screen prompt", performance.now() - NC);
            else if (FC && fC) RC("cut short by a full-screen prompt");
            else if (!FC && null !== SC) {
              const CC = SC;
              SC = null, CC()
            }
            var zC
          }));
        return fC && gC.b.get("isAppSkipped") && RC("cut short by a full-screen prompt"), IC || FC({
          over: () => IC,
          paused: () => WC,
          afterFrames: CC => {
            WC || (wC = iC((() => {
              IC || WC || CC()
            })))
          },
          whenShown: CC => {
            const FC = () => {
              IC || (fC = !0, WC ? (WC = !1, CC(), tC(!1)) : (NC = performance.now(), CC()))
            };
            GC && (PC = FC), JC = pC.whenShown((() => {
              gC.b.get("isAppSkipped") ? SC = FC : FC()
            }))
          },
          whenIdle: CC => {
            WC || (aC = UC(VC ??= (0, kC.d)(), (FC => {
              IC || WC ? FC() : CC(FC)
            })))
          },
          after: (CC, FC) => {
            zC = setTimeout((() => {
              IC || FC()
            }), CC)
          },
          finish: RC
        }), () => {
          IC = !0, clearTimeout(zC), wC(), HC(), OC(), JC(), cC.k.unsubscribe(bC)
        }
      }), []), !nC && !NC
    }
  },
  11454: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      f: () => nC
    });
    var IC = zC(81);
    const wC = "data-tab-swipe-ignore",
      cC = {
        [wC]: ""
      },
      gC = 60,
      yC = 2.5,
      kC = 700,
      GC = 24,
      vC = `input, textarea, select, [contenteditable], [${wC}]`;

    function pC(CC, FC) {
      for (let zC = CC; null !== zC && zC !== FC; zC = zC.parentElement)
        if (zC.scrollWidth > zC.clientWidth + 1) {
          const CC = getComputedStyle(zC).overflowX;
          if ("auto" === CC || "scroll" === CC) return !0
        } return !1
    }

    function nC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        const zC = CC.current;
        if (!FC || null === zC) return;
        let IC = null;
        const cC = CC => {
            IC = null;
            const FC = CC.touches[0];
            1 !== CC.touches.length || !(CC.target instanceof Element) || FC.clientX < GC || FC.clientX > window.innerWidth - GC || null !== CC.target.closest(vC) || (IC = {
              x: FC.clientX,
              y: FC.clientY,
              time: CC.timeStamp,
              target: CC.target
            })
          },
          nC = CC => {
            const FC = IC;
            if (IC = null, null === FC || CC.touches.length > 0 || CC.timeStamp - FC.time > kC) return;
            const cC = CC.changedTouches[0],
              GC = cC.clientX - FC.x,
              vC = cC.clientY - FC.y;
            Math.abs(GC) >= gC && Math.abs(GC) >= yC * Math.abs(vC) && !pC(FC.target, zC) && wC.current(GC < 0 ? 1 : -1)
          },
          MC = () => {
            IC = null
          };
        return zC.addEventListener("touchstart", cC, {
          passive: !0
        }), zC.addEventListener("touchend", nC, {
          passive: !0
        }), zC.addEventListener("touchcancel", MC, {
          passive: !0
        }), () => {
          zC.removeEventListener("touchstart", cC), zC.removeEventListener("touchend", nC), zC.removeEventListener("touchcancel", MC)
        }
      }), [CC, FC])
    }
  },
  13882: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => nC,
      F: () => MC,
      c: () => cC,
      d: () => yC,
      g: () => GC,
      j: () => kC,
      k: () => gC,
      l: () => wC,
      o: () => IC,
      p: () => NC,
      t: () => pC,
      x: () => vC
    });
    const IC = 14,
      wC = 6,
      cC = (IC + wC) / 2,
      gC = 200,
      yC = gC / 2,
      kC = gC / 2 - 1,
      GC = wC / IC * (gC / 2),
      vC = (CC, FC) => -Math.PI / 2 + 2 * CC * Math.PI / FC,
      pC = (CC, FC, zC) => {
        const IC = 2 * Math.PI / zC;
        return (Math.round((Math.atan2(FC, CC) + Math.PI / 2) / IC) % zC + zC) % zC
      },
      nC = .5,
      MC = (CC, FC, zC) => Math.hypot(CC.x, CC.y) < nC ? zC : pC(CC.x, CC.y, FC),
      NC = (CC, FC, zC, IC, wC) => {
        const cC = Math.PI / FC,
          gC = vC(CC, FC),
          yC = gC - cC,
          kC = gC + cC,
          GC = (CC, FC) => `${zC+CC*Math.cos(FC)} ${zC+CC*Math.sin(FC)}`;
        return [`M ${GC(IC,yC)}`, `L ${GC(wC,yC)}`, `A ${wC} ${wC} 0 0 1 ${GC(wC,kC)}`, `L ${GC(IC,kC)}`, `A ${IC} ${IC} 0 0 0 ${GC(IC,yC)}`, "Z"].join(" ")
      }
  },
  13903: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => MC,
      h: () => NC
    });
    var IC = zC(81),
      wC = zC(29),
      cC = zC(13912),
      gC = zC(13915),
      yC = zC(5853),
      kC = zC(13877),
      GC = zC(13921),
      vC = zC(2370);
    const pC = 150,
      nC = 1e3;

    function MC() {
      const CC = (0, vC.n)("wheelClosedDraw");
      return "zero" === CC || "off" === CC ? CC : "nearZero"
    }

    function NC(CC, FC) {
      const [zC, vC] = (0, IC.useState)(!1), [NC, iC] = (0, IC.useState)(!1), [tC, JC] = (0, IC.useState)(null), [fC, UC] = (0, IC.useState)(0), SC = (0, IC.useRef)(null), PC = (0, IC.useRef)(CC);
      PC.current = CC;
      const WC = (0, IC.useRef)(FC);
      WC.current = FC;
      const VC = (0, IC.useRef)(!1),
        aC = (0, IC.useCallback)((() => {
          VC.current && (VC.current = !1, (0, GC.n)(PC.current))
        }), []);
      (0, IC.useEffect)((() => aC), [aC]);
      const HC = (0, IC.useCallback)((CC => {
        const FC = SC.current;
        VC.current = !0, (0, GC.v)(CC, PC.current, null !== FC), null !== FC && (FC(), UC((CC => CC + 1))), vC(!0)
      }), []);
      return (0, IC.useEffect)((() => {
        const CC = MC();
        if ("off" === CC) return void(0, GC.j)();
        const FC = "nearZero" === CC,
          zC = FC ? "closed draw" : "closed raster at opacity 0",
          IC = (0, cC.d)(),
          NC = performance.now();
        let tC, fC = !1,
          UC = () => {},
          VC = () => {};
        const aC = () => {
            UC(), VC(), clearTimeout(tC)
          },
          HC = CC => {
            fC = !0, IC.stop(), (0, GC.p)(CC, performance.now() - NC, FC ? .004 : 0)
          },
          RC = CC => {
            UC = (0, gC.r)(IC, (FC => {
              if (WC.current() || wC.b.get("isAppSkipped")) return FC(), void(tC = setTimeout((() => {
                RC(CC)
              }), nC));
              CC(FC)
            }))
          },
          OC = () => {
            RC((CC => {
              if ((0, yC.j)("emote wheel highlight")) return CC(), void HC("its highlight drawn in the join's waits");
              const IC = (0, kC.j)(PC.current);
              if (IC < 0) return CC(), void HC("with no emote to highlight");
              const wC = () => {
                SC.current = null, JC(null), iC(!1)
              };
              SC.current = () => {
                aC(), wC(), OC()
              }, iC(FC), JC(IC);
              const cC = (0, yC.l)("emote wheel highlight");
              VC = (0, gC.i)((() => {
                tC = setTimeout((() => {
                  wC(), (0, GC.t)(zC, PC.current), FC && cC(), CC(), HC("with its highlight")
                }), pC)
              }))
            }))
          };
        return RC((CC => {
          vC(!0), iC(FC);
          const IC = (0, yC.l)("emote wheel closed");
          VC = (0, gC.i)((() => {
            iC(!1), (0, GC.t)(zC, PC.current), FC && IC(), CC(), (0, yC.j)("emote wheel highlight") ? HC("its highlight drawn in the join's waits") : (0, gC.l)((0, kC.e)(PC.current), gC.e).then((() => {
              fC || OC()
            }))
          }))
        })), () => {
          fC = !0, aC(), IC.stop(), SC.current = null
        }
      }), []), {
        keptInPlace: zC,
        closedDrawing: NC,
        closedHighlightSlotIdx: tC,
        faceKey: fC,
        noteOpen: HC,
        noteClose: aC
      }
    }
  },
  13952: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(81),
      wC = zC(13844),
      cC = zC(5096);

    function gC() {
      const CC = (0, cC.l)("shopInfo"),
        [, FC] = (0, IC.useState)((() => (0, wC.d)(CC)));
      return (0, cC.i)("shopInfo", (CC => {
        FC((0, wC.d)(CC))
      })), !(0, wC.d)(CC)
    }
  },
  13817: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      i: () => gC,
      j: () => yC,
      n: () => wC
    });
    var IC = zC(13823);
    const wC = CC => {
        const FC = [];
        CC.holdingGun && FC.push({
          kind: "reload"
        }), CC.touchscreenActionButton && FC.push({
          kind: "touchButton",
          label: CC.touchscreenActionButton
        });
        for (const cC of null !== (zC = null === (wC = CC.customButtons) || void 0 === wC ? void 0 : wC.filter(IC.f)) && void 0 !== zC ? zC : []) {
          var zC, wC;
          FC.push({
            kind: "customButton",
            id: cC.id,
            icon: cC.icon,
            description: cC.description
          })
        }
        return FC
      },
      cC = CC => CC.length >= 2,
      gC = CC => "specialAction" !== CC.kind,
      yC = (CC, FC) => {
        if (null === CC || null === FC) return CC === FC;
        if (CC.kind !== FC.kind) return !1;
        switch (CC.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return CC.action === FC.action;
          case "customButton":
            return CC.id === FC.id && CC.icon === FC.icon;
          case "touchButton":
            return CC.label === FC.label
        }
      }
  },
  13813: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => MC,
      g: () => pC,
      i: () => NC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(1981),
      gC = zC(13817),
      yC = zC(13828);
    let kC = null;
    const GC = () => kC,
      vC = CC => {
        (0, gC.j)(kC, CC) || (kC = CC, wC.k.sp(yC.f, kC))
      },
      pC = () => {
        const [CC, FC] = (0, IC.useState)(GC);
        return (0, cC.d)(yC.f, FC), CC
      };
    let nC = !1;
    const MC = CC => {
        CC !== nC && (nC = CC, wC.k.sp(yC.h, CC))
      },
      NC = () => {
        const [CC, FC] = (0, IC.useState)(nC);
        return (0, cC.d)(yC.h, FC), CC
      }
  },
  13828: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      f: () => IC,
      h: () => wC,
      i: () => yC,
      l: () => kC,
      n: () => GC,
      r: () => gC
    });
    const IC = "controllerActionHintChanged",
      wC = "controllerActionWheelHintChanged",
      cC = "controllerOpenChat",
      gC = "controllerSneakToggledChanged",
      yC = "controllerAttackLatchedChanged",
      kC = "controllerDropStackHoldChanged",
      GC = "controllerPickBlockHintChanged"
  },
  13767: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      f: () => cC,
      h: () => kC,
      j: () => yC
    });
    var IC = zC(1981),
      wC = zC(1943);
    const cC = "controllerInventoryCursorChanged",
      gC = {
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
      yC = () => {
        var CC, FC;
        return (0, IC.g)(cC, null !== (CC = null === (FC = (0, wC.g)()) || void 0 === FC ? void 0 : FC.getInventoryCursorState()) && void 0 !== CC ? CC : gC)
      },
      kC = () => {
        var CC, FC;
        return null !== (CC = null === (FC = (0, wC.g)()) || void 0 === FC ? void 0 : FC.isPadSteppingSlots()) && void 0 !== CC && CC
      }
  },
  13765: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      f: () => yC,
      g: () => kC,
      h: () => gC,
      j: () => cC,
      l: () => vC,
      p: () => pC
    });
    let IC = null;
    const wC = new Set,
      cC = CC => (IC = CC, () => {
        if (IC === CC) {
          IC = null;
          for (const CC of wC) CC()
        }
      }),
      gC = CC => (wC.add(CC), () => {
        wC.delete(CC)
      }),
      yC = () => IC,
      kC = () => null !== IC;
    let GC = null;
    const vC = CC => {
        GC = CC
      },
      pC = () => {
        const CC = GC;
        return GC = null, CC
      },
      nC = (CC, FC) => {
        var zC, IC;
        return null !== (zC = null !== (IC = CC.find((CC => CC.element === FC))) && void 0 !== IC ? IC : CC.find((CC => CC.element.contains(FC)))) && void 0 !== zC ? zC : null
      }
  },
  13771: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => gC
    });
    var IC = zC(81);
    const wC = new WeakMap,
      cC = CC => {
        var FC, zC;
        return null !== (FC = null === (zC = wC.get(CC)) || void 0 === zC ? void 0 : zC.current) && void 0 !== FC ? FC : null
      },
      gC = (CC, FC) => {
        const zC = (0, IC.useRef)(FC);
        zC.current = FC;
        const cC = (0, IC.useRef)(null);
        (0, IC.useEffect)((() => {
          const FC = CC.current,
            IC = cC.current;
          FC !== IC && (IC && wC.get(IC) === zC && wC.delete(IC), cC.current = FC, FC && wC.set(FC, zC))
        })), (0, IC.useEffect)((() => () => {
          const CC = cC.current;
          CC && wC.get(CC) === zC && wC.delete(CC), cC.current = null
        }), [])
      }
  },
  13939: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => kC,
      g: () => yC
    });
    zC(37);
    var IC = zC(2739),
      wC = zC(1943),
      cC = zC(1930);
    const gC = CC => {
        var FC, zC;
        return (0, cC.n)() && null !== (FC = null === (zC = (0, wC.g)()) || void 0 === zC ? void 0 : zC.getGlyphForNoaAction(CC)) && void 0 !== FC ? FC : null
      },
      yC = "controllerGlyph:",
      kC = CC => CC.startsWith(yC);
    cC.e, IC.e, IC.b
  },
  13753: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => IC
    });
    const IC = "controllerOpenKeyboard",
      wC = "controllerKeyboardVisible"
  },
  13865: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => fC,
      d: () => WC,
      e: () => PC,
      h: () => SC,
      j: () => VC,
      k: () => aC
    });
    var IC = zC(169),
      wC = zC(81),
      cC = zC(1981),
      gC = zC(1598),
      yC = zC(37),
      kC = zC(53),
      GC = zC(13861);
    const vC = "quickChatPhrases",
      pC = "quickChatCustomPhrasesChanged",
      nC = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      MC = CC => {
        if ("string" !== typeof CC) return null;
        const FC = CC.trim().slice(0, IC.Bc).trim();
        return "" === FC || FC.startsWith("/") ? null : FC
      },
      NC = CC => {
        const FC = {};
        if (!Array.isArray(CC)) return FC;
        for (const zC of CC) {
          if (!Array.isArray(zC)) continue;
          const CC = GC.g.find((CC => nC[CC] === zC[0])),
            IC = MC(zC[1]);
          void 0 !== CC && null !== IC && (FC[CC] = IC)
        }
        return FC
      },
      iC = CC => GC.g.flatMap((FC => {
        const zC = CC[FC];
        return void 0 === zC ? [] : [
          [nC[FC], zC]
        ]
      }));
    let tC = NC(kC.k.getItem(vC));
    const JC = () => {
      tC = NC(kC.k.getItem(vC))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (CC => {
      CC.key !== kC.k.userKeyToStorageKey(vC) && null !== CC.key || (JC(), yC.k.sp(pC, tC))
    }));
    const fC = () => tC,
      UC = CC => {
        tC = CC;
        const FC = iC(CC);
        0 === FC.length ? kC.k.removeItem(vC) : kC.k.setItem(vC, FC), yC.k.sp(pC, CC)
      },
      SC = (CC, FC, zC) => {
        const IC = MC(FC),
          wC = {
            ...tC
          };
        null === IC || IC === zC ? delete wC[CC] : wC[CC] = IC, wC[CC] !== tC[CC] && UC(wC)
      },
      PC = CC => {
        if (void 0 !== tC[CC]) {
          const FC = {
            ...tC
          };
          delete FC[CC], UC(FC)
        }
      },
      WC = () => {
        Object.keys(tC).length > 0 && UC({})
      },
      VC = () => (0, cC.g)(pC, tC),
      aC = () => {
        const {
          t: CC
        } = (0, gC.D)(), FC = VC();
        return (0, wC.useMemo)((() => GC.g.map((zC => {
          var IC;
          return null !== (IC = FC[zC]) && void 0 !== IC ? IC : CC(zC)
        }))), [CC, FC])
      }
  },
  13861: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      g: () => IC,
      k: () => wC
    });
    const IC = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const wC = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(CC) {
          return !(CC - this.lastSendMs < 2e3) && (this.lastSendMs = CC, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      cC = (CC, FC, zC) => {
        if (!CC.startsWith("/")) return [];
        const IC = [];
        for (let wC = FC.length - 1; wC >= 0 && IC.length < zC; wC--) {
          const zC = FC[wC].trim();
          zC.startsWith(CC) && zC !== CC && !IC.includes(zC) && IC.push(zC)
        }
        return IC
      }
  },
  13239: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => kC,
      i: () => cC
    });
    const IC = (CC, FC) => {
        var zC, IC;
        return null !== (zC = CC && (null === (IC = Object.getOwnPropertyDescriptor(CC, FC)) || void 0 === IC ? void 0 : IC.get)) && void 0 !== zC ? zC : null
      },
      wC = CC => {
        const FC = CC.vendorName;
        return "string" === typeof FC ? FC : void 0
      },
      cC = CC => {
        const FC = CC;
        return {
          index: FC.index,
          id: FC.id,
          connected: FC.connected,
          mapping: FC.mapping,
          buttons: Array.from(FC.buttons, (CC => ({
            pressed: CC.pressed,
            value: CC.value
          }))),
          axes: Array.from(FC.axes),
          vendorName: wC(CC)
        }
      },
      gC = ((CC, FC) => {
        const zC = IC(CC, "index"),
          cC = IC(CC, "id"),
          gC = IC(CC, "connected"),
          yC = IC(CC, "mapping"),
          kC = IC(CC, "buttons"),
          GC = IC(CC, "axes"),
          vC = IC(FC, "pressed"),
          pC = IC(FC, "value");
        return zC && cC && gC && yC && kC && GC && vC && pC ? CC => {
          const FC = kC.call(CC),
            IC = GC.call(CC),
            nC = {
              index: Number(zC.call(CC)),
              id: String(cC.call(CC)),
              connected: !0 === gC.call(CC),
              mapping: String(yC.call(CC)),
              buttons: [],
              axes: [],
              vendorName: wC(CC)
            };
          for (let zC = 0; zC < FC.length; zC++) nC.buttons.push({
            pressed: !0 === vC.call(FC[zC]),
            value: Number(pC.call(FC[zC]))
          });
          for (let zC = 0; zC < IC.length; zC++) nC.axes.push(Number(IC[zC]));
          return nC
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      yC = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      kC = () => yC ? yC.call(navigator) : []
  },
  13956: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(29),
      wC = zC(3225),
      cC = zC(1874),
      gC = zC(1930);
    const yC = async () => {
      if ((0, gC.n)()) {
        if (!0 !== await cC.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== IC.b.get("gameState")) return
      }(0, wC.g)()
    }
  },
  13237: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      e: () => IC,
      g: () => cC,
      i: () => wC
    });
    const IC = {
        min: .1,
        max: .3
      },
      wC = 1e3,
      cC = 100;
    class gC {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(CC, FC) {
        const zC = null === this.lastMs ? 0 : Math.min(Math.max(0, FC - this.lastMs), cC);
        this.lastMs = FC;
        const gC = Math.hypot(CC.x, CC.y);
        if (gC >= IC.max) return this.anchor = null, void(this.returning = !0);
        gC >= IC.min || (this.returning = !1);
        const yC = this.anchor;
        if (!yC || Math.hypot(CC.x - yC.x, CC.y - yC.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: CC.x,
          y: CC.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += zC, this.steadyMs < wC) return;
        const kC = Math.max(gC, Math.hypot(yC.x, yC.y));
        kC < IC.min ? this.deadzone = 0 : this.returning && (this.deadzone = kC + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(CC) {
        return Math.hypot(CC.x, CC.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : CC
      }
    }
  },
  13247: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    const IC = CC => {
        const FC = 0 !== CC;
        return {
          up: FC && (CC >= -1 && CC < -.7 || CC >= .95 && CC <= 1),
          right: FC && CC >= -.75 && CC < -.1,
          down: FC && CC >= -.2 && CC < .45,
          left: FC && CC >= .4 && CC <= 1
        }
      },
      wC = CC => ({
        pressed: CC,
        value: CC ? 1 : 0
      }),
      cC = CC => {
        const FC = FC => {
            var zC;
            return null !== (zC = CC.buttons[FC]) && void 0 !== zC ? zC : wC(!1)
          },
          zC = FC => {
            var zC;
            return null !== (zC = CC.axes[FC]) && void 0 !== zC ? zC : 0
          },
          cC = CC.axes.length > 9,
          gC = cC ? IC(zC(9)) : {
            up: zC(5) < -.5,
            down: zC(5) > .5,
            left: zC(4) < -.5,
            right: zC(4) > .5
          };
        return {
          ...CC,
          mapping: "standard",
          buttons: [FC(1), FC(2), FC(0), FC(3), FC(4), FC(5), FC(6), FC(7), FC(8), FC(9), FC(10), FC(11), wC(gC.up), wC(gC.down), wC(gC.left), wC(gC.right), FC(12)],
          axes: [zC(0), zC(1), zC(2), zC(cC ? 5 : 3)]
        }
      }
  },
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  13899: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      h: () => gC,
      k: () => cC,
      n: () => IC,
      p: () => yC,
      q: () => GC,
      u: () => vC
    });
    const IC = "controllerActionWheelOpen",
      wC = "controllerActionWheelAim",
      cC = "controllerActionWheelCommit",
      gC = "controllerActionWheelClose",
      yC = "controllerActionWheelPick";
    let kC = !1;
    const GC = () => kC,
      vC = CC => {
        kC = CC
      }
  },
  13891: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => wC
    });
    let IC = 0;
    const wC = () => {
        IC++
      },
      cC = () => IC
  },
  13786: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      e: () => wC,
      i: () => gC,
      l: () => cC,
      n: () => IC,
      o: () => GC
    });
    const IC = "controllerQuickChatWheelOpen",
      wC = "controllerQuickChatWheelAim",
      cC = "controllerQuickChatWheelCommit",
      gC = "controllerQuickChatWheelClose";
    let yC = !1;
    const kC = () => yC,
      GC = CC => {
        yC = CC
      }
  },
  13912: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC
    });
    var IC = zC(1694),
      wC = zC(1670),
      cC = zC(13239),
      gC = zC(1949),
      yC = zC(13237),
      kC = zC(1953),
      GC = zC(13247),
      vC = zC(1321);
    const pC = 2e3,
      nC = 300,
      MC = .25,
      NC = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      iC = ["pointermove", "touchmove"];

    function tC() {
      let CC = performance.now();
      const FC = JC((0, gC.d)()),
        zC = new Set,
        cC = new Set,
        yC = FC => {
          CC = performance.now(), FC instanceof KeyboardEvent ? "keyup" === FC.type ? ("Meta" === FC.key && zC.clear(), zC.delete(FC.code)) : FC.metaKey || zC.add(FC.code) : "pointerdown" === FC.type ? cC.add(FC.pointerId) : "pointerup" !== FC.type && "pointercancel" !== FC.type || cC.delete(FC.pointerId)
        },
        kC = () => {
          zC.clear(), cC.clear()
        };
      for (const IC of NC) window.addEventListener(IC, yC, {
        capture: !0,
        passive: !0
      });
      const GC = iC.map((CC => (0, vC.c)(CC, yC)));
      return window.addEventListener("blur", kC), {
        pollMsUntilIdle: () => {
          const gC = performance.now();
          return (zC.size > 0 || cC.size > 0 || "visible" !== document.visibilityState || (0, wC.i)(document.activeElement) || FC()) && (CC = gC), Math.max(0, CC + ((0, IC.j)() ? nC : pC) - gC)
        },
        stop: () => {
          for (const CC of NC) window.removeEventListener(CC, yC, {
            capture: !0
          });
          for (const CC of GC) CC();
          window.removeEventListener("blur", kC)
        }
      }
    }

    function JC(CC) {
      const FC = new Map,
        zC = (zC, IC, wC) => {
          var cC;
          if ("standard" === zC.mapping) return zC.axes.slice(0, 4);
          if (!(0, gC.b)(zC, CC)) return [];
          const kC = `${IC}:${zC.id}`,
            GC = null !== (cC = FC.get(kC)) && void 0 !== cC ? cC : {
              sinceMs: [null, null, null, null],
              counts: [!1, !1, !1, !1]
            };
          return FC.set(kC, GC), zC.axes.slice(0, 4).map(((CC, FC) => {
            if (!GC.counts[FC]) {
              var zC;
              const IC = Math.abs(CC) <= MC ? null !== (zC = GC.sinceMs[FC]) && void 0 !== zC ? zC : wC : null;
              GC.sinceMs[FC] = IC, GC.counts[FC] = null !== IC && wC - IC >= yC.i
            }
            return GC.counts[FC] ? CC : 0
          }))
        };
      return () => fC(zC)
    }

    function fC(CC) {
      let FC = [];
      try {
        FC = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
      } catch {
        return !1
      }
      const zC = performance.now();
      for (const [IC, wC] of Array.from(FC).entries()) {
        if (!wC) continue;
        const FC = (0, cC.i)(wC),
          gC = (0, kC.f)(FC) ? (0, GC.c)(FC) : FC,
          yC = CC(gC, IC, zC);
        if (gC.buttons.some((CC => CC.pressed)) || yC.some((CC => Math.abs(CC) > MC))) return !0
      }
      return !1
    }
  },
  14011: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(29),
      wC = zC(1817),
      cC = zC(119);
    const gC = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function yC() {
      return (0, cC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, FC) {
        var zC;
        if (!this.deps.enabled()) return;
        const IC = gC[CC],
          wC = null !== FC && void 0 !== FC ? FC : IC.pattern;
        if (null === wC) return void console.warn("No vibration pattern for", CC);
        const cC = this.deps.now();
        cC - this.lastAnyAt < 40 && IC.priority < this.playingPriority || cC - (null !== (zC = this.lastAt.get(CC)) && void 0 !== zC ? zC : -1 / 0) < IC.minGapMs || cC < this.playingUntil && IC.priority < this.playingPriority || (this.lastAt.set(CC, cC), this.lastAnyAt = cC, this.playingUntil = cC + wC.reduce(((CC, FC) => CC + FC), 0), this.playingPriority = IC.priority, this.deps.vibrate(wC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => yC() && IC.b.get("isTouchScreen") && IC.b.get("clientEscMenuOptions").vibration && !(0, wC.e)()
    })
  },
  13844: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(13851),
      wC = zC(467),
      cC = zC(921);

    function gC(CC) {
      var FC, zC;
      if ((0, wC.C)(CC)) return !0;
      const gC = null !== (FC = null === (zC = cC.siteUsedData[cC.siteUsed]) || void 0 === zC ? void 0 : zC.adConfig.showRewardedAds) && void 0 !== FC && FC;
      for (const wC in CC) {
        const FC = CC[wC];
        if (null !== FC && void 0 !== FC && FC.items)
          for (const CC in FC.items)
            if ((0, IC.l)(FC.items[CC], gC)) return !1
      }
      return !0
    }
  },
  13851: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => cC,
      i: () => yC,
      l: () => wC,
      p: () => pC
    });
    var IC = zC(13856);

    function wC(CC, FC) {
      return !CC.hidden && (FC || !CC.isRewardedAd)
    }

    function cC(CC) {
      return "object" === typeof CC ? CC.option : CC
    }

    function gC(CC, FC) {
      var zC;
      if ("dropdown" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
        for (const zC of CC.userInput.dropdownOptions)
          if (cC(zC) === FC) return "object" === typeof zC ? zC.cost : CC.cost;
        console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", FC)
      }
      return CC.cost
    }

    function yC(CC, FC, zC) {
      var IC;
      const wC = null !== (IC = zC.excludedPlayers) && void 0 !== IC ? IC : [FC];
      return CC.filter((CC => !wC.includes(CC)))
    }
    const kC = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      GC = 32;

    function vC(CC) {
      return CC.length <= GC && kC.test(CC)
    }

    function pC(CC, FC) {
      var zC, wC, cC, gC;
      return "number" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "string" === typeof FC && (!("" !== FC && FC !== CC.userInput.initialValue && !vC(FC)) || "creator" === (null === (wC = CC.smp) || void 0 === wC ? void 0 : wC.kind) && null !== (cC = null === (gC = (0, IC.n)(FC)) || void 0 === gC ? void 0 : gC.every(vC)) && void 0 !== cC && cC)
    }
  },
  13856: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      g: () => IC,
      i: () => kC,
      j: () => gC,
      n: () => wC
    });
    const IC = "|";

    function wC(CC) {
      const FC = CC.indexOf(IC);
      return -1 === FC ? null : [CC.slice(0, FC), CC.slice(FC + 1)]
    }
    const cC = "*";

    function gC(CC, FC) {
      const zC = Math.max(0, FC - CC.taxFreeAllowance);
      return Math.ceil(Math.round(zC * CC.rate * 1e6) / 1e6)
    }
    const yC = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function kC(CC) {
      for (const {
          threshold: FC,
          suffix: zC
        }
        of yC)
        if (CC >= FC) {
          const IC = CC / FC;
          return IC >= 100 ? `${Math.floor(IC)}${zC}` : IC >= 10 ? `${IC.toFixed(1).replace(/\.0$/,"")}${zC}` : `${IC.toFixed(2).replace(/\.?0+$/,"")}${zC}`
        } return String(CC)
    }
  },
  13930: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);