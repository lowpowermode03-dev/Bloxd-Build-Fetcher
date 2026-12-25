export const id = 225;
export const ids = [225];
export const modules = {
  13180: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ft,
      f: () => it,
      h: () => Wt,
      k: () => Mt,
      m: () => Ut,
      o: () => nt
    });
    Bt(69);
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(799),
      gt = Bt(3245),
      Lt = Bt(1452),
      Yt = Bt(5139),
      Dt = Bt(13185),
      dt = Bt(1338);

    function xt(tt) {
      return (0, Dt.s)(tt, Nt.l, Dt.g, Dt.j, Dt.l)
    }

    function nt(tt) {
      const rt = [];
      for (let kt = 0; kt < Nt.l; kt++) {
        var Bt;
        rt.push(null !== (Bt = tt[kt]) && void 0 !== Bt ? Bt : null)
      }
      return rt
    }

    function Ut(tt) {
      return tt.findIndex((tt => null !== tt))
    }

    function Mt(tt) {
      let {
        closed: rt,
        closedDrawing: Bt,
        closedHighlight: kt,
        pad: Nt = !1
      } = tt;
      return St()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Nt,
        EmoteWheelOverlayClosed: rt,
        EmoteWheelOverlayClosedDrawing: rt && Bt,
        EmoteWheelOverlayClosedHighlight: rt && kt
      })
    }

    function it(tt) {
      return tt.flatMap((tt => {
        const rt = null !== tt ? (0, Yt.f)("emote", tt) : null;
        return null !== rt ? [rt] : []
      }))
    }

    function Wt(tt, rt, Bt) {
      const kt = null !== rt ? tt[rt] : null;
      return null !== kt ? (0, gt.m)(kt).displayName : Bt("emotes:pickEmote")
    }

    function ft(tt) {
      let {
        slots: rt,
        highlightedSlotIdx: Bt,
        centreLabel: kt,
        onSelect: nt
      } = tt;
      const {
        t: Ut
      } = (0, Lt.B)();
      return (0, dt.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Dt.r + "rem",
          height: 2 * Dt.r + "rem"
        },
        children: [(0, dt.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Dt.p} ${Dt.p}`,
          children: [rt.map(((tt, rt) => (0, dt.jsx)("path", {
            d: xt(rt),
            className: St()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: rt === Bt,
              EmoteWheelWedgeDisabled: null === tt
            }),
            onClick: rt => {
              rt.stopPropagation(), null !== tt && (null === nt || void 0 === nt || nt(tt))
            },
            "aria-label": null !== tt ? (0, gt.m)(tt).displayName : Ut("emotes:emptySlot")
          }, rt))), (0, dt.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Dt.g,
            cy: Dt.g,
            r: Dt.l
          }), (0, dt.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Dt.g,
            cy: Dt.g,
            r: Dt.j
          }), null !== Bt && (0, dt.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: xt(Bt)
          })]
        }), rt.map(((tt, rt) => {
          const kt = (0, Dt.z)(rt, Nt.l),
            gt = Dt.c * Math.cos(kt),
            Lt = Dt.c * Math.sin(kt);
          return (0, dt.jsx)("div", {
            className: St()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: rt === Bt,
              EmoteWheelSlotIconDisabled: null === tt
            }),
            style: {
              left: `calc(50% + ${gt}rem)`,
              top: `calc(50% + ${Lt}rem)`,
              backgroundImage: null !== tt ? `url(${(0,Yt.f)("emote",tt)})` : void 0
            },
            "aria-hidden": !0
          }, rt)
        })), (0, dt.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: kt
        })]
      })
    }
  },
  13172: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => mt,
      g: () => Pt,
      k: () => ct
    });
    var kt = Bt(69),
      St = Bt(7127),
      Nt = Bt(1366),
      gt = Bt(1895),
      Lt = Bt(19),
      Yt = Bt(6555),
      Dt = Bt(3245),
      dt = Bt(799),
      xt = Bt(2571),
      nt = Bt(2625),
      Ut = Bt(1452),
      Mt = Bt(13),
      it = Bt(2127),
      Wt = Bt(13180),
      ft = Bt(13192),
      Kt = Bt(13185),
      Zt = Bt(13199),
      Xt = Bt(13059),
      Qt = Bt(13202),
      wt = Bt(4747),
      ht = Bt(13207),
      Ot = (Bt(13242), Bt(1338));
    let jt = null;

    function Pt() {
      return null !== jt
    }

    function ct() {
      return "pad" === jt
    }

    function bt() {
      return "inGame" === Mt.e.get("gameState") && !(0, it.s)()
    }
    const mt = (0, kt.memo)((function() {
      const {
        t: tt
      } = (0, Ut.B)(), {
        userContext: rt
      } = (0, Nt.e)(), [Bt, Mt] = (0, kt.useState)(null), [ct, mt] = (0, kt.useState)(null), yt = (0, kt.useRef)(null), Ft = (0, kt.useCallback)((tt => {
        yt.current = tt, mt(tt)
      }), []), pt = (0, kt.useRef)(0), st = (0, kt.useRef)(null), Ct = (0, kt.useRef)({
        x: 0,
        y: 0
      }), Vt = (0, kt.useRef)(null), [Tt, ut] = (0, kt.useState)(0), Jt = (0, kt.useMemo)((() => {
        const tt = (0, wt.t)(rt);
        return (0, Wt.o)(tt)
      }), [rt, Tt, rt.getOwnedCosmeticPacks(), rt.dailyDrop]), {
        keptInPlace: At,
        closedDrawing: qt,
        closedHighlightSlotIdx: zt,
        faceKey: lt,
        noteOpen: ot,
        noteClose: et
      } = (0, ht.h)(Jt, Pt);
      (0, nt.c)("cosmeticsUpdated", (tt => {
        tt.some((tt => tt.local && "emote" === tt.UB)) && ut((tt => tt + 1))
      }));
      const Ht = (0, kt.useRef)(!1),
        vt = (0, kt.useCallback)((function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === tt && (0, Zt.c)(), Ht.current = rt, ot(tt), Ct.current = {
            x: 0,
            y: 0
          }, Ft(null), Mt(tt)
        }), [Ft, ot]),
        It = (0, kt.useCallback)((() => {
          et(), Mt(null), Ft(null), Ct.current = {
            x: 0,
            y: 0
          }
        }), [Ft, et]),
        Gt = (0, kt.useCallback)((tt => {
          if (Date.now() < pt.current) return;
          const rt = (0, Dt.m)(tt),
            Bt = !!rt.holdUntilMove,
            kt = Bt ? 600 : Math.ceil(1e3 * rt.animation.animation_length / Dt.e) + 200;
          pt.current = Date.now() + kt, st.current = tt, xt.gameBridge.send("playEmote", tt), xt.gameBridge.send("applyTemporaryThirdPerson", Bt ? {} : {
            durationMs: kt
          })
        }), []);
      (0, gt.e)("requestToggleEmoteWheel", (() => {
        null === Bt ? bt() && vt("click") : It()
      })), (0, gt.e)("requestEmoteWheelHoldOpen", (() => {
        null === Bt && bt() && vt((0, ft.c)() ? "hold" : "click")
      })), (0, gt.e)("requestEmoteWheelPadOpen", (tt => {
        null !== Bt || !bt() || (0, Xt.b)() || (0, Qt.l)() || vt("pad", tt)
      })), (0, gt.e)("requestEmoteRepeatLast", (() => {
        if (null !== Bt || !bt() || (0, Xt.b)() || (0, Qt.l)()) return;
        const tt = st.current;
        null !== tt && Jt.includes(tt) ? Gt(tt) : vt("pad", !0)
      }));
      const Rt = () => {
        const tt = yt.current,
          rt = null !== tt ? Jt[tt] : null;
        null !== rt && "pad" === Bt && Date.now() < pt.current || (It(), null !== rt && Gt(rt))
      };
      (0, gt.e)("emoteWheelPadAim", (tt => {
        if ("pad" !== Bt) return;
        const rt = (0, Kt.C)(tt, dt.l, yt.current);
        Ft(null !== rt && null !== Jt[rt] ? rt : null)
      })), (0, gt.e)("requestEmoteWheelPadCommit", (tt => {
        "pad" !== Bt || tt && Ht.current || Rt()
      })), (0, gt.e)("appManagerUpdated|activeInputDevice", (tt => {
        null !== Bt && "pad" === Bt !== ("gamepad" === tt) && It()
      })), (0, kt.useLayoutEffect)((() => (jt = Bt, (0, Yt.t)("emoteWheel", "pad" === Bt), Lt.g.Fx(Yt.l), () => {
        jt = null, (0, Yt.t)("emoteWheel", !1), Lt.g.Fx(Yt.l)
      })), [Bt]), (0, gt.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Bt && Rt()
      })), (0, gt.e)("requestEmoteWheelClose", (() => {
        null !== Bt && It()
      })), (0, gt.e)("appManagerUpdated|gameState", (tt => {
        "inGame" !== tt && It()
      })), (0, gt.e)("appManagerUpdated|menuStack", (() => {
        (0, it.s)() && It()
      })), (0, gt.e)("pointerLockUpdate", (tt => {
        tt || "hold" !== Bt || It()
      })), (0, kt.useEffect)((() => {
        if (null === Bt) return;
        const tt = tt => {
          "Escape" === tt.key && (tt.stopImmediatePropagation(), tt.preventDefault(), It())
        };
        return document.addEventListener("keydown", tt, !0), () => {
          document.removeEventListener("keydown", tt, !0)
        }
      }), [Bt, It]), (0, St.d)(!0, "click" === Bt, "EmoteWheelOverlay"), (0, kt.useEffect)((() => {
        if ("hold" === Bt) return xt.gameBridge.send("holdEmoteWheel", !0), () => {
          xt.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Bt]), (0, kt.useEffect)((() => {
        if ("hold" !== Bt) return;
        const tt = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          rt = Kt.r * tt,
          kt = Kt.q * tt,
          St = tt => {
            let Bt = Ct.current.x + tt.movementX,
              St = Ct.current.y + tt.movementY;
            const Nt = Math.hypot(Bt, St);
            if (Nt > rt) {
              const tt = rt / Nt;
              Bt *= tt, St *= tt
            }
            Ct.current = {
              x: Bt,
              y: St
            }, Ft(function(tt, rt, Bt, kt) {
              if (Math.hypot(tt, rt) < Bt) return null;
              const St = (0, Kt.w)(tt, rt, dt.l);
              return null === kt[St] ? null : St
            }(Bt, St, kt, Jt))
          };
        return document.addEventListener("mousemove", St), () => {
          document.removeEventListener("mousemove", St)
        }
      }), [Bt, Jt, Ft]);
      const Et = null === Bt,
        tr = !Et || At;
      if ((0, kt.useLayoutEffect)((() => {
          var tt;
          null === (tt = Vt.current) || void 0 === tt || tt.toggleAttribute("inert", Et)
        }), [Et, tr]), !tr) return null;
      const rr = Et ? zt : "hold" === Bt || "pad" === Bt ? ct : null,
        Br = (0, Wt.h)(Jt, Et ? zt : ct, tt);
      return (0, Ot.jsx)("div", {
        ref: Vt,
        className: (0, Wt.k)({
          closed: Et,
          closedDrawing: qt,
          closedHighlight: null !== zt,
          pad: "pad" === Bt
        }),
        "aria-hidden": !!Et || void 0,
        onMouseDown: Et ? void 0 : tt => {
          tt.target === tt.currentTarget && It()
        },
        children: (0, Ot.jsx)(Wt.d, {
          slots: Jt,
          highlightedSlotIdx: rr,
          centreLabel: Br,
          onSelect: Et ? void 0 : tt => {
            It(), Gt(tt)
          }
        }, lt)
      })
    }))
  },
  13112: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt
    });
    var kt = Bt(2544);
    const St = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Nt = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && St.test(tt.keycode),
      gt = tt => "Space" === tt ? "_" : kt.e[tt]
  },
  13192: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(13);

    function St() {
      return !kt.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13215: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      g: () => it,
      k: () => Mt,
      o: () => Zt,
      s: () => Wt,
      w: () => Kt,
      y: () => ft
    });
    var kt = Bt(69),
      St = Bt(4420),
      Nt = Bt(19),
      gt = Bt(13),
      Lt = Bt(13220),
      Yt = Bt(13211),
      Dt = Bt(956),
      dt = Bt(5108);
    const xt = 2e3,
      nt = 2,
      Ut = 8;

    function Mt(tt, rt) {
      let {
        lowPriority: Bt = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = tt.map((tt => {
        const rt = new Image;
        return Bt && (rt.fetchPriority = "low"), rt.src = tt, rt.decode().catch((() => {}))
      }));
      return new Promise((tt => {
        const Bt = setTimeout((() => {
          tt("timed out")
        }), rt);
        Promise.all(kt).then((() => {
          clearTimeout(Bt), tt("decoded")
        }))
      }))
    }

    function it(tt) {
      let rt = 0,
        Bt = 0;
      const kt = () => {
        rt++, rt > nt ? tt() : Bt = requestAnimationFrame(kt)
      };
      return Bt = requestAnimationFrame(kt), () => {
        cancelAnimationFrame(Bt)
      }
    }

    function Wt(tt) {
      let rt = () => {};
      const Bt = () => {
        rt = (0, Dt.c)((rt => {
          rt.timeRemaining() < Ut ? Bt() : tt()
        }))
      };
      return Bt(), () => {
        rt()
      }
    }

    function ft(tt, rt) {
      let Bt = () => {},
        kt = null;
      const St = () => {
        Bt = tt((() => {
          const tt = (0, dt.g)();
          null !== tt ? (kt = tt, rt(tt)) : Bt = (0, dt.u)(St)
        }))
      };
      return St(), () => {
        var tt;
        Bt(), null === (tt = kt) || void 0 === tt || tt()
      }
    }

    function Kt(tt, rt) {
      return ft((rt => function(tt, rt) {
        let Bt, kt = !1,
          St = () => {};
        const Nt = () => {
          if (kt) return;
          const gt = tt.pollMsUntilIdle();
          gt > 0 ? Bt = setTimeout(Nt, gt) : St = (0, Dt.c)((Bt => {
            kt || (Bt.timeRemaining() < Ut || tt.pollMsUntilIdle() > 0 ? Nt() : rt())
          }))
        };
        return Nt(), () => {
          kt = !0, clearTimeout(Bt), St()
        }
      }(tt, rt)), rt)
    }

    function Zt(tt, rt) {
      let {
        drawsOnShow: Bt = !1,
        keepsWatching: Dt = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dt = Bt || Dt,
        xt = (0, St.k)(),
        [nt, Ut] = (0, kt.useState)((() => xt.shown || !dt && gt.e.get("isAppSkipped"))),
        [Mt, Wt] = (0, kt.useState)(!1);
      return (0, kt.useEffect)((() => {
        if (nt) return;
        let Bt, kt = !1,
          St = () => {},
          Mt = performance.now(),
          ft = () => {},
          Zt = !dt,
          Xt = null,
          Qt = null,
          wt = !1,
          ht = null,
          Ot = () => {};
        const jt = () => {
            var tt;
            Ot(), null === (tt = ht) || void 0 === tt || tt.stop(), ht = null
          },
          Pt = rt => {
            kt || (kt = !0, jt(), Ut(!0), (0, Lt.C)(tt, rt, performance.now() - Mt))
          },
          ct = dt ? () => {} : xt.whenShown((() => {
            Pt("cut short as the in-game UI showed")
          })),
          bt = Nt.g.subscribe("appManagerUpdated|isAppSkipped", (rt => {
            if (rt && Zt && Dt && null !== Qt) Bt = Qt, Zt = !1, wt = !0, St(), St = () => {}, jt(), Ot = () => {}, Wt(!0), Xt = Bt, (0, Lt.C)(tt, "paused by a full-screen prompt", performance.now() - Mt);
            else if (rt && Zt) Pt("cut short by a full-screen prompt");
            else if (!rt && null !== Xt) {
              const tt = Xt;
              Xt = null, tt()
            }
            var Bt
          }));
        return Zt && gt.e.get("isAppSkipped") && Pt("cut short by a full-screen prompt"), kt || rt({
          over: () => kt,
          paused: () => wt,
          afterFrames: tt => {
            wt || (St = it((() => {
              kt || wt || tt()
            })))
          },
          whenShown: tt => {
            const rt = () => {
              kt || (Zt = !0, wt ? (wt = !1, tt(), Wt(!1)) : (Mt = performance.now(), tt()))
            };
            Dt && (Qt = rt), ft = xt.whenShown((() => {
              gt.e.get("isAppSkipped") ? Xt = rt : rt()
            }))
          },
          whenIdle: tt => {
            wt || (Ot = Kt(ht ??= (0, Yt.d)(), (rt => {
              kt || wt ? rt() : tt(rt)
            })))
          },
          after: (tt, rt) => {
            Bt = setTimeout((() => {
              kt || rt()
            }), tt)
          },
          finish: Pt
        }), () => {
          kt = !0, clearTimeout(Bt), St(), jt(), ct(), ft(), Nt.g.unsubscribe(bt)
        }
      }), []), !nt && !Mt
    }
  },
  13185: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => nt,
      C: () => Ut,
      c: () => Nt,
      g: () => Lt,
      j: () => Dt,
      l: () => Yt,
      p: () => gt,
      q: () => St,
      r: () => kt,
      s: () => Mt,
      w: () => xt,
      z: () => dt
    });
    const kt = 14,
      St = 6,
      Nt = (kt + St) / 2,
      gt = 200,
      Lt = gt / 2,
      Yt = gt / 2 - 1,
      Dt = St / kt * (gt / 2),
      dt = (tt, rt) => -Math.PI / 2 + 2 * tt * Math.PI / rt,
      xt = (tt, rt, Bt) => {
        const kt = 2 * Math.PI / Bt;
        return (Math.round((Math.atan2(rt, tt) + Math.PI / 2) / kt) % Bt + Bt) % Bt
      },
      nt = .5,
      Ut = (tt, rt, Bt) => Math.hypot(tt.x, tt.y) < nt ? Bt : xt(tt.x, tt.y, rt),
      Mt = (tt, rt, Bt, kt, St) => {
        const Nt = Math.PI / rt,
          gt = dt(tt, rt),
          Lt = gt - Nt,
          Yt = gt + Nt,
          Dt = (tt, rt) => `${Bt+tt*Math.cos(rt)} ${Bt+tt*Math.sin(rt)}`;
        return [`M ${Dt(kt,Lt)}`, `L ${Dt(St,Lt)}`, `A ${St} ${St} 0 0 1 ${Dt(St,Yt)}`, `L ${Dt(kt,Yt)}`, `A ${kt} ${kt} 0 0 0 ${Dt(kt,Lt)}`, "Z"].join(" ")
      }
  },
  13207: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      f: () => Ut,
      h: () => Mt
    });
    var kt = Bt(69),
      St = Bt(13),
      Nt = Bt(13211),
      gt = Bt(13215),
      Lt = Bt(5108),
      Yt = Bt(13180),
      Dt = Bt(13220),
      dt = Bt(1652);
    const xt = 150,
      nt = 1e3;

    function Ut() {
      const tt = (0, dt.m)("wheelClosedDraw");
      return "zero" === tt || "off" === tt ? tt : "nearZero"
    }

    function Mt(tt, rt) {
      const [Bt, dt] = (0, kt.useState)(!1), [Mt, it] = (0, kt.useState)(!1), [Wt, ft] = (0, kt.useState)(null), [Kt, Zt] = (0, kt.useState)(0), Xt = (0, kt.useRef)(null), Qt = (0, kt.useRef)(tt);
      Qt.current = tt;
      const wt = (0, kt.useRef)(rt);
      wt.current = rt;
      const ht = (0, kt.useRef)(!1),
        Ot = (0, kt.useCallback)((() => {
          ht.current && (ht.current = !1, (0, Dt.l)(Qt.current))
        }), []);
      (0, kt.useEffect)((() => Ot), [Ot]);
      const jt = (0, kt.useCallback)((tt => {
        const rt = Xt.current;
        ht.current = !0, (0, Dt.t)(tt, Qt.current, null !== rt), null !== rt && (rt(), Zt((tt => tt + 1))), dt(!0)
      }), []);
      return (0, kt.useEffect)((() => {
        const tt = Ut();
        if ("off" === tt) return void(0, Dt.h)();
        const rt = "nearZero" === tt,
          Bt = rt ? "closed draw" : "closed raster at opacity 0",
          kt = (0, Nt.d)(),
          Mt = performance.now();
        let Wt, Kt = !1,
          Zt = () => {},
          ht = () => {};
        const Ot = () => {
            Zt(), ht(), clearTimeout(Wt)
          },
          jt = tt => {
            Kt = !0, kt.stop(), (0, Dt.o)(tt, performance.now() - Mt, rt ? .004 : 0)
          },
          Pt = tt => {
            Zt = (0, gt.w)(kt, (rt => {
              if (wt.current() || St.e.get("isAppSkipped")) return rt(), void(Wt = setTimeout((() => {
                Pt(tt)
              }), nt));
              tt(rt)
            }))
          },
          ct = () => {
            Pt((tt => {
              if ((0, Lt.k)("emote wheel highlight")) return tt(), void jt("its highlight drawn in the join's waits");
              const kt = (0, Yt.m)(Qt.current);
              if (kt < 0) return tt(), void jt("with no emote to highlight");
              const St = () => {
                Xt.current = null, ft(null), it(!1)
              };
              Xt.current = () => {
                Ot(), St(), ct()
              }, it(rt), ft(kt);
              const Nt = (0, Lt.m)("emote wheel highlight");
              ht = (0, gt.g)((() => {
                Wt = setTimeout((() => {
                  St(), (0, Dt.p)(Bt, Qt.current), rt && Nt(), tt(), jt("with its highlight")
                }), xt)
              }))
            }))
          };
        return Pt((tt => {
          dt(!0), it(rt);
          const kt = (0, Lt.m)("emote wheel closed");
          ht = (0, gt.g)((() => {
            it(!1), (0, Dt.p)(Bt, Qt.current), rt && kt(), tt(), (0, Lt.k)("emote wheel highlight") ? jt("its highlight drawn in the join's waits") : (0, gt.k)((0, Yt.f)(Qt.current), gt.e).then((() => {
              Kt || ct()
            }))
          }))
        })), () => {
          Kt = !0, Ot(), kt.stop(), Xt.current = null
        }
      }), []), {
        keptInPlace: Bt,
        closedDrawing: Mt,
        closedHighlightSlotIdx: Wt,
        faceKey: Kt,
        noteOpen: jt,
        noteClose: Ot
      }
    }
  },
  13263: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(69),
      St = Bt(13140),
      Nt = Bt(4414);

    function gt() {
      const tt = (0, Nt.n)("shopInfo"),
        [, rt] = (0, kt.useState)((() => (0, St.b)(tt)));
      return (0, Nt.l)("shopInfo", (tt => {
        rt((0, St.b)(tt))
      })), !(0, St.b)(tt)
    }
  },
  13105: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => gt,
      i: () => Lt,
      j: () => St
    });
    var kt = Bt(13112);
    const St = tt => {
        const rt = [];
        tt.holdingGun && rt.push({
          kind: "reload"
        }), tt.touchscreenActionButton && rt.push({
          kind: "touchButton",
          label: tt.touchscreenActionButton
        });
        for (const Nt of null !== (Bt = null === (St = tt.customButtons) || void 0 === St ? void 0 : St.filter(kt.g)) && void 0 !== Bt ? Bt : []) {
          var Bt, St;
          rt.push({
            kind: "customButton",
            id: Nt.id,
            icon: Nt.icon,
            description: Nt.description
          })
        }
        return rt
      },
      Nt = tt => tt.length >= 2,
      gt = tt => "specialAction" !== tt.kind,
      Lt = (tt, rt) => {
        if (null === tt || null === rt) return tt === rt;
        if (tt.kind !== rt.kind) return !1;
        switch (tt.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return tt.action === rt.action;
          case "customButton":
            return tt.id === rt.id && tt.icon === rt.icon;
          case "touchButton":
            return tt.label === rt.label
        }
      }
  },
  13096: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      g: () => Ut,
      i: () => xt,
      l: () => Mt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(1895),
      gt = Bt(13105),
      Lt = Bt(13117);
    let Yt = null;
    const Dt = () => Yt,
      dt = tt => {
        (0, gt.i)(Yt, tt) || (Yt = tt, St.g.Fx(Lt.c, Yt))
      },
      xt = () => {
        const [tt, rt] = (0, kt.useState)(Dt);
        return (0, Nt.e)(Lt.c, rt), tt
      };
    let nt = !1;
    const Ut = tt => {
        tt !== nt && (nt = tt, St.g.Fx(Lt.d, tt))
      },
      Mt = () => {
        const [tt, rt] = (0, kt.useState)(nt);
        return (0, Nt.e)(Lt.d, rt), tt
      }
  },
  13117: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => kt,
      d: () => St,
      e: () => Lt,
      h: () => Yt,
      k: () => Dt,
      m: () => gt
    });
    const kt = "controllerActionHintChanged",
      St = "controllerActionWheelHintChanged",
      Nt = "controllerOpenChat",
      gt = "controllerSneakToggledChanged",
      Lt = "controllerAttackLatchedChanged",
      Yt = "controllerDropStackHoldChanged",
      Dt = "controllerPickBlockHintChanged"
  },
  13033: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt,
      k: () => Yt,
      o: () => Lt
    });
    var kt = Bt(1895),
      St = Bt(1841);
    const Nt = "controllerInventoryCursorChanged",
      gt = {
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
      Lt = () => {
        var tt, rt;
        return (0, kt.g)(Nt, null !== (tt = null === (rt = (0, St.e)()) || void 0 === rt ? void 0 : rt.getInventoryCursorState()) && void 0 !== tt ? tt : gt)
      },
      Yt = () => {
        var tt, rt;
        return null !== (tt = null === (rt = (0, St.e)()) || void 0 === rt ? void 0 : rt.isPadSteppingSlots()) && void 0 !== tt && tt
      }
  },
  13024: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      h: () => Lt,
      k: () => Yt,
      o: () => gt,
      q: () => Nt,
      t: () => dt,
      v: () => xt
    });
    let kt = null;
    const St = new Set,
      Nt = tt => (kt = tt, () => {
        if (kt === tt) {
          kt = null;
          for (const tt of St) tt()
        }
      }),
      gt = tt => (St.add(tt), () => {
        St.delete(tt)
      }),
      Lt = () => kt,
      Yt = () => null !== kt;
    let Dt = null;
    const dt = tt => {
        Dt = tt
      },
      xt = () => {
        const tt = Dt;
        return Dt = null, tt
      },
      nt = (tt, rt) => {
        var Bt, kt;
        return null !== (Bt = null !== (kt = tt.find((tt => tt.element === rt))) && void 0 !== kt ? kt : tt.find((tt => tt.element.contains(rt)))) && void 0 !== Bt ? Bt : null
      }
  },
  13039: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => gt
    });
    var kt = Bt(69);
    const St = new WeakMap,
      Nt = tt => {
        var rt, Bt;
        return null !== (rt = null === (Bt = St.get(tt)) || void 0 === Bt ? void 0 : Bt.current) && void 0 !== rt ? rt : null
      },
      gt = (tt, rt) => {
        const Bt = (0, kt.useRef)(rt);
        Bt.current = rt;
        const Nt = (0, kt.useRef)(null);
        (0, kt.useEffect)((() => {
          const rt = tt.current,
            kt = Nt.current;
          rt !== kt && (kt && St.get(kt) === Bt && St.delete(kt), Nt.current = rt, rt && St.set(rt, Bt))
        })), (0, kt.useEffect)((() => () => {
          const tt = Nt.current;
          tt && St.get(tt) === Bt && St.delete(tt), Nt.current = null
        }), [])
      }
  },
  13251: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Yt,
      i: () => Lt
    });
    Bt(19);
    var kt = Bt(2564),
      St = Bt(1841),
      Nt = Bt(1825);
    const gt = tt => {
        var rt, Bt;
        return (0, Nt.j)() && null !== (rt = null === (Bt = (0, St.e)()) || void 0 === Bt ? void 0 : Bt.getGlyphForNoaAction(tt)) && void 0 !== rt ? rt : null
      },
      Lt = "controllerGlyph:",
      Yt = tt => tt.startsWith(Lt);
    Nt.e, kt.c, kt.b
  },
  12508: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Yt,
      j: () => Nt
    });
    const kt = (tt, rt) => {
        var Bt, kt;
        return null !== (Bt = tt && (null === (kt = Object.getOwnPropertyDescriptor(tt, rt)) || void 0 === kt ? void 0 : kt.get)) && void 0 !== Bt ? Bt : null
      },
      St = tt => {
        const rt = tt.vendorName;
        return "string" === typeof rt ? rt : void 0
      },
      Nt = tt => {
        const rt = tt;
        return {
          index: rt.index,
          id: rt.id,
          connected: rt.connected,
          mapping: rt.mapping,
          buttons: Array.from(rt.buttons, (tt => ({
            pressed: tt.pressed,
            value: tt.value
          }))),
          axes: Array.from(rt.axes),
          vendorName: St(tt)
        }
      },
      gt = ((tt, rt) => {
        const Bt = kt(tt, "index"),
          Nt = kt(tt, "id"),
          gt = kt(tt, "connected"),
          Lt = kt(tt, "mapping"),
          Yt = kt(tt, "buttons"),
          Dt = kt(tt, "axes"),
          dt = kt(rt, "pressed"),
          xt = kt(rt, "value");
        return Bt && Nt && gt && Lt && Yt && Dt && dt && xt ? tt => {
          const rt = Yt.call(tt),
            kt = Dt.call(tt),
            nt = {
              index: Number(Bt.call(tt)),
              id: String(Nt.call(tt)),
              connected: !0 === gt.call(tt),
              mapping: String(Lt.call(tt)),
              buttons: [],
              axes: [],
              vendorName: St(tt)
            };
          for (let Bt = 0; Bt < rt.length; Bt++) nt.buttons.push({
            pressed: !0 === dt.call(rt[Bt]),
            value: Number(xt.call(rt[Bt]))
          });
          for (let Bt = 0; Bt < kt.length; Bt++) nt.axes.push(Number(kt[Bt]));
          return nt
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Lt = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Yt = () => Lt ? Lt.call(navigator) : []
  },
  12505: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      d: () => kt,
      f: () => Nt,
      j: () => St
    });
    const kt = {
        min: .1,
        max: .3
      },
      St = 1e3,
      Nt = 100;
    class gt {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(tt, rt) {
        const Bt = null === this.lastMs ? 0 : Math.min(Math.max(0, rt - this.lastMs), Nt);
        this.lastMs = rt;
        const gt = Math.hypot(tt.x, tt.y);
        if (gt >= kt.max) return this.anchor = null, void(this.returning = !0);
        gt >= kt.min || (this.returning = !1);
        const Lt = this.anchor;
        if (!Lt || Math.hypot(tt.x - Lt.x, tt.y - Lt.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: tt.x,
          y: tt.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Bt, this.steadyMs < St) return;
        const Yt = Math.max(gt, Math.hypot(Lt.x, Lt.y));
        Yt < kt.min ? this.deadzone = 0 : this.returning && (this.deadzone = Yt + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(tt) {
        return Math.hypot(tt.x, tt.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : tt
      }
    }
  },
  12517: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    const kt = tt => ({
        pressed: tt,
        value: tt ? 1 : 0
      }),
      St = tt => {
        const rt = rt => {
            var Bt;
            return null !== (Bt = tt.buttons[rt]) && void 0 !== Bt ? Bt : kt(!1)
          },
          Bt = rt => {
            var Bt;
            return null !== (Bt = tt.axes[rt]) && void 0 !== Bt ? Bt : 0
          },
          St = tt.axes.length > 9,
          Nt = St ? (tt => {
            const rt = 0 !== tt;
            return {
              up: rt && (tt >= -1 && tt < -.7 || tt >= .95 && tt <= 1),
              right: rt && tt >= -.75 && tt < -.1,
              down: rt && tt >= -.2 && tt < .45,
              left: rt && tt >= .4 && tt <= 1
            }
          })(Bt(9)) : {
            up: Bt(5) < -.5,
            down: Bt(5) > .5,
            left: Bt(4) < -.5,
            right: Bt(4) > .5
          };
        return {
          ...tt,
          mapping: "standard",
          buttons: [rt(1), rt(2), rt(0), rt(3), rt(4), rt(5), rt(6), rt(7), rt(8), rt(9), rt(10), rt(11), kt(Nt.up), kt(Nt.down), kt(Nt.left), kt(Nt.right), rt(12)],
          axes: [Bt(0), Bt(1), Bt(2), Bt(St ? 5 : 3)]
        }
      }
  },
  13063: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => St
    });
    let kt = null;
    const St = function(tt) {
        const rt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kt = rt, () => {
          kt === rt && (kt = null)
        }
      },
      Nt = () => {
        var tt;
        return null !== (tt = kt) && void 0 !== tt && tt.canCycle() ? kt.cycle : null
      }
  },
  13202: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      f: () => gt,
      g: () => Nt,
      i: () => kt,
      k: () => Lt,
      l: () => Dt,
      m: () => dt
    });
    const kt = "controllerActionWheelOpen",
      St = "controllerActionWheelAim",
      Nt = "controllerActionWheelCommit",
      gt = "controllerActionWheelClose",
      Lt = "controllerActionWheelPick";
    let Yt = !1;
    const Dt = () => Yt,
      dt = tt => {
        Yt = tt
      }
  },
  13199: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => St
    });
    let kt = 0;
    const St = () => {
        kt++
      },
      Nt = () => kt
  },
  13059: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => St,
      h: () => gt,
      k: () => Nt,
      m: () => kt,
      p: () => Dt
    });
    const kt = "controllerQuickChatWheelOpen",
      St = "controllerQuickChatWheelAim",
      Nt = "controllerQuickChatWheelCommit",
      gt = "controllerQuickChatWheelClose";
    let Lt = !1;
    const Yt = () => Lt,
      Dt = tt => {
        Lt = tt
      }
  },
  13234: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(rt * tt.length))]
    }

    function St(tt) {
      return tt.toFixed(1)
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  13220: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Mt,
      G: () => mt,
      K: () => Ut,
      e: () => Wt,
      g: () => it,
      h: () => Xt,
      l: () => Ct,
      o: () => ft,
      p: () => Ft,
      t: () => st,
      u: () => Ot,
      y: () => Kt,
      z: () => Zt
    });
    var kt = Bt(19),
      St = Bt(13226),
      Nt = Bt(13234),
      gt = Bt(1652);
    const Lt = 40;
    let Yt = !1,
      Dt = null,
      dt = null,
      xt = 0;

    function nt() {
      let tt = 0;
      return rt => {
        tt >= Lt || (tt++, (0, gt.l)("frame", `${rt} at ${(0,Nt.b)(performance.now())} ms${tt===Lt?" (last of these lines)":""}`))
      }
    }

    function Ut() {
      if (xt = 0, Yt) return;
      Yt = !0, document.hidden && (Dt = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Dt = performance.now(), dt = null) : dt = performance.now()
      }));
      const tt = nt();
      kt.g.subscribe("cameraZoomSet", (rt => {
        0 === xt && rt > 0 ? tt(`zoom left first person (to ${rt.toFixed(1)})`) : xt > 0 && 0 === rt && tt("zoom back to first person"), xt = rt
      }));
      const rt = nt(),
        Bt = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [St, Nt] of Object.entries(Bt)) kt.g.subscribe(St, (() => {
        rt(`emote wheel asked for (${Nt})`)
      }))
    }

    function Mt(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `${tt} prewarm ${rt} after ${Math.round(Bt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function it(tt, rt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `chat effect prewarm scope ${tt}, worn in the room: [${rt.join(", ")}], at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Wt(tt, rt, Bt) {
      if ((0, gt.p)("frame")) {
        const kt = "menu" === Bt ? "for the menu's tiles" : "for a player present";
        (0, gt.l)("frame", `chat effect prewarm drew ${tt} ${kt} after ${Math.round(rt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
      }
    }

    function ft(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `emote wheel drawn closed (opacity ${Bt}) ${tt} after ${Math.round(rt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Kt(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `join wait prewarm ${tt} ${rt} after ${Math.round(Bt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Zt(tt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `join wait prewarm off (${tt}), at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Xt() {
      (0, gt.p)("frame") && (0, gt.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Nt.b)(performance.now())} ms`)
    }
    const Qt = 1e3,
      wt = 5e3,
      ht = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Ot(tt) {
      var rt;
      ht.watching && (ht.frames++, ht.longestMs = Math.max(ht.longestMs, tt), null !== (rt = ct) && void 0 !== rt && rt.tailOver && pt())
    }
    let jt = "unknown",
      Pt = null,
      ct = null,
      bt = 0;

    function mt(tt) {
      jt = tt
    }

    function yt(tt) {
      return tt.join(",")
    }

    function Ft(tt, rt) {
      Pt = {
        atMs: performance.now(),
        by: tt,
        slots: yt(rt)
      }
    }

    function pt() {
      var tt;
      const rt = ct;
      if (null === rt) return;
      ct = null, null !== rt.timer && clearTimeout(rt.timer);
      const {
        longestMs: Bt,
        frames: kt
      } = ht;
      ht.watching = !1;
      const St = performance.now(),
        Yt = null !== (tt = rt.closedMs) && void 0 !== tt ? tt : St,
        Dt = `to ${Math.round(St-Yt)} ms after its close ${Math.round(Yt-rt.openedMs)} ms in`,
        dt = 0 === kt ? "no drawn frames counted" : `longest frame ${(0,Nt.b)(Bt)} ms of ${kt}`;
      bt++, (0, gt.l)("frame", `${rt.text}; ${dt} ${Dt}${bt===Lt?" (last of these lines)":""}`)
    }

    function st(tt, rt, Bt) {
      if (null !== ct && null === ct.closedMs) return;
      if (pt(), !(0, gt.p)("frame") || bt >= Lt) return;
      const kt = performance.now(),
        Yt = (0, St.d)(),
        xt = [`emote wheel opened (${tt}) at ${(0,Nt.b)(kt)} ms`];
      null === Pt ? xt.push("never drawn before", null === Yt ? "no render loss" : "a render loss before") : xt.push(`last drawn ${Math.round(kt-Pt.atMs)} ms before (${Pt.by})`, Pt.slots === yt(rt) ? "slots same" : "slots changed", null !== Yt && Yt >= Pt.atMs ? "a render loss since" : "no render loss since"), xt.push(Bt ? "face drawn afresh" : "face same", function(tt) {
        return null === Dt ? "page not hidden since the frame topic started" : null === dt ? `page hidden ${Math.round(tt-Dt)} ms before, not shown since` : `page last hidden ${Math.round(tt-Dt)} ms before (for ${Math.round(dt-Dt)} ms)`
      }(kt), `backend ${jt}`), ct = {
        openedMs: kt,
        closedMs: null,
        tailOver: !1,
        text: xt.join(", "),
        timer: null
      }, ht.longestMs = 0, ht.frames = 0, ht.watching = !0
    }

    function Ct(tt) {
      Ft("open", tt);
      const rt = ct;
      null !== rt && null === rt.closedMs && (rt.closedMs = performance.now(), rt.timer = setTimeout((() => {
        rt.tailOver = !0, rt.timer = setTimeout(pt, wt)
      }), Qt))
    }
  },
  13211: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt
    });
    var kt = Bt(1582),
      St = Bt(7030),
      Nt = Bt(12508),
      gt = Bt(1848),
      Lt = Bt(12505),
      Yt = Bt(1859),
      Dt = Bt(12517),
      dt = Bt(1198);
    const xt = 2e3,
      nt = 300,
      Ut = .25,
      Mt = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      it = ["pointermove", "touchmove"];

    function Wt() {
      let tt = performance.now();
      const rt = function(tt) {
          const rt = new Map,
            Bt = (Bt, kt, St) => {
              var Nt;
              if ("standard" === Bt.mapping) return Bt.axes.slice(0, 4);
              if (!(0, gt.b)(Bt, tt)) return [];
              const Yt = `${kt}:${Bt.id}`,
                Dt = null !== (Nt = rt.get(Yt)) && void 0 !== Nt ? Nt : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return rt.set(Yt, Dt), Bt.axes.slice(0, 4).map(((tt, rt) => {
                if (!Dt.counts[rt]) {
                  var Bt;
                  const kt = Math.abs(tt) <= Ut ? null !== (Bt = Dt.sinceMs[rt]) && void 0 !== Bt ? Bt : St : null;
                  Dt.sinceMs[rt] = kt, Dt.counts[rt] = null !== kt && St - kt >= Lt.j
                }
                return Dt.counts[rt] ? tt : 0
              }))
            };
          return () => function(tt) {
            let rt = [];
            try {
              rt = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Bt = performance.now();
            for (const [kt, St] of Array.from(rt).entries()) {
              if (!St) continue;
              const rt = (0, Nt.j)(St),
                gt = (0, Yt.c)(rt) ? (0, Dt.b)(rt) : rt,
                Lt = tt(gt, kt, Bt);
              if (gt.buttons.some((tt => tt.pressed)) || Lt.some((tt => Math.abs(tt) > Ut))) return !0
            }
            return !1
          }(Bt)
        }((0, gt.e)()),
        Bt = new Set,
        Wt = new Set,
        ft = rt => {
          tt = performance.now(), rt instanceof KeyboardEvent ? "keyup" === rt.type ? ("Meta" === rt.key && Bt.clear(), Bt.delete(rt.code)) : rt.metaKey || Bt.add(rt.code) : "pointerdown" === rt.type ? Wt.add(rt.pointerId) : "pointerup" !== rt.type && "pointercancel" !== rt.type || Wt.delete(rt.pointerId)
        },
        Kt = () => {
          Bt.clear(), Wt.clear()
        };
      for (const kt of Mt) window.addEventListener(kt, ft, {
        capture: !0,
        passive: !0
      });
      const Zt = it.map((tt => (0, dt.b)(tt, ft)));
      return window.addEventListener("blur", Kt), {
        pollMsUntilIdle: () => {
          const Nt = performance.now();
          return (Bt.size > 0 || Wt.size > 0 || "visible" !== document.visibilityState || (0, St.f)(document.activeElement) || rt()) && (tt = Nt), Math.max(0, tt + ((0, kt.m)() ? nt : xt) - Nt)
        },
        stop: () => {
          for (const tt of Mt) window.removeEventListener(tt, ft, {
            capture: !0
          });
          for (const tt of Zt) tt();
          window.removeEventListener("blur", Kt)
        }
      }
    }
  },
  13140: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(13146),
      St = Bt(467),
      Nt = Bt(855);

    function gt(tt) {
      var rt, Bt;
      if ((0, St.D)(tt)) return !0;
      const gt = null !== (rt = null === (Bt = Nt.siteUsedData[Nt.siteUsed]) || void 0 === Bt ? void 0 : Bt.adConfig.showRewardedAds) && void 0 !== rt && rt;
      for (const St in tt) {
        const rt = tt[St];
        if (null !== rt && void 0 !== rt && rt.items)
          for (const tt in rt.items)
            if ((0, kt.j)(rt.items[tt], gt)) return !1
      }
      return !0
    }
  },
  13242: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);