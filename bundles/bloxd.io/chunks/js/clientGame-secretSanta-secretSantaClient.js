export const id = 30;
export const ids = [30];
export const modules = {
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  42344: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => bt,
      e: () => jt,
      i: () => Pt,
      m: () => ht,
      o: () => Ot
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(5153),
      Lt = Bt(471),
      Yt = Bt(4414),
      Dt = Bt(6585),
      dt = Bt(19),
      xt = Bt(2600),
      nt = Bt(31),
      Ut = Bt(2625),
      Mt = Bt(13),
      it = Bt(2534),
      Wt = Bt(1825),
      ft = Bt(13251),
      Kt = Bt(2556),
      Zt = Bt(1452),
      Xt = Bt(42348),
      Qt = Bt(1338);
    const wt = 7e3;

    function ht() {
      const {
        loadingOverlayVisible: tt,
        menuStack: rt
      } = (0, Mt.j)(["loadingOverlayVisible", "menuStack"]), Bt = (0, Dt.f)();
      return tt || rt.length > 0 || Bt
    }

    function Ot(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt;
      const Nt = (0, kt.useRef)({
        card: tt,
        ms: 0
      });
      (0, kt.useEffect)((() => {
        if (rt || null === tt) return;
        Nt.current.card !== tt && (Nt.current = {
          card: tt,
          ms: 0
        });
        const Bt = Nt.current,
          kt = performance.now(),
          gt = setTimeout((() => {
            St.current()
          }), wt - Bt.ms);
        return () => {
          clearTimeout(gt), Bt.ms += performance.now() - kt
        }
      }), [rt, tt])
    }
    const jt = (0, kt.memo)((function() {
      const {
        isTouchScreen: tt
      } = (0, Mt.j)(["isTouchScreen"]), rt = (0, Wt.x)();
      (0, gt.b)();
      const Bt = (0, Yt.n)("showBasicMovementControls"),
        [St, Dt] = (0, kt.useState)("movement"),
        xt = "movement" === St,
        Ut = rt && !1 !== Bt;
      (0, kt.useEffect)((() => {
        "padActions" !== St || Ut || Dt("done")
      }), [St, Ut]);
      const it = ht();
      Ot("done" === St ? null : St, it, (() => {
        Dt("movement" === St && (0, Wt.j)() ? "padActions" : "done")
      }));
      const ft = nt.i.getItem(Lt.mc) > 2,
        Kt = (!tt || rt) && xt && !1 !== Bt,
        Zt = "padActions" === St && Ut,
        wt = (0, kt.useRef)(null);
      (0, Xt.h)(!ft && !it && Kt, wt), (0, Xt.h)(!ft && !it && Zt);
      const jt = !ft && Kt;
      return (0, kt.useEffect)((() => {
        jt && !it && dt.g.Fx("controlsTutorialShown", "movement")
      }), [jt, it]), ft ? (0, Qt.jsx)(mt, {
        showingMovementControls: !1
      }) : (0, Qt.jsxs)(Qt.Fragment, {
        children: [Kt ? (0, Qt.jsxs)("div", {
          ref: wt,
          className: Nt()("ControlsTutorialDiv", {
            Covered: it
          }),
          children: [(0, Qt.jsx)(Pt, {}), (0, Qt.jsx)(bt, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Qt.jsx)(bt, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Zt && (0, Qt.jsx)(ct, {
          covered: it
        }), (0, Qt.jsx)(mt, {
          showingMovementControls: "done" !== St
        })]
      })
    }));

    function Pt() {
      const tt = (0, Wt.x)();
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), tt && (0, Qt.jsx)(it.c, {
          noaAction: "forward"
        }), !tt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Qt.jsx)(it.c, {
              noaAction: "forward"
            })
          }), (0, Qt.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Qt.jsx)(it.c, {
              noaAction: "left"
            }), (0, Qt.jsx)(it.c, {
              noaAction: "backward"
            }), (0, Qt.jsx)(it.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ct(tt) {
      let {
        covered: rt
      } = tt;
      const {
        t: Bt
      } = (0, Zt.B)(), kt = (0, Yt.n)("useInventory");
      return (0, Qt.jsxs)("div", {
        className: Nt()("ControlsTutorialDiv", {
          Covered: rt
        }),
        children: [(0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kt && (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Qt.jsx)(bt, {
          header: Bt("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function bt(tt) {
      let {
        header: rt,
        noaAction: Bt
      } = tt;
      return (0, Qt.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Qt.jsx)("div", {
          className: "KeyHeader",
          children: rt
        }), (0, Qt.jsx)(it.c, {
          noaAction: Bt
        })]
      })
    }

    function mt(tt) {
      let {
        showingMovementControls: rt
      } = tt;
      const {
        isTouchScreen: Bt
      } = (0, Mt.j)(["isTouchScreen"]), St = (0, Wt.x)(), Nt = (0, Kt.c)("OpenShop"), [gt, Lt] = (0, kt.useState)(!1), Dt = `SeenShopControls|${(0,Ut.e)("connectedGame",(tt=>tt.gameNameWithVariation))}`, it = () => (!(0, Wt.j)() || null !== (0, ft.d)("OpenShop")) && !nt.i.getItem(Dt) && xt.c.get("shopInfo") && !rt, Zt = () => (Lt(!0), nt.i.setItem(Dt, !0), (0, Wt.j)() || dt.g.Fx("showShopTouchTutorial"), setTimeout((() => {
        Lt(!1)
      }), 7e3));
      (0, kt.useEffect)((() => {
        let tt;
        const rt = dt.g.subscribe("showShopTutorial", (() => {
          it() && (tt = Zt())
        }));
        return () => {
          clearTimeout(tt), dt.g.unsubscribe(rt)
        }
      }), [rt]);
      const Xt = (0, kt.useRef)();
      return (0, Yt.l)("currencyAmounts", (tt => {
        if (it()) {
          let Bt = !1;
          const kt = xt.c.get("shopInfo");
          for (const St in kt) {
            for (const Nt in kt[St].items) {
              var rt;
              const gt = kt[St].items[Nt];
              if (void 0 !== gt.currency && tt[gt.currency] && gt.cost <= tt[gt.currency].amount && (null === (rt = gt.hidden) || void 0 === rt || !rt)) {
                Bt = !0;
                break
              }
            }
            if (Bt) break
          }
          Bt && (Xt.current = Zt())
        }
      })), (0, kt.useEffect)((() => () => {
        clearTimeout(Xt.current)
      }), [rt]), !gt || St && !Nt ? null : (0, Qt.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Bt && !St ? null : (0, Qt.jsx)(bt, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42429: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      d: () => Mt,
      h: () => Zt,
      k: () => ft,
      o: () => Kt,
      r: () => Wt,
      u: () => Ut
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(42423),
      Lt = Bt(19),
      Yt = Bt(4383),
      Dt = Bt(1550),
      dt = Bt(6548),
      xt = Bt(42435),
      nt = Bt(1338);

    function Ut(tt, rt) {
      const Bt = (0, kt.useRef)(null);
      return (0, kt.useLayoutEffect)((() => (gt.k.set(tt, Bt.current, rt), () => {
        gt.k.set(tt, null)
      })), [tt, rt]), Bt
    }
    const Mt = {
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
      it = (0, kt.forwardRef)((function(tt, rt) {
        let {
          slot: Bt,
          canvasZone: St = !1,
          lit: gt = !1,
          label: Yt,
          className: Dt,
          children: xt,
          ...Ut
        } = tt;
        return (0, kt.useEffect)((() => (Lt.g.Fx(dt.c), dt.n)), []), (0, nt.jsx)("div", {
          ref: rt,
          className: Nt()("TouchKeyHit", `TouchSlot${Bt}`, Dt, {
            CanvasZone: St
          }),
          ...Ut,
          children: (0, nt.jsxs)("div", {
            className: Nt()("TouchKey", {
              Lit: gt,
              Labelled: void 0 !== Yt
            }),
            children: [xt, void 0 !== Yt && (0, nt.jsx)("span", {
              className: "TouchKeyLabel",
              children: Yt
            })]
          })
        })
      }));

    function Wt(tt, rt) {
      (0, kt.useEffect)((() => () => {
        rt.current && (rt.current = !1, (0, Yt.u)(tt, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function ft(tt) {
      const rt = rt => Bt => {
        (0, Dt.h)(Bt.currentTarget, rt), tt(rt, Bt.nativeEvent)
      };
      return {
        onPointerDown: rt(!0),
        onPointerUp: rt(!1),
        onPointerCancel: rt(!1)
      }
    }

    function Kt(tt, rt) {
      const Bt = (0, kt.useRef)(!1);
      Wt(tt, Bt);
      const St = (0, kt.useRef)(null),
        Nt = (rt, kt) => {
          rt && Bt.current && (0, Yt.u)(tt, !1, kt), Bt.current = rt, (0, Yt.u)(tt, rt, kt)
        },
        gt = () => {
          Bt.current && (St.current && (0, Dt.h)(St.current, !1), Nt(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kt.useEffect)((() => {
        rt || gt()
      }), [rt]);
      const Lt = (0, xt.e)(gt, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: St,
        handlers: {
          ...Lt,
          ...ft(Nt)
        }
      }
    }

    function Zt(tt, rt) {
      return tt.filter((tt => null !== tt)).slice(0, rt.length).map(((tt, Bt) => {
        const St = rt[Bt];
        return (0, nt.jsx)(kt.Fragment, {
          children: tt.render(St)
        }, `${tt.id}:${St}`)
      }))
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  42348: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => Lt,
      i: () => Dt
    });
    var kt = Bt(69);
    const St = new Set,
      Nt = new Set;

    function gt() {
      for (const tt of Nt) tt()
    }

    function Lt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return St.add(tt), gt(), () => {
          St.delete(tt) && gt()
        }
      }(rt) : void 0), [tt, rt]), (0, kt.useEffect)((() => {
        tt && gt()
      }), [tt, Bt])
    }

    function Yt() {
      const tt = [];
      for (const {
          element: Bt
        }
        of St) {
        var rt;
        if (null === Bt) return {
          anywhere: !0,
          boxes: []
        };
        const kt = null === (rt = Bt.current) || void 0 === rt ? void 0 : rt.getBoundingClientRect();
        kt && kt.width > 0 && tt.push(kt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function Dt(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }
  },
  42435: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(69);
    const St = new Set;

    function Nt(tt) {
      const rt = new Set(Array.from(tt.touches, (tt => tt.identifier)));
      for (const Bt of St) {
        for (const tt of Bt.ids) rt.has(tt) || Bt.ids.delete(tt);
        if (0 === Bt.ids.size) {
          St.delete(Bt);
          Bt.pressesOnPointerDown && "touchstart" === tt.type && Array.from(tt.changedTouches).some((tt => tt.target instanceof Node && Bt.element.contains(tt.target))) || Bt.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Lt of ["touchstart", "touchmove"]) window.addEventListener(Lt, Nt, {
        capture: !0,
        passive: !0
      });

    function gt(tt) {
      let {
        pressesOnPointerDown: rt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = (0, kt.useRef)(tt);
      Bt.current = tt;
      const Nt = (0, kt.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: rt,
        release: () => {
          Bt.current()
        }
      });
      (0, kt.useEffect)((() => {
        const tt = Nt.current;
        return () => {
          St.delete(tt), tt.ids.clear()
        }
      }), []);
      const gt = tt => {
        const rt = Nt.current;
        for (const Bt of Array.from(tt.changedTouches)) rt.ids.delete(Bt.identifier);
        0 === rt.ids.size && St.delete(rt)
      };
      return {
        onTouchStart: tt => {
          const rt = Nt.current;
          rt.element = tt.currentTarget;
          for (const Bt of Array.from(tt.changedTouches)) Bt.target instanceof Node && tt.currentTarget.contains(Bt.target) && rt.ids.add(Bt.identifier);
          rt.ids.size > 0 && St.add(rt)
        },
        onTouchEnd: gt,
        onTouchCancel: gt
      }
    }
  },
  42459: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Nt
    });
    var kt = Bt(69);

    function St(tt) {
      return Lt(tt, Yt)
    }

    function Nt(tt) {
      return Lt(tt, Dt)
    }

    function gt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Lt(tt, rt) {
      const [, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (0 === tt) return;
        const kt = window.setInterval((() => {
          const kt = rt(tt);
          Bt((rt => (null === rt || void 0 === rt ? void 0 : rt.endsAt) === tt && rt.value === kt ? rt : {
            endsAt: tt,
            value: kt
          }))
        }), 250);
        return () => {
          window.clearInterval(kt)
        }
      }), [tt, rt]), rt(tt)
    }

    function Yt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Dt(tt) {
      return Math.max(0, Math.ceil(Yt(tt)))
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
  65809: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => GB
    });
    const kt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var St = Bt(69),
      Nt = Bt(4453),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(13),
      Dt = Bt(1825),
      dt = Bt(31),
      xt = Bt(1452),
      nt = Bt(42344),
      Ut = Bt(1895),
      Mt = Bt(19);
    var it = Bt(65813),
      Wt = Bt(65818);
    const ft = 2 * Math.PI * 17;

    function Kt(tt, rt, Bt) {
      const {
        santaMarketMinX: kt,
        santaMarketMinZ: St,
        santaMarketSize: Nt
      } = tt;
      return (0, Wt.b)(rt, Bt, {
        mapMinX: kt,
        mapMaxX: kt + Nt,
        mapMinZ: St,
        mapMaxZ: St + Nt
      })
    }

    function Zt(tt) {
      const rt = 100 / 3;
      return [tt % 3 * rt, Math.floor(tt / 3) * rt]
    }

    function Xt(tt, rt, Bt) {
      return function(tt, rt, Bt, kt, St) {
        const Nt = Bt / 3,
          gt = tt => Math.min(2, Math.max(0, Math.floor(tt / Nt)));
        return 3 * gt(St - rt) + 2 - gt(kt - tt)
      }(tt.santaMarketMinX, tt.santaMarketMinZ, tt.santaMarketSize, rt, Bt)
    }
    const Qt = "secretSantaDistrictEntered",
      wt = "data-here";
    class ht {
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
      update(tt, rt, Bt, kt, St) {
        const Nt = performance.now(),
          gt = 100 / tt.santaMarketSize,
          Lt = 4 + .008 * Math.min(1e3, Nt - this.lastAt),
          Yt = Math.hypot(rt - this.lastLeft, Bt - this.lastTop) > Lt * gt;
        this.lastLeft = rt, this.lastTop = Bt, this.lastAt = Nt;
        const Dt = Yt ? -1 : this.here,
          dt = function(tt, rt, Bt, kt, St) {
            if (tt >= 0) {
              const rt = 100 / 3,
                [Nt, gt] = Zt(tt);
              if (Bt >= Nt - St && Bt <= Nt + rt + St && kt >= gt - St && kt <= gt + rt + St) return tt
            }
            return rt
          }(Dt, kt, rt, Bt, 1.5 * gt);
        if (dt !== this.here) {
          var xt, nt, Ut;
          this.here = dt;
          const rt = tt.santaMarketDistricts[dt];
          Dt >= 0 && Nt - (null !== (xt = this.bannerAt[dt]) && void 0 !== xt ? xt : -1 / 0) >= 8e3 ? (this.bannerAt[dt] = Nt, this.bannerSeq++, this.setBanner({
            key: rt,
            seq: this.bannerSeq,
            at: Nt
          })) : (null !== (nt = null === (Ut = this.getBanner()) || void 0 === Ut ? void 0 : Ut.key) && void 0 !== nt ? nt : rt) !== rt && this.setBanner(null)
        }
        var Mt, it;
        this.here !== this.drawnHere && (null === (Mt = this.drawnCell) || void 0 === Mt || Mt.removeAttribute(wt), this.drawnCell = St.querySelector(`[data-district="${this.here}"]`), null === (it = this.drawnCell) || void 0 === it || it.setAttribute(wt, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(tt) {
        null === tt && null === this.banner || (this.banner = tt, Mt.g.Fx(Qt, tt))
      }
    }

    function Ot(tt, rt) {
      if (!tt || "none" === tt.santaHintState || null === tt.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === tt.santaHintState) return {
        kind: "lost"
      };
      var Bt;
      if (null !== tt.santaHintScarf) return {
        kind: "look",
        scarf: tt.santaHintScarf,
        hat: null !== (Bt = tt.santaHintHat) && void 0 !== Bt ? Bt : null
      };
      const kt = null === rt || void 0 === rt ? void 0 : rt.santaMarketDistricts[tt.santaHintDistrict];
      return kt ? {
        kind: "district",
        district: kt
      } : {
        kind: "hunting"
      }
    }
    const jt = {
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
      Pt = ["blend", "clues", "bells", "tree", "coal"],
      ct = "secretSantaGiftedTipNext";
    const bt = "secretSantaTipChanged";
    class mt {
      constructor() {
        this.shown = null, this.count = 0, this.GN = null, this.hideTimer = null
      }
      rn(tt) {
        this.clearTimers(), this.GN = setTimeout((() => {
          var rt;
          this.GN = null;
          const {
            tip: Bt,
            next: kt
          } = function(tt, rt) {
            if ("caught" === tt || "coaled" === tt) return {
              tip: tt,
              next: rt
            };
            const Bt = rt % Pt.length;
            return {
              tip: Pt[Bt],
              next: Bt + 1
            }
          }(tt, null !== (rt = dt.i.getItem(ct)) && void 0 !== rt ? rt : 0);
          "gifted" === tt && dt.i.setItem(ct, kt), this.showNow({
            tip: Bt,
            id: ++this.count
          })
        }), 700)
      }
      show(tt) {
        this.clearTimers(), this.showNow({
          tip: tt,
          id: ++this.count
        })
      }
      showNaughty(tt, rt) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: Ot(tt, rt)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(tt) {
        this.set(tt), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(tt) {
        tt !== this.shown && (this.shown = tt, Mt.g.Fx(bt, tt))
      }
      clearTimers() {
        this.GN && (clearTimeout(this.GN), this.GN = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class yt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = tt, this.minSpanMs = rt, this.element = null, this.animation = null
      }
      bind(tt, rt, Bt) {
        this.element = tt, this.run(rt, Bt)
      }
      run(tt) {
        var rt;
        let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (rt = this.animation) || void 0 === rt || rt.cancel(), this.animation = null, !this.element || null === tt) return;
        const kt = Math.max(1, Bt, this.minSpanMs),
          St = kt - Bt,
          Nt = tt => Math.max(0, Math.min(1, tt / kt));
        this.animation = this.element.animate([this.at(Nt(Math.max(0, tt) + St)), this.at(Nt(St))], {
          duration: Math.max(1, tt),
          fill: "forwards"
        })
      }
    }

    function Ft() {
      return new yt((tt => ({
        opacity: .5 + .5 * tt
      })), 5e3)
    }
    class pt {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(tt, rt, Bt) {
        var kt, St;
        this.forgetOldRoundTrips(tt);
        const Nt = tt - this.lastPressAt;
        if (this.lastPressAt = tt, Nt < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || Bt || tt < this.cooldownUntil || null === rt) return 0;
        const gt = Math.max(0, rt.awaySpeed) * ((null !== (kt = this.averageRoundTrip) && void 0 !== kt ? kt : 300) / 1e3);
        return rt.distance + gt > 5 ? 0 : (this.state = "predicted", this.predictedAt = tt, 500 + (null !== (St = this.averageRoundTrip) && void 0 !== St ? St : 0))
      }
      rn(tt, rt, Bt) {
        const kt = rt > 0 || !Bt,
          St = "predicted" === this.state;
        return Bt && (this.cooldownUntil = tt + 1e3), kt && St ? this.learnRoundTrip(tt, tt - this.predictedAt) : kt && this.awaitingTimedOut(tt) && (this.timedOutPressAt = null), rt > 0 ? (this.state = "confirmed", St ? null : {
          kind: "start",
          ms: rt
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Bt
        })
      }
      expired(tt) {
        var rt;
        return !("predicted" !== this.state || tt - this.predictedAt < 1200 + (null !== (rt = this.averageRoundTrip) && void 0 !== rt ? rt : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(tt, tt - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var tt;
        const rt = this.recentRoundTrips.reduce(((tt, rt) => {
          let {
            ms: Bt
          } = rt;
          return Math.max(tt, Bt)
        }), null !== (tt = this.averageRoundTrip) && void 0 !== tt ? tt : 0);
        return Math.max(300, rt > 0 ? 1.5 * rt + 300 : 1e3)
      }
      awaitingTimedOut(tt) {
        return null !== this.timedOutPressAt && tt - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(tt) {
        for (; this.recentRoundTrips.length > 0 && tt - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(tt, rt) {
        const Bt = Math.min(2e3, Math.max(0, rt));
        this.averageRoundTrip = null === this.averageRoundTrip ? Bt : this.averageRoundTrip + .3 * (Bt - this.averageRoundTrip), this.recentRoundTrips.push({
          at: tt,
          ms: Bt
        })
      }
    }
    const st = "secretSantaHudChanged",
      Ct = "SecretSantaHudShown",
      Vt = "SecretSantaMatchOrFinish",
      Tt = "SecretSantaNaughtyLock",
      ut = ["Wrapping", "Naughty", "Cancelled"],
      Jt = {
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
    class At {
      constructor(tt) {
        this.onWrapStart = tt, this.view = Jt, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new yt((tt => ({
          strokeDashoffset: 1 - tt
        }))), this.targetGlow = Ft(), this.circleFade = Ft(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new pt, this.district = new ht, this.tips = new mt, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = tt => {
          this.map = tt, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = tt => {
          this.arrow = tt, this.drawnArrow = ""
        }, this.bindCountdown = tt => {
          this.countdown.bind(tt, this.hintMsLeft())
        }, this.bindTargetGlow = tt => {
          this.targetGlow.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = tt => {
          this.circleFade.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = tt => {
          var rt;
          this.stopRing(), this.ring = tt, this.ringFill = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SecretSantaRingFill")) && void 0 !== rt ? rt : null;
          const Bt = this.view.naughtyEndsAt - performance.now();
          tt && Bt > 0 && this.runRing("Naughty", Bt)
        }, this.bindFlash = tt => {
          var rt;
          null === (rt = this.flashAnimation) || void 0 === rt || rt.cancel(), this.flashAnimation = null, this.flash = tt
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(tt) {
        this.district.reset(), this.tips.clear(), this.Fx({
          ...this.view,
          market: tt,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(tt) {
        tt !== this.view.bells && this.Fx({
          ...this.view,
          bells: tt
        })
      }
      receiveHint(tt) {
        const rt = this.view.hint,
          Bt = qt(this.view.nextHintAt, performance.now() + tt.santaHintNextInMs, 1e3),
          kt = Bt > this.view.nextHintAt,
          St = !rt || rt.santaHintContract !== tt.santaHintContract || rt.santaHintDistrict !== tt.santaHintDistrict || rt.santaHintCircleX !== tt.santaHintCircleX || rt.santaHintCircleZ !== tt.santaHintCircleZ,
          Nt = "hunting" === tt.santaHintState && (kt || St) ? this.view.pulse + 1 : this.view.pulse;
        Nt !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Fx({
          ...this.view,
          hint: tt,
          nextHintAt: Bt,
          pulse: Nt
        }), this.restartCountdown()
      }
      receiveStatus(tt) {
        var rt, Bt;
        const kt = performance.now(),
          St = qt(this.view.endsAt, kt + tt.santaStatusMsLeft),
          Nt = tt.santaStatusNaughtyMs > 0 ? qt(this.view.naughtyEndsAt, kt + tt.santaStatusNaughtyMs) : 0,
          gt = 0 !== Nt && 0 === this.view.naughtyEndsAt,
          Lt = null !== (rt = tt.santaStatusTreeLitInMs) && void 0 !== rt ? rt : null,
          Yt = null === Lt ? 0 : qt(this.view.treeLitAt, kt + Lt),
          Dt = !0 === tt.santaStatusRush,
          dt = Dt && 0 === this.view.rushBannerAt ? kt : this.view.rushBannerAt;
        this.Fx({
          ...this.view,
          status: tt,
          endsAt: St,
          naughtyEndsAt: Nt,
          treeLitAt: Yt,
          rush: Dt,
          rushBannerAt: dt,
          shown: tt.santaStatusMsLeft > 0
        }), this.scheduleEnd(St - kt), gt ? (this.runRing("Naughty", tt.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Nt && null !== (Bt = this.ring) && void 0 !== Bt && Bt.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(tt, rt) {
        if (!this.view.shown) return;
        const Bt = this.wrap.press(tt, rt, this.view.naughtyEndsAt > tt);
        Bt > 0 && this.startWrapRing(Math.max(1, Bt - (performance.now() - tt)))
      }
      receiveWrap(tt, rt) {
        const Bt = this.wrap.rn(performance.now(), tt, rt);
        "start" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) ? this.startWrapRing(Bt.ms): "end" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) && this.endWrapRing(Bt.done)
      }
      snowBlink() {
        var tt, rt, Bt;
        null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel();
        this.flashAnimation = null !== (rt = null === (Bt = this.flash) || void 0 === Bt ? void 0 : Bt.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== rt ? rt : null
      }
      frame(tt, rt) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Bt,
          hint: kt
        } = this.view;
        if (!this.view.shown || !Bt || !rt || !this.arrow || !this.map) return;
        const [St, Nt] = Kt(Bt, rt[0], rt[2]), gt = Math.min(100, Math.max(0, St)), Lt = Math.min(100, Math.max(0, Nt)), Yt = Math.min(95, Math.max(5, gt)), Dt = Math.min(95, Math.max(5, Lt)), dt = Math.round(180 * function(tt) {
          return tt - it.f
        }(tt) / Math.PI), xt = `${Yt.toFixed(1)}% ${Dt.toFixed(1)}% ${dt}`;
        xt !== this.drawnArrow && (this.drawnArrow = xt, this.arrow.style.left = `${Yt.toFixed(1)}%`, this.arrow.style.top = `${Dt.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${dt}deg)`), this.district.update(Bt, gt, Lt, Xt(Bt, rt[0], rt[2]), this.map);
        const nt = "hunting" === (null === kt || void 0 === kt ? void 0 : kt.santaHintState) ? kt : null,
          Ut = null !== nt && function(tt, rt) {
            let [Bt, , kt] = rt;
            const {
              santaHintCircleX: St,
              santaHintCircleZ: Nt,
              santaHintCircleR: gt
            } = tt;
            return null !== St && null !== Nt && gt > 0 && Math.hypot(Bt - St, kt - Nt) <= gt
          }(nt, rt);
        Ut !== this.drawnInCircle && (this.drawnInCircle = Ut, this.map.toggleAttribute("data-in-circle", Ut))
      }
      dispose() {
        var tt;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Vt), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Ct, Tt), this.view = Jt
      }
      Fx(tt) {
        this.view = tt, document.body.classList.toggle(Ct, tt.shown), document.body.classList.toggle(Tt, tt.shown && 0 !== tt.naughtyEndsAt), tt.shown && (this.clearFinishEnd(), document.body.classList.add(Vt)), Mt.g.Fx(st, tt, !0)
      }
      scheduleEnd(tt) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Fx({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Vt)
          }), 13e3)
        }), tt)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var tt;
        return "hunting" === (null === (tt = this.view.hint) || void 0 === tt ? void 0 : tt.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const tt = this.hintMsLeft();
        this.countdown.run(tt), this.targetGlow.run(tt, this.targetFadeMs()), this.circleFade.run(tt, this.targetFadeMs())
      }
      runRing(tt, rt) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(tt);
        const [Bt, kt] = "Wrapping" === tt ? [ft, 0] : [0, ft], St = [{
          strokeDashoffset: Bt
        }, {
          strokeDashoffset: kt
        }], Nt = this.ringFill.animate(St, {
          duration: rt,
          fill: "forwards"
        });
        this.ringAnimation = Nt, "Naughty" === tt && (Nt.onfinish = () => {
          this.ringAnimation === Nt && this.stopRing()
        })
      }
      startWrapRing(tt) {
        this.runRing("Wrapping", tt), this.onWrapStart()
      }
      endWrapRing(tt) {
        const rt = this.ring;
        if (null === rt || void 0 === rt || !rt.classList.contains("Wrapping")) return;
        var Bt, kt;
        tt ? null === (Bt = this.ringAnimation) || void 0 === Bt || Bt.finish() : null === (kt = this.ringAnimation) || void 0 === kt || kt.pause();
        rt.classList.toggle("Cancelled", !tt);
        const St = rt.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: tt ? 1.6 : .8
        }], {
          duration: tt ? 350 : 300,
          easing: tt ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = St, St.onfinish = () => {
          this.ringEndAnimation === St && this.stopRing()
        }
      }
      stopRing() {
        var tt, rt, Bt;
        null === (tt = this.ringAnimation) || void 0 === tt || tt.cancel(), null === (rt = this.ringEndAnimation) || void 0 === rt || rt.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Bt = this.ring) || void 0 === Bt || Bt.classList.remove(...ut)
      }
    }

    function qt(tt, rt) {
      return 0 === tt || rt - tt > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? rt : Math.min(tt, rt)
    }
    var zt = Bt(1338);
    const lt = "secretSantaControlsShown",
      ot = (0, St.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const {
          isTouchScreen: Bt
        } = (0, Yt.j)(["isTouchScreen"]), kt = (0, Dt.x)(), {
          t: Nt
        } = (0, xt.B)(), gt = (0, Ut.g)(st, rt.getView()).shown, Mt = (0, nt.m)(), [it] = (0, St.useState)((() => {
          var tt;
          return null !== (tt = dt.i.getItem(lt)) && void 0 !== tt ? tt : 0
        })), [Wt, ft] = (0, St.useState)(it >= 2), [Kt, Zt] = (0, St.useState)(!1), Xt = (0, St.useRef)(!1), Qt = Bt && !kt, wt = !Wt && Kt && gt && !Qt;
        return (0, St.useEffect)((() => {
          if (!gt || Kt || Wt) return;
          const tt = setTimeout((() => {
            Zt(!0)
          }), 16500);
          return () => {
            clearTimeout(tt)
          }
        }), [gt, Kt, Wt]), (0, St.useEffect)((() => {
          !wt || Mt || Xt.current || (Xt.current = !0, dt.i.setItem(lt, it + 1))
        }), [wt, Mt, it]), (0, St.useEffect)((() => {
          !Wt && Kt && gt && Qt && (rt.tips.show("give"), dt.i.setItem(lt, it + 1), ft(!0))
        }), [Wt, Kt, gt, Qt, rt, it]), (0, nt.o)(wt ? "secretSanta" : null, Mt, (() => {
          ft(!0)
        })), wt ? (0, zt.jsxs)("div", {
          className: Lt()("ControlsTutorialDiv", {
            Covered: Mt
          }),
          children: [(0, zt.jsx)(nt.i, {}), (0, zt.jsx)(nt.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, zt.jsx)(nt.d, {
            header: Nt("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), kt && (0, zt.jsx)(nt.d, {
            header: Nt("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var et = Bt(91),
      Ht = Bt(1815),
      vt = Bt(42429),
      It = Bt(6548);

    function Gt() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Rt = (0, St.memo)((function(tt) {
      let {
        controller: rt,
        aim: Bt
      } = tt;
      const kt = (0, Ut.g)(st, rt.getView()).shown,
        {
          clientEscMenuOptions: Nt
        } = (0, Yt.j)(["clientEscMenuOptions"]),
        gt = Nt.touchActionButtons ? vt.d.Context : vt.d.Primary,
        [Lt, Dt] = (0, St.useState)(Gt);
      return (0, Ut.e)(It.c, (() => {
        Dt(Gt())
      })), kt && null !== Lt && void 0 !== Lt && Lt.isConnected ? (0, et.createPortal)((0, zt.jsx)(Et, {
        aim: Bt,
        slot: gt
      }, gt), Lt) : null
    }));

    function Et(tt) {
      let {
        aim: rt,
        slot: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, zt.jsx)(vt.b, {
        ref: rt.bindKey,
        slot: Bt,
        className: "SecretSantaGiveKey",
        label: kt("secretSantaHud:giveKey"),
        ...(0, vt.k)((tt => {
          tt && rt.press()
        })),
        children: (0, zt.jsx)(Ht.b, {
          name: "gift"
        })
      })
    }
    var tr = Bt(931);

    function rr(tt, rt, Bt) {
      const kt = Bt[0] - tt[0],
        St = Bt[2] - tt[2],
        Nt = Math.hypot(rt[0], rt[2]);
      let gt = tt[1];
      const Lt = Nt > 0 ? (kt * rt[0] + St * rt[2]) / Nt : 0;
      Lt > 0 && (gt += rt[1] / Nt * Lt), gt = Math.max(Bt[1], Math.min(Bt[1] + 1.8, gt));
      const Yt = [kt, gt - tt[1], St],
        Dt = Math.hypot(Yt[0], Yt[1], Yt[2]),
        dt = Math.hypot(rt[0], rt[1], rt[2]);
      if (0 === Dt || 0 === dt) return 0;
      const xt = (Yt[0] * rt[0] + Yt[1] * rt[1] + Yt[2] * rt[2]) / (Dt * dt);
      return 180 * Math.acos(Math.max(-1, Math.min(1, xt))) / Math.PI
    }
    const Br = [1, .82, .3],
      kr = tr.h.gM * tr.h.playerEyeToHeightRatio;
    class Sr {
      constructor(tt, rt) {
        this.api = tt, this.give = rt, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = tt => {
          this.key = tt, this.shownCheckedAt = -1 / 0, tt || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(tt, rt, Bt) {
        this.refreshShown();
        const kt = this.shown && rt && !Bt ? this.iM(tt, rt) : null;
        this.setPicked(kt), null !== kt && this.drawRing(kt)
      }
      press() {
        const tt = performance.now();
        null === this.picked || tt - this.lastSentAt < 300 || (this.lastSentAt = tt, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const tt = performance.now();
        if (tt - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = tt;
          const rt = this.key;
          this.setShown(null !== rt && null !== rt.offsetParent && "visible" === getComputedStyle(rt).visibility)
        }
      }
      setShown(tt) {
        tt !== this.shown && (this.shown = tt, document.body.classList.toggle("SecretSantaGiveKeyOn", tt))
      }
      iM(tt, rt) {
        const {
          api: Bt,
          drawn: kt,
          eye: St
        } = this;
        return St[0] = rt[0], St[1] = rt[1] + kr, St[2] = rt[2], this.candidates.length = 0, Bt.forEachEntity((Nt => {
            if (Bt.isLocalPlayer(Nt) || !Bt.isEntityInteractable(Nt) || !Bt.isEntityDrawn(Nt) || !Bt.readDrawnPosition(Nt, kt)) return;
            const gt = Math.hypot(kt[0] - rt[0], kt[1] - rt[1], kt[2] - rt[2]);
            if (gt > 5 || rr(St, tt.cameraDirection, kt) > 90) return;
            const Lt = this.feet[this.candidates.length] ??= [0, 0, 0];
            Lt[0] = kt[0], Lt[1] = kt[1], Lt[2] = kt[2], this.candidates.push({
              id: Nt,
              feet: Lt,
              distance: gt
            })
          })),
          function(tt, rt, Bt, kt) {
            var St, Nt;
            let gt = null,
              Lt = 1 / 0;
            for (const Yt of Bt) {
              const Bt = rr(tt, rt, Yt.feet);
              Bt > 20 || (Bt < Lt || Bt === Lt && null !== gt && Yt.distance < gt.distance) && kt(Yt) && (gt = Yt, Lt = Bt)
            }
            return null !== (St = null === (Nt = gt) || void 0 === Nt ? void 0 : Nt.id) && void 0 !== St ? St : null
          }(tt.cameraPosition, tt.cameraDirection, this.candidates, (tt => this.canSee(St, tt.feet)))
      }
      canSee(tt, rt) {
        const {
          api: Bt
        } = this, kt = rt[0] - tt[0], St = rt[1] + 1.2 - tt[1], Nt = rt[2] - tt[2], gt = Math.ceil(Math.hypot(kt, St, Nt) / .25);
        for (let Lt = 1; Lt < gt; Lt++) {
          const rt = Lt / gt;
          if (Bt.isSolidToPlayerBlockId(Bt.getBlockId(Math.floor(tt[0] + kt * rt), Math.floor(tt[1] + St * rt), Math.floor(tt[2] + Nt * rt)))) return !1
        }
        return !0
      }
      setPicked(tt) {
        var rt, Bt;
        tt !== this.picked && (this.picked = tt, null === (rt = this.key) || void 0 === rt || null === (Bt = rt.firstElementChild) || void 0 === Bt || Bt.classList.toggle("Lit", null !== tt), null === tt && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(tt) {
        const {
          anchor: rt
        } = this;
        if (!this.api.readDrawnPosition(tt, rt)) return;
        rt[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const tt = [],
            rt = [];
          for (let Bt = 0; Bt < 40; Bt++) {
            const kt = Bt / 40 * Math.PI * 2,
              [St, Nt] = [Math.cos(kt), Math.sin(kt)];
            tt.push(.48 * St, 0, .48 * Nt, .66 * St, 0, .66 * Nt);
            const [gt, Lt] = [2 * Bt, 2 * Bt + 1], [Yt, Dt] = [(Bt + 1) % 40 * 2, (Bt + 1) % 40 * 2 + 1];
            rt.push(gt, Lt, Dt, gt, Dt, Yt, gt, Dt, Lt, gt, Yt, Dt)
          }
          return {
            positions: tt,
            indices: rt
          }
        }(), {
          rgb: Br,
          alpha: .9
        }, rt));
        const Bt = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Bt, this.ringScale[2] = Bt, this.api.setGameMesh(this.ring, {
          anchor: rt,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Nr = Bt(42447),
      gr = Bt(6755),
      Lr = Bt(1357),
      Yr = Bt(1540),
      Dr = Bt(42459);
    const dr = (0, St.memo)((function(tt) {
      let {
        controller: rt,
        naughtyEndsAt: Bt
      } = tt;
      return (0, zt.jsxs)("div", {
        ref: rt.bindRing,
        className: "SecretSantaRing",
        children: [(0, zt.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, zt.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, zt.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: ft,
              strokeDashoffset: ft
            }
          })]
        }), Bt > 0 && (0, zt.jsx)(xr, {
          endsAt: Bt
        })]
      })
    }));

    function xr(tt) {
      let {
        endsAt: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)(), kt = (0, Dr.j)(rt);
      return kt <= 0 ? null : (0, zt.jsxs)(Yr.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, zt.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, zt.jsx)(Ht.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Bt("secretSantaHud:naughty")]
        }), (0, zt.jsx)("span", {
          children: Bt("secretSantaHud:naughtyWait", {
            seconds: kt
          })
        })]
      })
    }
    const nr = "user-magnifying-glass",
      Ur = "eyes",
      Mr = "tree-christmas",
      ir = {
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

    function Wr(tt) {
      return tt && ir[tt] || "snowflake"
    }
    const fr = "SecretSantaDistrictBanner",
      Kr = {
        animationDuration: "2200ms"
      },
      Zr = (0, St.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const {
          t: Bt
        } = (0, xt.B)(), kt = (0, Ut.g)(Qt, rt.district.getBanner()), [Nt, gt] = (0, St.useState)(null), Yt = function(tt) {
          const [rt, Bt] = (0, St.useState)(-1);
          return (0, St.useEffect)((() => {
            if (!tt) return;
            const {
              seq: rt,
              element: kt
            } = tt, St = () => {
              const tt = null === kt.nextElementSibling;
              return tt && Bt(rt), tt
            };
            if (St() || !kt.parentElement) return;
            const Nt = new MutationObserver((() => {
              St() && Nt.disconnect()
            }));
            return Nt.observe(kt.parentElement, {
              childList: !0
            }), () => {
              Nt.disconnect()
            }
          }), [tt]), rt
        }(Nt);
        return kt && kt.seq !== Yt ? (0, zt.jsxs)(Yr.d, {
          level: 3,
          surface: "hud",
          className: Lt()(fr, `District-${kt.key}`),
          style: Kr,
          onAnimationEnd: tt => {
            tt.target === tt.currentTarget && gt({
              seq: kt.seq,
              element: tt.currentTarget
            })
          },
          children: [(0, zt.jsx)(Yr.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, zt.jsx)(Ht.b, {
              name: Wr(kt.key)
            })
          }), Bt(`secretSantaHud:district_${kt.key}`)]
        }, kt.seq) : null
      }));
    var Xr = Bt(2625),
      Qr = Bt(1518);
    const wr = "\x01",
      hr = "\x02";

    function Or(tt) {
      let {
        scarf: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaScarf", `Scarf-${rt}`, Bt),
        children: [(0, zt.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), kt(`secretSantaHud:scarfName_${rt}`)]
      })
    }
    const jr = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Pr(tt) {
      let {
        hat: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaHat", `Hat-${rt}`, Bt),
        children: [(0, zt.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: jr[rt],
          alt: "",
          draggable: !1
        }), kt(`secretSantaHud:hatName_${rt}`)]
      })
    }

    function cr(tt) {
      let {
        district: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaDistrictName", void 0 !== rt && `District-${rt}`, Bt),
        children: [(0, zt.jsx)(Ht.b, {
          name: Wr(rt)
        }), " ", void 0 !== rt ? kt(`secretSantaHud:district_${rt}`) : "?"]
      })
    }

    function br(tt) {
      let {
        scarf: rt,
        hat: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, zt.jsx)(zt.Fragment, {
        children: mr(kt("secretSantaHud:lookName", {
          scarf: wr,
          hat: hr
        }), (0, zt.jsx)(Or, {
          scarf: rt
        }), (0, zt.jsx)(Pr, {
          hat: Bt
        }))
      })
    }

    function mr(tt) {
      for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
      const Nt = [];
      return tt.split(wr).forEach(((tt, rt) => {
        rt > 0 && Nt.push(Bt[0]), tt.split(hr).forEach(((tt, rt) => {
          rt > 0 && Nt.push(Bt[1]), Nt.push(tt)
        }))
      })), Nt.map(((tt, rt) => (0, zt.jsx)(St.Fragment, {
        children: tt
      }, rt)))
    }
    const yr = {
        circle: {
          icon: nr,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: nr,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Mr,
          text: "secretSantaHud:targetLit"
        }
      },
      Fr = (0, St.memo)((function(tt) {
        var rt, Bt, kt;
        let {
          controller: Nt,
          market: gt,
          hint: Yt,
          nextHintAt: Dt,
          pulse: dt,
          rush: nt
        } = tt;
        const {
          t: Ut
        } = (0, xt.B)(), Mt = (0, Xr.h)("hiddenPlayerNames"), it = null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.santaHintState) && void 0 !== rt ? rt : "none", Wt = null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.santaHintTargetName) && void 0 !== Bt ? Bt : null, ft = null !== Wt && (0, zt.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Qr.e)(Wt, Mt)
        }), Kt = "hunting" === it && null !== Yt, Zt = Kt && !0 === Yt.santaHintTreeLit, Xt = function(tt, rt) {
          const [Bt, kt] = (0, St.useState)(null);
          rt && (null === Bt || void 0 === Bt ? void 0 : Bt.contract) !== tt && kt({
            contract: tt,
            until: performance.now() + 1e4
          });
          const Nt = (null === Bt || void 0 === Bt ? void 0 : Bt.contract) === tt ? Bt.until : 0,
            gt = (0, Dr.j)(Nt);
          0 !== Nt && 0 === gt && kt({
            contract: tt,
            until: 0
          });
          return rt && gt > 0
        }(null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.santaHintContract) && void 0 !== kt ? kt : 0, Kt && Yt.santaHintCircleR > 0 && !Zt && !nt), Qt = Kt && !0 === Yt.santaHintCatchUp, wt = Ot(Yt, gt);
        let ht, jt = `${it}-${null!==Wt&&void 0!==Wt?Wt:""}`;
        if ("noGiftee" === wt.kind) ht = Ut("secretSantaHud:finding");
        else if ("lost" === wt.kind) ht = (0, zt.jsxs)(zt.Fragment, {
          children: [(0, zt.jsx)(Ht.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", mr(Ut("secretSantaHud:lostLine", {
            name: wr
          }), ft)]
        });
        else if ("look" === wt.kind) {
          var Pt;
          jt += `-scarf-${wt.scarf}-${null!==(Pt=wt.hat)&&void 0!==Pt?Pt:""}`, ht = mr(Ut("secretSantaHud:lookingFor", {
            name: wr,
            clue: hr
          }), ft, (0, zt.jsx)(ar, {
            scarf: wt.scarf,
            hat: wt.hat
          }))
        } else {
          const tt = "district" === wt.kind ? wt.district : void 0;
          jt += `-district-${null!==tt&&void 0!==tt?tt:"?"}`, ht = mr(Ut("secretSantaHud:findIn", {
            name: wr,
            district: hr
          }), ft, (0, zt.jsx)(cr, {
            district: tt,
            className: "SecretSantaClueChip"
          }))
        }
        const [ct, bt] = (0, St.useState)({
          key: jt,
          pulse: dt
        });
        ct.key !== jt && bt({
          key: jt,
          pulse: dt
        });
        const mt = ct.key === jt && dt !== ct.pulse;
        return (0, zt.jsxs)(Yr.d, {
          level: 3,
          surface: "hud",
          className: Lt()("SecretSantaTarget", `State-${it}`),
          children: [ht, "hunting" === it && (0, zt.jsxs)(zt.Fragment, {
            children: [(0, zt.jsx)(pr, {
              controller: Nt,
              nextHintAt: Dt,
              note: Zt ? "lit" : Xt ? Qt ? "catchUp" : "circle" : null
            }), mt && (0, zt.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, dt)]
          })]
        }, jt)
      }));

    function pr(tt) {
      let {
        controller: rt,
        nextHintAt: Bt,
        note: kt
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = (0, Dr.j)(Bt), [Lt, Yt] = (0, St.useState)(null), [Dt, dt] = (0, St.useState)(null);
      (0, St.useLayoutEffect)((() => {
        if (!Lt) return;
        const tt = () => {
          const tt = Lt.offsetWidth,
            rt = Lt.offsetHeight;
          dt((Bt => Bt && Bt.width === tt && Bt.height === rt ? Bt : {
            width: tt,
            height: rt
          }))
        };
        tt();
        const rt = new ResizeObserver(tt);
        return rt.observe(Lt), () => {
          rt.disconnect()
        }
      }), [Lt]);
      return (0, zt.jsxs)(zt.Fragment, {
        children: [(0, zt.jsx)("div", {
          ref: Yt,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Dt && Dt.width > 8 && Dt.height > 8 && (0, zt.jsx)("svg", {
            viewBox: `0 0 ${Dt.width} ${Dt.height}`,
            children: (0, zt.jsx)("path", {
              ref: rt.bindCountdown,
              d: `M${Dt.width/2} 2H${Dt.width-2}V${Dt.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === kt ? (0, zt.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, zt.jsx)(Ht.b, {
            name: "arrows-rotate"
          }), " ", Nt("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, gt)
          })]
        }) : (0, zt.jsx)(sr, {
          kind: kt
        }, kt)]
      })
    }

    function ar(tt) {
      let {
        scarf: rt,
        hat: Bt
      } = tt;
      return (0, zt.jsxs)(zt.Fragment, {
        children: [(0, zt.jsx)(Or, {
          scarf: rt,
          className: "SecretSantaClueChip"
        }), null !== Bt && (0, zt.jsxs)(zt.Fragment, {
          children: [(0, zt.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, zt.jsx)(Pr, {
            hat: Bt,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function sr(tt) {
      let {
        kind: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)(), {
        icon: kt,
        text: St
      } = yr[rt];
      return (0, zt.jsxs)("div", {
        className: Lt()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${rt}`),
        children: [(0, zt.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, zt.jsx)(Ht.b, {
            name: kt
          })
        }), " ", Bt(St)]
      })
    }
    const Cr = "SecretSantaTip",
      Vr = (0, St.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const {
          t: Bt
        } = (0, xt.B)(), kt = (0, Ut.g)(bt, rt.tips.getShown());
        return kt ? (0, zt.jsxs)(Yr.d, {
          level: 3,
          surface: "panel",
          className: Lt()(Cr, {
            Naughty: "naughty" === kt.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, zt.jsx)(Yr.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, zt.jsx)(Ht.b, {
              name: jt[kt.tip]
            })
          }), (0, zt.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === kt.tip ? (0, zt.jsxs)(zt.Fragment, {
              children: [(0, zt.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Bt("secretSantaHud:naughty")
              }), (0, zt.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, zt.jsx)(Tr, {
                  clue: kt.clue
                })
              }), (0, zt.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Bt("secretSantaHud:naughtyRule")
              })]
            }) : (0, zt.jsxs)(zt.Fragment, {
              children: [(0, zt.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, zt.jsx)(Ht.b, {
                  name: "lightbulb"
                }), " ", Bt("secretSantaHud:tipTitle")]
              }), (0, zt.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Bt(`secretSantaHud:tip_${kt.tip}`)
              })]
            })
          })]
        }, kt.id) : null
      }));

    function Tr(tt) {
      let {
        clue: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)();
      switch (rt.kind) {
        case "look":
          return (0, zt.jsx)(zt.Fragment, {
            children: mr(Bt("secretSantaHud:naughtyLook", {
              clue: wr
            }), null === rt.hat ? (0, zt.jsx)(Or, {
              scarf: rt.scarf
            }) : (0, zt.jsx)(br, {
              scarf: rt.scarf,
              hat: rt.hat
            }))
          });
        case "district":
          return (0, zt.jsx)(zt.Fragment, {
            children: mr(Bt("secretSantaHud:naughtyDistrict", {
              district: wr
            }), (0, zt.jsx)(cr, {
              district: rt.district
            }))
          });
        case "hunting":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return rt
      }
    }
    var ur = Bt(2534);
    const Jr = "SecretSantaNextStep",
      Ar = (0, St.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const {
          status: Bt,
          hint: kt,
          market: St,
          bells: Nt
        } = (0, Ut.g)(st, rt.getView()), gt = function(tt, rt, Bt, kt) {
          if (!0 !== (null === tt || void 0 === tt ? void 0 : tt.santaStatusFirstMatch)) return null;
          if (0 !== kt) return {
            kind: "santaClose"
          };
          if ("lost" === (null === rt || void 0 === rt ? void 0 : rt.santaHintState)) return {
            kind: "lost"
          };
          if (!rt || "hunting" !== rt.santaHintState || null === rt.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== rt.santaHintScarf) return {
            kind: "look",
            scarf: rt.santaHintScarf
          };
          const St = null === Bt || void 0 === Bt ? void 0 : Bt.santaMarketDistricts[rt.santaHintDistrict];
          return St ? {
            kind: "district",
            district: St
          } : {
            kind: "blend"
          }
        }(Bt, kt, St, Nt);
        return gt ? (0, zt.jsxs)(Yr.d, {
          level: 3,
          surface: "hud",
          className: Lt()(Jr, {
            Danger: "santaClose" === gt.kind
          }),
          children: [(0, zt.jsx)(Ht.b, {
            name: "santaClose" === gt.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, zt.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, zt.jsx)(qr, {
              step: gt
            })
          })]
        }) : null
      }));

    function qr(tt) {
      let {
        step: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)(), {
        isTouchScreen: kt
      } = (0, Yt.j)(["isTouchScreen"]), St = (0, Dt.x)();
      switch (rt.kind) {
        case "santaClose":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:stepLost")
          });
        case "district":
          return (0, zt.jsx)(zt.Fragment, {
            children: mr(Bt("secretSantaHud:stepDistrict", {
              district: wr
            }), (0, zt.jsxs)("span", {
              className: Lt()("SecretSantaDistrictName", `District-${rt.district}`),
              children: [(0, zt.jsx)(Ht.b, {
                name: Wr(rt.district)
              }), " ", Bt(`secretSantaHud:district_${rt.district}`)]
            }))
          });
        case "look":
          return kt && !St ? (0, zt.jsx)(zt.Fragment, {
            children: mr(Bt("secretSantaHud:stepLookTouch", {
              clue: wr,
              give: Bt("secretSantaHud:giveKey")
            }), (0, zt.jsx)(Or, {
              scarf: rt.scarf
            }))
          }) : (0, zt.jsx)(zt.Fragment, {
            children: mr(Bt("secretSantaHud:stepLookKey", {
              clue: wr,
              key: hr
            }), (0, zt.jsx)(Or, {
              scarf: rt.scarf
            }), (0, zt.jsx)(ur.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, zt.jsx)(zt.Fragment, {
            children: Bt("secretSantaHud:stepBlend")
          });
        default:
          return rt
      }
    }
    const zr = "SecretSantaRushBanner",
      lr = {
        animationDuration: "4500ms"
      },
      or = (0, St.memo)((function(tt) {
        let {
          shownAt: rt
        } = tt;
        const {
          t: Bt
        } = (0, xt.B)(), kt = (0, Dr.j)(0 === rt ? 0 : rt + 4500);
        return 0 === rt || 0 === kt ? null : (0, zt.jsxs)(Yr.d, {
          level: 3,
          className: zr,
          style: lr,
          children: [(0, zt.jsx)(Yr.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, zt.jsx)(Ht.b, {
              name: "bells"
            })
          }), (0, zt.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, zt.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Bt("secretSantaHud:rushTitle")
            }), (0, zt.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Bt("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function er(tt) {
      let {
        litAt: rt,
        hunters: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), St = (0, Dr.j)(rt);
      return (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: St <= 0
        }),
        children: [(0, zt.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, zt.jsx)(Ht.b, {
            name: Mr
          })
        }), " ", St > 0 ? kt("secretSantaHud:treeLightsOn", {
          seconds: St
        }) : kt(Bt > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Hr(tt) {
      let {
        on: rt
      } = tt;
      return (0, zt.jsx)("span", {
        className: Lt()("SecretSantaTreeLightString", {
          On: rt
        }),
        "aria-hidden": "true"
      })
    }
    const vr = (0, St.memo)((function(tt) {
      var rt, Bt;
      let {
        controller: St,
        market: Nt,
        hint: gt,
        pulse: Yt,
        treeLightsOn: Dt,
        santaDistricts: dt
      } = tt;
      const {
        t: nt
      } = (0, xt.B)(), Ut = null !== (rt = null === gt || void 0 === gt ? void 0 : gt.santaHintState) && void 0 !== rt ? rt : "none", Mt = "hunting" === Ut && gt ? gt.santaHintDistrict : -1, it = null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.santaMarketDistricts) && void 0 !== Bt ? Bt : kt, Wt = "hunting" === Ut && Nt && gt ? function(tt, rt) {
        const {
          santaHintCircleX: Bt,
          santaHintCircleZ: kt,
          santaHintCircleR: St,
          santaHintContract: Nt
        } = rt;
        if (null === Bt || null === kt || St <= 0) return null;
        const [gt, Lt] = Kt(tt, Bt, kt), Yt = 200 * St / tt.santaMarketSize, Dt = Gr(gt), dt = Math.sqrt(Math.max(0, (Yt / 2) ** 2 - (Dt - gt) ** 2)), xt = Gr(Lt - dt >= 9 ? Lt - dt : Lt + dt);
        return {
          left: gt,
          top: Lt,
          size: Yt,
          contract: Nt,
          badgeLeft: Dt,
          badgeTop: xt
        }
      }(Nt, gt) : null;
      return (0, zt.jsxs)(Yr.d, {
        level: 3,
        ref: St.bindMap,
        className: Lt()("SecretSantaMinimap", `State-${Ut}`, {
          WithCircle: null !== Wt
        }),
        children: [(0, zt.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, zt.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: it.map(((tt, rt) => (0, zt.jsxs)("div", {
            className: Lt()("SecretSantaDistrict", `District-${tt}`, {
              Target: rt === Mt
            }),
            "data-district": rt,
            children: [(0, zt.jsx)(Yr.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, zt.jsx)(Ht.b, {
                name: Wr(tt)
              })
            }), (0, zt.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: nt(`secretSantaHud:district_${tt}`)
            }), "greatTree" === tt && (0, zt.jsx)(Hr, {
              on: Dt
            })]
          }, tt)))
        }), Mt >= 0 && (0, zt.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Ir(Mt),
          children: [(0, zt.jsx)("div", {
            ref: St.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, zt.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Yt)]
        }), dt.map((tt => (0, zt.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Ir(tt),
          "aria-label": nt("secretSantaHud:santaArea"),
          children: (0, zt.jsx)(Yr.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, zt.jsx)(Ht.b, {
              name: Ur
            })
          })
        }, tt))), Wt && (0, zt.jsxs)("div", {
          ref: St.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, zt.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Wt.left}%`,
              top: `${Wt.top}%`,
              width: `${Wt.size}%`,
              height: `${Wt.size}%`
            }
          }, Wt.contract), (0, zt.jsx)(Yr.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Wt.badgeLeft}%`,
              top: `${Wt.badgeTop}%`
            },
            children: (0, zt.jsx)(Ht.b, {
              name: nr
            })
          }, `badge-${Wt.contract}`)]
        }), (0, zt.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, zt.jsx)("div", {
            ref: St.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, zt.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, zt.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, zt.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, zt.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Ut && (0, zt.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, zt.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, zt.jsx)(Ht.b, {
              name: "snowflake"
            })
          }), (0, zt.jsx)("span", {
            className: "SmallTextBold",
            children: nt("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Ir(tt) {
      const [rt, Bt] = Zt(tt);
      return {
        left: `${rt}%`,
        top: `${Bt}%`
      }
    }

    function Gr(tt) {
      return Math.min(91, Math.max(9, tt))
    }

    function Rr(tt) {
      let {
        bells: rt
      } = tt;
      return (0, zt.jsx)("div", {
        className: Lt()("SecretSantaFrost", `Bells-${rt}`),
        "aria-hidden": "true",
        children: (0, zt.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Er(tt) {
      let {
        bells: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)();
      return (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${rt}`),
        children: [(0, zt.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, zt.jsx)(Ht.b, {
            name: "bell"
          })
        }), " ", Bt(2 === rt ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const tB = [],
      rB = [fr, zr, Cr, Jr];

    function BB(tt) {
      var rt, Bt;
      let {
        controller: kt
      } = tt;
      const St = (0, Ut.g)(st, kt.getView());
      return (0, zt.jsxs)(zt.Fragment, {
        children: [St.shown && (0, zt.jsx)(Rr, {
          bells: St.bells
        }), (0, zt.jsx)("div", {
          ref: kt.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, zt.jsx)(dr, {
          controller: kt,
          naughtyEndsAt: St.naughtyEndsAt
        }), St.shown && (0, zt.jsxs)(zt.Fragment, {
          children: [(0, zt.jsx)(YB, {
            controller: kt,
            status: St.status,
            endsAt: St.endsAt,
            bells: St.bells,
            treeLitAt: St.treeLitAt,
            rush: St.rush,
            rushBannerAt: St.rushBannerAt
          }), (0, zt.jsx)(kB, {
            controller: kt,
            market: St.market,
            hint: St.hint,
            pulse: St.pulse,
            treeLightsOn: 0 !== St.treeLitAt,
            rush: St.rush,
            santaDistricts: null !== (rt = null === (Bt = St.status) || void 0 === Bt ? void 0 : Bt.santaStatusSantaDistricts) && void 0 !== rt ? rt : tB
          }), (0, zt.jsx)(Nr.i, {
            children: (0, zt.jsx)(Fr, {
              controller: kt,
              market: St.market,
              hint: St.hint,
              nextHintAt: St.nextHintAt,
              pulse: St.pulse,
              rush: St.rush
            })
          })]
        })]
      })
    }

    function kB(tt) {
      let {
        controller: rt,
        market: Bt,
        hint: kt,
        pulse: Nt,
        treeLightsOn: gt,
        rush: Yt,
        santaDistricts: Dt
      } = tt;
      const {
        t: dt
      } = (0, xt.B)(), [nt, Ut] = (0, St.useState)(null);
      (0, It.u)(nt, SB);
      const Mt = Yt ? Dt : tB;
      return (0, zt.jsx)("div", {
        ref: Ut,
        className: Lt()("SecretSantaMapPanel", {
          WithLegendRoom: Yt
        }),
        children: (0, zt.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, zt.jsx)(vr, {
            controller: rt,
            market: Bt,
            hint: kt,
            pulse: Nt,
            treeLightsOn: gt,
            santaDistricts: Mt
          }), Yt && (0, zt.jsxs)(Yr.d, {
            level: 3,
            surface: "hud",
            className: Lt()("SecretSantaMapLegend", {
              Empty: 0 === Mt.length
            }),
            children: [(0, zt.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, zt.jsx)(Ht.b, {
                name: Ur
              })
            }), (0, zt.jsx)("span", {
              children: dt("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function SB(tt) {
      const rt = () => {
        const rt = tt.getBoundingClientRect();
        let Bt = 0;
        for (const tt of LB()) tt.left < rt.right && tt.right > rt.left && (Bt = Math.max(Bt, tt.bottom));
        const kt = (0, It.m)(rt.left, rt.right, Bt);
        NB(tt, "--ss-map-top", Bt + 6), NB(tt, "--ss-map-bottom", null === kt ? null : (0, It.j)(tt) - kt + 6)
      };
      rt();
      const Bt = gB(rt);
      return {
        layout: rt,
        clear: () => {
          Bt(), tt.style.removeProperty("--ss-map-top"), tt.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function NB(tt, rt, Bt) {
      const kt = null === Bt ? "" : `${Math.ceil(Bt)}px`;
      tt.style.getPropertyValue(rt) !== kt && tt.style.setProperty(rt, kt)
    }

    function gB(tt) {
      const rt = document.querySelector(`.${gr.x}`),
        Bt = new ResizeObserver(tt);
      for (const Nt of [document.querySelector(gr.t), rt]) Nt && Bt.observe(Nt);
      const kt = new MutationObserver(tt),
        St = null === rt || void 0 === rt ? void 0 : rt.querySelector(".TopRightElementsRight");
      return St && kt.observe(St, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Bt.disconnect(), kt.disconnect()
      }
    }

    function LB() {
      const tt = `.${gr.x}`,
        rt = document.querySelectorAll(`${gr.t}, ${tt} .TopRightIcon, ${tt} .CondensedSocialBarInner`);
      return Array.from(rt, (tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0 && tt.height > 0))
    }
    const YB = (0, St.memo)((function(tt) {
      let {
        controller: rt,
        status: Bt,
        endsAt: kt,
        bells: Nt,
        treeLitAt: gt,
        rush: Lt,
        rushBannerAt: Yt
      } = tt;
      const {
        t: Dt
      } = (0, xt.B)(), [dt, nt] = (0, St.useState)(null);
      return function(tt) {
        (0, St.useLayoutEffect)((() => {
          if (!tt) return;
          const rt = document.documentElement;
          let Bt = 0,
            kt = window.innerWidth;
          const St = () => {
              tt.style.removeProperty("top");
              const kt = LB(),
                St = Array.from(tt.children).filter((tt => tt instanceof HTMLElement && !rB.some((rt => tt.classList.contains(rt))))),
                Nt = tt.getBoundingClientRect(),
                gt = tt => {
                  const rt = Nt.left + tt.offsetLeft,
                    Bt = Nt.top + tt.offsetTop;
                  return {
                    left: rt,
                    right: rt + tt.offsetWidth,
                    top: Bt,
                    bottom: Bt + tt.offsetHeight
                  }
                },
                Lt = St.map(gt);
              let Yt = 0;
              for (let tt = 0; tt < kt.length; tt++) {
                let tt = Yt;
                for (const rt of Lt)
                  for (const Bt of kt) {
                    rt.left < Bt.right + gr.m && rt.right > Bt.left - gr.m && rt.top + Yt < Bt.bottom + 4 && rt.bottom + Yt > Bt.top && (tt = Math.max(tt, Math.ceil(Bt.bottom + 4 - rt.top)))
                  }
                if (tt === Yt) break;
                Yt = tt
              }
              Yt > 0 && (tt.style.top = `${tt.getBoundingClientRect().top+Yt}px`);
              const Dt = tt.querySelector(`:scope > .${Jr}`),
                dt = Math.max(0, ...[...Lt, ...Dt ? [gt(Dt)] : []].map((tt => tt.bottom - Nt.top)));
              (0, Lr.v)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Bt = Math.max(Bt, Math.ceil(tt.getBoundingClientRect().top + dt)), rt.style.setProperty("--ss-top-bar-bottom", `${Bt}px`))
            },
            Nt = () => {
              window.innerWidth !== kt && (kt = window.innerWidth, Bt = 0), St()
            };
          St();
          const gt = new ResizeObserver(St);
          gt.observe(tt);
          const Lt = gB(St),
            Yt = new MutationObserver((tt => {
              tt.some((tt => {
                const rt = tt.target instanceof Element ? tt.target : tt.target.parentElement;
                return !(null !== rt && void 0 !== rt && rt.closest(".SecretSantaClock"))
              })) && St()
            }));
          Yt.observe(tt, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Dt = new MutationObserver((tt => {
              tt.some((tt => tt.target instanceof Element && tt.target.classList.contains("Chat"))) && St()
            })),
            dt = document.querySelector(".TopLeftElements");
          return dt && Dt.observe(dt, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Nt), () => {
            gt.disconnect(), Lt(), Yt.disconnect(), Dt.disconnect(), window.removeEventListener("resize", Nt), rt.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [tt])
      }(dt), (0, zt.jsxs)("div", {
        ref: nt,
        className: "SecretSantaTop",
        children: [(0, zt.jsxs)(Yr.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, zt.jsx)(DB, {
            endsAt: kt,
            rush: Lt
          }), Bt && (0, zt.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, zt.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, zt.jsx)(Ht.b, {
                name: "star"
              }), " ", Bt.santaStatusPoints]
            }, Bt.santaStatusPoints), (0, zt.jsx)("span", {
              className: "SecretSantaRank",
              children: Dt("secretSantaHud:rank", {
                rank: Bt.santaStatusRank,
                players: Bt.santaStatusPlayers
              })
            })]
          })]
        }), Bt && (0, zt.jsx)(dB, {
          status: Bt,
          bells: Nt,
          treeLitAt: gt
        }), (0, zt.jsx)(Ar, {
          controller: rt
        }), (0, zt.jsx)(Zr, {
          controller: rt
        }), (0, zt.jsx)(or, {
          shownAt: Yt
        }), (0, zt.jsx)(Vr, {
          controller: rt
        })]
      })
    }));

    function DB(tt) {
      let {
        endsAt: rt,
        rush: Bt
      } = tt;
      const kt = (0, Dr.j)(rt);
      return 0 === rt ? (0, zt.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, zt.jsxs)("span", {
        className: Lt()("SecretSantaClock", {
          Rush: Bt,
          Urgent: kt <= 30
        }),
        children: [(0, zt.jsx)(Ht.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, zt.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Dr.e)(kt)
        }, Bt ? kt : void 0)]
      })
    }
    const dB = (0, St.memo)((function(tt) {
      let {
        status: rt,
        bells: Bt,
        treeLitAt: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)(), Nt = Math.min(2, Math.max(0, rt.santaStatusHunters)), gt = rt.santaStatusScarf, Lt = (0, zt.jsx)(br, {
        scarf: gt,
        hat: rt.santaStatusHat
      });
      let Yt = (0, zt.jsx)("span", {
        children: mr(St("secretSantaHud:youWearLook", {
          look: wr
        }), Lt)
      });
      if (rt.santaStatusKnown) {
        const tt = rt.santaStatusHatKnown ? mr(St("secretSantaHud:spottedLook", {
          look: wr
        }), Lt) : mr(St("secretSantaHud:spottedScarf", {
          scarf: wr
        }), (0, zt.jsx)(Or, {
          scarf: gt
        }));
        Yt = (0, zt.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, zt.jsx)(Ht.b, {
            name: "eye"
          }), " ", tt]
        })
      }
      let Dt = null;
      return 0 !== kt ? Dt = (0, zt.jsx)(er, {
        litAt: kt,
        hunters: Nt
      }) : 0 !== Bt ? Dt = (0, zt.jsx)(Er, {
        bells: Bt
      }) : Nt > 0 && (Dt = (0, zt.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, zt.jsx)(Ht.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", St(1 === Nt ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, zt.jsxs)(Yr.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Dt, Yt]
      }, Nt)
    }));
    var xB = Bt(3846);
    const nB = [226, 36, 52],
      UB = [246, 250, 255],
      MB = [168, 214, 255],
      iB = [24, 24, 28],
      WB = [44, 44, 50],
      fB = [112, 112, 122],
      KB = [255, 112, 36];

    function ZB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [tt[0], tt[1], tt[2], Bt],
        maxColor: [rt[0], rt[1], rt[2], Bt]
      }, {
        timeFraction: 1,
        minColor: [tt[0], tt[1], tt[2], 0],
        maxColor: [rt[0], rt[1], rt[2], 0]
      }]
    }

    function XB(tt, rt, Bt) {
      let [kt, St, Nt] = tt;
      return {
        pos1: [kt - rt, St, Nt - rt],
        pos2: [kt + rt, St + Bt, Nt + rt]
      }
    }

    function QB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Bt = .45 * rt;
      return [{
        texture: "square_particle",
        ...XB(tt, Bt, 1.4 * rt),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * rt,
        maxSize: .34 * rt,
        manualEmitCount: Math.round(26 * rt),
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
        colorGradients: ZB(WB, fB, .95),
        hideDist: 48,
        blendMode: xB.b.Standard
      }, {
        texture: "square_particle",
        ...XB(tt, .6 * Bt, 1.2 * rt),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * rt),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [iB[0], iB[1], iB[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [iB[0], iB[1], iB[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: xB.b.Standard
      }, {
        texture: "glint",
        ...XB(tt, .7 * Bt, 1.2 * rt),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * rt),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ZB(KB, nB),
        hideDist: 48,
        blendMode: xB.b.Add
      }]
    }

    function wB(tt, rt) {
      return {
        texture: "glint",
        ...XB(tt, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: rt,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ZB(UB, MB),
        hideDist: 16,
        blendMode: xB.b.Add
      }
    }
    var hB = Bt(112);
    const OB = "harp_pling",
      jB = "cloth1",
      PB = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      cB = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      bB = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      mB = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      yB = "keysJingle",
      FB = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      pB = [.6, 1.35],
      aB = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function sB(tt, rt) {
      return 1 === rt ? tt : {
        ...tt,
        manualEmitCount: Math.max(1, Math.round(tt.manualEmitCount * rt))
      }
    }
    class CB {
      constructor(tt, rt) {
        this.api = tt, this.localPlayerId = rt, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, hB.isMobile)() ? .6 : 1, tt.preloadSounds([OB, yB, jB])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(tt) {
        const rt = this.hint;
        this.hint = tt, "none" !== tt.santaHintState && (rt && rt.santaHintContract === tt.santaHintContract ? null === rt.santaHintScarf && null !== tt.santaHintScarf ? this.play(cB) : null === rt.santaHintHat && null !== tt.santaHintHat && this.play(bB) : this.play(PB))
      }
      receiveStatus(tt) {
        (tt.santaStatusKnown && !this.spotted || tt.santaStatusHatKnown && !this.hatSpotted) && this.play(mB), this.spotted = tt.santaStatusKnown, this.hatSpotted = tt.santaStatusHatKnown;
        const rt = !0 === tt.santaStatusRush;
        if (rt !== this.rush) {
          if (this.rush = rt, rt) {
            const [tt, rt] = pB;
            this.api.playSound(this.localPlayerId, yB, tt, rt), this.play(aB)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, jB, .5, 1.2)
      }
      setBells(tt) {
        this.bells = tt;
        const rt = FB[tt],
          [Bt, kt] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((tt, St) => {
          var Nt;
          const [gt, Lt] = null !== (Nt = rt[St]) && void 0 !== Nt ? Nt : [0, 1], Yt = Math.min(1, gt * Bt), Dt = Lt * kt;
          var dt;
          (0 === Yt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = Yt, Yt > 0 && Dt !== tt.rate) && (tt.rate = Dt, null === (dt = tt.sound) || void 0 === dt || dt.rate(Dt))
        }))
      }
      receiveFx(tt) {
        let {
          santaFxKind: rt,
          santaFxAt: Bt
        } = tt;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === rt) Bt && this.burst(QB(Bt));
          else if ("toTunnel" === rt) this.later(300, (() => {
          const [tt, rt, Bt] = this.ahead();
          this.burst([wB([tt, rt - 1, Bt], 36)])
        }));
        else {
          const [tt, rt, Bt] = this.ahead();
          this.burst(QB([tt, rt - .6, Bt], .8))
        }
      }
      frame(tt) {
        const {
          cameraPosition: rt,
          cameraDirection: Bt
        } = tt;
        this.camera[0] = rt[0], this.camera[1] = rt[1], this.camera[2] = rt[2], this.look[0] = Bt[0], this.look[1] = Bt[1], this.look[2] = Bt[2];
        const kt = performance.now(),
          St = Math.min(.1, (kt - (this.lastFrameAt || kt)) / 1e3);
        this.lastFrameAt = kt;
        for (const gt of this.layers) {
          if (0 === gt.volume && 0 === gt.target && !gt.sound) continue;
          gt.target > 0 && !gt.sound && (gt.sound = this.api.playSound(this.localPlayerId, yB, 0, gt.rate, void 0, !0));
          const tt = (gt.target > gt.volume ? 3 : 1.2) * St;
          var Nt;
          if (gt.volume = gt.target > gt.volume ? Math.min(gt.target, gt.volume + tt) : Math.max(gt.target, gt.volume - tt), gt.volume <= 0 && 0 === gt.target) this.silence(gt);
          else null === (Nt = gt.sound) || void 0 === Nt || Nt.setRelativeVolume(gt.volume)
        }
      }
      dispose() {
        for (const tt of this.timers) window.clearTimeout(tt);
        this.timers.clear();
        for (const tt of this.layers) tt.target = 0, this.silence(tt)
      }
      silence(tt) {
        var rt;
        null === (rt = tt.sound) || void 0 === rt || rt.stop(), tt.sound = null, tt.volume = 0
      }
      stopLater(tt) {
        const rt = tt.sound,
          Bt = window.setTimeout((() => {
            this.timers.delete(Bt), tt.sound === rt && 0 === tt.target && this.silence(tt)
          }), tt.volume / 1.2 * 1e3 + 150);
        this.timers.add(Bt)
      }
      ahead() {
        const [tt, rt, Bt] = this.camera, [kt, St, Nt] = this.look;
        return [tt + 1.8 * kt, rt + 1.8 * St - .35, Bt + 1.8 * Nt]
      }
      later(tt, rt) {
        const Bt = window.setTimeout((() => {
          this.timers.delete(Bt), rt()
        }), tt);
        this.timers.add(Bt)
      }
      play(tt) {
        for (const [rt, Bt, kt] of tt) 0 === rt ? this.api.playSound(this.localPlayerId, OB, Bt, kt) : this.later(rt, (() => {
          this.api.playSound(this.localPlayerId, OB, Bt, kt)
        }))
      }
      burst(tt) {
        for (const rt of tt) this.api.playParticleEffect(sB(rt, this.particleShare))
      }
    }
    class VB {
      constructor(tt) {
        this.api = tt, this.wait = null
      }
      rn(tt) {
        const rt = performance.now();
        this.wait = {
          min: tt.santaFlyoverMin,
          max: tt.santaFlyoverMax,
          start: tt.santaFlyoverStart,
          until: rt + tt.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: rt
        }
      }
      frame(tt) {
        const rt = this.wait;
        if (!rt) return;
        const Bt = performance.now(),
          kt = Bt - rt.lastFrameAt;
        rt.lastFrameAt = Bt, Bt > rt.until ? this.wait = null : null !== rt.loadedAt ? (rt.settledFrames = kt <= 60 ? rt.settledFrames + 1 : 0, rt.settledFrames >= 6 && Bt - rt.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : tt && this.isLoaded(rt, tt) && (rt.loadedAt = Bt)
      }
      isLoaded(tt, rt) {
        let {
          min: Bt,
          max: kt,
          start: St
        } = tt;
        if (rt[0] < Bt[0] || rt[0] > kt[0] || rt[2] < Bt[2] || rt[2] > kt[2]) return !1;
        const Nt = tr.h.vx,
          gt = tt => tt.map((tt => Math.floor(tt / Nt))),
          Lt = [gt(rt), gt(St)],
          [Yt, Dt] = [gt(Bt), gt(kt)];
        for (let dt = Yt[0]; dt <= Dt[0]; dt++)
          for (let tt = Yt[1]; tt <= Dt[1]; tt++)
            for (let rt = Yt[2]; rt <= Dt[2]; rt++) {
              if (Lt.some((Bt => {
                  let [kt, St, Nt] = Bt;
                  return (dt - kt) ** 2 + (tt - St) ** 2 + (rt - Nt) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(dt * Nt, tt * Nt, rt * Nt)) return !1
            }
        return !0
      }
    }
    var TB = Bt(1590);
    class uB {
      constructor(tt) {
        this.api = tt, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var tt, rt, Bt;
        const kt = (0, TB.rb)().gameRender(),
          St = null !== (tt = null === kt || void 0 === kt ? void 0 : kt.backing) && void 0 !== tt ? tt : null === kt || void 0 === kt ? void 0 : kt.canvas,
          Nt = null !== (rt = null === St || void 0 === St ? void 0 : St.width) && void 0 !== rt ? rt : 0,
          gt = null !== (Bt = null === St || void 0 === St ? void 0 : St.height) && void 0 !== Bt ? Bt : 0;
        if (Nt <= 0 || gt <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Lt = window.innerWidth / window.innerHeight,
          Yt = function(tt, rt) {
            const Bt = Math.max(tt, rt);
            return Bt < 1400 ? Math.pow(1400 / Bt, .45) : 1
          }(Nt, gt),
          Dt = this.sent;
        if (Dt && Math.abs(Lt / Dt.aspect - 1) < .02 && Math.abs(Yt / Dt.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Lt,
          tagScale: Yt
        };
        const dt = {
          santaViewAspect: Lt,
          santaTagScale: Yt
        };
        this.api.sendMessageToServer("secretSantaView", dt)
      }
    }
    var JB = Bt(65683),
      AB = Bt(65685),
      qB = Bt(42400);
    const zB = [{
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
      lB = (0, St.memo)((function() {
        const {
          t: tt
        } = (0, xt.B)();
        return (0, zt.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [zB.map((rt => {
            let {
              icon: Bt,
              title: kt,
              line: St,
              points: Nt
            } = rt;
            return (0, zt.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, zt.jsx)(Yr.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, zt.jsx)(Ht.b, {
                  name: Bt
                })
              }), (0, zt.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, zt.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: tt(kt)
                }), (0, zt.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: tt(St, {
                    points: Nt
                  })
                })]
              })]
            }, kt)
          })), (0, zt.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, zt.jsx)(Ht.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, zt.jsx)("span", {
              children: tt("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      oB = "secretSantaIntroShown";
    class eB {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = tt => {
          this.element = tt, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(tt) {
        this.armedUntil = performance.now() + tt + 3e3
      }
      close() {
        const tt = performance.now();
        this.closable(tt) && this.fadeOut(tt, 1)
      }
      frame(tt) {
        const rt = performance.now(),
          Bt = this.snowAlpha(rt);
        if ("off" === this.stage) {
          if (!(Bt >= 1 && (!tt || rt < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", rt)
        }
        const kt = Math.min(1, (rt - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Bt >= 1) return void this.draw(kt);
          if (!(rt < this.armedUntil)) return Bt > 0 ? void this.draw(kt * Bt) : (this.setStage("off", rt), void this.draw(0));
          this.armedUntil = 0, this.startIntro(rt, kt)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(rt)), this.snowCleared ||= Bt <= 0, !(rt >= this.introUntil || this.snowCleared && Bt > 0)) return void this.draw(kt);
          this.fadeOut(rt, this.drawn)
        }
        const St = this.outFrom * (1 - (rt - this.stageAt) / 200);
        St <= 0 && this.setStage("off", rt), this.draw(Math.max(0, St))
      }
      closable(tt) {
        return "intro" === this.stage && tt - this.stageAt >= 1e3
      }
      setStage(tt, rt) {
        this.stage = tt, this.stageAt = rt, this.drawClosable(!1)
      }
      startIntro(tt, rt) {
        const Bt = this.introCount();
        dt.i.setItem(oB, Bt + 1), this.introUntil = tt + (Bt < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", tt), this.stageAt = tt - 300 * rt
      }
      fadeOut(tt, rt) {
        this.outFrom = Math.max(0, rt), this.setStage("out", tt)
      }
      introCount() {
        var tt;
        return null !== (tt = dt.i.getItem(oB)) && void 0 !== tt ? tt : 0
      }
      snowAlpha(tt) {
        var rt, Bt, kt, St;
        (null === (rt = this.fade) || void 0 === rt || !rt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${qB.e}]`));
        const Nt = null === (Bt = this.fade) || void 0 === Bt ? void 0 : Bt.style;
        if (!Nt || "none" === Nt.display) return 0;
        const gt = null !== (kt = null === (St = Nt.backgroundColor.match(/\d+/g)) || void 0 === St ? void 0 : St.slice(0, 3).map(Number)) && void 0 !== kt ? kt : [];
        return 3 === gt.length && gt.every((tt => tt >= 200)) && Number(Nt.opacity) || 0
      }
      draw(tt) {
        const rt = Math.round(100 * tt) / 100;
        this.element && rt !== this.drawn && (this.drawn = rt, this.element.style.opacity = String(rt), this.element.style.display = rt > 0 ? "flex" : "none")
      }
      drawClosable(tt) {
        this.element && tt !== this.drawnClosable && (this.drawnClosable = tt, this.element.classList.toggle("Closable", tt))
      }
    }
    const HB = (0, St.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const {
          t: Bt
        } = (0, xt.B)(), {
          isTouchScreen: kt
        } = (0, Yt.j)(["isTouchScreen"]), Nt = (0, Dt.x)();
        return (0, St.useEffect)((() => {
          const tt = () => {
            rt.close()
          };
          return window.addEventListener("pointerdown", tt, !0), () => {
            window.removeEventListener("pointerdown", tt, !0)
          }
        }), [rt]), (0, zt.jsx)("div", {
          ref: rt.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, zt.jsxs)(Yr.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, zt.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, zt.jsx)(Ht.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Bt("secretSantaHud:titleName")]
            }), (0, zt.jsx)(lB, {}), !Nt && (0, zt.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, zt.jsx)(Ht.b, {
                name: kt ? "hand-back-point-up" : "computer-mouse"
              }), Bt(kt ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      vB = "SecretSantaMode";

    function IB(tt) {
      document.body.classList.toggle("SecretSantaPodium", tt)
    }
    const GB = function(tt, rt, Bt, kt) {
      let {
        localPlayerId: gt
      } = kt;
      const Lt = new At((() => {
          var tt;
          null === (tt = nt) || void 0 === tt || tt.wrapStarted()
        })),
        Yt = new eB,
        Dt = [0, 0, 0];
      let dt = null,
        xt = null,
        nt = null,
        Ut = null,
        Mt = null,
        it = null,
        Wt = null,
        ft = null;
      const Kt = tt => {
          dt && null !== tt && tt !== gt && !ft && (ft = {
            target: tt,
            at: performance.now(),
            first: null
          })
        },
        Zt = (tt, rt) => {
          ft = null, Lt.pressGift(tt.at, rt)
        },
        Xt = (tt, rt, Bt) => {
          const kt = [0, 0, 0];
          Bt && tt.readDrawnPosition(rt.target, kt) ? rt.first ? Zt(rt, function(tt, rt, Bt, kt) {
            const St = Bt[0] - tt[0],
              Nt = Bt[1] - tt[1],
              gt = Bt[2] - tt[2],
              Lt = Math.hypot(St, Nt, gt);
            return 0 === Lt || kt <= 0 ? {
              distance: Lt,
              awaySpeed: 0
            } : {
              distance: Lt,
              awaySpeed: (St * (Bt[0] - rt[0]) + Nt * (Bt[1] - rt[1]) + gt * (Bt[2] - rt[2])) / Lt / kt
            }
          }(Bt, rt.first.pos, kt, (performance.now() - rt.first.at) / 1e3)) : rt.first = {
            pos: kt,
            at: performance.now()
          } : Zt(rt, null)
        };
      return {
        onCreate: tt => {
          dt = tt, document.body.classList.add(vB), nt = new CB(tt, gt), Ut = new JB.e(tt, AB.f), Mt = new VB(tt), it = new uB(tt);
          const rt = new Sr(tt, (rt => {
            const Bt = {
              santaGiveTarget: rt
            };
            tt.sendMessageToServer("secretSantaGive", Bt), Kt(rt)
          }));
          Wt = rt, xt = (0, Nt.R)((0, St.createElement)(St.Fragment, null, (0, St.createElement)(BB, {
            controller: Lt
          }), (0, St.createElement)(Rt, {
            controller: Lt,
            aim: rt
          }), (0, St.createElement)(ot, {
            controller: Lt
          }), (0, St.createElement)(HB, {
            controller: Yt
          })))
        },
        onClose: () => {
          var tt, rt, Bt, kt, St;
          document.body.classList.remove(vB), IB(!1), null === (tt = xt) || void 0 === tt || tt(), xt = null, Lt.dispose(), null === (rt = nt) || void 0 === rt || rt.dispose(), nt = null, null === (Bt = Ut) || void 0 === Bt || Bt.dispose(), Ut = null, Mt = null, null === (kt = it) || void 0 === kt || kt.dispose(), it = null, null === (St = Wt) || void 0 === St || St.dispose(), Wt = null, dt = null
        },
        onPlayerAltAction: (tt, rt, Bt, kt, St, Nt) => {
          Kt(Nt)
        },
        onPlayerAttackEntity: (tt, rt) => {
          Kt(rt)
        },
        onAfterRender: (tt, rt) => {
          var Bt, kt, St, Nt, xt;
          const it = null !== (Bt = dt) && void 0 !== Bt && Bt.readDrawnPosition(gt, Dt) ? Dt : null;
          ft && dt && Xt(dt, ft, it), null === (kt = Wt) || void 0 === kt || kt.frame(rt, it, Lt.getView().naughtyEndsAt > performance.now()), Lt.frame(rt.cameraHeading, it), null === (St = nt) || void 0 === St || St.frame(rt), null === (Nt = Ut) || void 0 === Nt || Nt.onAfterRender(rt.cameraPosition), null === (xt = Mt) || void 0 === xt || xt.frame(it), Yt.frame(Lt.getView().shown)
        },
        onReceivedMessageFromServer: (tt, rt) => {
          var Bt;
          if ("secretSantaHint" === tt) Lt.receiveHint(rt), null === (Bt = nt) || void 0 === Bt || Bt.receiveHint(rt);
          else if ("secretSantaStatus" === tt) {
            var kt;
            Lt.receiveStatus(rt), null === (kt = nt) || void 0 === kt || kt.receiveStatus(rt)
          } else if ("secretSantaWrap" === tt) {
            ft && Zt(ft, null);
            const {
              santaWrapMs: tt,
              santaWrapDone: Bt
            } = rt;
            Lt.receiveWrap(tt, Bt)
          } else if ("secretSantaMarket" === tt) {
            var St;
            null === (St = nt) || void 0 === St || St.reset(), Lt.receiveMarket(rt)
          } else if ("secretSantaBells" === tt) {
            var Nt;
            const {
              santaBellsLevel: tt
            } = rt;
            Lt.receiveBells(tt), null === (Nt = nt) || void 0 === Nt || Nt.setBells(tt)
          } else if ("secretSantaFx" === tt) {
            var gt;
            const tt = rt;
            "toTunnel" === tt.santaFxKind && Lt.snowBlink(), null === (gt = nt) || void 0 === gt || gt.receiveFx(tt)
          } else if ("secretSantaTip" === tt) Lt.tips.rn(rt.santaTipMoment);
          else if ("secretSantaFlyover" === tt) {
            var Dt, xt;
            if (null === (Dt = Mt) || void 0 === Dt || Dt.rn(rt), Yt.receiveFlyover(rt.santaFlyoverWaitMs), Yt.isFirstMatches()) null === (xt = dt) || void 0 === xt || xt.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === tt) {
            const {
              santaPodiumShown: tt
            } = rt;
            var Ut;
            if (IB(tt), !tt) null === (Ut = it) || void 0 === Ut || Ut.resend()
          }
        }
      }
    }
  },
  65813: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => St
    });
    var kt = Bt(155);
    const St = (0, kt.ob)([0, 0, -1]),
      Nt = [{
        name: "S",
        bearing: (0, kt.ob)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kt.ob)([-1, 0, 0])
      }, {
        name: "N",
        bearing: St
      }, {
        name: "W",
        bearing: (0, kt.ob)([1, 0, 0])
      }]
  },
  65818: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      c: () => Nt
    });
    var kt = Bt(65813);

    function St(tt, rt, Bt) {
      return [100 * (Bt.mapMaxX - tt) / (Bt.mapMaxX - Bt.mapMinX), 100 * (rt - Bt.mapMinZ) / (Bt.mapMaxZ - Bt.mapMinZ)]
    }

    function Nt(tt, rt, Bt, Nt) {
      const [gt, Lt] = St(tt, rt, Nt), Yt = kt.f - Bt;
      return {
        rotation: Yt,
        transform: `rotate(${Yt}rad) translate(-${gt}%, -${Lt}%)`
      }
    }
  },
  65131: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      i: () => Lt,
      j: () => St
    });
    const kt = 1 / .6;

    function St(tt, rt, Bt) {
      return {
        at: tt,
        colours: [rt, Bt],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Nt = {
      kind: "smokePuff"
    };

    function gt(tt) {
      const [
        [rt, Bt, kt],
        [St, Nt, gt]
      ] = tt.colours, [Lt, Yt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha, Dt = {
        minColor: [rt, Bt, kt, Lt],
        maxColor: [St, Nt, gt, Yt]
      }, dt = [{
        timeFraction: 0,
        ...Dt
      }];
      return tt.hold && dt.push({
        timeFraction: tt.hold,
        ...Dt
      }), dt.push({
        timeFraction: 1,
        minColor: [rt, Bt, kt, 0],
        maxColor: [St, Nt, gt, 0]
      }), dt
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.style = tt, this.capacity = rt, this.half = Bt, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, rt, Bt) {
        var kt;
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bt === this.lastFrame) return !1;
        if (this.lastFrame = Bt, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Nt = null !== (kt = this.particles) && void 0 !== kt ? kt : this.make(tt, rt, Bt);
        return Nt && (Nt.moveTo(rt, this.half), Nt.emit(St)), !0
      }
      make(tt, rt, Bt) {
        if (Bt - this.failedFrame < this.retryFrames && Bt >= this.failedFrame) return null;
        const St = tt.createParticles(function(tt, rt) {
          var Bt, St;
          return {
            texture: null !== (Bt = tt.texture) && void 0 !== Bt ? Bt : tt.soft ? Nt : "square_particle",
            capacity: rt,
            minLifeTime: tt.life[0] / kt,
            maxLifeTime: tt.life[1] / kt,
            minEmitPower: tt.power[0] * kt,
            maxEmitPower: tt.power[1] * kt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * kt * kt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: tt.ramp ? (St = tt.ramp, St.map((tt => {
              let {
                at: rt,
                colours: [
                  [Bt, kt, St],
                  [Nt, gt, Lt]
                ],
                alpha: Yt
              } = tt;
              return {
                timeFraction: rt,
                minColor: [Bt, kt, St, Yt],
                maxColor: [Nt, gt, Lt, Yt]
              }
            }))) : gt(tt),
            blendMode: tt.blendMode,
            shrinkFrom: tt.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: rt,
          half: this.half
        });
        return St.isLive() ? (this.retryFrames = 0, this.particles = St, St) : (St.dispose(), this.failedFrame = Bt, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65683: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(112);
    class St {
      constructor(tt, rt) {
        this.api = tt, this.style = rt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kt.isMobile)() ? rt.touch : rt.desktop;
        const {
          half: Bt,
          low: St,
          high: Nt
        } = rt.box;
        this.boxHalfExtents = [Bt, (Nt - St) / 2, Bt]
      }
      onAfterRender(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250) / 1e3;
        this.lastMs = Bt;
        const {
          half: St,
          low: Nt,
          high: gt
        } = this.style.box, Lt = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > St;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Lt && this.dispose(), (Lt || Bt >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Bt + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Yt = this.tier.perS * rt;
        if (this.roofed || Yt <= 0) return void(this.budget = 0);
        const Dt = this.at;
        let dt;
        Dt[0] = tt[0], Dt[1] = tt[1] + (Nt + gt) / 2, Dt[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Yt * kt, Yt / 4), dt = Math.floor(this.budget), this.budget -= dt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Dt,
          half: this.boxHalfExtents
        }), dt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dt > 0 && (this.system.moveTo(Dt, this.boxHalfExtents), this.system.emit(dt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [rt, Bt, kt] = tt;
        const St = Math.floor(rt),
          Nt = Math.floor(kt);
        let gt = 0;
        for (let Lt = Math.floor(Bt) + 1; Lt <= Math.floor(Bt) + this.style.box.high; Lt++)
          if (gt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(St, Lt, Nt)) ? gt + 1 : 0, gt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65685: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      f: () => Yt
    });
    var kt = Bt(3846),
      St = Bt(65131);

    function Nt(tt, rt, Bt, kt) {
      let [St, Nt, gt] = tt;
      return [{
        timeFraction: 0,
        minColor: [St, Nt, gt, 0]
      }, {
        timeFraction: Bt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: kt,
        minColor: [St, Nt, gt, rt]
      }, {
        timeFraction: 1,
        minColor: [St, Nt, gt, 0]
      }]
    }
    const gt = [8, 12],
      Lt = .3,
      Yt = {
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
          minLifeTime: gt[0] / St.e,
          maxLifeTime: gt[1] / St.e,
          minEmitPower: 1.1 * St.e * .8,
          maxEmitPower: 1.1 * St.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Lt, -1, Lt],
          colorGradients: Nt([245, 250, 255], .9, .12, .85),
          blendMode: kt.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Dt = [.9, 1.2],
      dt = [.04, .1],
      xt = {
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
          minLifeTime: Dt[0] / St.e,
          maxLifeTime: Dt[1] / St.e,
          minEmitPower: 14 * St.e * .9,
          maxEmitPower: 14 * St.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dt[0], -1, dt[0]],
          dir2: [dt[1], -1, dt[1]],
          colorGradients: Nt([190, 210, 235], .6, .08, .9),
          blendMode: kt.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);