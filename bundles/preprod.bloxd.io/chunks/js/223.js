export const id = 223;
export const ids = [223];
export const modules = {
  12899: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => gV,
      d: () => RV,
      f: () => eV,
      j: () => jV,
      m: () => LV,
      p: () => MV
    });
    FV(76);
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(799),
      fV = FV(3319),
      KV = FV(1565),
      yV = FV(5029),
      IV = FV(12907),
      dV = FV(1444);

    function XV(VV) {
      return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
    }

    function MV(VV) {
      const GV = [];
      for (let kV = 0; kV < lV.j; kV++) {
        var FV;
        GV.push(null !== (FV = VV[kV]) && void 0 !== FV ? FV : null)
      }
      return GV
    }

    function LV(VV) {
      return VV.findIndex((VV => null !== VV))
    }

    function jV(VV) {
      let {
        closed: GV,
        closedDrawing: FV,
        closedHighlight: kV,
        pad: lV = !1
      } = VV;
      return iV()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: lV,
        EmoteWheelOverlayClosed: GV,
        EmoteWheelOverlayClosedDrawing: GV && FV,
        EmoteWheelOverlayClosedHighlight: GV && kV
      })
    }

    function RV(VV) {
      return VV.flatMap((VV => {
        const GV = null !== VV ? (0, yV.g)("emote", VV) : null;
        return null !== GV ? [GV] : []
      }))
    }

    function eV(VV, GV, FV) {
      const kV = null !== GV ? VV[GV] : null;
      return null !== kV ? (0, fV.i)(kV).displayName : FV("emotes:pickEmote")
    }

    function gV(VV) {
      let {
        slots: GV,
        highlightedSlotIdx: FV,
        centreLabel: kV,
        onSelect: MV
      } = VV;
      const {
        t: LV
      } = (0, KV.D)();
      return (0, dV.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * IV.p + "rem",
          height: 2 * IV.p + "rem"
        },
        children: [(0, dV.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${IV.l} ${IV.l}`,
          children: [GV.map(((VV, GV) => (0, dV.jsx)("path", {
            d: XV(GV),
            className: iV()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: GV === FV,
              EmoteWheelWedgeDisabled: null === VV
            }),
            onClick: GV => {
              GV.stopPropagation(), null !== VV && (null === MV || void 0 === MV || MV(VV))
            },
            "aria-label": null !== VV ? (0, fV.i)(VV).displayName : LV("emotes:emptySlot")
          }, GV))), (0, dV.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: IV.g,
            cy: IV.g,
            r: IV.j
          }), (0, dV.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: IV.g,
            cy: IV.g,
            r: IV.i
          }), null !== FV && (0, dV.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: XV(FV)
          })]
        }), GV.map(((VV, GV) => {
          const kV = (0, IV.v)(GV, lV.j),
            fV = IV.d * Math.cos(kV),
            KV = IV.d * Math.sin(kV);
          return (0, dV.jsx)("div", {
            className: iV()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: GV === FV,
              EmoteWheelSlotIconDisabled: null === VV
            }),
            style: {
              left: `calc(50% + ${fV}rem)`,
              top: `calc(50% + ${KV}rem)`,
              backgroundImage: null !== VV ? `url(${(0,yV.g)("emote",VV)})` : void 0
            },
            "aria-hidden": !0
          }, GV)
        })), (0, dV.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: kV
        })]
      })
    }
  },
  12894: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => BV,
      c: () => cV,
      d: () => pV
    });
    var kV = FV(76),
      iV = FV(7008),
      lV = FV(1472),
      fV = FV(1966),
      KV = FV(27),
      yV = FV(6432),
      IV = FV(3319),
      dV = FV(799),
      XV = FV(2645),
      MV = FV(2696),
      LV = FV(1565),
      jV = FV(21),
      RV = FV(2208),
      eV = FV(12899),
      gV = FV(12912),
      YV = FV(12907),
      wV = FV(12917),
      oV = FV(12805),
      OV = FV(12922),
      tV = FV(4634),
      qV = FV(12925),
      AV = (FV(12955), FV(1444));
    let TV = null;

    function cV() {
      return null !== TV
    }

    function pV() {
      return "pad" === TV
    }

    function aV() {
      return "inGame" === jV.e.get("gameState") && !(0, RV.n)()
    }
    const BV = (0, kV.memo)((function() {
      const {
        t: VV
      } = (0, LV.D)(), {
        userContext: GV
      } = (0, lV.e)(), [FV, jV] = (0, kV.useState)(null), [pV, BV] = (0, kV.useState)(null), mV = (0, kV.useRef)(null), DV = (0, kV.useCallback)((VV => {
        mV.current = VV, BV(VV)
      }), []), CV = (0, kV.useRef)(0), UV = (0, kV.useRef)(null), JV = (0, kV.useRef)({
        x: 0,
        y: 0
      }), EV = (0, kV.useRef)(null), [uV, rV] = (0, kV.useState)(0), ZV = (0, kV.useMemo)((() => {
        const VV = (0, tV.x)(GV);
        return (0, eV.p)(VV)
      }), [GV, uV, GV.getOwnedCosmeticPacks(), GV.dailyDrop]), {
        keptInPlace: WV,
        closedDrawing: vV,
        closedHighlightSlotIdx: SV,
        faceKey: PV,
        noteOpen: HV,
        noteClose: nV
      } = (0, qV.f)(ZV, cV);
      (0, MV.c)("cosmeticsUpdated", (VV => {
        VV.some((VV => VV.local && "emote" === VV.Ii)) && rV((VV => VV + 1))
      }));
      const xV = (0, kV.useRef)(!1),
        sV = (0, kV.useCallback)((function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === VV && (0, wV.g)(), xV.current = GV, HV(VV), JV.current = {
            x: 0,
            y: 0
          }, DV(null), jV(VV)
        }), [DV, HV]),
        NV = (0, kV.useCallback)((() => {
          nV(), jV(null), DV(null), JV.current = {
            x: 0,
            y: 0
          }
        }), [DV, nV]),
        zV = (0, kV.useCallback)((VV => {
          if (Date.now() < CV.current) return;
          const GV = (0, IV.i)(VV),
            FV = !!GV.holdUntilMove,
            kV = FV ? 600 : Math.ceil(1e3 * GV.animation.animation_length / IV.d) + 200;
          CV.current = Date.now() + kV, UV.current = VV, XV.gameBridge.send("playEmote", VV), XV.gameBridge.send("applyTemporaryThirdPerson", FV ? {} : {
            durationMs: kV
          })
        }), []);
      (0, fV.d)("requestToggleEmoteWheel", (() => {
        null === FV ? aV() && sV("click") : NV()
      })), (0, fV.d)("requestEmoteWheelHoldOpen", (() => {
        null === FV && aV() && sV((0, gV.e)() ? "hold" : "click")
      })), (0, fV.d)("requestEmoteWheelPadOpen", (VV => {
        null !== FV || !aV() || (0, oV.c)() || (0, OV.l)() || sV("pad", VV)
      })), (0, fV.d)("requestEmoteRepeatLast", (() => {
        if (null !== FV || !aV() || (0, oV.c)() || (0, OV.l)()) return;
        const VV = UV.current;
        null !== VV && ZV.includes(VV) ? zV(VV) : sV("pad", !0)
      }));
      const bV = () => {
        const VV = mV.current,
          GV = null !== VV ? ZV[VV] : null;
        null !== GV && "pad" === FV && Date.now() < CV.current || (NV(), null !== GV && zV(GV))
      };
      (0, fV.d)("emoteWheelPadAim", (VV => {
        if ("pad" !== FV) return;
        const GV = (0, YV.D)(VV, dV.j, mV.current);
        DV(null !== GV && null !== ZV[GV] ? GV : null)
      })), (0, fV.d)("requestEmoteWheelPadCommit", (VV => {
        "pad" !== FV || VV && xV.current || bV()
      })), (0, fV.d)("appManagerUpdated|activeInputDevice", (VV => {
        null !== FV && "pad" === FV !== ("gamepad" === VV) && NV()
      })), (0, kV.useLayoutEffect)((() => (TV = FV, (0, yV.v)("emoteWheel", "pad" === FV), KV.i.wX(yV.p), () => {
        TV = null, (0, yV.v)("emoteWheel", !1), KV.i.wX(yV.p)
      })), [FV]), (0, fV.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === FV && bV()
      })), (0, fV.d)("requestEmoteWheelClose", (() => {
        null !== FV && NV()
      })), (0, fV.d)("appManagerUpdated|gameState", (VV => {
        "inGame" !== VV && NV()
      })), (0, fV.d)("appManagerUpdated|menuStack", (() => {
        (0, RV.n)() && NV()
      })), (0, fV.d)("pointerLockUpdate", (VV => {
        VV || "hold" !== FV || NV()
      })), (0, kV.useEffect)((() => {
        if (null === FV) return;
        const VV = VV => {
          "Escape" === VV.key && (VV.stopImmediatePropagation(), VV.preventDefault(), NV())
        };
        return document.addEventListener("keydown", VV, !0), () => {
          document.removeEventListener("keydown", VV, !0)
        }
      }), [FV, NV]), (0, iV.e)(!0, "click" === FV, "EmoteWheelOverlay"), (0, kV.useEffect)((() => {
        if ("hold" === FV) return XV.gameBridge.send("holdEmoteWheel", !0), () => {
          XV.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [FV]), (0, kV.useEffect)((() => {
        if ("hold" !== FV) return;
        const VV = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          GV = YV.p * VV,
          kV = YV.o * VV,
          iV = VV => {
            let FV = JV.current.x + VV.movementX,
              iV = JV.current.y + VV.movementY;
            const lV = Math.hypot(FV, iV);
            if (lV > GV) {
              const VV = GV / lV;
              FV *= VV, iV *= VV
            }
            JV.current = {
              x: FV,
              y: iV
            }, DV(function(VV, GV, FV, kV) {
              if (Math.hypot(VV, GV) < FV) return null;
              const iV = (0, YV.t)(VV, GV, dV.j);
              return null === kV[iV] ? null : iV
            }(FV, iV, kV, ZV))
          };
        return document.addEventListener("mousemove", iV), () => {
          document.removeEventListener("mousemove", iV)
        }
      }), [FV, ZV, DV]);
      const hV = null === FV,
        QV = !hV || WV;
      if ((0, kV.useLayoutEffect)((() => {
          var VV;
          null === (VV = EV.current) || void 0 === VV || VV.toggleAttribute("inert", hV)
        }), [hV, QV]), !QV) return null;
      const VG = hV ? SV : "hold" === FV || "pad" === FV ? pV : null,
        GG = (0, eV.f)(ZV, hV ? SV : pV, VV);
      return (0, AV.jsx)("div", {
        ref: EV,
        className: (0, eV.j)({
          closed: hV,
          closedDrawing: vV,
          closedHighlight: null !== SV,
          pad: "pad" === FV
        }),
        "aria-hidden": !!hV || void 0,
        onMouseDown: hV ? void 0 : VV => {
          VV.target === VV.currentTarget && NV()
        },
        children: (0, AV.jsx)(eV.c, {
          slots: ZV,
          highlightedSlotIdx: VG,
          centreLabel: GG,
          onSelect: hV ? void 0 : VV => {
            NV(), zV(VV)
          }
        }, PV)
      })
    }))
  },
  12846: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => lV
    });
    var kV = FV(2626);
    const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
      fV = VV => "Space" === VV ? "_" : kV.h[VV]
  },
  12912: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(21);

    function iV() {
      return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12934: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      d: () => RV,
      f: () => jV,
      g: () => wV,
      h: () => eV,
      l: () => YV,
      p: () => gV
    });
    var kV = FV(76),
      iV = FV(4307),
      lV = FV(27),
      fV = FV(21),
      KV = FV(12943),
      yV = FV(12930),
      IV = FV(971),
      dV = FV(5006);
    const XV = 2e3,
      MV = 2,
      LV = 8;

    function jV(VV, GV) {
      let {
        lowPriority: FV = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kV = VV.map((VV => {
        const GV = new Image;
        return FV && (GV.fetchPriority = "low"), GV.src = VV, GV.decode().catch((() => {}))
      }));
      return new Promise((VV => {
        const FV = setTimeout((() => {
          VV("timed out")
        }), GV);
        Promise.all(kV).then((() => {
          clearTimeout(FV), VV("decoded")
        }))
      }))
    }

    function RV(VV) {
      let GV = 0,
        FV = 0;
      const kV = () => {
        GV++, GV > MV ? VV() : FV = requestAnimationFrame(kV)
      };
      return FV = requestAnimationFrame(kV), () => {
        cancelAnimationFrame(FV)
      }
    }

    function eV(VV) {
      let GV = () => {};
      const FV = () => {
        GV = (0, IV.d)((GV => {
          GV.timeRemaining() < LV ? FV() : VV()
        }))
      };
      return FV(), () => {
        GV()
      }
    }

    function gV(VV, GV) {
      let FV = () => {},
        kV = null;
      const iV = () => {
        FV = VV((() => {
          const VV = (0, dV.d)();
          null !== VV ? (kV = VV, GV(VV)) : FV = (0, dV.q)(iV)
        }))
      };
      return iV(), () => {
        var VV;
        FV(), null === (VV = kV) || void 0 === VV || VV()
      }
    }

    function YV(VV, GV) {
      return gV((GV => function(VV, GV) {
        let FV, kV = !1,
          iV = () => {};
        const lV = () => {
          if (kV) return;
          const fV = VV.pollMsUntilIdle();
          fV > 0 ? FV = setTimeout(lV, fV) : iV = (0, IV.d)((FV => {
            kV || (FV.timeRemaining() < LV || VV.pollMsUntilIdle() > 0 ? lV() : GV())
          }))
        };
        return lV(), () => {
          kV = !0, clearTimeout(FV), iV()
        }
      }(VV, GV)), GV)
    }

    function wV(VV, GV) {
      let {
        drawsOnShow: FV = !1,
        keepsWatching: IV = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dV = FV || IV,
        XV = (0, iV.k)(),
        [MV, LV] = (0, kV.useState)((() => XV.shown || !dV && fV.e.get("isAppSkipped"))),
        [jV, eV] = (0, kV.useState)(!1);
      return (0, kV.useEffect)((() => {
        if (MV) return;
        let FV, kV = !1,
          iV = () => {},
          jV = performance.now(),
          gV = () => {},
          wV = !dV,
          oV = null,
          OV = null,
          tV = !1,
          qV = null,
          AV = () => {};
        const TV = () => {
            var VV;
            AV(), null === (VV = qV) || void 0 === VV || VV.stop(), qV = null
          },
          cV = GV => {
            kV || (kV = !0, TV(), LV(!0), (0, KV.B)(VV, GV, performance.now() - jV))
          },
          pV = dV ? () => {} : XV.whenShown((() => {
            cV("cut short as the in-game UI showed")
          })),
          aV = lV.i.subscribe("appManagerUpdated|isAppSkipped", (GV => {
            if (GV && wV && IV && null !== OV) FV = OV, wV = !1, tV = !0, iV(), iV = () => {}, TV(), AV = () => {}, eV(!0), oV = FV, (0, KV.B)(VV, "paused by a full-screen prompt", performance.now() - jV);
            else if (GV && wV) cV("cut short by a full-screen prompt");
            else if (!GV && null !== oV) {
              const VV = oV;
              oV = null, VV()
            }
            var FV
          }));
        return wV && fV.e.get("isAppSkipped") && cV("cut short by a full-screen prompt"), kV || GV({
          over: () => kV,
          paused: () => tV,
          afterFrames: VV => {
            tV || (iV = RV((() => {
              kV || tV || VV()
            })))
          },
          whenShown: VV => {
            const GV = () => {
              kV || (wV = !0, tV ? (tV = !1, VV(), eV(!1)) : (jV = performance.now(), VV()))
            };
            IV && (OV = GV), gV = XV.whenShown((() => {
              fV.e.get("isAppSkipped") ? oV = GV : GV()
            }))
          },
          whenIdle: VV => {
            tV || (AV = YV(qV ??= (0, yV.d)(), (GV => {
              kV || tV ? GV() : VV(GV)
            })))
          },
          after: (VV, GV) => {
            FV = setTimeout((() => {
              kV || GV()
            }), VV)
          },
          finish: cV
        }), () => {
          kV = !0, clearTimeout(FV), iV(), TV(), pV(), gV(), lV.i.unsubscribe(aV)
        }
      }), []), !MV && !jV
    }
  },
  12907: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => LV,
      d: () => lV,
      g: () => KV,
      i: () => IV,
      j: () => yV,
      l: () => fV,
      o: () => iV,
      p: () => kV,
      q: () => jV,
      t: () => XV,
      v: () => dV,
      z: () => MV
    });
    const kV = 14,
      iV = 6,
      lV = (kV + iV) / 2,
      fV = 200,
      KV = fV / 2,
      yV = fV / 2 - 1,
      IV = iV / kV * (fV / 2),
      dV = (VV, GV) => -Math.PI / 2 + 2 * VV * Math.PI / GV,
      XV = (VV, GV, FV) => {
        const kV = 2 * Math.PI / FV;
        return (Math.round((Math.atan2(GV, VV) + Math.PI / 2) / kV) % FV + FV) % FV
      },
      MV = .5,
      LV = (VV, GV, FV) => Math.hypot(VV.x, VV.y) < MV ? FV : XV(VV.x, VV.y, GV),
      jV = (VV, GV, FV, kV, iV) => {
        const lV = Math.PI / GV,
          fV = dV(VV, GV),
          KV = fV - lV,
          yV = fV + lV,
          IV = (VV, GV) => `${FV+VV*Math.cos(GV)} ${FV+VV*Math.sin(GV)}`;
        return [`M ${IV(kV,KV)}`, `L ${IV(iV,KV)}`, `A ${iV} ${iV} 0 0 1 ${IV(iV,yV)}`, `L ${IV(kV,yV)}`, `A ${kV} ${kV} 0 0 0 ${IV(kV,KV)}`, "Z"].join(" ")
      }
  },
  12925: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      c: () => LV,
      f: () => jV
    });
    var kV = FV(76),
      iV = FV(21),
      lV = FV(12930),
      fV = FV(12934),
      KV = FV(5006),
      yV = FV(12899),
      IV = FV(12943),
      dV = FV(1754);
    const XV = 150,
      MV = 1e3;

    function LV() {
      const VV = (0, dV.n)("wheelClosedDraw");
      return "zero" === VV || "off" === VV ? VV : "nearZero"
    }

    function jV(VV, GV) {
      const [FV, dV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(!1), [eV, gV] = (0, kV.useState)(null), [YV, wV] = (0, kV.useState)(0), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(VV);
      OV.current = VV;
      const tV = (0, kV.useRef)(GV);
      tV.current = GV;
      const qV = (0, kV.useRef)(!1),
        AV = (0, kV.useCallback)((() => {
          qV.current && (qV.current = !1, (0, IV.j)(OV.current))
        }), []);
      (0, kV.useEffect)((() => AV), [AV]);
      const TV = (0, kV.useCallback)((VV => {
        const GV = oV.current;
        qV.current = !0, (0, IV.r)(VV, OV.current, null !== GV), null !== GV && (GV(), wV((VV => VV + 1))), dV(!0)
      }), []);
      return (0, kV.useEffect)((() => {
        const VV = LV();
        if ("off" === VV) return void(0, IV.i)();
        const GV = "nearZero" === VV,
          FV = GV ? "closed draw" : "closed raster at opacity 0",
          kV = (0, lV.d)(),
          jV = performance.now();
        let eV, YV = !1,
          wV = () => {},
          qV = () => {};
        const AV = () => {
            wV(), qV(), clearTimeout(eV)
          },
          TV = VV => {
            YV = !0, kV.stop(), (0, IV.m)(VV, performance.now() - jV, GV ? .004 : 0)
          },
          cV = VV => {
            wV = (0, fV.l)(kV, (GV => {
              if (tV.current() || iV.e.get("isAppSkipped")) return GV(), void(eV = setTimeout((() => {
                cV(VV)
              }), MV));
              VV(GV)
            }))
          },
          pV = () => {
            cV((VV => {
              if ((0, KV.l)("emote wheel highlight")) return VV(), void TV("its highlight drawn in the join's waits");
              const kV = (0, yV.m)(OV.current);
              if (kV < 0) return VV(), void TV("with no emote to highlight");
              const iV = () => {
                oV.current = null, gV(null), RV(!1)
              };
              oV.current = () => {
                AV(), iV(), pV()
              }, RV(GV), gV(kV);
              const lV = (0, KV.o)("emote wheel highlight");
              qV = (0, fV.d)((() => {
                eV = setTimeout((() => {
                  iV(), (0, IV.o)(FV, OV.current), GV && lV(), VV(), TV("with its highlight")
                }), XV)
              }))
            }))
          };
        return cV((VV => {
          dV(!0), RV(GV);
          const kV = (0, KV.o)("emote wheel closed");
          qV = (0, fV.d)((() => {
            RV(!1), (0, IV.o)(FV, OV.current), GV && kV(), VV(), (0, KV.l)("emote wheel highlight") ? TV("its highlight drawn in the join's waits") : (0, fV.f)((0, yV.d)(OV.current), fV.b).then((() => {
              YV || pV()
            }))
          }))
        })), () => {
          YV = !0, AV(), kV.stop(), oV.current = null
        }
      }), []), {
        keptInPlace: FV,
        closedDrawing: jV,
        closedHighlightSlotIdx: eV,
        faceKey: YV,
        noteOpen: TV,
        noteClose: AV
      }
    }
  },
  12982: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(76),
      iV = FV(12874),
      lV = FV(4304);

    function fV() {
      const VV = (0, lV.l)("shopInfo"),
        [, GV] = (0, kV.useState)((() => (0, iV.b)(VV)));
      return (0, lV.h)("shopInfo", (VV => {
        GV((0, iV.b)(VV))
      })), !(0, iV.b)(VV)
    }
  },
  12838: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => fV,
      h: () => KV,
      j: () => iV
    });
    var kV = FV(12846);
    const iV = VV => {
        const GV = [];
        VV.holdingGun && GV.push({
          kind: "reload"
        }), VV.touchscreenActionButton && GV.push({
          kind: "touchButton",
          label: VV.touchscreenActionButton
        });
        for (const lV of null !== (FV = null === (iV = VV.customButtons) || void 0 === iV ? void 0 : iV.filter(kV.f)) && void 0 !== FV ? FV : []) {
          var FV, iV;
          GV.push({
            kind: "customButton",
            id: lV.id,
            icon: lV.icon,
            description: lV.description
          })
        }
        return GV
      },
      lV = VV => VV.length >= 2,
      fV = VV => "specialAction" !== VV.kind,
      KV = (VV, GV) => {
        if (null === VV || null === GV) return VV === GV;
        if (VV.kind !== GV.kind) return !1;
        switch (VV.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return VV.action === GV.action;
          case "customButton":
            return VV.id === GV.id && VV.icon === GV.icon;
          case "touchButton":
            return VV.label === GV.label
        }
      }
  },
  12835: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      g: () => LV,
      j: () => XV,
      k: () => jV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(1966),
      fV = FV(12838),
      KV = FV(12854);
    let yV = null;
    const IV = () => yV,
      dV = VV => {
        (0, fV.h)(yV, VV) || (yV = VV, iV.i.wX(KV.e, yV))
      },
      XV = () => {
        const [VV, GV] = (0, kV.useState)(IV);
        return (0, lV.d)(KV.e, GV), VV
      };
    let MV = !1;
    const LV = VV => {
        VV !== MV && (MV = VV, iV.i.wX(KV.h, VV))
      },
      jV = () => {
        const [VV, GV] = (0, kV.useState)(MV);
        return (0, lV.d)(KV.h, GV), VV
      }
  },
  12854: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      e: () => kV,
      h: () => iV,
      i: () => KV,
      m: () => yV,
      o: () => IV,
      s: () => fV
    });
    const kV = "controllerActionHintChanged",
      iV = "controllerActionWheelHintChanged",
      lV = "controllerOpenChat",
      fV = "controllerSneakToggledChanged",
      KV = "controllerAttackLatchedChanged",
      yV = "controllerDropStackHoldChanged",
      IV = "controllerPickBlockHintChanged"
  },
  12787: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => lV,
      j: () => yV,
      l: () => KV
    });
    var kV = FV(1966),
      iV = FV(1920);
    const lV = "controllerInventoryCursorChanged",
      fV = {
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
      KV = () => {
        var VV, GV;
        return (0, kV.f)(lV, null !== (VV = null === (GV = (0, iV.f)()) || void 0 === GV ? void 0 : GV.getInventoryCursorState()) && void 0 !== VV ? VV : fV)
      },
      yV = () => {
        var VV, GV;
        return null !== (VV = null === (GV = (0, iV.f)()) || void 0 === GV ? void 0 : GV.isPadSteppingSlots()) && void 0 !== VV && VV
      }
  },
  12778: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      e: () => KV,
      g: () => yV,
      j: () => fV,
      l: () => lV,
      n: () => dV,
      r: () => XV
    });
    let kV = null;
    const iV = new Set,
      lV = VV => (kV = VV, () => {
        if (kV === VV) {
          kV = null;
          for (const VV of iV) VV()
        }
      }),
      fV = VV => (iV.add(VV), () => {
        iV.delete(VV)
      }),
      KV = () => kV,
      yV = () => null !== kV;
    let IV = null;
    const dV = VV => {
        IV = VV
      },
      XV = () => {
        const VV = IV;
        return IV = null, VV
      },
      MV = (VV, GV) => {
        var FV, kV;
        return null !== (FV = null !== (kV = VV.find((VV => VV.element === GV))) && void 0 !== kV ? kV : VV.find((VV => VV.element.contains(GV)))) && void 0 !== FV ? FV : null
      }
  },
  12789: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV
    });
    var kV = FV(76);
    const iV = new WeakMap,
      lV = VV => {
        var GV, FV;
        return null !== (GV = null === (FV = iV.get(VV)) || void 0 === FV ? void 0 : FV.current) && void 0 !== GV ? GV : null
      },
      fV = (VV, GV) => {
        const FV = (0, kV.useRef)(GV);
        FV.current = GV;
        const lV = (0, kV.useRef)(null);
        (0, kV.useEffect)((() => {
          const GV = VV.current,
            kV = lV.current;
          GV !== kV && (kV && iV.get(kV) === FV && iV.delete(kV), lV.current = GV, GV && iV.set(GV, FV))
        })), (0, kV.useEffect)((() => () => {
          const VV = lV.current;
          VV && iV.get(VV) === FV && iV.delete(VV), lV.current = null
        }), [])
      }
  },
  12964: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      g: () => yV,
      k: () => KV
    });
    FV(27);
    var kV = FV(2642),
      iV = FV(1920),
      lV = FV(1909);
    const fV = VV => {
        var GV, FV;
        return (0, lV.k)() && null !== (GV = null === (FV = (0, iV.f)()) || void 0 === FV ? void 0 : FV.getGlyphForNoaAction(VV)) && void 0 !== GV ? GV : null
      },
      KV = "controllerGlyph:",
      yV = VV => VV.startsWith(KV);
    lV.b, kV.e, kV.d
  },
  12237: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => yV,
      j: () => lV
    });
    const kV = (VV, GV) => {
        var FV, kV;
        return null !== (FV = VV && (null === (kV = Object.getOwnPropertyDescriptor(VV, GV)) || void 0 === kV ? void 0 : kV.get)) && void 0 !== FV ? FV : null
      },
      iV = VV => {
        const GV = VV.vendorName;
        return "string" === typeof GV ? GV : void 0
      },
      lV = VV => {
        const GV = VV;
        return {
          index: GV.index,
          id: GV.id,
          connected: GV.connected,
          mapping: GV.mapping,
          buttons: Array.from(GV.buttons, (VV => ({
            pressed: VV.pressed,
            value: VV.value
          }))),
          axes: Array.from(GV.axes),
          vendorName: iV(VV)
        }
      },
      fV = ((VV, GV) => {
        const FV = kV(VV, "index"),
          lV = kV(VV, "id"),
          fV = kV(VV, "connected"),
          KV = kV(VV, "mapping"),
          yV = kV(VV, "buttons"),
          IV = kV(VV, "axes"),
          dV = kV(GV, "pressed"),
          XV = kV(GV, "value");
        return FV && lV && fV && KV && yV && IV && dV && XV ? VV => {
          const GV = yV.call(VV),
            kV = IV.call(VV),
            MV = {
              index: Number(FV.call(VV)),
              id: String(lV.call(VV)),
              connected: !0 === fV.call(VV),
              mapping: String(KV.call(VV)),
              buttons: [],
              axes: [],
              vendorName: iV(VV)
            };
          for (let FV = 0; FV < GV.length; FV++) MV.buttons.push({
            pressed: !0 === dV.call(GV[FV]),
            value: Number(XV.call(GV[FV]))
          });
          for (let FV = 0; FV < kV.length; FV++) MV.axes.push(Number(kV[FV]));
          return MV
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      KV = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      yV = () => KV ? KV.call(navigator) : []
  },
  12232: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      g: () => kV,
      h: () => lV,
      i: () => iV
    });
    const kV = {
        min: .1,
        max: .3
      },
      iV = 1e3,
      lV = 100;
    class fV {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(VV, GV) {
        const FV = null === this.lastMs ? 0 : Math.min(Math.max(0, GV - this.lastMs), lV);
        this.lastMs = GV;
        const fV = Math.hypot(VV.x, VV.y);
        if (fV >= kV.max) return this.anchor = null, void(this.returning = !0);
        fV >= kV.min || (this.returning = !1);
        const KV = this.anchor;
        if (!KV || Math.hypot(VV.x - KV.x, VV.y - KV.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: VV.x,
          y: VV.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += FV, this.steadyMs < iV) return;
        const yV = Math.max(fV, Math.hypot(KV.x, KV.y));
        yV < kV.min ? this.deadzone = 0 : this.returning && (this.deadzone = yV + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(VV) {
        return Math.hypot(VV.x, VV.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : VV
      }
    }
  },
  12241: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    const kV = VV => ({
        pressed: VV,
        value: VV ? 1 : 0
      }),
      iV = VV => {
        const GV = GV => {
            var FV;
            return null !== (FV = VV.buttons[GV]) && void 0 !== FV ? FV : kV(!1)
          },
          FV = GV => {
            var FV;
            return null !== (FV = VV.axes[GV]) && void 0 !== FV ? FV : 0
          },
          iV = VV.axes.length > 9,
          lV = iV ? (VV => {
            const GV = 0 !== VV;
            return {
              up: GV && (VV >= -1 && VV < -.7 || VV >= .95 && VV <= 1),
              right: GV && VV >= -.75 && VV < -.1,
              down: GV && VV >= -.2 && VV < .45,
              left: GV && VV >= .4 && VV <= 1
            }
          })(FV(9)) : {
            up: FV(5) < -.5,
            down: FV(5) > .5,
            left: FV(4) < -.5,
            right: FV(4) > .5
          };
        return {
          ...VV,
          mapping: "standard",
          buttons: [GV(1), GV(2), GV(0), GV(3), GV(4), GV(5), GV(6), GV(7), GV(8), GV(9), GV(10), GV(11), kV(lV.up), kV(lV.down), kV(lV.left), kV(lV.right), GV(12)],
          axes: [FV(0), FV(1), FV(2), FV(iV ? 5 : 3)]
        }
      }
  },
  12809: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      h: () => iV
    });
    let kV = null;
    const iV = function(VV) {
        const GV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kV = GV, () => {
          kV === GV && (kV = null)
        }
      },
      lV = () => {
        var VV;
        return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
      }
  },
  12922: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => fV,
      f: () => lV,
      i: () => kV,
      j: () => KV,
      l: () => IV,
      m: () => dV
    });
    const kV = "controllerActionWheelOpen",
      iV = "controllerActionWheelAim",
      lV = "controllerActionWheelCommit",
      fV = "controllerActionWheelClose",
      KV = "controllerActionWheelPick";
    let yV = !1;
    const IV = () => yV,
      dV = VV => {
        yV = VV
      }
  },
  12917: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      g: () => iV
    });
    let kV = 0;
    const iV = () => {
        kV++
      },
      lV = () => kV
  },
  12805: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => iV,
      k: () => fV,
      m: () => lV,
      p: () => kV,
      r: () => IV
    });
    const kV = "controllerQuickChatWheelOpen",
      iV = "controllerQuickChatWheelAim",
      lV = "controllerQuickChatWheelCommit",
      fV = "controllerQuickChatWheelClose";
    let KV = !1;
    const yV = () => KV,
      IV = VV => {
        KV = VV
      }
  },
  12951: (VV, GV, FV) => {
    function kV(VV, GV) {
      return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(GV * VV.length))]
    }

    function iV(VV) {
      return VV.toFixed(1)
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    })
  },
  12943: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => jV,
      E: () => BV,
      H: () => LV,
      d: () => eV,
      e: () => RV,
      i: () => oV,
      j: () => JV,
      m: () => gV,
      o: () => DV,
      r: () => UV,
      s: () => AV,
      w: () => YV,
      x: () => wV
    });
    var kV = FV(27),
      iV = FV(12947),
      lV = FV(12951),
      fV = FV(1754);
    const KV = 40;
    let yV = !1,
      IV = null,
      dV = null,
      XV = 0;

    function MV() {
      let VV = 0;
      return GV => {
        VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
      }
    }

    function LV() {
      if (XV = 0, yV) return;
      yV = !0, document.hidden && (IV = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (IV = performance.now(), dV = null) : dV = performance.now()
      }));
      const VV = MV();
      kV.i.subscribe("cameraZoomSet", (GV => {
        0 === XV && GV > 0 ? VV(`zoom left first person (to ${GV.toFixed(1)})`) : XV > 0 && 0 === GV && VV("zoom back to first person"), XV = GV
      }));
      const GV = MV(),
        FV = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [iV, lV] of Object.entries(FV)) kV.i.subscribe(iV, (() => {
        GV(`emote wheel asked for (${lV})`)
      }))
    }

    function jV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `${VV} prewarm ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function RV(VV, GV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `chat effect prewarm scope ${VV}, worn in the room: [${GV.join(", ")}], at ${(0,lV.b)(performance.now())} ms`)
    }

    function eV(VV, GV, FV) {
      if ((0, fV.o)("frame")) {
        const kV = "menu" === FV ? "for the menu's tiles" : "for a player present";
        (0, fV.l)("frame", `chat effect prewarm drew ${VV} ${kV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
      }
    }

    function gV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel drawn closed (opacity ${FV}) ${VV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function YV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm ${VV} ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function wV(VV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm off (${VV}), at ${(0,lV.b)(performance.now())} ms`)
    }

    function oV() {
      (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,lV.b)(performance.now())} ms`)
    }
    const OV = 1e3,
      tV = 5e3,
      qV = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function AV(VV) {
      var GV;
      qV.watching && (qV.frames++, qV.longestMs = Math.max(qV.longestMs, VV), null !== (GV = pV) && void 0 !== GV && GV.tailOver && CV())
    }
    let TV = "unknown",
      cV = null,
      pV = null,
      aV = 0;

    function BV(VV) {
      TV = VV
    }

    function mV(VV) {
      return VV.join(",")
    }

    function DV(VV, GV) {
      cV = {
        atMs: performance.now(),
        by: VV,
        slots: mV(GV)
      }
    }

    function CV() {
      var VV;
      const GV = pV;
      if (null === GV) return;
      pV = null, null !== GV.timer && clearTimeout(GV.timer);
      const {
        longestMs: FV,
        frames: kV
      } = qV;
      qV.watching = !1;
      const iV = performance.now(),
        yV = null !== (VV = GV.closedMs) && void 0 !== VV ? VV : iV,
        IV = `to ${Math.round(iV-yV)} ms after its close ${Math.round(yV-GV.openedMs)} ms in`,
        dV = 0 === kV ? "no drawn frames counted" : `longest frame ${(0,lV.b)(FV)} ms of ${kV}`;
      aV++, (0, fV.l)("frame", `${GV.text}; ${dV} ${IV}${aV===KV?" (last of these lines)":""}`)
    }

    function UV(VV, GV, FV) {
      if (null !== pV && null === pV.closedMs) return;
      if (CV(), !(0, fV.o)("frame") || aV >= KV) return;
      const kV = performance.now(),
        yV = (0, iV.b)(),
        XV = [`emote wheel opened (${VV}) at ${(0,lV.b)(kV)} ms`];
      null === cV ? XV.push("never drawn before", null === yV ? "no render loss" : "a render loss before") : XV.push(`last drawn ${Math.round(kV-cV.atMs)} ms before (${cV.by})`, cV.slots === mV(GV) ? "slots same" : "slots changed", null !== yV && yV >= cV.atMs ? "a render loss since" : "no render loss since"), XV.push(FV ? "face drawn afresh" : "face same", function(VV) {
        return null === IV ? "page not hidden since the frame topic started" : null === dV ? `page hidden ${Math.round(VV-IV)} ms before, not shown since` : `page last hidden ${Math.round(VV-IV)} ms before (for ${Math.round(dV-IV)} ms)`
      }(kV), `backend ${TV}`), pV = {
        openedMs: kV,
        closedMs: null,
        tailOver: !1,
        text: XV.join(", "),
        timer: null
      }, qV.longestMs = 0, qV.frames = 0, qV.watching = !0
    }

    function JV(VV) {
      DV("open", VV);
      const GV = pV;
      null !== GV && null === GV.closedMs && (GV.closedMs = performance.now(), GV.timer = setTimeout((() => {
        GV.tailOver = !0, GV.timer = setTimeout(CV, tV)
      }), OV))
    }
  },
  12930: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV
    });
    var kV = FV(1690),
      iV = FV(2429),
      lV = FV(12237),
      fV = FV(1922),
      KV = FV(12232),
      yV = FV(1935),
      IV = FV(12241),
      dV = FV(1266);
    const XV = 2e3,
      MV = 300,
      LV = .25,
      jV = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      RV = ["pointermove", "touchmove"];

    function eV() {
      let VV = performance.now();
      const GV = function(VV) {
          const GV = new Map,
            FV = (FV, kV, iV) => {
              var lV;
              if ("standard" === FV.mapping) return FV.axes.slice(0, 4);
              if (!(0, fV.e)(FV, VV)) return [];
              const yV = `${kV}:${FV.id}`,
                IV = null !== (lV = GV.get(yV)) && void 0 !== lV ? lV : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return GV.set(yV, IV), FV.axes.slice(0, 4).map(((VV, GV) => {
                if (!IV.counts[GV]) {
                  var FV;
                  const kV = Math.abs(VV) <= LV ? null !== (FV = IV.sinceMs[GV]) && void 0 !== FV ? FV : iV : null;
                  IV.sinceMs[GV] = kV, IV.counts[GV] = null !== kV && iV - kV >= KV.i
                }
                return IV.counts[GV] ? VV : 0
              }))
            };
          return () => function(VV) {
            let GV = [];
            try {
              GV = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const FV = performance.now();
            for (const [kV, iV] of Array.from(GV).entries()) {
              if (!iV) continue;
              const GV = (0, lV.j)(iV),
                fV = (0, yV.i)(GV) ? (0, IV.e)(GV) : GV,
                KV = VV(fV, kV, FV);
              if (fV.buttons.some((VV => VV.pressed)) || KV.some((VV => Math.abs(VV) > LV))) return !0
            }
            return !1
          }(FV)
        }((0, fV.i)()),
        FV = new Set,
        eV = new Set,
        gV = GV => {
          VV = performance.now(), GV instanceof KeyboardEvent ? "keyup" === GV.type ? ("Meta" === GV.key && FV.clear(), FV.delete(GV.code)) : GV.metaKey || FV.add(GV.code) : "pointerdown" === GV.type ? eV.add(GV.pointerId) : "pointerup" !== GV.type && "pointercancel" !== GV.type || eV.delete(GV.pointerId)
        },
        YV = () => {
          FV.clear(), eV.clear()
        };
      for (const kV of jV) window.addEventListener(kV, gV, {
        capture: !0,
        passive: !0
      });
      const wV = RV.map((VV => (0, dV.e)(VV, gV)));
      return window.addEventListener("blur", YV), {
        pollMsUntilIdle: () => {
          const lV = performance.now();
          return (FV.size > 0 || eV.size > 0 || "visible" !== document.visibilityState || (0, iV.e)(document.activeElement) || GV()) && (VV = lV), Math.max(0, VV + ((0, kV.h)() ? MV : XV) - lV)
        },
        stop: () => {
          for (const VV of jV) window.removeEventListener(VV, gV, {
            capture: !0
          });
          for (const VV of wV) VV();
          window.removeEventListener("blur", YV)
        }
      }
    }
  },
  12874: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV
    });
    var kV = FV(12876),
      iV = FV(472),
      lV = FV(862);

    function fV(VV) {
      var GV, FV;
      if ((0, iV.E)(VV)) return !0;
      const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
      for (const iV in VV) {
        const GV = VV[iV];
        if (null !== GV && void 0 !== GV && GV.items)
          for (const VV in GV.items)
            if ((0, kV.n)(GV.items[VV], fV)) return !1
      }
      return !0
    }
  },
  12955: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);