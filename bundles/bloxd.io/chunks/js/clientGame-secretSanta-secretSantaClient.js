export const id = 30;
export const ids = [30];
export const modules = {
  42840: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Kh,
      i: () => Th,
      l: () => wh,
      m: () => Wh,
      o: () => mh,
      p: () => Xh
    });
    var xh = Bh(39752),
      Vh = Bh(4905),
      kh = Bh(4907),
      Oh = Bh(13446),
      vh = Bh(1910),
      Zh = Bh(7166),
      Rh = Bh(52),
      nh = Bh(66),
      oh = Bh(1364);

    function Wh() {
      var hh;
      return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
        children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
      })
    }

    function Th(hh) {
      var bh;
      let {
        show: Bh
      } = hh;
      (0, vh.i)(Vh.g, (0, Vh.F)());
      const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
      return (0, Rh.useEffect)((() => {
        var hh;
        Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
      }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
        showing: Bh,
        globallyUniqueKey: "clientGameMenu",
        children: null === Zh || void 0 === Zh ? void 0 : Zh.content
      })
    }
    const Hh = new Map;

    function th(hh) {
      let bh = Hh.get(hh);
      return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
    }

    function fh(hh) {
      let {
        placement: bh = "bottom"
      } = hh;
      const Bh = (0, Rh.useRef)(null);
      return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
        ref: Bh,
        id: `clientGameHud-${bh}`,
        style: {
          display: "contents"
        }
      })
    }

    function Xh(hh) {
      return (0, Zh.g)(th(hh))
    }

    function Kh(hh) {
      let {
        children: bh,
        placement: Bh = "bottom"
      } = hh;
      const xh = Xh(Bh);
      return xh ? (0, nh.createPortal)(bh, xh) : null
    }
    const mh = new Zh.c;

    function wh() {
      const hh = (0, Zh.g)(mh);
      return (0, oh.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === hh ? void 0 : {
          "--top-hud-floor": `${hh}px`
        },
        children: (0, oh.jsx)(fh, {
          placement: "topCentre"
        })
      })
    }
  },
  42753: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => dh,
      c: () => Qh,
      e: () => Lh,
      i: () => ih,
      k: () => Yh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(5606),
      vh = Bh(429),
      Zh = Bh(4869),
      Rh = Bh(6946),
      nh = Bh(23),
      oh = Bh(2678),
      Wh = Bh(34),
      Th = Bh(2706),
      Hh = Bh(19),
      th = Bh(2607),
      fh = Bh(1851),
      Xh = Bh(13600),
      Kh = Bh(2625),
      mh = Bh(1467),
      wh = Bh(42760),
      lh = Bh(1364);
    const Ch = 7e3;

    function ih() {
      const {
        loadingOverlayVisible: hh,
        menuStack: bh
      } = (0, Hh.m)(["loadingOverlayVisible", "menuStack"]), Bh = (0, Rh.d)();
      return hh || bh.length > 0 || Bh
    }

    function Yh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh;
      const kh = (0, xh.useRef)({
        card: hh,
        ms: 0
      });
      (0, xh.useEffect)((() => {
        if (bh || null === hh) return;
        kh.current.card !== hh && (kh.current = {
          card: hh,
          ms: 0
        });
        const Bh = kh.current,
          xh = performance.now(),
          Oh = setTimeout((() => {
            Vh.current()
          }), Ch - Bh.ms);
        return () => {
          clearTimeout(Oh), Bh.ms += performance.now() - xh
        }
      }), [bh, hh])
    }
    const Qh = (0, xh.memo)((function() {
      const {
        isTouchScreen: hh
      } = (0, Hh.m)(["isTouchScreen"]), bh = (0, fh.w)();
      (0, Oh.b)();
      const Bh = (0, Zh.h)("showBasicMovementControls"),
        [Vh, Rh] = (0, xh.useState)("movement"),
        oh = "movement" === Vh,
        Th = bh && !1 !== Bh;
      (0, xh.useEffect)((() => {
        "padActions" !== Vh || Th || Rh("done")
      }), [Vh, Th]);
      const th = ih();
      Yh("done" === Vh ? null : Vh, th, (() => {
        Rh("movement" === Vh && (0, fh.i)() ? "padActions" : "done")
      }));
      const Xh = Wh.e.getItem(vh.rc) > 2,
        Kh = (!hh || bh) && oh && !1 !== Bh,
        mh = "padActions" === Vh && Th,
        Ch = (0, xh.useRef)(null);
      (0, wh.f)(!Xh && !th && Kh, Ch), (0, wh.f)(!Xh && !th && mh);
      const Qh = !Xh && Kh;
      return (0, xh.useEffect)((() => {
        Qh && !th && nh.i.OW("controlsTutorialShown", "movement")
      }), [Qh, th]), Xh ? (0, lh.jsx)(Ih, {
        showingMovementControls: !1
      }) : (0, lh.jsxs)(lh.Fragment, {
        children: [Kh ? (0, lh.jsxs)("div", {
          ref: Ch,
          className: kh()("ControlsTutorialDiv", {
            Covered: th
          }),
          children: [(0, lh.jsx)(Lh, {}), (0, lh.jsx)(dh, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, lh.jsx)(dh, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, mh && (0, lh.jsx)(ph, {
          covered: th
        }), (0, lh.jsx)(Ih, {
          showingMovementControls: "done" !== Vh
        })]
      })
    }));

    function Lh() {
      const hh = (0, fh.w)();
      return (0, lh.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lh.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), hh && (0, lh.jsx)(th.e, {
          noaAction: "forward"
        }), !hh && (0, lh.jsxs)(lh.Fragment, {
          children: [(0, lh.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, lh.jsx)(th.e, {
              noaAction: "forward"
            })
          }), (0, lh.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, lh.jsx)(th.e, {
              noaAction: "left"
            }), (0, lh.jsx)(th.e, {
              noaAction: "backward"
            }), (0, lh.jsx)(th.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ph(hh) {
      let {
        covered: bh
      } = hh;
      const {
        t: Bh
      } = (0, mh.D)(), xh = (0, Zh.h)("useInventory");
      return (0, lh.jsxs)("div", {
        className: kh()("ControlsTutorialDiv", {
          Covered: bh
        }),
        children: [(0, lh.jsx)(dh, {
          header: Bh("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== xh && (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, lh.jsx)(dh, {
          header: Bh("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function dh(hh) {
      let {
        header: bh,
        noaAction: Bh
      } = hh;
      return (0, lh.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lh.jsx)("div", {
          className: "KeyHeader",
          children: bh
        }), (0, lh.jsx)(th.e, {
          noaAction: Bh
        })]
      })
    }

    function Ih(hh) {
      let {
        showingMovementControls: bh
      } = hh;
      const {
        isTouchScreen: Bh
      } = (0, Hh.m)(["isTouchScreen"]), Vh = (0, fh.w)(), kh = (0, Kh.e)("OpenShop"), [Oh, vh] = (0, xh.useState)(!1), Rh = `SeenShopControls|${(0,Th.j)("connectedGame",(hh=>hh.gameNameWithVariation))}`, th = () => (!(0, fh.i)() || null !== (0, Xh.e)("OpenShop")) && !Wh.e.getItem(Rh) && oh.c.get("shopInfo") && !bh, mh = () => (vh(!0), Wh.e.setItem(Rh, !0), (0, fh.i)() || nh.i.OW("showShopTouchTutorial"), setTimeout((() => {
        vh(!1)
      }), 7e3));
      (0, xh.useEffect)((() => {
        let hh;
        const bh = nh.i.subscribe("showShopTutorial", (() => {
          th() && (hh = mh())
        }));
        return () => {
          clearTimeout(hh), nh.i.unsubscribe(bh)
        }
      }), [bh]);
      const wh = (0, xh.useRef)();
      return (0, Zh.g)("currencyAmounts", (hh => {
        if (th()) {
          let Bh = !1;
          const xh = oh.c.get("shopInfo");
          for (const Vh in xh) {
            for (const kh in xh[Vh].items) {
              var bh;
              const Oh = xh[Vh].items[kh];
              if (void 0 !== Oh.currency && hh[Oh.currency] && Oh.cost <= hh[Oh.currency].amount && (null === (bh = Oh.hidden) || void 0 === bh || !bh)) {
                Bh = !0;
                break
              }
            }
            if (Bh) break
          }
          Bh && (wh.current = mh())
        }
      })), (0, xh.useEffect)((() => () => {
        clearTimeout(wh.current)
      }), [bh]), !Oh || Vh && !kh ? null : (0, lh.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Bh && !Vh ? null : (0, lh.jsx)(dh, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42818: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      e: () => Hh,
      f: () => mh,
      g: () => Xh,
      i: () => Kh,
      m: () => fh,
      n: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(42815),
      vh = Bh(23),
      Zh = Bh(4843),
      Rh = Bh(1552),
      nh = Bh(6915),
      oh = Bh(42824),
      Wh = Bh(1364);

    function Th(hh, bh) {
      const Bh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => (Oh.j.set(hh, Bh.current, bh), () => {
        Oh.j.set(hh, null)
      })), [hh, bh]), Bh
    }
    const Hh = {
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
      th = (0, xh.forwardRef)((function(hh, bh) {
        let {
          slot: Bh,
          canvasZone: Vh = !1,
          lit: Oh = !1,
          label: Zh,
          className: Rh,
          children: oh,
          ...Th
        } = hh;
        return (0, xh.useEffect)((() => (vh.i.OW(nh.c), nh.q)), []), (0, Wh.jsx)("div", {
          ref: bh,
          className: kh()("TouchKeyHit", `TouchSlot${Bh}`, Rh, {
            CanvasZone: Vh
          }),
          ...Th,
          children: (0, Wh.jsxs)("div", {
            className: kh()("TouchKey", {
              Lit: Oh,
              Labelled: void 0 !== Zh
            }),
            children: [oh, void 0 !== Zh && (0, Wh.jsx)("span", {
              className: "TouchKeyLabel",
              children: Zh
            })]
          })
        })
      }));

    function fh(hh, bh) {
      (0, xh.useEffect)((() => () => {
        bh.current && (bh.current = !1, (0, Zh.A)(hh, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Xh(hh) {
      const bh = bh => Bh => {
        (0, Rh.h)(Bh.currentTarget, bh), hh(bh, Bh.nativeEvent)
      };
      return {
        onPointerDown: bh(!0),
        onPointerUp: bh(!1),
        onPointerCancel: bh(!1)
      }
    }

    function Kh(hh, bh) {
      const Bh = (0, xh.useRef)(!1);
      fh(hh, Bh);
      const Vh = (0, xh.useRef)(null),
        kh = (bh, xh) => {
          bh && Bh.current && (0, Zh.A)(hh, !1, xh), Bh.current = bh, (0, Zh.A)(hh, bh, xh)
        },
        Oh = () => {
          Bh.current && (Vh.current && (0, Rh.h)(Vh.current, !1), kh(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, xh.useEffect)((() => {
        bh || Oh()
      }), [bh]);
      const vh = (0, oh.d)(Oh, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Vh,
        handlers: {
          ...vh,
          ...Xh(kh)
        }
      }
    }

    function mh(hh, bh) {
      return hh.filter((hh => null !== hh)).slice(0, bh.length).map(((hh, Bh) => {
        const Vh = bh[Bh];
        return (0, Wh.jsx)(xh.Fragment, {
          children: hh.render(Vh)
        }, `${hh.id}:${Vh}`)
      }))
    }
  },
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
    }
  },
  42760: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      f: () => vh,
      g: () => Rh
    });
    var xh = Bh(52);
    const Vh = new Set,
      kh = new Set;

    function Oh() {
      for (const hh of kh) hh()
    }

    function vh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, xh.useEffect)((() => hh ? function() {
        const hh = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Vh.add(hh), Oh(), () => {
          Vh.delete(hh) && Oh()
        }
      }(bh) : void 0), [hh, bh]), (0, xh.useEffect)((() => {
        hh && Oh()
      }), [hh, Bh])
    }

    function Zh() {
      const hh = [];
      for (const {
          element: Bh
        }
        of Vh) {
        var bh;
        if (null === Bh) return {
          anywhere: !0,
          boxes: []
        };
        const xh = null === (bh = Bh.current) || void 0 === bh ? void 0 : bh.getBoundingClientRect();
        xh && xh.width > 0 && hh.push(xh)
      }
      return {
        anywhere: !1,
        boxes: hh
      }
    }

    function Rh(hh) {
      return kh.add(hh), () => {
        kh.delete(hh)
      }
    }
  },
  42824: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(52);
    const Vh = new Set;

    function kh(hh) {
      const bh = new Set(Array.from(hh.touches, (hh => hh.identifier)));
      for (const Bh of Vh) {
        for (const hh of Bh.ids) bh.has(hh) || Bh.ids.delete(hh);
        if (0 === Bh.ids.size) {
          Vh.delete(Bh);
          Bh.pressesOnPointerDown && "touchstart" === hh.type && Array.from(hh.changedTouches).some((hh => hh.target instanceof Node && Bh.element.contains(hh.target))) || Bh.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const vh of ["touchstart", "touchmove"]) window.addEventListener(vh, kh, {
        capture: !0,
        passive: !0
      });

    function Oh(hh) {
      let {
        pressesOnPointerDown: bh = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = (0, xh.useRef)(hh);
      Bh.current = hh;
      const kh = (0, xh.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: bh,
        release: () => {
          Bh.current()
        }
      });
      (0, xh.useEffect)((() => {
        const hh = kh.current;
        return () => {
          Vh.delete(hh), hh.ids.clear()
        }
      }), []);
      const Oh = hh => {
        const bh = kh.current;
        for (const Bh of Array.from(hh.changedTouches)) bh.ids.delete(Bh.identifier);
        0 === bh.ids.size && Vh.delete(bh)
      };
      return {
        onTouchStart: hh => {
          const bh = kh.current;
          bh.element = hh.currentTarget;
          for (const Bh of Array.from(hh.changedTouches)) Bh.target instanceof Node && hh.currentTarget.contains(Bh.target) && bh.ids.add(Bh.identifier);
          bh.ids.size > 0 && Vh.add(bh)
        },
        onTouchEnd: Oh,
        onTouchCancel: Oh
      }
    }
  },
  42848: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Vh,
      i: () => kh
    });
    var xh = Bh(52);

    function Vh(hh) {
      return vh(hh, Zh)
    }

    function kh(hh) {
      return vh(hh, Rh)
    }

    function Oh(hh) {
      return `${Math.floor(hh/60)}:${String(hh%60).padStart(2,"0")}`
    }

    function vh(hh, bh) {
      const [, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        if (0 === hh) return;
        const xh = window.setInterval((() => {
          const xh = bh(hh);
          Bh((bh => (null === bh || void 0 === bh ? void 0 : bh.endsAt) === hh && bh.value === xh ? bh : {
            endsAt: hh,
            value: xh
          }))
        }), 250);
        return () => {
          window.clearInterval(xh)
        }
      }), [hh, bh]), bh(hh)
    }

    function Zh(hh) {
      return (hh - performance.now()) / 1e3
    }

    function Rh(hh) {
      return Math.max(0, Math.ceil(Zh(hh)))
    }
  },
  13600: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => Zh,
      i: () => vh
    });
    Bh(23);
    var xh = Bh(2634),
      Vh = Bh(1867),
      kh = Bh(1851);
    const Oh = hh => {
        var bh, Bh;
        return (0, kh.i)() && null !== (bh = null === (Bh = (0, Vh.g)()) || void 0 === Bh ? void 0 : Bh.getGlyphForNoaAction(hh)) && void 0 !== bh ? bh : null
      },
      vh = "controllerGlyph:",
      Zh = hh => hh.startsWith(vh);
    kh.c, xh.f, xh.c
  },
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  66636: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => AB
    });
    const xh = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Vh = Bh(52),
      kh = Bh(4905),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(19),
      Rh = Bh(1851),
      nh = Bh(34),
      oh = Bh(1467),
      Wh = Bh(42753),
      Th = Bh(1910),
      Hh = Bh(23);
    var th = Bh(66642),
      fh = Bh(66646);
    const Xh = 2 * Math.PI * 17;

    function Kh(hh, bh, Bh) {
      const {
        santaMarketMinX: xh,
        santaMarketMinZ: Vh,
        santaMarketSize: kh
      } = hh;
      return (0, fh.c)(bh, Bh, {
        mapMinX: xh,
        mapMaxX: xh + kh,
        mapMinZ: Vh,
        mapMaxZ: Vh + kh
      })
    }

    function mh(hh) {
      const bh = 100 / 3;
      return [hh % 3 * bh, Math.floor(hh / 3) * bh]
    }

    function wh(hh, bh, Bh) {
      return function(hh, bh, Bh, xh, Vh) {
        const kh = Bh / 3,
          Oh = hh => Math.min(2, Math.max(0, Math.floor(hh / kh)));
        return 3 * Oh(Vh - bh) + 2 - Oh(xh - hh)
      }(hh.santaMarketMinX, hh.santaMarketMinZ, hh.santaMarketSize, bh, Bh)
    }
    const lh = "secretSantaDistrictEntered",
      Ch = "data-here";
    class ih {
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
      update(hh, bh, Bh, xh, Vh) {
        const kh = performance.now(),
          Oh = 100 / hh.santaMarketSize,
          vh = 4 + .008 * Math.min(1e3, kh - this.lastAt),
          Zh = Math.hypot(bh - this.lastLeft, Bh - this.lastTop) > vh * Oh;
        this.lastLeft = bh, this.lastTop = Bh, this.lastAt = kh;
        const Rh = Zh ? -1 : this.here,
          nh = function(hh, bh, Bh, xh, Vh) {
            if (hh >= 0) {
              const bh = 100 / 3,
                [kh, Oh] = mh(hh);
              if (Bh >= kh - Vh && Bh <= kh + bh + Vh && xh >= Oh - Vh && xh <= Oh + bh + Vh) return hh
            }
            return bh
          }(Rh, xh, bh, Bh, 1.5 * Oh);
        if (nh !== this.here) {
          var oh, Wh, Th;
          this.here = nh;
          const bh = hh.santaMarketDistricts[nh];
          Rh >= 0 && kh - (null !== (oh = this.bannerAt[nh]) && void 0 !== oh ? oh : -1 / 0) >= 8e3 ? (this.bannerAt[nh] = kh, this.bannerSeq++, this.setBanner({
            key: bh,
            seq: this.bannerSeq,
            at: kh
          })) : (null !== (Wh = null === (Th = this.getBanner()) || void 0 === Th ? void 0 : Th.key) && void 0 !== Wh ? Wh : bh) !== bh && this.setBanner(null)
        }
        var Hh, th;
        this.here !== this.drawnHere && (null === (Hh = this.drawnCell) || void 0 === Hh || Hh.removeAttribute(Ch), this.drawnCell = Vh.querySelector(`[data-district="${this.here}"]`), null === (th = this.drawnCell) || void 0 === th || th.setAttribute(Ch, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(hh) {
        null === hh && null === this.banner || (this.banner = hh, Hh.i.OW(lh, hh))
      }
    }

    function Yh(hh, bh) {
      if (!hh || "none" === hh.santaHintState || null === hh.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === hh.santaHintState) return {
        kind: "lost"
      };
      var Bh;
      if (null !== hh.santaHintScarf) return {
        kind: "look",
        scarf: hh.santaHintScarf,
        hat: null !== (Bh = hh.santaHintHat) && void 0 !== Bh ? Bh : null
      };
      const xh = null === bh || void 0 === bh ? void 0 : bh.santaMarketDistricts[hh.santaHintDistrict];
      return xh ? {
        kind: "district",
        district: xh
      } : {
        kind: "hunting"
      }
    }
    const Qh = {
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
      Lh = ["blend", "clues", "bells", "tree", "coal"],
      ph = "secretSantaGiftedTipNext";
    const dh = "secretSantaTipChanged";
    class Ih {
      constructor() {
        this.shown = null, this.count = 0, this.sV = null, this.hideTimer = null
      }
      QW(hh) {
        this.clearTimers(), this.sV = setTimeout((() => {
          var bh;
          this.sV = null;
          const {
            tip: Bh,
            next: xh
          } = function(hh, bh) {
            if ("caught" === hh || "coaled" === hh) return {
              tip: hh,
              next: bh
            };
            const Bh = bh % Lh.length;
            return {
              tip: Lh[Bh],
              next: Bh + 1
            }
          }(hh, null !== (bh = nh.e.getItem(ph)) && void 0 !== bh ? bh : 0);
          "gifted" === hh && nh.e.setItem(ph, xh), this.showNow({
            tip: Bh,
            id: ++this.count
          })
        }), 700)
      }
      show(hh) {
        this.clearTimers(), this.showNow({
          tip: hh,
          id: ++this.count
        })
      }
      showNaughty(hh, bh) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Yh(hh, bh)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(hh) {
        this.set(hh), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(hh) {
        hh !== this.shown && (this.shown = hh, Hh.i.OW(dh, hh))
      }
      clearTimers() {
        this.sV && (clearTimeout(this.sV), this.sV = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Jh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = hh, this.minSpanMs = bh, this.element = null, this.animation = null
      }
      bind(hh, bh, Bh) {
        this.element = hh, this.run(bh, Bh)
      }
      run(hh) {
        var bh;
        let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (bh = this.animation) || void 0 === bh || bh.cancel(), this.animation = null, !this.element || null === hh) return;
        const xh = Math.max(1, Bh, this.minSpanMs),
          Vh = xh - Bh,
          kh = hh => Math.max(0, Math.min(1, hh / xh));
        this.animation = this.element.animate([this.at(kh(Math.max(0, hh) + Vh)), this.at(kh(Vh))], {
          duration: Math.max(1, hh),
          fill: "forwards"
        })
      }
    }

    function Sh() {
      return new Jh((hh => ({
        opacity: .5 + .5 * hh
      })), 5e3)
    }
    class ah {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(hh, bh, Bh) {
        var xh, Vh;
        this.forgetOldRoundTrips(hh);
        const kh = hh - this.lastPressAt;
        if (this.lastPressAt = hh, kh < this.quietMs() || this.awaitingTimedOut(hh) || "idle" !== this.state || Bh || hh < this.cooldownUntil || null === bh) return 0;
        const Oh = Math.max(0, bh.awaySpeed) * ((null !== (xh = this.averageRoundTrip) && void 0 !== xh ? xh : 300) / 1e3);
        return bh.distance + Oh > 5 ? 0 : (this.state = "predicted", this.predictedAt = hh, 500 + (null !== (Vh = this.averageRoundTrip) && void 0 !== Vh ? Vh : 0))
      }
      QW(hh, bh, Bh) {
        const xh = bh > 0 || !Bh,
          Vh = "predicted" === this.state;
        return Bh && (this.cooldownUntil = hh + 1e3), xh && Vh ? this.learnRoundTrip(hh, hh - this.predictedAt) : xh && this.awaitingTimedOut(hh) && (this.timedOutPressAt = null), bh > 0 ? (this.state = "confirmed", Vh ? null : {
          kind: "start",
          ms: bh
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Bh
        })
      }
      expired(hh) {
        var bh;
        return !("predicted" !== this.state || hh - this.predictedAt < 1200 + (null !== (bh = this.averageRoundTrip) && void 0 !== bh ? bh : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(hh, hh - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var hh;
        const bh = this.recentRoundTrips.reduce(((hh, bh) => {
          let {
            ms: Bh
          } = bh;
          return Math.max(hh, Bh)
        }), null !== (hh = this.averageRoundTrip) && void 0 !== hh ? hh : 0);
        return Math.max(300, bh > 0 ? 1.5 * bh + 300 : 1e3)
      }
      awaitingTimedOut(hh) {
        return null !== this.timedOutPressAt && hh - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(hh) {
        for (; this.recentRoundTrips.length > 0 && hh - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(hh, bh) {
        const Bh = Math.min(2e3, Math.max(0, bh));
        this.averageRoundTrip = null === this.averageRoundTrip ? Bh : this.averageRoundTrip + .3 * (Bh - this.averageRoundTrip), this.recentRoundTrips.push({
          at: hh,
          ms: Bh
        })
      }
    }
    const Nh = "secretSantaHudChanged",
      gh = "SecretSantaHudShown",
      Fh = "SecretSantaMatchOrFinish",
      sh = "SecretSantaNaughtyLock",
      qh = ["Wrapping", "Naughty", "Cancelled"],
      zh = {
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
    class ch {
      constructor(hh) {
        this.onWrapStart = hh, this.view = zh, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Jh((hh => ({
          strokeDashoffset: 1 - hh
        }))), this.targetGlow = Sh(), this.circleFade = Sh(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new ah, this.district = new ih, this.tips = new Ih, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = hh => {
          this.map = hh, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = hh => {
          this.arrow = hh, this.drawnArrow = ""
        }, this.bindCountdown = hh => {
          this.countdown.bind(hh, this.hintMsLeft())
        }, this.bindTargetGlow = hh => {
          this.targetGlow.bind(hh, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = hh => {
          this.circleFade.bind(hh, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = hh => {
          var bh;
          this.stopRing(), this.ring = hh, this.ringFill = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".SecretSantaRingFill")) && void 0 !== bh ? bh : null;
          const Bh = this.view.naughtyEndsAt - performance.now();
          hh && Bh > 0 && this.runRing("Naughty", Bh)
        }, this.bindFlash = hh => {
          var bh;
          null === (bh = this.flashAnimation) || void 0 === bh || bh.cancel(), this.flashAnimation = null, this.flash = hh
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(hh) {
        this.district.reset(), this.tips.clear(), this.OW({
          ...this.view,
          market: hh,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(hh) {
        hh !== this.view.bells && this.OW({
          ...this.view,
          bells: hh
        })
      }
      receiveHint(hh) {
        const bh = this.view.hint,
          Bh = Dh(this.view.nextHintAt, performance.now() + hh.santaHintNextInMs, 1e3),
          xh = Bh > this.view.nextHintAt,
          Vh = !bh || bh.santaHintContract !== hh.santaHintContract || bh.santaHintDistrict !== hh.santaHintDistrict || bh.santaHintCircleX !== hh.santaHintCircleX || bh.santaHintCircleZ !== hh.santaHintCircleZ,
          kh = "hunting" === hh.santaHintState && (xh || Vh) ? this.view.pulse + 1 : this.view.pulse;
        kh !== this.view.pulse && (this.targetFreshAt = performance.now()), this.OW({
          ...this.view,
          hint: hh,
          nextHintAt: Bh,
          pulse: kh
        }), this.restartCountdown()
      }
      receiveStatus(hh) {
        var bh, Bh;
        const xh = performance.now(),
          Vh = Dh(this.view.endsAt, xh + hh.santaStatusMsLeft),
          kh = hh.santaStatusNaughtyMs > 0 ? Dh(this.view.naughtyEndsAt, xh + hh.santaStatusNaughtyMs) : 0,
          Oh = 0 !== kh && 0 === this.view.naughtyEndsAt,
          vh = null !== (bh = hh.santaStatusTreeLitInMs) && void 0 !== bh ? bh : null,
          Zh = null === vh ? 0 : Dh(this.view.treeLitAt, xh + vh),
          Rh = !0 === hh.santaStatusRush,
          nh = Rh && 0 === this.view.rushBannerAt ? xh : this.view.rushBannerAt;
        this.OW({
          ...this.view,
          status: hh,
          endsAt: Vh,
          naughtyEndsAt: kh,
          treeLitAt: Zh,
          rush: Rh,
          rushBannerAt: nh,
          shown: hh.santaStatusMsLeft > 0
        }), this.scheduleEnd(Vh - xh), Oh ? (this.runRing("Naughty", hh.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === kh && null !== (Bh = this.ring) && void 0 !== Bh && Bh.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(hh, bh) {
        if (!this.view.shown) return;
        const Bh = this.wrap.press(hh, bh, this.view.naughtyEndsAt > hh);
        Bh > 0 && this.startWrapRing(Math.max(1, Bh - (performance.now() - hh)))
      }
      receiveWrap(hh, bh) {
        const Bh = this.wrap.QW(performance.now(), hh, bh);
        "start" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) ? this.startWrapRing(Bh.ms): "end" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) && this.endWrapRing(Bh.done)
      }
      snowBlink() {
        var hh, bh, Bh;
        null === (hh = this.flashAnimation) || void 0 === hh || hh.cancel();
        this.flashAnimation = null !== (bh = null === (Bh = this.flash) || void 0 === Bh ? void 0 : Bh.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== bh ? bh : null
      }
      frame(hh, bh) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Bh,
          hint: xh
        } = this.view;
        if (!this.view.shown || !Bh || !bh || !this.arrow || !this.map) return;
        const [Vh, kh] = Kh(Bh, bh[0], bh[2]), Oh = Math.min(100, Math.max(0, Vh)), vh = Math.min(100, Math.max(0, kh)), Zh = Math.min(95, Math.max(5, Oh)), Rh = Math.min(95, Math.max(5, vh)), nh = Math.round(180 * function(hh) {
          return hh - th.e
        }(hh) / Math.PI), oh = `${Zh.toFixed(1)}% ${Rh.toFixed(1)}% ${nh}`;
        oh !== this.drawnArrow && (this.drawnArrow = oh, this.arrow.style.left = `${Zh.toFixed(1)}%`, this.arrow.style.top = `${Rh.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${nh}deg)`), this.district.update(Bh, Oh, vh, wh(Bh, bh[0], bh[2]), this.map);
        const Wh = "hunting" === (null === xh || void 0 === xh ? void 0 : xh.santaHintState) ? xh : null,
          Th = null !== Wh && function(hh, bh) {
            let [Bh, , xh] = bh;
            const {
              santaHintCircleX: Vh,
              santaHintCircleZ: kh,
              santaHintCircleR: Oh
            } = hh;
            return null !== Vh && null !== kh && Oh > 0 && Math.hypot(Bh - Vh, xh - kh) <= Oh
          }(Wh, bh);
        Th !== this.drawnInCircle && (this.drawnInCircle = Th, this.map.toggleAttribute("data-in-circle", Th))
      }
      dispose() {
        var hh;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Fh), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (hh = this.flashAnimation) || void 0 === hh || hh.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(gh, sh), this.view = zh
      }
      OW(hh) {
        this.view = hh, document.body.classList.toggle(gh, hh.shown), document.body.classList.toggle(sh, hh.shown && 0 !== hh.naughtyEndsAt), hh.shown && (this.clearFinishEnd(), document.body.classList.add(Fh)), Hh.i.OW(Nh, hh, !0)
      }
      scheduleEnd(hh) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.OW({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Fh)
          }), 13e3)
        }), hh)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var hh;
        return "hunting" === (null === (hh = this.view.hint) || void 0 === hh ? void 0 : hh.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const hh = this.hintMsLeft();
        this.countdown.run(hh), this.targetGlow.run(hh, this.targetFadeMs()), this.circleFade.run(hh, this.targetFadeMs())
      }
      runRing(hh, bh) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(hh);
        const [Bh, xh] = "Wrapping" === hh ? [Xh, 0] : [0, Xh], Vh = [{
          strokeDashoffset: Bh
        }, {
          strokeDashoffset: xh
        }], kh = this.ringFill.animate(Vh, {
          duration: bh,
          fill: "forwards"
        });
        this.ringAnimation = kh, "Naughty" === hh && (kh.onfinish = () => {
          this.ringAnimation === kh && this.stopRing()
        })
      }
      startWrapRing(hh) {
        this.runRing("Wrapping", hh), this.onWrapStart()
      }
      endWrapRing(hh) {
        const bh = this.ring;
        if (null === bh || void 0 === bh || !bh.classList.contains("Wrapping")) return;
        var Bh, xh;
        hh ? null === (Bh = this.ringAnimation) || void 0 === Bh || Bh.finish() : null === (xh = this.ringAnimation) || void 0 === xh || xh.pause();
        bh.classList.toggle("Cancelled", !hh);
        const Vh = bh.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: hh ? 1.6 : .8
        }], {
          duration: hh ? 350 : 300,
          easing: hh ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Vh, Vh.onfinish = () => {
          this.ringEndAnimation === Vh && this.stopRing()
        }
      }
      stopRing() {
        var hh, bh, Bh;
        null === (hh = this.ringAnimation) || void 0 === hh || hh.cancel(), null === (bh = this.ringEndAnimation) || void 0 === bh || bh.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Bh = this.ring) || void 0 === Bh || Bh.classList.remove(...qh)
      }
    }

    function Dh(hh, bh) {
      return 0 === hh || bh - hh > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? bh : Math.min(hh, bh)
    }
    var jh = Bh(1364);
    const eh = "secretSantaControlsShown",
      Gh = (0, Vh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const {
          isTouchScreen: Bh
        } = (0, Zh.m)(["isTouchScreen"]), xh = (0, Rh.w)(), {
          t: kh
        } = (0, oh.D)(), Oh = (0, Th.i)(Nh, bh.getView()).shown, Hh = (0, Wh.i)(), [th] = (0, Vh.useState)((() => {
          var hh;
          return null !== (hh = nh.e.getItem(eh)) && void 0 !== hh ? hh : 0
        })), [fh, Xh] = (0, Vh.useState)(th >= 2), [Kh, mh] = (0, Vh.useState)(!1), wh = (0, Vh.useRef)(!1), lh = Bh && !xh, Ch = !fh && Kh && Oh && !lh;
        return (0, Vh.useEffect)((() => {
          if (!Oh || Kh || fh) return;
          const hh = setTimeout((() => {
            mh(!0)
          }), 16500);
          return () => {
            clearTimeout(hh)
          }
        }), [Oh, Kh, fh]), (0, Vh.useEffect)((() => {
          !Ch || Hh || wh.current || (wh.current = !0, nh.e.setItem(eh, th + 1))
        }), [Ch, Hh, th]), (0, Vh.useEffect)((() => {
          !fh && Kh && Oh && lh && (bh.tips.show("give"), nh.e.setItem(eh, th + 1), Xh(!0))
        }), [fh, Kh, Oh, lh, bh, th]), (0, Wh.k)(Ch ? "secretSanta" : null, Hh, (() => {
          Xh(!0)
        })), Ch ? (0, jh.jsxs)("div", {
          className: vh()("ControlsTutorialDiv", {
            Covered: Hh
          }),
          children: [(0, jh.jsx)(Wh.e, {}), (0, jh.jsx)(Wh.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, jh.jsx)(Wh.b, {
            header: kh("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), xh && (0, jh.jsx)(Wh.b, {
            header: kh("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var yh = Bh(66),
      Ph = Bh(1835),
      rh = Bh(42818),
      Uh = Bh(6915);

    function Ah() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Mh = (0, Vh.memo)((function(hh) {
      let {
        controller: bh,
        aim: Bh
      } = hh;
      const xh = (0, Th.i)(Nh, bh.getView()).shown,
        {
          clientEscMenuOptions: kh
        } = (0, Zh.m)(["clientEscMenuOptions"]),
        Oh = kh.touchActionButtons ? rh.e.Context : rh.e.Primary,
        [vh, Rh] = (0, Vh.useState)(Ah);
      return (0, Th.h)(Uh.c, (() => {
        Rh(Ah())
      })), xh && null !== vh && void 0 !== vh && vh.isConnected ? (0, yh.createPortal)((0, jh.jsx)(Eh, {
        aim: Bh,
        slot: Oh
      }, Oh), vh) : null
    }));

    function Eh(hh) {
      let {
        aim: bh,
        slot: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, jh.jsx)(rh.b, {
        ref: bh.bindKey,
        slot: Bh,
        className: "SecretSantaGiveKey",
        label: xh("secretSantaHud:giveKey"),
        ...(0, rh.g)((hh => {
          hh && bh.press()
        })),
        children: (0, jh.jsx)(Ph.b, {
          name: "gift"
        })
      })
    }
    var uh = Bh(889);

    function hb(hh, bh, Bh) {
      const xh = Bh[0] - hh[0],
        Vh = Bh[2] - hh[2],
        kh = Math.hypot(bh[0], bh[2]);
      let Oh = hh[1];
      const vh = kh > 0 ? (xh * bh[0] + Vh * bh[2]) / kh : 0;
      vh > 0 && (Oh += bh[1] / kh * vh), Oh = Math.max(Bh[1], Math.min(Bh[1] + 1.8, Oh));
      const Zh = [xh, Oh - hh[1], Vh],
        Rh = Math.hypot(Zh[0], Zh[1], Zh[2]),
        nh = Math.hypot(bh[0], bh[1], bh[2]);
      if (0 === Rh || 0 === nh) return 0;
      const oh = (Zh[0] * bh[0] + Zh[1] * bh[1] + Zh[2] * bh[2]) / (Rh * nh);
      return 180 * Math.acos(Math.max(-1, Math.min(1, oh))) / Math.PI
    }
    const bb = [1, .82, .3],
      Bb = uh.l.DH * uh.l.playerEyeToHeightRatio;
    class xb {
      constructor(hh, bh) {
        this.api = hh, this.give = bh, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = hh => {
          this.key = hh, this.shownCheckedAt = -1 / 0, hh || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(hh, bh, Bh) {
        this.refreshShown();
        const xh = this.shown && bh && !Bh ? this.AH(hh, bh) : null;
        this.setPicked(xh), null !== xh && this.drawRing(xh)
      }
      press() {
        const hh = performance.now();
        null === this.picked || hh - this.lastSentAt < 300 || (this.lastSentAt = hh, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const hh = performance.now();
        if (hh - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = hh;
          const bh = this.key;
          this.setShown(null !== bh && null !== bh.offsetParent && "visible" === getComputedStyle(bh).visibility)
        }
      }
      setShown(hh) {
        hh !== this.shown && (this.shown = hh, document.body.classList.toggle("SecretSantaGiveKeyOn", hh))
      }
      AH(hh, bh) {
        const {
          api: Bh,
          drawn: xh,
          eye: Vh
        } = this;
        return Vh[0] = bh[0], Vh[1] = bh[1] + Bb, Vh[2] = bh[2], this.candidates.length = 0, Bh.forEachEntity((kh => {
            if (Bh.isLocalPlayer(kh) || !Bh.isEntityInteractable(kh) || !Bh.isEntityDrawn(kh) || !Bh.readDrawnPosition(kh, xh)) return;
            const Oh = Math.hypot(xh[0] - bh[0], xh[1] - bh[1], xh[2] - bh[2]);
            if (Oh > 5 || hb(Vh, hh.cameraDirection, xh) > 90) return;
            const vh = this.feet[this.candidates.length] ??= [0, 0, 0];
            vh[0] = xh[0], vh[1] = xh[1], vh[2] = xh[2], this.candidates.push({
              id: kh,
              feet: vh,
              distance: Oh
            })
          })),
          function(hh, bh, Bh, xh) {
            var Vh, kh;
            let Oh = null,
              vh = 1 / 0;
            for (const Zh of Bh) {
              const Bh = hb(hh, bh, Zh.feet);
              Bh > 20 || (Bh < vh || Bh === vh && null !== Oh && Zh.distance < Oh.distance) && xh(Zh) && (Oh = Zh, vh = Bh)
            }
            return null !== (Vh = null === (kh = Oh) || void 0 === kh ? void 0 : kh.id) && void 0 !== Vh ? Vh : null
          }(hh.cameraPosition, hh.cameraDirection, this.candidates, (hh => this.canSee(Vh, hh.feet)))
      }
      canSee(hh, bh) {
        const {
          api: Bh
        } = this, xh = bh[0] - hh[0], Vh = bh[1] + 1.2 - hh[1], kh = bh[2] - hh[2], Oh = Math.ceil(Math.hypot(xh, Vh, kh) / .25);
        for (let vh = 1; vh < Oh; vh++) {
          const bh = vh / Oh;
          if (Bh.isSolidToPlayerBlockId(Bh.getBlockId(Math.floor(hh[0] + xh * bh), Math.floor(hh[1] + Vh * bh), Math.floor(hh[2] + kh * bh)))) return !1
        }
        return !0
      }
      setPicked(hh) {
        var bh, Bh;
        hh !== this.picked && (this.picked = hh, null === (bh = this.key) || void 0 === bh || null === (Bh = bh.firstElementChild) || void 0 === Bh || Bh.classList.toggle("Lit", null !== hh), null === hh && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(hh) {
        const {
          anchor: bh
        } = this;
        if (!this.api.readDrawnPosition(hh, bh)) return;
        bh[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const hh = [],
            bh = [];
          for (let Bh = 0; Bh < 40; Bh++) {
            const xh = Bh / 40 * Math.PI * 2,
              [Vh, kh] = [Math.cos(xh), Math.sin(xh)];
            hh.push(.48 * Vh, 0, .48 * kh, .66 * Vh, 0, .66 * kh);
            const [Oh, vh] = [2 * Bh, 2 * Bh + 1], [Zh, Rh] = [(Bh + 1) % 40 * 2, (Bh + 1) % 40 * 2 + 1];
            bh.push(Oh, vh, Rh, Oh, Rh, Zh, Oh, Rh, vh, Oh, Zh, Rh)
          }
          return {
            positions: hh,
            indices: bh
          }
        }(), {
          rgb: bb,
          alpha: .9
        }, bh));
        const Bh = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Bh, this.ringScale[2] = Bh, this.api.setGameMesh(this.ring, {
          anchor: bh,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Vb = Bh(42840),
      kb = Bh(7145),
      Ob = Bh(1384),
      vb = Bh(1546),
      Zb = Bh(42848);
    const Rb = (0, Vh.memo)((function(hh) {
      let {
        controller: bh,
        naughtyEndsAt: Bh
      } = hh;
      return (0, jh.jsxs)("div", {
        ref: bh.bindRing,
        className: "SecretSantaRing",
        children: [(0, jh.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, jh.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, jh.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Xh,
              strokeDashoffset: Xh
            }
          })]
        }), Bh > 0 && (0, jh.jsx)(nb, {
          endsAt: Bh
        })]
      })
    }));

    function nb(hh) {
      let {
        endsAt: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)(), xh = (0, Zb.i)(bh);
      return xh <= 0 ? null : (0, jh.jsxs)(vb.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, jh.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, jh.jsx)(Ph.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Bh("secretSantaHud:naughty")]
        }), (0, jh.jsx)("span", {
          children: Bh("secretSantaHud:naughtyWait", {
            seconds: xh
          })
        })]
      })
    }
    const ob = "user-magnifying-glass",
      Wb = "eyes",
      Tb = "tree-christmas",
      Hb = {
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

    function tb(hh) {
      return hh && Hb[hh] || "snowflake"
    }
    const fb = "SecretSantaDistrictBanner",
      Xb = {
        animationDuration: "2200ms"
      },
      Kb = (0, Vh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const {
          t: Bh
        } = (0, oh.D)(), xh = (0, Th.i)(lh, bh.district.getBanner()), [kh, Oh] = (0, Vh.useState)(null), Zh = function(hh) {
          const [bh, Bh] = (0, Vh.useState)(-1);
          return (0, Vh.useEffect)((() => {
            if (!hh) return;
            const {
              seq: bh,
              element: xh
            } = hh, Vh = () => {
              const hh = null === xh.nextElementSibling;
              return hh && Bh(bh), hh
            };
            if (Vh() || !xh.parentElement) return;
            const kh = new MutationObserver((() => {
              Vh() && kh.disconnect()
            }));
            return kh.observe(xh.parentElement, {
              childList: !0
            }), () => {
              kh.disconnect()
            }
          }), [hh]), bh
        }(kh);
        return xh && xh.seq !== Zh ? (0, jh.jsxs)(vb.c, {
          level: 3,
          surface: "hud",
          className: vh()(fb, `District-${xh.key}`),
          style: Xb,
          onAnimationEnd: hh => {
            hh.target === hh.currentTarget && Oh({
              seq: xh.seq,
              element: hh.currentTarget
            })
          },
          children: [(0, jh.jsx)(vb.c, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, jh.jsx)(Ph.b, {
              name: tb(xh.key)
            })
          }), Bh(`secretSantaHud:district_${xh.key}`)]
        }, xh.seq) : null
      }));
    var mb = Bh(2706),
      wb = Bh(1526);
    const lb = "\x01",
      Cb = "\x02";

    function ib(hh) {
      let {
        scarf: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, jh.jsxs)("span", {
        className: vh()("SecretSantaScarf", `Scarf-${bh}`, Bh),
        children: [(0, jh.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), xh(`secretSantaHud:scarfName_${bh}`)]
      })
    }
    const Yb = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Qb(hh) {
      let {
        hat: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, jh.jsxs)("span", {
        className: vh()("SecretSantaHat", `Hat-${bh}`, Bh),
        children: [(0, jh.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Yb[bh],
          alt: "",
          draggable: !1
        }), xh(`secretSantaHud:hatName_${bh}`)]
      })
    }

    function Lb(hh) {
      let {
        district: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, jh.jsxs)("span", {
        className: vh()("SecretSantaDistrictName", void 0 !== bh && `District-${bh}`, Bh),
        children: [(0, jh.jsx)(Ph.b, {
          name: tb(bh)
        }), " ", void 0 !== bh ? xh(`secretSantaHud:district_${bh}`) : "?"]
      })
    }

    function pb(hh) {
      let {
        scarf: bh,
        hat: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, jh.jsx)(jh.Fragment, {
        children: db(xh("secretSantaHud:lookName", {
          scarf: lb,
          hat: Cb
        }), (0, jh.jsx)(ib, {
          scarf: bh
        }), (0, jh.jsx)(Qb, {
          hat: Bh
        }))
      })
    }

    function db(hh) {
      for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
      const kh = [];
      return hh.split(lb).forEach(((hh, bh) => {
        bh > 0 && kh.push(Bh[0]), hh.split(Cb).forEach(((hh, bh) => {
          bh > 0 && kh.push(Bh[1]), kh.push(hh)
        }))
      })), kh.map(((hh, bh) => (0, jh.jsx)(Vh.Fragment, {
        children: hh
      }, bh)))
    }
    const Ib = {
        circle: {
          icon: ob,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: ob,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Tb,
          text: "secretSantaHud:targetLit"
        }
      },
      Jb = (0, Vh.memo)((function(hh) {
        var bh, Bh, xh;
        let {
          controller: kh,
          market: Oh,
          hint: Zh,
          nextHintAt: Rh,
          pulse: nh,
          rush: Wh
        } = hh;
        const {
          t: Th
        } = (0, oh.D)(), Hh = (0, mb.m)("hiddenPlayerNames"), th = null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.santaHintState) && void 0 !== bh ? bh : "none", fh = null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.santaHintTargetName) && void 0 !== Bh ? Bh : null, Xh = null !== fh && (0, jh.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, wb.f)(fh, Hh)
        }), Kh = "hunting" === th && null !== Zh, mh = Kh && !0 === Zh.santaHintTreeLit, wh = function(hh, bh) {
          const [Bh, xh] = (0, Vh.useState)(null);
          bh && (null === Bh || void 0 === Bh ? void 0 : Bh.contract) !== hh && xh({
            contract: hh,
            until: performance.now() + 1e4
          });
          const kh = (null === Bh || void 0 === Bh ? void 0 : Bh.contract) === hh ? Bh.until : 0,
            Oh = (0, Zb.i)(kh);
          0 !== kh && 0 === Oh && xh({
            contract: hh,
            until: 0
          });
          return bh && Oh > 0
        }(null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.santaHintContract) && void 0 !== xh ? xh : 0, Kh && Zh.santaHintCircleR > 0 && !mh && !Wh), lh = Kh && !0 === Zh.santaHintCatchUp, Ch = Yh(Zh, Oh);
        let ih, Qh = `${th}-${null!==fh&&void 0!==fh?fh:""}`;
        if ("noGiftee" === Ch.kind) ih = Th("secretSantaHud:finding");
        else if ("lost" === Ch.kind) ih = (0, jh.jsxs)(jh.Fragment, {
          children: [(0, jh.jsx)(Ph.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", db(Th("secretSantaHud:lostLine", {
            name: lb
          }), Xh)]
        });
        else if ("look" === Ch.kind) {
          var Lh;
          Qh += `-scarf-${Ch.scarf}-${null!==(Lh=Ch.hat)&&void 0!==Lh?Lh:""}`, ih = db(Th("secretSantaHud:lookingFor", {
            name: lb,
            clue: Cb
          }), Xh, (0, jh.jsx)(ab, {
            scarf: Ch.scarf,
            hat: Ch.hat
          }))
        } else {
          const hh = "district" === Ch.kind ? Ch.district : void 0;
          Qh += `-district-${null!==hh&&void 0!==hh?hh:"?"}`, ih = db(Th("secretSantaHud:findIn", {
            name: lb,
            district: Cb
          }), Xh, (0, jh.jsx)(Lb, {
            district: hh,
            className: "SecretSantaClueChip"
          }))
        }
        const [ph, dh] = (0, Vh.useState)({
          key: Qh,
          pulse: nh
        });
        ph.key !== Qh && dh({
          key: Qh,
          pulse: nh
        });
        const Ih = ph.key === Qh && nh !== ph.pulse;
        return (0, jh.jsxs)(vb.c, {
          level: 3,
          surface: "hud",
          className: vh()("SecretSantaTarget", `State-${th}`),
          children: [ih, "hunting" === th && (0, jh.jsxs)(jh.Fragment, {
            children: [(0, jh.jsx)(Sb, {
              controller: kh,
              nextHintAt: Rh,
              note: mh ? "lit" : wh ? lh ? "catchUp" : "circle" : null
            }), Ih && (0, jh.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, nh)]
          })]
        }, Qh)
      }));

    function Sb(hh) {
      let {
        controller: bh,
        nextHintAt: Bh,
        note: xh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = (0, Zb.i)(Bh), [vh, Zh] = (0, Vh.useState)(null), [Rh, nh] = (0, Vh.useState)(null);
      (0, Vh.useLayoutEffect)((() => {
        if (!vh) return;
        const hh = () => {
          const hh = vh.offsetWidth,
            bh = vh.offsetHeight;
          nh((Bh => Bh && Bh.width === hh && Bh.height === bh ? Bh : {
            width: hh,
            height: bh
          }))
        };
        hh();
        const bh = new ResizeObserver(hh);
        return bh.observe(vh), () => {
          bh.disconnect()
        }
      }), [vh]);
      return (0, jh.jsxs)(jh.Fragment, {
        children: [(0, jh.jsx)("div", {
          ref: Zh,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Rh && Rh.width > 8 && Rh.height > 8 && (0, jh.jsx)("svg", {
            viewBox: `0 0 ${Rh.width} ${Rh.height}`,
            children: (0, jh.jsx)("path", {
              ref: bh.bindCountdown,
              d: `M${Rh.width/2} 2H${Rh.width-2}V${Rh.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === xh ? (0, jh.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, jh.jsx)(Ph.b, {
            name: "arrows-rotate"
          }), " ", kh("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Oh)
          })]
        }) : (0, jh.jsx)(Nb, {
          kind: xh
        }, xh)]
      })
    }

    function ab(hh) {
      let {
        scarf: bh,
        hat: Bh
      } = hh;
      return (0, jh.jsxs)(jh.Fragment, {
        children: [(0, jh.jsx)(ib, {
          scarf: bh,
          className: "SecretSantaClueChip"
        }), null !== Bh && (0, jh.jsxs)(jh.Fragment, {
          children: [(0, jh.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, jh.jsx)(Qb, {
            hat: Bh,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Nb(hh) {
      let {
        kind: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)(), {
        icon: xh,
        text: Vh
      } = Ib[bh];
      return (0, jh.jsxs)("div", {
        className: vh()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${bh}`),
        children: [(0, jh.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, jh.jsx)(Ph.b, {
            name: xh
          })
        }), " ", Bh(Vh)]
      })
    }
    const gb = "SecretSantaTip",
      Fb = (0, Vh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const {
          t: Bh
        } = (0, oh.D)(), xh = (0, Th.i)(dh, bh.tips.getShown());
        return xh ? (0, jh.jsxs)(vb.c, {
          level: 3,
          surface: "panel",
          className: vh()(gb, {
            Naughty: "naughty" === xh.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, jh.jsx)(vb.c, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, jh.jsx)(Ph.b, {
              name: Qh[xh.tip]
            })
          }), (0, jh.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === xh.tip ? (0, jh.jsxs)(jh.Fragment, {
              children: [(0, jh.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Bh("secretSantaHud:naughty")
              }), (0, jh.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, jh.jsx)(sb, {
                  clue: xh.clue
                })
              }), (0, jh.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Bh("secretSantaHud:naughtyRule")
              })]
            }) : (0, jh.jsxs)(jh.Fragment, {
              children: [(0, jh.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, jh.jsx)(Ph.b, {
                  name: "lightbulb"
                }), " ", Bh("secretSantaHud:tipTitle")]
              }), (0, jh.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Bh(`secretSantaHud:tip_${xh.tip}`)
              })]
            })
          })]
        }, xh.id) : null
      }));

    function sb(hh) {
      let {
        clue: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)();
      switch (bh.kind) {
        case "look":
          return (0, jh.jsx)(jh.Fragment, {
            children: db(Bh("secretSantaHud:naughtyLook", {
              clue: lb
            }), null === bh.hat ? (0, jh.jsx)(ib, {
              scarf: bh.scarf
            }) : (0, jh.jsx)(pb, {
              scarf: bh.scarf,
              hat: bh.hat
            }))
          });
        case "district":
          return (0, jh.jsx)(jh.Fragment, {
            children: db(Bh("secretSantaHud:naughtyDistrict", {
              district: lb
            }), (0, jh.jsx)(Lb, {
              district: bh.district
            }))
          });
        case "hunting":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return bh
      }
    }
    var qb = Bh(2607);
    const zb = "SecretSantaNextStep",
      cb = (0, Vh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const {
          status: Bh,
          hint: xh,
          market: Vh,
          bells: kh
        } = (0, Th.i)(Nh, bh.getView()), Oh = function(hh, bh, Bh, xh) {
          if (!0 !== (null === hh || void 0 === hh ? void 0 : hh.santaStatusFirstMatch)) return null;
          if (0 !== xh) return {
            kind: "santaClose"
          };
          if ("lost" === (null === bh || void 0 === bh ? void 0 : bh.santaHintState)) return {
            kind: "lost"
          };
          if (!bh || "hunting" !== bh.santaHintState || null === bh.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== bh.santaHintScarf) return {
            kind: "look",
            scarf: bh.santaHintScarf
          };
          const Vh = null === Bh || void 0 === Bh ? void 0 : Bh.santaMarketDistricts[bh.santaHintDistrict];
          return Vh ? {
            kind: "district",
            district: Vh
          } : {
            kind: "blend"
          }
        }(Bh, xh, Vh, kh);
        return Oh ? (0, jh.jsxs)(vb.c, {
          level: 3,
          surface: "hud",
          className: vh()(zb, {
            Danger: "santaClose" === Oh.kind
          }),
          children: [(0, jh.jsx)(Ph.b, {
            name: "santaClose" === Oh.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, jh.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, jh.jsx)(Db, {
              step: Oh
            })
          })]
        }) : null
      }));

    function Db(hh) {
      let {
        step: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)(), {
        isTouchScreen: xh
      } = (0, Zh.m)(["isTouchScreen"]), Vh = (0, Rh.w)();
      switch (bh.kind) {
        case "santaClose":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:stepLost")
          });
        case "district":
          return (0, jh.jsx)(jh.Fragment, {
            children: db(Bh("secretSantaHud:stepDistrict", {
              district: lb
            }), (0, jh.jsxs)("span", {
              className: vh()("SecretSantaDistrictName", `District-${bh.district}`),
              children: [(0, jh.jsx)(Ph.b, {
                name: tb(bh.district)
              }), " ", Bh(`secretSantaHud:district_${bh.district}`)]
            }))
          });
        case "look":
          return xh && !Vh ? (0, jh.jsx)(jh.Fragment, {
            children: db(Bh("secretSantaHud:stepLookTouch", {
              clue: lb,
              give: Bh("secretSantaHud:giveKey")
            }), (0, jh.jsx)(ib, {
              scarf: bh.scarf
            }))
          }) : (0, jh.jsx)(jh.Fragment, {
            children: db(Bh("secretSantaHud:stepLookKey", {
              clue: lb,
              key: Cb
            }), (0, jh.jsx)(ib, {
              scarf: bh.scarf
            }), (0, jh.jsx)(qb.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, jh.jsx)(jh.Fragment, {
            children: Bh("secretSantaHud:stepBlend")
          });
        default:
          return bh
      }
    }
    const jb = "SecretSantaRushBanner",
      eb = {
        animationDuration: "4500ms"
      },
      Gb = (0, Vh.memo)((function(hh) {
        let {
          shownAt: bh
        } = hh;
        const {
          t: Bh
        } = (0, oh.D)(), xh = (0, Zb.i)(0 === bh ? 0 : bh + 4500);
        return 0 === bh || 0 === xh ? null : (0, jh.jsxs)(vb.c, {
          level: 3,
          className: jb,
          style: eb,
          children: [(0, jh.jsx)(vb.c, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, jh.jsx)(Ph.b, {
              name: "bells"
            })
          }), (0, jh.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, jh.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Bh("secretSantaHud:rushTitle")
            }), (0, jh.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Bh("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function yb(hh) {
      let {
        litAt: bh,
        hunters: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = (0, Zb.i)(bh);
      return (0, jh.jsxs)("span", {
        className: vh()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Vh <= 0
        }),
        children: [(0, jh.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, jh.jsx)(Ph.b, {
            name: Tb
          })
        }), " ", Vh > 0 ? xh("secretSantaHud:treeLightsOn", {
          seconds: Vh
        }) : xh(Bh > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Pb(hh) {
      let {
        on: bh
      } = hh;
      return (0, jh.jsx)("span", {
        className: vh()("SecretSantaTreeLightString", {
          On: bh
        }),
        "aria-hidden": "true"
      })
    }
    const rb = (0, Vh.memo)((function(hh) {
      var bh, Bh;
      let {
        controller: Vh,
        market: kh,
        hint: Oh,
        pulse: Zh,
        treeLightsOn: Rh,
        santaDistricts: nh
      } = hh;
      const {
        t: Wh
      } = (0, oh.D)(), Th = null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.santaHintState) && void 0 !== bh ? bh : "none", Hh = "hunting" === Th && Oh ? Oh.santaHintDistrict : -1, th = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.santaMarketDistricts) && void 0 !== Bh ? Bh : xh, fh = "hunting" === Th && kh && Oh ? function(hh, bh) {
        const {
          santaHintCircleX: Bh,
          santaHintCircleZ: xh,
          santaHintCircleR: Vh,
          santaHintContract: kh
        } = bh;
        if (null === Bh || null === xh || Vh <= 0) return null;
        const [Oh, vh] = Kh(hh, Bh, xh), Zh = 200 * Vh / hh.santaMarketSize, Rh = Ab(Oh), nh = Math.sqrt(Math.max(0, (Zh / 2) ** 2 - (Rh - Oh) ** 2)), oh = Ab(vh - nh >= 9 ? vh - nh : vh + nh);
        return {
          left: Oh,
          top: vh,
          size: Zh,
          contract: kh,
          badgeLeft: Rh,
          badgeTop: oh
        }
      }(kh, Oh) : null;
      return (0, jh.jsxs)(vb.c, {
        level: 3,
        ref: Vh.bindMap,
        className: vh()("SecretSantaMinimap", `State-${Th}`, {
          WithCircle: null !== fh
        }),
        children: [(0, jh.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, jh.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: th.map(((hh, bh) => (0, jh.jsxs)("div", {
            className: vh()("SecretSantaDistrict", `District-${hh}`, {
              Target: bh === Hh
            }),
            "data-district": bh,
            children: [(0, jh.jsx)(vb.c, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, jh.jsx)(Ph.b, {
                name: tb(hh)
              })
            }), (0, jh.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Wh(`secretSantaHud:district_${hh}`)
            }), "greatTree" === hh && (0, jh.jsx)(Pb, {
              on: Rh
            })]
          }, hh)))
        }), Hh >= 0 && (0, jh.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Ub(Hh),
          children: [(0, jh.jsx)("div", {
            ref: Vh.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, jh.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Zh)]
        }), nh.map((hh => (0, jh.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Ub(hh),
          "aria-label": Wh("secretSantaHud:santaArea"),
          children: (0, jh.jsx)(vb.c, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, jh.jsx)(Ph.b, {
              name: Wb
            })
          })
        }, hh))), fh && (0, jh.jsxs)("div", {
          ref: Vh.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, jh.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${fh.left}%`,
              top: `${fh.top}%`,
              width: `${fh.size}%`,
              height: `${fh.size}%`
            }
          }, fh.contract), (0, jh.jsx)(vb.c, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${fh.badgeLeft}%`,
              top: `${fh.badgeTop}%`
            },
            children: (0, jh.jsx)(Ph.b, {
              name: ob
            })
          }, `badge-${fh.contract}`)]
        }), (0, jh.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, jh.jsx)("div", {
            ref: Vh.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, jh.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, jh.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, jh.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, jh.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Th && (0, jh.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, jh.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, jh.jsx)(Ph.b, {
              name: "snowflake"
            })
          }), (0, jh.jsx)("span", {
            className: "SmallTextBold",
            children: Wh("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Ub(hh) {
      const [bh, Bh] = mh(hh);
      return {
        left: `${bh}%`,
        top: `${Bh}%`
      }
    }

    function Ab(hh) {
      return Math.min(91, Math.max(9, hh))
    }

    function Mb(hh) {
      let {
        bells: bh
      } = hh;
      return (0, jh.jsx)("div", {
        className: vh()("SecretSantaFrost", `Bells-${bh}`),
        "aria-hidden": "true",
        children: (0, jh.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Eb(hh) {
      let {
        bells: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)();
      return (0, jh.jsxs)("span", {
        className: vh()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${bh}`),
        children: [(0, jh.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, jh.jsx)(Ph.b, {
            name: "bell"
          })
        }), " ", Bh(2 === bh ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const ub = [],
      hB = [fb, jb, gb, zb];

    function bB(hh) {
      var bh, Bh;
      let {
        controller: xh
      } = hh;
      const Vh = (0, Th.i)(Nh, xh.getView());
      return (0, jh.jsxs)(jh.Fragment, {
        children: [Vh.shown && (0, jh.jsx)(Mb, {
          bells: Vh.bells
        }), (0, jh.jsx)("div", {
          ref: xh.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, jh.jsx)(Rb, {
          controller: xh,
          naughtyEndsAt: Vh.naughtyEndsAt
        }), Vh.shown && (0, jh.jsxs)(jh.Fragment, {
          children: [(0, jh.jsx)(vB, {
            controller: xh,
            status: Vh.status,
            endsAt: Vh.endsAt,
            bells: Vh.bells,
            treeLitAt: Vh.treeLitAt,
            rush: Vh.rush,
            rushBannerAt: Vh.rushBannerAt
          }), (0, jh.jsx)(BB, {
            controller: xh,
            market: Vh.market,
            hint: Vh.hint,
            pulse: Vh.pulse,
            treeLightsOn: 0 !== Vh.treeLitAt,
            rush: Vh.rush,
            santaDistricts: null !== (bh = null === (Bh = Vh.status) || void 0 === Bh ? void 0 : Bh.santaStatusSantaDistricts) && void 0 !== bh ? bh : ub
          }), (0, jh.jsx)(Vb.g, {
            children: (0, jh.jsx)(Jb, {
              controller: xh,
              market: Vh.market,
              hint: Vh.hint,
              nextHintAt: Vh.nextHintAt,
              pulse: Vh.pulse,
              rush: Vh.rush
            })
          })]
        })]
      })
    }

    function BB(hh) {
      let {
        controller: bh,
        market: Bh,
        hint: xh,
        pulse: kh,
        treeLightsOn: Oh,
        rush: Zh,
        santaDistricts: Rh
      } = hh;
      const {
        t: nh
      } = (0, oh.D)(), [Wh, Th] = (0, Vh.useState)(null);
      (0, Uh.y)(Wh, xB);
      const Hh = Zh ? Rh : ub;
      return (0, jh.jsx)("div", {
        ref: Th,
        className: vh()("SecretSantaMapPanel", {
          WithLegendRoom: Zh
        }),
        children: (0, jh.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, jh.jsx)(rb, {
            controller: bh,
            market: Bh,
            hint: xh,
            pulse: kh,
            treeLightsOn: Oh,
            santaDistricts: Hh
          }), Zh && (0, jh.jsxs)(vb.c, {
            level: 3,
            surface: "hud",
            className: vh()("SecretSantaMapLegend", {
              Empty: 0 === Hh.length
            }),
            children: [(0, jh.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, jh.jsx)(Ph.b, {
                name: Wb
              })
            }), (0, jh.jsx)("span", {
              children: nh("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function xB(hh) {
      const bh = () => {
        const bh = hh.getBoundingClientRect();
        let Bh = 0;
        for (const hh of OB()) hh.left < bh.right && hh.right > bh.left && (Bh = Math.max(Bh, hh.bottom));
        const xh = (0, Uh.o)(bh.left, bh.right, Bh);
        VB(hh, "--ss-map-top", Bh + 6), VB(hh, "--ss-map-bottom", null === xh ? null : (0, Uh.i)(hh) - xh + 6)
      };
      bh();
      const Bh = kB(bh);
      return {
        layout: bh,
        clear: () => {
          Bh(), hh.style.removeProperty("--ss-map-top"), hh.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function VB(hh, bh, Bh) {
      const xh = null === Bh ? "" : `${Math.ceil(Bh)}px`;
      hh.style.getPropertyValue(bh) !== xh && hh.style.setProperty(bh, xh)
    }

    function kB(hh) {
      const bh = document.querySelector(`.${kb.D}`),
        Bh = new ResizeObserver(hh);
      for (const kh of [document.querySelector(kb.C), bh]) kh && Bh.observe(kh);
      const xh = new MutationObserver(hh),
        Vh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".TopRightElementsRight");
      return Vh && xh.observe(Vh, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Bh.disconnect(), xh.disconnect()
      }
    }

    function OB() {
      const hh = `.${kb.D}`,
        bh = document.querySelectorAll(`${kb.C}, ${hh} .TopRightIcon, ${hh} .CondensedSocialBarInner`);
      return Array.from(bh, (hh => hh.getBoundingClientRect())).filter((hh => hh.width > 0 && hh.height > 0))
    }
    const vB = (0, Vh.memo)((function(hh) {
      let {
        controller: bh,
        status: Bh,
        endsAt: xh,
        bells: kh,
        treeLitAt: Oh,
        rush: vh,
        rushBannerAt: Zh
      } = hh;
      const {
        t: Rh
      } = (0, oh.D)(), [nh, Wh] = (0, Vh.useState)(null);
      return function(hh) {
        (0, Vh.useLayoutEffect)((() => {
          if (!hh) return;
          const bh = document.documentElement;
          let Bh = 0,
            xh = window.innerWidth;
          const Vh = () => {
              hh.style.removeProperty("top");
              const xh = OB(),
                Vh = Array.from(hh.children).filter((hh => hh instanceof HTMLElement && !hB.some((bh => hh.classList.contains(bh))))),
                kh = hh.getBoundingClientRect(),
                Oh = hh => {
                  const bh = kh.left + hh.offsetLeft,
                    Bh = kh.top + hh.offsetTop;
                  return {
                    left: bh,
                    right: bh + hh.offsetWidth,
                    top: Bh,
                    bottom: Bh + hh.offsetHeight
                  }
                },
                vh = Vh.map(Oh);
              let Zh = 0;
              for (let hh = 0; hh < xh.length; hh++) {
                let hh = Zh;
                for (const bh of vh)
                  for (const Bh of xh) {
                    bh.left < Bh.right + kb.w && bh.right > Bh.left - kb.w && bh.top + Zh < Bh.bottom + 4 && bh.bottom + Zh > Bh.top && (hh = Math.max(hh, Math.ceil(Bh.bottom + 4 - bh.top)))
                  }
                if (hh === Zh) break;
                Zh = hh
              }
              Zh > 0 && (hh.style.top = `${hh.getBoundingClientRect().top+Zh}px`);
              const Rh = hh.querySelector(`:scope > .${zb}`),
                nh = Math.max(0, ...[...vh, ...Rh ? [Oh(Rh)] : []].map((hh => hh.bottom - kh.top)));
              (0, Ob.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Bh = Math.max(Bh, Math.ceil(hh.getBoundingClientRect().top + nh)), bh.style.setProperty("--ss-top-bar-bottom", `${Bh}px`))
            },
            kh = () => {
              window.innerWidth !== xh && (xh = window.innerWidth, Bh = 0), Vh()
            };
          Vh();
          const Oh = new ResizeObserver(Vh);
          Oh.observe(hh);
          const vh = kB(Vh),
            Zh = new MutationObserver((hh => {
              hh.some((hh => {
                const bh = hh.target instanceof Element ? hh.target : hh.target.parentElement;
                return !(null !== bh && void 0 !== bh && bh.closest(".SecretSantaClock"))
              })) && Vh()
            }));
          Zh.observe(hh, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Rh = new MutationObserver((hh => {
              hh.some((hh => hh.target instanceof Element && hh.target.classList.contains("Chat"))) && Vh()
            })),
            nh = document.querySelector(".TopLeftElements");
          return nh && Rh.observe(nh, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", kh), () => {
            Oh.disconnect(), vh(), Zh.disconnect(), Rh.disconnect(), window.removeEventListener("resize", kh), bh.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [hh])
      }(nh), (0, jh.jsxs)("div", {
        ref: Wh,
        className: "SecretSantaTop",
        children: [(0, jh.jsxs)(vb.c, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, jh.jsx)(ZB, {
            endsAt: xh,
            rush: vh
          }), Bh && (0, jh.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, jh.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, jh.jsx)(Ph.b, {
                name: "star"
              }), " ", Bh.santaStatusPoints]
            }, Bh.santaStatusPoints), (0, jh.jsx)("span", {
              className: "SecretSantaRank",
              children: Rh("secretSantaHud:rank", {
                rank: Bh.santaStatusRank,
                players: Bh.santaStatusPlayers
              })
            })]
          })]
        }), Bh && (0, jh.jsx)(RB, {
          status: Bh,
          bells: kh,
          treeLitAt: Oh
        }), (0, jh.jsx)(cb, {
          controller: bh
        }), (0, jh.jsx)(Kb, {
          controller: bh
        }), (0, jh.jsx)(Gb, {
          shownAt: Zh
        }), (0, jh.jsx)(Fb, {
          controller: bh
        })]
      })
    }));

    function ZB(hh) {
      let {
        endsAt: bh,
        rush: Bh
      } = hh;
      const xh = (0, Zb.i)(bh);
      return 0 === bh ? (0, jh.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, jh.jsxs)("span", {
        className: vh()("SecretSantaClock", {
          Rush: Bh,
          Urgent: xh <= 30
        }),
        children: [(0, jh.jsx)(Ph.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, jh.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Zb.d)(xh)
        }, Bh ? xh : void 0)]
      })
    }
    const RB = (0, Vh.memo)((function(hh) {
      let {
        status: bh,
        bells: Bh,
        treeLitAt: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)(), kh = Math.min(2, Math.max(0, bh.santaStatusHunters)), Oh = bh.santaStatusScarf, vh = (0, jh.jsx)(pb, {
        scarf: Oh,
        hat: bh.santaStatusHat
      });
      let Zh = (0, jh.jsx)("span", {
        children: db(Vh("secretSantaHud:youWearLook", {
          look: lb
        }), vh)
      });
      if (bh.santaStatusKnown) {
        const hh = bh.santaStatusHatKnown ? db(Vh("secretSantaHud:spottedLook", {
          look: lb
        }), vh) : db(Vh("secretSantaHud:spottedScarf", {
          scarf: lb
        }), (0, jh.jsx)(ib, {
          scarf: Oh
        }));
        Zh = (0, jh.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, jh.jsx)(Ph.b, {
            name: "eye"
          }), " ", hh]
        })
      }
      let Rh = null;
      return 0 !== xh ? Rh = (0, jh.jsx)(yb, {
        litAt: xh,
        hunters: kh
      }) : 0 !== Bh ? Rh = (0, jh.jsx)(Eb, {
        bells: Bh
      }) : kh > 0 && (Rh = (0, jh.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, jh.jsx)(Ph.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Vh(1 === kh ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, jh.jsxs)(vb.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Rh, Zh]
      }, kh)
    }));
    var nB = Bh(4609);
    const oB = [226, 36, 52],
      WB = [246, 250, 255],
      TB = [168, 214, 255],
      HB = [24, 24, 28],
      tB = [44, 44, 50],
      fB = [112, 112, 122],
      XB = [255, 112, 36];

    function KB(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [hh[0], hh[1], hh[2], Bh],
        maxColor: [bh[0], bh[1], bh[2], Bh]
      }, {
        timeFraction: 1,
        minColor: [hh[0], hh[1], hh[2], 0],
        maxColor: [bh[0], bh[1], bh[2], 0]
      }]
    }

    function mB(hh, bh, Bh) {
      let [xh, Vh, kh] = hh;
      return {
        pos1: [xh - bh, Vh, kh - bh],
        pos2: [xh + bh, Vh + Bh, kh + bh]
      }
    }

    function wB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bh = .45 * bh;
      return [{
        texture: "square_particle",
        ...mB(hh, Bh, 1.4 * bh),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * bh,
        maxSize: .34 * bh,
        manualEmitCount: Math.round(26 * bh),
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
        colorGradients: KB(tB, fB, .95),
        hideDist: 48,
        blendMode: nB.b.Standard
      }, {
        texture: "square_particle",
        ...mB(hh, .6 * Bh, 1.2 * bh),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * bh),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [HB[0], HB[1], HB[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [HB[0], HB[1], HB[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: nB.b.Standard
      }, {
        texture: "glint",
        ...mB(hh, .7 * Bh, 1.2 * bh),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * bh),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: KB(XB, oB),
        hideDist: 48,
        blendMode: nB.b.Add
      }]
    }

    function lB(hh, bh) {
      return {
        texture: "glint",
        ...mB(hh, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: bh,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: KB(WB, TB),
        hideDist: 16,
        blendMode: nB.b.Add
      }
    }
    var CB = Bh(87);
    const iB = "harp_pling",
      YB = "cloth1",
      QB = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      LB = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      pB = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      dB = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      IB = "keysJingle",
      JB = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      SB = [.6, 1.35],
      aB = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function NB(hh, bh) {
      return 1 === bh ? hh : {
        ...hh,
        manualEmitCount: Math.max(1, Math.round(hh.manualEmitCount * bh))
      }
    }
    class gB {
      constructor(hh, bh) {
        this.api = hh, this.localPlayerId = bh, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, CB.isMobile)() ? .6 : 1, hh.preloadSounds([iB, IB, YB])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(hh) {
        const bh = this.hint;
        this.hint = hh, "none" !== hh.santaHintState && (bh && bh.santaHintContract === hh.santaHintContract ? null === bh.santaHintScarf && null !== hh.santaHintScarf ? this.play(LB) : null === bh.santaHintHat && null !== hh.santaHintHat && this.play(pB) : this.play(QB))
      }
      receiveStatus(hh) {
        (hh.santaStatusKnown && !this.spotted || hh.santaStatusHatKnown && !this.hatSpotted) && this.play(dB), this.spotted = hh.santaStatusKnown, this.hatSpotted = hh.santaStatusHatKnown;
        const bh = !0 === hh.santaStatusRush;
        if (bh !== this.rush) {
          if (this.rush = bh, bh) {
            const [hh, bh] = SB;
            this.api.playSound(this.localPlayerId, IB, hh, bh), this.play(aB)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, YB, .5, 1.2)
      }
      setBells(hh) {
        this.bells = hh;
        const bh = JB[hh],
          [Bh, xh] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((hh, Vh) => {
          var kh;
          const [Oh, vh] = null !== (kh = bh[Vh]) && void 0 !== kh ? kh : [0, 1], Zh = Math.min(1, Oh * Bh), Rh = vh * xh;
          var nh;
          (0 === Zh && hh.target > 0 && hh.sound && this.stopLater(hh), hh.target = Zh, Zh > 0 && Rh !== hh.rate) && (hh.rate = Rh, null === (nh = hh.sound) || void 0 === nh || nh.rate(Rh))
        }))
      }
      receiveFx(hh) {
        let {
          santaFxKind: bh,
          santaFxAt: Bh
        } = hh;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === bh) Bh && this.burst(wB(Bh));
          else if ("toTunnel" === bh) this.later(300, (() => {
          const [hh, bh, Bh] = this.ahead();
          this.burst([lB([hh, bh - 1, Bh], 36)])
        }));
        else {
          const [hh, bh, Bh] = this.ahead();
          this.burst(wB([hh, bh - .6, Bh], .8))
        }
      }
      frame(hh) {
        const {
          cameraPosition: bh,
          cameraDirection: Bh
        } = hh;
        this.camera[0] = bh[0], this.camera[1] = bh[1], this.camera[2] = bh[2], this.look[0] = Bh[0], this.look[1] = Bh[1], this.look[2] = Bh[2];
        const xh = performance.now(),
          Vh = Math.min(.1, (xh - (this.lastFrameAt || xh)) / 1e3);
        this.lastFrameAt = xh;
        for (const Oh of this.layers) {
          if (0 === Oh.volume && 0 === Oh.target && !Oh.sound) continue;
          Oh.target > 0 && !Oh.sound && (Oh.sound = this.api.playSound(this.localPlayerId, IB, 0, Oh.rate, void 0, !0));
          const hh = (Oh.target > Oh.volume ? 3 : 1.2) * Vh;
          var kh;
          if (Oh.volume = Oh.target > Oh.volume ? Math.min(Oh.target, Oh.volume + hh) : Math.max(Oh.target, Oh.volume - hh), Oh.volume <= 0 && 0 === Oh.target) this.silence(Oh);
          else null === (kh = Oh.sound) || void 0 === kh || kh.setRelativeVolume(Oh.volume)
        }
      }
      dispose() {
        for (const hh of this.timers) window.clearTimeout(hh);
        this.timers.clear();
        for (const hh of this.layers) hh.target = 0, this.silence(hh)
      }
      silence(hh) {
        var bh;
        null === (bh = hh.sound) || void 0 === bh || bh.stop(), hh.sound = null, hh.volume = 0
      }
      stopLater(hh) {
        const bh = hh.sound,
          Bh = window.setTimeout((() => {
            this.timers.delete(Bh), hh.sound === bh && 0 === hh.target && this.silence(hh)
          }), hh.volume / 1.2 * 1e3 + 150);
        this.timers.add(Bh)
      }
      ahead() {
        const [hh, bh, Bh] = this.camera, [xh, Vh, kh] = this.look;
        return [hh + 1.8 * xh, bh + 1.8 * Vh - .35, Bh + 1.8 * kh]
      }
      later(hh, bh) {
        const Bh = window.setTimeout((() => {
          this.timers.delete(Bh), bh()
        }), hh);
        this.timers.add(Bh)
      }
      play(hh) {
        for (const [bh, Bh, xh] of hh) 0 === bh ? this.api.playSound(this.localPlayerId, iB, Bh, xh) : this.later(bh, (() => {
          this.api.playSound(this.localPlayerId, iB, Bh, xh)
        }))
      }
      burst(hh) {
        for (const bh of hh) this.api.playParticleEffect(NB(bh, this.particleShare))
      }
    }
    class FB {
      constructor(hh) {
        this.api = hh, this.wait = null
      }
      QW(hh) {
        const bh = performance.now();
        this.wait = {
          min: hh.santaFlyoverMin,
          max: hh.santaFlyoverMax,
          start: hh.santaFlyoverStart,
          until: bh + hh.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: bh
        }
      }
      frame(hh) {
        const bh = this.wait;
        if (!bh) return;
        const Bh = performance.now(),
          xh = Bh - bh.lastFrameAt;
        bh.lastFrameAt = Bh, Bh > bh.until ? this.wait = null : null !== bh.loadedAt ? (bh.settledFrames = xh <= 60 ? bh.settledFrames + 1 : 0, bh.settledFrames >= 6 && Bh - bh.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : hh && this.isLoaded(bh, hh) && (bh.loadedAt = Bh)
      }
      isLoaded(hh, bh) {
        let {
          min: Bh,
          max: xh,
          start: Vh
        } = hh;
        if (bh[0] < Bh[0] || bh[0] > xh[0] || bh[2] < Bh[2] || bh[2] > xh[2]) return !1;
        const kh = uh.l.KW,
          Oh = hh => hh.map((hh => Math.floor(hh / kh))),
          vh = [Oh(bh), Oh(Vh)],
          [Zh, Rh] = [Oh(Bh), Oh(xh)];
        for (let nh = Zh[0]; nh <= Rh[0]; nh++)
          for (let hh = Zh[1]; hh <= Rh[1]; hh++)
            for (let bh = Zh[2]; bh <= Rh[2]; bh++) {
              if (vh.some((Bh => {
                  let [xh, Vh, kh] = Bh;
                  return (nh - xh) ** 2 + (hh - Vh) ** 2 + (bh - kh) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(nh * kh, hh * kh, bh * kh)) return !1
            }
        return !0
      }
    }
    var sB = Bh(1594);
    class qB {
      constructor(hh) {
        this.api = hh, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var hh, bh, Bh;
        const xh = (0, sB.Jb)().gameRender(),
          Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.backing) && void 0 !== hh ? hh : null === xh || void 0 === xh ? void 0 : xh.canvas,
          kh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.width) && void 0 !== bh ? bh : 0,
          Oh = null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.height) && void 0 !== Bh ? Bh : 0;
        if (kh <= 0 || Oh <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const vh = window.innerWidth / window.innerHeight,
          Zh = function(hh, bh) {
            const Bh = Math.max(hh, bh);
            return Bh < 1400 ? Math.pow(1400 / Bh, .45) : 1
          }(kh, Oh),
          Rh = this.sent;
        if (Rh && Math.abs(vh / Rh.aspect - 1) < .02 && Math.abs(Zh / Rh.tagScale - 1) < .02) return;
        this.sent = {
          aspect: vh,
          tagScale: Zh
        };
        const nh = {
          santaViewAspect: vh,
          santaTagScale: Zh
        };
        this.api.sendMessageToServer("secretSantaView", nh)
      }
    }
    var zB = Bh(66506),
      cB = Bh(66515),
      DB = Bh(4642);
    const jB = [{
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
      eB = (0, Vh.memo)((function() {
        const {
          t: hh
        } = (0, oh.D)();
        return (0, jh.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [jB.map((bh => {
            let {
              icon: Bh,
              title: xh,
              line: Vh,
              points: kh
            } = bh;
            return (0, jh.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, jh.jsx)(vb.c, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, jh.jsx)(Ph.b, {
                  name: Bh
                })
              }), (0, jh.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, jh.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: hh(xh)
                }), (0, jh.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: hh(Vh, {
                    points: kh
                  })
                })]
              })]
            }, xh)
          })), (0, jh.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, jh.jsx)(Ph.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, jh.jsx)("span", {
              children: hh("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      GB = "secretSantaIntroShown";
    class yB {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = hh => {
          this.element = hh, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(hh) {
        this.armedUntil = performance.now() + hh + 3e3
      }
      close() {
        const hh = performance.now();
        this.closable(hh) && this.fadeOut(hh, 1)
      }
      frame(hh) {
        const bh = performance.now(),
          Bh = this.snowAlpha(bh);
        if ("off" === this.stage) {
          if (!(Bh >= 1 && (!hh || bh < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", bh)
        }
        const xh = Math.min(1, (bh - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Bh >= 1) return void this.draw(xh);
          if (!(bh < this.armedUntil)) return Bh > 0 ? void this.draw(xh * Bh) : (this.setStage("off", bh), void this.draw(0));
          this.armedUntil = 0, this.startIntro(bh, xh)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(bh)), this.snowCleared ||= Bh <= 0, !(bh >= this.introUntil || this.snowCleared && Bh > 0)) return void this.draw(xh);
          this.fadeOut(bh, this.drawn)
        }
        const Vh = this.outFrom * (1 - (bh - this.stageAt) / 200);
        Vh <= 0 && this.setStage("off", bh), this.draw(Math.max(0, Vh))
      }
      closable(hh) {
        return "intro" === this.stage && hh - this.stageAt >= 1e3
      }
      setStage(hh, bh) {
        this.stage = hh, this.stageAt = bh, this.drawClosable(!1)
      }
      startIntro(hh, bh) {
        const Bh = this.introCount();
        nh.e.setItem(GB, Bh + 1), this.introUntil = hh + (Bh < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", hh), this.stageAt = hh - 300 * bh
      }
      fadeOut(hh, bh) {
        this.outFrom = Math.max(0, bh), this.setStage("out", hh)
      }
      introCount() {
        var hh;
        return null !== (hh = nh.e.getItem(GB)) && void 0 !== hh ? hh : 0
      }
      snowAlpha(hh) {
        var bh, Bh, xh, Vh;
        (null === (bh = this.fade) || void 0 === bh || !bh.isConnected) && hh - this.fadeLookedAt >= 250 && (this.fadeLookedAt = hh, this.fade = document.querySelector(`[${DB.e}]`));
        const kh = null === (Bh = this.fade) || void 0 === Bh ? void 0 : Bh.style;
        if (!kh || "none" === kh.display) return 0;
        const Oh = null !== (xh = null === (Vh = kh.backgroundColor.match(/\d+/g)) || void 0 === Vh ? void 0 : Vh.slice(0, 3).map(Number)) && void 0 !== xh ? xh : [];
        return 3 === Oh.length && Oh.every((hh => hh >= 200)) && Number(kh.opacity) || 0
      }
      draw(hh) {
        const bh = Math.round(100 * hh) / 100;
        this.element && bh !== this.drawn && (this.drawn = bh, this.element.style.opacity = String(bh), this.element.style.display = bh > 0 ? "flex" : "none")
      }
      drawClosable(hh) {
        this.element && hh !== this.drawnClosable && (this.drawnClosable = hh, this.element.classList.toggle("Closable", hh))
      }
    }
    const PB = (0, Vh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const {
          t: Bh
        } = (0, oh.D)(), {
          isTouchScreen: xh
        } = (0, Zh.m)(["isTouchScreen"]), kh = (0, Rh.w)();
        return (0, Vh.useEffect)((() => {
          const hh = () => {
            bh.close()
          };
          return window.addEventListener("pointerdown", hh, !0), () => {
            window.removeEventListener("pointerdown", hh, !0)
          }
        }), [bh]), (0, jh.jsx)("div", {
          ref: bh.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, jh.jsxs)(vb.c, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, jh.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, jh.jsx)(Ph.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Bh("secretSantaHud:titleName")]
            }), (0, jh.jsx)(eB, {}), !kh && (0, jh.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, jh.jsx)(Ph.b, {
                name: xh ? "hand-back-point-up" : "computer-mouse"
              }), Bh(xh ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      rB = "SecretSantaMode";

    function UB(hh) {
      document.body.classList.toggle("SecretSantaPodium", hh)
    }
    const AB = function(hh, bh, Bh, xh) {
      let {
        localPlayerId: Oh
      } = xh;
      const vh = new ch((() => {
          var hh;
          null === (hh = Wh) || void 0 === hh || hh.wrapStarted()
        })),
        Zh = new yB,
        Rh = [0, 0, 0];
      let nh = null,
        oh = null,
        Wh = null,
        Th = null,
        Hh = null,
        th = null,
        fh = null,
        Xh = null;
      const Kh = hh => {
          nh && null !== hh && hh !== Oh && !Xh && (Xh = {
            target: hh,
            at: performance.now(),
            first: null
          })
        },
        mh = (hh, bh) => {
          Xh = null, vh.pressGift(hh.at, bh)
        },
        wh = (hh, bh, Bh) => {
          const xh = [0, 0, 0];
          Bh && hh.readDrawnPosition(bh.target, xh) ? bh.first ? mh(bh, function(hh, bh, Bh, xh) {
            const Vh = Bh[0] - hh[0],
              kh = Bh[1] - hh[1],
              Oh = Bh[2] - hh[2],
              vh = Math.hypot(Vh, kh, Oh);
            return 0 === vh || xh <= 0 ? {
              distance: vh,
              awaySpeed: 0
            } : {
              distance: vh,
              awaySpeed: (Vh * (Bh[0] - bh[0]) + kh * (Bh[1] - bh[1]) + Oh * (Bh[2] - bh[2])) / vh / xh
            }
          }(Bh, bh.first.pos, xh, (performance.now() - bh.first.at) / 1e3)) : bh.first = {
            pos: xh,
            at: performance.now()
          } : mh(bh, null)
        };
      return {
        onCreate: hh => {
          nh = hh, document.body.classList.add(rB), Wh = new gB(hh, Oh), Th = new zB.c(hh, cB.g), Hh = new FB(hh), th = new qB(hh);
          const bh = new xb(hh, (bh => {
            const Bh = {
              santaGiveTarget: bh
            };
            hh.sendMessageToServer("secretSantaGive", Bh), Kh(bh)
          }));
          fh = bh, oh = (0, kh.U)((0, Vh.createElement)(Vh.Fragment, null, (0, Vh.createElement)(bB, {
            controller: vh
          }), (0, Vh.createElement)(Mh, {
            controller: vh,
            aim: bh
          }), (0, Vh.createElement)(Gh, {
            controller: vh
          }), (0, Vh.createElement)(PB, {
            controller: Zh
          })))
        },
        onClose: () => {
          var hh, bh, Bh, xh, Vh;
          document.body.classList.remove(rB), UB(!1), null === (hh = oh) || void 0 === hh || hh(), oh = null, vh.dispose(), null === (bh = Wh) || void 0 === bh || bh.dispose(), Wh = null, null === (Bh = Th) || void 0 === Bh || Bh.dispose(), Th = null, Hh = null, null === (xh = th) || void 0 === xh || xh.dispose(), th = null, null === (Vh = fh) || void 0 === Vh || Vh.dispose(), fh = null, nh = null
        },
        onPlayerAltAction: (hh, bh, Bh, xh, Vh, kh) => {
          Kh(kh)
        },
        onPlayerAttackEntity: (hh, bh) => {
          Kh(bh)
        },
        onAfterRender: (hh, bh) => {
          var Bh, xh, Vh, kh, oh;
          const th = null !== (Bh = nh) && void 0 !== Bh && Bh.readDrawnPosition(Oh, Rh) ? Rh : null;
          Xh && nh && wh(nh, Xh, th), null === (xh = fh) || void 0 === xh || xh.frame(bh, th, vh.getView().naughtyEndsAt > performance.now()), vh.frame(bh.cameraHeading, th), null === (Vh = Wh) || void 0 === Vh || Vh.frame(bh), null === (kh = Th) || void 0 === kh || kh.onAfterRender(bh.cameraPosition), null === (oh = Hh) || void 0 === oh || oh.frame(th), Zh.frame(vh.getView().shown)
        },
        onReceivedMessageFromServer: (hh, bh) => {
          var Bh;
          if ("secretSantaHint" === hh) vh.receiveHint(bh), null === (Bh = Wh) || void 0 === Bh || Bh.receiveHint(bh);
          else if ("secretSantaStatus" === hh) {
            var xh;
            vh.receiveStatus(bh), null === (xh = Wh) || void 0 === xh || xh.receiveStatus(bh)
          } else if ("secretSantaWrap" === hh) {
            Xh && mh(Xh, null);
            const {
              santaWrapMs: hh,
              santaWrapDone: Bh
            } = bh;
            vh.receiveWrap(hh, Bh)
          } else if ("secretSantaMarket" === hh) {
            var Vh;
            null === (Vh = Wh) || void 0 === Vh || Vh.reset(), vh.receiveMarket(bh)
          } else if ("secretSantaBells" === hh) {
            var kh;
            const {
              santaBellsLevel: hh
            } = bh;
            vh.receiveBells(hh), null === (kh = Wh) || void 0 === kh || kh.setBells(hh)
          } else if ("secretSantaFx" === hh) {
            var Oh;
            const hh = bh;
            "toTunnel" === hh.santaFxKind && vh.snowBlink(), null === (Oh = Wh) || void 0 === Oh || Oh.receiveFx(hh)
          } else if ("secretSantaTip" === hh) vh.tips.QW(bh.santaTipMoment);
          else if ("secretSantaFlyover" === hh) {
            var Rh, oh;
            if (null === (Rh = Hh) || void 0 === Rh || Rh.QW(bh), Zh.receiveFlyover(bh.santaFlyoverWaitMs), Zh.isFirstMatches()) null === (oh = nh) || void 0 === oh || oh.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === hh) {
            const {
              santaPodiumShown: hh
            } = bh;
            var Th;
            if (UB(hh), !hh) null === (Th = th) || void 0 === Th || Th.resend()
          }
        }
      }
    }
  },
  66642: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Vh
    });
    var xh = Bh(133);
    const Vh = (0, xh.jb)([0, 0, -1]),
      kh = [{
        name: "S",
        bearing: (0, xh.jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, xh.jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Vh
      }, {
        name: "W",
        bearing: (0, xh.jb)([1, 0, 0])
      }]
  },
  66646: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      d: () => kh,
      h: () => Oh
    });
    var xh = Bh(66642);

    function Vh(hh, bh, Bh) {
      return [100 * (Bh.mapMaxX - hh) / (Bh.mapMaxX - Bh.mapMinX), 100 * (bh - Bh.mapMinZ) / (Bh.mapMaxZ - Bh.mapMinZ)]
    }

    function kh(hh) {
      return xh.e - hh
    }

    function Oh(hh) {
      let {
        left: bh,
        top: Bh,
        rotation: xh
      } = hh;
      return `rotate(${xh}rad) translate(-${bh}%, -${Bh}%)`
    }
  },
  65985: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => vh,
      k: () => Vh
    });
    const xh = 1 / .6;

    function Vh(hh, bh, Bh) {
      return {
        at: hh,
        colours: [bh, Bh],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kh = {
      kind: "smokePuff"
    };

    function Oh(hh) {
      const [
        [bh, Bh, xh],
        [Vh, kh, Oh]
      ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
        minColor: [bh, Bh, xh, vh],
        maxColor: [Vh, kh, Oh, Zh]
      }, nh = [{
        timeFraction: 0,
        ...Rh
      }];
      return hh.hold && nh.push({
        timeFraction: hh.hold,
        ...Rh
      }), nh.push({
        timeFraction: 1,
        minColor: [bh, Bh, xh, 0],
        maxColor: [Vh, kh, Oh, 0]
      }), nh
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.style = hh, this.capacity = bh, this.half = Bh, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(hh, bh, Bh) {
        var xh;
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bh === this.lastFrame) return !1;
        if (this.lastFrame = Bh, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kh = null !== (xh = this.particles) && void 0 !== xh ? xh : this.make(hh, bh, Bh);
        return kh && (kh.moveTo(bh, this.half), kh.emit(Vh)), !0
      }
      make(hh, bh, Bh) {
        if (Bh - this.failedFrame < this.retryFrames && Bh >= this.failedFrame) return null;
        const Vh = hh.createParticles(function(hh, bh) {
          var Bh, Vh;
          return {
            texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
            capacity: bh,
            minLifeTime: hh.life[0] / xh,
            maxLifeTime: hh.life[1] / xh,
            minEmitPower: hh.power[0] * xh,
            maxEmitPower: hh.power[1] * xh,
            minSize: hh.size[0],
            maxSize: hh.size[1],
            emitRate: 0,
            gravity: [0, hh.lift * xh * xh, 0],
            dir1: [-hh.spread, 1, -hh.spread],
            dir2: [hh.spread, 1, hh.spread],
            colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
              let {
                at: bh,
                colours: [
                  [Bh, xh, Vh],
                  [kh, Oh, vh]
                ],
                alpha: Zh
              } = hh;
              return {
                timeFraction: bh,
                minColor: [Bh, xh, Vh, Zh],
                maxColor: [kh, Oh, vh, Zh]
              }
            }))) : Oh(hh),
            blendMode: hh.blendMode,
            shrinkFrom: hh.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: bh,
          half: this.half
        });
        return Vh.isLive() ? (this.retryFrames = 0, this.particles = Vh, Vh) : (Vh.dispose(), this.failedFrame = Bh, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66506: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(87);
    class Vh {
      constructor(hh, bh) {
        this.api = hh, this.style = bh, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, xh.isMobile)() ? bh.touch : bh.desktop;
        const {
          half: Bh,
          low: Vh,
          high: kh
        } = bh.box;
        this.boxHalfExtents = [Bh, (kh - Vh) / 2, Bh]
      }
      onAfterRender(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Bh = performance.now(),
          xh = 0 === this.lastMs ? 0 : Math.min(Bh - this.lastMs, 250) / 1e3;
        this.lastMs = Bh;
        const {
          half: Vh,
          low: kh,
          high: Oh
        } = this.style.box, vh = Math.hypot(hh[0] - this.last[0], hh[1] - this.last[1], hh[2] - this.last[2]) > Vh;
        if (this.last[0] = hh[0], this.last[1] = hh[1], this.last[2] = hh[2], vh && this.dispose(), (vh || Bh >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Bh + 250, this.roofed = this.hasRoof(hh)), !this.api.particlesEnabled()) return void this.dispose();
        const Zh = this.tier.perS * bh;
        if (this.roofed || Zh <= 0) return void(this.budget = 0);
        const Rh = this.at;
        let nh;
        Rh[0] = hh[0], Rh[1] = hh[1] + (kh + Oh) / 2, Rh[2] = hh[2], this.system ? (this.budget = Math.min(this.budget + Zh * xh, Zh / 4), nh = Math.floor(this.budget), this.budget -= nh) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Rh,
          half: this.boxHalfExtents
        }), nh = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), nh > 0 && (this.system.moveTo(Rh, this.boxHalfExtents), this.system.emit(nh))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var hh;
        null === (hh = this.system) || void 0 === hh || hh.dispose(), this.system = null
      }
      hasRoof(hh) {
        let [bh, Bh, xh] = hh;
        const Vh = Math.floor(bh),
          kh = Math.floor(xh);
        let Oh = 0;
        for (let vh = Math.floor(Bh) + 1; vh <= Math.floor(Bh) + this.style.box.high; vh++)
          if (Oh = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vh, vh, kh)) ? Oh + 1 : 0, Oh >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66515: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      g: () => Zh
    });
    var xh = Bh(4609),
      Vh = Bh(65985);

    function kh(hh, bh, Bh, xh) {
      let [Vh, kh, Oh] = hh;
      return [{
        timeFraction: 0,
        minColor: [Vh, kh, Oh, 0]
      }, {
        timeFraction: Bh,
        minColor: [Vh, kh, Oh, bh]
      }, {
        timeFraction: xh,
        minColor: [Vh, kh, Oh, bh]
      }, {
        timeFraction: 1,
        minColor: [Vh, kh, Oh, 0]
      }]
    }
    const Oh = [8, 12],
      vh = .3,
      Zh = {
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
          minLifeTime: Oh[0] / Vh.e,
          maxLifeTime: Oh[1] / Vh.e,
          minEmitPower: 1.1 * Vh.e * .8,
          maxEmitPower: 1.1 * Vh.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [vh, -1, vh],
          colorGradients: kh([245, 250, 255], .9, .12, .85),
          blendMode: xh.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Rh = [.9, 1.2],
      nh = [.04, .1],
      oh = {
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
          minLifeTime: Rh[0] / Vh.e,
          maxLifeTime: Rh[1] / Vh.e,
          minEmitPower: 14 * Vh.e * .9,
          maxEmitPower: 14 * Vh.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [nh[0], -1, nh[0]],
          dir2: [nh[1], -1, nh[1]],
          colorGradients: kh([190, 210, 235], .6, .08, .9),
          blendMode: xh.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);