export const id = 228;
export const ids = [228];
export const modules = {
  13804: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => cK,
      i: () => tK,
      j: () => RK,
      k: () => jK,
      m: () => sK,
      p: () => vK
    });
    iK(59);
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(722),
      XK = iK(3757),
      VK = iK(1496),
      rK = iK(5766),
      QK = iK(13810),
      WK = iK(1368);

    function UK(KK) {
      return (0, QK.y)(KK, AK.i, QK.h, QK.l, QK.p)
    }

    function vK(KK) {
      const wK = [];
      for (let pK = 0; pK < AK.i; pK++) {
        var iK;
        wK.push(null !== (iK = KK[pK]) && void 0 !== iK ? iK : null)
      }
      return wK
    }

    function sK(KK) {
      return KK.findIndex((KK => null !== KK))
    }

    function jK(KK) {
      let {
        closed: wK,
        closedDrawing: iK,
        closedHighlight: pK,
        pad: AK = !1
      } = KK;
      return aK()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: AK,
        EmoteWheelOverlayClosed: wK,
        EmoteWheelOverlayClosedDrawing: wK && iK,
        EmoteWheelOverlayClosedHighlight: wK && pK
      })
    }

    function tK(KK) {
      return KK.flatMap((KK => {
        const wK = null !== KK ? (0, rK.e)("emote", KK) : null;
        return null !== wK ? [wK] : []
      }))
    }

    function RK(KK, wK, iK) {
      const pK = null !== wK ? KK[wK] : null;
      return null !== pK ? (0, XK.h)(pK).displayName : iK("emotes:pickEmote")
    }

    function cK(KK) {
      let {
        slots: wK,
        highlightedSlotIdx: iK,
        centreLabel: pK,
        onSelect: vK
      } = KK;
      const {
        t: sK
      } = (0, VK.C)();
      return (0, WK.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * QK.v + "rem",
          height: 2 * QK.v + "rem"
        },
        children: [(0, WK.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${QK.r} ${QK.r}`,
          children: [wK.map(((KK, wK) => (0, WK.jsx)("path", {
            d: UK(wK),
            "data-click-sound": vK && null !== KK ? "on" : void 0,
            className: aK()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: wK === iK,
              EmoteWheelWedgeDisabled: null === KK
            }),
            onClick: wK => {
              wK.stopPropagation(), null !== KK && (null === vK || void 0 === vK || vK(KK))
            },
            "aria-label": null !== KK ? (0, XK.h)(KK).displayName : sK("emotes:emptySlot")
          }, wK))), (0, WK.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: QK.h,
            cy: QK.h,
            r: QK.p
          }), (0, WK.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: QK.h,
            cy: QK.h,
            r: QK.l
          }), null !== iK && (0, WK.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: UK(iK)
          })]
        }), wK.map(((KK, wK) => {
          const pK = (0, QK.D)(wK, AK.i),
            XK = QK.e * Math.cos(pK),
            VK = QK.e * Math.sin(pK);
          return (0, WK.jsx)("div", {
            className: aK()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: wK === iK,
              EmoteWheelSlotIconDisabled: null === KK
            }),
            style: {
              left: `calc(50% + ${XK}rem)`,
              top: `calc(50% + ${VK}rem)`,
              backgroundImage: null !== KK ? `url(${(0,rK.e)("emote",KK)})` : void 0
            },
            "aria-hidden": !0
          }, wK)
        })), (0, WK.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: pK
        })]
      })
    }
  },
  13799: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => CK,
      g: () => hK,
      j: () => NK
    });
    var pK = iK(59),
      aK = iK(7692),
      AK = iK(1397),
      XK = iK(1966),
      VK = iK(29),
      rK = iK(7072),
      QK = iK(3757),
      WK = iK(722),
      UK = iK(2742),
      vK = iK(2796),
      sK = iK(1496),
      jK = iK(26),
      tK = iK(2190),
      RK = iK(13804),
      cK = iK(13815),
      PK = iK(13810),
      uK = iK(13819),
      YK = iK(13707),
      qK = iK(13822),
      gK = iK(5373),
      IK = iK(13827),
      LK = (iK(13857), iK(1368));
    let HK = null;

    function hK() {
      return null !== HK
    }

    function NK() {
      return "pad" === HK
    }

    function bK() {
      return "inGame" === jK.e.get("gameState") && !(0, tK.s)()
    }
    const CK = (0, pK.memo)((function() {
      const {
        t: KK
      } = (0, sK.C)(), {
        userContext: wK
      } = (0, AK.c)(), [iK, jK] = (0, pK.useState)(null), [NK, CK] = (0, pK.useState)(null), DK = (0, pK.useRef)(null), JK = (0, pK.useCallback)((KK => {
        DK.current = KK, CK(KK)
      }), []), MK = (0, pK.useRef)(0), OK = (0, pK.useRef)(null), dK = (0, pK.useRef)({
        x: 0,
        y: 0
      }), fK = (0, pK.useRef)(null), [eK, oK] = (0, pK.useState)(0), FK = (0, pK.useMemo)((() => {
        const KK = (0, gK.v)(wK);
        return (0, RK.p)(KK)
      }), [wK, eK, wK.getOwnedCosmeticPacks(), wK.dailyDrop]), {
        keptInPlace: ZK,
        closedDrawing: xK,
        closedHighlightSlotIdx: yK,
        faceKey: zK,
        noteOpen: SK,
        noteClose: mK
      } = (0, IK.d)(FK, hK);
      (0, vK.c)("cosmeticsUpdated", (KK => {
        KK.some((KK => KK.local && "emote" === KK.wa)) && oK((KK => KK + 1))
      }));
      const TK = (0, pK.useRef)(!1),
        GK = (0, pK.useCallback)((function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === KK && (0, uK.f)(), TK.current = wK, SK(KK), dK.current = {
            x: 0,
            y: 0
          }, JK(null), jK(KK)
        }), [JK, SK]),
        EK = (0, pK.useCallback)((() => {
          mK(), jK(null), JK(null), dK.current = {
            x: 0,
            y: 0
          }
        }), [JK, mK]),
        kK = (0, pK.useCallback)((KK => {
          if (Date.now() < MK.current) return;
          const wK = (0, QK.h)(KK),
            iK = !!wK.holdUntilMove,
            pK = iK ? 600 : Math.ceil(1e3 * wK.animation.animation_length / QK.b) + 200;
          MK.current = Date.now() + pK, OK.current = KK, UK.gameBridge.send("playEmote", KK), UK.gameBridge.send("applyTemporaryThirdPerson", iK ? {} : {
            durationMs: pK
          })
        }), []);
      (0, XK.f)("requestToggleEmoteWheel", (() => {
        null === iK ? bK() && GK("click") : EK()
      })), (0, XK.f)("requestEmoteWheelHoldOpen", (() => {
        null === iK && bK() && GK((0, cK.e)() ? "hold" : "click")
      })), (0, XK.f)("requestEmoteWheelPadOpen", (KK => {
        null !== iK || !bK() || (0, YK.d)() || (0, qK.r)() || GK("pad", KK)
      })), (0, XK.f)("requestEmoteRepeatLast", (() => {
        if (null !== iK || !bK() || (0, YK.d)() || (0, qK.r)()) return;
        const KK = OK.current;
        null !== KK && FK.includes(KK) ? kK(KK) : GK("pad", !0)
      }));
      const lK = () => {
        const KK = DK.current,
          wK = null !== KK ? FK[KK] : null;
        null !== wK && "pad" === iK && Date.now() < MK.current || (EK(), null !== wK && kK(wK))
      };
      (0, XK.f)("emoteWheelPadAim", (KK => {
        if ("pad" !== iK) return;
        const wK = (0, PK.I)(KK, WK.i, DK.current);
        JK(null !== wK && null !== FK[wK] ? wK : null)
      })), (0, XK.f)("requestEmoteWheelPadCommit", (KK => {
        "pad" !== iK || KK && TK.current || lK()
      })), (0, XK.f)("appManagerUpdated|activeInputDevice", (KK => {
        null !== iK && "pad" === iK !== ("gamepad" === KK) && EK()
      })), (0, pK.useLayoutEffect)((() => (HK = iK, (0, rK.s)("emoteWheel", "pad" === iK), VK.m.OU(rK.l), () => {
        HK = null, (0, rK.s)("emoteWheel", !1), VK.m.OU(rK.l)
      })), [iK]), (0, XK.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === iK && lK()
      })), (0, XK.f)("requestEmoteWheelClose", (() => {
        null !== iK && EK()
      })), (0, XK.f)("appManagerUpdated|gameState", (KK => {
        "inGame" !== KK && EK()
      })), (0, XK.f)("appManagerUpdated|menuStack", (() => {
        (0, tK.s)() && EK()
      })), (0, XK.f)("pointerLockUpdate", (KK => {
        KK || "hold" !== iK || EK()
      })), (0, pK.useEffect)((() => {
        if (null === iK) return;
        const KK = KK => {
          "Escape" === KK.key && (KK.stopImmediatePropagation(), KK.preventDefault(), EK())
        };
        return document.addEventListener("keydown", KK, !0), () => {
          document.removeEventListener("keydown", KK, !0)
        }
      }), [iK, EK]), (0, aK.b)(!0, "click" === iK, "EmoteWheelOverlay"), (0, pK.useEffect)((() => {
        if ("hold" === iK) return UK.gameBridge.send("holdEmoteWheel", !0), () => {
          UK.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [iK]), (0, pK.useEffect)((() => {
        if ("hold" !== iK) return;
        const KK = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          wK = PK.v * KK,
          pK = PK.s * KK,
          aK = KK => {
            let iK = dK.current.x + KK.movementX,
              aK = dK.current.y + KK.movementY;
            const AK = Math.hypot(iK, aK);
            if (AK > wK) {
              const KK = wK / AK;
              iK *= KK, aK *= KK
            }
            dK.current = {
              x: iK,
              y: aK
            }, JK(function(KK, wK, iK, pK) {
              if (Math.hypot(KK, wK) < iK) return null;
              const aK = (0, PK.z)(KK, wK, WK.i);
              return null === pK[aK] ? null : aK
            }(iK, aK, pK, FK))
          };
        return document.addEventListener("mousemove", aK), () => {
          document.removeEventListener("mousemove", aK)
        }
      }), [iK, FK, JK]);
      const nK = null === iK,
        BK = !nK || ZK;
      if ((0, pK.useLayoutEffect)((() => {
          var KK;
          null === (KK = fK.current) || void 0 === KK || KK.toggleAttribute("inert", nK)
        }), [nK, BK]), !BK) return null;
      const Kw = nK ? yK : "hold" === iK || "pad" === iK ? NK : null,
        ww = (0, RK.j)(FK, nK ? yK : NK, KK);
      return (0, LK.jsx)("div", {
        ref: fK,
        className: (0, RK.k)({
          closed: nK,
          closedDrawing: xK,
          closedHighlight: null !== yK,
          pad: "pad" === iK
        }),
        "aria-hidden": !!nK || void 0,
        onMouseDown: nK ? void 0 : KK => {
          KK.target === KK.currentTarget && EK()
        },
        children: (0, LK.jsx)(RK.e, {
          slots: FK,
          highlightedSlotIdx: Kw,
          centreLabel: ww,
          onSelect: nK ? void 0 : KK => {
            EK(), kK(KK)
          }
        }, zK)
      })
    }))
  },
  13751: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      d: () => AK
    });
    var pK = iK(2727);
    const aK = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      AK = KK => "string" === typeof KK.icon && "" !== KK.icon && "string" === typeof KK.keycode && aK.test(KK.keycode),
      XK = KK => "Space" === KK ? "_" : pK.k[KK]
  },
  13815: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(26);

    function aK() {
      return !pK.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13840: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      i: () => tK,
      m: () => jK,
      o: () => uK,
      p: () => RK,
      t: () => PK,
      v: () => cK
    });
    var pK = iK(59),
      aK = iK(5003),
      AK = iK(29),
      XK = iK(26),
      VK = iK(13844),
      rK = iK(13831),
      QK = iK(896),
      WK = iK(5740);
    const UK = 2e3,
      vK = 2,
      sK = 8;

    function jK(KK, wK) {
      let {
        lowPriority: iK = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = KK.map((KK => {
        const wK = new Image;
        return iK && (wK.fetchPriority = "low"), wK.src = KK, wK.decode().catch((() => {}))
      }));
      return new Promise((KK => {
        const iK = setTimeout((() => {
          KK("timed out")
        }), wK);
        Promise.all(pK).then((() => {
          clearTimeout(iK), KK("decoded")
        }))
      }))
    }

    function tK(KK) {
      let wK = 0,
        iK = 0;
      const pK = () => {
        wK++, wK > vK ? KK() : iK = requestAnimationFrame(pK)
      };
      return iK = requestAnimationFrame(pK), () => {
        cancelAnimationFrame(iK)
      }
    }

    function RK(KK) {
      let wK = () => {};
      const iK = () => {
        wK = (0, QK.f)((wK => {
          wK.timeRemaining() < sK ? iK() : KK()
        }))
      };
      return iK(), () => {
        wK()
      }
    }

    function cK(KK, wK) {
      let iK = () => {},
        pK = null;
      const aK = () => {
        iK = KK((() => {
          const KK = (0, WK.c)();
          null !== KK ? (pK = KK, wK(KK)) : iK = (0, WK.r)(aK)
        }))
      };
      return aK(), () => {
        var KK;
        iK(), null === (KK = pK) || void 0 === KK || KK()
      }
    }

    function PK(KK, wK) {
      return cK((wK => function(KK, wK) {
        let iK, pK = !1,
          aK = () => {};
        const AK = () => {
          if (pK) return;
          const XK = KK.pollMsUntilIdle();
          XK > 0 ? iK = setTimeout(AK, XK) : aK = (0, QK.f)((iK => {
            pK || (iK.timeRemaining() < sK || KK.pollMsUntilIdle() > 0 ? AK() : wK())
          }))
        };
        return AK(), () => {
          pK = !0, clearTimeout(iK), aK()
        }
      }(KK, wK)), wK)
    }

    function uK(KK, wK) {
      let {
        drawsOnShow: iK = !1,
        keepsWatching: QK = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const WK = iK || QK,
        UK = (0, aK.p)(),
        [vK, sK] = (0, pK.useState)((() => UK.shown || !WK && XK.e.get("isAppSkipped"))),
        [jK, RK] = (0, pK.useState)(!1);
      return (0, pK.useEffect)((() => {
        if (vK) return;
        let iK, pK = !1,
          aK = () => {},
          jK = performance.now(),
          cK = () => {},
          uK = !WK,
          YK = null,
          qK = null,
          gK = !1,
          IK = null,
          LK = () => {};
        const HK = () => {
            var KK;
            LK(), null === (KK = IK) || void 0 === KK || KK.stop(), IK = null
          },
          hK = wK => {
            pK || (pK = !0, HK(), sK(!0), (0, VK.E)(KK, wK, performance.now() - jK))
          },
          NK = WK ? () => {} : UK.whenShown((() => {
            hK("cut short as the in-game UI showed")
          })),
          bK = AK.m.subscribe("appManagerUpdated|isAppSkipped", (wK => {
            if (wK && uK && QK && null !== qK) iK = qK, uK = !1, gK = !0, aK(), aK = () => {}, HK(), LK = () => {}, RK(!0), YK = iK, (0, VK.E)(KK, "paused by a full-screen prompt", performance.now() - jK);
            else if (wK && uK) hK("cut short by a full-screen prompt");
            else if (!wK && null !== YK) {
              const KK = YK;
              YK = null, KK()
            }
            var iK
          }));
        return uK && XK.e.get("isAppSkipped") && hK("cut short by a full-screen prompt"), pK || wK({
          over: () => pK,
          paused: () => gK,
          afterFrames: KK => {
            gK || (aK = tK((() => {
              pK || gK || KK()
            })))
          },
          whenShown: KK => {
            const wK = () => {
              pK || (uK = !0, gK ? (gK = !1, KK(), RK(!1)) : (jK = performance.now(), KK()))
            };
            QK && (qK = wK), cK = UK.whenShown((() => {
              XK.e.get("isAppSkipped") ? YK = wK : wK()
            }))
          },
          whenIdle: KK => {
            gK || (LK = PK(IK ??= (0, rK.b)(), (wK => {
              pK || gK ? wK() : KK(wK)
            })))
          },
          after: (KK, wK) => {
            iK = setTimeout((() => {
              pK || wK()
            }), KK)
          },
          finish: hK
        }), () => {
          pK = !0, clearTimeout(iK), aK(), HK(), NK(), cK(), AK.m.unsubscribe(bK)
        }
      }), []), !vK && !jK
    }
  },
  13810: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => WK,
      G: () => vK,
      I: () => sK,
      e: () => AK,
      h: () => VK,
      l: () => QK,
      p: () => rK,
      r: () => XK,
      s: () => aK,
      v: () => pK,
      y: () => jK,
      z: () => UK
    });
    const pK = 14,
      aK = 6,
      AK = (pK + aK) / 2,
      XK = 200,
      VK = XK / 2,
      rK = XK / 2 - 1,
      QK = aK / pK * (XK / 2),
      WK = (KK, wK) => -Math.PI / 2 + 2 * KK * Math.PI / wK,
      UK = (KK, wK, iK) => {
        const pK = 2 * Math.PI / iK;
        return (Math.round((Math.atan2(wK, KK) + Math.PI / 2) / pK) % iK + iK) % iK
      },
      vK = .5,
      sK = (KK, wK, iK) => Math.hypot(KK.x, KK.y) < vK ? iK : UK(KK.x, KK.y, wK),
      jK = (KK, wK, iK, pK, aK) => {
        const AK = Math.PI / wK,
          XK = WK(KK, wK),
          VK = XK - AK,
          rK = XK + AK,
          QK = (KK, wK) => `${iK+KK*Math.cos(wK)} ${iK+KK*Math.sin(wK)}`;
        return [`M ${QK(pK,VK)}`, `L ${QK(aK,VK)}`, `A ${aK} ${aK} 0 0 1 ${QK(aK,rK)}`, `L ${QK(pK,rK)}`, `A ${pK} ${pK} 0 0 0 ${QK(pK,VK)}`, "Z"].join(" ")
      }
  },
  13827: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => sK,
      d: () => jK
    });
    var pK = iK(59),
      aK = iK(26),
      AK = iK(13831),
      XK = iK(13840),
      VK = iK(5740),
      rK = iK(13804),
      QK = iK(13844),
      WK = iK(2373);
    const UK = 150,
      vK = 1e3;

    function sK() {
      const KK = (0, WK.m)("wheelClosedDraw");
      return "zero" === KK || "off" === KK ? KK : "nearZero"
    }

    function jK(KK, wK) {
      const [iK, WK] = (0, pK.useState)(!1), [jK, tK] = (0, pK.useState)(!1), [RK, cK] = (0, pK.useState)(null), [PK, uK] = (0, pK.useState)(0), YK = (0, pK.useRef)(null), qK = (0, pK.useRef)(KK);
      qK.current = KK;
      const gK = (0, pK.useRef)(wK);
      gK.current = wK;
      const IK = (0, pK.useRef)(!1),
        LK = (0, pK.useCallback)((() => {
          IK.current && (IK.current = !1, (0, QK.l)(qK.current))
        }), []);
      (0, pK.useEffect)((() => LK), [LK]);
      const HK = (0, pK.useCallback)((KK => {
        const wK = YK.current;
        IK.current = !0, (0, QK.t)(KK, qK.current, null !== wK), null !== wK && (wK(), uK((KK => KK + 1))), WK(!0)
      }), []);
      return (0, pK.useEffect)((() => {
        const KK = sK();
        if ("off" === KK) return void(0, QK.j)();
        const wK = "nearZero" === KK,
          iK = wK ? "closed draw" : "closed raster at opacity 0",
          pK = (0, AK.b)(),
          jK = performance.now();
        let RK, PK = !1,
          uK = () => {},
          IK = () => {};
        const LK = () => {
            uK(), IK(), clearTimeout(RK)
          },
          HK = KK => {
            PK = !0, pK.stop(), (0, QK.o)(KK, performance.now() - jK, wK ? .004 : 0)
          },
          hK = KK => {
            uK = (0, XK.t)(pK, (wK => {
              if (gK.current() || aK.e.get("isAppSkipped")) return wK(), void(RK = setTimeout((() => {
                hK(KK)
              }), vK));
              KK(wK)
            }))
          },
          NK = () => {
            hK((KK => {
              if ((0, VK.j)("emote wheel highlight")) return KK(), void HK("its highlight drawn in the join's waits");
              const pK = (0, rK.m)(qK.current);
              if (pK < 0) return KK(), void HK("with no emote to highlight");
              const aK = () => {
                YK.current = null, cK(null), tK(!1)
              };
              YK.current = () => {
                LK(), aK(), NK()
              }, tK(wK), cK(pK);
              const AK = (0, VK.k)("emote wheel highlight");
              IK = (0, XK.i)((() => {
                RK = setTimeout((() => {
                  aK(), (0, QK.r)(iK, qK.current), wK && AK(), KK(), HK("with its highlight")
                }), UK)
              }))
            }))
          };
        return hK((KK => {
          WK(!0), tK(wK);
          const pK = (0, VK.k)("emote wheel closed");
          IK = (0, XK.i)((() => {
            tK(!1), (0, QK.r)(iK, qK.current), wK && pK(), KK(), (0, VK.j)("emote wheel highlight") ? HK("its highlight drawn in the join's waits") : (0, XK.m)((0, rK.i)(qK.current), XK.e).then((() => {
              PK || NK()
            }))
          }))
        })), () => {
          PK = !0, LK(), pK.stop(), YK.current = null
        }
      }), []), {
        keptInPlace: iK,
        closedDrawing: jK,
        closedHighlightSlotIdx: RK,
        faceKey: PK,
        noteOpen: HK,
        noteClose: LK
      }
    }
  },
  13875: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK
    });
    var pK = iK(59),
      aK = iK(13774),
      AK = iK(4996);

    function XK() {
      const KK = (0, AK.h)("shopInfo"),
        [, wK] = (0, pK.useState)((() => (0, aK.d)(KK)));
      return (0, AK.e)("shopInfo", (KK => {
        wK((0, aK.d)(KK))
      })), !(0, aK.d)(KK)
    }
  },
  13743: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      f: () => XK,
      j: () => VK,
      n: () => aK
    });
    var pK = iK(13751);
    const aK = KK => {
        const wK = [];
        KK.holdingGun && wK.push({
          kind: "reload"
        }), KK.touchscreenActionButton && wK.push({
          kind: "touchButton",
          label: KK.touchscreenActionButton
        });
        for (const AK of null !== (iK = null === (aK = KK.customButtons) || void 0 === aK ? void 0 : aK.filter(pK.d)) && void 0 !== iK ? iK : []) {
          var iK, aK;
          wK.push({
            kind: "customButton",
            id: AK.id,
            icon: AK.icon,
            description: AK.description
          })
        }
        return wK
      },
      AK = KK => KK.length >= 2,
      XK = KK => "specialAction" !== KK.kind,
      VK = (KK, wK) => {
        if (null === KK || null === wK) return KK === wK;
        if (KK.kind !== wK.kind) return !1;
        switch (KK.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return KK.action === wK.action;
          case "customButton":
            return KK.id === wK.id && KK.icon === wK.icon;
          case "touchButton":
            return KK.label === wK.label
        }
      }
  },
  13739: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => sK,
      g: () => UK,
      j: () => jK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(1966),
      XK = iK(13743),
      VK = iK(13753);
    let rK = null;
    const QK = () => rK,
      WK = KK => {
        (0, XK.j)(rK, KK) || (rK = KK, aK.m.OU(VK.e, rK))
      },
      UK = () => {
        const [KK, wK] = (0, pK.useState)(QK);
        return (0, AK.f)(VK.e, wK), KK
      };
    let vK = !1;
    const sK = KK => {
        KK !== vK && (vK = KK, aK.m.OU(VK.i, KK))
      },
      jK = () => {
        const [KK, wK] = (0, pK.useState)(vK);
        return (0, AK.f)(VK.i, wK), KK
      }
  },
  13753: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => pK,
      i: () => aK,
      m: () => VK,
      n: () => rK,
      o: () => QK,
      q: () => XK
    });
    const pK = "controllerActionHintChanged",
      aK = "controllerActionWheelHintChanged",
      AK = "controllerOpenChat",
      XK = "controllerSneakToggledChanged",
      VK = "controllerAttackLatchedChanged",
      rK = "controllerDropStackHoldChanged",
      QK = "controllerPickBlockHintChanged"
  },
  13689: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => AK,
      f: () => rK,
      i: () => VK
    });
    var pK = iK(1966),
      aK = iK(1921);
    const AK = "controllerInventoryCursorChanged",
      XK = {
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
      VK = () => {
        var KK, wK;
        return (0, pK.i)(AK, null !== (KK = null === (wK = (0, aK.f)()) || void 0 === wK ? void 0 : wK.getInventoryCursorState()) && void 0 !== KK ? KK : XK)
      },
      rK = () => {
        var KK, wK;
        return null !== (KK = null === (wK = (0, aK.f)()) || void 0 === wK ? void 0 : wK.isPadSteppingSlots()) && void 0 !== KK && KK
      }
  },
  13682: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK,
      d: () => VK,
      e: () => rK,
      g: () => XK,
      h: () => AK,
      k: () => WK,
      o: () => UK
    });
    let pK = null;
    const aK = new Set,
      AK = KK => (pK = KK, () => {
        if (pK === KK) {
          pK = null;
          for (const KK of aK) KK()
        }
      }),
      XK = KK => (aK.add(KK), () => {
        aK.delete(KK)
      }),
      VK = () => pK,
      rK = () => null !== pK;
    let QK = null;
    const WK = KK => {
        QK = KK
      },
      UK = () => {
        const KK = QK;
        return QK = null, KK
      },
      vK = (KK, wK) => {
        var iK, pK;
        return null !== (iK = null !== (pK = KK.find((KK => KK.element === wK))) && void 0 !== pK ? pK : KK.find((KK => KK.element.contains(wK)))) && void 0 !== iK ? iK : null
      }
  },
  13691: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      e: () => XK
    });
    var pK = iK(59);
    const aK = new WeakMap,
      AK = KK => {
        var wK, iK;
        return null !== (wK = null === (iK = aK.get(KK)) || void 0 === iK ? void 0 : iK.current) && void 0 !== wK ? wK : null
      },
      XK = (KK, wK) => {
        const iK = (0, pK.useRef)(wK);
        iK.current = wK;
        const AK = (0, pK.useRef)(null);
        (0, pK.useEffect)((() => {
          const wK = KK.current,
            pK = AK.current;
          wK !== pK && (pK && aK.get(pK) === iK && aK.delete(pK), AK.current = wK, wK && aK.set(wK, iK))
        })), (0, pK.useEffect)((() => () => {
          const KK = AK.current;
          KK && aK.get(KK) === iK && aK.delete(KK), AK.current = null
        }), [])
      }
  },
  13866: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => rK,
      k: () => VK
    });
    iK(29);
    var pK = iK(2737),
      aK = iK(1921),
      AK = iK(1904);
    const XK = KK => {
        var wK, iK;
        return (0, AK.p)() && null !== (wK = null === (iK = (0, aK.f)()) || void 0 === iK ? void 0 : iK.getGlyphForNoaAction(KK)) && void 0 !== wK ? wK : null
      },
      VK = "controllerGlyph:",
      rK = KK => KK.startsWith(VK);
    AK.d, pK.d, pK.c
  },
  13193: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      g: () => rK,
      k: () => AK
    });
    const pK = (KK, wK) => {
        var iK, pK;
        return null !== (iK = KK && (null === (pK = Object.getOwnPropertyDescriptor(KK, wK)) || void 0 === pK ? void 0 : pK.get)) && void 0 !== iK ? iK : null
      },
      aK = KK => {
        const wK = KK.vendorName;
        return "string" === typeof wK ? wK : void 0
      },
      AK = KK => {
        const wK = KK;
        return {
          index: wK.index,
          id: wK.id,
          connected: wK.connected,
          mapping: wK.mapping,
          buttons: Array.from(wK.buttons, (KK => ({
            pressed: KK.pressed,
            value: KK.value
          }))),
          axes: Array.from(wK.axes),
          vendorName: aK(KK)
        }
      },
      XK = ((KK, wK) => {
        const iK = pK(KK, "index"),
          AK = pK(KK, "id"),
          XK = pK(KK, "connected"),
          VK = pK(KK, "mapping"),
          rK = pK(KK, "buttons"),
          QK = pK(KK, "axes"),
          WK = pK(wK, "pressed"),
          UK = pK(wK, "value");
        return iK && AK && XK && VK && rK && QK && WK && UK ? KK => {
          const wK = rK.call(KK),
            pK = QK.call(KK),
            vK = {
              index: Number(iK.call(KK)),
              id: String(AK.call(KK)),
              connected: !0 === XK.call(KK),
              mapping: String(VK.call(KK)),
              buttons: [],
              axes: [],
              vendorName: aK(KK)
            };
          for (let iK = 0; iK < wK.length; iK++) vK.buttons.push({
            pressed: !0 === WK.call(wK[iK]),
            value: Number(UK.call(wK[iK]))
          });
          for (let iK = 0; iK < pK.length; iK++) vK.axes.push(Number(pK[iK]));
          return vK
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      VK = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      rK = () => VK ? VK.call(navigator) : []
  },
  13185: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      e: () => pK,
      h: () => AK,
      k: () => aK
    });
    const pK = {
        min: .1,
        max: .3
      },
      aK = 1e3,
      AK = 100;
    class XK {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(KK, wK) {
        const iK = null === this.lastMs ? 0 : Math.min(Math.max(0, wK - this.lastMs), AK);
        this.lastMs = wK;
        const XK = Math.hypot(KK.x, KK.y);
        if (XK >= pK.max) return this.anchor = null, void(this.returning = !0);
        XK >= pK.min || (this.returning = !1);
        const VK = this.anchor;
        if (!VK || Math.hypot(KK.x - VK.x, KK.y - VK.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: KK.x,
          y: KK.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += iK, this.steadyMs < aK) return;
        const rK = Math.max(XK, Math.hypot(VK.x, VK.y));
        rK < pK.min ? this.deadzone = 0 : this.returning && (this.deadzone = rK + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(KK) {
        return Math.hypot(KK.x, KK.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : KK
      }
    }
  },
  13198: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    const pK = KK => ({
        pressed: KK,
        value: KK ? 1 : 0
      }),
      aK = KK => {
        const wK = wK => {
            var iK;
            return null !== (iK = KK.buttons[wK]) && void 0 !== iK ? iK : pK(!1)
          },
          iK = wK => {
            var iK;
            return null !== (iK = KK.axes[wK]) && void 0 !== iK ? iK : 0
          },
          aK = KK.axes.length > 9,
          AK = aK ? (KK => {
            const wK = 0 !== KK;
            return {
              up: wK && (KK >= -1 && KK < -.7 || KK >= .95 && KK <= 1),
              right: wK && KK >= -.75 && KK < -.1,
              down: wK && KK >= -.2 && KK < .45,
              left: wK && KK >= .4 && KK <= 1
            }
          })(iK(9)) : {
            up: iK(5) < -.5,
            down: iK(5) > .5,
            left: iK(4) < -.5,
            right: iK(4) > .5
          };
        return {
          ...KK,
          mapping: "standard",
          buttons: [wK(1), wK(2), wK(0), wK(3), wK(4), wK(5), wK(6), wK(7), wK(8), wK(9), wK(10), wK(11), pK(AK.up), pK(AK.down), pK(AK.left), pK(AK.right), wK(12)],
          axes: [iK(0), iK(1), iK(2), iK(aK ? 5 : 3)]
        }
      }
  },
  13716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;
    const aK = function(KK) {
        const wK = {
          cycle: KK,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pK = wK, () => {
          pK === wK && (pK = null)
        }
      },
      AK = () => {
        var KK;
        return null !== (KK = pK) && void 0 !== KK && KK.canCycle() ? pK.cycle : null
      }
  },
  13822: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      e: () => XK,
      i: () => AK,
      m: () => pK,
      o: () => VK,
      r: () => QK,
      v: () => WK
    });
    const pK = "controllerActionWheelOpen",
      aK = "controllerActionWheelAim",
      AK = "controllerActionWheelCommit",
      XK = "controllerActionWheelClose",
      VK = "controllerActionWheelPick";
    let rK = !1;
    const QK = () => rK,
      WK = KK => {
        rK = KK
      }
  },
  13819: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      f: () => aK
    });
    let pK = 0;
    const aK = () => {
        pK++
      },
      AK = () => pK
  },
  13707: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      f: () => aK,
      h: () => XK,
      l: () => AK,
      m: () => pK,
      n: () => QK
    });
    const pK = "controllerQuickChatWheelOpen",
      aK = "controllerQuickChatWheelAim",
      AK = "controllerQuickChatWheelCommit",
      XK = "controllerQuickChatWheelClose";
    let VK = !1;
    const rK = () => VK,
      QK = KK => {
        VK = KK
      }
  },
  13831: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => RK
    });
    var pK = iK(1610),
      aK = iK(7609),
      AK = iK(13193),
      XK = iK(1924),
      VK = iK(13185),
      rK = iK(1927),
      QK = iK(13198),
      WK = iK(1200);
    const UK = 2e3,
      vK = 300,
      sK = .25,
      jK = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      tK = ["pointermove", "touchmove"];

    function RK() {
      let KK = performance.now();
      const wK = function(KK) {
          const wK = new Map,
            iK = (iK, pK, aK) => {
              var AK;
              if ("standard" === iK.mapping) return iK.axes.slice(0, 4);
              if (!(0, XK.c)(iK, KK)) return [];
              const rK = `${pK}:${iK.id}`,
                QK = null !== (AK = wK.get(rK)) && void 0 !== AK ? AK : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return wK.set(rK, QK), iK.axes.slice(0, 4).map(((KK, wK) => {
                if (!QK.counts[wK]) {
                  var iK;
                  const pK = Math.abs(KK) <= sK ? null !== (iK = QK.sinceMs[wK]) && void 0 !== iK ? iK : aK : null;
                  QK.sinceMs[wK] = pK, QK.counts[wK] = null !== pK && aK - pK >= VK.k
                }
                return QK.counts[wK] ? KK : 0
              }))
            };
          return () => function(KK) {
            let wK = [];
            try {
              wK = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const iK = performance.now();
            for (const [pK, aK] of Array.from(wK).entries()) {
              if (!aK) continue;
              const wK = (0, AK.k)(aK),
                XK = (0, rK.e)(wK) ? (0, QK.d)(wK) : wK,
                VK = KK(XK, pK, iK);
              if (XK.buttons.some((KK => KK.pressed)) || VK.some((KK => Math.abs(KK) > sK))) return !0
            }
            return !1
          }(iK)
        }((0, XK.d)()),
        iK = new Set,
        RK = new Set,
        cK = wK => {
          KK = performance.now(), wK instanceof KeyboardEvent ? "keyup" === wK.type ? ("Meta" === wK.key && iK.clear(), iK.delete(wK.code)) : wK.metaKey || iK.add(wK.code) : "pointerdown" === wK.type ? RK.add(wK.pointerId) : "pointerup" !== wK.type && "pointercancel" !== wK.type || RK.delete(wK.pointerId)
        },
        PK = () => {
          iK.clear(), RK.clear()
        };
      for (const pK of jK) window.addEventListener(pK, cK, {
        capture: !0,
        passive: !0
      });
      const uK = tK.map((KK => (0, WK.b)(KK, cK)));
      return window.addEventListener("blur", PK), {
        pollMsUntilIdle: () => {
          const AK = performance.now();
          return (iK.size > 0 || RK.size > 0 || "visible" !== document.visibilityState || (0, aK.c)(document.activeElement) || wK()) && (KK = AK), Math.max(0, KK + ((0, pK.j)() ? vK : UK) - AK)
        },
        stop: () => {
          for (const KK of jK) window.removeEventListener(KK, cK, {
            capture: !0
          });
          for (const KK of uK) KK();
          window.removeEventListener("blur", PK)
        }
      }
    }
  },
  13774: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK
    });
    var pK = iK(13782),
      aK = iK(430),
      AK = iK(775);

    function XK(KK) {
      var wK, iK;
      if ((0, aK.K)(KK)) return !0;
      const XK = null !== (wK = null === (iK = AK.siteUsedData[AK.siteUsed]) || void 0 === iK ? void 0 : iK.adConfig.showRewardedAds) && void 0 !== wK && wK;
      for (const aK in KK) {
        const wK = KK[aK];
        if (null !== wK && void 0 !== wK && wK.items)
          for (const KK in wK.items)
            if ((0, pK.g)(wK.items[KK], XK)) return !1
      }
      return !0
    }
  },
  13857: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);