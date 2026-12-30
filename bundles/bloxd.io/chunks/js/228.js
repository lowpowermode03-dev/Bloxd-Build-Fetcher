export const id = 228;
export const ids = [228];
export const modules = {
  13552: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Mw,
      g: () => Yw,
      k: () => tw,
      l: () => Dw,
      o: () => mw,
      q: () => bw
    });
    xw(66);
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(821),
      vw = xw(3777),
      Ow = xw(1567),
      Ww = xw(5703),
      Sw = xw(13558),
      Cw = xw(1446);

    function Hw(ww) {
      return (0, Sw.v)(ww, ow.n, Sw.f, Sw.h, Sw.i)
    }

    function bw(ww) {
      const dw = [];
      for (let sw = 0; sw < ow.n; sw++) {
        var xw;
        dw.push(null !== (xw = ww[sw]) && void 0 !== xw ? xw : null)
      }
      return dw
    }

    function mw(ww) {
      return ww.findIndex((ww => null !== ww))
    }

    function Dw(ww) {
      let {
        closed: dw,
        closedDrawing: xw,
        closedHighlight: sw,
        pad: ow = !1
      } = ww;
      return Kw()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: ow,
        EmoteWheelOverlayClosed: dw,
        EmoteWheelOverlayClosedDrawing: dw && xw,
        EmoteWheelOverlayClosedHighlight: dw && sw
      })
    }

    function Yw(ww) {
      return ww.flatMap((ww => {
        const dw = null !== ww ? (0, Ww.h)("emote", ww) : null;
        return null !== dw ? [dw] : []
      }))
    }

    function tw(ww, dw, xw) {
      const sw = null !== dw ? ww[dw] : null;
      return null !== sw ? (0, vw.f)(sw).displayName : xw("emotes:pickEmote")
    }

    function Mw(ww) {
      let {
        slots: dw,
        highlightedSlotIdx: xw,
        centreLabel: sw,
        onSelect: bw
      } = ww;
      const {
        t: mw
      } = (0, Ow.I)();
      return (0, Cw.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Sw.r + "rem",
          height: 2 * Sw.r + "rem"
        },
        children: [(0, Cw.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Sw.l} ${Sw.l}`,
          children: [dw.map(((ww, dw) => (0, Cw.jsx)("path", {
            d: Hw(dw),
            "data-click-sound": bw && null !== ww ? "on" : void 0,
            className: Kw()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: dw === xw,
              EmoteWheelWedgeDisabled: null === ww
            }),
            onClick: dw => {
              dw.stopPropagation(), null !== ww && (null === bw || void 0 === bw || bw(ww))
            },
            "aria-label": null !== ww ? (0, vw.f)(ww).displayName : mw("emotes:emptySlot")
          }, dw))), (0, Cw.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Sw.f,
            cy: Sw.f,
            r: Sw.i
          }), (0, Cw.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Sw.f,
            cy: Sw.f,
            r: Sw.h
          }), null !== xw && (0, Cw.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Hw(xw)
          })]
        }), dw.map(((ww, dw) => {
          const sw = (0, Sw.y)(dw, ow.n),
            vw = Sw.c * Math.cos(sw),
            Ow = Sw.c * Math.sin(sw);
          return (0, Cw.jsx)("div", {
            className: Kw()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: dw === xw,
              EmoteWheelSlotIconDisabled: null === ww
            }),
            style: {
              left: `calc(50% + ${vw}rem)`,
              top: `calc(50% + ${Ow}rem)`,
              backgroundImage: null !== ww ? `url(${(0,Ww.h)("emote",ww)})` : void 0
            },
            "aria-hidden": !0
          }, dw)
        })), (0, Cw.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: sw
        })]
      })
    }
  },
  13545: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Uw,
      f: () => Jw,
      i: () => pw
    });
    var sw = xw(66),
      Kw = xw(7617),
      ow = xw(1473),
      vw = xw(2038),
      Ow = xw(17),
      Ww = xw(7009),
      Sw = xw(3777),
      Cw = xw(821),
      Hw = xw(2826),
      bw = xw(2877),
      mw = xw(1567),
      Dw = xw(14),
      Yw = xw(2303),
      tw = xw(13552),
      Mw = xw(13565),
      nw = xw(13558),
      Vw = xw(13573),
      Iw = xw(13457),
      Nw = xw(13580),
      Pw = xw(5330),
      yw = xw(13588),
      Ew = (xw(13618), xw(1446));
    let fw = null;

    function Jw() {
      return null !== fw
    }

    function pw() {
      return "pad" === fw
    }

    function Tw() {
      return "inGame" === Dw.c.get("gameState") && !(0, Yw.q)()
    }
    const Uw = (0, sw.memo)((function() {
      const {
        t: ww
      } = (0, mw.I)(), {
        userContext: dw
      } = (0, ow.b)(), [xw, Dw] = (0, sw.useState)(null), [pw, Uw] = (0, sw.useState)(null), iw = (0, sw.useRef)(null), aw = (0, sw.useCallback)((ww => {
        iw.current = ww, Uw(ww)
      }), []), Aw = (0, sw.useRef)(0), jw = (0, sw.useRef)(null), hw = (0, sw.useRef)({
        x: 0,
        y: 0
      }), qw = (0, sw.useRef)(null), [uw, rw] = (0, sw.useState)(0), lw = (0, sw.useMemo)((() => {
        const ww = (0, Pw.v)(dw);
        return (0, tw.q)(ww)
      }), [dw, uw, dw.getOwnedCosmeticPacks(), dw.dailyDrop]), {
        keptInPlace: kw,
        closedDrawing: Qw,
        closedHighlightSlotIdx: Rw,
        faceKey: zw,
        noteOpen: ew,
        noteClose: Gw
      } = (0, yw.j)(lw, Jw);
      (0, bw.e)("cosmeticsUpdated", (ww => {
        ww.some((ww => ww.local && "emote" === ww.nK)) && rw((ww => ww + 1))
      }));
      const Fw = (0, sw.useRef)(!1),
        Zw = (0, sw.useCallback)((function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ww && (0, Vw.h)(), Fw.current = dw, ew(ww), hw.current = {
            x: 0,
            y: 0
          }, aw(null), Dw(ww)
        }), [aw, ew]),
        Xw = (0, sw.useCallback)((() => {
          Gw(), Dw(null), aw(null), hw.current = {
            x: 0,
            y: 0
          }
        }), [aw, Gw]),
        Bw = (0, sw.useCallback)((ww => {
          if (Date.now() < Aw.current) return;
          const dw = (0, Sw.f)(ww),
            xw = !!dw.holdUntilMove,
            sw = xw ? 600 : Math.ceil(1e3 * dw.animation.animation_length / Sw.b) + 200;
          Aw.current = Date.now() + sw, jw.current = ww, Hw.gameBridge.send("playEmote", ww), Hw.gameBridge.send("applyTemporaryThirdPerson", xw ? {} : {
            durationMs: sw
          })
        }), []);
      (0, vw.h)("requestToggleEmoteWheel", (() => {
        null === xw ? Tw() && Zw("click") : Xw()
      })), (0, vw.h)("requestEmoteWheelHoldOpen", (() => {
        null === xw && Tw() && Zw((0, Mw.b)() ? "hold" : "click")
      })), (0, vw.h)("requestEmoteWheelPadOpen", (ww => {
        null !== xw || !Tw() || (0, Iw.e)() || (0, Nw.t)() || Zw("pad", ww)
      })), (0, vw.h)("requestEmoteRepeatLast", (() => {
        if (null !== xw || !Tw() || (0, Iw.e)() || (0, Nw.t)()) return;
        const ww = jw.current;
        null !== ww && lw.includes(ww) ? Bw(ww) : Zw("pad", !0)
      }));
      const Lw = () => {
        const ww = iw.current,
          dw = null !== ww ? lw[ww] : null;
        null !== dw && "pad" === xw && Date.now() < Aw.current || (Xw(), null !== dw && Bw(dw))
      };
      (0, vw.h)("emoteWheelPadAim", (ww => {
        if ("pad" !== xw) return;
        const dw = (0, nw.F)(ww, Cw.n, iw.current);
        aw(null !== dw && null !== lw[dw] ? dw : null)
      })), (0, vw.h)("requestEmoteWheelPadCommit", (ww => {
        "pad" !== xw || ww && Fw.current || Lw()
      })), (0, vw.h)("appManagerUpdated|activeInputDevice", (ww => {
        null !== xw && "pad" === xw !== ("gamepad" === ww) && Xw()
      })), (0, sw.useLayoutEffect)((() => (fw = xw, (0, Ww.w)("emoteWheel", "pad" === xw), Ow.m.Mb(Ww.o), () => {
        fw = null, (0, Ww.w)("emoteWheel", !1), Ow.m.Mb(Ww.o)
      })), [xw]), (0, vw.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === xw && Lw()
      })), (0, vw.h)("requestEmoteWheelClose", (() => {
        null !== xw && Xw()
      })), (0, vw.h)("appManagerUpdated|gameState", (ww => {
        "inGame" !== ww && Xw()
      })), (0, vw.h)("appManagerUpdated|menuStack", (() => {
        (0, Yw.q)() && Xw()
      })), (0, vw.h)("pointerLockUpdate", (ww => {
        ww || "hold" !== xw || Xw()
      })), (0, sw.useEffect)((() => {
        if (null === xw) return;
        const ww = ww => {
          "Escape" === ww.key && (ww.stopImmediatePropagation(), ww.preventDefault(), Xw())
        };
        return document.addEventListener("keydown", ww, !0), () => {
          document.removeEventListener("keydown", ww, !0)
        }
      }), [xw, Xw]), (0, Kw.c)(!0, "click" === xw, "EmoteWheelOverlay"), (0, sw.useEffect)((() => {
        if ("hold" === xw) return Hw.gameBridge.send("holdEmoteWheel", !0), () => {
          Hw.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [xw]), (0, sw.useEffect)((() => {
        if ("hold" !== xw) return;
        const ww = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          dw = nw.r * ww,
          sw = nw.o * ww,
          Kw = ww => {
            let xw = hw.current.x + ww.movementX,
              Kw = hw.current.y + ww.movementY;
            const ow = Math.hypot(xw, Kw);
            if (ow > dw) {
              const ww = dw / ow;
              xw *= ww, Kw *= ww
            }
            hw.current = {
              x: xw,
              y: Kw
            }, aw(function(ww, dw, xw, sw) {
              if (Math.hypot(ww, dw) < xw) return null;
              const Kw = (0, nw.w)(ww, dw, Cw.n);
              return null === sw[Kw] ? null : Kw
            }(xw, Kw, sw, lw))
          };
        return document.addEventListener("mousemove", Kw), () => {
          document.removeEventListener("mousemove", Kw)
        }
      }), [xw, lw, aw]);
      const gw = null === xw,
        wd = !gw || kw;
      if ((0, sw.useLayoutEffect)((() => {
          var ww;
          null === (ww = qw.current) || void 0 === ww || ww.toggleAttribute("inert", gw)
        }), [gw, wd]), !wd) return null;
      const dd = gw ? Rw : "hold" === xw || "pad" === xw ? pw : null,
        xd = (0, tw.k)(lw, gw ? Rw : pw, ww);
      return (0, Ew.jsx)("div", {
        ref: qw,
        className: (0, tw.l)({
          closed: gw,
          closedDrawing: Qw,
          closedHighlight: null !== Rw,
          pad: "pad" === xw
        }),
        "aria-hidden": !!gw || void 0,
        onMouseDown: gw ? void 0 : ww => {
          ww.target === ww.currentTarget && Xw()
        },
        children: (0, Ew.jsx)(tw.e, {
          slots: lw,
          highlightedSlotIdx: dd,
          centreLabel: xd,
          onSelect: gw ? void 0 : ww => {
            Xw(), Bw(ww)
          }
        }, zw)
      })
    }))
  },
  13507: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      f: () => ow
    });
    var sw = xw(2807);
    const Kw = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ow = ww => "string" === typeof ww.icon && "" !== ww.icon && "string" === typeof ww.keycode && Kw.test(ww.keycode),
      vw = ww => "Space" === ww ? "_" : sw.k[ww]
  },
  13565: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(14);

    function Kw() {
      return !sw.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13597: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      e: () => Yw,
      i: () => Dw,
      k: () => Vw,
      o: () => tw,
      q: () => nw,
      r: () => Mw
    });
    var sw = xw(66),
      Kw = xw(4998),
      ow = xw(17),
      vw = xw(14),
      Ow = xw(13603),
      Ww = xw(13595),
      Sw = xw(986),
      Cw = xw(5666);
    const Hw = 2e3,
      bw = 2,
      mw = 8;

    function Dw(ww, dw) {
      let {
        lowPriority: xw = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = ww.map((ww => {
        const dw = new Image;
        return xw && (dw.fetchPriority = "low"), dw.src = ww, dw.decode().catch((() => {}))
      }));
      return new Promise((ww => {
        const xw = setTimeout((() => {
          ww("timed out")
        }), dw);
        Promise.all(sw).then((() => {
          clearTimeout(xw), ww("decoded")
        }))
      }))
    }

    function Yw(ww) {
      let dw = 0,
        xw = 0;
      const sw = () => {
        dw++, dw > bw ? ww() : xw = requestAnimationFrame(sw)
      };
      return xw = requestAnimationFrame(sw), () => {
        cancelAnimationFrame(xw)
      }
    }

    function tw(ww) {
      let dw = () => {};
      const xw = () => {
        dw = (0, Sw.e)((dw => {
          dw.timeRemaining() < mw ? xw() : ww()
        }))
      };
      return xw(), () => {
        dw()
      }
    }

    function Mw(ww, dw) {
      let xw = () => {},
        sw = null;
      const Kw = () => {
        xw = ww((() => {
          const ww = (0, Cw.d)();
          null !== ww ? (sw = ww, dw(ww)) : xw = (0, Cw.v)(Kw)
        }))
      };
      return Kw(), () => {
        var ww;
        xw(), null === (ww = sw) || void 0 === ww || ww()
      }
    }

    function nw(ww, dw) {
      return Mw((dw => function(ww, dw) {
        let xw, sw = !1,
          Kw = () => {};
        const ow = () => {
          if (sw) return;
          const vw = ww.pollMsUntilIdle();
          vw > 0 ? xw = setTimeout(ow, vw) : Kw = (0, Sw.e)((xw => {
            sw || (xw.timeRemaining() < mw || ww.pollMsUntilIdle() > 0 ? ow() : dw())
          }))
        };
        return ow(), () => {
          sw = !0, clearTimeout(xw), Kw()
        }
      }(ww, dw)), dw)
    }

    function Vw(ww, dw) {
      let {
        drawsOnShow: xw = !1,
        keepsWatching: Sw = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Cw = xw || Sw,
        Hw = (0, Kw.j)(),
        [bw, mw] = (0, sw.useState)((() => Hw.shown || !Cw && vw.c.get("isAppSkipped"))),
        [Dw, tw] = (0, sw.useState)(!1);
      return (0, sw.useEffect)((() => {
        if (bw) return;
        let xw, sw = !1,
          Kw = () => {},
          Dw = performance.now(),
          Mw = () => {},
          Vw = !Cw,
          Iw = null,
          Nw = null,
          Pw = !1,
          yw = null,
          Ew = () => {};
        const fw = () => {
            var ww;
            Ew(), null === (ww = yw) || void 0 === ww || ww.stop(), yw = null
          },
          Jw = dw => {
            sw || (sw = !0, fw(), mw(!0), (0, Ow.C)(ww, dw, performance.now() - Dw))
          },
          pw = Cw ? () => {} : Hw.whenShown((() => {
            Jw("cut short as the in-game UI showed")
          })),
          Tw = ow.m.subscribe("appManagerUpdated|isAppSkipped", (dw => {
            if (dw && Vw && Sw && null !== Nw) xw = Nw, Vw = !1, Pw = !0, Kw(), Kw = () => {}, fw(), Ew = () => {}, tw(!0), Iw = xw, (0, Ow.C)(ww, "paused by a full-screen prompt", performance.now() - Dw);
            else if (dw && Vw) Jw("cut short by a full-screen prompt");
            else if (!dw && null !== Iw) {
              const ww = Iw;
              Iw = null, ww()
            }
            var xw
          }));
        return Vw && vw.c.get("isAppSkipped") && Jw("cut short by a full-screen prompt"), sw || dw({
          over: () => sw,
          paused: () => Pw,
          afterFrames: ww => {
            Pw || (Kw = Yw((() => {
              sw || Pw || ww()
            })))
          },
          whenShown: ww => {
            const dw = () => {
              sw || (Vw = !0, Pw ? (Pw = !1, ww(), tw(!1)) : (Dw = performance.now(), ww()))
            };
            Sw && (Nw = dw), Mw = Hw.whenShown((() => {
              vw.c.get("isAppSkipped") ? Iw = dw : dw()
            }))
          },
          whenIdle: ww => {
            Pw || (Ew = nw(yw ??= (0, Ww.e)(), (dw => {
              sw || Pw ? dw() : ww(dw)
            })))
          },
          after: (ww, dw) => {
            xw = setTimeout((() => {
              sw || dw()
            }), ww)
          },
          finish: Jw
        }), () => {
          sw = !0, clearTimeout(xw), Kw(), fw(), pw(), Mw(), ow.m.unsubscribe(Tw)
        }
      }), []), !bw && !Dw
    }
  },
  13558: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => bw,
      F: () => mw,
      c: () => ow,
      f: () => Ow,
      h: () => Sw,
      i: () => Ww,
      l: () => vw,
      o: () => Kw,
      r: () => sw,
      v: () => Dw,
      w: () => Hw,
      y: () => Cw
    });
    const sw = 14,
      Kw = 6,
      ow = (sw + Kw) / 2,
      vw = 200,
      Ow = vw / 2,
      Ww = vw / 2 - 1,
      Sw = Kw / sw * (vw / 2),
      Cw = (ww, dw) => -Math.PI / 2 + 2 * ww * Math.PI / dw,
      Hw = (ww, dw, xw) => {
        const sw = 2 * Math.PI / xw;
        return (Math.round((Math.atan2(dw, ww) + Math.PI / 2) / sw) % xw + xw) % xw
      },
      bw = .5,
      mw = (ww, dw, xw) => Math.hypot(ww.x, ww.y) < bw ? xw : Hw(ww.x, ww.y, dw),
      Dw = (ww, dw, xw, sw, Kw) => {
        const ow = Math.PI / dw,
          vw = Cw(ww, dw),
          Ow = vw - ow,
          Ww = vw + ow,
          Sw = (ww, dw) => `${xw+ww*Math.cos(dw)} ${xw+ww*Math.sin(dw)}`;
        return [`M ${Sw(sw,Ow)}`, `L ${Sw(Kw,Ow)}`, `A ${Kw} ${Kw} 0 0 1 ${Sw(Kw,Ww)}`, `L ${Sw(sw,Ww)}`, `A ${sw} ${sw} 0 0 0 ${Sw(sw,Ow)}`, "Z"].join(" ")
      }
  },
  13588: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      h: () => mw,
      j: () => Dw
    });
    var sw = xw(66),
      Kw = xw(14),
      ow = xw(13595),
      vw = xw(13597),
      Ow = xw(5666),
      Ww = xw(13552),
      Sw = xw(13603),
      Cw = xw(2482);
    const Hw = 150,
      bw = 1e3;

    function mw() {
      const ww = (0, Cw.l)("wheelClosedDraw");
      return "zero" === ww || "off" === ww ? ww : "nearZero"
    }

    function Dw(ww, dw) {
      const [xw, Cw] = (0, sw.useState)(!1), [Dw, Yw] = (0, sw.useState)(!1), [tw, Mw] = (0, sw.useState)(null), [nw, Vw] = (0, sw.useState)(0), Iw = (0, sw.useRef)(null), Nw = (0, sw.useRef)(ww);
      Nw.current = ww;
      const Pw = (0, sw.useRef)(dw);
      Pw.current = dw;
      const yw = (0, sw.useRef)(!1),
        Ew = (0, sw.useCallback)((() => {
          yw.current && (yw.current = !1, (0, Sw.k)(Nw.current))
        }), []);
      (0, sw.useEffect)((() => Ew), [Ew]);
      const fw = (0, sw.useCallback)((ww => {
        const dw = Iw.current;
        yw.current = !0, (0, Sw.s)(ww, Nw.current, null !== dw), null !== dw && (dw(), Vw((ww => ww + 1))), Cw(!0)
      }), []);
      return (0, sw.useEffect)((() => {
        const ww = mw();
        if ("off" === ww) return void(0, Sw.j)();
        const dw = "nearZero" === ww,
          xw = dw ? "closed draw" : "closed raster at opacity 0",
          sw = (0, ow.e)(),
          Dw = performance.now();
        let tw, nw = !1,
          Vw = () => {},
          yw = () => {};
        const Ew = () => {
            Vw(), yw(), clearTimeout(tw)
          },
          fw = ww => {
            nw = !0, sw.stop(), (0, Sw.n)(ww, performance.now() - Dw, dw ? .004 : 0)
          },
          Jw = ww => {
            Vw = (0, vw.q)(sw, (dw => {
              if (Pw.current() || Kw.c.get("isAppSkipped")) return dw(), void(tw = setTimeout((() => {
                Jw(ww)
              }), bw));
              ww(dw)
            }))
          },
          pw = () => {
            Jw((ww => {
              if ((0, Ow.n)("emote wheel highlight")) return ww(), void fw("its highlight drawn in the join's waits");
              const sw = (0, Ww.o)(Nw.current);
              if (sw < 0) return ww(), void fw("with no emote to highlight");
              const Kw = () => {
                Iw.current = null, Mw(null), Yw(!1)
              };
              Iw.current = () => {
                Ew(), Kw(), pw()
              }, Yw(dw), Mw(sw);
              const ow = (0, Ow.q)("emote wheel highlight");
              yw = (0, vw.e)((() => {
                tw = setTimeout((() => {
                  Kw(), (0, Sw.o)(xw, Nw.current), dw && ow(), ww(), fw("with its highlight")
                }), Hw)
              }))
            }))
          };
        return Jw((ww => {
          Cw(!0), Yw(dw);
          const sw = (0, Ow.q)("emote wheel closed");
          yw = (0, vw.e)((() => {
            Yw(!1), (0, Sw.o)(xw, Nw.current), dw && sw(), ww(), (0, Ow.n)("emote wheel highlight") ? fw("its highlight drawn in the join's waits") : (0, vw.i)((0, Ww.g)(Nw.current), vw.c).then((() => {
              nw || pw()
            }))
          }))
        })), () => {
          nw = !0, Ew(), sw.stop(), Iw.current = null
        }
      }), []), {
        keptInPlace: xw,
        closedDrawing: Dw,
        closedHighlightSlotIdx: tw,
        faceKey: nw,
        noteOpen: fw,
        noteClose: Ew
      }
    }
  },
  13638: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(66),
      Kw = xw(13528),
      ow = xw(4993);

    function vw() {
      const ww = (0, ow.l)("shopInfo"),
        [, dw] = (0, sw.useState)((() => (0, Kw.b)(ww)));
      return (0, ow.j)("shopInfo", (ww => {
        dw((0, Kw.b)(ww))
      })), !(0, Kw.b)(ww)
    }
  },
  13504: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => vw,
      h: () => Ow,
      i: () => Kw
    });
    var sw = xw(13507);
    const Kw = ww => {
        const dw = [];
        ww.holdingGun && dw.push({
          kind: "reload"
        }), ww.touchscreenActionButton && dw.push({
          kind: "touchButton",
          label: ww.touchscreenActionButton
        });
        for (const ow of null !== (xw = null === (Kw = ww.customButtons) || void 0 === Kw ? void 0 : Kw.filter(sw.f)) && void 0 !== xw ? xw : []) {
          var xw, Kw;
          dw.push({
            kind: "customButton",
            id: ow.id,
            icon: ow.icon,
            description: ow.description
          })
        }
        return dw
      },
      ow = ww => ww.length >= 2,
      vw = ww => "specialAction" !== ww.kind,
      Ow = (ww, dw) => {
        if (null === ww || null === dw) return ww === dw;
        if (ww.kind !== dw.kind) return !1;
        switch (ww.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ww.action === dw.action;
          case "customButton":
            return ww.id === dw.id && ww.icon === dw.icon;
          case "touchButton":
            return ww.label === dw.label
        }
      }
  },
  13499: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      g: () => mw,
      i: () => Hw,
      k: () => Dw
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(2038),
      vw = xw(13504),
      Ow = xw(13512);
    let Ww = null;
    const Sw = () => Ww,
      Cw = ww => {
        (0, vw.h)(Ww, ww) || (Ww = ww, Kw.m.Mb(Ow.e, Ww))
      },
      Hw = () => {
        const [ww, dw] = (0, sw.useState)(Sw);
        return (0, ow.h)(Ow.e, dw), ww
      };
    let bw = !1;
    const mw = ww => {
        ww !== bw && (bw = ww, Kw.m.Mb(Ow.h, ww))
      },
      Dw = () => {
        const [ww, dw] = (0, sw.useState)(bw);
        return (0, ow.h)(Ow.h, dw), ww
      }
  },
  13512: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => sw,
      h: () => Kw,
      j: () => Ow,
      m: () => Ww,
      q: () => Sw,
      r: () => vw
    });
    const sw = "controllerActionHintChanged",
      Kw = "controllerActionWheelHintChanged",
      ow = "controllerOpenChat",
      vw = "controllerSneakToggledChanged",
      Ow = "controllerAttackLatchedChanged",
      Ww = "controllerDropStackHoldChanged",
      Sw = "controllerPickBlockHintChanged"
  },
  13439: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      f: () => ow,
      g: () => Ww,
      j: () => Ow
    });
    var sw = xw(2038),
      Kw = xw(1985);
    const ow = "controllerInventoryCursorChanged",
      vw = {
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
      Ow = () => {
        var ww, dw;
        return (0, sw.j)(ow, null !== (ww = null === (dw = (0, Kw.g)()) || void 0 === dw ? void 0 : dw.getInventoryCursorState()) && void 0 !== ww ? ww : vw)
      },
      Ww = () => {
        var ww, dw;
        return null !== (ww = null === (dw = (0, Kw.g)()) || void 0 === dw ? void 0 : dw.isPadSteppingSlots()) && void 0 !== ww && ww
      }
  },
  13433: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      f: () => Ow,
      h: () => Ww,
      j: () => vw,
      k: () => ow,
      o: () => Cw,
      p: () => Hw
    });
    let sw = null;
    const Kw = new Set,
      ow = ww => (sw = ww, () => {
        if (sw === ww) {
          sw = null;
          for (const ww of Kw) ww()
        }
      }),
      vw = ww => (Kw.add(ww), () => {
        Kw.delete(ww)
      }),
      Ow = () => sw,
      Ww = () => null !== sw;
    let Sw = null;
    const Cw = ww => {
        Sw = ww
      },
      Hw = () => {
        const ww = Sw;
        return Sw = null, ww
      },
      bw = (ww, dw) => {
        var xw, sw;
        return null !== (xw = null !== (sw = ww.find((ww => ww.element === dw))) && void 0 !== sw ? sw : ww.find((ww => ww.element.contains(dw)))) && void 0 !== xw ? xw : null
      }
  },
  13445: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => vw
    });
    var sw = xw(66);
    const Kw = new WeakMap,
      ow = ww => {
        var dw, xw;
        return null !== (dw = null === (xw = Kw.get(ww)) || void 0 === xw ? void 0 : xw.current) && void 0 !== dw ? dw : null
      },
      vw = (ww, dw) => {
        const xw = (0, sw.useRef)(dw);
        xw.current = dw;
        const ow = (0, sw.useRef)(null);
        (0, sw.useEffect)((() => {
          const dw = ww.current,
            sw = ow.current;
          dw !== sw && (sw && Kw.get(sw) === xw && Kw.delete(sw), ow.current = dw, dw && Kw.set(dw, xw))
        })), (0, sw.useEffect)((() => () => {
          const ww = ow.current;
          ww && Kw.get(ww) === xw && Kw.delete(ww), ow.current = null
        }), [])
      }
  },
  13624: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      e: () => Ww,
      h: () => Ow
    });
    xw(17);
    var sw = xw(2823),
      Kw = xw(1985),
      ow = xw(1963);
    const vw = ww => {
        var dw, xw;
        return (0, ow.i)() && null !== (dw = null === (xw = (0, Kw.g)()) || void 0 === xw ? void 0 : xw.getGlyphForNoaAction(ww)) && void 0 !== dw ? dw : null
      },
      Ow = "controllerGlyph:",
      Ww = ww => ww.startsWith(Ow);
    ow.c, sw.e, sw.b
  },
  12927: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => Ww,
      g: () => ow
    });
    const sw = (ww, dw) => {
        var xw, sw;
        return null !== (xw = ww && (null === (sw = Object.getOwnPropertyDescriptor(ww, dw)) || void 0 === sw ? void 0 : sw.get)) && void 0 !== xw ? xw : null
      },
      Kw = ww => {
        const dw = ww.vendorName;
        return "string" === typeof dw ? dw : void 0
      },
      ow = ww => {
        const dw = ww;
        return {
          index: dw.index,
          id: dw.id,
          connected: dw.connected,
          mapping: dw.mapping,
          buttons: Array.from(dw.buttons, (ww => ({
            pressed: ww.pressed,
            value: ww.value
          }))),
          axes: Array.from(dw.axes),
          vendorName: Kw(ww)
        }
      },
      vw = ((ww, dw) => {
        const xw = sw(ww, "index"),
          ow = sw(ww, "id"),
          vw = sw(ww, "connected"),
          Ow = sw(ww, "mapping"),
          Ww = sw(ww, "buttons"),
          Sw = sw(ww, "axes"),
          Cw = sw(dw, "pressed"),
          Hw = sw(dw, "value");
        return xw && ow && vw && Ow && Ww && Sw && Cw && Hw ? ww => {
          const dw = Ww.call(ww),
            sw = Sw.call(ww),
            bw = {
              index: Number(xw.call(ww)),
              id: String(ow.call(ww)),
              connected: !0 === vw.call(ww),
              mapping: String(Ow.call(ww)),
              buttons: [],
              axes: [],
              vendorName: Kw(ww)
            };
          for (let xw = 0; xw < dw.length; xw++) bw.buttons.push({
            pressed: !0 === Cw.call(dw[xw]),
            value: Number(Hw.call(dw[xw]))
          });
          for (let xw = 0; xw < sw.length; xw++) bw.axes.push(Number(sw[xw]));
          return bw
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ow = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Ww = () => Ow ? Ow.call(navigator) : []
  },
  12918: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => sw,
      h: () => ow,
      j: () => Kw
    });
    const sw = {
        min: .1,
        max: .3
      },
      Kw = 1e3,
      ow = 100;
    class vw {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ww, dw) {
        const xw = null === this.lastMs ? 0 : Math.min(Math.max(0, dw - this.lastMs), ow);
        this.lastMs = dw;
        const vw = Math.hypot(ww.x, ww.y);
        if (vw >= sw.max) return this.anchor = null, void(this.returning = !0);
        vw >= sw.min || (this.returning = !1);
        const Ow = this.anchor;
        if (!Ow || Math.hypot(ww.x - Ow.x, ww.y - Ow.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ww.x,
          y: ww.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += xw, this.steadyMs < Kw) return;
        const Ww = Math.max(vw, Math.hypot(Ow.x, Ow.y));
        Ww < sw.min ? this.deadzone = 0 : this.returning && (this.deadzone = Ww + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ww) {
        return Math.hypot(ww.x, ww.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ww
      }
    }
  },
  12932: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    const sw = ww => ({
        pressed: ww,
        value: ww ? 1 : 0
      }),
      Kw = ww => {
        const dw = dw => {
            var xw;
            return null !== (xw = ww.buttons[dw]) && void 0 !== xw ? xw : sw(!1)
          },
          xw = dw => {
            var xw;
            return null !== (xw = ww.axes[dw]) && void 0 !== xw ? xw : 0
          },
          Kw = ww.axes.length > 9,
          ow = Kw ? (ww => {
            const dw = 0 !== ww;
            return {
              up: dw && (ww >= -1 && ww < -.7 || ww >= .95 && ww <= 1),
              right: dw && ww >= -.75 && ww < -.1,
              down: dw && ww >= -.2 && ww < .45,
              left: dw && ww >= .4 && ww <= 1
            }
          })(xw(9)) : {
            up: xw(5) < -.5,
            down: xw(5) > .5,
            left: xw(4) < -.5,
            right: xw(4) > .5
          };
        return {
          ...ww,
          mapping: "standard",
          buttons: [dw(1), dw(2), dw(0), dw(3), dw(4), dw(5), dw(6), dw(7), dw(8), dw(9), dw(10), dw(11), sw(ow.up), sw(ow.down), sw(ow.left), sw(ow.right), dw(12)],
          axes: [xw(0), xw(1), xw(2), xw(Kw ? 5 : 3)]
        }
      }
  },
  13466: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      f: () => Kw
    });
    let sw = null;
    const Kw = function(ww) {
        const dw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return sw = dw, () => {
          sw === dw && (sw = null)
        }
      },
      ow = () => {
        var ww;
        return null !== (ww = sw) && void 0 !== ww && ww.canCycle() ? sw.cycle : null
      }
  },
  13580: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      g: () => vw,
      i: () => ow,
      m: () => sw,
      p: () => Ow,
      t: () => Sw,
      u: () => Cw
    });
    const sw = "controllerActionWheelOpen",
      Kw = "controllerActionWheelAim",
      ow = "controllerActionWheelCommit",
      vw = "controllerActionWheelClose",
      Ow = "controllerActionWheelPick";
    let Ww = !1;
    const Sw = () => Ww,
      Cw = ww => {
        Ww = ww
      }
  },
  13573: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      h: () => Kw
    });
    let sw = 0;
    const Kw = () => {
        sw++
      },
      ow = () => sw
  },
  13457: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      h: () => Kw,
      j: () => vw,
      n: () => ow,
      p: () => sw,
      r: () => Sw
    });
    const sw = "controllerQuickChatWheelOpen",
      Kw = "controllerQuickChatWheelAim",
      ow = "controllerQuickChatWheelCommit",
      vw = "controllerQuickChatWheelClose";
    let Ow = !1;
    const Ww = () => Ow,
      Sw = ww => {
        Ow = ww
      }
  },
  13595: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw
    });
    var sw = xw(1688),
      Kw = xw(7539),
      ow = xw(12927),
      vw = xw(1990),
      Ow = xw(12918),
      Ww = xw(1998),
      Sw = xw(12932),
      Cw = xw(1271);
    const Hw = 2e3,
      bw = 300,
      mw = .25,
      Dw = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Yw = ["pointermove", "touchmove"];

    function tw() {
      let ww = performance.now();
      const dw = function(ww) {
          const dw = new Map,
            xw = (xw, sw, Kw) => {
              var ow;
              if ("standard" === xw.mapping) return xw.axes.slice(0, 4);
              if (!(0, vw.e)(xw, ww)) return [];
              const Ww = `${sw}:${xw.id}`,
                Sw = null !== (ow = dw.get(Ww)) && void 0 !== ow ? ow : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return dw.set(Ww, Sw), xw.axes.slice(0, 4).map(((ww, dw) => {
                if (!Sw.counts[dw]) {
                  var xw;
                  const sw = Math.abs(ww) <= mw ? null !== (xw = Sw.sinceMs[dw]) && void 0 !== xw ? xw : Kw : null;
                  Sw.sinceMs[dw] = sw, Sw.counts[dw] = null !== sw && Kw - sw >= Ow.j
                }
                return Sw.counts[dw] ? ww : 0
              }))
            };
          return () => function(ww) {
            let dw = [];
            try {
              dw = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const xw = performance.now();
            for (const [sw, Kw] of Array.from(dw).entries()) {
              if (!Kw) continue;
              const dw = (0, ow.g)(Kw),
                vw = (0, Ww.e)(dw) ? (0, Sw.c)(dw) : dw,
                Ow = ww(vw, sw, xw);
              if (vw.buttons.some((ww => ww.pressed)) || Ow.some((ww => Math.abs(ww) > mw))) return !0
            }
            return !1
          }(xw)
        }((0, vw.f)()),
        xw = new Set,
        tw = new Set,
        Mw = dw => {
          ww = performance.now(), dw instanceof KeyboardEvent ? "keyup" === dw.type ? ("Meta" === dw.key && xw.clear(), xw.delete(dw.code)) : dw.metaKey || xw.add(dw.code) : "pointerdown" === dw.type ? tw.add(dw.pointerId) : "pointerup" !== dw.type && "pointercancel" !== dw.type || tw.delete(dw.pointerId)
        },
        nw = () => {
          xw.clear(), tw.clear()
        };
      for (const sw of Dw) window.addEventListener(sw, Mw, {
        capture: !0,
        passive: !0
      });
      const Vw = Yw.map((ww => (0, Cw.e)(ww, Mw)));
      return window.addEventListener("blur", nw), {
        pollMsUntilIdle: () => {
          const ow = performance.now();
          return (xw.size > 0 || tw.size > 0 || "visible" !== document.visibilityState || (0, Kw.d)(document.activeElement) || dw()) && (ww = ow), Math.max(0, ww + ((0, sw.m)() ? bw : Hw) - ow)
        },
        stop: () => {
          for (const ww of Dw) window.removeEventListener(ww, Mw, {
            capture: !0
          });
          for (const ww of Vw) ww();
          window.removeEventListener("blur", nw)
        }
      }
    }
  },
  13528: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(13534),
      Kw = xw(476),
      ow = xw(879);

    function vw(ww) {
      var dw, xw;
      if ((0, Kw.J)(ww)) return !0;
      const vw = null !== (dw = null === (xw = ow.siteUsedData[ow.siteUsed]) || void 0 === xw ? void 0 : xw.adConfig.showRewardedAds) && void 0 !== dw && dw;
      for (const Kw in ww) {
        const dw = ww[Kw];
        if (null !== dw && void 0 !== dw && dw.items)
          for (const ww in dw.items)
            if ((0, sw.k)(dw.items[ww], vw)) return !1
      }
      return !0
    }
  },
  13618: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);