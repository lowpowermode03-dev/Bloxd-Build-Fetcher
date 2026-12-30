export const id = 30;
export const ids = [30];
export const modules = {
  43162: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      c: () => Nm,
      d: () => am,
      f: () => pm,
      j: () => bm,
      m: () => sm,
      p: () => Im
    });
    var dm = Um(40010),
      xm = Um(5e3),
      Am = Um(5002),
      Dm = Um(13587),
      Bm = Um(1934),
      Pm = Um(7287),
      Lm = Um(50),
      Fm = Um(65),
      hm = Um(1361);

    function bm() {
      var mm;
      return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
        children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
      })
    }

    function am(mm) {
      var Hm;
      let {
        show: Um
      } = mm;
      (0, Bm.h)(xm.c, (0, xm.D)());
      const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
      return (0, Lm.useEffect)((() => {
        var mm;
        Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
      }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
        showing: Um,
        globallyUniqueKey: "clientGameMenu",
        children: null === Pm || void 0 === Pm ? void 0 : Pm.content
      })
    }
    const km = new Map;

    function Rm(mm) {
      let Hm = km.get(mm);
      return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
    }

    function lm(mm) {
      let {
        placement: Hm = "bottom"
      } = mm;
      const Um = (0, Lm.useRef)(null);
      return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
        ref: Um,
        id: `clientGameHud-${Hm}`,
        style: {
          display: "contents"
        }
      })
    }

    function Im(mm) {
      return (0, Pm.d)(Rm(mm))
    }

    function Nm(mm) {
      let {
        children: Hm,
        placement: Um = "bottom"
      } = mm;
      const dm = Im(Um);
      return dm ? (0, Fm.createPortal)(Hm, dm) : null
    }
    const sm = new Pm.c;

    function pm() {
      const mm = (0, Pm.d)(sm);
      return (0, hm.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === mm ? void 0 : {
          "--top-hud-floor": `${mm}px`
        },
        children: (0, hm.jsx)(lm, {
          placement: "topCentre"
        })
      })
    }
  },
  43075: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => jm,
      h: () => cm,
      i: () => Xm,
      l: () => Qm,
      n: () => qm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(5699),
      Bm = Um(483),
      Pm = Um(4965),
      Lm = Um(7083),
      Fm = Um(17),
      hm = Um(2727),
      bm = Um(25),
      am = Um(2755),
      km = Um(14),
      Rm = Um(2663),
      lm = Um(1867),
      Im = Um(13735),
      Nm = Um(2693),
      sm = Um(1471),
      pm = Um(43083),
      Mm = Um(1361);
    const Km = 7e3;

    function Qm() {
      const {
        loadingOverlayVisible: mm,
        menuStack: Hm
      } = (0, km.l)(["loadingOverlayVisible", "menuStack"]), Um = (0, Lm.f)();
      return mm || Hm.length > 0 || Um
    }

    function qm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um;
      const Am = (0, dm.useRef)({
        card: mm,
        ms: 0
      });
      (0, dm.useEffect)((() => {
        if (Hm || null === mm) return;
        Am.current.card !== mm && (Am.current = {
          card: mm,
          ms: 0
        });
        const Um = Am.current,
          dm = performance.now(),
          Dm = setTimeout((() => {
            xm.current()
          }), Km - Um.ms);
        return () => {
          clearTimeout(Dm), Um.ms += performance.now() - dm
        }
      }), [Hm, mm])
    }
    const cm = (0, dm.memo)((function() {
      const {
        isTouchScreen: mm
      } = (0, km.l)(["isTouchScreen"]), Hm = (0, lm.x)();
      (0, Dm.d)();
      const Um = (0, Pm.n)("showBasicMovementControls"),
        [xm, Lm] = (0, dm.useState)("movement"),
        hm = "movement" === xm,
        am = Hm && !1 !== Um;
      (0, dm.useEffect)((() => {
        "padActions" !== xm || am || Lm("done")
      }), [xm, am]);
      const Rm = Qm();
      qm("done" === xm ? null : xm, Rm, (() => {
        Lm("movement" === xm && (0, lm.n)() ? "padActions" : "done")
      }));
      const Im = bm.f.getItem(Bm.gc) > 2,
        Nm = (!mm || Hm) && hm && !1 !== Um,
        sm = "padActions" === xm && am,
        Km = (0, dm.useRef)(null);
      (0, pm.c)(!Im && !Rm && Nm, Km), (0, pm.c)(!Im && !Rm && sm);
      const cm = !Im && Nm;
      return (0, dm.useEffect)((() => {
        cm && !Rm && Fm.l.Oh("controlsTutorialShown", "movement")
      }), [cm, Rm]), Im ? (0, Mm.jsx)(Zm, {
        showingMovementControls: !1
      }) : (0, Mm.jsxs)(Mm.Fragment, {
        children: [Nm ? (0, Mm.jsxs)("div", {
          ref: Km,
          className: Am()("ControlsTutorialDiv", {
            Covered: Rm
          }),
          children: [(0, Mm.jsx)(Xm, {}), (0, Mm.jsx)(jm, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Mm.jsx)(jm, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, sm && (0, Mm.jsx)(tm, {
          covered: Rm
        }), (0, Mm.jsx)(Zm, {
          showingMovementControls: "done" !== xm
        })]
      })
    }));

    function Xm() {
      const mm = (0, lm.x)();
      return (0, Mm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Mm.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), mm && (0, Mm.jsx)(Rm.e, {
          noaAction: "forward"
        }), !mm && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Mm.jsx)(Rm.e, {
              noaAction: "forward"
            })
          }), (0, Mm.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Mm.jsx)(Rm.e, {
              noaAction: "left"
            }), (0, Mm.jsx)(Rm.e, {
              noaAction: "backward"
            }), (0, Mm.jsx)(Rm.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function tm(mm) {
      let {
        covered: Hm
      } = mm;
      const {
        t: Um
      } = (0, sm.I)(), dm = (0, Pm.n)("useInventory");
      return (0, Mm.jsxs)("div", {
        className: Am()("ControlsTutorialDiv", {
          Covered: Hm
        }),
        children: [(0, Mm.jsx)(jm, {
          header: Um("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== dm && (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Mm.jsx)(jm, {
          header: Um("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function jm(mm) {
      let {
        header: Hm,
        noaAction: Um
      } = mm;
      return (0, Mm.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Mm.jsx)("div", {
          className: "KeyHeader",
          children: Hm
        }), (0, Mm.jsx)(Rm.e, {
          noaAction: Um
        })]
      })
    }

    function Zm(mm) {
      let {
        showingMovementControls: Hm
      } = mm;
      const {
        isTouchScreen: Um
      } = (0, km.l)(["isTouchScreen"]), xm = (0, lm.x)(), Am = (0, Nm.d)("OpenShop"), [Dm, Bm] = (0, dm.useState)(!1), Lm = `SeenShopControls|${(0,am.g)("connectedGame",(mm=>mm.gameNameWithVariation))}`, Rm = () => (!(0, lm.n)() || null !== (0, Im.c)("OpenShop")) && !bm.f.getItem(Lm) && hm.c.get("shopInfo") && !Hm, sm = () => (Bm(!0), bm.f.setItem(Lm, !0), (0, lm.n)() || Fm.l.Oh("showShopTouchTutorial"), setTimeout((() => {
        Bm(!1)
      }), 7e3));
      (0, dm.useEffect)((() => {
        let mm;
        const Hm = Fm.l.subscribe("showShopTutorial", (() => {
          Rm() && (mm = sm())
        }));
        return () => {
          clearTimeout(mm), Fm.l.unsubscribe(Hm)
        }
      }), [Hm]);
      const pm = (0, dm.useRef)();
      return (0, Pm.l)("currencyAmounts", (mm => {
        if (Rm()) {
          let Um = !1;
          const dm = hm.c.get("shopInfo");
          for (const xm in dm) {
            for (const Am in dm[xm].items) {
              var Hm;
              const Dm = dm[xm].items[Am];
              if (void 0 !== Dm.currency && mm[Dm.currency] && Dm.cost <= mm[Dm.currency].amount && (null === (Hm = Dm.hidden) || void 0 === Hm || !Hm)) {
                Um = !0;
                break
              }
            }
            if (Um) break
          }
          Um && (pm.current = sm())
        }
      })), (0, dm.useEffect)((() => () => {
        clearTimeout(pm.current)
      }), [Hm]), !Dm || xm && !Am ? null : (0, Mm.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Um && !xm ? null : (0, Mm.jsx)(jm, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  43147: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      g: () => km,
      i: () => sm,
      j: () => Im,
      k: () => Nm,
      n: () => lm,
      p: () => am
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(43141),
      Bm = Um(17),
      Pm = Um(4943),
      Lm = Um(1556),
      Fm = Um(7033),
      hm = Um(43151),
      bm = Um(1361);

    function am(mm, Hm) {
      const Um = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => (Dm.m.set(mm, Um.current, Hm), () => {
        Dm.m.set(mm, null)
      })), [mm, Hm]), Um
    }
    const km = {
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
      Rm = (0, dm.forwardRef)((function(mm, Hm) {
        let {
          slot: Um,
          canvasZone: xm = !1,
          lit: Dm = !1,
          label: Pm,
          className: Lm,
          children: hm,
          ...am
        } = mm;
        return (0, dm.useEffect)((() => (Bm.l.Oh(Fm.e), Fm.q)), []), (0, bm.jsx)("div", {
          ref: Hm,
          className: Am()("TouchKeyHit", `TouchSlot${Um}`, Lm, {
            CanvasZone: xm
          }),
          ...am,
          children: (0, bm.jsxs)("div", {
            className: Am()("TouchKey", {
              Lit: Dm,
              Labelled: void 0 !== Pm
            }),
            children: [hm, void 0 !== Pm && (0, bm.jsx)("span", {
              className: "TouchKeyLabel",
              children: Pm
            })]
          })
        })
      }));

    function lm(mm, Hm) {
      (0, dm.useEffect)((() => () => {
        Hm.current && (Hm.current = !1, (0, Pm.p)(mm, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Im(mm) {
      const Hm = Hm => Um => {
        (0, Lm.e)(Um.currentTarget, Hm), mm(Hm, Um.nativeEvent)
      };
      return {
        onPointerDown: Hm(!0),
        onPointerUp: Hm(!1),
        onPointerCancel: Hm(!1)
      }
    }

    function Nm(mm, Hm) {
      const Um = (0, dm.useRef)(!1);
      lm(mm, Um);
      const xm = (0, dm.useRef)(null),
        Am = (Hm, dm) => {
          Hm && Um.current && (0, Pm.p)(mm, !1, dm), Um.current = Hm, (0, Pm.p)(mm, Hm, dm)
        },
        Dm = () => {
          Um.current && (xm.current && (0, Lm.e)(xm.current, !1), Am(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, dm.useEffect)((() => {
        Hm || Dm()
      }), [Hm]);
      const Bm = (0, hm.e)(Dm, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: xm,
        handlers: {
          ...Bm,
          ...Im(Am)
        }
      }
    }

    function sm(mm, Hm) {
      return mm.filter((mm => null !== mm)).slice(0, Hm.length).map(((mm, Um) => {
        const xm = Hm[Um];
        return (0, bm.jsx)(dm.Fragment, {
          children: mm.render(xm)
        }, `${mm.id}:${xm}`)
      }))
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  43083: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Bm,
      f: () => Lm
    });
    var dm = Um(50);
    const xm = new Set,
      Am = new Set;

    function Dm() {
      for (const mm of Am) mm()
    }

    function Bm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, dm.useEffect)((() => mm ? function() {
        const mm = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return xm.add(mm), Dm(), () => {
          xm.delete(mm) && Dm()
        }
      }(Hm) : void 0), [mm, Hm]), (0, dm.useEffect)((() => {
        mm && Dm()
      }), [mm, Um])
    }

    function Pm() {
      const mm = [];
      for (const {
          element: Um
        }
        of xm) {
        var Hm;
        if (null === Um) return {
          anywhere: !0,
          boxes: []
        };
        const dm = null === (Hm = Um.current) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect();
        dm && dm.width > 0 && mm.push(dm)
      }
      return {
        anywhere: !1,
        boxes: mm
      }
    }

    function Lm(mm) {
      return Am.add(mm), () => {
        Am.delete(mm)
      }
    }
  },
  43151: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50);
    const xm = new Set;

    function Am(mm) {
      const Hm = new Set(Array.from(mm.touches, (mm => mm.identifier)));
      for (const Um of xm) {
        for (const mm of Um.ids) Hm.has(mm) || Um.ids.delete(mm);
        if (0 === Um.ids.size) {
          xm.delete(Um);
          Um.pressesOnPointerDown && "touchstart" === mm.type && Array.from(mm.changedTouches).some((mm => mm.target instanceof Node && Um.element.contains(mm.target))) || Um.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Bm of ["touchstart", "touchmove"]) window.addEventListener(Bm, Am, {
        capture: !0,
        passive: !0
      });

    function Dm(mm) {
      let {
        pressesOnPointerDown: Hm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = (0, dm.useRef)(mm);
      Um.current = mm;
      const Am = (0, dm.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Hm,
        release: () => {
          Um.current()
        }
      });
      (0, dm.useEffect)((() => {
        const mm = Am.current;
        return () => {
          xm.delete(mm), mm.ids.clear()
        }
      }), []);
      const Dm = mm => {
        const Hm = Am.current;
        for (const Um of Array.from(mm.changedTouches)) Hm.ids.delete(Um.identifier);
        0 === Hm.ids.size && xm.delete(Hm)
      };
      return {
        onTouchStart: mm => {
          const Hm = Am.current;
          Hm.element = mm.currentTarget;
          for (const Um of Array.from(mm.changedTouches)) Um.target instanceof Node && mm.currentTarget.contains(Um.target) && Hm.ids.add(Um.identifier);
          Hm.ids.size > 0 && xm.add(Hm)
        },
        onTouchEnd: Dm,
        onTouchCancel: Dm
      }
    }
  },
  43173: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      g: () => xm,
      k: () => Am
    });
    var dm = Um(50);

    function xm(mm) {
      return Bm(mm, Pm)
    }

    function Am(mm) {
      return Bm(mm, Lm)
    }

    function Dm(mm) {
      return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
    }

    function Bm(mm, Hm) {
      const [, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        if (0 === mm) return;
        const dm = window.setInterval((() => {
          const dm = Hm(mm);
          Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
            endsAt: mm,
            value: dm
          }))
        }), 250);
        return () => {
          window.clearInterval(dm)
        }
      }), [mm, Hm]), Hm(mm)
    }

    function Pm(mm) {
      return (mm - performance.now()) / 1e3
    }

    function Lm(mm) {
      return Math.max(0, Math.ceil(Pm(mm)))
    }
  },
  13735: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      e: () => Pm,
      g: () => Bm
    });
    Um(17);
    var dm = Um(2699),
      xm = Um(1882),
      Am = Um(1867);
    const Dm = mm => {
        var Hm, Um;
        return (0, Am.n)() && null !== (Hm = null === (Um = (0, xm.d)()) || void 0 === Um ? void 0 : Um.getGlyphForNoaAction(mm)) && void 0 !== Hm ? Hm : null
      },
      Bm = "controllerGlyph:",
      Pm = mm => mm.startsWith(Bm);
    Am.b, dm.c, dm.b
  },
  13587: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = null;
    const xm = function(mm) {
        const Hm = {
          cycle: mm,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dm = Hm, () => {
          dm === Hm && (dm = null)
        }
      },
      Am = () => {
        var mm;
        return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
      }
  },
  66643: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => wU
    });
    const dm = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var xm = Um(50),
      Am = Um(5e3),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(14),
      Lm = Um(1867),
      Fm = Um(25),
      hm = Um(1471),
      bm = Um(43075),
      am = Um(1934),
      km = Um(17);
    var Rm = Um(66651),
      lm = Um(66657);
    const Im = 2 * Math.PI * 17;

    function Nm(mm, Hm, Um) {
      const {
        santaMarketMinX: dm,
        santaMarketMinZ: xm,
        santaMarketSize: Am
      } = mm;
      return (0, lm.b)(Hm, Um, {
        mapMinX: dm,
        mapMaxX: dm + Am,
        mapMinZ: xm,
        mapMaxZ: xm + Am
      })
    }

    function sm(mm) {
      const Hm = 100 / 3;
      return [mm % 3 * Hm, Math.floor(mm / 3) * Hm]
    }

    function pm(mm, Hm, Um) {
      return function(mm, Hm, Um, dm, xm) {
        const Am = Um / 3,
          Dm = mm => Math.min(2, Math.max(0, Math.floor(mm / Am)));
        return 3 * Dm(xm - Hm) + 2 - Dm(dm - mm)
      }(mm.santaMarketMinX, mm.santaMarketMinZ, mm.santaMarketSize, Hm, Um)
    }
    const Mm = "secretSantaDistrictEntered",
      Km = "data-here";
    class Qm {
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
      update(mm, Hm, Um, dm, xm) {
        const Am = performance.now(),
          Dm = 100 / mm.santaMarketSize,
          Bm = 4 + .008 * Math.min(1e3, Am - this.lastAt),
          Pm = Math.hypot(Hm - this.lastLeft, Um - this.lastTop) > Bm * Dm;
        this.lastLeft = Hm, this.lastTop = Um, this.lastAt = Am;
        const Lm = Pm ? -1 : this.here,
          Fm = function(mm, Hm, Um, dm, xm) {
            if (mm >= 0) {
              const Hm = 100 / 3,
                [Am, Dm] = sm(mm);
              if (Um >= Am - xm && Um <= Am + Hm + xm && dm >= Dm - xm && dm <= Dm + Hm + xm) return mm
            }
            return Hm
          }(Lm, dm, Hm, Um, 1.5 * Dm);
        if (Fm !== this.here) {
          var hm, bm, am;
          this.here = Fm;
          const Hm = mm.santaMarketDistricts[Fm];
          Lm >= 0 && Am - (null !== (hm = this.bannerAt[Fm]) && void 0 !== hm ? hm : -1 / 0) >= 8e3 ? (this.bannerAt[Fm] = Am, this.bannerSeq++, this.setBanner({
            key: Hm,
            seq: this.bannerSeq,
            at: Am
          })) : (null !== (bm = null === (am = this.getBanner()) || void 0 === am ? void 0 : am.key) && void 0 !== bm ? bm : Hm) !== Hm && this.setBanner(null)
        }
        var km, Rm;
        this.here !== this.drawnHere && (null === (km = this.drawnCell) || void 0 === km || km.removeAttribute(Km), this.drawnCell = xm.querySelector(`[data-district="${this.here}"]`), null === (Rm = this.drawnCell) || void 0 === Rm || Rm.setAttribute(Km, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(mm) {
        null === mm && null === this.banner || (this.banner = mm, km.l.Oh(Mm, mm))
      }
    }

    function qm(mm, Hm) {
      if (!mm || "none" === mm.santaHintState || null === mm.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === mm.santaHintState) return {
        kind: "lost"
      };
      var Um;
      if (null !== mm.santaHintScarf) return {
        kind: "look",
        scarf: mm.santaHintScarf,
        hat: null !== (Um = mm.santaHintHat) && void 0 !== Um ? Um : null
      };
      const dm = null === Hm || void 0 === Hm ? void 0 : Hm.santaMarketDistricts[mm.santaHintDistrict];
      return dm ? {
        kind: "district",
        district: dm
      } : {
        kind: "hunting"
      }
    }
    const cm = {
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
      Xm = ["blend", "clues", "bells", "tree", "coal"],
      tm = "secretSantaGiftedTipNext";
    const jm = "secretSantaTipChanged";
    class Zm {
      constructor() {
        this.shown = null, this.count = 0, this.Jx = null, this.hideTimer = null
      }
      ab(mm) {
        this.clearTimers(), this.Jx = setTimeout((() => {
          var Hm;
          this.Jx = null;
          const {
            tip: Um,
            next: dm
          } = function(mm, Hm) {
            if ("caught" === mm || "coaled" === mm) return {
              tip: mm,
              next: Hm
            };
            const Um = Hm % Xm.length;
            return {
              tip: Xm[Um],
              next: Um + 1
            }
          }(mm, null !== (Hm = Fm.f.getItem(tm)) && void 0 !== Hm ? Hm : 0);
          "gifted" === mm && Fm.f.setItem(tm, dm), this.showNow({
            tip: Um,
            id: ++this.count
          })
        }), 700)
      }
      show(mm) {
        this.clearTimers(), this.showNow({
          tip: mm,
          id: ++this.count
        })
      }
      showNaughty(mm, Hm) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: qm(mm, Hm)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(mm) {
        this.set(mm), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(mm) {
        mm !== this.shown && (this.shown = mm, km.l.Oh(jm, mm))
      }
      clearTimers() {
        this.Jx && (clearTimeout(this.Jx), this.Jx = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Cm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = mm, this.minSpanMs = Hm, this.element = null, this.animation = null
      }
      bind(mm, Hm, Um) {
        this.element = mm, this.run(Hm, Um)
      }
      run(mm) {
        var Hm;
        let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Hm = this.animation) || void 0 === Hm || Hm.cancel(), this.animation = null, !this.element || null === mm) return;
        const dm = Math.max(1, Um, this.minSpanMs),
          xm = dm - Um,
          Am = mm => Math.max(0, Math.min(1, mm / dm));
        this.animation = this.element.animate([this.at(Am(Math.max(0, mm) + xm)), this.at(Am(xm))], {
          duration: Math.max(1, mm),
          fill: "forwards"
        })
      }
    }

    function nm() {
      return new Cm((mm => ({
        opacity: .5 + .5 * mm
      })), 5e3)
    }
    class om {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(mm, Hm, Um) {
        var dm, xm;
        this.forgetOldRoundTrips(mm);
        const Am = mm - this.lastPressAt;
        if (this.lastPressAt = mm, Am < this.quietMs() || this.awaitingTimedOut(mm) || "idle" !== this.state || Um || mm < this.cooldownUntil || null === Hm) return 0;
        const Dm = Math.max(0, Hm.awaySpeed) * ((null !== (dm = this.averageRoundTrip) && void 0 !== dm ? dm : 300) / 1e3);
        return Hm.distance + Dm > 5 ? 0 : (this.state = "predicted", this.predictedAt = mm, 500 + (null !== (xm = this.averageRoundTrip) && void 0 !== xm ? xm : 0))
      }
      ab(mm, Hm, Um) {
        const dm = Hm > 0 || !Um,
          xm = "predicted" === this.state;
        return Um && (this.cooldownUntil = mm + 1e3), dm && xm ? this.learnRoundTrip(mm, mm - this.predictedAt) : dm && this.awaitingTimedOut(mm) && (this.timedOutPressAt = null), Hm > 0 ? (this.state = "confirmed", xm ? null : {
          kind: "start",
          ms: Hm
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Um
        })
      }
      expired(mm) {
        var Hm;
        return !("predicted" !== this.state || mm - this.predictedAt < 1200 + (null !== (Hm = this.averageRoundTrip) && void 0 !== Hm ? Hm : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(mm, mm - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var mm;
        const Hm = this.recentRoundTrips.reduce(((mm, Hm) => {
          let {
            ms: Um
          } = Hm;
          return Math.max(mm, Um)
        }), null !== (mm = this.averageRoundTrip) && void 0 !== mm ? mm : 0);
        return Math.max(300, Hm > 0 ? 1.5 * Hm + 300 : 1e3)
      }
      awaitingTimedOut(mm) {
        return null !== this.timedOutPressAt && mm - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(mm) {
        for (; this.recentRoundTrips.length > 0 && mm - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(mm, Hm) {
        const Um = Math.min(2e3, Math.max(0, Hm));
        this.averageRoundTrip = null === this.averageRoundTrip ? Um : this.averageRoundTrip + .3 * (Um - this.averageRoundTrip), this.recentRoundTrips.push({
          at: mm,
          ms: Um
        })
      }
    }
    const zm = "secretSantaHudChanged",
      Jm = "SecretSantaHudShown",
      um = "SecretSantaMatchOrFinish",
      Tm = "SecretSantaNaughtyLock",
      em = ["Wrapping", "Naughty", "Cancelled"],
      Sm = {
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
    class rm {
      constructor(mm) {
        this.onWrapStart = mm, this.view = Sm, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Cm((mm => ({
          strokeDashoffset: 1 - mm
        }))), this.targetGlow = nm(), this.circleFade = nm(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new om, this.district = new Qm, this.tips = new Zm, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = mm => {
          this.map = mm, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = mm => {
          this.arrow = mm, this.drawnArrow = ""
        }, this.bindCountdown = mm => {
          this.countdown.bind(mm, this.hintMsLeft())
        }, this.bindTargetGlow = mm => {
          this.targetGlow.bind(mm, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = mm => {
          this.circleFade.bind(mm, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = mm => {
          var Hm;
          this.stopRing(), this.ring = mm, this.ringFill = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SecretSantaRingFill")) && void 0 !== Hm ? Hm : null;
          const Um = this.view.naughtyEndsAt - performance.now();
          mm && Um > 0 && this.runRing("Naughty", Um)
        }, this.bindFlash = mm => {
          var Hm;
          null === (Hm = this.flashAnimation) || void 0 === Hm || Hm.cancel(), this.flashAnimation = null, this.flash = mm
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(mm) {
        this.district.reset(), this.tips.clear(), this.Oh({
          ...this.view,
          market: mm,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(mm) {
        mm !== this.view.bells && this.Oh({
          ...this.view,
          bells: mm
        })
      }
      receiveHint(mm) {
        const Hm = this.view.hint,
          Um = gm(this.view.nextHintAt, performance.now() + mm.santaHintNextInMs, 1e3),
          dm = Um > this.view.nextHintAt,
          xm = !Hm || Hm.santaHintContract !== mm.santaHintContract || Hm.santaHintDistrict !== mm.santaHintDistrict || Hm.santaHintCircleX !== mm.santaHintCircleX || Hm.santaHintCircleZ !== mm.santaHintCircleZ,
          Am = "hunting" === mm.santaHintState && (dm || xm) ? this.view.pulse + 1 : this.view.pulse;
        Am !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Oh({
          ...this.view,
          hint: mm,
          nextHintAt: Um,
          pulse: Am
        }), this.restartCountdown()
      }
      receiveStatus(mm) {
        var Hm, Um;
        const dm = performance.now(),
          xm = gm(this.view.endsAt, dm + mm.santaStatusMsLeft),
          Am = mm.santaStatusNaughtyMs > 0 ? gm(this.view.naughtyEndsAt, dm + mm.santaStatusNaughtyMs) : 0,
          Dm = 0 !== Am && 0 === this.view.naughtyEndsAt,
          Bm = null !== (Hm = mm.santaStatusTreeLitInMs) && void 0 !== Hm ? Hm : null,
          Pm = null === Bm ? 0 : gm(this.view.treeLitAt, dm + Bm),
          Lm = !0 === mm.santaStatusRush,
          Fm = Lm && 0 === this.view.rushBannerAt ? dm : this.view.rushBannerAt;
        this.Oh({
          ...this.view,
          status: mm,
          endsAt: xm,
          naughtyEndsAt: Am,
          treeLitAt: Pm,
          rush: Lm,
          rushBannerAt: Fm,
          shown: mm.santaStatusMsLeft > 0
        }), this.scheduleEnd(xm - dm), Dm ? (this.runRing("Naughty", mm.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Am && null !== (Um = this.ring) && void 0 !== Um && Um.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(mm, Hm) {
        if (!this.view.shown) return;
        const Um = this.wrap.press(mm, Hm, this.view.naughtyEndsAt > mm);
        Um > 0 && this.startWrapRing(Math.max(1, Um - (performance.now() - mm)))
      }
      receiveWrap(mm, Hm) {
        const Um = this.wrap.ab(performance.now(), mm, Hm);
        "start" === (null === Um || void 0 === Um ? void 0 : Um.kind) ? this.startWrapRing(Um.ms): "end" === (null === Um || void 0 === Um ? void 0 : Um.kind) && this.endWrapRing(Um.done)
      }
      snowBlink() {
        var mm, Hm, Um;
        null === (mm = this.flashAnimation) || void 0 === mm || mm.cancel();
        this.flashAnimation = null !== (Hm = null === (Um = this.flash) || void 0 === Um ? void 0 : Um.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Hm ? Hm : null
      }
      frame(mm, Hm) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Um,
          hint: dm
        } = this.view;
        if (!this.view.shown || !Um || !Hm || !this.arrow || !this.map) return;
        const [xm, Am] = Nm(Um, Hm[0], Hm[2]), Dm = Math.min(100, Math.max(0, xm)), Bm = Math.min(100, Math.max(0, Am)), Pm = Math.min(95, Math.max(5, Dm)), Lm = Math.min(95, Math.max(5, Bm)), Fm = Math.round(180 * function(mm) {
          return mm - Rm.g
        }(mm) / Math.PI), hm = `${Pm.toFixed(1)}% ${Lm.toFixed(1)}% ${Fm}`;
        hm !== this.drawnArrow && (this.drawnArrow = hm, this.arrow.style.left = `${Pm.toFixed(1)}%`, this.arrow.style.top = `${Lm.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Fm}deg)`), this.district.update(Um, Dm, Bm, pm(Um, Hm[0], Hm[2]), this.map);
        const bm = "hunting" === (null === dm || void 0 === dm ? void 0 : dm.santaHintState) ? dm : null,
          am = null !== bm && function(mm, Hm) {
            let [Um, , dm] = Hm;
            const {
              santaHintCircleX: xm,
              santaHintCircleZ: Am,
              santaHintCircleR: Dm
            } = mm;
            return null !== xm && null !== Am && Dm > 0 && Math.hypot(Um - xm, dm - Am) <= Dm
          }(bm, Hm);
        am !== this.drawnInCircle && (this.drawnInCircle = am, this.map.toggleAttribute("data-in-circle", am))
      }
      dispose() {
        var mm;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(um), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (mm = this.flashAnimation) || void 0 === mm || mm.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Jm, Tm), this.view = Sm
      }
      Oh(mm) {
        this.view = mm, document.body.classList.toggle(Jm, mm.shown), document.body.classList.toggle(Tm, mm.shown && 0 !== mm.naughtyEndsAt), mm.shown && (this.clearFinishEnd(), document.body.classList.add(um)), km.l.Oh(zm, mm, !0)
      }
      scheduleEnd(mm) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Oh({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(um)
          }), 13e3)
        }), mm)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var mm;
        return "hunting" === (null === (mm = this.view.hint) || void 0 === mm ? void 0 : mm.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const mm = this.hintMsLeft();
        this.countdown.run(mm), this.targetGlow.run(mm, this.targetFadeMs()), this.circleFade.run(mm, this.targetFadeMs())
      }
      runRing(mm, Hm) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(mm);
        const [Um, dm] = "Wrapping" === mm ? [Im, 0] : [0, Im], xm = [{
          strokeDashoffset: Um
        }, {
          strokeDashoffset: dm
        }], Am = this.ringFill.animate(xm, {
          duration: Hm,
          fill: "forwards"
        });
        this.ringAnimation = Am, "Naughty" === mm && (Am.onfinish = () => {
          this.ringAnimation === Am && this.stopRing()
        })
      }
      startWrapRing(mm) {
        this.runRing("Wrapping", mm), this.onWrapStart()
      }
      endWrapRing(mm) {
        const Hm = this.ring;
        if (null === Hm || void 0 === Hm || !Hm.classList.contains("Wrapping")) return;
        var Um, dm;
        mm ? null === (Um = this.ringAnimation) || void 0 === Um || Um.finish() : null === (dm = this.ringAnimation) || void 0 === dm || dm.pause();
        Hm.classList.toggle("Cancelled", !mm);
        const xm = Hm.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: mm ? 1.6 : .8
        }], {
          duration: mm ? 350 : 300,
          easing: mm ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = xm, xm.onfinish = () => {
          this.ringEndAnimation === xm && this.stopRing()
        }
      }
      stopRing() {
        var mm, Hm, Um;
        null === (mm = this.ringAnimation) || void 0 === mm || mm.cancel(), null === (Hm = this.ringEndAnimation) || void 0 === Hm || Hm.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Um = this.ring) || void 0 === Um || Um.classList.remove(...em)
      }
    }

    function gm(mm, Hm) {
      return 0 === mm || Hm - mm > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Hm : Math.min(mm, Hm)
    }
    var ym = Um(1361);
    const Em = "secretSantaControlsShown",
      Vm = (0, xm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const {
          isTouchScreen: Um
        } = (0, Pm.l)(["isTouchScreen"]), dm = (0, Lm.x)(), {
          t: Am
        } = (0, hm.I)(), Dm = (0, am.h)(zm, Hm.getView()).shown, km = (0, bm.l)(), [Rm] = (0, xm.useState)((() => {
          var mm;
          return null !== (mm = Fm.f.getItem(Em)) && void 0 !== mm ? mm : 0
        })), [lm, Im] = (0, xm.useState)(Rm >= 2), [Nm, sm] = (0, xm.useState)(!1), pm = (0, xm.useRef)(!1), Mm = Um && !dm, Km = !lm && Nm && Dm && !Mm;
        return (0, xm.useEffect)((() => {
          if (!Dm || Nm || lm) return;
          const mm = setTimeout((() => {
            sm(!0)
          }), 16500);
          return () => {
            clearTimeout(mm)
          }
        }), [Dm, Nm, lm]), (0, xm.useEffect)((() => {
          !Km || km || pm.current || (pm.current = !0, Fm.f.setItem(Em, Rm + 1))
        }), [Km, km, Rm]), (0, xm.useEffect)((() => {
          !lm && Nm && Dm && Mm && (Hm.tips.show("give"), Fm.f.setItem(Em, Rm + 1), Im(!0))
        }), [lm, Nm, Dm, Mm, Hm, Rm]), (0, bm.n)(Km ? "secretSanta" : null, km, (() => {
          Im(!0)
        })), Km ? (0, ym.jsxs)("div", {
          className: Bm()("ControlsTutorialDiv", {
            Covered: km
          }),
          children: [(0, ym.jsx)(bm.i, {}), (0, ym.jsx)(bm.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, ym.jsx)(bm.e, {
            header: Am("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), dm && (0, ym.jsx)(bm.e, {
            header: Am("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Wm = Um(65),
      Om = Um(1844),
      fm = Um(43147),
      Gm = Um(7033);

    function wm() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ym = (0, xm.memo)((function(mm) {
      let {
        controller: Hm,
        aim: Um
      } = mm;
      const dm = (0, am.h)(zm, Hm.getView()).shown,
        {
          clientEscMenuOptions: Am
        } = (0, Pm.l)(["clientEscMenuOptions"]),
        Dm = Am.touchActionButtons ? fm.g.Context : fm.g.Primary,
        [Bm, Lm] = (0, xm.useState)(wm);
      return (0, am.e)(Gm.e, (() => {
        Lm(wm())
      })), dm && null !== Bm && void 0 !== Bm && Bm.isConnected ? (0, Wm.createPortal)((0, ym.jsx)(im, {
        aim: Um,
        slot: Dm
      }, Dm), Bm) : null
    }));

    function im(mm) {
      let {
        aim: Hm,
        slot: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, ym.jsx)(fm.e, {
        ref: Hm.bindKey,
        slot: Um,
        className: "SecretSantaGiveKey",
        label: dm("secretSantaHud:giveKey"),
        ...(0, fm.j)((mm => {
          mm && Hm.press()
        })),
        children: (0, ym.jsx)(Om.d, {
          name: "gift"
        })
      })
    }
    var mH = Um(911);

    function HH(mm, Hm, Um) {
      const dm = Um[0] - mm[0],
        xm = Um[2] - mm[2],
        Am = Math.hypot(Hm[0], Hm[2]);
      let Dm = mm[1];
      const Bm = Am > 0 ? (dm * Hm[0] + xm * Hm[2]) / Am : 0;
      Bm > 0 && (Dm += Hm[1] / Am * Bm), Dm = Math.max(Um[1], Math.min(Um[1] + 1.8, Dm));
      const Pm = [dm, Dm - mm[1], xm],
        Lm = Math.hypot(Pm[0], Pm[1], Pm[2]),
        Fm = Math.hypot(Hm[0], Hm[1], Hm[2]);
      if (0 === Lm || 0 === Fm) return 0;
      const hm = (Pm[0] * Hm[0] + Pm[1] * Hm[1] + Pm[2] * Hm[2]) / (Lm * Fm);
      return 180 * Math.acos(Math.max(-1, Math.min(1, hm))) / Math.PI
    }
    const UH = [1, .82, .3],
      dH = mH.h.Rk * mH.h.playerEyeToHeightRatio;
    class xH {
      constructor(mm, Hm) {
        this.api = mm, this.give = Hm, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = mm => {
          this.key = mm, this.shownCheckedAt = -1 / 0, mm || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(mm, Hm, Um) {
        this.refreshShown();
        const dm = this.shown && Hm && !Um ? this.Mk(mm, Hm) : null;
        this.setPicked(dm), null !== dm && this.drawRing(dm)
      }
      press() {
        const mm = performance.now();
        null === this.picked || mm - this.lastSentAt < 300 || (this.lastSentAt = mm, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const mm = performance.now();
        if (mm - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = mm;
          const Hm = this.key;
          this.setShown(null !== Hm && null !== Hm.offsetParent && "visible" === getComputedStyle(Hm).visibility)
        }
      }
      setShown(mm) {
        mm !== this.shown && (this.shown = mm, document.body.classList.toggle("SecretSantaGiveKeyOn", mm))
      }
      Mk(mm, Hm) {
        const {
          api: Um,
          drawn: dm,
          eye: xm
        } = this;
        return xm[0] = Hm[0], xm[1] = Hm[1] + dH, xm[2] = Hm[2], this.candidates.length = 0, Um.forEachEntity((Am => {
            if (Um.isLocalPlayer(Am) || !Um.isEntityInteractable(Am) || !Um.isEntityDrawn(Am) || !Um.readDrawnPosition(Am, dm)) return;
            const Dm = Math.hypot(dm[0] - Hm[0], dm[1] - Hm[1], dm[2] - Hm[2]);
            if (Dm > 5 || HH(xm, mm.cameraDirection, dm) > 90) return;
            const Bm = this.feet[this.candidates.length] ??= [0, 0, 0];
            Bm[0] = dm[0], Bm[1] = dm[1], Bm[2] = dm[2], this.candidates.push({
              id: Am,
              feet: Bm,
              distance: Dm
            })
          })),
          function(mm, Hm, Um, dm) {
            var xm, Am;
            let Dm = null,
              Bm = 1 / 0;
            for (const Pm of Um) {
              const Um = HH(mm, Hm, Pm.feet);
              Um > 20 || (Um < Bm || Um === Bm && null !== Dm && Pm.distance < Dm.distance) && dm(Pm) && (Dm = Pm, Bm = Um)
            }
            return null !== (xm = null === (Am = Dm) || void 0 === Am ? void 0 : Am.id) && void 0 !== xm ? xm : null
          }(mm.cameraPosition, mm.cameraDirection, this.candidates, (mm => this.canSee(xm, mm.feet)))
      }
      canSee(mm, Hm) {
        const {
          api: Um
        } = this, dm = Hm[0] - mm[0], xm = Hm[1] + 1.2 - mm[1], Am = Hm[2] - mm[2], Dm = Math.ceil(Math.hypot(dm, xm, Am) / .25);
        for (let Bm = 1; Bm < Dm; Bm++) {
          const Hm = Bm / Dm;
          if (Um.isSolidToPlayerBlockId(Um.getBlockId(Math.floor(mm[0] + dm * Hm), Math.floor(mm[1] + xm * Hm), Math.floor(mm[2] + Am * Hm)))) return !1
        }
        return !0
      }
      setPicked(mm) {
        var Hm, Um;
        mm !== this.picked && (this.picked = mm, null === (Hm = this.key) || void 0 === Hm || null === (Um = Hm.firstElementChild) || void 0 === Um || Um.classList.toggle("Lit", null !== mm), null === mm && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(mm) {
        const {
          anchor: Hm
        } = this;
        if (!this.api.readDrawnPosition(mm, Hm)) return;
        Hm[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const mm = [],
            Hm = [];
          for (let Um = 0; Um < 40; Um++) {
            const dm = Um / 40 * Math.PI * 2,
              [xm, Am] = [Math.cos(dm), Math.sin(dm)];
            mm.push(.48 * xm, 0, .48 * Am, .66 * xm, 0, .66 * Am);
            const [Dm, Bm] = [2 * Um, 2 * Um + 1], [Pm, Lm] = [(Um + 1) % 40 * 2, (Um + 1) % 40 * 2 + 1];
            Hm.push(Dm, Bm, Lm, Dm, Lm, Pm, Dm, Lm, Bm, Dm, Pm, Lm)
          }
          return {
            positions: mm,
            indices: Hm
          }
        }(), {
          rgb: UH,
          alpha: .9
        }, Hm));
        const Um = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Um, this.ringScale[2] = Um, this.api.setGameMesh(this.ring, {
          anchor: Hm,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var AH = Um(43162),
      DH = Um(7279),
      BH = Um(1373),
      PH = Um(1544),
      LH = Um(43173);
    const FH = (0, xm.memo)((function(mm) {
      let {
        controller: Hm,
        naughtyEndsAt: Um
      } = mm;
      return (0, ym.jsxs)("div", {
        ref: Hm.bindRing,
        className: "SecretSantaRing",
        children: [(0, ym.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, ym.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, ym.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Im,
              strokeDashoffset: Im
            }
          })]
        }), Um > 0 && (0, ym.jsx)(hH, {
          endsAt: Um
        })]
      })
    }));

    function hH(mm) {
      let {
        endsAt: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)(), dm = (0, LH.k)(Hm);
      return dm <= 0 ? null : (0, ym.jsxs)(PH.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, ym.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, ym.jsx)(Om.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Um("secretSantaHud:naughty")]
        }), (0, ym.jsx)("span", {
          children: Um("secretSantaHud:naughtyWait", {
            seconds: dm
          })
        })]
      })
    }
    const bH = "user-magnifying-glass",
      aH = "eyes",
      kH = "tree-christmas",
      RH = {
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

    function lH(mm) {
      return mm && RH[mm] || "snowflake"
    }
    const IH = "SecretSantaDistrictBanner",
      NH = {
        animationDuration: "2200ms"
      },
      sH = (0, xm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const {
          t: Um
        } = (0, hm.I)(), dm = (0, am.h)(Mm, Hm.district.getBanner()), [Am, Dm] = (0, xm.useState)(null), Pm = function(mm) {
          const [Hm, Um] = (0, xm.useState)(-1);
          return (0, xm.useEffect)((() => {
            if (!mm) return;
            const {
              seq: Hm,
              element: dm
            } = mm, xm = () => {
              const mm = null === dm.nextElementSibling;
              return mm && Um(Hm), mm
            };
            if (xm() || !dm.parentElement) return;
            const Am = new MutationObserver((() => {
              xm() && Am.disconnect()
            }));
            return Am.observe(dm.parentElement, {
              childList: !0
            }), () => {
              Am.disconnect()
            }
          }), [mm]), Hm
        }(Am);
        return dm && dm.seq !== Pm ? (0, ym.jsxs)(PH.d, {
          level: 3,
          surface: "hud",
          className: Bm()(IH, `District-${dm.key}`),
          style: NH,
          onAnimationEnd: mm => {
            mm.target === mm.currentTarget && Dm({
              seq: dm.seq,
              element: mm.currentTarget
            })
          },
          children: [(0, ym.jsx)(PH.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, ym.jsx)(Om.d, {
              name: lH(dm.key)
            })
          }), Um(`secretSantaHud:district_${dm.key}`)]
        }, dm.seq) : null
      }));
    var pH = Um(2755),
      MH = Um(1526);
    const KH = "\x01",
      QH = "\x02";

    function qH(mm) {
      let {
        scarf: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaScarf", `Scarf-${Hm}`, Um),
        children: [(0, ym.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), dm(`secretSantaHud:scarfName_${Hm}`)]
      })
    }
    const cH = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function vH(mm) {
      let {
        hat: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaHat", `Hat-${Hm}`, Um),
        children: [(0, ym.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: cH[Hm],
          alt: "",
          draggable: !1
        }), dm(`secretSantaHud:hatName_${Hm}`)]
      })
    }

    function XH(mm) {
      let {
        district: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaDistrictName", void 0 !== Hm && `District-${Hm}`, Um),
        children: [(0, ym.jsx)(Om.d, {
          name: lH(Hm)
        }), " ", void 0 !== Hm ? dm(`secretSantaHud:district_${Hm}`) : "?"]
      })
    }

    function tH(mm) {
      let {
        scarf: Hm,
        hat: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, ym.jsx)(ym.Fragment, {
        children: jH(dm("secretSantaHud:lookName", {
          scarf: KH,
          hat: QH
        }), (0, ym.jsx)(qH, {
          scarf: Hm
        }), (0, ym.jsx)(vH, {
          hat: Um
        }))
      })
    }

    function jH(mm) {
      for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
      const Am = [];
      return mm.split(KH).forEach(((mm, Hm) => {
        Hm > 0 && Am.push(Um[0]), mm.split(QH).forEach(((mm, Hm) => {
          Hm > 0 && Am.push(Um[1]), Am.push(mm)
        }))
      })), Am.map(((mm, Hm) => (0, ym.jsx)(xm.Fragment, {
        children: mm
      }, Hm)))
    }
    const ZH = {
        circle: {
          icon: bH,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: bH,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: kH,
          text: "secretSantaHud:targetLit"
        }
      },
      CH = (0, xm.memo)((function(mm) {
        var Hm, Um, dm;
        let {
          controller: Am,
          market: Dm,
          hint: Pm,
          nextHintAt: Lm,
          pulse: Fm,
          rush: bm
        } = mm;
        const {
          t: am
        } = (0, hm.I)(), km = (0, pH.h)("hiddenPlayerNames"), Rm = null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintState) && void 0 !== Hm ? Hm : "none", lm = null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintTargetName) && void 0 !== Um ? Um : null, Im = null !== lm && (0, ym.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, MH.f)(lm, km)
        }), Nm = "hunting" === Rm && null !== Pm, sm = Nm && !0 === Pm.santaHintTreeLit, pm = function(mm, Hm) {
          const [Um, dm] = (0, xm.useState)(null);
          Hm && (null === Um || void 0 === Um ? void 0 : Um.contract) !== mm && dm({
            contract: mm,
            until: performance.now() + 1e4
          });
          const Am = (null === Um || void 0 === Um ? void 0 : Um.contract) === mm ? Um.until : 0,
            Dm = (0, LH.k)(Am);
          0 !== Am && 0 === Dm && dm({
            contract: mm,
            until: 0
          });
          return Hm && Dm > 0
        }(null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintContract) && void 0 !== dm ? dm : 0, Nm && Pm.santaHintCircleR > 0 && !sm && !bm), Mm = Nm && !0 === Pm.santaHintCatchUp, Km = qm(Pm, Dm);
        let Qm, cm = `${Rm}-${null!==lm&&void 0!==lm?lm:""}`;
        if ("noGiftee" === Km.kind) Qm = am("secretSantaHud:finding");
        else if ("lost" === Km.kind) Qm = (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(Om.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", jH(am("secretSantaHud:lostLine", {
            name: KH
          }), Im)]
        });
        else if ("look" === Km.kind) {
          var Xm;
          cm += `-scarf-${Km.scarf}-${null!==(Xm=Km.hat)&&void 0!==Xm?Xm:""}`, Qm = jH(am("secretSantaHud:lookingFor", {
            name: KH,
            clue: QH
          }), Im, (0, ym.jsx)(oH, {
            scarf: Km.scarf,
            hat: Km.hat
          }))
        } else {
          const mm = "district" === Km.kind ? Km.district : void 0;
          cm += `-district-${null!==mm&&void 0!==mm?mm:"?"}`, Qm = jH(am("secretSantaHud:findIn", {
            name: KH,
            district: QH
          }), Im, (0, ym.jsx)(XH, {
            district: mm,
            className: "SecretSantaClueChip"
          }))
        }
        const [tm, jm] = (0, xm.useState)({
          key: cm,
          pulse: Fm
        });
        tm.key !== cm && jm({
          key: cm,
          pulse: Fm
        });
        const Zm = tm.key === cm && Fm !== tm.pulse;
        return (0, ym.jsxs)(PH.d, {
          level: 3,
          surface: "hud",
          className: Bm()("SecretSantaTarget", `State-${Rm}`),
          children: [Qm, "hunting" === Rm && (0, ym.jsxs)(ym.Fragment, {
            children: [(0, ym.jsx)(nH, {
              controller: Am,
              nextHintAt: Lm,
              note: sm ? "lit" : pm ? Mm ? "catchUp" : "circle" : null
            }), Zm && (0, ym.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Fm)]
          })]
        }, cm)
      }));

    function nH(mm) {
      let {
        controller: Hm,
        nextHintAt: Um,
        note: dm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = (0, LH.k)(Um), [Bm, Pm] = (0, xm.useState)(null), [Lm, Fm] = (0, xm.useState)(null);
      (0, xm.useLayoutEffect)((() => {
        if (!Bm) return;
        const mm = () => {
          const mm = Bm.offsetWidth,
            Hm = Bm.offsetHeight;
          Fm((Um => Um && Um.width === mm && Um.height === Hm ? Um : {
            width: mm,
            height: Hm
          }))
        };
        mm();
        const Hm = new ResizeObserver(mm);
        return Hm.observe(Bm), () => {
          Hm.disconnect()
        }
      }), [Bm]);
      return (0, ym.jsxs)(ym.Fragment, {
        children: [(0, ym.jsx)("div", {
          ref: Pm,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Lm && Lm.width > 8 && Lm.height > 8 && (0, ym.jsx)("svg", {
            viewBox: `0 0 ${Lm.width} ${Lm.height}`,
            children: (0, ym.jsx)("path", {
              ref: Hm.bindCountdown,
              d: `M${Lm.width/2} 2H${Lm.width-2}V${Lm.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === dm ? (0, ym.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, ym.jsx)(Om.d, {
            name: "arrows-rotate"
          }), " ", Am("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Dm)
          })]
        }) : (0, ym.jsx)(zH, {
          kind: dm
        }, dm)]
      })
    }

    function oH(mm) {
      let {
        scarf: Hm,
        hat: Um
      } = mm;
      return (0, ym.jsxs)(ym.Fragment, {
        children: [(0, ym.jsx)(qH, {
          scarf: Hm,
          className: "SecretSantaClueChip"
        }), null !== Um && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, ym.jsx)(vH, {
            hat: Um,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function zH(mm) {
      let {
        kind: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)(), {
        icon: dm,
        text: xm
      } = ZH[Hm];
      return (0, ym.jsxs)("div", {
        className: Bm()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Hm}`),
        children: [(0, ym.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, ym.jsx)(Om.d, {
            name: dm
          })
        }), " ", Um(xm)]
      })
    }
    const JH = "SecretSantaTip",
      uH = (0, xm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const {
          t: Um
        } = (0, hm.I)(), dm = (0, am.h)(jm, Hm.tips.getShown());
        return dm ? (0, ym.jsxs)(PH.d, {
          level: 3,
          surface: "panel",
          className: Bm()(JH, {
            Naughty: "naughty" === dm.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, ym.jsx)(PH.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, ym.jsx)(Om.d, {
              name: cm[dm.tip]
            })
          }), (0, ym.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === dm.tip ? (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Um("secretSantaHud:naughty")
              }), (0, ym.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, ym.jsx)(TH, {
                  clue: dm.clue
                })
              }), (0, ym.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Um("secretSantaHud:naughtyRule")
              })]
            }) : (0, ym.jsxs)(ym.Fragment, {
              children: [(0, ym.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, ym.jsx)(Om.d, {
                  name: "lightbulb"
                }), " ", Um("secretSantaHud:tipTitle")]
              }), (0, ym.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Um(`secretSantaHud:tip_${dm.tip}`)
              })]
            })
          })]
        }, dm.id) : null
      }));

    function TH(mm) {
      let {
        clue: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)();
      switch (Hm.kind) {
        case "look":
          return (0, ym.jsx)(ym.Fragment, {
            children: jH(Um("secretSantaHud:naughtyLook", {
              clue: KH
            }), null === Hm.hat ? (0, ym.jsx)(qH, {
              scarf: Hm.scarf
            }) : (0, ym.jsx)(tH, {
              scarf: Hm.scarf,
              hat: Hm.hat
            }))
          });
        case "district":
          return (0, ym.jsx)(ym.Fragment, {
            children: jH(Um("secretSantaHud:naughtyDistrict", {
              district: KH
            }), (0, ym.jsx)(XH, {
              district: Hm.district
            }))
          });
        case "hunting":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return Hm
      }
    }
    var eH = Um(2663);
    const SH = "SecretSantaNextStep",
      rH = (0, xm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const {
          status: Um,
          hint: dm,
          market: xm,
          bells: Am
        } = (0, am.h)(zm, Hm.getView()), Dm = function(mm, Hm, Um, dm) {
          if (!0 !== (null === mm || void 0 === mm ? void 0 : mm.santaStatusFirstMatch)) return null;
          if (0 !== dm) return {
            kind: "santaClose"
          };
          if ("lost" === (null === Hm || void 0 === Hm ? void 0 : Hm.santaHintState)) return {
            kind: "lost"
          };
          if (!Hm || "hunting" !== Hm.santaHintState || null === Hm.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== Hm.santaHintScarf) return {
            kind: "look",
            scarf: Hm.santaHintScarf
          };
          const xm = null === Um || void 0 === Um ? void 0 : Um.santaMarketDistricts[Hm.santaHintDistrict];
          return xm ? {
            kind: "district",
            district: xm
          } : {
            kind: "blend"
          }
        }(Um, dm, xm, Am);
        return Dm ? (0, ym.jsxs)(PH.d, {
          level: 3,
          surface: "hud",
          className: Bm()(SH, {
            Danger: "santaClose" === Dm.kind
          }),
          children: [(0, ym.jsx)(Om.d, {
            name: "santaClose" === Dm.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, ym.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, ym.jsx)(gH, {
              step: Dm
            })
          })]
        }) : null
      }));

    function gH(mm) {
      let {
        step: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)(), {
        isTouchScreen: dm
      } = (0, Pm.l)(["isTouchScreen"]), xm = (0, Lm.x)();
      switch (Hm.kind) {
        case "santaClose":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:stepLost")
          });
        case "district":
          return (0, ym.jsx)(ym.Fragment, {
            children: jH(Um("secretSantaHud:stepDistrict", {
              district: KH
            }), (0, ym.jsxs)("span", {
              className: Bm()("SecretSantaDistrictName", `District-${Hm.district}`),
              children: [(0, ym.jsx)(Om.d, {
                name: lH(Hm.district)
              }), " ", Um(`secretSantaHud:district_${Hm.district}`)]
            }))
          });
        case "look":
          return dm && !xm ? (0, ym.jsx)(ym.Fragment, {
            children: jH(Um("secretSantaHud:stepLookTouch", {
              clue: KH,
              give: Um("secretSantaHud:giveKey")
            }), (0, ym.jsx)(qH, {
              scarf: Hm.scarf
            }))
          }) : (0, ym.jsx)(ym.Fragment, {
            children: jH(Um("secretSantaHud:stepLookKey", {
              clue: KH,
              key: QH
            }), (0, ym.jsx)(qH, {
              scarf: Hm.scarf
            }), (0, ym.jsx)(eH.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, ym.jsx)(ym.Fragment, {
            children: Um("secretSantaHud:stepBlend")
          });
        default:
          return Hm
      }
    }
    const yH = "SecretSantaRushBanner",
      EH = {
        animationDuration: "4500ms"
      },
      VH = (0, xm.memo)((function(mm) {
        let {
          shownAt: Hm
        } = mm;
        const {
          t: Um
        } = (0, hm.I)(), dm = (0, LH.k)(0 === Hm ? 0 : Hm + 4500);
        return 0 === Hm || 0 === dm ? null : (0, ym.jsxs)(PH.d, {
          level: 3,
          className: yH,
          style: EH,
          children: [(0, ym.jsx)(PH.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, ym.jsx)(Om.d, {
              name: "bells"
            })
          }), (0, ym.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, ym.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Um("secretSantaHud:rushTitle")
            }), (0, ym.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Um("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function WH(mm) {
      let {
        litAt: Hm,
        hunters: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = (0, LH.k)(Hm);
      return (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: xm <= 0
        }),
        children: [(0, ym.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, ym.jsx)(Om.d, {
            name: kH
          })
        }), " ", xm > 0 ? dm("secretSantaHud:treeLightsOn", {
          seconds: xm
        }) : dm(Um > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function OH(mm) {
      let {
        on: Hm
      } = mm;
      return (0, ym.jsx)("span", {
        className: Bm()("SecretSantaTreeLightString", {
          On: Hm
        }),
        "aria-hidden": "true"
      })
    }
    const fH = (0, xm.memo)((function(mm) {
      var Hm, Um;
      let {
        controller: xm,
        market: Am,
        hint: Dm,
        pulse: Pm,
        treeLightsOn: Lm,
        santaDistricts: Fm
      } = mm;
      const {
        t: bm
      } = (0, hm.I)(), am = null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.santaHintState) && void 0 !== Hm ? Hm : "none", km = "hunting" === am && Dm ? Dm.santaHintDistrict : -1, Rm = null !== (Um = null === Am || void 0 === Am ? void 0 : Am.santaMarketDistricts) && void 0 !== Um ? Um : dm, lm = "hunting" === am && Am && Dm ? function(mm, Hm) {
        const {
          santaHintCircleX: Um,
          santaHintCircleZ: dm,
          santaHintCircleR: xm,
          santaHintContract: Am
        } = Hm;
        if (null === Um || null === dm || xm <= 0) return null;
        const [Dm, Bm] = Nm(mm, Um, dm), Pm = 200 * xm / mm.santaMarketSize, Lm = wH(Dm), Fm = Math.sqrt(Math.max(0, (Pm / 2) ** 2 - (Lm - Dm) ** 2)), hm = wH(Bm - Fm >= 9 ? Bm - Fm : Bm + Fm);
        return {
          left: Dm,
          top: Bm,
          size: Pm,
          contract: Am,
          badgeLeft: Lm,
          badgeTop: hm
        }
      }(Am, Dm) : null;
      return (0, ym.jsxs)(PH.d, {
        level: 3,
        ref: xm.bindMap,
        className: Bm()("SecretSantaMinimap", `State-${am}`, {
          WithCircle: null !== lm
        }),
        children: [(0, ym.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, ym.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Rm.map(((mm, Hm) => (0, ym.jsxs)("div", {
            className: Bm()("SecretSantaDistrict", `District-${mm}`, {
              Target: Hm === km
            }),
            "data-district": Hm,
            children: [(0, ym.jsx)(PH.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, ym.jsx)(Om.d, {
                name: lH(mm)
              })
            }), (0, ym.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: bm(`secretSantaHud:district_${mm}`)
            }), "greatTree" === mm && (0, ym.jsx)(OH, {
              on: Lm
            })]
          }, mm)))
        }), km >= 0 && (0, ym.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: GH(km),
          children: [(0, ym.jsx)("div", {
            ref: xm.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, ym.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Pm)]
        }), Fm.map((mm => (0, ym.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: GH(mm),
          "aria-label": bm("secretSantaHud:santaArea"),
          children: (0, ym.jsx)(PH.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, ym.jsx)(Om.d, {
              name: aH
            })
          })
        }, mm))), lm && (0, ym.jsxs)("div", {
          ref: xm.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, ym.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${lm.left}%`,
              top: `${lm.top}%`,
              width: `${lm.size}%`,
              height: `${lm.size}%`
            }
          }, lm.contract), (0, ym.jsx)(PH.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${lm.badgeLeft}%`,
              top: `${lm.badgeTop}%`
            },
            children: (0, ym.jsx)(Om.d, {
              name: bH
            })
          }, `badge-${lm.contract}`)]
        }), (0, ym.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, ym.jsx)("div", {
            ref: xm.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, ym.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, ym.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, ym.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, ym.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === am && (0, ym.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, ym.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, ym.jsx)(Om.d, {
              name: "snowflake"
            })
          }), (0, ym.jsx)("span", {
            className: "SmallTextBold",
            children: bm("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function GH(mm) {
      const [Hm, Um] = sm(mm);
      return {
        left: `${Hm}%`,
        top: `${Um}%`
      }
    }

    function wH(mm) {
      return Math.min(91, Math.max(9, mm))
    }

    function YH(mm) {
      let {
        bells: Hm
      } = mm;
      return (0, ym.jsx)("div", {
        className: Bm()("SecretSantaFrost", `Bells-${Hm}`),
        "aria-hidden": "true",
        children: (0, ym.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function iH(mm) {
      let {
        bells: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)();
      return (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Hm}`),
        children: [(0, ym.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, ym.jsx)(Om.d, {
            name: "bell"
          })
        }), " ", Um(2 === Hm ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const mU = [],
      HU = [IH, yH, JH, SH];

    function UU(mm) {
      var Hm, Um;
      let {
        controller: dm
      } = mm;
      const xm = (0, am.h)(zm, dm.getView());
      return (0, ym.jsxs)(ym.Fragment, {
        children: [xm.shown && (0, ym.jsx)(YH, {
          bells: xm.bells
        }), (0, ym.jsx)("div", {
          ref: dm.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, ym.jsx)(FH, {
          controller: dm,
          naughtyEndsAt: xm.naughtyEndsAt
        }), xm.shown && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(PU, {
            controller: dm,
            status: xm.status,
            endsAt: xm.endsAt,
            bells: xm.bells,
            treeLitAt: xm.treeLitAt,
            rush: xm.rush,
            rushBannerAt: xm.rushBannerAt
          }), (0, ym.jsx)(dU, {
            controller: dm,
            market: xm.market,
            hint: xm.hint,
            pulse: xm.pulse,
            treeLightsOn: 0 !== xm.treeLitAt,
            rush: xm.rush,
            santaDistricts: null !== (Hm = null === (Um = xm.status) || void 0 === Um ? void 0 : Um.santaStatusSantaDistricts) && void 0 !== Hm ? Hm : mU
          }), (0, ym.jsx)(AH.c, {
            children: (0, ym.jsx)(CH, {
              controller: dm,
              market: xm.market,
              hint: xm.hint,
              nextHintAt: xm.nextHintAt,
              pulse: xm.pulse,
              rush: xm.rush
            })
          })]
        })]
      })
    }

    function dU(mm) {
      let {
        controller: Hm,
        market: Um,
        hint: dm,
        pulse: Am,
        treeLightsOn: Dm,
        rush: Pm,
        santaDistricts: Lm
      } = mm;
      const {
        t: Fm
      } = (0, hm.I)(), [bm, am] = (0, xm.useState)(null);
      (0, Gm.v)(bm, xU);
      const km = Pm ? Lm : mU;
      return (0, ym.jsx)("div", {
        ref: am,
        className: Bm()("SecretSantaMapPanel", {
          WithLegendRoom: Pm
        }),
        children: (0, ym.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, ym.jsx)(fH, {
            controller: Hm,
            market: Um,
            hint: dm,
            pulse: Am,
            treeLightsOn: Dm,
            santaDistricts: km
          }), Pm && (0, ym.jsxs)(PH.d, {
            level: 3,
            surface: "hud",
            className: Bm()("SecretSantaMapLegend", {
              Empty: 0 === km.length
            }),
            children: [(0, ym.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, ym.jsx)(Om.d, {
                name: aH
              })
            }), (0, ym.jsx)("span", {
              children: Fm("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function xU(mm) {
      const Hm = () => {
        const Hm = mm.getBoundingClientRect();
        let Um = 0;
        for (const mm of BU()) mm.left < Hm.right && mm.right > Hm.left && (Um = Math.max(Um, mm.bottom));
        const dm = (0, Gm.p)(Hm.left, Hm.right, Um);
        AU(mm, "--ss-map-top", Um + 6), AU(mm, "--ss-map-bottom", null === dm ? null : (0, Gm.k)(mm) - dm + 6)
      };
      Hm();
      const Um = DU(Hm);
      return {
        layout: Hm,
        clear: () => {
          Um(), mm.style.removeProperty("--ss-map-top"), mm.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function AU(mm, Hm, Um) {
      const dm = null === Um ? "" : `${Math.ceil(Um)}px`;
      mm.style.getPropertyValue(Hm) !== dm && mm.style.setProperty(Hm, dm)
    }

    function DU(mm) {
      const Hm = document.querySelector(`.${DH.y}`),
        Um = new ResizeObserver(mm);
      for (const Am of [document.querySelector(DH.x), Hm]) Am && Um.observe(Am);
      const dm = new MutationObserver(mm),
        xm = null === Hm || void 0 === Hm ? void 0 : Hm.querySelector(".TopRightElementsRight");
      return xm && dm.observe(xm, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Um.disconnect(), dm.disconnect()
      }
    }

    function BU() {
      const mm = `.${DH.y}`,
        Hm = document.querySelectorAll(`${DH.x}, ${mm} .TopRightIcon, ${mm} .CondensedSocialBarInner`);
      return Array.from(Hm, (mm => mm.getBoundingClientRect())).filter((mm => mm.width > 0 && mm.height > 0))
    }
    const PU = (0, xm.memo)((function(mm) {
      let {
        controller: Hm,
        status: Um,
        endsAt: dm,
        bells: Am,
        treeLitAt: Dm,
        rush: Bm,
        rushBannerAt: Pm
      } = mm;
      const {
        t: Lm
      } = (0, hm.I)(), [Fm, bm] = (0, xm.useState)(null);
      return function(mm) {
        (0, xm.useLayoutEffect)((() => {
          if (!mm) return;
          const Hm = document.documentElement;
          let Um = 0,
            dm = window.innerWidth;
          const xm = () => {
              mm.style.removeProperty("top");
              const dm = BU(),
                xm = Array.from(mm.children).filter((mm => mm instanceof HTMLElement && !HU.some((Hm => mm.classList.contains(Hm))))),
                Am = mm.getBoundingClientRect(),
                Dm = mm => {
                  const Hm = Am.left + mm.offsetLeft,
                    Um = Am.top + mm.offsetTop;
                  return {
                    left: Hm,
                    right: Hm + mm.offsetWidth,
                    top: Um,
                    bottom: Um + mm.offsetHeight
                  }
                },
                Bm = xm.map(Dm);
              let Pm = 0;
              for (let mm = 0; mm < dm.length; mm++) {
                let mm = Pm;
                for (const Hm of Bm)
                  for (const Um of dm) {
                    Hm.left < Um.right + DH.s && Hm.right > Um.left - DH.s && Hm.top + Pm < Um.bottom + 4 && Hm.bottom + Pm > Um.top && (mm = Math.max(mm, Math.ceil(Um.bottom + 4 - Hm.top)))
                  }
                if (mm === Pm) break;
                Pm = mm
              }
              Pm > 0 && (mm.style.top = `${mm.getBoundingClientRect().top+Pm}px`);
              const Lm = mm.querySelector(`:scope > .${SH}`),
                Fm = Math.max(0, ...[...Bm, ...Lm ? [Dm(Lm)] : []].map((mm => mm.bottom - Am.top)));
              (0, BH.t)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Um = Math.max(Um, Math.ceil(mm.getBoundingClientRect().top + Fm)), Hm.style.setProperty("--ss-top-bar-bottom", `${Um}px`))
            },
            Am = () => {
              window.innerWidth !== dm && (dm = window.innerWidth, Um = 0), xm()
            };
          xm();
          const Dm = new ResizeObserver(xm);
          Dm.observe(mm);
          const Bm = DU(xm),
            Pm = new MutationObserver((mm => {
              mm.some((mm => {
                const Hm = mm.target instanceof Element ? mm.target : mm.target.parentElement;
                return !(null !== Hm && void 0 !== Hm && Hm.closest(".SecretSantaClock"))
              })) && xm()
            }));
          Pm.observe(mm, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Lm = new MutationObserver((mm => {
              mm.some((mm => mm.target instanceof Element && mm.target.classList.contains("Chat"))) && xm()
            })),
            Fm = document.querySelector(".TopLeftElements");
          return Fm && Lm.observe(Fm, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Am), () => {
            Dm.disconnect(), Bm(), Pm.disconnect(), Lm.disconnect(), window.removeEventListener("resize", Am), Hm.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [mm])
      }(Fm), (0, ym.jsxs)("div", {
        ref: bm,
        className: "SecretSantaTop",
        children: [(0, ym.jsxs)(PH.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, ym.jsx)(LU, {
            endsAt: dm,
            rush: Bm
          }), Um && (0, ym.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, ym.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, ym.jsx)(Om.d, {
                name: "star"
              }), " ", Um.santaStatusPoints]
            }, Um.santaStatusPoints), (0, ym.jsx)("span", {
              className: "SecretSantaRank",
              children: Lm("secretSantaHud:rank", {
                rank: Um.santaStatusRank,
                players: Um.santaStatusPlayers
              })
            })]
          })]
        }), Um && (0, ym.jsx)(FU, {
          status: Um,
          bells: Am,
          treeLitAt: Dm
        }), (0, ym.jsx)(rH, {
          controller: Hm
        }), (0, ym.jsx)(sH, {
          controller: Hm
        }), (0, ym.jsx)(VH, {
          shownAt: Pm
        }), (0, ym.jsx)(uH, {
          controller: Hm
        })]
      })
    }));

    function LU(mm) {
      let {
        endsAt: Hm,
        rush: Um
      } = mm;
      const dm = (0, LH.k)(Hm);
      return 0 === Hm ? (0, ym.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, ym.jsxs)("span", {
        className: Bm()("SecretSantaClock", {
          Rush: Um,
          Urgent: dm <= 30
        }),
        children: [(0, ym.jsx)(Om.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, ym.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, LH.e)(dm)
        }, Um ? dm : void 0)]
      })
    }
    const FU = (0, xm.memo)((function(mm) {
      let {
        status: Hm,
        bells: Um,
        treeLitAt: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)(), Am = Math.min(2, Math.max(0, Hm.santaStatusHunters)), Dm = Hm.santaStatusScarf, Bm = (0, ym.jsx)(tH, {
        scarf: Dm,
        hat: Hm.santaStatusHat
      });
      let Pm = (0, ym.jsx)("span", {
        children: jH(xm("secretSantaHud:youWearLook", {
          look: KH
        }), Bm)
      });
      if (Hm.santaStatusKnown) {
        const mm = Hm.santaStatusHatKnown ? jH(xm("secretSantaHud:spottedLook", {
          look: KH
        }), Bm) : jH(xm("secretSantaHud:spottedScarf", {
          scarf: KH
        }), (0, ym.jsx)(qH, {
          scarf: Dm
        }));
        Pm = (0, ym.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, ym.jsx)(Om.d, {
            name: "eye"
          }), " ", mm]
        })
      }
      let Lm = null;
      return 0 !== dm ? Lm = (0, ym.jsx)(WH, {
        litAt: dm,
        hunters: Am
      }) : 0 !== Um ? Lm = (0, ym.jsx)(iH, {
        bells: Um
      }) : Am > 0 && (Lm = (0, ym.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, ym.jsx)(Om.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", xm(1 === Am ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, ym.jsxs)(PH.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Lm, Pm]
      }, Am)
    }));
    var hU = Um(4714);
    const bU = [226, 36, 52],
      aU = [246, 250, 255],
      kU = [168, 214, 255],
      RU = [24, 24, 28],
      lU = [44, 44, 50],
      IU = [112, 112, 122],
      NU = [255, 112, 36];

    function sU(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [mm[0], mm[1], mm[2], Um],
        maxColor: [Hm[0], Hm[1], Hm[2], Um]
      }, {
        timeFraction: 1,
        minColor: [mm[0], mm[1], mm[2], 0],
        maxColor: [Hm[0], Hm[1], Hm[2], 0]
      }]
    }

    function pU(mm, Hm, Um) {
      let [dm, xm, Am] = mm;
      return {
        pos1: [dm - Hm, xm, Am - Hm],
        pos2: [dm + Hm, xm + Um, Am + Hm]
      }
    }

    function MU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Um = .45 * Hm;
      return [{
        texture: "square_particle",
        ...pU(mm, Um, 1.4 * Hm),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Hm,
        maxSize: .34 * Hm,
        manualEmitCount: Math.round(26 * Hm),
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
        colorGradients: sU(lU, IU, .95),
        hideDist: 48,
        blendMode: hU.d.Standard
      }, {
        texture: "square_particle",
        ...pU(mm, .6 * Um, 1.2 * Hm),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Hm),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [RU[0], RU[1], RU[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [RU[0], RU[1], RU[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: hU.d.Standard
      }, {
        texture: "glint",
        ...pU(mm, .7 * Um, 1.2 * Hm),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Hm),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sU(NU, bU),
        hideDist: 48,
        blendMode: hU.d.Add
      }]
    }

    function KU(mm, Hm) {
      return {
        texture: "glint",
        ...pU(mm, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Hm,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sU(aU, kU),
        hideDist: 16,
        blendMode: hU.d.Add
      }
    }
    var QU = Um(92);
    const qU = "harp_pling",
      cU = "cloth1",
      vU = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      XU = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      tU = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      jU = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ZU = "keysJingle",
      CU = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      nU = [.6, 1.35],
      oU = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function zU(mm, Hm) {
      return 1 === Hm ? mm : {
        ...mm,
        manualEmitCount: Math.max(1, Math.round(mm.manualEmitCount * Hm))
      }
    }
    class JU {
      constructor(mm, Hm) {
        this.api = mm, this.localPlayerId = Hm, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, QU.isMobile)() ? .6 : 1, mm.preloadSounds([qU, ZU, cU])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(mm) {
        const Hm = this.hint;
        this.hint = mm, "none" !== mm.santaHintState && (Hm && Hm.santaHintContract === mm.santaHintContract ? null === Hm.santaHintScarf && null !== mm.santaHintScarf ? this.play(XU) : null === Hm.santaHintHat && null !== mm.santaHintHat && this.play(tU) : this.play(vU))
      }
      receiveStatus(mm) {
        (mm.santaStatusKnown && !this.spotted || mm.santaStatusHatKnown && !this.hatSpotted) && this.play(jU), this.spotted = mm.santaStatusKnown, this.hatSpotted = mm.santaStatusHatKnown;
        const Hm = !0 === mm.santaStatusRush;
        if (Hm !== this.rush) {
          if (this.rush = Hm, Hm) {
            const [mm, Hm] = nU;
            this.api.playSound(this.localPlayerId, ZU, mm, Hm), this.play(oU)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, cU, .5, 1.2)
      }
      setBells(mm) {
        this.bells = mm;
        const Hm = CU[mm],
          [Um, dm] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((mm, xm) => {
          var Am;
          const [Dm, Bm] = null !== (Am = Hm[xm]) && void 0 !== Am ? Am : [0, 1], Pm = Math.min(1, Dm * Um), Lm = Bm * dm;
          var Fm;
          (0 === Pm && mm.target > 0 && mm.sound && this.stopLater(mm), mm.target = Pm, Pm > 0 && Lm !== mm.rate) && (mm.rate = Lm, null === (Fm = mm.sound) || void 0 === Fm || Fm.rate(Lm))
        }))
      }
      receiveFx(mm) {
        let {
          santaFxKind: Hm,
          santaFxAt: Um
        } = mm;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Hm) Um && this.burst(MU(Um));
          else if ("toTunnel" === Hm) this.later(300, (() => {
          const [mm, Hm, Um] = this.ahead();
          this.burst([KU([mm, Hm - 1, Um], 36)])
        }));
        else {
          const [mm, Hm, Um] = this.ahead();
          this.burst(MU([mm, Hm - .6, Um], .8))
        }
      }
      frame(mm) {
        const {
          cameraPosition: Hm,
          cameraDirection: Um
        } = mm;
        this.camera[0] = Hm[0], this.camera[1] = Hm[1], this.camera[2] = Hm[2], this.look[0] = Um[0], this.look[1] = Um[1], this.look[2] = Um[2];
        const dm = performance.now(),
          xm = Math.min(.1, (dm - (this.lastFrameAt || dm)) / 1e3);
        this.lastFrameAt = dm;
        for (const Dm of this.layers) {
          if (0 === Dm.volume && 0 === Dm.target && !Dm.sound) continue;
          Dm.target > 0 && !Dm.sound && (Dm.sound = this.api.playSound(this.localPlayerId, ZU, 0, Dm.rate, void 0, !0));
          const mm = (Dm.target > Dm.volume ? 3 : 1.2) * xm;
          var Am;
          if (Dm.volume = Dm.target > Dm.volume ? Math.min(Dm.target, Dm.volume + mm) : Math.max(Dm.target, Dm.volume - mm), Dm.volume <= 0 && 0 === Dm.target) this.silence(Dm);
          else null === (Am = Dm.sound) || void 0 === Am || Am.setRelativeVolume(Dm.volume)
        }
      }
      dispose() {
        for (const mm of this.timers) window.clearTimeout(mm);
        this.timers.clear();
        for (const mm of this.layers) mm.target = 0, this.silence(mm)
      }
      silence(mm) {
        var Hm;
        null === (Hm = mm.sound) || void 0 === Hm || Hm.stop(), mm.sound = null, mm.volume = 0
      }
      stopLater(mm) {
        const Hm = mm.sound,
          Um = window.setTimeout((() => {
            this.timers.delete(Um), mm.sound === Hm && 0 === mm.target && this.silence(mm)
          }), mm.volume / 1.2 * 1e3 + 150);
        this.timers.add(Um)
      }
      ahead() {
        const [mm, Hm, Um] = this.camera, [dm, xm, Am] = this.look;
        return [mm + 1.8 * dm, Hm + 1.8 * xm - .35, Um + 1.8 * Am]
      }
      later(mm, Hm) {
        const Um = window.setTimeout((() => {
          this.timers.delete(Um), Hm()
        }), mm);
        this.timers.add(Um)
      }
      play(mm) {
        for (const [Hm, Um, dm] of mm) 0 === Hm ? this.api.playSound(this.localPlayerId, qU, Um, dm) : this.later(Hm, (() => {
          this.api.playSound(this.localPlayerId, qU, Um, dm)
        }))
      }
      burst(mm) {
        for (const Hm of mm) this.api.playParticleEffect(zU(Hm, this.particleShare))
      }
    }
    class uU {
      constructor(mm) {
        this.api = mm, this.wait = null
      }
      ab(mm) {
        const Hm = performance.now();
        this.wait = {
          min: mm.santaFlyoverMin,
          max: mm.santaFlyoverMax,
          start: mm.santaFlyoverStart,
          until: Hm + mm.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Hm
        }
      }
      frame(mm) {
        const Hm = this.wait;
        if (!Hm) return;
        const Um = performance.now(),
          dm = Um - Hm.lastFrameAt;
        Hm.lastFrameAt = Um, Um > Hm.until ? this.wait = null : null !== Hm.loadedAt ? (Hm.settledFrames = dm <= 60 ? Hm.settledFrames + 1 : 0, Hm.settledFrames >= 6 && Um - Hm.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : mm && this.isLoaded(Hm, mm) && (Hm.loadedAt = Um)
      }
      isLoaded(mm, Hm) {
        let {
          min: Um,
          max: dm,
          start: xm
        } = mm;
        if (Hm[0] < Um[0] || Hm[0] > dm[0] || Hm[2] < Um[2] || Hm[2] > dm[2]) return !1;
        const Am = mH.h.Bb,
          Dm = mm => mm.map((mm => Math.floor(mm / Am))),
          Bm = [Dm(Hm), Dm(xm)],
          [Pm, Lm] = [Dm(Um), Dm(dm)];
        for (let Fm = Pm[0]; Fm <= Lm[0]; Fm++)
          for (let mm = Pm[1]; mm <= Lm[1]; mm++)
            for (let Hm = Pm[2]; Hm <= Lm[2]; Hm++) {
              if (Bm.some((Um => {
                  let [dm, xm, Am] = Um;
                  return (Fm - dm) ** 2 + (mm - xm) ** 2 + (Hm - Am) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Fm * Am, mm * Am, Hm * Am)) return !1
            }
        return !0
      }
    }
    var TU = Um(1603);
    class eU {
      constructor(mm) {
        this.api = mm, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var mm, Hm, Um;
        const dm = (0, TU.vb)().gameRender(),
          xm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.backing) && void 0 !== mm ? mm : null === dm || void 0 === dm ? void 0 : dm.canvas,
          Am = null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.width) && void 0 !== Hm ? Hm : 0,
          Dm = null !== (Um = null === xm || void 0 === xm ? void 0 : xm.height) && void 0 !== Um ? Um : 0;
        if (Am <= 0 || Dm <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Bm = window.innerWidth / window.innerHeight,
          Pm = function(mm, Hm) {
            const Um = Math.max(mm, Hm);
            return Um < 1400 ? Math.pow(1400 / Um, .45) : 1
          }(Am, Dm),
          Lm = this.sent;
        if (Lm && Math.abs(Bm / Lm.aspect - 1) < .02 && Math.abs(Pm / Lm.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Bm,
          tagScale: Pm
        };
        const Fm = {
          santaViewAspect: Bm,
          santaTagScale: Pm
        };
        this.api.sendMessageToServer("secretSantaView", Fm)
      }
    }
    var SU = Um(66518),
      rU = Um(66523),
      gU = Um(4756);
    const yU = [{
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
      EU = (0, xm.memo)((function() {
        const {
          t: mm
        } = (0, hm.I)();
        return (0, ym.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [yU.map((Hm => {
            let {
              icon: Um,
              title: dm,
              line: xm,
              points: Am
            } = Hm;
            return (0, ym.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, ym.jsx)(PH.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, ym.jsx)(Om.d, {
                  name: Um
                })
              }), (0, ym.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, ym.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: mm(dm)
                }), (0, ym.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: mm(xm, {
                    points: Am
                  })
                })]
              })]
            }, dm)
          })), (0, ym.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, ym.jsx)(Om.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, ym.jsx)("span", {
              children: mm("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      VU = "secretSantaIntroShown";
    class WU {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = mm => {
          this.element = mm, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(mm) {
        this.armedUntil = performance.now() + mm + 3e3
      }
      close() {
        const mm = performance.now();
        this.closable(mm) && this.fadeOut(mm, 1)
      }
      frame(mm) {
        const Hm = performance.now(),
          Um = this.snowAlpha(Hm);
        if ("off" === this.stage) {
          if (!(Um >= 1 && (!mm || Hm < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Hm)
        }
        const dm = Math.min(1, (Hm - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Um >= 1) return void this.draw(dm);
          if (!(Hm < this.armedUntil)) return Um > 0 ? void this.draw(dm * Um) : (this.setStage("off", Hm), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Hm, dm)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Hm)), this.snowCleared ||= Um <= 0, !(Hm >= this.introUntil || this.snowCleared && Um > 0)) return void this.draw(dm);
          this.fadeOut(Hm, this.drawn)
        }
        const xm = this.outFrom * (1 - (Hm - this.stageAt) / 200);
        xm <= 0 && this.setStage("off", Hm), this.draw(Math.max(0, xm))
      }
      closable(mm) {
        return "intro" === this.stage && mm - this.stageAt >= 1e3
      }
      setStage(mm, Hm) {
        this.stage = mm, this.stageAt = Hm, this.drawClosable(!1)
      }
      startIntro(mm, Hm) {
        const Um = this.introCount();
        Fm.f.setItem(VU, Um + 1), this.introUntil = mm + (Um < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", mm), this.stageAt = mm - 300 * Hm
      }
      fadeOut(mm, Hm) {
        this.outFrom = Math.max(0, Hm), this.setStage("out", mm)
      }
      introCount() {
        var mm;
        return null !== (mm = Fm.f.getItem(VU)) && void 0 !== mm ? mm : 0
      }
      snowAlpha(mm) {
        var Hm, Um, dm, xm;
        (null === (Hm = this.fade) || void 0 === Hm || !Hm.isConnected) && mm - this.fadeLookedAt >= 250 && (this.fadeLookedAt = mm, this.fade = document.querySelector(`[${gU.c}]`));
        const Am = null === (Um = this.fade) || void 0 === Um ? void 0 : Um.style;
        if (!Am || "none" === Am.display) return 0;
        const Dm = null !== (dm = null === (xm = Am.backgroundColor.match(/\d+/g)) || void 0 === xm ? void 0 : xm.slice(0, 3).map(Number)) && void 0 !== dm ? dm : [];
        return 3 === Dm.length && Dm.every((mm => mm >= 200)) && Number(Am.opacity) || 0
      }
      draw(mm) {
        const Hm = Math.round(100 * mm) / 100;
        this.element && Hm !== this.drawn && (this.drawn = Hm, this.element.style.opacity = String(Hm), this.element.style.display = Hm > 0 ? "flex" : "none")
      }
      drawClosable(mm) {
        this.element && mm !== this.drawnClosable && (this.drawnClosable = mm, this.element.classList.toggle("Closable", mm))
      }
    }
    const OU = (0, xm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const {
          t: Um
        } = (0, hm.I)(), {
          isTouchScreen: dm
        } = (0, Pm.l)(["isTouchScreen"]), Am = (0, Lm.x)();
        return (0, xm.useEffect)((() => {
          const mm = () => {
            Hm.close()
          };
          return window.addEventListener("pointerdown", mm, !0), () => {
            window.removeEventListener("pointerdown", mm, !0)
          }
        }), [Hm]), (0, ym.jsx)("div", {
          ref: Hm.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, ym.jsxs)(PH.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, ym.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, ym.jsx)(Om.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Um("secretSantaHud:titleName")]
            }), (0, ym.jsx)(EU, {}), !Am && (0, ym.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, ym.jsx)(Om.d, {
                name: dm ? "hand-back-point-up" : "computer-mouse"
              }), Um(dm ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      fU = "SecretSantaMode";

    function GU(mm) {
      document.body.classList.toggle("SecretSantaPodium", mm)
    }
    const wU = function(mm, Hm, Um, dm) {
      let {
        localPlayerId: Dm
      } = dm;
      const Bm = new rm((() => {
          var mm;
          null === (mm = bm) || void 0 === mm || mm.wrapStarted()
        })),
        Pm = new WU,
        Lm = [0, 0, 0];
      let Fm = null,
        hm = null,
        bm = null,
        am = null,
        km = null,
        Rm = null,
        lm = null,
        Im = null;
      const Nm = mm => {
          Fm && null !== mm && mm !== Dm && !Im && (Im = {
            target: mm,
            at: performance.now(),
            first: null
          })
        },
        sm = (mm, Hm) => {
          Im = null, Bm.pressGift(mm.at, Hm)
        },
        pm = (mm, Hm, Um) => {
          const dm = [0, 0, 0];
          Um && mm.readDrawnPosition(Hm.target, dm) ? Hm.first ? sm(Hm, function(mm, Hm, Um, dm) {
            const xm = Um[0] - mm[0],
              Am = Um[1] - mm[1],
              Dm = Um[2] - mm[2],
              Bm = Math.hypot(xm, Am, Dm);
            return 0 === Bm || dm <= 0 ? {
              distance: Bm,
              awaySpeed: 0
            } : {
              distance: Bm,
              awaySpeed: (xm * (Um[0] - Hm[0]) + Am * (Um[1] - Hm[1]) + Dm * (Um[2] - Hm[2])) / Bm / dm
            }
          }(Um, Hm.first.pos, dm, (performance.now() - Hm.first.at) / 1e3)) : Hm.first = {
            pos: dm,
            at: performance.now()
          } : sm(Hm, null)
        };
      return {
        onCreate: mm => {
          Fm = mm, document.body.classList.add(fU), bm = new JU(mm, Dm), am = new SU.c(mm, rU.g), km = new uU(mm), Rm = new eU(mm);
          const Hm = new xH(mm, (Hm => {
            const Um = {
              santaGiveTarget: Hm
            };
            mm.sendMessageToServer("secretSantaGive", Um), Nm(Hm)
          }));
          lm = Hm, hm = (0, Am.R)((0, xm.createElement)(xm.Fragment, null, (0, xm.createElement)(UU, {
            controller: Bm
          }), (0, xm.createElement)(Ym, {
            controller: Bm,
            aim: Hm
          }), (0, xm.createElement)(Vm, {
            controller: Bm
          }), (0, xm.createElement)(OU, {
            controller: Pm
          })))
        },
        onClose: () => {
          var mm, Hm, Um, dm, xm;
          document.body.classList.remove(fU), GU(!1), null === (mm = hm) || void 0 === mm || mm(), hm = null, Bm.dispose(), null === (Hm = bm) || void 0 === Hm || Hm.dispose(), bm = null, null === (Um = am) || void 0 === Um || Um.dispose(), am = null, km = null, null === (dm = Rm) || void 0 === dm || dm.dispose(), Rm = null, null === (xm = lm) || void 0 === xm || xm.dispose(), lm = null, Fm = null
        },
        onPlayerAltAction: (mm, Hm, Um, dm, xm, Am) => {
          Nm(Am)
        },
        onPlayerAttackEntity: (mm, Hm) => {
          Nm(Hm)
        },
        onAfterRender: (mm, Hm) => {
          var Um, dm, xm, Am, hm;
          const Rm = null !== (Um = Fm) && void 0 !== Um && Um.readDrawnPosition(Dm, Lm) ? Lm : null;
          Im && Fm && pm(Fm, Im, Rm), null === (dm = lm) || void 0 === dm || dm.frame(Hm, Rm, Bm.getView().naughtyEndsAt > performance.now()), Bm.frame(Hm.cameraHeading, Rm), null === (xm = bm) || void 0 === xm || xm.frame(Hm), null === (Am = am) || void 0 === Am || Am.onAfterRender(Hm.cameraPosition), null === (hm = km) || void 0 === hm || hm.frame(Rm), Pm.frame(Bm.getView().shown)
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          var Um;
          if ("secretSantaHint" === mm) Bm.receiveHint(Hm), null === (Um = bm) || void 0 === Um || Um.receiveHint(Hm);
          else if ("secretSantaStatus" === mm) {
            var dm;
            Bm.receiveStatus(Hm), null === (dm = bm) || void 0 === dm || dm.receiveStatus(Hm)
          } else if ("secretSantaWrap" === mm) {
            Im && sm(Im, null);
            const {
              santaWrapMs: mm,
              santaWrapDone: Um
            } = Hm;
            Bm.receiveWrap(mm, Um)
          } else if ("secretSantaMarket" === mm) {
            var xm;
            null === (xm = bm) || void 0 === xm || xm.reset(), Bm.receiveMarket(Hm)
          } else if ("secretSantaBells" === mm) {
            var Am;
            const {
              santaBellsLevel: mm
            } = Hm;
            Bm.receiveBells(mm), null === (Am = bm) || void 0 === Am || Am.setBells(mm)
          } else if ("secretSantaFx" === mm) {
            var Dm;
            const mm = Hm;
            "toTunnel" === mm.santaFxKind && Bm.snowBlink(), null === (Dm = bm) || void 0 === Dm || Dm.receiveFx(mm)
          } else if ("secretSantaTip" === mm) Bm.tips.ab(Hm.santaTipMoment);
          else if ("secretSantaFlyover" === mm) {
            var Lm, hm;
            if (null === (Lm = km) || void 0 === Lm || Lm.ab(Hm), Pm.receiveFlyover(Hm.santaFlyoverWaitMs), Pm.isFirstMatches()) null === (hm = Fm) || void 0 === hm || hm.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === mm) {
            const {
              santaPodiumShown: mm
            } = Hm;
            var am;
            if (GU(mm), !mm) null === (am = Rm) || void 0 === am || am.resend()
          }
        }
      }
    }
  },
  66651: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    var dm = Um(151);
    const xm = (0, dm.pb)([0, 0, -1]),
      Am = [{
        name: "S",
        bearing: (0, dm.pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dm.pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: xm
      }, {
        name: "W",
        bearing: (0, dm.pb)([1, 0, 0])
      }]
  },
  66657: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(66651);

    function xm(mm, Hm, Um) {
      return [100 * (Um.mapMaxX - mm) / (Um.mapMaxX - Um.mapMinX), 100 * (Hm - Um.mapMinZ) / (Um.mapMaxZ - Um.mapMinZ)]
    }

    function Am(mm) {
      return dm.g - mm
    }

    function Dm(mm) {
      let {
        left: Hm,
        top: Um,
        rotation: dm
      } = mm;
      return `rotate(${dm}rad) translate(-${Hm}%, -${Um}%)`
    }
  },
  66039: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      h: () => Bm,
      l: () => xm
    });
    const dm = 1 / .6;

    function xm(mm, Hm, Um) {
      return {
        at: mm,
        colours: [Hm, Um],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Am = {
      kind: "smokePuff"
    };

    function Dm(mm) {
      const [
        [Hm, Um, dm],
        [xm, Am, Dm]
      ] = mm.colours, [Bm, Pm] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, Lm = {
        minColor: [Hm, Um, dm, Bm],
        maxColor: [xm, Am, Dm, Pm]
      }, Fm = [{
        timeFraction: 0,
        ...Lm
      }];
      return mm.hold && Fm.push({
        timeFraction: mm.hold,
        ...Lm
      }), Fm.push({
        timeFraction: 1,
        minColor: [Hm, Um, dm, 0],
        maxColor: [xm, Am, Dm, 0]
      }), Fm
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.style = mm, this.capacity = Hm, this.half = Um, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, Hm, Um) {
        var dm;
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Um === this.lastFrame) return !1;
        if (this.lastFrame = Um, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
        return Am && (Am.moveTo(Hm, this.half), Am.emit(xm)), !0
      }
      make(mm, Hm, Um) {
        if (Um - this.failedFrame < this.retryFrames && Um >= this.failedFrame) return null;
        const xm = mm.createParticles(function(mm, Hm) {
          var Um, xm;
          return {
            texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
            capacity: Hm,
            minLifeTime: mm.life[0] / dm,
            maxLifeTime: mm.life[1] / dm,
            minEmitPower: mm.power[0] * dm,
            maxEmitPower: mm.power[1] * dm,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * dm * dm, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (xm = mm.ramp, xm.map((mm => {
              let {
                at: Hm,
                colours: [
                  [Um, dm, xm],
                  [Am, Dm, Bm]
                ],
                alpha: Pm
              } = mm;
              return {
                timeFraction: Hm,
                minColor: [Um, dm, xm, Pm],
                maxColor: [Am, Dm, Bm, Pm]
              }
            }))) : Dm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: Hm,
          half: this.half
        });
        return xm.isLive() ? (this.retryFrames = 0, this.particles = xm, xm) : (xm.dispose(), this.failedFrame = Um, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66518: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(92);
    class xm {
      constructor(mm, Hm) {
        this.api = mm, this.style = Hm, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, dm.isMobile)() ? Hm.touch : Hm.desktop;
        const {
          half: Um,
          low: xm,
          high: Am
        } = Hm.box;
        this.boxHalfExtents = [Um, (Am - xm) / 2, Um]
      }
      onAfterRender(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Um = performance.now(),
          dm = 0 === this.lastMs ? 0 : Math.min(Um - this.lastMs, 250) / 1e3;
        this.lastMs = Um;
        const {
          half: xm,
          low: Am,
          high: Dm
        } = this.style.box, Bm = Math.hypot(mm[0] - this.last[0], mm[1] - this.last[1], mm[2] - this.last[2]) > xm;
        if (this.last[0] = mm[0], this.last[1] = mm[1], this.last[2] = mm[2], Bm && this.dispose(), (Bm || Um >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Um + 250, this.roofed = this.hasRoof(mm)), !this.api.particlesEnabled()) return void this.dispose();
        const Pm = this.tier.perS * Hm;
        if (this.roofed || Pm <= 0) return void(this.budget = 0);
        const Lm = this.at;
        let Fm;
        Lm[0] = mm[0], Lm[1] = mm[1] + (Am + Dm) / 2, Lm[2] = mm[2], this.system ? (this.budget = Math.min(this.budget + Pm * dm, Pm / 4), Fm = Math.floor(this.budget), this.budget -= Fm) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Lm,
          half: this.boxHalfExtents
        }), Fm = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Fm > 0 && (this.system.moveTo(Lm, this.boxHalfExtents), this.system.emit(Fm))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var mm;
        null === (mm = this.system) || void 0 === mm || mm.dispose(), this.system = null
      }
      hasRoof(mm) {
        let [Hm, Um, dm] = mm;
        const xm = Math.floor(Hm),
          Am = Math.floor(dm);
        let Dm = 0;
        for (let Bm = Math.floor(Um) + 1; Bm <= Math.floor(Um) + this.style.box.high; Bm++)
          if (Dm = this.api.isSolidToPlayerBlockId(this.api.getBlockId(xm, Bm, Am)) ? Dm + 1 : 0, Dm >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66523: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      g: () => Pm
    });
    var dm = Um(4714),
      xm = Um(66039);

    function Am(mm, Hm, Um, dm) {
      let [xm, Am, Dm] = mm;
      return [{
        timeFraction: 0,
        minColor: [xm, Am, Dm, 0]
      }, {
        timeFraction: Um,
        minColor: [xm, Am, Dm, Hm]
      }, {
        timeFraction: dm,
        minColor: [xm, Am, Dm, Hm]
      }, {
        timeFraction: 1,
        minColor: [xm, Am, Dm, 0]
      }]
    }
    const Dm = [8, 12],
      Bm = .3,
      Pm = {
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
          minLifeTime: Dm[0] / xm.d,
          maxLifeTime: Dm[1] / xm.d,
          minEmitPower: 1.1 * xm.d * .8,
          maxEmitPower: 1.1 * xm.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Bm, -1, Bm],
          colorGradients: Am([245, 250, 255], .9, .12, .85),
          blendMode: dm.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Lm = [.9, 1.2],
      Fm = [.04, .1],
      hm = {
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
          minLifeTime: Lm[0] / xm.d,
          maxLifeTime: Lm[1] / xm.d,
          minEmitPower: 14 * xm.d * .9,
          maxEmitPower: 14 * xm.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Fm[0], -1, Fm[0]],
          dir2: [Fm[1], -1, Fm[1]],
          colorGradients: Am([190, 210, 235], .6, .08, .9),
          blendMode: dm.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);