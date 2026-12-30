export const id = 30;
export const ids = [30];
export const modules = {
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  42802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      f: () => fw,
      i: () => Jw,
      j: () => yw,
      n: () => Ew
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(5716),
      Ow = xw(486),
      Ww = xw(4993),
      Sw = xw(7048),
      Cw = xw(17),
      Hw = xw(2849),
      bw = xw(30),
      mw = xw(2877),
      Dw = xw(14),
      Yw = xw(2802),
      tw = xw(1963),
      Mw = xw(13624),
      nw = xw(2821),
      Vw = xw(1567),
      Iw = xw(42807),
      Nw = xw(1446);
    const Pw = 7e3;

    function yw() {
      const {
        loadingOverlayVisible: ww,
        menuStack: dw
      } = (0, Dw.o)(["loadingOverlayVisible", "menuStack"]), xw = (0, Sw.f)();
      return ww || dw.length > 0 || xw
    }

    function Ew(ww, dw, xw) {
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw;
      const ow = (0, sw.useRef)({
        card: ww,
        ms: 0
      });
      (0, sw.useEffect)((() => {
        if (dw || null === ww) return;
        ow.current.card !== ww && (ow.current = {
          card: ww,
          ms: 0
        });
        const xw = ow.current,
          sw = performance.now(),
          vw = setTimeout((() => {
            Kw.current()
          }), Pw - xw.ms);
        return () => {
          clearTimeout(vw), xw.ms += performance.now() - sw
        }
      }), [dw, ww])
    }
    const fw = (0, sw.memo)((function() {
      const {
        isTouchScreen: ww
      } = (0, Dw.o)(["isTouchScreen"]), dw = (0, tw.w)();
      (0, vw.d)();
      const xw = (0, Ww.l)("showBasicMovementControls"),
        [Kw, Sw] = (0, sw.useState)("movement"),
        Hw = "movement" === Kw,
        mw = dw && !1 !== xw;
      (0, sw.useEffect)((() => {
        "padActions" !== Kw || mw || Sw("done")
      }), [Kw, mw]);
      const Yw = yw();
      Ew("done" === Kw ? null : Kw, Yw, (() => {
        Sw("movement" === Kw && (0, tw.i)() ? "padActions" : "done")
      }));
      const Mw = bw.k.getItem(Ow.rc) > 2,
        nw = (!ww || dw) && Hw && !1 !== xw,
        Vw = "padActions" === Kw && mw,
        Pw = (0, sw.useRef)(null);
      (0, Iw.g)(!Mw && !Yw && nw, Pw), (0, Iw.g)(!Mw && !Yw && Vw);
      const fw = !Mw && nw;
      return (0, sw.useEffect)((() => {
        fw && !Yw && Cw.m.Mb("controlsTutorialShown", "movement")
      }), [fw, Yw]), Mw ? (0, Nw.jsx)(Uw, {
        showingMovementControls: !1
      }) : (0, Nw.jsxs)(Nw.Fragment, {
        children: [nw ? (0, Nw.jsxs)("div", {
          ref: Pw,
          className: ow()("ControlsTutorialDiv", {
            Covered: Yw
          }),
          children: [(0, Nw.jsx)(Jw, {}), (0, Nw.jsx)(Tw, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Nw.jsx)(Tw, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Vw && (0, Nw.jsx)(pw, {
          covered: Yw
        }), (0, Nw.jsx)(Uw, {
          showingMovementControls: "done" !== Kw
        })]
      })
    }));

    function Jw() {
      const ww = (0, tw.w)();
      return (0, Nw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Nw.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ww && (0, Nw.jsx)(Yw.e, {
          noaAction: "forward"
        }), !ww && (0, Nw.jsxs)(Nw.Fragment, {
          children: [(0, Nw.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Nw.jsx)(Yw.e, {
              noaAction: "forward"
            })
          }), (0, Nw.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Nw.jsx)(Yw.e, {
              noaAction: "left"
            }), (0, Nw.jsx)(Yw.e, {
              noaAction: "backward"
            }), (0, Nw.jsx)(Yw.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function pw(ww) {
      let {
        covered: dw
      } = ww;
      const {
        t: xw
      } = (0, Vw.I)(), sw = (0, Ww.l)("useInventory");
      return (0, Nw.jsxs)("div", {
        className: ow()("ControlsTutorialDiv", {
          Covered: dw
        }),
        children: [(0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== sw && (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Nw.jsx)(Tw, {
          header: xw("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Tw(ww) {
      let {
        header: dw,
        noaAction: xw
      } = ww;
      return (0, Nw.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Nw.jsx)("div", {
          className: "KeyHeader",
          children: dw
        }), (0, Nw.jsx)(Yw.e, {
          noaAction: xw
        })]
      })
    }

    function Uw(ww) {
      let {
        showingMovementControls: dw
      } = ww;
      const {
        isTouchScreen: xw
      } = (0, Dw.o)(["isTouchScreen"]), Kw = (0, tw.w)(), ow = (0, nw.e)("OpenShop"), [vw, Ow] = (0, sw.useState)(!1), Sw = `SeenShopControls|${(0,mw.j)("connectedGame",(ww=>ww.gameNameWithVariation))}`, Yw = () => (!(0, tw.i)() || null !== (0, Mw.d)("OpenShop")) && !bw.k.getItem(Sw) && Hw.c.get("shopInfo") && !dw, Vw = () => (Ow(!0), bw.k.setItem(Sw, !0), (0, tw.i)() || Cw.m.Mb("showShopTouchTutorial"), setTimeout((() => {
        Ow(!1)
      }), 7e3));
      (0, sw.useEffect)((() => {
        let ww;
        const dw = Cw.m.subscribe("showShopTutorial", (() => {
          Yw() && (ww = Vw())
        }));
        return () => {
          clearTimeout(ww), Cw.m.unsubscribe(dw)
        }
      }), [dw]);
      const Iw = (0, sw.useRef)();
      return (0, Ww.j)("currencyAmounts", (ww => {
        if (Yw()) {
          let xw = !1;
          const sw = Hw.c.get("shopInfo");
          for (const Kw in sw) {
            for (const ow in sw[Kw].items) {
              var dw;
              const vw = sw[Kw].items[ow];
              if (void 0 !== vw.currency && ww[vw.currency] && vw.cost <= ww[vw.currency].amount && (null === (dw = vw.hidden) || void 0 === dw || !dw)) {
                xw = !0;
                break
              }
            }
            if (xw) break
          }
          xw && (Iw.current = Vw())
        }
      })), (0, sw.useEffect)((() => () => {
        clearTimeout(Iw.current)
      }), [dw]), !vw || Kw && !ow ? null : (0, Nw.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: xw && !Kw ? null : (0, Nw.jsx)(Tw, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42869: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      g: () => Dw,
      j: () => Vw,
      l: () => Mw,
      m: () => nw,
      q: () => tw,
      r: () => mw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(42862),
      Ow = xw(17),
      Ww = xw(4968),
      Sw = xw(1658),
      Cw = xw(6990),
      Hw = xw(42876),
      bw = xw(1446);

    function mw(ww, dw) {
      const xw = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => (vw.g.set(ww, xw.current, dw), () => {
        vw.g.set(ww, null)
      })), [ww, dw]), xw
    }
    const Dw = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      Yw = (0, sw.forwardRef)((function(ww, dw) {
        let {
          slot: xw,
          canvasZone: Kw = !1,
          lit: vw = !1,
          label: Ww,
          className: Sw,
          children: Hw,
          ...mw
        } = ww;
        return (0, sw.useEffect)((() => (Ow.m.Mb(Cw.b), Cw.k)), []), (0, bw.jsx)("div", {
          ref: dw,
          className: ow()("TouchKeyHit", `TouchSlot${xw}`, Sw, {
            CanvasZone: Kw
          }),
          ...mw,
          children: (0, bw.jsxs)("div", {
            className: ow()("TouchKey", {
              Lit: vw,
              Labelled: void 0 !== Ww
            }),
            children: [Hw, void 0 !== Ww && (0, bw.jsx)("span", {
              className: "TouchKeyLabel",
              children: Ww
            })]
          })
        })
      }));

    function tw(ww, dw) {
      (0, sw.useEffect)((() => () => {
        dw.current && (dw.current = !1, (0, Ww.v)(ww, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Mw(ww) {
      const dw = dw => xw => {
        (0, Sw.f)(xw.currentTarget, dw), ww(dw, xw.nativeEvent)
      };
      return {
        onPointerDown: dw(!0),
        onPointerUp: dw(!1),
        onPointerCancel: dw(!1)
      }
    }

    function nw(ww, dw) {
      const xw = (0, sw.useRef)(!1);
      tw(ww, xw);
      const Kw = (0, sw.useRef)(null),
        ow = (dw, sw) => {
          dw && xw.current && (0, Ww.v)(ww, !1, sw), xw.current = dw, (0, Ww.v)(ww, dw, sw)
        },
        vw = () => {
          xw.current && (Kw.current && (0, Sw.f)(Kw.current, !1), ow(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, sw.useEffect)((() => {
        dw || vw()
      }), [dw]);
      const Ow = (0, Hw.d)(vw, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Kw,
        handlers: {
          ...Ow,
          ...Mw(ow)
        }
      }
    }

    function Vw(ww, dw) {
      return ww.filter((ww => null !== ww)).slice(0, dw.length).map(((ww, xw) => {
        const Kw = dw[xw];
        return (0, bw.jsx)(sw.Fragment, {
          children: ww.render(Kw)
        }, `${ww.id}:${Kw}`)
      }))
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  42807: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      g: () => Ow,
      j: () => Sw
    });
    var sw = xw(66);
    const Kw = new Set,
      ow = new Set;

    function vw() {
      for (const ww of ow) ww()
    }

    function Ow(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, sw.useEffect)((() => ww ? function() {
        const ww = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Kw.add(ww), vw(), () => {
          Kw.delete(ww) && vw()
        }
      }(dw) : void 0), [ww, dw]), (0, sw.useEffect)((() => {
        ww && vw()
      }), [ww, xw])
    }

    function Ww() {
      const ww = [];
      for (const {
          element: xw
        }
        of Kw) {
        var dw;
        if (null === xw) return {
          anywhere: !0,
          boxes: []
        };
        const sw = null === (dw = xw.current) || void 0 === dw ? void 0 : dw.getBoundingClientRect();
        sw && sw.width > 0 && ww.push(sw)
      }
      return {
        anywhere: !1,
        boxes: ww
      }
    }

    function Sw(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }
  },
  42876: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(66);
    const Kw = new Set;

    function ow(ww) {
      const dw = new Set(Array.from(ww.touches, (ww => ww.identifier)));
      for (const xw of Kw) {
        for (const ww of xw.ids) dw.has(ww) || xw.ids.delete(ww);
        if (0 === xw.ids.size) {
          Kw.delete(xw);
          xw.pressesOnPointerDown && "touchstart" === ww.type && Array.from(ww.changedTouches).some((ww => ww.target instanceof Node && xw.element.contains(ww.target))) || xw.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Ow of ["touchstart", "touchmove"]) window.addEventListener(Ow, ow, {
        capture: !0,
        passive: !0
      });

    function vw(ww) {
      let {
        pressesOnPointerDown: dw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = (0, sw.useRef)(ww);
      xw.current = ww;
      const ow = (0, sw.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: dw,
        release: () => {
          xw.current()
        }
      });
      (0, sw.useEffect)((() => {
        const ww = ow.current;
        return () => {
          Kw.delete(ww), ww.ids.clear()
        }
      }), []);
      const vw = ww => {
        const dw = ow.current;
        for (const xw of Array.from(ww.changedTouches)) dw.ids.delete(xw.identifier);
        0 === dw.ids.size && Kw.delete(dw)
      };
      return {
        onTouchStart: ww => {
          const dw = ow.current;
          dw.element = ww.currentTarget;
          for (const xw of Array.from(ww.changedTouches)) xw.target instanceof Node && ww.currentTarget.contains(xw.target) && dw.ids.add(xw.identifier);
          dw.ids.size > 0 && Kw.add(dw)
        },
        onTouchEnd: vw,
        onTouchCancel: vw
      }
    }
  },
  42896: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => Kw,
      l: () => ow
    });
    var sw = xw(66);

    function Kw(ww) {
      return Ow(ww, Ww)
    }

    function ow(ww) {
      return Ow(ww, Sw)
    }

    function vw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function Ow(ww, dw) {
      const [, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if (0 === ww) return;
        const sw = window.setInterval((() => {
          const sw = dw(ww);
          xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
            endsAt: ww,
            value: sw
          }))
        }), 250);
        return () => {
          window.clearInterval(sw)
        }
      }), [ww, dw]), dw(ww)
    }

    function Ww(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Sw(ww) {
      return Math.max(0, Math.ceil(Ww(ww)))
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
  66237: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => gx
    });
    const sw = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Kw = xw(66),
      ow = xw(5027),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(14),
      Sw = xw(1963),
      Cw = xw(30),
      Hw = xw(1567),
      bw = xw(42802),
      mw = xw(2038),
      Dw = xw(17);
    var Yw = xw(66239),
      tw = xw(66245);
    const Mw = 2 * Math.PI * 17;

    function nw(ww, dw, xw) {
      const {
        santaMarketMinX: sw,
        santaMarketMinZ: Kw,
        santaMarketSize: ow
      } = ww;
      return (0, tw.c)(dw, xw, {
        mapMinX: sw,
        mapMaxX: sw + ow,
        mapMinZ: Kw,
        mapMaxZ: Kw + ow
      })
    }

    function Vw(ww) {
      const dw = 100 / 3;
      return [ww % 3 * dw, Math.floor(ww / 3) * dw]
    }

    function Iw(ww, dw, xw) {
      return function(ww, dw, xw, sw, Kw) {
        const ow = xw / 3,
          vw = ww => Math.min(2, Math.max(0, Math.floor(ww / ow)));
        return 3 * vw(Kw - dw) + 2 - vw(sw - ww)
      }(ww.santaMarketMinX, ww.santaMarketMinZ, ww.santaMarketSize, dw, xw)
    }
    const Nw = "secretSantaDistrictEntered",
      Pw = "data-here";
    class yw {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(ww, dw, xw, sw, Kw) {
        const ow = performance.now(),
          vw = 100 / ww.santaMarketSize,
          Ow = 4 + .008 * Math.min(1e3, ow - this.lastAt),
          Ww = Math.hypot(dw - this.lastLeft, xw - this.lastTop) > Ow * vw;
        this.lastLeft = dw, this.lastTop = xw, this.lastAt = ow;
        const Sw = Ww ? -1 : this.here,
          Cw = function(ww, dw, xw, sw, Kw) {
            if (ww >= 0) {
              const dw = 100 / 3,
                [ow, vw] = Vw(ww);
              if (xw >= ow - Kw && xw <= ow + dw + Kw && sw >= vw - Kw && sw <= vw + dw + Kw) return ww
            }
            return dw
          }(Sw, sw, dw, xw, 1.5 * vw);
        if (Cw !== this.here) {
          var Hw, bw, mw;
          this.here = Cw;
          const dw = ww.santaMarketDistricts[Cw];
          Sw >= 0 && ow - (null !== (Hw = this.bannerAt[Cw]) && void 0 !== Hw ? Hw : -1 / 0) >= 8e3 ? (this.bannerAt[Cw] = ow, this.bannerSeq++, this.setBanner({
            key: dw,
            seq: this.bannerSeq,
            at: ow
          })) : (null !== (bw = null === (mw = this.getBanner()) || void 0 === mw ? void 0 : mw.key) && void 0 !== bw ? bw : dw) !== dw && this.setBanner(null)
        }
        var Dw, Yw;
        this.here !== this.drawnHere && (null === (Dw = this.drawnCell) || void 0 === Dw || Dw.removeAttribute(Pw), this.drawnCell = Kw.querySelector(`[data-district="${this.here}"]`), null === (Yw = this.drawnCell) || void 0 === Yw || Yw.setAttribute(Pw, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ww) {
        null === ww && null === this.banner || (this.banner = ww, Dw.m.Mb(Nw, ww))
      }
    }

    function Ew(ww, dw) {
      if (!ww || "none" === ww.santaHintState || null === ww.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === ww.santaHintState) return {
        kind: "lost"
      };
      var xw;
      if (null !== ww.santaHintScarf) return {
        kind: "look",
        scarf: ww.santaHintScarf,
        hat: null !== (xw = ww.santaHintHat) && void 0 !== xw ? xw : null
      };
      const sw = null === dw || void 0 === dw ? void 0 : dw.santaMarketDistricts[ww.santaHintDistrict];
      return sw ? {
        kind: "district",
        district: sw
      } : {
        kind: "hunting"
      }
    }
    const fw = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      Jw = ["blend", "clues", "bells", "tree", "coal"],
      pw = "secretSantaGiftedTipNext";
    const Tw = "secretSantaTipChanged";
    class Uw {
      constructor() {
        this.shown = null, this.count = 0, this.FK = null, this.hideTimer = null
      }
      qb(ww) {
        this.clearTimers(), this.FK = setTimeout((() => {
          var dw;
          this.FK = null;
          const {
            tip: xw,
            next: sw
          } = function(ww, dw) {
            if ("caught" === ww || "coaled" === ww) return {
              tip: ww,
              next: dw
            };
            const xw = dw % Jw.length;
            return {
              tip: Jw[xw],
              next: xw + 1
            }
          }(ww, null !== (dw = Cw.k.getItem(pw)) && void 0 !== dw ? dw : 0);
          "gifted" === ww && Cw.k.setItem(pw, sw), this.showNow({
            tip: xw,
            id: ++this.count
          })
        }), 700)
      }
      show(ww) {
        this.clearTimers(), this.showNow({
          tip: ww,
          id: ++this.count
        })
      }
      showNaughty(ww, dw) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Ew(ww, dw)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ww) {
        this.set(ww), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ww) {
        ww !== this.shown && (this.shown = ww, Dw.m.Mb(Tw, ww))
      }
      clearTimers() {
        this.FK && (clearTimeout(this.FK), this.FK = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class iw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ww, this.minSpanMs = dw, this.element = null, this.animation = null
      }
      bind(ww, dw, xw) {
        this.element = ww, this.run(dw, xw)
      }
      run(ww) {
        var dw;
        let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (dw = this.animation) || void 0 === dw || dw.cancel(), this.animation = null, !this.element || null === ww) return;
        const sw = Math.max(1, xw, this.minSpanMs),
          Kw = sw - xw,
          ow = ww => Math.max(0, Math.min(1, ww / sw));
        this.animation = this.element.animate([this.at(ow(Math.max(0, ww) + Kw)), this.at(ow(Kw))], {
          duration: Math.max(1, ww),
          fill: "forwards"
        })
      }
    }

    function aw() {
      return new iw((ww => ({
        opacity: .5 + .5 * ww
      })), 5e3)
    }
    class Aw {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ww, dw, xw) {
        var sw, Kw;
        this.forgetOldRoundTrips(ww);
        const ow = ww - this.lastPressAt;
        if (this.lastPressAt = ww, ow < this.quietMs() || this.awaitingTimedOut(ww) || "idle" !== this.state || xw || ww < this.cooldownUntil || null === dw) return 0;
        const vw = Math.max(0, dw.awaySpeed) * ((null !== (sw = this.averageRoundTrip) && void 0 !== sw ? sw : 300) / 1e3);
        return dw.distance + vw > 5 ? 0 : (this.state = "predicted", this.predictedAt = ww, 500 + (null !== (Kw = this.averageRoundTrip) && void 0 !== Kw ? Kw : 0))
      }
      qb(ww, dw, xw) {
        const sw = dw > 0 || !xw,
          Kw = "predicted" === this.state;
        return xw && (this.cooldownUntil = ww + 1e3), sw && Kw ? this.learnRoundTrip(ww, ww - this.predictedAt) : sw && this.awaitingTimedOut(ww) && (this.timedOutPressAt = null), dw > 0 ? (this.state = "confirmed", Kw ? null : {
          kind: "start",
          ms: dw
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: xw
        })
      }
      expired(ww) {
        var dw;
        return !("predicted" !== this.state || ww - this.predictedAt < 1200 + (null !== (dw = this.averageRoundTrip) && void 0 !== dw ? dw : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ww, ww - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ww;
        const dw = this.recentRoundTrips.reduce(((ww, dw) => {
          let {
            ms: xw
          } = dw;
          return Math.max(ww, xw)
        }), null !== (ww = this.averageRoundTrip) && void 0 !== ww ? ww : 0);
        return Math.max(300, dw > 0 ? 1.5 * dw + 300 : 1e3)
      }
      awaitingTimedOut(ww) {
        return null !== this.timedOutPressAt && ww - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ww) {
        for (; this.recentRoundTrips.length > 0 && ww - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ww, dw) {
        const xw = Math.min(2e3, Math.max(0, dw));
        this.averageRoundTrip = null === this.averageRoundTrip ? xw : this.averageRoundTrip + .3 * (xw - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ww,
          ms: xw
        })
      }
    }
    const jw = "secretSantaHudChanged",
      hw = "SecretSantaHudShown",
      qw = "SecretSantaMatchOrFinish",
      uw = "SecretSantaNaughtyLock",
      rw = ["Wrapping", "Naughty", "Cancelled"],
      lw = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class kw {
      constructor(ww) {
        this.onWrapStart = ww, this.view = lw, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new iw((ww => ({
          strokeDashoffset: 1 - ww
        }))), this.targetGlow = aw(), this.circleFade = aw(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Aw, this.district = new yw, this.tips = new Uw, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ww => {
          this.map = ww, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ww => {
          this.arrow = ww, this.drawnArrow = ""
        }, this.bindCountdown = ww => {
          this.countdown.bind(ww, this.hintMsLeft())
        }, this.bindTargetGlow = ww => {
          this.targetGlow.bind(ww, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ww => {
          this.circleFade.bind(ww, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ww => {
          var dw;
          this.stopRing(), this.ring = ww, this.ringFill = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SecretSantaRingFill")) && void 0 !== dw ? dw : null;
          const xw = this.view.naughtyEndsAt - performance.now();
          ww && xw > 0 && this.runRing("Naughty", xw)
        }, this.bindFlash = ww => {
          var dw;
          null === (dw = this.flashAnimation) || void 0 === dw || dw.cancel(), this.flashAnimation = null, this.flash = ww
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ww) {
        this.district.reset(), this.tips.clear(), this.Mb({
          ...this.view,
          market: ww,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ww) {
        ww !== this.view.bells && this.Mb({
          ...this.view,
          bells: ww
        })
      }
      receiveHint(ww) {
        const dw = this.view.hint,
          xw = Qw(this.view.nextHintAt, performance.now() + ww.santaHintNextInMs, 1e3),
          sw = xw > this.view.nextHintAt,
          Kw = !dw || dw.santaHintContract !== ww.santaHintContract || dw.santaHintDistrict !== ww.santaHintDistrict || dw.santaHintCircleX !== ww.santaHintCircleX || dw.santaHintCircleZ !== ww.santaHintCircleZ,
          ow = "hunting" === ww.santaHintState && (sw || Kw) ? this.view.pulse + 1 : this.view.pulse;
        ow !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Mb({
          ...this.view,
          hint: ww,
          nextHintAt: xw,
          pulse: ow
        }), this.restartCountdown()
      }
      receiveStatus(ww) {
        var dw, xw;
        const sw = performance.now(),
          Kw = Qw(this.view.endsAt, sw + ww.santaStatusMsLeft),
          ow = ww.santaStatusNaughtyMs > 0 ? Qw(this.view.naughtyEndsAt, sw + ww.santaStatusNaughtyMs) : 0,
          vw = 0 !== ow && 0 === this.view.naughtyEndsAt,
          Ow = null !== (dw = ww.santaStatusTreeLitInMs) && void 0 !== dw ? dw : null,
          Ww = null === Ow ? 0 : Qw(this.view.treeLitAt, sw + Ow),
          Sw = !0 === ww.santaStatusRush,
          Cw = Sw && 0 === this.view.rushBannerAt ? sw : this.view.rushBannerAt;
        this.Mb({
          ...this.view,
          status: ww,
          endsAt: Kw,
          naughtyEndsAt: ow,
          treeLitAt: Ww,
          rush: Sw,
          rushBannerAt: Cw,
          shown: ww.santaStatusMsLeft > 0
        }), this.scheduleEnd(Kw - sw), vw ? (this.runRing("Naughty", ww.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === ow && null !== (xw = this.ring) && void 0 !== xw && xw.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ww, dw) {
        if (!this.view.shown) return;
        const xw = this.wrap.press(ww, dw, this.view.naughtyEndsAt > ww);
        xw > 0 && this.startWrapRing(Math.max(1, xw - (performance.now() - ww)))
      }
      receiveWrap(ww, dw) {
        const xw = this.wrap.qb(performance.now(), ww, dw);
        "start" === (null === xw || void 0 === xw ? void 0 : xw.kind) ? this.startWrapRing(xw.ms): "end" === (null === xw || void 0 === xw ? void 0 : xw.kind) && this.endWrapRing(xw.done)
      }
      snowBlink() {
        var ww, dw, xw;
        null === (ww = this.flashAnimation) || void 0 === ww || ww.cancel();
        this.flashAnimation = null !== (dw = null === (xw = this.flash) || void 0 === xw ? void 0 : xw.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== dw ? dw : null
      }
      frame(ww, dw) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: xw,
          hint: sw
        } = this.view;
        if (!this.view.shown || !xw || !dw || !this.arrow || !this.map) return;
        const [Kw, ow] = nw(xw, dw[0], dw[2]), vw = Math.min(100, Math.max(0, Kw)), Ow = Math.min(100, Math.max(0, ow)), Ww = Math.min(95, Math.max(5, vw)), Sw = Math.min(95, Math.max(5, Ow)), Cw = Math.round(180 * function(ww) {
          return ww - Yw.d
        }(ww) / Math.PI), Hw = `${Ww.toFixed(1)}% ${Sw.toFixed(1)}% ${Cw}`;
        Hw !== this.drawnArrow && (this.drawnArrow = Hw, this.arrow.style.left = `${Ww.toFixed(1)}%`, this.arrow.style.top = `${Sw.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Cw}deg)`), this.district.update(xw, vw, Ow, Iw(xw, dw[0], dw[2]), this.map);
        const bw = "hunting" === (null === sw || void 0 === sw ? void 0 : sw.santaHintState) ? sw : null,
          mw = null !== bw && function(ww, dw) {
            let [xw, , sw] = dw;
            const {
              santaHintCircleX: Kw,
              santaHintCircleZ: ow,
              santaHintCircleR: vw
            } = ww;
            return null !== Kw && null !== ow && vw > 0 && Math.hypot(xw - Kw, sw - ow) <= vw
          }(bw, dw);
        mw !== this.drawnInCircle && (this.drawnInCircle = mw, this.map.toggleAttribute("data-in-circle", mw))
      }
      dispose() {
        var ww;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(qw), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ww = this.flashAnimation) || void 0 === ww || ww.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(hw, uw), this.view = lw
      }
      Mb(ww) {
        this.view = ww, document.body.classList.toggle(hw, ww.shown), document.body.classList.toggle(uw, ww.shown && 0 !== ww.naughtyEndsAt), ww.shown && (this.clearFinishEnd(), document.body.classList.add(qw)), Dw.m.Mb(jw, ww, !0)
      }
      scheduleEnd(ww) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Mb({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(qw)
          }), 13e3)
        }), ww)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ww;
        return "hunting" === (null === (ww = this.view.hint) || void 0 === ww ? void 0 : ww.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ww = this.hintMsLeft();
        this.countdown.run(ww), this.targetGlow.run(ww, this.targetFadeMs()), this.circleFade.run(ww, this.targetFadeMs())
      }
      runRing(ww, dw) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ww);
        const [xw, sw] = "Wrapping" === ww ? [Mw, 0] : [0, Mw], Kw = [{
          strokeDashoffset: xw
        }, {
          strokeDashoffset: sw
        }], ow = this.ringFill.animate(Kw, {
          duration: dw,
          fill: "forwards"
        });
        this.ringAnimation = ow, "Naughty" === ww && (ow.onfinish = () => {
          this.ringAnimation === ow && this.stopRing()
        })
      }
      startWrapRing(ww) {
        this.runRing("Wrapping", ww), this.onWrapStart()
      }
      endWrapRing(ww) {
        const dw = this.ring;
        if (null === dw || void 0 === dw || !dw.classList.contains("Wrapping")) return;
        var xw, sw;
        ww ? null === (xw = this.ringAnimation) || void 0 === xw || xw.finish() : null === (sw = this.ringAnimation) || void 0 === sw || sw.pause();
        dw.classList.toggle("Cancelled", !ww);
        const Kw = dw.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ww ? 1.6 : .8
        }], {
          duration: ww ? 350 : 300,
          easing: ww ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Kw, Kw.onfinish = () => {
          this.ringEndAnimation === Kw && this.stopRing()
        }
      }
      stopRing() {
        var ww, dw, xw;
        null === (ww = this.ringAnimation) || void 0 === ww || ww.cancel(), null === (dw = this.ringEndAnimation) || void 0 === dw || dw.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (xw = this.ring) || void 0 === xw || xw.classList.remove(...rw)
      }
    }

    function Qw(ww, dw) {
      return 0 === ww || dw - ww > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? dw : Math.min(ww, dw)
    }
    var Rw = xw(1446);
    const zw = "secretSantaControlsShown",
      ew = (0, Kw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const {
          isTouchScreen: xw
        } = (0, Ww.o)(["isTouchScreen"]), sw = (0, Sw.w)(), {
          t: ow
        } = (0, Hw.I)(), vw = (0, mw.j)(jw, dw.getView()).shown, Dw = (0, bw.j)(), [Yw] = (0, Kw.useState)((() => {
          var ww;
          return null !== (ww = Cw.k.getItem(zw)) && void 0 !== ww ? ww : 0
        })), [tw, Mw] = (0, Kw.useState)(Yw >= 2), [nw, Vw] = (0, Kw.useState)(!1), Iw = (0, Kw.useRef)(!1), Nw = xw && !sw, Pw = !tw && nw && vw && !Nw;
        return (0, Kw.useEffect)((() => {
          if (!vw || nw || tw) return;
          const ww = setTimeout((() => {
            Vw(!0)
          }), 16500);
          return () => {
            clearTimeout(ww)
          }
        }), [vw, nw, tw]), (0, Kw.useEffect)((() => {
          !Pw || Dw || Iw.current || (Iw.current = !0, Cw.k.setItem(zw, Yw + 1))
        }), [Pw, Dw, Yw]), (0, Kw.useEffect)((() => {
          !tw && nw && vw && Nw && (dw.tips.show("give"), Cw.k.setItem(zw, Yw + 1), Mw(!0))
        }), [tw, nw, vw, Nw, dw, Yw]), (0, bw.n)(Pw ? "secretSanta" : null, Dw, (() => {
          Mw(!0)
        })), Pw ? (0, Rw.jsxs)("div", {
          className: Ow()("ControlsTutorialDiv", {
            Covered: Dw
          }),
          children: [(0, Rw.jsx)(bw.i, {}), (0, Rw.jsx)(bw.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Rw.jsx)(bw.b, {
            header: ow("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), sw && (0, Rw.jsx)(bw.b, {
            header: ow("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Gw = xw(77),
      Fw = xw(1943),
      Zw = xw(42869),
      Xw = xw(6990);

    function Bw() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Lw = (0, Kw.memo)((function(ww) {
      let {
        controller: dw,
        aim: xw
      } = ww;
      const sw = (0, mw.j)(jw, dw.getView()).shown,
        {
          clientEscMenuOptions: ow
        } = (0, Ww.o)(["clientEscMenuOptions"]),
        vw = ow.touchActionButtons ? Zw.g.Context : Zw.g.Primary,
        [Ow, Sw] = (0, Kw.useState)(Bw);
      return (0, mw.h)(Xw.b, (() => {
        Sw(Bw())
      })), sw && null !== Ow && void 0 !== Ow && Ow.isConnected ? (0, Gw.createPortal)((0, Rw.jsx)(gw, {
        aim: xw,
        slot: vw
      }, vw), Ow) : null
    }));

    function gw(ww) {
      let {
        aim: dw,
        slot: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Rw.jsx)(Zw.e, {
        ref: dw.bindKey,
        slot: xw,
        className: "SecretSantaGiveKey",
        label: sw("secretSantaHud:giveKey"),
        ...(0, Zw.l)((ww => {
          ww && dw.press()
        })),
        children: (0, Rw.jsx)(Fw.b, {
          name: "gift"
        })
      })
    }
    var wd = xw(952);

    function dd(ww, dw, xw) {
      const sw = xw[0] - ww[0],
        Kw = xw[2] - ww[2],
        ow = Math.hypot(dw[0], dw[2]);
      let vw = ww[1];
      const Ow = ow > 0 ? (sw * dw[0] + Kw * dw[2]) / ow : 0;
      Ow > 0 && (vw += dw[1] / ow * Ow), vw = Math.max(xw[1], Math.min(xw[1] + 1.8, vw));
      const Ww = [sw, vw - ww[1], Kw],
        Sw = Math.hypot(Ww[0], Ww[1], Ww[2]),
        Cw = Math.hypot(dw[0], dw[1], dw[2]);
      if (0 === Sw || 0 === Cw) return 0;
      const Hw = (Ww[0] * dw[0] + Ww[1] * dw[1] + Ww[2] * dw[2]) / (Sw * Cw);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Hw))) / Math.PI
    }
    const xd = [1, .82, .3],
      sd = wd.f.hD * wd.f.playerEyeToHeightRatio;
    class Kd {
      constructor(ww, dw) {
        this.api = ww, this.give = dw, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ww => {
          this.key = ww, this.shownCheckedAt = -1 / 0, ww || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ww, dw, xw) {
        this.refreshShown();
        const sw = this.shown && dw && !xw ? this.QD(ww, dw) : null;
        this.setPicked(sw), null !== sw && this.drawRing(sw)
      }
      press() {
        const ww = performance.now();
        null === this.picked || ww - this.lastSentAt < 300 || (this.lastSentAt = ww, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ww = performance.now();
        if (ww - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ww;
          const dw = this.key;
          this.setShown(null !== dw && null !== dw.offsetParent && "visible" === getComputedStyle(dw).visibility)
        }
      }
      setShown(ww) {
        ww !== this.shown && (this.shown = ww, document.body.classList.toggle("SecretSantaGiveKeyOn", ww))
      }
      QD(ww, dw) {
        const {
          api: xw,
          drawn: sw,
          eye: Kw
        } = this;
        return Kw[0] = dw[0], Kw[1] = dw[1] + sd, Kw[2] = dw[2], this.candidates.length = 0, xw.forEachEntity((ow => {
            if (xw.isLocalPlayer(ow) || !xw.isEntityInteractable(ow) || !xw.isEntityDrawn(ow) || !xw.readDrawnPosition(ow, sw)) return;
            const vw = Math.hypot(sw[0] - dw[0], sw[1] - dw[1], sw[2] - dw[2]);
            if (vw > 5 || dd(Kw, ww.cameraDirection, sw) > 90) return;
            const Ow = this.feet[this.candidates.length] ??= [0, 0, 0];
            Ow[0] = sw[0], Ow[1] = sw[1], Ow[2] = sw[2], this.candidates.push({
              id: ow,
              feet: Ow,
              distance: vw
            })
          })),
          function(ww, dw, xw, sw) {
            var Kw, ow;
            let vw = null,
              Ow = 1 / 0;
            for (const Ww of xw) {
              const xw = dd(ww, dw, Ww.feet);
              xw > 20 || (xw < Ow || xw === Ow && null !== vw && Ww.distance < vw.distance) && sw(Ww) && (vw = Ww, Ow = xw)
            }
            return null !== (Kw = null === (ow = vw) || void 0 === ow ? void 0 : ow.id) && void 0 !== Kw ? Kw : null
          }(ww.cameraPosition, ww.cameraDirection, this.candidates, (ww => this.canSee(Kw, ww.feet)))
      }
      canSee(ww, dw) {
        const {
          api: xw
        } = this, sw = dw[0] - ww[0], Kw = dw[1] + 1.2 - ww[1], ow = dw[2] - ww[2], vw = Math.ceil(Math.hypot(sw, Kw, ow) / .25);
        for (let Ow = 1; Ow < vw; Ow++) {
          const dw = Ow / vw;
          if (xw.isSolidToPlayerBlockId(xw.getBlockId(Math.floor(ww[0] + sw * dw), Math.floor(ww[1] + Kw * dw), Math.floor(ww[2] + ow * dw)))) return !1
        }
        return !0
      }
      setPicked(ww) {
        var dw, xw;
        ww !== this.picked && (this.picked = ww, null === (dw = this.key) || void 0 === dw || null === (xw = dw.firstElementChild) || void 0 === xw || xw.classList.toggle("Lit", null !== ww), null === ww && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ww) {
        const {
          anchor: dw
        } = this;
        if (!this.api.readDrawnPosition(ww, dw)) return;
        dw[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ww = [],
            dw = [];
          for (let xw = 0; xw < 40; xw++) {
            const sw = xw / 40 * Math.PI * 2,
              [Kw, ow] = [Math.cos(sw), Math.sin(sw)];
            ww.push(.48 * Kw, 0, .48 * ow, .66 * Kw, 0, .66 * ow);
            const [vw, Ow] = [2 * xw, 2 * xw + 1], [Ww, Sw] = [(xw + 1) % 40 * 2, (xw + 1) % 40 * 2 + 1];
            dw.push(vw, Ow, Sw, vw, Sw, Ww, vw, Sw, Ow, vw, Ww, Sw)
          }
          return {
            positions: ww,
            indices: dw
          }
        }(), {
          rgb: xd,
          alpha: .9
        }, dw));
        const xw = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = xw, this.ringScale[2] = xw, this.api.setGameMesh(this.ring, {
          anchor: dw,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var od = xw(42888),
      vd = xw(7265),
      Od = xw(1470),
      Wd = xw(1649),
      Sd = xw(42896);
    const Cd = (0, Kw.memo)((function(ww) {
      let {
        controller: dw,
        naughtyEndsAt: xw
      } = ww;
      return (0, Rw.jsxs)("div", {
        ref: dw.bindRing,
        className: "SecretSantaRing",
        children: [(0, Rw.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Rw.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Rw.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Mw,
              strokeDashoffset: Mw
            }
          })]
        }), xw > 0 && (0, Rw.jsx)(Hd, {
          endsAt: xw
        })]
      })
    }));

    function Hd(ww) {
      let {
        endsAt: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)(), sw = (0, Sd.l)(dw);
      return sw <= 0 ? null : (0, Rw.jsxs)(Wd.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Rw.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Rw.jsx)(Fw.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", xw("secretSantaHud:naughty")]
        }), (0, Rw.jsx)("span", {
          children: xw("secretSantaHud:naughtyWait", {
            seconds: sw
          })
        })]
      })
    }
    const bd = "user-magnifying-glass",
      md = "eyes",
      Dd = "tree-christmas",
      Yd = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function td(ww) {
      return ww && Yd[ww] || "snowflake"
    }
    const cd = "SecretSantaDistrictBanner",
      Md = {
        animationDuration: "2200ms"
      },
      nd = (0, Kw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const {
          t: xw
        } = (0, Hw.I)(), sw = (0, mw.j)(Nw, dw.district.getBanner()), [ow, vw] = (0, Kw.useState)(null), Ww = function(ww) {
          const [dw, xw] = (0, Kw.useState)(-1);
          return (0, Kw.useEffect)((() => {
            if (!ww) return;
            const {
              seq: dw,
              element: sw
            } = ww, Kw = () => {
              const ww = null === sw.nextElementSibling;
              return ww && xw(dw), ww
            };
            if (Kw() || !sw.parentElement) return;
            const ow = new MutationObserver((() => {
              Kw() && ow.disconnect()
            }));
            return ow.observe(sw.parentElement, {
              childList: !0
            }), () => {
              ow.disconnect()
            }
          }), [ww]), dw
        }(ow);
        return sw && sw.seq !== Ww ? (0, Rw.jsxs)(Wd.e, {
          level: 3,
          surface: "hud",
          className: Ow()(cd, `District-${sw.key}`),
          style: Md,
          onAnimationEnd: ww => {
            ww.target === ww.currentTarget && vw({
              seq: sw.seq,
              element: ww.currentTarget
            })
          },
          children: [(0, Rw.jsx)(Wd.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Rw.jsx)(Fw.b, {
              name: td(sw.key)
            })
          }), xw(`secretSantaHud:district_${sw.key}`)]
        }, sw.seq) : null
      }));
    var Vd = xw(2877),
      Id = xw(1631);
    const Nd = "\x01",
      Pd = "\x02";

    function yd(ww) {
      let {
        scarf: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaScarf", `Scarf-${dw}`, xw),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), sw(`secretSantaHud:scarfName_${dw}`)]
      })
    }
    const Ed = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function fd(ww) {
      let {
        hat: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaHat", `Hat-${dw}`, xw),
        children: [(0, Rw.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Ed[dw],
          alt: "",
          draggable: !1
        }), sw(`secretSantaHud:hatName_${dw}`)]
      })
    }

    function Jd(ww) {
      let {
        district: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaDistrictName", void 0 !== dw && `District-${dw}`, xw),
        children: [(0, Rw.jsx)(Fw.b, {
          name: td(dw)
        }), " ", void 0 !== dw ? sw(`secretSantaHud:district_${dw}`) : "?"]
      })
    }

    function pd(ww) {
      let {
        scarf: dw,
        hat: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Rw.jsx)(Rw.Fragment, {
        children: Td(sw("secretSantaHud:lookName", {
          scarf: Nd,
          hat: Pd
        }), (0, Rw.jsx)(yd, {
          scarf: dw
        }), (0, Rw.jsx)(fd, {
          hat: xw
        }))
      })
    }

    function Td(ww) {
      for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
      const ow = [];
      return ww.split(Nd).forEach(((ww, dw) => {
        dw > 0 && ow.push(xw[0]), ww.split(Pd).forEach(((ww, dw) => {
          dw > 0 && ow.push(xw[1]), ow.push(ww)
        }))
      })), ow.map(((ww, dw) => (0, Rw.jsx)(Kw.Fragment, {
        children: ww
      }, dw)))
    }
    const Ud = {
        circle: {
          icon: bd,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: bd,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Dd,
          text: "secretSantaHud:targetLit"
        }
      },
      Ad = (0, Kw.memo)((function(ww) {
        var dw, xw, sw;
        let {
          controller: ow,
          market: vw,
          hint: Ww,
          nextHintAt: Sw,
          pulse: Cw,
          rush: bw
        } = ww;
        const {
          t: mw
        } = (0, Hw.I)(), Dw = (0, Vd.k)("hiddenPlayerNames"), Yw = null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintState) && void 0 !== dw ? dw : "none", tw = null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintTargetName) && void 0 !== xw ? xw : null, Mw = null !== tw && (0, Rw.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Id.g)(tw, Dw)
        }), nw = "hunting" === Yw && null !== Ww, Vw = nw && !0 === Ww.santaHintTreeLit, Iw = function(ww, dw) {
          const [xw, sw] = (0, Kw.useState)(null);
          dw && (null === xw || void 0 === xw ? void 0 : xw.contract) !== ww && sw({
            contract: ww,
            until: performance.now() + 1e4
          });
          const ow = (null === xw || void 0 === xw ? void 0 : xw.contract) === ww ? xw.until : 0,
            vw = (0, Sd.l)(ow);
          0 !== ow && 0 === vw && sw({
            contract: ww,
            until: 0
          });
          return dw && vw > 0
        }(null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintContract) && void 0 !== sw ? sw : 0, nw && Ww.santaHintCircleR > 0 && !Vw && !bw), Nw = nw && !0 === Ww.santaHintCatchUp, Pw = Ew(Ww, vw);
        let yw, fw = `${Yw}-${null!==tw&&void 0!==tw?tw:""}`;
        if ("noGiftee" === Pw.kind) yw = mw("secretSantaHud:finding");
        else if ("lost" === Pw.kind) yw = (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)(Fw.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Td(mw("secretSantaHud:lostLine", {
            name: Nd
          }), Mw)]
        });
        else if ("look" === Pw.kind) {
          var Jw;
          fw += `-scarf-${Pw.scarf}-${null!==(Jw=Pw.hat)&&void 0!==Jw?Jw:""}`, yw = Td(mw("secretSantaHud:lookingFor", {
            name: Nd,
            clue: Pd
          }), Mw, (0, Rw.jsx)(hd, {
            scarf: Pw.scarf,
            hat: Pw.hat
          }))
        } else {
          const ww = "district" === Pw.kind ? Pw.district : void 0;
          fw += `-district-${null!==ww&&void 0!==ww?ww:"?"}`, yw = Td(mw("secretSantaHud:findIn", {
            name: Nd,
            district: Pd
          }), Mw, (0, Rw.jsx)(Jd, {
            district: ww,
            className: "SecretSantaClueChip"
          }))
        }
        const [pw, Tw] = (0, Kw.useState)({
          key: fw,
          pulse: Cw
        });
        pw.key !== fw && Tw({
          key: fw,
          pulse: Cw
        });
        const Uw = pw.key === fw && Cw !== pw.pulse;
        return (0, Rw.jsxs)(Wd.e, {
          level: 3,
          surface: "hud",
          className: Ow()("SecretSantaTarget", `State-${Yw}`),
          children: [yw, "hunting" === Yw && (0, Rw.jsxs)(Rw.Fragment, {
            children: [(0, Rw.jsx)(jd, {
              controller: ow,
              nextHintAt: Sw,
              note: Vw ? "lit" : Iw ? Nw ? "catchUp" : "circle" : null
            }), Uw && (0, Rw.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Cw)]
          })]
        }, fw)
      }));

    function jd(ww) {
      let {
        controller: dw,
        nextHintAt: xw,
        note: sw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = (0, Sd.l)(xw), [Ow, Ww] = (0, Kw.useState)(null), [Sw, Cw] = (0, Kw.useState)(null);
      (0, Kw.useLayoutEffect)((() => {
        if (!Ow) return;
        const ww = () => {
          const ww = Ow.offsetWidth,
            dw = Ow.offsetHeight;
          Cw((xw => xw && xw.width === ww && xw.height === dw ? xw : {
            width: ww,
            height: dw
          }))
        };
        ww();
        const dw = new ResizeObserver(ww);
        return dw.observe(Ow), () => {
          dw.disconnect()
        }
      }), [Ow]);
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [(0, Rw.jsx)("div", {
          ref: Ww,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Sw && Sw.width > 8 && Sw.height > 8 && (0, Rw.jsx)("svg", {
            viewBox: `0 0 ${Sw.width} ${Sw.height}`,
            children: (0, Rw.jsx)("path", {
              ref: dw.bindCountdown,
              d: `M${Sw.width/2} 2H${Sw.width-2}V${Sw.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === sw ? (0, Rw.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Rw.jsx)(Fw.b, {
            name: "arrows-rotate"
          }), " ", ow("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, vw)
          })]
        }) : (0, Rw.jsx)(qd, {
          kind: sw
        }, sw)]
      })
    }

    function hd(ww) {
      let {
        scarf: dw,
        hat: xw
      } = ww;
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [(0, Rw.jsx)(yd, {
          scarf: dw,
          className: "SecretSantaClueChip"
        }), null !== xw && (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Rw.jsx)(fd, {
            hat: xw,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function qd(ww) {
      let {
        kind: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)(), {
        icon: sw,
        text: Kw
      } = Ud[dw];
      return (0, Rw.jsxs)("div", {
        className: Ow()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${dw}`),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Rw.jsx)(Fw.b, {
            name: sw
          })
        }), " ", xw(Kw)]
      })
    }
    const ud = "SecretSantaTip",
      rd = (0, Kw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const {
          t: xw
        } = (0, Hw.I)(), sw = (0, mw.j)(Tw, dw.tips.getShown());
        return sw ? (0, Rw.jsxs)(Wd.e, {
          level: 3,
          surface: "panel",
          className: Ow()(ud, {
            Naughty: "naughty" === sw.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Rw.jsx)(Wd.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Rw.jsx)(Fw.b, {
              name: fw[sw.tip]
            })
          }), (0, Rw.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === sw.tip ? (0, Rw.jsxs)(Rw.Fragment, {
              children: [(0, Rw.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: xw("secretSantaHud:naughty")
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Rw.jsx)(ld, {
                  clue: sw.clue
                })
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipRule",
                children: xw("secretSantaHud:naughtyRule")
              })]
            }) : (0, Rw.jsxs)(Rw.Fragment, {
              children: [(0, Rw.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Rw.jsx)(Fw.b, {
                  name: "lightbulb"
                }), " ", xw("secretSantaHud:tipTitle")]
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipLine",
                children: xw(`secretSantaHud:tip_${sw.tip}`)
              })]
            })
          })]
        }, sw.id) : null
      }));

    function ld(ww) {
      let {
        clue: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)();
      switch (dw.kind) {
        case "look":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Td(xw("secretSantaHud:naughtyLook", {
              clue: Nd
            }), null === dw.hat ? (0, Rw.jsx)(yd, {
              scarf: dw.scarf
            }) : (0, Rw.jsx)(pd, {
              scarf: dw.scarf,
              hat: dw.hat
            }))
          });
        case "district":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Td(xw("secretSantaHud:naughtyDistrict", {
              district: Nd
            }), (0, Rw.jsx)(Jd, {
              district: dw.district
            }))
          });
        case "hunting":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return dw
      }
    }
    var kd = xw(2802);
    const Qd = "SecretSantaNextStep",
      Rd = (0, Kw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const {
          status: xw,
          hint: sw,
          market: Kw,
          bells: ow
        } = (0, mw.j)(jw, dw.getView()), vw = function(ww, dw, xw, sw) {
          if (!0 !== (null === ww || void 0 === ww ? void 0 : ww.santaStatusFirstMatch)) return null;
          if (0 !== sw) return {
            kind: "santaClose"
          };
          if ("lost" === (null === dw || void 0 === dw ? void 0 : dw.santaHintState)) return {
            kind: "lost"
          };
          if (!dw || "hunting" !== dw.santaHintState || null === dw.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== dw.santaHintScarf) return {
            kind: "look",
            scarf: dw.santaHintScarf
          };
          const Kw = null === xw || void 0 === xw ? void 0 : xw.santaMarketDistricts[dw.santaHintDistrict];
          return Kw ? {
            kind: "district",
            district: Kw
          } : {
            kind: "blend"
          }
        }(xw, sw, Kw, ow);
        return vw ? (0, Rw.jsxs)(Wd.e, {
          level: 3,
          surface: "hud",
          className: Ow()(Qd, {
            Danger: "santaClose" === vw.kind
          }),
          children: [(0, Rw.jsx)(Fw.b, {
            name: "santaClose" === vw.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Rw.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Rw.jsx)(zd, {
              step: vw
            })
          })]
        }) : null
      }));

    function zd(ww) {
      let {
        step: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)(), {
        isTouchScreen: sw
      } = (0, Ww.o)(["isTouchScreen"]), Kw = (0, Sw.w)();
      switch (dw.kind) {
        case "santaClose":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Td(xw("secretSantaHud:stepDistrict", {
              district: Nd
            }), (0, Rw.jsxs)("span", {
              className: Ow()("SecretSantaDistrictName", `District-${dw.district}`),
              children: [(0, Rw.jsx)(Fw.b, {
                name: td(dw.district)
              }), " ", xw(`secretSantaHud:district_${dw.district}`)]
            }))
          });
        case "look":
          return sw && !Kw ? (0, Rw.jsx)(Rw.Fragment, {
            children: Td(xw("secretSantaHud:stepLookTouch", {
              clue: Nd,
              give: xw("secretSantaHud:giveKey")
            }), (0, Rw.jsx)(yd, {
              scarf: dw.scarf
            }))
          }) : (0, Rw.jsx)(Rw.Fragment, {
            children: Td(xw("secretSantaHud:stepLookKey", {
              clue: Nd,
              key: Pd
            }), (0, Rw.jsx)(yd, {
              scarf: dw.scarf
            }), (0, Rw.jsx)(kd.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: xw("secretSantaHud:stepBlend")
          });
        default:
          return dw
      }
    }
    const ed = "SecretSantaRushBanner",
      Gd = {
        animationDuration: "4500ms"
      },
      Fd = (0, Kw.memo)((function(ww) {
        let {
          shownAt: dw
        } = ww;
        const {
          t: xw
        } = (0, Hw.I)(), sw = (0, Sd.l)(0 === dw ? 0 : dw + 4500);
        return 0 === dw || 0 === sw ? null : (0, Rw.jsxs)(Wd.e, {
          level: 3,
          className: ed,
          style: Gd,
          children: [(0, Rw.jsx)(Wd.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Rw.jsx)(Fw.b, {
              name: "bells"
            })
          }), (0, Rw.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Rw.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: xw("secretSantaHud:rushTitle")
            }), (0, Rw.jsx)("span", {
              className: "SecretSantaRushLine",
              children: xw("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Zd(ww) {
      let {
        litAt: dw,
        hunters: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = (0, Sd.l)(dw);
      return (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Kw <= 0
        }),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Rw.jsx)(Fw.b, {
            name: Dd
          })
        }), " ", Kw > 0 ? sw("secretSantaHud:treeLightsOn", {
          seconds: Kw
        }) : sw(xw > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Xd(ww) {
      let {
        on: dw
      } = ww;
      return (0, Rw.jsx)("span", {
        className: Ow()("SecretSantaTreeLightString", {
          On: dw
        }),
        "aria-hidden": "true"
      })
    }
    const Bd = (0, Kw.memo)((function(ww) {
      var dw, xw;
      let {
        controller: Kw,
        market: ow,
        hint: vw,
        pulse: Ww,
        treeLightsOn: Sw,
        santaDistricts: Cw
      } = ww;
      const {
        t: bw
      } = (0, Hw.I)(), mw = null !== (dw = null === vw || void 0 === vw ? void 0 : vw.santaHintState) && void 0 !== dw ? dw : "none", Dw = "hunting" === mw && vw ? vw.santaHintDistrict : -1, Yw = null !== (xw = null === ow || void 0 === ow ? void 0 : ow.santaMarketDistricts) && void 0 !== xw ? xw : sw, tw = "hunting" === mw && ow && vw ? function(ww, dw) {
        const {
          santaHintCircleX: xw,
          santaHintCircleZ: sw,
          santaHintCircleR: Kw,
          santaHintContract: ow
        } = dw;
        if (null === xw || null === sw || Kw <= 0) return null;
        const [vw, Ow] = nw(ww, xw, sw), Ww = 200 * Kw / ww.santaMarketSize, Sw = gd(vw), Cw = Math.sqrt(Math.max(0, (Ww / 2) ** 2 - (Sw - vw) ** 2)), Hw = gd(Ow - Cw >= 9 ? Ow - Cw : Ow + Cw);
        return {
          left: vw,
          top: Ow,
          size: Ww,
          contract: ow,
          badgeLeft: Sw,
          badgeTop: Hw
        }
      }(ow, vw) : null;
      return (0, Rw.jsxs)(Wd.e, {
        level: 3,
        ref: Kw.bindMap,
        className: Ow()("SecretSantaMinimap", `State-${mw}`, {
          WithCircle: null !== tw
        }),
        children: [(0, Rw.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8otbwYOHhyc/CC4K4Oqd+5Lxsi9lwd3DyyCtqXmSOGL5mJOHWD78PB6nXe3pp/zbNzl5WRnk8D88VdB0LXwoirk3awBOZ6QLhp89k4lhw0cCgCgFmJonycucfE5npHPqwIYp+UilNycfdn7g9cv6jWsAAJ9GuAIDM5i4VnV0Ldw9vJB3IBQxm8rwyqNqeHy0xiADAAgKCRUssE5VxzxLTUmWrJyxPEleQvmIdVJQSCinDmzw8xHKQyq9WD7G6sNuS0b6ccgd7PF1LY23kiow7vW2uFY+PXrBRQFM3aXCYWsZFo4YgHheBuZgREAgFm8vR8KCboLPTc1TKE576iM2wObicesjp+yxFMAr90o44bLlH8TG2tsAG3/ahN1WVlB0oDB53HQAwI3reci+dAH9/V4E9PPXskWRaNE+wtlTJ+A3aAQnnpubG2L21KDZ/UOM9RyPhgWz0RAYxEljI3fk5MlGYkI8rK2tmOf88mzkjujT11cyXdcXugnWkYDfJnb6zn/zlkzLx43reTh7+hS2bVpnkIbk2aevL7y7vAA3qiOGDRwJu5cC0KdffyYPi4q61lYXBbBt5z4mMCBwLPbs2i5YaF5uDoa+6INHKhns5HacZ9VVVXh/8k0UfvQAR8dPhUatgZ3cTjSNWq1BZFQ0U2E5Lz9j5YmhPWn4aUdNmAWKchStl1ia/Xt3C8afERYO6KeyEQGBTLhVScl9uHT3REDgWLMqKtQwJ2dnfHGwFzC4F5wE4vDv5XI7ZqCNNdLcjmxvGoKjRw6aVC9+GrH4pJ15uTmcAbBkR2D/xODr54/zl/MB/Rs8Iyyc+anVGjg5O8PJ2Vk0jbkwNS2pi1qtearlscsxp44kHX/RtsjLL27t190TRWU0E8gnO0I+poKdXiytFGlLlVdaUoxhA3pj7bcbmbCy0lKs/3I1CktrTaqTWHmpKclo/f0Qgtf9BADISD8O1eFfTL5npxfrQ/4UJDgA/Ao7KBywIDpC9+BKDdC/g0AzYgCsY+6++i4OADBdQ6F1xjBY7DnLucrsO4pS2oywcPxj6ibs2jENYXP2Mdd54XIcTfcWTNPa2gILC0uUltw0SLdrxzTJ8hwUDvhoxTuorKzE6IvVODnICVMagQPWMHo/4vd7OD2mM3P/Usp15M8dhezrRZzyRAegtbWV2YrgDwLJwEHhgJmzIjjPdo28gLDMwYINclG0DYDQ29yy7QAs504xOgC/7n/D4Bnhx8+eyeSEE9IWYgtJXkLlEUZg4pf/waI+zzPhrb8fgsWYSbC3V6C+XoXW3w9BMfEVABC9txgzSdc+bS0mTo8UHADShhe6+wAArCpVbZ0GPau5d/tGRC14T7BzCMQ6f9fIC1h4WfesqLAAuz+aDTtrQ4F7MqZI5r8ixls0LQD4+o1j/hcVFoA+vxt21lY4mL3PIO6uHesMwggIF3Zw8SuQ2XdEaUkxnFUpSK9QYEyPMiZeVv1zGPL8H6L31+COgfrBn3vyOiayytCoNUiIW8Pp0wEDhwBCWxGnM9LR0dUZh/dsgr0lUN+iYJ7tLOuC2cpCTvxbI3ujZ+YN5p4MTFFhAXqXF+Efg6LgaGfPPJfLFVCrVdga8yoweIxgp2RfzEL5vl349X4IZFZyzjOZlRzNTWpE1KZANXgMU842ibhWK99j5mk+EhPiERkVjfkXyrHGRwtnVQoA4L+jP8RWdsTBwA2R+5qSYsx2rYVj1U7UOs/GlsFuAIs9tVcAUHAZEwKDARgREIgPl7yGDq66vQ9fP3/mGel8l4fzEXdiDFrUD4B589FT/9zlt8uo/HubgFNcXYPmsJfQxNp8AkWhiabRmrkFarVGdGEsrq5B8s+TQLHTAqAoCjRNI/GNQ+2Kywcpf8tgN5RXawEAW62nooO76Xs/Hdy9sDMbeKfiIuycgfkXyrFtdEc9d5SDYcNHIvXAz5g4w3BKNRgAinJEvwEj4eTsxAmnaRqpKclQXEgAACiQgLKaethZy3D4aioTb9TgZLgo2jpCtuscrFgUALkCVmrdvBcZFS3J8obOOiT6Vod3an9cPth16KIoRoex5m0oAkAHDy+g8SKgH0wCXz9/BIWEchZeNjgDQCrC7ny1WgMHhQNouhYjAgJxmhWf/uw9UB+tgYoVllTQGyuVfzL3YhSAzC1GG2XOW91eCuDDzdUR7ZMg2kAogIBMc2yUlOh0Blbkj0t3T85KTQYjMiqa4TwOTcvBpH2skQy4IFD8ec6dFAUYE/OfFQU8abApADyJHzxp2Kg+IDEhHh1dXQEAk/b5C8bRDYzwMykKEOv8AYOGoOzeFAw7sQM2Vtwq2lpbwbWDAjdsu8EbgHeXrsirqcGwavG4bn+fI9lGtVqDOTOnoLxaix7yUxwqbw/4FADevpeDwoEJNzoAQp3UqTIGD1zaWDvS+Z1OX8WDEf0AVsesfesVTseQTvGa9RYKCu4Ilpl9MQs4cxJnH80RfqsfqBGhTIGqS1cUFRZgqLYK26Ti1u4GRowXbWNkVDTmnryONT4dcO12Md7ssQ0/2M811jUMakqLMa9xP3PPpwCw2F0+TNKI1anqsPbzT1ghjgA+EY58SseHO3bogKHaKkz9/hfO3Ezm5aQ3xdlQPEMuiGDLYDfI7Dsi+34Art3OwDSX/3Ceu7k64trtYpRX1KJvD+FFukoRAncRCiBITUlu21UwRyXJZkdNQVFhAYqra0TXAJYAboABg4Zg+VIl1DzqAYuC8t24UxCf0thxf7jqyRGM+EhMiMdv3i9h2+iOGDBoCEpLPFHFi7M58RcolR4APOCpGC2YD1FbbhnsJrm+VbK4FqvSkmKMCxiCuPikdmmKjMFcLkit1iD7YhaWDFBj6te/iL7VSW++ypmC+JTGjmv95qtM3kKdIpfbIeRBDvbsyhFth1KpZP6fzjxptN2mbmNbEZGY3/lClSVSJxsWFhZQSUwlUlyQECKjopF9MQvF1TVGOJs2CjI1rjG5w5z2tacvhCA6BbErOyMsHJc+/Ro2rXcxf+TraAofAavtp5nr5rwfMXlVIhO/a9fusLmVhtcnvYuqKf3NooDEhHj06aNbyJ+VHKBWa9Cr2/OwuZWGyE2JGH+hEscGuzDXrcsjMXlVIhM/+2KWZNy9ASuwbXQfycEmMBgAsc04epA3Ko6fg1yuACgKYF95qKNrUVGjglyugNzDA8tntMkOxrggNtU9KzkgMioak76LR2iNChRFQaZo4FwB4Kcl05n49ytr4OnSQTQu4YLILCK0GUdg+mZc5k1oG5ugVqvQRNOwYl2FwI4LACu3HADM4ILwFChAamFc4uOEm3ebQNM0mlU0aNqGudbWa/Dq+r3wVury1wJYOSNQMC5YXFBHV1e0qB9Ib8YRnTCB6GbcyF7AkUuSHWYMVttP/6VckNTCuD6/GkESdS8tKQbgBYqimG0EMRAKCAoJxcr3YwAANRXFzGYcO73gZty/1m9mlNIMMm9KFmoyokaZtBeUlhqL3OsFqKMN1YwOlCMaWNOXr58/unadKRo3ZVlXo9XSUYDwM8reDokfR4Ou1+mB6zQN8PEU5vPBooDEhHjmBdaoe2HPru0GSnlmAIwtGA7Bg9Gw4zxqNfVopmnIWFdNYxOa6x8ycRWnr6ChqYmJ29CkI22Zph5VJSVwPnBFXykNVk69itE7F2Pic+cNyvzi81yOWnFcUCx69w3TTwKdOXFPndICsMW3X/UyUEeGzdknqF1j499/NiFAX8/mev20or9qG5twddqn+H5gR7x16SFetbiHKwe3CsbVNDYxFMCmuFY9M8PehoCpSnmyj5Gakox7+5I4GXg5dYBy1hu4fv0qRxFP4no5dYBl4GROOhK2IOgMRh66h3HVY0XthfhITUnGwtciER71Gid8e8JmbNycKCnLsF8yjVqD0FOpODp+qkntGzBoiEE9jMV9LJ2wGEXk37qFCcE63efRI4dgY2sD7y7CJF5UWADo52mSjqRxcnJGYOYxrB7xreDbL4Wy0lIo3d05YdVVVbC1k3MGTmrR1ag12EfvRc7CvihbfB9JAcGcOrPRSekhaEAmFFesL0QHoKJONwAuCtMG4HHBfvOqq3QCP9+O6FmhrLQUGfYZcGg2/yUwF3ylvL29jrt85ucD7OR2SB4VBLu/sOM1ag1WRtzGV7/2x/iq8YBFKoBnW5eQKdMAsQEwxR7ycfA4JoNPqvzVST1gJ//rXgICS/YNMUt8mp3//wXP+iVITIgXDLcgZ8T4nFB71gBTrJ3bg6eVb3vL4XNp5tYpLzcHyz9YBZi6BqjVGnR0dTXJbhLQVexvnf8majdprNJStqFi7KkxmFNeakoyXK+ek2zrkZhXmXt+3wiVJ6aS5ExBYujo6oqPVrwDzfUF8FZSyJmuxdzZ04zeV+dFMvcLoiOY5wP6eBvtyOb6hzgw2v+JXcXKU6s1SE1JxoA+3vBWUjj32QQsiI5ATVM+cz939jTR+zOrx3Pin1k9XrB95J5oxPp190S/7p6mTUEzwsKxaOBSTIzVnf54HLtJiNhOsjEjLBwHRvtjyklxBYk5aK5/KGqcS97+Nyf0hp29E8Z16YW7sra9mheaPJBdeQ/K5+XQNDSiW7Mn7sruo7xYgzpNg0H8bs2eaB0WIGobmpqSzLGzNdCIke1oxXNcved3p1ZAZq/b/0jlKXAy7BWcAx78e3787wJ3AtPFNVQAEHIkzUB/2h4UldFICR5ndDC/TDyMX9csxV3ZfSiaFLC1lsGruz1OpBegi9IFL3hT+OMGjUuV/8WokV64oa6CrbWVQPw/0OHgdUycHsnkLbUdbcnXiJHtaHtLFewtVcxBhA0hxzkJvZWxyJmuhbcyFo7fj5K8V27l7jMuStENjtQ0lBKsM749nma6UZUYQo6kiT4j3MmGd2cCAHx9lNA2NkHb2AwA8HBpM8XXNjbB04Vrms+P30XpgiVxujrn5ebA3lKF5xTN6OgqzO4arAEjAgJxLC0d5y/n4/zlfKaTSKelpiRDuTUI70y9iCtNJxA7ZBCuNJ3AytlXcflvs5krCf9i2Cic85gJb2UsUwYZTDHWjN1pNF2H42mH0KCtFo1rDGQwhUAocNE3u9udPx/rF+imW3Jy5vzlfBxLEz5jbTAAZDva18+fYwnBpoDh6xZB/uc8oxWxlclR2/AIzvffxv7h7zPhZDClWDd2p9F0HTIyMkXjGgMZTPaxIj4IBTwJEAqAfhB8/fwxaLju4CP/XIOlkHJh/962t4G8paTTACD+tXBom9XcX2MT99esRm3DIzjaPAdtsxpTz3zR1ljedCYE/rTxOJRABlNqyiMUYG9njd79nfFCb652jYSrrFSovykzCGfHJxTARkRUNHNGrKTkPvMT1Aew30zyf0PIcbydPhsAEL15O9YsGMXE0TarobBmW7/JGINdbbMaALB/+Pvw36tvbMpYo8JLSvA42CxdxQkjlDB2nGEDpSC1BhD8uGwW3tyQpjtmSunqpVZr0GW8K4cR+CxsEB6hEGv3XMTVO/dBUY5M36nVGsz8ZCbsZVpO3lKUZ/IhPcLKpaYko+o7Z5R3WwsbKys0NDWBktuBVmtgeycaNpZyaHvEwdHeFrX1WtjqB2b1zn5YG52PhsYm2L44WbIzSHlp6WfQydlQVqQoBwQEjISNrZNgejaKymiGpW2PxGpxKxe29rXY/NstzrPPwgbBdth8k/Lh74Ryjqn20+uDicIZIqTKnjaiN3P5aVqtQd21YFDWznC0fg62txcwXAHB/uHvg67XGoSLQWzhfFBejrHjTsLGdrX+YCD7JwxCAeZuYfj6+aO1px8AoKSkxOC54sLvJuUjxWxYVqq4pnJ8aNQa0POnG6wBfDS0qFGpLYG2pR4NLWqD5+w1QAqEXKWmDc21ctw9UQTNtXKgQqW7SkCKC2KjqLAA9lnpnJ/qShbznKa5hxjvPqzgxBUbEKmBN7oVYSe3A77bKkkBNlZWUPQ6gUptCYrqrkPb3XDE2VyQFAj1iXVaJzc3bM0ciON3RmFr5kDE7emFI7eDERfXWTA+TFwDigoL4KO9i8hNW3C//iZznfruUoBl4sKmhBdcXThxI374Cba3hMsiVBAUEorTGekoLSlGaUmx9GZcdVUVXrlwEu+o/o7fjuegCLpFOP61cFha3YNMJodlsxoymRxUlyTY+ureAEpuB9XNUNjK5JDJdMZSU7O+gPLyd3CgHLFlSgqcI+sl34yQI2lISz9jEE5RDvDwUKKkpIwTNm36LNG8jEnCarUGA/v3RsHxK6AoCrZWlswVAN7bfAQFhW2HEx9WVOCjXRdRUlKCzf+cwEkDAEVHNqDTmGgDZobtroBsRxilgHlDtfht7nosDOzFhLEpwFYmh7ZZjYamJiaMVmtgK+Naqe0f/j7cPbxAUY5YlDLW6GacGAX4+HQDTddxwoyxqMYoIDIqGvs2xELbqLOK0Da1MNfQ0FDEhE/BJ1G6Duvv64uzF64gdFg/UBTFiUumqCVxhwzax3brwHZXIKiQaTsr5ozxLeNx7sHbiEltY/3iXwuHrUwOuvERoB8EGysrzg8sQQy8NUBKDiCkyu808uZnZ+caDACMCGumrAHTFsWKPgvs3w1jFy6Fg4NuG9neXiFpFyQkB4i9cJZEIICeXZoQPBmqR8VMBCdnZ7h7eHE6bcnPu1CtjAdl/RwjiDU0NXF+bEGs2mOjoCQsBEK2/E4TevP5EKMEU9aAfRvEB8BcsCVhsDbj2CD9bjAF8TfjCEinBYWEYuv5cehe/Bne3XAMrk2d8V7cKbjdXY4PVngwVxJuU++Ab/cPQtm8tqOs5kjCxt58PoQoQYoCCNcV+f46xoBM29jMuWoamxAUEorY1WsQMe91nWWeRFxCAZcuZBndjDPQB9B0LT5c8hqCpszC2TOZ8PXzx4ywcHwXuJORhGGCbzg+2NvRUvvzYOkDbJauQvDLA5Gff9ekzmeDohwwdtwkFJXRJukDvpo7FH1nvCdpbMU215cyzPLr05XZumfbhv578y6AJ4wJKmRoupbj+WlGWDgO702ExdmMJ+LKhQym1ACwJe/HQVBIKCMJSznrIOVlX8xC+YNStP5+CJ1e0XnXq6NroTr8C3P4wq1jJ6gO/8I8Z8cfMGgIvpo7FMu26eyMSJkTgieDohwNdByCXBBFOXJYqNSUZHz88cdPTCWZ+OADox2XEjwOzfUP0fD1JxgXOLzd1wOj/SXXALncDqkpyRg8aBC8lRQajq1iVIzTJ72MhmOrGBXksrcXwOvOduZ++qSXoTn6MSf+mdXj8cslHYvMloApypH5T4TfShVgcezk+Vb+GTGhvSD2myimkqyvV4F6FI/aK50kVZLQv5liFCBlG/o4kCqPnIXm15WtXj1x/CheaqjGOVsnvPzyBMG2kXt++0RVkkQjVqeqE/Xfxq94no0TuldUIDJKN2Arz2bC9+EDAMDdRwH4zep5OGm3YmJtMBPfV1UnmScbRGghA/G0DcXkcjvU6et3Cfb4kvUi3qM6oYe+bb5+/rh88wZ8e/VGuT7sNtUJPVhtI2011ayH8ZootRtqDvieE/8HLvJyc/Dthh+Ze1GXZY9jnPtXG93+fwTbBF7wgMaTxP863hCikvAzr4kANGoNDj8a+tTy3o/9JsT8ayCokGkv+B0p5FdUDDVNizHh2H4cdjwCjVqDZf/QHWPKy81Bz4TvzarHpQtZ6JnwPWaEhaMVQJA6CNVVVdiP/YjI4OZvLsxpkykw6YBGdVU15IWn4DJyNscGkqZrsXLuBIzr0stA4BoZ+w0OfBaN8C93c4Qwmq5lwtlllJWW4mzDCJyL2Yci2Veg6VqO4FJURiP/9g2MHz2U4zO0rY5V+PyTD1FYWstJQ1BaUowl2//EuZh9+OrX/oxbZbTDL6qpYLePzVqzvSYKTkFsAUKj1uB62k58k3IBC6IjMP99W3grKXgrY9Gvuycyb5dwwkicft098U3KBU6Yt5JCv+7r8U3KBWxfwTUDUbq7I9DxEj7crFOs2Mu0iIn1Q4u2Fof8+6K5/iE+/tcUtLa2omfC91j29gLO9V+xH+CgXx801z/Ett3LcMi/L2Ji/dBc/xAxsX5w9/DCMJvTGPzFBEw4tt/APP1J26LyQVhrYpoyYOAQDBg4hEsBxNcnH8Rxa1x8294HETjY4XyhZKx3MtK2yjhh9/Yl4Ysjafgw9gsDv3QEM8LCERPrh3Wxucwbw/4+Ad+2hmDY8JGceOQ/ey9Io58y7HiC5tO2ReUr5okwxuGCZoSFi9qGaq5FoPV3LbMfkmfjBJzJxILoXNSpujFhvqo6RrLs9vJeHC9KwsOKCkauKO7kDc21CHje0Uo6tli7XLdjmpF+HI3Z+0AHBAJvz0PQlr2c/AiI71C231D2/8mrEo3aohJkX8zC9El7sWLKWTjYWSP0swPo/HAOSh5qkR9Lo0zbACe9zsNeZomc/m3efCPX/GyggWuXqwLoLXuIqwK7vkmwGJME6KU+Xz9/5OXm6N0VxzFh4EjSMQgKiTWQKez6JuGczesw/BJAG5avHYs3Zu3ErOmB+Gj/BvTr7omr3+k8efIPURDPJZmuV2Btw51VrW0t0ahtgVXMq4hc95OgfJN/+wY6Ln0V/hdHMp0OrEHoqn8C+n2ce9iB/MqbqNAuhKalBUcrH6Ho88F4c91dRK75mZMfGUyT/IaynfZBwFVBQ0MDAlAPROcKdqbOHET4axm6wWlbCPNyc/BSQzWAGKMOoF6buhEW2nLY2A7B2j06u0q+wMh+m4uraxCcYw17GXcA5JaWULe04IFvq6iE79OjN259tg57D8kQuuqfyL18SZACrFq0OAVA3dKCoR0c0eHjy0AHRyS+p9NHk4EgFCDlN5TxmsivDN9VQdtGXASnM6EfHGAd1OpvREg7BkCbpsnXzx8WCgcAERJpdFj3UzSmjVkKnyKdiwR3d3fYfD0P3hbAp5ajBNMeGdsoSgFDS6TNQ26//RYzbbh7eGHvIXcDCkBHoEtcMXwpR9B0Lbro00b26M3Jiz2dmeU3lIC9dUrTtTi2Za3eu3gUlr29juUp/Q5cXFxQWVnJCmu7urgkoLJyHZa9fZfzzMXFBe+GDAYkLORiXo1HYUGbNZqNrROuTf4AmVm3IFcJK2eCj0tRgGhRSE1JRlf94NB0Ld44Mg87w/Yy92HbQiGv/xoJC7qB0ne2u3h2BmuAkN9QAqNbEfv37sb4+cvxtXcyNs75E+dsyCeAXsew4SNRWWmBuPgknD1DA+A/qzR4Nmx4ErJ2jUbaVhkk7MGwef9CvDwwFkdS05B3eDem/fM9tNq6SW5jG6MAKUzKuYaiMhoU5YhNwVt1bzj9HqIOLEHW691xfv5SYAFXOUTTtfD18TL4bgFf/yBFeSa7rSQcDX9bGViHoBCa2c7lQrcI85+RvNQC3AzB2uXHUd9si38s+QFvPe+GVls3+PBInY/2UgAAHPLvi36p5wDWDHC2ZBFWnn4HfSvrce3YRcNESkrE7Q5lsLlJYLbXRGbhlFyExSwKRBZhfV6Q2HVdvnYs1sXm4tf1b+LyxSzJzic+g9S2GlGfQV7Bb4j6KQ0KCcUnq5ahHy/cp0dvlH71A966fEnSfJMPF0MnYhyY5TWRvXDyF2Ed1omEQ3IRFk+j48OHNPXGwU/azlkdzGQpwHsaWjlI+QxK2LMYWwclCg5AWWkpurg74qBfH9B0LXavMjx4cuvPcoMPWDwpCHpNFGLXNNcicOQLrYCbMdMpgJ9XRb+XBAUq+6x0KHNuiE4n5bXWgkKcT89eWLy9HPN6FKImM4lxtDdiqPjpGqW7O2bOnotJOxJQVEZj5idbDeKIfcLxScDoAQ0CviDWBtMpgJ+XGDdTXF2DQskFVdjdGUU5YvHAmxgzbDA2HtsMb6VuLibTmRhsbGxwyL8vbkW9JficbctpDqQkbwJBlSRYA6JRa5B9cAsyb5cIsps6NjTKgAWVeubikoB3QwYLHtQoKiyAY/4V9Cr8Q2JB9UP9EEO+ur/fi6irKMCZP9sGfd07t/FHQYGkHVJebg6Stv4ouhfGVyMKIf/2TTx6VAkLC0sE/30Y058G+nReXqKLMBm9/Ns3Ma5LL/y4vg82zpmJczZOHJaysnIu4uL9cPZMGwsKAA0NUSw2tO2Z14MiVFZG4eqdJYZ+6Vgwl6W8dCELy1Rp+G+lCrsb1fjl3/cQ820PAE1GKQB6LggiFACBswGGz2tR8MdduAt8Yxis7WgHhQPXaR/fayLbb+ieXdvh6+ePc7k5WDj0R5zb9LrAFsJ6QTZUt08UgzpVN04aB8VIABGgKOEGNWgbgHawlF+u+w/iUpIB50ew/iMfr/yzMzy76iy0ycaeFCblXMMtEQog/SIFdw8v0LXCbdKoNWhRVwg+M9lvqOZaBF5q0AoIT8YWYcNGiS/owITgSbgUd7NdQhX5DO6wF95F+s6tGB6wAmkZ2dj082xJCmhoaMAh/76YoZcD+OA72hODT89enPsVMYsxamjfJ/MRH/EdTGOLcNtGHfkciviCDly/fhWdp0VAfXiz+Mcb3LzB/5wbEfdHBATqhLe+XeDg2hU+PXpLUkB1VRV279yGXa2tuHrnvigbKraXI4WBg4fg/GXdlgTbbygbRjfjiPBEKCCY99k/ROcCiGU27Yjq0UHP7zsokpgwdhphoU7HgQWFhMLVSY76BkOFHd9nKDsdqT9feJNaA2zt5DibfQPff/89Jk6PfOJsKHmBJwSvEnwuqJRnb8b59OiFtMKb8Aw4YqB6HDevGS4uCQbqSG8lhQXRuXBxPxwH4AAAAvRJREFUcTEIC1z5KVxcEgxUknz8cmIFRgz1w8FTy5hrXVUpbD5+x0AdSa7eSgoxsX6wl2lx8NQyRh0pRQGRUdHIvXwJnePj0Fz/EOmTAmAv03KudrIm0fSmgvQp/4yYSUr5ESNH48tFMzF+/nKAp3o8tmUtxs9fLmgjmVZ4k0nDTndsy1qs3nZUlAsSU5KTD3nyfYYSbE/YLPpBTzFdANHe8ZX4fGSkG1/I2eB/k5mvlCdyheAACErCLCuCvNwclkteDVr1Tp2CQkKZtHm5OfDp0YujeyXp2HlJQcg2tLqqStTwS8ifqBjY7jPzcnMwM/esgSD2tFylsWUBk5Ty/MRDX/ThfOLwaaR5WuWRk58LJ1shc4wSXx0dxKQhatan0T4xpbwlPxL5PSmo1RqDjxg/K7CNpzRqDSYc01nIvd5zKTIndcbq/W37n+Z+I8dYeWxI+ooQWwMI2Gbi5PjS+HGBeFhRBUu5K+RyO8kB46chAp4pZwCE0hrzZjh1+kyDNOz8KMpR74q+7aM70E8xFgAunjkumJYNUgdiRSJWHjteRvpxJB3RfQayOL8Qe3YcBfinJG2mj0L00jmIXsr98BnpKMKiWso7YXr4QpMOUfDT8PM0N61UusioaNHywOJE3D28OJ1P0trJ7UTT8uMaa59QXcvvlWLjnSLY2LW9QBw5YI6XO3YU/onILs9DDBTlaPbXloTSmOwPTkmhX3ed8dfek3sQ//UO0aipKcnYe3IPpo+eYZavOTblP6n2CWFxeQXCPDrhxOfeeKAP4xzSA5ZgTNgtyKytmIbu2bWdEbLa2yg+9uzaDgeFg6B06SGwmeWiAG79V426OhoODsaNiDMz0jD0pYEm520O2LucQlOvOf2kZQ+Aj14gs5VIcPWOoXetx2mUOfnFxSdh9/GfMXPsLJz8/TfY2NgYxBs2fCQTx5zB5ddDKB6eQrtomm6bgupU3G+b8BNkX8oymDfNqcTj5kdIPCgkVNQy4ml8iI6PJ92u/wMwPGWK0U3uBQAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        }), (0, Rw.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Yw.map(((ww, dw) => (0, Rw.jsxs)("div", {
            className: Ow()("SecretSantaDistrict", `District-${ww}`, {
              Target: dw === Dw
            }),
            "data-district": dw,
            children: [(0, Rw.jsx)(Wd.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Rw.jsx)(Fw.b, {
                name: td(ww)
              })
            }), (0, Rw.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: bw(`secretSantaHud:district_${ww}`)
            }), "greatTree" === ww && (0, Rw.jsx)(Xd, {
              on: Sw
            })]
          }, ww)))
        }), Dw >= 0 && (0, Rw.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Ld(Dw),
          children: [(0, Rw.jsx)("div", {
            ref: Kw.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Rw.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Ww)]
        }), Cw.map((ww => (0, Rw.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Ld(ww),
          "aria-label": bw("secretSantaHud:santaArea"),
          children: (0, Rw.jsx)(Wd.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Rw.jsx)(Fw.b, {
              name: md
            })
          })
        }, ww))), tw && (0, Rw.jsxs)("div", {
          ref: Kw.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Rw.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${tw.left}%`,
              top: `${tw.top}%`,
              width: `${tw.size}%`,
              height: `${tw.size}%`
            }
          }, tw.contract), (0, Rw.jsx)(Wd.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${tw.badgeLeft}%`,
              top: `${tw.badgeTop}%`
            },
            children: (0, Rw.jsx)(Fw.b, {
              name: bd
            })
          }, `badge-${tw.contract}`)]
        }), (0, Rw.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Rw.jsx)("div", {
            ref: Kw.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Rw.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Rw.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Rw.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Rw.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === mw && (0, Rw.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Rw.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Rw.jsx)(Fw.b, {
              name: "snowflake"
            })
          }), (0, Rw.jsx)("span", {
            className: "SmallTextBold",
            children: bw("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Ld(ww) {
      const [dw, xw] = Vw(ww);
      return {
        left: `${dw}%`,
        top: `${xw}%`
      }
    }

    function gd(ww) {
      return Math.min(91, Math.max(9, ww))
    }

    function wx(ww) {
      let {
        bells: dw
      } = ww;
      return (0, Rw.jsx)("div", {
        className: Ow()("SecretSantaFrost", `Bells-${dw}`),
        "aria-hidden": "true",
        children: (0, Rw.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function dx(ww) {
      let {
        bells: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)();
      return (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${dw}`),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Rw.jsx)(Fw.b, {
            name: "bell"
          })
        }), " ", xw(2 === dw ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const xx = [],
      sx = [cd, ed, ud, Qd];

    function Kx(ww) {
      var dw, xw;
      let {
        controller: sw
      } = ww;
      const Kw = (0, mw.j)(jw, sw.getView());
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [Kw.shown && (0, Rw.jsx)(wx, {
          bells: Kw.bells
        }), (0, Rw.jsx)("div", {
          ref: sw.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Rw.jsx)(Cd, {
          controller: sw,
          naughtyEndsAt: Kw.naughtyEndsAt
        }), Kw.shown && (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)(Cx, {
            controller: sw,
            status: Kw.status,
            endsAt: Kw.endsAt,
            bells: Kw.bells,
            treeLitAt: Kw.treeLitAt,
            rush: Kw.rush,
            rushBannerAt: Kw.rushBannerAt
          }), (0, Rw.jsx)(ox, {
            controller: sw,
            market: Kw.market,
            hint: Kw.hint,
            pulse: Kw.pulse,
            treeLightsOn: 0 !== Kw.treeLitAt,
            rush: Kw.rush,
            santaDistricts: null !== (dw = null === (xw = Kw.status) || void 0 === xw ? void 0 : xw.santaStatusSantaDistricts) && void 0 !== dw ? dw : xx
          }), (0, Rw.jsx)(od.h, {
            children: (0, Rw.jsx)(Ad, {
              controller: sw,
              market: Kw.market,
              hint: Kw.hint,
              nextHintAt: Kw.nextHintAt,
              pulse: Kw.pulse,
              rush: Kw.rush
            })
          })]
        })]
      })
    }

    function ox(ww) {
      let {
        controller: dw,
        market: xw,
        hint: sw,
        pulse: ow,
        treeLightsOn: vw,
        rush: Ww,
        santaDistricts: Sw
      } = ww;
      const {
        t: Cw
      } = (0, Hw.I)(), [bw, mw] = (0, Kw.useState)(null);
      (0, Xw.n)(bw, vx);
      const Dw = Ww ? Sw : xx;
      return (0, Rw.jsx)("div", {
        ref: mw,
        className: Ow()("SecretSantaMapPanel", {
          WithLegendRoom: Ww
        }),
        children: (0, Rw.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Rw.jsx)(Bd, {
            controller: dw,
            market: xw,
            hint: sw,
            pulse: ow,
            treeLightsOn: vw,
            santaDistricts: Dw
          }), Ww && (0, Rw.jsxs)(Wd.e, {
            level: 3,
            surface: "hud",
            className: Ow()("SecretSantaMapLegend", {
              Empty: 0 === Dw.length
            }),
            children: [(0, Rw.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Rw.jsx)(Fw.b, {
                name: md
              })
            }), (0, Rw.jsx)("span", {
              children: Cw("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function vx(ww) {
      const dw = () => {
        const dw = ww.getBoundingClientRect();
        let xw = 0;
        for (const ww of Sx()) ww.left < dw.right && ww.right > dw.left && (xw = Math.max(xw, ww.bottom));
        const sw = (0, Xw.j)(dw.left, dw.right, xw);
        Ox(ww, "--ss-map-top", xw + 6), Ox(ww, "--ss-map-bottom", null === sw ? null : (0, Xw.h)(ww) - sw + 6)
      };
      dw();
      const xw = Wx(dw);
      return {
        layout: dw,
        clear: () => {
          xw(), ww.style.removeProperty("--ss-map-top"), ww.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Ox(ww, dw, xw) {
      const sw = null === xw ? "" : `${Math.ceil(xw)}px`;
      ww.style.getPropertyValue(dw) !== sw && ww.style.setProperty(dw, sw)
    }

    function Wx(ww) {
      const dw = document.querySelector(`.${vd.F}`),
        xw = new ResizeObserver(ww);
      for (const ow of [document.querySelector(vd.B), dw]) ow && xw.observe(ow);
      const sw = new MutationObserver(ww),
        Kw = null === dw || void 0 === dw ? void 0 : dw.querySelector(".TopRightElementsRight");
      return Kw && sw.observe(Kw, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        xw.disconnect(), sw.disconnect()
      }
    }

    function Sx() {
      const ww = `.${vd.F}`,
        dw = document.querySelectorAll(`${vd.B}, ${ww} .TopRightIcon, ${ww} .CondensedSocialBarInner`);
      return Array.from(dw, (ww => ww.getBoundingClientRect())).filter((ww => ww.width > 0 && ww.height > 0))
    }
    const Cx = (0, Kw.memo)((function(ww) {
      let {
        controller: dw,
        status: xw,
        endsAt: sw,
        bells: ow,
        treeLitAt: vw,
        rush: Ow,
        rushBannerAt: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Hw.I)(), [Cw, bw] = (0, Kw.useState)(null);
      return function(ww) {
        (0, Kw.useLayoutEffect)((() => {
          if (!ww) return;
          const dw = document.documentElement;
          let xw = 0,
            sw = window.innerWidth;
          const Kw = () => {
              ww.style.removeProperty("top");
              const sw = Sx(),
                Kw = Array.from(ww.children).filter((ww => ww instanceof HTMLElement && !sx.some((dw => ww.classList.contains(dw))))),
                ow = ww.getBoundingClientRect(),
                vw = ww => {
                  const dw = ow.left + ww.offsetLeft,
                    xw = ow.top + ww.offsetTop;
                  return {
                    left: dw,
                    right: dw + ww.offsetWidth,
                    top: xw,
                    bottom: xw + ww.offsetHeight
                  }
                },
                Ow = Kw.map(vw);
              let Ww = 0;
              for (let ww = 0; ww < sw.length; ww++) {
                let ww = Ww;
                for (const dw of Ow)
                  for (const xw of sw) {
                    dw.left < xw.right + vd.x && dw.right > xw.left - vd.x && dw.top + Ww < xw.bottom + 4 && dw.bottom + Ww > xw.top && (ww = Math.max(ww, Math.ceil(xw.bottom + 4 - dw.top)))
                  }
                if (ww === Ww) break;
                Ww = ww
              }
              Ww > 0 && (ww.style.top = `${ww.getBoundingClientRect().top+Ww}px`);
              const Sw = ww.querySelector(`:scope > .${Qd}`),
                Cw = Math.max(0, ...[...Ow, ...Sw ? [vw(Sw)] : []].map((ww => ww.bottom - ow.top)));
              (0, Od.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (xw = Math.max(xw, Math.ceil(ww.getBoundingClientRect().top + Cw)), dw.style.setProperty("--ss-top-bar-bottom", `${xw}px`))
            },
            ow = () => {
              window.innerWidth !== sw && (sw = window.innerWidth, xw = 0), Kw()
            };
          Kw();
          const vw = new ResizeObserver(Kw);
          vw.observe(ww);
          const Ow = Wx(Kw),
            Ww = new MutationObserver((ww => {
              ww.some((ww => {
                const dw = ww.target instanceof Element ? ww.target : ww.target.parentElement;
                return !(null !== dw && void 0 !== dw && dw.closest(".SecretSantaClock"))
              })) && Kw()
            }));
          Ww.observe(ww, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Sw = new MutationObserver((ww => {
              ww.some((ww => ww.target instanceof Element && ww.target.classList.contains("Chat"))) && Kw()
            })),
            Cw = document.querySelector(".TopLeftElements");
          return Cw && Sw.observe(Cw, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", ow), () => {
            vw.disconnect(), Ow(), Ww.disconnect(), Sw.disconnect(), window.removeEventListener("resize", ow), dw.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ww])
      }(Cw), (0, Rw.jsxs)("div", {
        ref: bw,
        className: "SecretSantaTop",
        children: [(0, Rw.jsxs)(Wd.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Rw.jsx)(Hx, {
            endsAt: sw,
            rush: Ow
          }), xw && (0, Rw.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Rw.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Rw.jsx)(Fw.b, {
                name: "star"
              }), " ", xw.santaStatusPoints]
            }, xw.santaStatusPoints), (0, Rw.jsx)("span", {
              className: "SecretSantaRank",
              children: Sw("secretSantaHud:rank", {
                rank: xw.santaStatusRank,
                players: xw.santaStatusPlayers
              })
            })]
          })]
        }), xw && (0, Rw.jsx)(bx, {
          status: xw,
          bells: ow,
          treeLitAt: vw
        }), (0, Rw.jsx)(Rd, {
          controller: dw
        }), (0, Rw.jsx)(nd, {
          controller: dw
        }), (0, Rw.jsx)(Fd, {
          shownAt: Ww
        }), (0, Rw.jsx)(rd, {
          controller: dw
        })]
      })
    }));

    function Hx(ww) {
      let {
        endsAt: dw,
        rush: xw
      } = ww;
      const sw = (0, Sd.l)(dw);
      return 0 === dw ? (0, Rw.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Rw.jsxs)("span", {
        className: Ow()("SecretSantaClock", {
          Rush: xw,
          Urgent: sw <= 30
        }),
        children: [(0, Rw.jsx)(Fw.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Rw.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Sd.d)(sw)
        }, xw ? sw : void 0)]
      })
    }
    const bx = (0, Kw.memo)((function(ww) {
      let {
        status: dw,
        bells: xw,
        treeLitAt: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)(), ow = Math.min(2, Math.max(0, dw.santaStatusHunters)), vw = dw.santaStatusScarf, Ow = (0, Rw.jsx)(pd, {
        scarf: vw,
        hat: dw.santaStatusHat
      });
      let Ww = (0, Rw.jsx)("span", {
        children: Td(Kw("secretSantaHud:youWearLook", {
          look: Nd
        }), Ow)
      });
      if (dw.santaStatusKnown) {
        const ww = dw.santaStatusHatKnown ? Td(Kw("secretSantaHud:spottedLook", {
          look: Nd
        }), Ow) : Td(Kw("secretSantaHud:spottedScarf", {
          scarf: Nd
        }), (0, Rw.jsx)(yd, {
          scarf: vw
        }));
        Ww = (0, Rw.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Rw.jsx)(Fw.b, {
            name: "eye"
          }), " ", ww]
        })
      }
      let Sw = null;
      return 0 !== sw ? Sw = (0, Rw.jsx)(Zd, {
        litAt: sw,
        hunters: ow
      }) : 0 !== xw ? Sw = (0, Rw.jsx)(dx, {
        bells: xw
      }) : ow > 0 && (Sw = (0, Rw.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Rw.jsx)(Fw.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Kw(1 === ow ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Rw.jsxs)(Wd.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Sw, Ww]
      }, ow)
    }));
    var mx = xw(4770);
    const Dx = [226, 36, 52],
      Yx = [246, 250, 255],
      tx = [168, 214, 255],
      cx = [24, 24, 28],
      Mx = [44, 44, 50],
      nx = [112, 112, 122],
      Vx = [255, 112, 36];

    function Ix(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ww[0], ww[1], ww[2], xw],
        maxColor: [dw[0], dw[1], dw[2], xw]
      }, {
        timeFraction: 1,
        minColor: [ww[0], ww[1], ww[2], 0],
        maxColor: [dw[0], dw[1], dw[2], 0]
      }]
    }

    function Nx(ww, dw, xw) {
      let [sw, Kw, ow] = ww;
      return {
        pos1: [sw - dw, Kw, ow - dw],
        pos2: [sw + dw, Kw + xw, ow + dw]
      }
    }

    function Px(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xw = .45 * dw;
      return [{
        texture: "square_particle",
        ...Nx(ww, xw, 1.4 * dw),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * dw,
        maxSize: .34 * dw,
        manualEmitCount: Math.round(26 * dw),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: Ix(Mx, nx, .95),
        hideDist: 48,
        blendMode: mx.b.Standard
      }, {
        texture: "square_particle",
        ...Nx(ww, .6 * xw, 1.2 * dw),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * dw),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [cx[0], cx[1], cx[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [cx[0], cx[1], cx[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: mx.b.Standard
      }, {
        texture: "glint",
        ...Nx(ww, .7 * xw, 1.2 * dw),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * dw),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ix(Vx, Dx),
        hideDist: 48,
        blendMode: mx.b.Add
      }]
    }

    function yx(ww, dw) {
      return {
        texture: "glint",
        ...Nx(ww, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: dw,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ix(Yx, tx),
        hideDist: 16,
        blendMode: mx.b.Add
      }
    }
    var Ex = xw(106);
    const fx = "harp_pling",
      Jx = "cloth1",
      px = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Tx = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Ux = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      ix = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ax = "keysJingle",
      Ax = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      jx = [.6, 1.35],
      hx = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function qx(ww, dw) {
      return 1 === dw ? ww : {
        ...ww,
        manualEmitCount: Math.max(1, Math.round(ww.manualEmitCount * dw))
      }
    }
    class ux {
      constructor(ww, dw) {
        this.api = ww, this.localPlayerId = dw, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Ex.isMobile)() ? .6 : 1, ww.preloadSounds([fx, ax, Jx])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ww) {
        const dw = this.hint;
        this.hint = ww, "none" !== ww.santaHintState && (dw && dw.santaHintContract === ww.santaHintContract ? null === dw.santaHintScarf && null !== ww.santaHintScarf ? this.play(Tx) : null === dw.santaHintHat && null !== ww.santaHintHat && this.play(Ux) : this.play(px))
      }
      receiveStatus(ww) {
        (ww.santaStatusKnown && !this.spotted || ww.santaStatusHatKnown && !this.hatSpotted) && this.play(ix), this.spotted = ww.santaStatusKnown, this.hatSpotted = ww.santaStatusHatKnown;
        const dw = !0 === ww.santaStatusRush;
        if (dw !== this.rush) {
          if (this.rush = dw, dw) {
            const [ww, dw] = jx;
            this.api.playSound(this.localPlayerId, ax, ww, dw), this.play(hx)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Jx, .5, 1.2)
      }
      setBells(ww) {
        this.bells = ww;
        const dw = Ax[ww],
          [xw, sw] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ww, Kw) => {
          var ow;
          const [vw, Ow] = null !== (ow = dw[Kw]) && void 0 !== ow ? ow : [0, 1], Ww = Math.min(1, vw * xw), Sw = Ow * sw;
          var Cw;
          (0 === Ww && ww.target > 0 && ww.sound && this.stopLater(ww), ww.target = Ww, Ww > 0 && Sw !== ww.rate) && (ww.rate = Sw, null === (Cw = ww.sound) || void 0 === Cw || Cw.rate(Sw))
        }))
      }
      receiveFx(ww) {
        let {
          santaFxKind: dw,
          santaFxAt: xw
        } = ww;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === dw) xw && this.burst(Px(xw));
          else if ("toTunnel" === dw) this.later(300, (() => {
          const [ww, dw, xw] = this.ahead();
          this.burst([yx([ww, dw - 1, xw], 36)])
        }));
        else {
          const [ww, dw, xw] = this.ahead();
          this.burst(Px([ww, dw - .6, xw], .8))
        }
      }
      frame(ww) {
        const {
          cameraPosition: dw,
          cameraDirection: xw
        } = ww;
        this.camera[0] = dw[0], this.camera[1] = dw[1], this.camera[2] = dw[2], this.look[0] = xw[0], this.look[1] = xw[1], this.look[2] = xw[2];
        const sw = performance.now(),
          Kw = Math.min(.1, (sw - (this.lastFrameAt || sw)) / 1e3);
        this.lastFrameAt = sw;
        for (const vw of this.layers) {
          if (0 === vw.volume && 0 === vw.target && !vw.sound) continue;
          vw.target > 0 && !vw.sound && (vw.sound = this.api.playSound(this.localPlayerId, ax, 0, vw.rate, void 0, !0));
          const ww = (vw.target > vw.volume ? 3 : 1.2) * Kw;
          var ow;
          if (vw.volume = vw.target > vw.volume ? Math.min(vw.target, vw.volume + ww) : Math.max(vw.target, vw.volume - ww), vw.volume <= 0 && 0 === vw.target) this.silence(vw);
          else null === (ow = vw.sound) || void 0 === ow || ow.setRelativeVolume(vw.volume)
        }
      }
      dispose() {
        for (const ww of this.timers) window.clearTimeout(ww);
        this.timers.clear();
        for (const ww of this.layers) ww.target = 0, this.silence(ww)
      }
      silence(ww) {
        var dw;
        null === (dw = ww.sound) || void 0 === dw || dw.stop(), ww.sound = null, ww.volume = 0
      }
      stopLater(ww) {
        const dw = ww.sound,
          xw = window.setTimeout((() => {
            this.timers.delete(xw), ww.sound === dw && 0 === ww.target && this.silence(ww)
          }), ww.volume / 1.2 * 1e3 + 150);
        this.timers.add(xw)
      }
      ahead() {
        const [ww, dw, xw] = this.camera, [sw, Kw, ow] = this.look;
        return [ww + 1.8 * sw, dw + 1.8 * Kw - .35, xw + 1.8 * ow]
      }
      later(ww, dw) {
        const xw = window.setTimeout((() => {
          this.timers.delete(xw), dw()
        }), ww);
        this.timers.add(xw)
      }
      play(ww) {
        for (const [dw, xw, sw] of ww) 0 === dw ? this.api.playSound(this.localPlayerId, fx, xw, sw) : this.later(dw, (() => {
          this.api.playSound(this.localPlayerId, fx, xw, sw)
        }))
      }
      burst(ww) {
        for (const dw of ww) this.api.playParticleEffect(qx(dw, this.particleShare))
      }
    }
    class rx {
      constructor(ww) {
        this.api = ww, this.wait = null
      }
      qb(ww) {
        const dw = performance.now();
        this.wait = {
          min: ww.santaFlyoverMin,
          max: ww.santaFlyoverMax,
          start: ww.santaFlyoverStart,
          until: dw + ww.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: dw
        }
      }
      frame(ww) {
        const dw = this.wait;
        if (!dw) return;
        const xw = performance.now(),
          sw = xw - dw.lastFrameAt;
        dw.lastFrameAt = xw, xw > dw.until ? this.wait = null : null !== dw.loadedAt ? (dw.settledFrames = sw <= 60 ? dw.settledFrames + 1 : 0, dw.settledFrames >= 6 && xw - dw.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ww && this.isLoaded(dw, ww) && (dw.loadedAt = xw)
      }
      isLoaded(ww, dw) {
        let {
          min: xw,
          max: sw,
          start: Kw
        } = ww;
        if (dw[0] < xw[0] || dw[0] > sw[0] || dw[2] < xw[2] || dw[2] > sw[2]) return !1;
        const ow = wd.f.Ub,
          vw = ww => ww.map((ww => Math.floor(ww / ow))),
          Ow = [vw(dw), vw(Kw)],
          [Ww, Sw] = [vw(xw), vw(sw)];
        for (let Cw = Ww[0]; Cw <= Sw[0]; Cw++)
          for (let ww = Ww[1]; ww <= Sw[1]; ww++)
            for (let dw = Ww[2]; dw <= Sw[2]; dw++) {
              if (Ow.some((xw => {
                  let [sw, Kw, ow] = xw;
                  return (Cw - sw) ** 2 + (ww - Kw) ** 2 + (dw - ow) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Cw * ow, ww * ow, dw * ow)) return !1
            }
        return !0
      }
    }
    var lx = xw(1693);
    class kx {
      constructor(ww) {
        this.api = ww, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.report()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.report()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.report()
      }
      resend() {
        this.sent = null, this.report()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      report() {
        var ww, dw, xw;
        const sw = (0, lx.Bb)().gameRender(),
          Kw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.backing) && void 0 !== ww ? ww : null === sw || void 0 === sw ? void 0 : sw.canvas,
          ow = null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.width) && void 0 !== dw ? dw : 0,
          vw = null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.height) && void 0 !== xw ? xw : 0;
        if (ow <= 0 || vw <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ow = window.innerWidth / window.innerHeight,
          Ww = function(ww, dw) {
            const xw = Math.max(ww, dw);
            return xw < 1400 ? Math.pow(1400 / xw, .45) : 1
          }(ow, vw),
          Sw = this.sent;
        if (Sw && Math.abs(Ow / Sw.aspect - 1) < .02 && Math.abs(Ww / Sw.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Ow,
          tagScale: Ww
        };
        const Cw = {
          santaViewAspect: Ow,
          santaTagScale: Ww
        };
        this.api.sendMessageToServer("secretSantaView", Cw)
      }
    }
    var Qx = xw(66117),
      Rx = xw(66123),
      zx = xw(4786);
    const ex = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      Gx = (0, Kw.memo)((function() {
        const {
          t: ww
        } = (0, Hw.I)();
        return (0, Rw.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [ex.map((dw => {
            let {
              icon: xw,
              title: sw,
              line: Kw,
              points: ow
            } = dw;
            return (0, Rw.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Rw.jsx)(Wd.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Rw.jsx)(Fw.b, {
                  name: xw
                })
              }), (0, Rw.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Rw.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ww(sw)
                }), (0, Rw.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ww(Kw, {
                    points: ow
                  })
                })]
              })]
            }, sw)
          })), (0, Rw.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Rw.jsx)(Fw.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, Rw.jsx)("span", {
              children: ww("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Fx = "secretSantaIntroShown";
    class Zx {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ww => {
          this.element = ww, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ww) {
        this.armedUntil = performance.now() + ww + 3e3
      }
      close() {
        const ww = performance.now();
        this.closable(ww) && this.fadeOut(ww, 1)
      }
      frame(ww) {
        const dw = performance.now(),
          xw = this.snowAlpha(dw);
        if ("off" === this.stage) {
          if (!(xw >= 1 && (!ww || dw < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", dw)
        }
        const sw = Math.min(1, (dw - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (xw >= 1) return void this.draw(sw);
          if (!(dw < this.armedUntil)) return xw > 0 ? void this.draw(sw * xw) : (this.setStage("off", dw), void this.draw(0));
          this.armedUntil = 0, this.startIntro(dw, sw)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(dw)), this.snowCleared ||= xw <= 0, !(dw >= this.introUntil || this.snowCleared && xw > 0)) return void this.draw(sw);
          this.fadeOut(dw, this.drawn)
        }
        const Kw = this.outFrom * (1 - (dw - this.stageAt) / 200);
        Kw <= 0 && this.setStage("off", dw), this.draw(Math.max(0, Kw))
      }
      closable(ww) {
        return "intro" === this.stage && ww - this.stageAt >= 1e3
      }
      setStage(ww, dw) {
        this.stage = ww, this.stageAt = dw, this.drawClosable(!1)
      }
      startIntro(ww, dw) {
        const xw = this.introCount();
        Cw.k.setItem(Fx, xw + 1), this.introUntil = ww + (xw < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ww), this.stageAt = ww - 300 * dw
      }
      fadeOut(ww, dw) {
        this.outFrom = Math.max(0, dw), this.setStage("out", ww)
      }
      introCount() {
        var ww;
        return null !== (ww = Cw.k.getItem(Fx)) && void 0 !== ww ? ww : 0
      }
      snowAlpha(ww) {
        var dw, xw, sw, Kw;
        (null === (dw = this.fade) || void 0 === dw || !dw.isConnected) && ww - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ww, this.fade = document.querySelector(`[${zx.d}]`));
        const ow = null === (xw = this.fade) || void 0 === xw ? void 0 : xw.style;
        if (!ow || "none" === ow.display) return 0;
        const vw = null !== (sw = null === (Kw = ow.backgroundColor.match(/\d+/g)) || void 0 === Kw ? void 0 : Kw.slice(0, 3).map(Number)) && void 0 !== sw ? sw : [];
        return 3 === vw.length && vw.every((ww => ww >= 200)) && Number(ow.opacity) || 0
      }
      draw(ww) {
        const dw = Math.round(100 * ww) / 100;
        this.element && dw !== this.drawn && (this.drawn = dw, this.element.style.opacity = String(dw), this.element.style.display = dw > 0 ? "flex" : "none")
      }
      drawClosable(ww) {
        this.element && ww !== this.drawnClosable && (this.drawnClosable = ww, this.element.classList.toggle("Closable", ww))
      }
    }
    const Xx = (0, Kw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const {
          t: xw
        } = (0, Hw.I)(), {
          isTouchScreen: sw
        } = (0, Ww.o)(["isTouchScreen"]), ow = (0, Sw.w)();
        return (0, Kw.useEffect)((() => {
          const ww = () => {
            dw.close()
          };
          return window.addEventListener("pointerdown", ww, !0), () => {
            window.removeEventListener("pointerdown", ww, !0)
          }
        }), [dw]), (0, Rw.jsx)("div", {
          ref: dw.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Rw.jsxs)(Wd.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Rw.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Rw.jsx)(Fw.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), xw("secretSantaHud:titleName")]
            }), (0, Rw.jsx)(Gx, {}), !ow && (0, Rw.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Rw.jsx)(Fw.b, {
                name: sw ? "hand-back-point-up" : "computer-mouse"
              }), xw(sw ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Bx = "SecretSantaMode";

    function Lx(ww) {
      document.body.classList.toggle("SecretSantaPodium", ww)
    }
    const gx = function(ww, dw, xw, sw) {
      let {
        localPlayerId: vw
      } = sw;
      const Ow = new kw((() => {
          var ww;
          null === (ww = bw) || void 0 === ww || ww.wrapStarted()
        })),
        Ww = new Zx,
        Sw = [0, 0, 0];
      let Cw = null,
        Hw = null,
        bw = null,
        mw = null,
        Dw = null,
        Yw = null,
        tw = null,
        Mw = null;
      const nw = ww => {
          Cw && null !== ww && ww !== vw && !Mw && (Mw = {
            target: ww,
            at: performance.now(),
            first: null
          })
        },
        Vw = (ww, dw) => {
          Mw = null, Ow.pressGift(ww.at, dw)
        },
        Iw = (ww, dw, xw) => {
          const sw = [0, 0, 0];
          xw && ww.readDrawnPosition(dw.target, sw) ? dw.first ? Vw(dw, function(ww, dw, xw, sw) {
            const Kw = xw[0] - ww[0],
              ow = xw[1] - ww[1],
              vw = xw[2] - ww[2],
              Ow = Math.hypot(Kw, ow, vw);
            return 0 === Ow || sw <= 0 ? {
              distance: Ow,
              awaySpeed: 0
            } : {
              distance: Ow,
              awaySpeed: (Kw * (xw[0] - dw[0]) + ow * (xw[1] - dw[1]) + vw * (xw[2] - dw[2])) / Ow / sw
            }
          }(xw, dw.first.pos, sw, (performance.now() - dw.first.at) / 1e3)) : dw.first = {
            pos: sw,
            at: performance.now()
          } : Vw(dw, null)
        };
      return {
        onCreate: ww => {
          Cw = ww, document.body.classList.add(Bx), bw = new ux(ww, vw), mw = new Qx.b(ww, Rx.f), Dw = new rx(ww), Yw = new kx(ww);
          const dw = new Kd(ww, (dw => {
            const xw = {
              santaGiveTarget: dw
            };
            ww.sendMessageToServer("secretSantaGive", xw), nw(dw)
          }));
          tw = dw, Hw = (0, ow.O)((0, Kw.createElement)(Kw.Fragment, null, (0, Kw.createElement)(Kx, {
            controller: Ow
          }), (0, Kw.createElement)(Lw, {
            controller: Ow,
            aim: dw
          }), (0, Kw.createElement)(ew, {
            controller: Ow
          }), (0, Kw.createElement)(Xx, {
            controller: Ww
          })))
        },
        onClose: () => {
          var ww, dw, xw, sw, Kw;
          document.body.classList.remove(Bx), Lx(!1), null === (ww = Hw) || void 0 === ww || ww(), Hw = null, Ow.dispose(), null === (dw = bw) || void 0 === dw || dw.dispose(), bw = null, null === (xw = mw) || void 0 === xw || xw.dispose(), mw = null, Dw = null, null === (sw = Yw) || void 0 === sw || sw.dispose(), Yw = null, null === (Kw = tw) || void 0 === Kw || Kw.dispose(), tw = null, Cw = null
        },
        onPlayerAltAction: (ww, dw, xw, sw, Kw, ow) => {
          nw(ow)
        },
        onPlayerAttackEntity: (ww, dw) => {
          nw(dw)
        },
        onAfterRender: (ww, dw) => {
          var xw, sw, Kw, ow, Hw;
          const Yw = null !== (xw = Cw) && void 0 !== xw && xw.readDrawnPosition(vw, Sw) ? Sw : null;
          Mw && Cw && Iw(Cw, Mw, Yw), null === (sw = tw) || void 0 === sw || sw.frame(dw, Yw, Ow.getView().naughtyEndsAt > performance.now()), Ow.frame(dw.cameraHeading, Yw), null === (Kw = bw) || void 0 === Kw || Kw.frame(dw), null === (ow = mw) || void 0 === ow || ow.onAfterRender(dw.cameraPosition), null === (Hw = Dw) || void 0 === Hw || Hw.frame(Yw), Ww.frame(Ow.getView().shown)
        },
        onReceivedMessageFromServer: (ww, dw) => {
          var xw;
          if ("secretSantaHint" === ww) Ow.receiveHint(dw), null === (xw = bw) || void 0 === xw || xw.receiveHint(dw);
          else if ("secretSantaStatus" === ww) {
            var sw;
            Ow.receiveStatus(dw), null === (sw = bw) || void 0 === sw || sw.receiveStatus(dw)
          } else if ("secretSantaWrap" === ww) {
            Mw && Vw(Mw, null);
            const {
              santaWrapMs: ww,
              santaWrapDone: xw
            } = dw;
            Ow.receiveWrap(ww, xw)
          } else if ("secretSantaMarket" === ww) {
            var Kw;
            null === (Kw = bw) || void 0 === Kw || Kw.reset(), Ow.receiveMarket(dw)
          } else if ("secretSantaBells" === ww) {
            var ow;
            const {
              santaBellsLevel: ww
            } = dw;
            Ow.receiveBells(ww), null === (ow = bw) || void 0 === ow || ow.setBells(ww)
          } else if ("secretSantaFx" === ww) {
            var vw;
            const ww = dw;
            "toTunnel" === ww.santaFxKind && Ow.snowBlink(), null === (vw = bw) || void 0 === vw || vw.receiveFx(ww)
          } else if ("secretSantaTip" === ww) Ow.tips.qb(dw.santaTipMoment);
          else if ("secretSantaFlyover" === ww) {
            var Sw, Hw;
            if (null === (Sw = Dw) || void 0 === Sw || Sw.qb(dw), Ww.receiveFlyover(dw.santaFlyoverWaitMs), Ww.isFirstMatches()) null === (Hw = Cw) || void 0 === Hw || Hw.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ww) {
            const {
              santaPodiumShown: ww
            } = dw;
            var mw;
            if (Lx(ww), !ww) null === (mw = Yw) || void 0 === mw || mw.resend()
          }
        }
      }
    }
  },
  66239: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => Kw
    });
    var sw = xw(161);
    const Kw = (0, sw.xb)([0, 0, -1]),
      ow = [{
        name: "S",
        bearing: (0, sw.xb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, sw.xb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Kw
      }, {
        name: "W",
        bearing: (0, sw.xb)([1, 0, 0])
      }]
  },
  66245: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      g: () => ow,
      k: () => vw
    });
    var sw = xw(66239);

    function Kw(ww, dw, xw) {
      return [100 * (xw.mapMaxX - ww) / (xw.mapMaxX - xw.mapMinX), 100 * (dw - xw.mapMinZ) / (xw.mapMaxZ - xw.mapMinZ)]
    }

    function ow(ww) {
      return sw.d - ww
    }

    function vw(ww) {
      let {
        left: dw,
        top: xw,
        rotation: sw
      } = ww;
      return `rotate(${sw}rad) translate(-${dw}%, -${xw}%)`
    }
  },
  65590: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Ow,
      l: () => Kw
    });
    const sw = 1 / .6;

    function Kw(ww, dw, xw) {
      return {
        at: ww,
        colours: [dw, xw],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ow = {
      kind: "smokePuff"
    };

    function vw(ww) {
      const [
        [dw, xw, sw],
        [Kw, ow, vw]
      ] = ww.colours, [Ow, Ww] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Sw = {
        minColor: [dw, xw, sw, Ow],
        maxColor: [Kw, ow, vw, Ww]
      }, Cw = [{
        timeFraction: 0,
        ...Sw
      }];
      return ww.hold && Cw.push({
        timeFraction: ww.hold,
        ...Sw
      }), Cw.push({
        timeFraction: 1,
        minColor: [dw, xw, sw, 0],
        maxColor: [Kw, ow, vw, 0]
      }), Cw
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.style = ww, this.capacity = dw, this.half = xw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, dw, xw) {
        var sw;
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (xw === this.lastFrame) return !1;
        if (this.lastFrame = xw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
        return ow && (ow.moveTo(dw, this.half), ow.emit(Kw)), !0
      }
      make(ww, dw, xw) {
        if (xw - this.failedFrame < this.retryFrames && xw >= this.failedFrame) return null;
        const Kw = ww.createParticles(function(ww, dw) {
          var xw, Kw;
          return {
            texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
            capacity: dw,
            minLifeTime: ww.life[0] / sw,
            maxLifeTime: ww.life[1] / sw,
            minEmitPower: ww.power[0] * sw,
            maxEmitPower: ww.power[1] * sw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * sw * sw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: ww.ramp ? (Kw = ww.ramp, Kw.map((ww => {
              let {
                at: dw,
                colours: [
                  [xw, sw, Kw],
                  [ow, vw, Ow]
                ],
                alpha: Ww
              } = ww;
              return {
                timeFraction: dw,
                minColor: [xw, sw, Kw, Ww],
                maxColor: [ow, vw, Ow, Ww]
              }
            }))) : vw(ww),
            blendMode: ww.blendMode,
            shrinkFrom: ww.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: dw,
          half: this.half
        });
        return Kw.isLive() ? (this.retryFrames = 0, this.particles = Kw, Kw) : (Kw.dispose(), this.failedFrame = xw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66117: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(106);
    class Kw {
      constructor(ww, dw) {
        this.api = ww, this.style = dw, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, sw.isMobile)() ? dw.touch : dw.desktop;
        const {
          half: xw,
          low: Kw,
          high: ow
        } = dw.box;
        this.boxHalfExtents = [xw, (ow - Kw) / 2, xw]
      }
      onAfterRender(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xw = performance.now(),
          sw = 0 === this.lastMs ? 0 : Math.min(xw - this.lastMs, 250) / 1e3;
        this.lastMs = xw;
        const {
          half: Kw,
          low: ow,
          high: vw
        } = this.style.box, Ow = Math.hypot(ww[0] - this.last[0], ww[1] - this.last[1], ww[2] - this.last[2]) > Kw;
        if (this.last[0] = ww[0], this.last[1] = ww[1], this.last[2] = ww[2], Ow && this.dispose(), (Ow || xw >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = xw + 250, this.roofed = this.hasRoof(ww)), !this.api.particlesEnabled()) return void this.dispose();
        const Ww = this.tier.perS * dw;
        if (this.roofed || Ww <= 0) return void(this.budget = 0);
        const Sw = this.at;
        let Cw;
        Sw[0] = ww[0], Sw[1] = ww[1] + (ow + vw) / 2, Sw[2] = ww[2], this.system ? (this.budget = Math.min(this.budget + Ww * sw, Ww / 4), Cw = Math.floor(this.budget), this.budget -= Cw) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Sw,
          half: this.boxHalfExtents
        }), Cw = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Cw > 0 && (this.system.moveTo(Sw, this.boxHalfExtents), this.system.emit(Cw))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ww;
        null === (ww = this.system) || void 0 === ww || ww.dispose(), this.system = null
      }
      hasRoof(ww) {
        let [dw, xw, sw] = ww;
        const Kw = Math.floor(dw),
          ow = Math.floor(sw);
        let vw = 0;
        for (let Ow = Math.floor(xw) + 1; Ow <= Math.floor(xw) + this.style.box.high; Ow++)
          if (vw = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Kw, Ow, ow)) ? vw + 1 : 0, vw >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66123: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => Ww
    });
    var sw = xw(4770),
      Kw = xw(65590);

    function ow(ww, dw, xw, sw) {
      let [Kw, ow, vw] = ww;
      return [{
        timeFraction: 0,
        minColor: [Kw, ow, vw, 0]
      }, {
        timeFraction: xw,
        minColor: [Kw, ow, vw, dw]
      }, {
        timeFraction: sw,
        minColor: [Kw, ow, vw, dw]
      }, {
        timeFraction: 1,
        minColor: [Kw, ow, vw, 0]
      }]
    }
    const vw = [8, 12],
      Ow = .3,
      Ww = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: vw[0] / Kw.e,
          maxLifeTime: vw[1] / Kw.e,
          minEmitPower: 1.1 * Kw.e * .8,
          maxEmitPower: 1.1 * Kw.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ow, -1, Ow],
          colorGradients: ow([245, 250, 255], .9, .12, .85),
          blendMode: sw.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Sw = [.9, 1.2],
      Cw = [.04, .1],
      Hw = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: Sw[0] / Kw.e,
          maxLifeTime: Sw[1] / Kw.e,
          minEmitPower: 14 * Kw.e * .9,
          maxEmitPower: 14 * Kw.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Cw[0], -1, Cw[0]],
          dir2: [Cw[1], -1, Cw[1]],
          colorGradients: ow([190, 210, 235], .6, .08, .9),
          blendMode: sw.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);