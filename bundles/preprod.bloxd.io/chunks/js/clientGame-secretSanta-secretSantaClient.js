export const id = 30;
export const ids = [30];
export const modules = {
  42367: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      f: () => YV,
      i: () => LV,
      m: () => oV,
      o: () => MV,
      q: () => wV,
      t: () => gV
    });
    var kV = FV(39246),
      iV = FV(4327),
      lV = FV(4334),
      fV = FV(12809),
      KV = FV(1966),
      yV = FV(6679),
      IV = FV(76),
      dV = FV(89),
      XV = FV(1444);

    function MV() {
      var VV;
      return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
        children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function LV(VV) {
      var GV;
      let {
        show: FV
      } = VV;
      (0, KV.f)(iV.d, (0, iV.A)());
      const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
      return (0, IV.useEffect)((() => {
        var VV;
        FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
      }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
        showing: FV,
        globallyUniqueKey: "clientGameMenu",
        children: null === yV || void 0 === yV ? void 0 : yV.content
      })
    }
    const jV = new Map;

    function RV(VV) {
      let GV = jV.get(VV);
      return GV || (GV = new yV.b, jV.set(VV, GV)), GV
    }

    function eV(VV) {
      let {
        placement: GV = "bottom"
      } = VV;
      const FV = (0, IV.useRef)(null);
      return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
        ref: FV,
        id: `clientGameHud-${GV}`,
        style: {
          display: "contents"
        }
      })
    }

    function gV(VV) {
      return (0, yV.f)(RV(VV))
    }

    function YV(VV) {
      let {
        children: GV,
        placement: FV = "bottom"
      } = VV;
      const kV = gV(FV);
      return kV ? (0, dV.createPortal)(GV, kV) : null
    }
    const wV = new yV.b;

    function oV() {
      const VV = (0, yV.f)(wV);
      return (0, XV.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === VV ? void 0 : {
          "--top-hud-floor": `${VV}px`
        },
        children: (0, XV.jsx)(eV, {
          placement: "topCentre"
        })
      })
    }
  },
  42164: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => aV,
      f: () => TV,
      g: () => cV,
      h: () => qV,
      j: () => AV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(5036),
      KV = FV(481),
      yV = FV(4304),
      IV = FV(6467),
      dV = FV(27),
      XV = FV(2674),
      MV = FV(36),
      LV = FV(2696),
      jV = FV(21),
      RV = FV(2612),
      eV = FV(1909),
      gV = FV(12964),
      YV = FV(2636),
      wV = FV(1565),
      oV = FV(42171),
      OV = FV(1444);
    const tV = 7e3;

    function qV() {
      const {
        loadingOverlayVisible: VV,
        menuStack: GV
      } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
      return VV || GV.length > 0 || FV
    }

    function AV(VV, GV, FV) {
      const iV = (0, kV.useRef)(FV);
      iV.current = FV;
      const lV = (0, kV.useRef)({
        card: VV,
        ms: 0
      });
      (0, kV.useEffect)((() => {
        if (GV || null === VV) return;
        lV.current.card !== VV && (lV.current = {
          card: VV,
          ms: 0
        });
        const FV = lV.current,
          kV = performance.now(),
          fV = setTimeout((() => {
            iV.current()
          }), tV - FV.ms);
        return () => {
          clearTimeout(fV), FV.ms += performance.now() - kV
        }
      }), [GV, VV])
    }
    const TV = (0, kV.memo)((function() {
      const {
        isTouchScreen: VV
      } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
      (0, fV.d)();
      const FV = (0, yV.l)("showBasicMovementControls"),
        [iV, IV] = (0, kV.useState)("movement"),
        XV = "movement" === iV,
        LV = GV && !1 !== FV;
      (0, kV.useEffect)((() => {
        "padActions" !== iV || LV || IV("done")
      }), [iV, LV]);
      const RV = qV();
      AV("done" === iV ? null : iV, RV, (() => {
        IV("movement" === iV && (0, eV.k)() ? "padActions" : "done")
      }));
      const gV = MV.j.getItem(KV.nc) > 2,
        YV = (!VV || GV) && XV && !1 !== FV,
        wV = "padActions" === iV && LV,
        tV = (0, kV.useRef)(null);
      (0, oV.f)(!gV && !RV && YV, tV), (0, oV.f)(!gV && !RV && wV);
      const TV = !gV && YV;
      return (0, kV.useEffect)((() => {
        TV && !RV && dV.i.wX("controlsTutorialShown", "movement")
      }), [TV, RV]), gV ? (0, OV.jsx)(BV, {
        showingMovementControls: !1
      }) : (0, OV.jsxs)(OV.Fragment, {
        children: [YV ? (0, OV.jsxs)("div", {
          ref: tV,
          className: lV()("ControlsTutorialDiv", {
            Covered: RV
          }),
          children: [(0, OV.jsx)(cV, {}), (0, OV.jsx)(aV, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, OV.jsx)(aV, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, wV && (0, OV.jsx)(pV, {
          covered: RV
        }), (0, OV.jsx)(BV, {
          showingMovementControls: "done" !== iV
        })]
      })
    }));

    function cV() {
      const VV = (0, eV.x)();
      return (0, OV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, OV.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), VV && (0, OV.jsx)(RV.e, {
          noaAction: "forward"
        }), !VV && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, OV.jsx)(RV.e, {
              noaAction: "forward"
            })
          }), (0, OV.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, OV.jsx)(RV.e, {
              noaAction: "left"
            }), (0, OV.jsx)(RV.e, {
              noaAction: "backward"
            }), (0, OV.jsx)(RV.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function pV(VV) {
      let {
        covered: GV
      } = VV;
      const {
        t: FV
      } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
      return (0, OV.jsxs)("div", {
        className: lV()("ControlsTutorialDiv", {
          Covered: GV
        }),
        children: [(0, OV.jsx)(aV, {
          header: FV("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, OV.jsx)(aV, {
          header: FV("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kV && (0, OV.jsx)(aV, {
          header: FV("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, OV.jsx)(aV, {
          header: FV("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function aV(VV) {
      let {
        header: GV,
        noaAction: FV
      } = VV;
      return (0, OV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, OV.jsx)("div", {
          className: "KeyHeader",
          children: GV
        }), (0, OV.jsx)(RV.e, {
          noaAction: FV
        })]
      })
    }

    function BV(VV) {
      let {
        showingMovementControls: GV
      } = VV;
      const {
        isTouchScreen: FV
      } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem(IV) && XV.b.get("shopInfo") && !GV, wV = () => (KV(!0), MV.j.setItem(IV, !0), (0, eV.k)() || dV.i.wX("showShopTouchTutorial"), setTimeout((() => {
        KV(!1)
      }), 7e3));
      (0, kV.useEffect)((() => {
        let VV;
        const GV = dV.i.subscribe("showShopTutorial", (() => {
          RV() && (VV = wV())
        }));
        return () => {
          clearTimeout(VV), dV.i.unsubscribe(GV)
        }
      }), [GV]);
      const oV = (0, kV.useRef)();
      return (0, yV.h)("currencyAmounts", (VV => {
        if (RV()) {
          let FV = !1;
          const kV = XV.b.get("shopInfo");
          for (const iV in kV) {
            for (const lV in kV[iV].items) {
              var GV;
              const fV = kV[iV].items[lV];
              if (void 0 !== fV.currency && VV[fV.currency] && fV.cost <= VV[fV.currency].amount && (null === (GV = fV.hidden) || void 0 === GV || !GV)) {
                FV = !0;
                break
              }
            }
            if (FV) break
          }
          FV && (oV.current = wV())
        }
      })), (0, kV.useEffect)((() => () => {
        clearTimeout(oV.current)
      }), [GV]), !fV || iV && !lV ? null : (0, OV.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: FV && !iV ? null : (0, OV.jsx)(aV, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42351: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      e: () => jV,
      g: () => wV,
      k: () => gV,
      l: () => YV,
      o: () => eV,
      p: () => LV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(42346),
      KV = FV(27),
      yV = FV(4277),
      IV = FV(1661),
      dV = FV(6425),
      XV = FV(42356),
      MV = FV(1444);

    function LV(VV, GV) {
      const FV = (0, kV.useRef)(null);
      return (0, kV.useLayoutEffect)((() => (fV.m.set(VV, FV.current, GV), () => {
        fV.m.set(VV, null)
      })), [VV, GV]), FV
    }
    const jV = {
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
      RV = (0, kV.forwardRef)((function(VV, GV) {
        let {
          slot: FV,
          canvasZone: iV = !1,
          lit: fV = !1,
          label: yV,
          className: IV,
          children: XV,
          ...LV
        } = VV;
        return (0, kV.useEffect)((() => (KV.i.wX(dV.c), dV.m)), []), (0, MV.jsx)("div", {
          ref: GV,
          className: lV()("TouchKeyHit", `TouchSlot${FV}`, IV, {
            CanvasZone: iV
          }),
          ...LV,
          children: (0, MV.jsxs)("div", {
            className: lV()("TouchKey", {
              Lit: fV,
              Labelled: void 0 !== yV
            }),
            children: [XV, void 0 !== yV && (0, MV.jsx)("span", {
              className: "TouchKeyLabel",
              children: yV
            })]
          })
        })
      }));

    function eV(VV, GV) {
      (0, kV.useEffect)((() => () => {
        GV.current && (GV.current = !1, (0, yV.y)(VV, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function gV(VV) {
      const GV = GV => FV => {
        (0, IV.i)(FV.currentTarget, GV), VV(GV, FV.nativeEvent)
      };
      return {
        onPointerDown: GV(!0),
        onPointerUp: GV(!1),
        onPointerCancel: GV(!1)
      }
    }

    function YV(VV, GV) {
      const FV = (0, kV.useRef)(!1);
      eV(VV, FV);
      const iV = (0, kV.useRef)(null),
        lV = (GV, kV) => {
          GV && FV.current && (0, yV.y)(VV, !1, kV), FV.current = GV, (0, yV.y)(VV, GV, kV)
        },
        fV = () => {
          FV.current && (iV.current && (0, IV.i)(iV.current, !1), lV(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kV.useEffect)((() => {
        GV || fV()
      }), [GV]);
      const KV = (0, XV.c)(fV, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: iV,
        handlers: {
          ...KV,
          ...gV(lV)
        }
      }
    }

    function wV(VV, GV) {
      return VV.filter((VV => null !== VV)).slice(0, GV.length).map(((VV, FV) => {
        const iV = GV[FV];
        return (0, MV.jsx)(kV.Fragment, {
          children: VV.render(iV)
        }, `${VV.id}:${iV}`)
      }))
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  42171: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      f: () => KV,
      i: () => IV
    });
    var kV = FV(76);
    const iV = new Set,
      lV = new Set;

    function fV() {
      for (const VV of lV) VV()
    }

    function KV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kV.useEffect)((() => VV ? function() {
        const VV = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return iV.add(VV), fV(), () => {
          iV.delete(VV) && fV()
        }
      }(GV) : void 0), [VV, GV]), (0, kV.useEffect)((() => {
        VV && fV()
      }), [VV, FV])
    }

    function yV() {
      const VV = [];
      for (const {
          element: FV
        }
        of iV) {
        var GV;
        if (null === FV) return {
          anywhere: !0,
          boxes: []
        };
        const kV = null === (GV = FV.current) || void 0 === GV ? void 0 : GV.getBoundingClientRect();
        kV && kV.width > 0 && VV.push(kV)
      }
      return {
        anywhere: !1,
        boxes: VV
      }
    }

    function IV(VV) {
      return lV.add(VV), () => {
        lV.delete(VV)
      }
    }
  },
  42356: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(76);
    const iV = new Set;

    function lV(VV) {
      const GV = new Set(Array.from(VV.touches, (VV => VV.identifier)));
      for (const FV of iV) {
        for (const VV of FV.ids) GV.has(VV) || FV.ids.delete(VV);
        if (0 === FV.ids.size) {
          iV.delete(FV);
          FV.pressesOnPointerDown && "touchstart" === VV.type && Array.from(VV.changedTouches).some((VV => VV.target instanceof Node && FV.element.contains(VV.target))) || FV.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const KV of ["touchstart", "touchmove"]) window.addEventListener(KV, lV, {
        capture: !0,
        passive: !0
      });

    function fV(VV) {
      let {
        pressesOnPointerDown: GV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FV = (0, kV.useRef)(VV);
      FV.current = VV;
      const lV = (0, kV.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: GV,
        release: () => {
          FV.current()
        }
      });
      (0, kV.useEffect)((() => {
        const VV = lV.current;
        return () => {
          iV.delete(VV), VV.ids.clear()
        }
      }), []);
      const fV = VV => {
        const GV = lV.current;
        for (const FV of Array.from(VV.changedTouches)) GV.ids.delete(FV.identifier);
        0 === GV.ids.size && iV.delete(GV)
      };
      return {
        onTouchStart: VV => {
          const GV = lV.current;
          GV.element = VV.currentTarget;
          for (const FV of Array.from(VV.changedTouches)) FV.target instanceof Node && VV.currentTarget.contains(FV.target) && GV.ids.add(FV.identifier);
          GV.ids.size > 0 && iV.add(GV)
        },
        onTouchEnd: fV,
        onTouchCancel: fV
      }
    }
  },
  42374: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => iV,
      j: () => lV
    });
    var kV = FV(76);

    function iV(VV) {
      return KV(VV, yV)
    }

    function lV(VV) {
      return KV(VV, IV)
    }

    function fV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function KV(VV, GV) {
      const [, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        if (0 === VV) return;
        const kV = window.setInterval((() => {
          const kV = GV(VV);
          FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
            endsAt: VV,
            value: kV
          }))
        }), 250);
        return () => {
          window.clearInterval(kV)
        }
      }), [VV, GV]), GV(VV)
    }

    function yV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function IV(VV) {
      return Math.max(0, Math.ceil(yV(VV)))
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
  65840: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => zF
    });
    const kV = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var iV = FV(76),
      lV = FV(4327),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(21),
      IV = FV(1909),
      dV = FV(36),
      XV = FV(1565),
      MV = FV(42164),
      LV = FV(1966),
      jV = FV(27);
    var RV = FV(65848),
      eV = FV(65851);
    const gV = 2 * Math.PI * 17;

    function YV(VV, GV, FV) {
      const {
        santaMarketMinX: kV,
        santaMarketMinZ: iV,
        santaMarketSize: lV
      } = VV;
      return (0, eV.e)(GV, FV, {
        mapMinX: kV,
        mapMaxX: kV + lV,
        mapMinZ: iV,
        mapMaxZ: iV + lV
      })
    }

    function wV(VV) {
      const GV = 100 / 3;
      return [VV % 3 * GV, Math.floor(VV / 3) * GV]
    }

    function oV(VV, GV, FV) {
      return function(VV, GV, FV, kV, iV) {
        const lV = FV / 3,
          fV = VV => Math.min(2, Math.max(0, Math.floor(VV / lV)));
        return 3 * fV(iV - GV) + 2 - fV(kV - VV)
      }(VV.santaMarketMinX, VV.santaMarketMinZ, VV.santaMarketSize, GV, FV)
    }
    const OV = "secretSantaDistrictEntered",
      tV = "data-here";
    class qV {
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
      update(VV, GV, FV, kV, iV) {
        const lV = performance.now(),
          fV = 100 / VV.santaMarketSize,
          KV = 4 + .008 * Math.min(1e3, lV - this.lastAt),
          yV = Math.hypot(GV - this.lastLeft, FV - this.lastTop) > KV * fV;
        this.lastLeft = GV, this.lastTop = FV, this.lastAt = lV;
        const IV = yV ? -1 : this.here,
          dV = function(VV, GV, FV, kV, iV) {
            if (VV >= 0) {
              const GV = 100 / 3,
                [lV, fV] = wV(VV);
              if (FV >= lV - iV && FV <= lV + GV + iV && kV >= fV - iV && kV <= fV + GV + iV) return VV
            }
            return GV
          }(IV, kV, GV, FV, 1.5 * fV);
        if (dV !== this.here) {
          var XV, MV, LV;
          this.here = dV;
          const GV = VV.santaMarketDistricts[dV];
          IV >= 0 && lV - (null !== (XV = this.bannerAt[dV]) && void 0 !== XV ? XV : -1 / 0) >= 8e3 ? (this.bannerAt[dV] = lV, this.bannerSeq++, this.setBanner({
            key: GV,
            seq: this.bannerSeq,
            at: lV
          })) : (null !== (MV = null === (LV = this.getBanner()) || void 0 === LV ? void 0 : LV.key) && void 0 !== MV ? MV : GV) !== GV && this.setBanner(null)
        }
        var jV, RV;
        this.here !== this.drawnHere && (null === (jV = this.drawnCell) || void 0 === jV || jV.removeAttribute(tV), this.drawnCell = iV.querySelector(`[data-district="${this.here}"]`), null === (RV = this.drawnCell) || void 0 === RV || RV.setAttribute(tV, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(VV) {
        null === VV && null === this.banner || (this.banner = VV, jV.i.wX(OV, VV))
      }
    }

    function AV(VV, GV) {
      if (!VV || "none" === VV.santaHintState || null === VV.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === VV.santaHintState) return {
        kind: "lost"
      };
      var FV;
      if (null !== VV.santaHintScarf) return {
        kind: "look",
        scarf: VV.santaHintScarf,
        hat: null !== (FV = VV.santaHintHat) && void 0 !== FV ? FV : null
      };
      const kV = null === GV || void 0 === GV ? void 0 : GV.santaMarketDistricts[VV.santaHintDistrict];
      return kV ? {
        kind: "district",
        district: kV
      } : {
        kind: "hunting"
      }
    }
    const TV = {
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
      cV = ["blend", "clues", "bells", "tree", "coal"],
      pV = "secretSantaGiftedTipNext";
    const aV = "secretSantaTipChanged";
    class BV {
      constructor() {
        this.shown = null, this.count = 0, this.fl = null, this.hideTimer = null
      }
      WX(VV) {
        this.clearTimers(), this.fl = setTimeout((() => {
          var GV;
          this.fl = null;
          const {
            tip: FV,
            next: kV
          } = function(VV, GV) {
            if ("caught" === VV || "coaled" === VV) return {
              tip: VV,
              next: GV
            };
            const FV = GV % cV.length;
            return {
              tip: cV[FV],
              next: FV + 1
            }
          }(VV, null !== (GV = dV.j.getItem(pV)) && void 0 !== GV ? GV : 0);
          "gifted" === VV && dV.j.setItem(pV, kV), this.showNow({
            tip: FV,
            id: ++this.count
          })
        }), 700)
      }
      show(VV) {
        this.clearTimers(), this.showNow({
          tip: VV,
          id: ++this.count
        })
      }
      showNaughty(VV, GV) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: AV(VV, GV)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(VV) {
        this.set(VV), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(VV) {
        VV !== this.shown && (this.shown = VV, jV.i.wX(aV, VV))
      }
      clearTimers() {
        this.fl && (clearTimeout(this.fl), this.fl = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class mV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = VV, this.minSpanMs = GV, this.element = null, this.animation = null
      }
      bind(VV, GV, FV) {
        this.element = VV, this.run(GV, FV)
      }
      run(VV) {
        var GV;
        let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (GV = this.animation) || void 0 === GV || GV.cancel(), this.animation = null, !this.element || null === VV) return;
        const kV = Math.max(1, FV, this.minSpanMs),
          iV = kV - FV,
          lV = VV => Math.max(0, Math.min(1, VV / kV));
        this.animation = this.element.animate([this.at(lV(Math.max(0, VV) + iV)), this.at(lV(iV))], {
          duration: Math.max(1, VV),
          fill: "forwards"
        })
      }
    }

    function DV() {
      return new mV((VV => ({
        opacity: .5 + .5 * VV
      })), 5e3)
    }
    class CV {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(VV, GV, FV) {
        var kV, iV;
        this.forgetOldRoundTrips(VV);
        const lV = VV - this.lastPressAt;
        if (this.lastPressAt = VV, lV < this.quietMs() || this.awaitingTimedOut(VV) || "idle" !== this.state || FV || VV < this.cooldownUntil || null === GV) return 0;
        const fV = Math.max(0, GV.awaySpeed) * ((null !== (kV = this.averageRoundTrip) && void 0 !== kV ? kV : 300) / 1e3);
        return GV.distance + fV > 5 ? 0 : (this.state = "predicted", this.predictedAt = VV, 500 + (null !== (iV = this.averageRoundTrip) && void 0 !== iV ? iV : 0))
      }
      WX(VV, GV, FV) {
        const kV = GV > 0 || !FV,
          iV = "predicted" === this.state;
        return FV && (this.cooldownUntil = VV + 1e3), kV && iV ? this.learnRoundTrip(VV, VV - this.predictedAt) : kV && this.awaitingTimedOut(VV) && (this.timedOutPressAt = null), GV > 0 ? (this.state = "confirmed", iV ? null : {
          kind: "start",
          ms: GV
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: FV
        })
      }
      expired(VV) {
        var GV;
        return !("predicted" !== this.state || VV - this.predictedAt < 1200 + (null !== (GV = this.averageRoundTrip) && void 0 !== GV ? GV : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(VV, VV - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var VV;
        const GV = this.recentRoundTrips.reduce(((VV, GV) => {
          let {
            ms: FV
          } = GV;
          return Math.max(VV, FV)
        }), null !== (VV = this.averageRoundTrip) && void 0 !== VV ? VV : 0);
        return Math.max(300, GV > 0 ? 1.5 * GV + 300 : 1e3)
      }
      awaitingTimedOut(VV) {
        return null !== this.timedOutPressAt && VV - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(VV) {
        for (; this.recentRoundTrips.length > 0 && VV - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(VV, GV) {
        const FV = Math.min(2e3, Math.max(0, GV));
        this.averageRoundTrip = null === this.averageRoundTrip ? FV : this.averageRoundTrip + .3 * (FV - this.averageRoundTrip), this.recentRoundTrips.push({
          at: VV,
          ms: FV
        })
      }
    }
    const UV = "secretSantaHudChanged",
      JV = "SecretSantaHudShown",
      EV = "SecretSantaMatchOrFinish",
      uV = "SecretSantaNaughtyLock",
      rV = ["Wrapping", "Naughty", "Cancelled"],
      ZV = {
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
    class WV {
      constructor(VV) {
        this.onWrapStart = VV, this.view = ZV, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new mV((VV => ({
          strokeDashoffset: 1 - VV
        }))), this.targetGlow = DV(), this.circleFade = DV(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new CV, this.district = new qV, this.tips = new BV, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = VV => {
          this.map = VV, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = VV => {
          this.arrow = VV, this.drawnArrow = ""
        }, this.bindCountdown = VV => {
          this.countdown.bind(VV, this.hintMsLeft())
        }, this.bindTargetGlow = VV => {
          this.targetGlow.bind(VV, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = VV => {
          this.circleFade.bind(VV, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = VV => {
          var GV;
          this.stopRing(), this.ring = VV, this.ringFill = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SecretSantaRingFill")) && void 0 !== GV ? GV : null;
          const FV = this.view.naughtyEndsAt - performance.now();
          VV && FV > 0 && this.runRing("Naughty", FV)
        }, this.bindFlash = VV => {
          var GV;
          null === (GV = this.flashAnimation) || void 0 === GV || GV.cancel(), this.flashAnimation = null, this.flash = VV
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(VV) {
        this.district.reset(), this.tips.clear(), this.wX({
          ...this.view,
          market: VV,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(VV) {
        VV !== this.view.bells && this.wX({
          ...this.view,
          bells: VV
        })
      }
      receiveHint(VV) {
        const GV = this.view.hint,
          FV = vV(this.view.nextHintAt, performance.now() + VV.santaHintNextInMs, 1e3),
          kV = FV > this.view.nextHintAt,
          iV = !GV || GV.santaHintContract !== VV.santaHintContract || GV.santaHintDistrict !== VV.santaHintDistrict || GV.santaHintCircleX !== VV.santaHintCircleX || GV.santaHintCircleZ !== VV.santaHintCircleZ,
          lV = "hunting" === VV.santaHintState && (kV || iV) ? this.view.pulse + 1 : this.view.pulse;
        lV !== this.view.pulse && (this.targetFreshAt = performance.now()), this.wX({
          ...this.view,
          hint: VV,
          nextHintAt: FV,
          pulse: lV
        }), this.restartCountdown()
      }
      receiveStatus(VV) {
        var GV, FV;
        const kV = performance.now(),
          iV = vV(this.view.endsAt, kV + VV.santaStatusMsLeft),
          lV = VV.santaStatusNaughtyMs > 0 ? vV(this.view.naughtyEndsAt, kV + VV.santaStatusNaughtyMs) : 0,
          fV = 0 !== lV && 0 === this.view.naughtyEndsAt,
          KV = null !== (GV = VV.santaStatusTreeLitInMs) && void 0 !== GV ? GV : null,
          yV = null === KV ? 0 : vV(this.view.treeLitAt, kV + KV),
          IV = !0 === VV.santaStatusRush,
          dV = IV && 0 === this.view.rushBannerAt ? kV : this.view.rushBannerAt;
        this.wX({
          ...this.view,
          status: VV,
          endsAt: iV,
          naughtyEndsAt: lV,
          treeLitAt: yV,
          rush: IV,
          rushBannerAt: dV,
          shown: VV.santaStatusMsLeft > 0
        }), this.scheduleEnd(iV - kV), fV ? (this.runRing("Naughty", VV.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === lV && null !== (FV = this.ring) && void 0 !== FV && FV.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(VV, GV) {
        if (!this.view.shown) return;
        const FV = this.wrap.press(VV, GV, this.view.naughtyEndsAt > VV);
        FV > 0 && this.startWrapRing(Math.max(1, FV - (performance.now() - VV)))
      }
      receiveWrap(VV, GV) {
        const FV = this.wrap.WX(performance.now(), VV, GV);
        "start" === (null === FV || void 0 === FV ? void 0 : FV.kind) ? this.startWrapRing(FV.ms): "end" === (null === FV || void 0 === FV ? void 0 : FV.kind) && this.endWrapRing(FV.done)
      }
      snowBlink() {
        var VV, GV, FV;
        null === (VV = this.flashAnimation) || void 0 === VV || VV.cancel();
        this.flashAnimation = null !== (GV = null === (FV = this.flash) || void 0 === FV ? void 0 : FV.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== GV ? GV : null
      }
      frame(VV, GV) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: FV,
          hint: kV
        } = this.view;
        if (!this.view.shown || !FV || !GV || !this.arrow || !this.map) return;
        const [iV, lV] = YV(FV, GV[0], GV[2]), fV = Math.min(100, Math.max(0, iV)), KV = Math.min(100, Math.max(0, lV)), yV = Math.min(95, Math.max(5, fV)), IV = Math.min(95, Math.max(5, KV)), dV = Math.round(180 * function(VV) {
          return VV - RV.f
        }(VV) / Math.PI), XV = `${yV.toFixed(1)}% ${IV.toFixed(1)}% ${dV}`;
        XV !== this.drawnArrow && (this.drawnArrow = XV, this.arrow.style.left = `${yV.toFixed(1)}%`, this.arrow.style.top = `${IV.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${dV}deg)`), this.district.update(FV, fV, KV, oV(FV, GV[0], GV[2]), this.map);
        const MV = "hunting" === (null === kV || void 0 === kV ? void 0 : kV.santaHintState) ? kV : null,
          LV = null !== MV && function(VV, GV) {
            let [FV, , kV] = GV;
            const {
              santaHintCircleX: iV,
              santaHintCircleZ: lV,
              santaHintCircleR: fV
            } = VV;
            return null !== iV && null !== lV && fV > 0 && Math.hypot(FV - iV, kV - lV) <= fV
          }(MV, GV);
        LV !== this.drawnInCircle && (this.drawnInCircle = LV, this.map.toggleAttribute("data-in-circle", LV))
      }
      dispose() {
        var VV;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(EV), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (VV = this.flashAnimation) || void 0 === VV || VV.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(JV, uV), this.view = ZV
      }
      wX(VV) {
        this.view = VV, document.body.classList.toggle(JV, VV.shown), document.body.classList.toggle(uV, VV.shown && 0 !== VV.naughtyEndsAt), VV.shown && (this.clearFinishEnd(), document.body.classList.add(EV)), jV.i.wX(UV, VV, !0)
      }
      scheduleEnd(VV) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.wX({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(EV)
          }), 13e3)
        }), VV)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var VV;
        return "hunting" === (null === (VV = this.view.hint) || void 0 === VV ? void 0 : VV.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const VV = this.hintMsLeft();
        this.countdown.run(VV), this.targetGlow.run(VV, this.targetFadeMs()), this.circleFade.run(VV, this.targetFadeMs())
      }
      runRing(VV, GV) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(VV);
        const [FV, kV] = "Wrapping" === VV ? [gV, 0] : [0, gV], iV = [{
          strokeDashoffset: FV
        }, {
          strokeDashoffset: kV
        }], lV = this.ringFill.animate(iV, {
          duration: GV,
          fill: "forwards"
        });
        this.ringAnimation = lV, "Naughty" === VV && (lV.onfinish = () => {
          this.ringAnimation === lV && this.stopRing()
        })
      }
      startWrapRing(VV) {
        this.runRing("Wrapping", VV), this.onWrapStart()
      }
      endWrapRing(VV) {
        const GV = this.ring;
        if (null === GV || void 0 === GV || !GV.classList.contains("Wrapping")) return;
        var FV, kV;
        VV ? null === (FV = this.ringAnimation) || void 0 === FV || FV.finish() : null === (kV = this.ringAnimation) || void 0 === kV || kV.pause();
        GV.classList.toggle("Cancelled", !VV);
        const iV = GV.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: VV ? 1.6 : .8
        }], {
          duration: VV ? 350 : 300,
          easing: VV ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = iV, iV.onfinish = () => {
          this.ringEndAnimation === iV && this.stopRing()
        }
      }
      stopRing() {
        var VV, GV, FV;
        null === (VV = this.ringAnimation) || void 0 === VV || VV.cancel(), null === (GV = this.ringEndAnimation) || void 0 === GV || GV.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (FV = this.ring) || void 0 === FV || FV.classList.remove(...rV)
      }
    }

    function vV(VV, GV) {
      return 0 === VV || GV - VV > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? GV : Math.min(VV, GV)
    }
    var SV = FV(1444);
    const PV = "secretSantaControlsShown",
      HV = (0, iV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const {
          isTouchScreen: FV
        } = (0, yV.l)(["isTouchScreen"]), kV = (0, IV.x)(), {
          t: lV
        } = (0, XV.D)(), fV = (0, LV.f)(UV, GV.getView()).shown, jV = (0, MV.h)(), [RV] = (0, iV.useState)((() => {
          var VV;
          return null !== (VV = dV.j.getItem(PV)) && void 0 !== VV ? VV : 0
        })), [eV, gV] = (0, iV.useState)(RV >= 2), [YV, wV] = (0, iV.useState)(!1), oV = (0, iV.useRef)(!1), OV = FV && !kV, tV = !eV && YV && fV && !OV;
        return (0, iV.useEffect)((() => {
          if (!fV || YV || eV) return;
          const VV = setTimeout((() => {
            wV(!0)
          }), 16500);
          return () => {
            clearTimeout(VV)
          }
        }), [fV, YV, eV]), (0, iV.useEffect)((() => {
          !tV || jV || oV.current || (oV.current = !0, dV.j.setItem(PV, RV + 1))
        }), [tV, jV, RV]), (0, iV.useEffect)((() => {
          !eV && YV && fV && OV && (GV.tips.show("give"), dV.j.setItem(PV, RV + 1), gV(!0))
        }), [eV, YV, fV, OV, GV, RV]), (0, MV.j)(tV ? "secretSanta" : null, jV, (() => {
          gV(!0)
        })), tV ? (0, SV.jsxs)("div", {
          className: KV()("ControlsTutorialDiv", {
            Covered: jV
          }),
          children: [(0, SV.jsx)(MV.g, {}), (0, SV.jsx)(MV.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, SV.jsx)(MV.b, {
            header: lV("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), kV && (0, SV.jsx)(MV.b, {
            header: lV("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var nV = FV(89),
      xV = FV(1897),
      sV = FV(42351),
      NV = FV(6425);

    function zV() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const bV = (0, iV.memo)((function(VV) {
      let {
        controller: GV,
        aim: FV
      } = VV;
      const kV = (0, LV.f)(UV, GV.getView()).shown,
        {
          clientEscMenuOptions: lV
        } = (0, yV.l)(["clientEscMenuOptions"]),
        fV = lV.touchActionButtons ? sV.e.Context : sV.e.Primary,
        [KV, IV] = (0, iV.useState)(zV);
      return (0, LV.d)(NV.c, (() => {
        IV(zV())
      })), kV && null !== KV && void 0 !== KV && KV.isConnected ? (0, nV.createPortal)((0, SV.jsx)(hV, {
        aim: FV,
        slot: fV
      }, fV), KV) : null
    }));

    function hV(VV) {
      let {
        aim: GV,
        slot: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, SV.jsx)(sV.d, {
        ref: GV.bindKey,
        slot: FV,
        className: "SecretSantaGiveKey",
        label: kV("secretSantaHud:giveKey"),
        ...(0, sV.k)((VV => {
          VV && GV.press()
        })),
        children: (0, SV.jsx)(xV.e, {
          name: "gift"
        })
      })
    }
    var QV = FV(948);

    function VG(VV, GV, FV) {
      const kV = FV[0] - VV[0],
        iV = FV[2] - VV[2],
        lV = Math.hypot(GV[0], GV[2]);
      let fV = VV[1];
      const KV = lV > 0 ? (kV * GV[0] + iV * GV[2]) / lV : 0;
      KV > 0 && (fV += GV[1] / lV * KV), fV = Math.max(FV[1], Math.min(FV[1] + 1.8, fV));
      const yV = [kV, fV - VV[1], iV],
        IV = Math.hypot(yV[0], yV[1], yV[2]),
        dV = Math.hypot(GV[0], GV[1], GV[2]);
      if (0 === IV || 0 === dV) return 0;
      const XV = (yV[0] * GV[0] + yV[1] * GV[1] + yV[2] * GV[2]) / (IV * dV);
      return 180 * Math.acos(Math.max(-1, Math.min(1, XV))) / Math.PI
    }
    const GG = [1, .82, .3],
      FG = QV.h.Ij * QV.h.playerEyeToHeightRatio;
    class kG {
      constructor(VV, GV) {
        this.api = VV, this.give = GV, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = VV => {
          this.key = VV, this.shownCheckedAt = -1 / 0, VV || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(VV, GV, FV) {
        this.refreshShown();
        const kV = this.shown && GV && !FV ? this.Rj(VV, GV) : null;
        this.setPicked(kV), null !== kV && this.drawRing(kV)
      }
      press() {
        const VV = performance.now();
        null === this.picked || VV - this.lastSentAt < 300 || (this.lastSentAt = VV, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const VV = performance.now();
        if (VV - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = VV;
          const GV = this.key;
          this.setShown(null !== GV && null !== GV.offsetParent && "visible" === getComputedStyle(GV).visibility)
        }
      }
      setShown(VV) {
        VV !== this.shown && (this.shown = VV, document.body.classList.toggle("SecretSantaGiveKeyOn", VV))
      }
      Rj(VV, GV) {
        const {
          api: FV,
          drawn: kV,
          eye: iV
        } = this;
        return iV[0] = GV[0], iV[1] = GV[1] + FG, iV[2] = GV[2], this.candidates.length = 0, FV.forEachEntity((lV => {
            if (FV.isLocalPlayer(lV) || !FV.isEntityInteractable(lV) || !FV.isEntityDrawn(lV) || !FV.readDrawnPosition(lV, kV)) return;
            const fV = Math.hypot(kV[0] - GV[0], kV[1] - GV[1], kV[2] - GV[2]);
            if (fV > 5 || VG(iV, VV.cameraDirection, kV) > 90) return;
            const KV = this.feet[this.candidates.length] ??= [0, 0, 0];
            KV[0] = kV[0], KV[1] = kV[1], KV[2] = kV[2], this.candidates.push({
              id: lV,
              feet: KV,
              distance: fV
            })
          })),
          function(VV, GV, FV, kV) {
            var iV, lV;
            let fV = null,
              KV = 1 / 0;
            for (const yV of FV) {
              const FV = VG(VV, GV, yV.feet);
              FV > 20 || (FV < KV || FV === KV && null !== fV && yV.distance < fV.distance) && kV(yV) && (fV = yV, KV = FV)
            }
            return null !== (iV = null === (lV = fV) || void 0 === lV ? void 0 : lV.id) && void 0 !== iV ? iV : null
          }(VV.cameraPosition, VV.cameraDirection, this.candidates, (VV => this.canSee(iV, VV.feet)))
      }
      canSee(VV, GV) {
        const {
          api: FV
        } = this, kV = GV[0] - VV[0], iV = GV[1] + 1.2 - VV[1], lV = GV[2] - VV[2], fV = Math.ceil(Math.hypot(kV, iV, lV) / .25);
        for (let KV = 1; KV < fV; KV++) {
          const GV = KV / fV;
          if (FV.isSolidToPlayerBlockId(FV.getBlockId(Math.floor(VV[0] + kV * GV), Math.floor(VV[1] + iV * GV), Math.floor(VV[2] + lV * GV)))) return !1
        }
        return !0
      }
      setPicked(VV) {
        var GV, FV;
        VV !== this.picked && (this.picked = VV, null === (GV = this.key) || void 0 === GV || null === (FV = GV.firstElementChild) || void 0 === FV || FV.classList.toggle("Lit", null !== VV), null === VV && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(VV) {
        const {
          anchor: GV
        } = this;
        if (!this.api.readDrawnPosition(VV, GV)) return;
        GV[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const VV = [],
            GV = [];
          for (let FV = 0; FV < 40; FV++) {
            const kV = FV / 40 * Math.PI * 2,
              [iV, lV] = [Math.cos(kV), Math.sin(kV)];
            VV.push(.48 * iV, 0, .48 * lV, .66 * iV, 0, .66 * lV);
            const [fV, KV] = [2 * FV, 2 * FV + 1], [yV, IV] = [(FV + 1) % 40 * 2, (FV + 1) % 40 * 2 + 1];
            GV.push(fV, KV, IV, fV, IV, yV, fV, IV, KV, fV, yV, IV)
          }
          return {
            positions: VV,
            indices: GV
          }
        }(), {
          rgb: GG,
          alpha: .9
        }, GV));
        const FV = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = FV, this.ringScale[2] = FV, this.api.setGameMesh(this.ring, {
          anchor: GV,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var iG = FV(42367),
      lG = FV(6669),
      fG = FV(1463),
      KG = FV(1649),
      yG = FV(42374);
    const IG = (0, iV.memo)((function(VV) {
      let {
        controller: GV,
        naughtyEndsAt: FV
      } = VV;
      return (0, SV.jsxs)("div", {
        ref: GV.bindRing,
        className: "SecretSantaRing",
        children: [(0, SV.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, SV.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, SV.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: gV,
              strokeDashoffset: gV
            }
          })]
        }), FV > 0 && (0, SV.jsx)(dG, {
          endsAt: FV
        })]
      })
    }));

    function dG(VV) {
      let {
        endsAt: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)(), kV = (0, yG.j)(GV);
      return kV <= 0 ? null : (0, SV.jsxs)(KG.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, SV.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, SV.jsx)(xV.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", FV("secretSantaHud:naughty")]
        }), (0, SV.jsx)("span", {
          children: FV("secretSantaHud:naughtyWait", {
            seconds: kV
          })
        })]
      })
    }
    const XG = "user-magnifying-glass",
      MG = "eyes",
      LG = "tree-christmas",
      jG = {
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

    function RG(VV) {
      return VV && jG[VV] || "snowflake"
    }
    const eG = "SecretSantaDistrictBanner",
      gG = {
        animationDuration: "2200ms"
      },
      YG = (0, iV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const {
          t: FV
        } = (0, XV.D)(), kV = (0, LV.f)(OV, GV.district.getBanner()), [lV, fV] = (0, iV.useState)(null), yV = function(VV) {
          const [GV, FV] = (0, iV.useState)(-1);
          return (0, iV.useEffect)((() => {
            if (!VV) return;
            const {
              seq: GV,
              element: kV
            } = VV, iV = () => {
              const VV = null === kV.nextElementSibling;
              return VV && FV(GV), VV
            };
            if (iV() || !kV.parentElement) return;
            const lV = new MutationObserver((() => {
              iV() && lV.disconnect()
            }));
            return lV.observe(kV.parentElement, {
              childList: !0
            }), () => {
              lV.disconnect()
            }
          }), [VV]), GV
        }(lV);
        return kV && kV.seq !== yV ? (0, SV.jsxs)(KG.e, {
          level: 3,
          surface: "hud",
          className: KV()(eG, `District-${kV.key}`),
          style: gG,
          onAnimationEnd: VV => {
            VV.target === VV.currentTarget && fV({
              seq: kV.seq,
              element: VV.currentTarget
            })
          },
          children: [(0, SV.jsx)(KG.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, SV.jsx)(xV.e, {
              name: RG(kV.key)
            })
          }), FV(`secretSantaHud:district_${kV.key}`)]
        }, kV.seq) : null
      }));
    var wG = FV(2696),
      oG = FV(1628);
    const OG = "\x01",
      tG = "\x02";

    function qG(VV) {
      let {
        scarf: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, SV.jsxs)("span", {
        className: KV()("SecretSantaScarf", `Scarf-${GV}`, FV),
        children: [(0, SV.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), kV(`secretSantaHud:scarfName_${GV}`)]
      })
    }
    const AG = {
      santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2/Od833++c2YMrBIqJOwGeEDTdf0BADuFEAOEkDkAkwDOJJPJd8NuXLOsKAF0Xe8F8BiAzwMYA5DI75oC8KIQ4kAqlfpnyM1sihUjQCwWG2OMPQXgTgC3VPmzAwCeXEkjgYXdgEbQdf1eSunTAPaUXPWVSADYwBj7t2VZ6TY20TOdLoCm6/r3AfwYwL0AtMKOCCV4ON6FCCW4aDulnxlkjK3VNO0NzrkRSquboGMFiEaja7u6un5FCLkfwO7Sfb2MYl9vN0ZVGROaguPcwlVXFHZrACQAKuf8MAA7lC/QIB0pgK7rdzDGngHwlfJ4P6HJ2NfbjT6JFrdt0xQcMUwYoijCGgBKJBJxDMM40ubmN0WnCaDpuv5NAE8D+DqAntKde2IRPBSPQiZLvYNMCEYUGUe5CbuoARIAejVNO885P92+r9AcHSOAruu9mqY9AeCRvM0sEqEE+3q7sSOiVP18N6PophTHuVW6OQFgQJblI6Zpzraw+Z7pCAFisdgYpfSXAO4DcFfpvnUyw4/6urFOrt/UdTIDAcFH5pKwP0gp3cgYe6sTnVHoAtSymDsiCvb1diNCG79dGVEkzNgOLtluYZMGoEuSpEHDMF7rtKQcpgB1LeaeWMTTgUcVGSfNJc6ohxBiq6raxzl/M6D2B0IoAjRqMb0iE4KbVBmHjSVJ+QYAiqZpac75CX/fIDjaLkCzFtMrEUpwgyzhcNYs3ZwAMKxp2gec8xnfJwmAdgrgyWL6oY9R9DFWyRl1TLmiLQL4tZh+WCczLDhuxXJFPB5/NZPJmNU/3XpaLkBQFtMP1coVjuNEwi5XtPSbx+Pxb1BKfx6UxfTDNk3BoSwvTcpr8kk5GWZSbpUAWjwef5wQ8sOgLaZXZEIwWrlcsSYajX5kGMZ0WxuUJ3ABChYTwLfKQ04QFtMP1coVQog1YZUrAhWgu7v7HkmSngPwQHnICdJi+mGdzGAIgWlraVKmlPYyxv7TbmcUlACarusPEkJ+Vh5yAGBvdxR7A7aYfhhV5UrlCkmSpA3tLlf4FiAaja6NRqOP17KY21pkMf1QoVyxBgBXVVXjnL/Trnb4EiAWi41JkvSLahbzp/1xDEmh1/sqIhOChCwtS8qEkJiqqrOc81PtaIfn3qllMXd3qXi0J9YxIaca3YxWLFcQQja0q1zhRYC6FvNLXVrtI3QQfYwiQihOmuGUK5oSoJbFXCczPNoTC81i+iGhSKGVKxoWoJ7F/F5PLHSL6YewyhUNCaDr+rdXisX0QxjliroCxOPx+wkhT64ki+mVWuUKRVFOmaZ5Luhz1hRA1/U78rNWj5Ru73SL6Ydq5QpCyLCqqu9wzueDPF/NHtQ07R4AT5VOnqwUi+mHauUKQshA0OWKmlmTEBIrTbg7Igr2dkeDOndHs7c7ihFFKt3UA+BOWZafKM+Dfqg5AlRVvRHAzsIIuOy4GFNlxNjKdTvNMK4qlcoVIshyRb0QFCGE3JNfUQAHwJzj4FZVAfsUh6AC7ShX1BSAc76gqmoPgK2FUTDvuBikFMOyhOtAA3QzikHGcNRYWq6glM5RSo/6zQf1bIwty/ICpfRGAOOFjdO2g3FFQtd1EoqGJFapXDHMGPuEc/6en2PX9ZGmac5qmtYL4NbCKOBCwM21AJHrQISM40I4Ls7aDrLXlsD3AGCapp30U7RryMhrmnaGELI2n5ABALOOixGZIUop5DZNrIfBguXgomlBANApxakyayqEuMw5n/RaqmhIAM65oaqqTQgZKU3IKVcgITEolEL6lCUEVwAXTQvz9rV+7aYEaVdgvqReRAgZUFX1tNeE3PCtLOf8YnlCXnBdbJQZFABRxvBpGQjcFbjALWRcd9m+tRLFh5aDknGwxk9CbqaWUDEhn7dd3K7JMF2BCKUr3hklbQcXuYVc0FkOIwQSyX3vEjwn5KaKOdUSMiHAOonBFljRSfmSaWPWsqt0/TWGGMW07QaSkJuuplVLyKOKlD8YgbrCYpErgCnDxFXXaeCvcwSVkJsWoFZCHlUkmEJAJhTSChEh47iYMsyqIacaQSVkT/XkWgk5TikM14VGaceXK0otpheCSMheC/pVE/J2LTcnzIVAtEOTciWL6YUgErLnGZVaCXmDxCAAmEIg2mFJuZbF9ILfhOxrSqtWQlYJgSPQUc6onsX0ip+E7EuAagn5vO3g1vzyFFsIMEJCL1c0ajG94Cch+57UrZSQM0LgqiuKM0qGK0JLyl4sphcqJWRCyDRj7ESthBzErLrNGDvNGLulNCHPOi5USrA2P3Gfdd22lyu8WkwvVEnIGwG8VOu5g0CCcyaTmQHwbP6NVUVez3Ccz682EwDmLRtu6/sCADBn2ZjmJpw2dH6BcUVC/9J8l5Akqea6ncCyYzKZfFcIsUyEv6YNzDq5q8ISAkm7taHAFcAFbmHOav9zd6ZYJvaVep8JdGEP5/yUqqqx0tUUDoAZ28GoIkEiBLYQLStXcFdgmpvIBmQxm+Gy4+IviybSS4f4Kcdx/lgrBAW+sopz/n4kErkFQDS/igAZITDv5EoVyF8pQZcrChazNT6nNsdNG69kTZSN7StCiN85jlPzLS2tWNpmU0qPMsZuArC5sIZmwXVhCoFNcsEZBVeumOEW5uz2d70pBN4yLLxvLgt3VwC8DeC5dDpd8+nLlqwttCwrLcvy/yilNwP4TGH7jOMizgiGWO60lvA3h2C5AucMC4shhZz9Wavc9QDABwD2W5b1k3qdj1Y+qG2a5mw0Gj0nhBgpXV133naxSZbQRQlcH+WKjOPiXAvuahthynbwStYqj/cAcEAI8UIqlXrGsqy6CRitflLeMIxpTdMW87mgmJTPWg7G1VxSdgTgAtBo4yLMWTZmfFQx/XDIsDBpWMviPYBXhRC/TqVSL7R0PqAJtFgstjXviLKEkIFCUuZC4Kx1rVxhNViuKFQxr7TYylbCFAJ/y5iYWn7uDwDsB/BsKpV6vdnjBuoF8y/m2AxgOyFkV9n7nZcxrsjY06UWfx+UpaoicFfgPDdhLffaLWfGdvFK1qzk8w8AeNOyrN/kb0abxpcAuq5vAbCFEDIhhNgJYFedVwsv48H+GDa51xqzRpGXlSuStoNLpt3Wu9oCx00bhwyr0q4DQojnCSFvJ5NJz6/FbEqAaDS6ljG2hVI6BuDLXjp8qKcLE4lBjCcGMZEYxFBPF46+PInkhdxzDzIh6Jeloggz3ELSCSfkHMhalUJOOVMADgJ41XXdE47jnG5mNNQUoNDhjLHRkit8Y/nbrmrRpcmYSAwVO3zz8PKP2tzCu394C/xqFgAQoRQxRnGBWzBE+y2mPhDHh5qC109/jMXKV381rgA4B+AgIWTScZyT9QRZJkA+jm8nhOz20uEAsHN0fc0Or0R6LoWjL0/C4TkDkXXdUOL9xps3YuwLY5DzBuHMx1dwbGoWx6dmMXnyQrOHKwoihHjDdd330un0kof9lgjQ29u723Xd+wBsA/DZRjt+IjGIiU3XrnKvzJ3+BCf+kZtKFQDSTnuj/vjnx7H59s01/6YgxrGzl3BsquG32xTujI9QSv+1sLDwRmFHUYD8ex8eE0JsK38ispzNwz2YSAzirtH1vjq8Ep/89wJO7n8fAGC6oi0hSFZl7Hp4F+KD8aY/e2xqFu+cvIBjU7M483Hde68DhJAjtm3/tjASigLouv4DAN8F8MXyTxU6PHeFD6FLa+3T8KXhaNFxW+Z+9IE4+jb0Y+vdW4shxw+LhoVjU5dyI6S6IK8B+H0ymXweZQK8WOpqto8MY88dW9rS4ZUoiMCN4FYwRONR9K/vR/+G3E8k3trXphUE+fvkqdJwNQXgYDKZ/A7y/+igwHCppfzc+Aas74shY5hwXBeqzKDKUvk5WkZsII7bHtyJoy9Pwsp6uwGTVRnDW4bb1uEFUhmO1KKBZIbDdRxMJAZKBUgAOFP4pW6PcssGL5ldUmUJEVWCKkuQW/ygdlGElyZxJcvrBiJZlZdc4V5iuhcWDROpDMf81SxSi83915SmL+lSQQghUBUJWn50tEKQ2EActz20E4f/fAhpY/lLS/rX92N4ZDiUDk8tGkhlOGzHe4j0FVOEEDC4BSP/WH9BkIiSGyFSQAuyYgNx7Hj4bhz800HEBuLFK7x/Q38gx68Ht2ykFjnmr2Z8d3g5gQb1ckEYo1BlqZg//AgSG4jjq49/LcDWVqfQ4cmMgdQiXxKCg6alWdVxXGQcE5l8WGSMIqLIOUEUCbRDVu7ajlsMKfNXsy3t8HLaZ2vygqSzHOlcyQeyxK6NkDYKUtrhqQzHYoXc0i7aKkA5lu3Asp2iIKosQVWklljeUmvYrFNpJaEKUE4ly+tVkE7t8HI6SoBymrG8QVrDdtLRApRSzfJeTi6uqA4vZ8UIUE5BkPn8JM5KpTMeXbmOWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQ+T9SqbruBWaY5QAAAABJRU5ErkJggg==",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function TG(VV) {
      let {
        hat: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, SV.jsxs)("span", {
        className: KV()("SecretSantaHat", `Hat-${GV}`, FV),
        children: [(0, SV.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: AG[GV],
          alt: "",
          draggable: !1
        }), kV(`secretSantaHud:hatName_${GV}`)]
      })
    }

    function cG(VV) {
      let {
        district: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, SV.jsxs)("span", {
        className: KV()("SecretSantaDistrictName", void 0 !== GV && `District-${GV}`, FV),
        children: [(0, SV.jsx)(xV.e, {
          name: RG(GV)
        }), " ", void 0 !== GV ? kV(`secretSantaHud:district_${GV}`) : "?"]
      })
    }

    function pG(VV) {
      let {
        scarf: GV,
        hat: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, SV.jsx)(SV.Fragment, {
        children: aG(kV("secretSantaHud:lookName", {
          scarf: OG,
          hat: tG
        }), (0, SV.jsx)(qG, {
          scarf: GV
        }), (0, SV.jsx)(TG, {
          hat: FV
        }))
      })
    }

    function aG(VV) {
      for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
      const lV = [];
      return VV.split(OG).forEach(((VV, GV) => {
        GV > 0 && lV.push(FV[0]), VV.split(tG).forEach(((VV, GV) => {
          GV > 0 && lV.push(FV[1]), lV.push(VV)
        }))
      })), lV.map(((VV, GV) => (0, SV.jsx)(iV.Fragment, {
        children: VV
      }, GV)))
    }
    const BG = {
        circle: {
          icon: XG,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: XG,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: LG,
          text: "secretSantaHud:targetLit"
        }
      },
      mG = (0, iV.memo)((function(VV) {
        var GV, FV, kV;
        let {
          controller: lV,
          market: fV,
          hint: yV,
          nextHintAt: IV,
          pulse: dV,
          rush: MV
        } = VV;
        const {
          t: LV
        } = (0, XV.D)(), jV = (0, wG.i)("hiddenPlayerNames"), RV = null !== (GV = null === yV || void 0 === yV ? void 0 : yV.santaHintState) && void 0 !== GV ? GV : "none", eV = null !== (FV = null === yV || void 0 === yV ? void 0 : yV.santaHintTargetName) && void 0 !== FV ? FV : null, gV = null !== eV && (0, SV.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, oG.g)(eV, jV)
        }), YV = "hunting" === RV && null !== yV, wV = YV && !0 === yV.santaHintTreeLit, oV = function(VV, GV) {
          const [FV, kV] = (0, iV.useState)(null);
          GV && (null === FV || void 0 === FV ? void 0 : FV.contract) !== VV && kV({
            contract: VV,
            until: performance.now() + 1e4
          });
          const lV = (null === FV || void 0 === FV ? void 0 : FV.contract) === VV ? FV.until : 0,
            fV = (0, yG.j)(lV);
          0 !== lV && 0 === fV && kV({
            contract: VV,
            until: 0
          });
          return GV && fV > 0
        }(null !== (kV = null === yV || void 0 === yV ? void 0 : yV.santaHintContract) && void 0 !== kV ? kV : 0, YV && yV.santaHintCircleR > 0 && !wV && !MV), OV = YV && !0 === yV.santaHintCatchUp, tV = AV(yV, fV);
        let qV, TV = `${RV}-${null!==eV&&void 0!==eV?eV:""}`;
        if ("noGiftee" === tV.kind) qV = LV("secretSantaHud:finding");
        else if ("lost" === tV.kind) qV = (0, SV.jsxs)(SV.Fragment, {
          children: [(0, SV.jsx)(xV.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", aG(LV("secretSantaHud:lostLine", {
            name: OG
          }), gV)]
        });
        else if ("look" === tV.kind) {
          var cV;
          TV += `-scarf-${tV.scarf}-${null!==(cV=tV.hat)&&void 0!==cV?cV:""}`, qV = aG(LV("secretSantaHud:lookingFor", {
            name: OG,
            clue: tG
          }), gV, (0, SV.jsx)(CG, {
            scarf: tV.scarf,
            hat: tV.hat
          }))
        } else {
          const VV = "district" === tV.kind ? tV.district : void 0;
          TV += `-district-${null!==VV&&void 0!==VV?VV:"?"}`, qV = aG(LV("secretSantaHud:findIn", {
            name: OG,
            district: tG
          }), gV, (0, SV.jsx)(cG, {
            district: VV,
            className: "SecretSantaClueChip"
          }))
        }
        const [pV, aV] = (0, iV.useState)({
          key: TV,
          pulse: dV
        });
        pV.key !== TV && aV({
          key: TV,
          pulse: dV
        });
        const BV = pV.key === TV && dV !== pV.pulse;
        return (0, SV.jsxs)(KG.e, {
          level: 3,
          surface: "hud",
          className: KV()("SecretSantaTarget", `State-${RV}`),
          children: [qV, "hunting" === RV && (0, SV.jsxs)(SV.Fragment, {
            children: [(0, SV.jsx)(DG, {
              controller: lV,
              nextHintAt: IV,
              note: wV ? "lit" : oV ? OV ? "catchUp" : "circle" : null
            }), BV && (0, SV.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, dV)]
          })]
        }, TV)
      }));

    function DG(VV) {
      let {
        controller: GV,
        nextHintAt: FV,
        note: kV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = (0, yG.j)(FV), [KV, yV] = (0, iV.useState)(null), [IV, dV] = (0, iV.useState)(null);
      (0, iV.useLayoutEffect)((() => {
        if (!KV) return;
        const VV = () => {
          const VV = KV.offsetWidth,
            GV = KV.offsetHeight;
          dV((FV => FV && FV.width === VV && FV.height === GV ? FV : {
            width: VV,
            height: GV
          }))
        };
        VV();
        const GV = new ResizeObserver(VV);
        return GV.observe(KV), () => {
          GV.disconnect()
        }
      }), [KV]);
      return (0, SV.jsxs)(SV.Fragment, {
        children: [(0, SV.jsx)("div", {
          ref: yV,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: IV && IV.width > 8 && IV.height > 8 && (0, SV.jsx)("svg", {
            viewBox: `0 0 ${IV.width} ${IV.height}`,
            children: (0, SV.jsx)("path", {
              ref: GV.bindCountdown,
              d: `M${IV.width/2} 2H${IV.width-2}V${IV.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === kV ? (0, SV.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, SV.jsx)(xV.e, {
            name: "arrows-rotate"
          }), " ", lV("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, fV)
          })]
        }) : (0, SV.jsx)(UG, {
          kind: kV
        }, kV)]
      })
    }

    function CG(VV) {
      let {
        scarf: GV,
        hat: FV
      } = VV;
      return (0, SV.jsxs)(SV.Fragment, {
        children: [(0, SV.jsx)(qG, {
          scarf: GV,
          className: "SecretSantaClueChip"
        }), null !== FV && (0, SV.jsxs)(SV.Fragment, {
          children: [(0, SV.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, SV.jsx)(TG, {
            hat: FV,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function UG(VV) {
      let {
        kind: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)(), {
        icon: kV,
        text: iV
      } = BG[GV];
      return (0, SV.jsxs)("div", {
        className: KV()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${GV}`),
        children: [(0, SV.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, SV.jsx)(xV.e, {
            name: kV
          })
        }), " ", FV(iV)]
      })
    }
    const JG = "SecretSantaTip",
      EG = (0, iV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const {
          t: FV
        } = (0, XV.D)(), kV = (0, LV.f)(aV, GV.tips.getShown());
        return kV ? (0, SV.jsxs)(KG.e, {
          level: 3,
          surface: "panel",
          className: KV()(JG, {
            Naughty: "naughty" === kV.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, SV.jsx)(KG.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, SV.jsx)(xV.e, {
              name: TV[kV.tip]
            })
          }), (0, SV.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === kV.tip ? (0, SV.jsxs)(SV.Fragment, {
              children: [(0, SV.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: FV("secretSantaHud:naughty")
              }), (0, SV.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, SV.jsx)(uG, {
                  clue: kV.clue
                })
              }), (0, SV.jsx)("span", {
                className: "SecretSantaTipRule",
                children: FV("secretSantaHud:naughtyRule")
              })]
            }) : (0, SV.jsxs)(SV.Fragment, {
              children: [(0, SV.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, SV.jsx)(xV.e, {
                  name: "lightbulb"
                }), " ", FV("secretSantaHud:tipTitle")]
              }), (0, SV.jsx)("span", {
                className: "SecretSantaTipLine",
                children: FV(`secretSantaHud:tip_${kV.tip}`)
              })]
            })
          })]
        }, kV.id) : null
      }));

    function uG(VV) {
      let {
        clue: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)();
      switch (GV.kind) {
        case "look":
          return (0, SV.jsx)(SV.Fragment, {
            children: aG(FV("secretSantaHud:naughtyLook", {
              clue: OG
            }), null === GV.hat ? (0, SV.jsx)(qG, {
              scarf: GV.scarf
            }) : (0, SV.jsx)(pG, {
              scarf: GV.scarf,
              hat: GV.hat
            }))
          });
        case "district":
          return (0, SV.jsx)(SV.Fragment, {
            children: aG(FV("secretSantaHud:naughtyDistrict", {
              district: OG
            }), (0, SV.jsx)(cG, {
              district: GV.district
            }))
          });
        case "hunting":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return GV
      }
    }
    var rG = FV(2612);
    const ZG = "SecretSantaNextStep",
      WG = (0, iV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const {
          status: FV,
          hint: kV,
          market: iV,
          bells: lV
        } = (0, LV.f)(UV, GV.getView()), fV = function(VV, GV, FV, kV) {
          if (!0 !== (null === VV || void 0 === VV ? void 0 : VV.santaStatusFirstMatch)) return null;
          if (0 !== kV) return {
            kind: "santaClose"
          };
          if ("lost" === (null === GV || void 0 === GV ? void 0 : GV.santaHintState)) return {
            kind: "lost"
          };
          if (!GV || "hunting" !== GV.santaHintState || null === GV.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== GV.santaHintScarf) return {
            kind: "look",
            scarf: GV.santaHintScarf
          };
          const iV = null === FV || void 0 === FV ? void 0 : FV.santaMarketDistricts[GV.santaHintDistrict];
          return iV ? {
            kind: "district",
            district: iV
          } : {
            kind: "blend"
          }
        }(FV, kV, iV, lV);
        return fV ? (0, SV.jsxs)(KG.e, {
          level: 3,
          surface: "hud",
          className: KV()(ZG, {
            Danger: "santaClose" === fV.kind
          }),
          children: [(0, SV.jsx)(xV.e, {
            name: "santaClose" === fV.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, SV.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, SV.jsx)(vG, {
              step: fV
            })
          })]
        }) : null
      }));

    function vG(VV) {
      let {
        step: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)(), {
        isTouchScreen: kV
      } = (0, yV.l)(["isTouchScreen"]), iV = (0, IV.x)();
      switch (GV.kind) {
        case "santaClose":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:stepLost")
          });
        case "district":
          return (0, SV.jsx)(SV.Fragment, {
            children: aG(FV("secretSantaHud:stepDistrict", {
              district: OG
            }), (0, SV.jsxs)("span", {
              className: KV()("SecretSantaDistrictName", `District-${GV.district}`),
              children: [(0, SV.jsx)(xV.e, {
                name: RG(GV.district)
              }), " ", FV(`secretSantaHud:district_${GV.district}`)]
            }))
          });
        case "look":
          return kV && !iV ? (0, SV.jsx)(SV.Fragment, {
            children: aG(FV("secretSantaHud:stepLookTouch", {
              clue: OG,
              give: FV("secretSantaHud:giveKey")
            }), (0, SV.jsx)(qG, {
              scarf: GV.scarf
            }))
          }) : (0, SV.jsx)(SV.Fragment, {
            children: aG(FV("secretSantaHud:stepLookKey", {
              clue: OG,
              key: tG
            }), (0, SV.jsx)(qG, {
              scarf: GV.scarf
            }), (0, SV.jsx)(rG.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, SV.jsx)(SV.Fragment, {
            children: FV("secretSantaHud:stepBlend")
          });
        default:
          return GV
      }
    }
    const SG = "SecretSantaRushBanner",
      PG = {
        animationDuration: "4500ms"
      },
      HG = (0, iV.memo)((function(VV) {
        let {
          shownAt: GV
        } = VV;
        const {
          t: FV
        } = (0, XV.D)(), kV = (0, yG.j)(0 === GV ? 0 : GV + 4500);
        return 0 === GV || 0 === kV ? null : (0, SV.jsxs)(KG.e, {
          level: 3,
          className: SG,
          style: PG,
          children: [(0, SV.jsx)(KG.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, SV.jsx)(xV.e, {
              name: "bells"
            })
          }), (0, SV.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, SV.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: FV("secretSantaHud:rushTitle")
            }), (0, SV.jsx)("span", {
              className: "SecretSantaRushLine",
              children: FV("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function nG(VV) {
      let {
        litAt: GV,
        hunters: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), iV = (0, yG.j)(GV);
      return (0, SV.jsxs)("span", {
        className: KV()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: iV <= 0
        }),
        children: [(0, SV.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, SV.jsx)(xV.e, {
            name: LG
          })
        }), " ", iV > 0 ? kV("secretSantaHud:treeLightsOn", {
          seconds: iV
        }) : kV(FV > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function xG(VV) {
      let {
        on: GV
      } = VV;
      return (0, SV.jsx)("span", {
        className: KV()("SecretSantaTreeLightString", {
          On: GV
        }),
        "aria-hidden": "true"
      })
    }
    const sG = (0, iV.memo)((function(VV) {
      var GV, FV;
      let {
        controller: iV,
        market: lV,
        hint: fV,
        pulse: yV,
        treeLightsOn: IV,
        santaDistricts: dV
      } = VV;
      const {
        t: MV
      } = (0, XV.D)(), LV = null !== (GV = null === fV || void 0 === fV ? void 0 : fV.santaHintState) && void 0 !== GV ? GV : "none", jV = "hunting" === LV && fV ? fV.santaHintDistrict : -1, RV = null !== (FV = null === lV || void 0 === lV ? void 0 : lV.santaMarketDistricts) && void 0 !== FV ? FV : kV, eV = "hunting" === LV && lV && fV ? function(VV, GV) {
        const {
          santaHintCircleX: FV,
          santaHintCircleZ: kV,
          santaHintCircleR: iV,
          santaHintContract: lV
        } = GV;
        if (null === FV || null === kV || iV <= 0) return null;
        const [fV, KV] = YV(VV, FV, kV), yV = 200 * iV / VV.santaMarketSize, IV = zG(fV), dV = Math.sqrt(Math.max(0, (yV / 2) ** 2 - (IV - fV) ** 2)), XV = zG(KV - dV >= 9 ? KV - dV : KV + dV);
        return {
          left: fV,
          top: KV,
          size: yV,
          contract: lV,
          badgeLeft: IV,
          badgeTop: XV
        }
      }(lV, fV) : null;
      return (0, SV.jsxs)(KG.e, {
        level: 3,
        ref: iV.bindMap,
        className: KV()("SecretSantaMinimap", `State-${LV}`, {
          WithCircle: null !== eV
        }),
        children: [(0, SV.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8otbwYOHhyc/CC4K4Oqd+5Lxsi9lwd3DyyCtqXmSOGL5mJOHWD78PB6nXe3pp/zbNzl5WRnk8D88VdB0LXwoirk3awBOZ6QLhp89k4lhw0cCgCgFmJonycucfE5npHPqwIYp+UilNycfdn7g9cv6jWsAAJ9GuAIDM5i4VnV0Ldw9vJB3IBQxm8rwyqNqeHy0xiADAAgKCRUssE5VxzxLTUmWrJyxPEleQvmIdVJQSCinDmzw8xHKQyq9WD7G6sNuS0b6ccgd7PF1LY23kiow7vW2uFY+PXrBRQFM3aXCYWsZFo4YgHheBuZgREAgFm8vR8KCboLPTc1TKE576iM2wObicesjp+yxFMAr90o44bLlH8TG2tsAG3/ahN1WVlB0oDB53HQAwI3reci+dAH9/V4E9PPXskWRaNE+wtlTJ+A3aAQnnpubG2L21KDZ/UOM9RyPhgWz0RAYxEljI3fk5MlGYkI8rK2tmOf88mzkjujT11cyXdcXugnWkYDfJnb6zn/zlkzLx43reTh7+hS2bVpnkIbk2aevL7y7vAA3qiOGDRwJu5cC0KdffyYPi4q61lYXBbBt5z4mMCBwLPbs2i5YaF5uDoa+6INHKhns5HacZ9VVVXh/8k0UfvQAR8dPhUatgZ3cTjSNWq1BZFQ0U2E5Lz9j5YmhPWn4aUdNmAWKchStl1ia/Xt3C8afERYO6KeyEQGBTLhVScl9uHT3REDgWLMqKtQwJ2dnfHGwFzC4F5wE4vDv5XI7ZqCNNdLcjmxvGoKjRw6aVC9+GrH4pJ15uTmcAbBkR2D/xODr54/zl/MB/Rs8Iyyc+anVGjg5O8PJ2Vk0jbkwNS2pi1qtearlscsxp44kHX/RtsjLL27t190TRWU0E8gnO0I+poKdXiytFGlLlVdaUoxhA3pj7bcbmbCy0lKs/3I1CktrTaqTWHmpKclo/f0Qgtf9BADISD8O1eFfTL5npxfrQ/4UJDgA/Ao7KBywIDpC9+BKDdC/g0AzYgCsY+6++i4OADBdQ6F1xjBY7DnLucrsO4pS2oywcPxj6ibs2jENYXP2Mdd54XIcTfcWTNPa2gILC0uUltw0SLdrxzTJ8hwUDvhoxTuorKzE6IvVODnICVMagQPWMHo/4vd7OD2mM3P/Usp15M8dhezrRZzyRAegtbWV2YrgDwLJwEHhgJmzIjjPdo28gLDMwYINclG0DYDQ29yy7QAs504xOgC/7n/D4Bnhx8+eyeSEE9IWYgtJXkLlEUZg4pf/waI+zzPhrb8fgsWYSbC3V6C+XoXW3w9BMfEVABC9txgzSdc+bS0mTo8UHADShhe6+wAArCpVbZ0GPau5d/tGRC14T7BzCMQ6f9fIC1h4WfesqLAAuz+aDTtrQ4F7MqZI5r8ixls0LQD4+o1j/hcVFoA+vxt21lY4mL3PIO6uHesMwggIF3Zw8SuQ2XdEaUkxnFUpSK9QYEyPMiZeVv1zGPL8H6L31+COgfrBn3vyOiayytCoNUiIW8Pp0wEDhwBCWxGnM9LR0dUZh/dsgr0lUN+iYJ7tLOuC2cpCTvxbI3ujZ+YN5p4MTFFhAXqXF+Efg6LgaGfPPJfLFVCrVdga8yoweIxgp2RfzEL5vl349X4IZFZyzjOZlRzNTWpE1KZANXgMU842ibhWK99j5mk+EhPiERkVjfkXyrHGRwtnVQoA4L+jP8RWdsTBwA2R+5qSYsx2rYVj1U7UOs/GlsFuAIs9tVcAUHAZEwKDARgREIgPl7yGDq66vQ9fP3/mGel8l4fzEXdiDFrUD4B589FT/9zlt8uo/HubgFNcXYPmsJfQxNp8AkWhiabRmrkFarVGdGEsrq5B8s+TQLHTAqAoCjRNI/GNQ+2Kywcpf8tgN5RXawEAW62nooO76Xs/Hdy9sDMbeKfiIuycgfkXyrFtdEc9d5SDYcNHIvXAz5g4w3BKNRgAinJEvwEj4eTsxAmnaRqpKclQXEgAACiQgLKaethZy3D4aioTb9TgZLgo2jpCtuscrFgUALkCVmrdvBcZFS3J8obOOiT6Vod3an9cPth16KIoRoex5m0oAkAHDy+g8SKgH0wCXz9/BIWEchZeNjgDQCrC7ny1WgMHhQNouhYjAgJxmhWf/uw9UB+tgYoVllTQGyuVfzL3YhSAzC1GG2XOW91eCuDDzdUR7ZMg2kAogIBMc2yUlOh0Blbkj0t3T85KTQYjMiqa4TwOTcvBpH2skQy4IFD8ec6dFAUYE/OfFQU8abApADyJHzxp2Kg+IDEhHh1dXQEAk/b5C8bRDYzwMykKEOv8AYOGoOzeFAw7sQM2Vtwq2lpbwbWDAjdsu8EbgHeXrsirqcGwavG4bn+fI9lGtVqDOTOnoLxaix7yUxwqbw/4FADevpeDwoEJNzoAQp3UqTIGD1zaWDvS+Z1OX8WDEf0AVsesfesVTseQTvGa9RYKCu4Ilpl9MQs4cxJnH80RfqsfqBGhTIGqS1cUFRZgqLYK26Ti1u4GRowXbWNkVDTmnryONT4dcO12Md7ssQ0/2M811jUMakqLMa9xP3PPpwCw2F0+TNKI1anqsPbzT1ghjgA+EY58SseHO3bogKHaKkz9/hfO3Ezm5aQ3xdlQPEMuiGDLYDfI7Dsi+34Art3OwDSX/3Ceu7k64trtYpRX1KJvD+FFukoRAncRCiBITUlu21UwRyXJZkdNQVFhAYqra0TXAJYAboABg4Zg+VIl1DzqAYuC8t24UxCf0thxf7jqyRGM+EhMiMdv3i9h2+iOGDBoCEpLPFHFi7M58RcolR4APOCpGC2YD1FbbhnsJrm+VbK4FqvSkmKMCxiCuPikdmmKjMFcLkit1iD7YhaWDFBj6te/iL7VSW++ypmC+JTGjmv95qtM3kKdIpfbIeRBDvbsyhFth1KpZP6fzjxptN2mbmNbEZGY3/lClSVSJxsWFhZQSUwlUlyQECKjopF9MQvF1TVGOJs2CjI1rjG5w5z2tacvhCA6BbErOyMsHJc+/Ro2rXcxf+TraAofAavtp5nr5rwfMXlVIhO/a9fusLmVhtcnvYuqKf3NooDEhHj06aNbyJ+VHKBWa9Cr2/OwuZWGyE2JGH+hEscGuzDXrcsjMXlVIhM/+2KWZNy9ASuwbXQfycEmMBgAsc04epA3Ko6fg1yuACgKYF95qKNrUVGjglyugNzDA8tntMkOxrggNtU9KzkgMioak76LR2iNChRFQaZo4FwB4Kcl05n49ytr4OnSQTQu4YLILCK0GUdg+mZc5k1oG5ugVqvQRNOwYl2FwI4LACu3HADM4ILwFChAamFc4uOEm3ebQNM0mlU0aNqGudbWa/Dq+r3wVury1wJYOSNQMC5YXFBHV1e0qB9Ib8YRnTCB6GbcyF7AkUuSHWYMVttP/6VckNTCuD6/GkESdS8tKQbgBYqimG0EMRAKCAoJxcr3YwAANRXFzGYcO73gZty/1m9mlNIMMm9KFmoyokaZtBeUlhqL3OsFqKMN1YwOlCMaWNOXr58/unadKRo3ZVlXo9XSUYDwM8reDokfR4Ou1+mB6zQN8PEU5vPBooDEhHjmBdaoe2HPru0GSnlmAIwtGA7Bg9Gw4zxqNfVopmnIWFdNYxOa6x8ycRWnr6ChqYmJ29CkI22Zph5VJSVwPnBFXykNVk69itE7F2Pic+cNyvzi81yOWnFcUCx69w3TTwKdOXFPndICsMW3X/UyUEeGzdknqF1j499/NiFAX8/mev20or9qG5twddqn+H5gR7x16SFetbiHKwe3CsbVNDYxFMCmuFY9M8PehoCpSnmyj5Gakox7+5I4GXg5dYBy1hu4fv0qRxFP4no5dYBl4GROOhK2IOgMRh66h3HVY0XthfhITUnGwtciER71Gid8e8JmbNycKCnLsF8yjVqD0FOpODp+qkntGzBoiEE9jMV9LJ2wGEXk37qFCcE63efRI4dgY2sD7y7CJF5UWADo52mSjqRxcnJGYOYxrB7xreDbL4Wy0lIo3d05YdVVVbC1k3MGTmrR1ag12EfvRc7CvihbfB9JAcGcOrPRSekhaEAmFFesL0QHoKJONwAuCtMG4HHBfvOqq3QCP9+O6FmhrLQUGfYZcGg2/yUwF3ylvL29jrt85ucD7OR2SB4VBLu/sOM1ag1WRtzGV7/2x/iq8YBFKoBnW5eQKdMAsQEwxR7ycfA4JoNPqvzVST1gJ//rXgICS/YNMUt8mp3//wXP+iVITIgXDLcgZ8T4nFB71gBTrJ3bg6eVb3vL4XNp5tYpLzcHyz9YBZi6BqjVGnR0dTXJbhLQVexvnf8majdprNJStqFi7KkxmFNeakoyXK+ek2zrkZhXmXt+3wiVJ6aS5ExBYujo6oqPVrwDzfUF8FZSyJmuxdzZ04zeV+dFMvcLoiOY5wP6eBvtyOb6hzgw2v+JXcXKU6s1SE1JxoA+3vBWUjj32QQsiI5ATVM+cz939jTR+zOrx3Pin1k9XrB95J5oxPp190S/7p6mTUEzwsKxaOBSTIzVnf54HLtJiNhOsjEjLBwHRvtjyklxBYk5aK5/KGqcS97+Nyf0hp29E8Z16YW7sra9mheaPJBdeQ/K5+XQNDSiW7Mn7sruo7xYgzpNg0H8bs2eaB0WIGobmpqSzLGzNdCIke1oxXNcved3p1ZAZq/b/0jlKXAy7BWcAx78e3787wJ3AtPFNVQAEHIkzUB/2h4UldFICR5ndDC/TDyMX9csxV3ZfSiaFLC1lsGruz1OpBegi9IFL3hT+OMGjUuV/8WokV64oa6CrbWVQPw/0OHgdUycHsnkLbUdbcnXiJHtaHtLFewtVcxBhA0hxzkJvZWxyJmuhbcyFo7fj5K8V27l7jMuStENjtQ0lBKsM749nma6UZUYQo6kiT4j3MmGd2cCAHx9lNA2NkHb2AwA8HBpM8XXNjbB04Vrms+P30XpgiVxujrn5ebA3lKF5xTN6OgqzO4arAEjAgJxLC0d5y/n4/zlfKaTSKelpiRDuTUI70y9iCtNJxA7ZBCuNJ3AytlXcflvs5krCf9i2Cic85gJb2UsUwYZTDHWjN1pNF2H42mH0KCtFo1rDGQwhUAocNE3u9udPx/rF+imW3Jy5vzlfBxLEz5jbTAAZDva18+fYwnBpoDh6xZB/uc8oxWxlclR2/AIzvffxv7h7zPhZDClWDd2p9F0HTIyMkXjGgMZTPaxIj4IBTwJEAqAfhB8/fwxaLju4CP/XIOlkHJh/962t4G8paTTACD+tXBom9XcX2MT99esRm3DIzjaPAdtsxpTz3zR1ljedCYE/rTxOJRABlNqyiMUYG9njd79nfFCb652jYSrrFSovykzCGfHJxTARkRUNHNGrKTkPvMT1Aew30zyf0PIcbydPhsAEL15O9YsGMXE0TarobBmW7/JGINdbbMaALB/+Pvw36tvbMpYo8JLSvA42CxdxQkjlDB2nGEDpSC1BhD8uGwW3tyQpjtmSunqpVZr0GW8K4cR+CxsEB6hEGv3XMTVO/dBUY5M36nVGsz8ZCbsZVpO3lKUZ/IhPcLKpaYko+o7Z5R3WwsbKys0NDWBktuBVmtgeycaNpZyaHvEwdHeFrX1WtjqB2b1zn5YG52PhsYm2L44WbIzSHlp6WfQydlQVqQoBwQEjISNrZNgejaKymiGpW2PxGpxKxe29rXY/NstzrPPwgbBdth8k/Lh74Ryjqn20+uDicIZIqTKnjaiN3P5aVqtQd21YFDWznC0fg62txcwXAHB/uHvg67XGoSLQWzhfFBejrHjTsLGdrX+YCD7JwxCAeZuYfj6+aO1px8AoKSkxOC54sLvJuUjxWxYVqq4pnJ8aNQa0POnG6wBfDS0qFGpLYG2pR4NLWqD5+w1QAqEXKWmDc21ctw9UQTNtXKgQqW7SkCKC2KjqLAA9lnpnJ/qShbznKa5hxjvPqzgxBUbEKmBN7oVYSe3A77bKkkBNlZWUPQ6gUptCYrqrkPb3XDE2VyQFAj1iXVaJzc3bM0ciON3RmFr5kDE7emFI7eDERfXWTA+TFwDigoL4KO9i8hNW3C//iZznfruUoBl4sKmhBdcXThxI374Cba3hMsiVBAUEorTGekoLSlGaUmx9GZcdVUVXrlwEu+o/o7fjuegCLpFOP61cFha3YNMJodlsxoymRxUlyTY+ureAEpuB9XNUNjK5JDJdMZSU7O+gPLyd3CgHLFlSgqcI+sl34yQI2lISz9jEE5RDvDwUKKkpIwTNm36LNG8jEnCarUGA/v3RsHxK6AoCrZWlswVAN7bfAQFhW2HEx9WVOCjXRdRUlKCzf+cwEkDAEVHNqDTmGgDZobtroBsRxilgHlDtfht7nosDOzFhLEpwFYmh7ZZjYamJiaMVmtgK+Naqe0f/j7cPbxAUY5YlDLW6GacGAX4+HQDTddxwoyxqMYoIDIqGvs2xELbqLOK0Da1MNfQ0FDEhE/BJ1G6Duvv64uzF64gdFg/UBTFiUumqCVxhwzax3brwHZXIKiQaTsr5ozxLeNx7sHbiEltY/3iXwuHrUwOuvERoB8EGysrzg8sQQy8NUBKDiCkyu808uZnZ+caDACMCGumrAHTFsWKPgvs3w1jFy6Fg4NuG9neXiFpFyQkB4i9cJZEIICeXZoQPBmqR8VMBCdnZ7h7eHE6bcnPu1CtjAdl/RwjiDU0NXF+bEGs2mOjoCQsBEK2/E4TevP5EKMEU9aAfRvEB8BcsCVhsDbj2CD9bjAF8TfjCEinBYWEYuv5cehe/Bne3XAMrk2d8V7cKbjdXY4PVngwVxJuU++Ab/cPQtm8tqOs5kjCxt58PoQoQYoCCNcV+f46xoBM29jMuWoamxAUEorY1WsQMe91nWWeRFxCAZcuZBndjDPQB9B0LT5c8hqCpszC2TOZ8PXzx4ywcHwXuJORhGGCbzg+2NvRUvvzYOkDbJauQvDLA5Gff9ekzmeDohwwdtwkFJXRJukDvpo7FH1nvCdpbMU215cyzPLr05XZumfbhv578y6AJ4wJKmRoupbj+WlGWDgO702ExdmMJ+LKhQym1ACwJe/HQVBIKCMJSznrIOVlX8xC+YNStP5+CJ1e0XnXq6NroTr8C3P4wq1jJ6gO/8I8Z8cfMGgIvpo7FMu26eyMSJkTgieDohwNdByCXBBFOXJYqNSUZHz88cdPTCWZ+OADox2XEjwOzfUP0fD1JxgXOLzd1wOj/SXXALncDqkpyRg8aBC8lRQajq1iVIzTJ72MhmOrGBXksrcXwOvOduZ++qSXoTn6MSf+mdXj8cslHYvMloApypH5T4TfShVgcezk+Vb+GTGhvSD2myimkqyvV4F6FI/aK50kVZLQv5liFCBlG/o4kCqPnIXm15WtXj1x/CheaqjGOVsnvPzyBMG2kXt++0RVkkQjVqeqE/Xfxq94no0TuldUIDJKN2Arz2bC9+EDAMDdRwH4zep5OGm3YmJtMBPfV1UnmScbRGghA/G0DcXkcjvU6et3Cfb4kvUi3qM6oYe+bb5+/rh88wZ8e/VGuT7sNtUJPVhtI2011ayH8ZootRtqDvieE/8HLvJyc/Dthh+Ze1GXZY9jnPtXG93+fwTbBF7wgMaTxP863hCikvAzr4kANGoNDj8a+tTy3o/9JsT8ayCokGkv+B0p5FdUDDVNizHh2H4cdjwCjVqDZf/QHWPKy81Bz4TvzarHpQtZ6JnwPWaEhaMVQJA6CNVVVdiP/YjI4OZvLsxpkykw6YBGdVU15IWn4DJyNscGkqZrsXLuBIzr0stA4BoZ+w0OfBaN8C93c4Qwmq5lwtlllJWW4mzDCJyL2Yci2Veg6VqO4FJURiP/9g2MHz2U4zO0rY5V+PyTD1FYWstJQ1BaUowl2//EuZh9+OrX/oxbZbTDL6qpYLePzVqzvSYKTkFsAUKj1uB62k58k3IBC6IjMP99W3grKXgrY9Gvuycyb5dwwkicft098U3KBU6Yt5JCv+7r8U3KBWxfwTUDUbq7I9DxEj7crFOs2Mu0iIn1Q4u2Fof8+6K5/iE+/tcUtLa2omfC91j29gLO9V+xH+CgXx801z/Ett3LcMi/L2Ji/dBc/xAxsX5w9/DCMJvTGPzFBEw4tt/APP1J26LyQVhrYpoyYOAQDBg4hEsBxNcnH8Rxa1x8294HETjY4XyhZKx3MtK2yjhh9/Yl4Ysjafgw9gsDv3QEM8LCERPrh3Wxucwbw/4+Ad+2hmDY8JGceOQ/ey9Io58y7HiC5tO2ReUr5okwxuGCZoSFi9qGaq5FoPV3LbMfkmfjBJzJxILoXNSpujFhvqo6RrLs9vJeHC9KwsOKCkauKO7kDc21CHje0Uo6tli7XLdjmpF+HI3Z+0AHBAJvz0PQlr2c/AiI71C231D2/8mrEo3aohJkX8zC9El7sWLKWTjYWSP0swPo/HAOSh5qkR9Lo0zbACe9zsNeZomc/m3efCPX/GyggWuXqwLoLXuIqwK7vkmwGJME6KU+Xz9/5OXm6N0VxzFh4EjSMQgKiTWQKez6JuGczesw/BJAG5avHYs3Zu3ErOmB+Gj/BvTr7omr3+k8efIPURDPJZmuV2Btw51VrW0t0ahtgVXMq4hc95OgfJN/+wY6Ln0V/hdHMp0OrEHoqn8C+n2ce9iB/MqbqNAuhKalBUcrH6Ho88F4c91dRK75mZMfGUyT/IaynfZBwFVBQ0MDAlAPROcKdqbOHET4axm6wWlbCPNyc/BSQzWAGKMOoF6buhEW2nLY2A7B2j06u0q+wMh+m4uraxCcYw17GXcA5JaWULe04IFvq6iE79OjN259tg57D8kQuuqfyL18SZACrFq0OAVA3dKCoR0c0eHjy0AHRyS+p9NHk4EgFCDlN5TxmsivDN9VQdtGXASnM6EfHGAd1OpvREg7BkCbpsnXzx8WCgcAERJpdFj3UzSmjVkKnyKdiwR3d3fYfD0P3hbAp5ajBNMeGdsoSgFDS6TNQ26//RYzbbh7eGHvIXcDCkBHoEtcMXwpR9B0Lbro00b26M3Jiz2dmeU3lIC9dUrTtTi2Za3eu3gUlr29juUp/Q5cXFxQWVnJCmu7urgkoLJyHZa9fZfzzMXFBe+GDAYkLORiXo1HYUGbNZqNrROuTf4AmVm3IFcJK2eCj0tRgGhRSE1JRlf94NB0Ld44Mg87w/Yy92HbQiGv/xoJC7qB0ne2u3h2BmuAkN9QAqNbEfv37sb4+cvxtXcyNs75E+dsyCeAXsew4SNRWWmBuPgknD1DA+A/qzR4Nmx4ErJ2jUbaVhkk7MGwef9CvDwwFkdS05B3eDem/fM9tNq6SW5jG6MAKUzKuYaiMhoU5YhNwVt1bzj9HqIOLEHW691xfv5SYAFXOUTTtfD18TL4bgFf/yBFeSa7rSQcDX9bGViHoBCa2c7lQrcI85+RvNQC3AzB2uXHUd9si38s+QFvPe+GVls3+PBInY/2UgAAHPLvi36p5wDWDHC2ZBFWnn4HfSvrce3YRcNESkrE7Q5lsLlJYLbXRGbhlFyExSwKRBZhfV6Q2HVdvnYs1sXm4tf1b+LyxSzJzic+g9S2GlGfQV7Bb4j6KQ0KCcUnq5ahHy/cp0dvlH71A966fEnSfJMPF0MnYhyY5TWRvXDyF2Ed1omEQ3IRFk+j48OHNPXGwU/azlkdzGQpwHsaWjlI+QxK2LMYWwclCg5AWWkpurg74qBfH9B0LXavMjx4cuvPcoMPWDwpCHpNFGLXNNcicOQLrYCbMdMpgJ9XRb+XBAUq+6x0KHNuiE4n5bXWgkKcT89eWLy9HPN6FKImM4lxtDdiqPjpGqW7O2bOnotJOxJQVEZj5idbDeKIfcLxScDoAQ0CviDWBtMpgJ+XGDdTXF2DQskFVdjdGUU5YvHAmxgzbDA2HtsMb6VuLibTmRhsbGxwyL8vbkW9JficbctpDqQkbwJBlSRYA6JRa5B9cAsyb5cIsps6NjTKgAWVeubikoB3QwYLHtQoKiyAY/4V9Cr8Q2JB9UP9EEO+ur/fi6irKMCZP9sGfd07t/FHQYGkHVJebg6Stv4ouhfGVyMKIf/2TTx6VAkLC0sE/30Y058G+nReXqKLMBm9/Ns3Ma5LL/y4vg82zpmJczZOHJaysnIu4uL9cPZMGwsKAA0NUSw2tO2Z14MiVFZG4eqdJYZ+6Vgwl6W8dCELy1Rp+G+lCrsb1fjl3/cQ820PAE1GKQB6LggiFACBswGGz2tR8MdduAt8Yxis7WgHhQPXaR/fayLbb+ieXdvh6+ePc7k5WDj0R5zb9LrAFsJ6QTZUt08UgzpVN04aB8VIABGgKOEGNWgbgHawlF+u+w/iUpIB50ew/iMfr/yzMzy76iy0ycaeFCblXMMtEQog/SIFdw8v0LXCbdKoNWhRVwg+M9lvqOZaBF5q0AoIT8YWYcNGiS/owITgSbgUd7NdQhX5DO6wF95F+s6tGB6wAmkZ2dj082xJCmhoaMAh/76YoZcD+OA72hODT89enPsVMYsxamjfJ/MRH/EdTGOLcNtGHfkciviCDly/fhWdp0VAfXiz+Mcb3LzB/5wbEfdHBATqhLe+XeDg2hU+PXpLUkB1VRV279yGXa2tuHrnvigbKraXI4WBg4fg/GXdlgTbbygbRjfjiPBEKCCY99k/ROcCiGU27Yjq0UHP7zsokpgwdhphoU7HgQWFhMLVSY76BkOFHd9nKDsdqT9feJNaA2zt5DibfQPff/89Jk6PfOJsKHmBJwSvEnwuqJRnb8b59OiFtMKb8Aw4YqB6HDevGS4uCQbqSG8lhQXRuXBxPxwH4AAAAvRJREFUcTEIC1z5KVxcEgxUknz8cmIFRgz1w8FTy5hrXVUpbD5+x0AdSa7eSgoxsX6wl2lx8NQyRh0pRQGRUdHIvXwJnePj0Fz/EOmTAmAv03KudrIm0fSmgvQp/4yYSUr5ESNH48tFMzF+/nKAp3o8tmUtxs9fLmgjmVZ4k0nDTndsy1qs3nZUlAsSU5KTD3nyfYYSbE/YLPpBTzFdANHe8ZX4fGSkG1/I2eB/k5mvlCdyheAACErCLCuCvNwclkteDVr1Tp2CQkKZtHm5OfDp0YujeyXp2HlJQcg2tLqqStTwS8ifqBjY7jPzcnMwM/esgSD2tFylsWUBk5Ty/MRDX/ThfOLwaaR5WuWRk58LJ1shc4wSXx0dxKQhatan0T4xpbwlPxL5PSmo1RqDjxg/K7CNpzRqDSYc01nIvd5zKTIndcbq/W37n+Z+I8dYeWxI+ooQWwMI2Gbi5PjS+HGBeFhRBUu5K+RyO8kB46chAp4pZwCE0hrzZjh1+kyDNOz8KMpR74q+7aM70E8xFgAunjkumJYNUgdiRSJWHjteRvpxJB3RfQayOL8Qe3YcBfinJG2mj0L00jmIXsr98BnpKMKiWso7YXr4QpMOUfDT8PM0N61UusioaNHywOJE3D28OJ1P0trJ7UTT8uMaa59QXcvvlWLjnSLY2LW9QBw5YI6XO3YU/onILs9DDBTlaPbXloTSmOwPTkmhX3ed8dfek3sQ//UO0aipKcnYe3IPpo+eYZavOTblP6n2CWFxeQXCPDrhxOfeeKAP4xzSA5ZgTNgtyKytmIbu2bWdEbLa2yg+9uzaDgeFg6B06SGwmeWiAG79V426OhoODsaNiDMz0jD0pYEm520O2LucQlOvOf2kZQ+Aj14gs5VIcPWOoXetx2mUOfnFxSdh9/GfMXPsLJz8/TfY2NgYxBs2fCQTx5zB5ddDKB6eQrtomm6bgupU3G+b8BNkX8oymDfNqcTj5kdIPCgkVNQy4ml8iI6PJ92u/wMwPGWK0U3uBQAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        }), (0, SV.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: RV.map(((VV, GV) => (0, SV.jsxs)("div", {
            className: KV()("SecretSantaDistrict", `District-${VV}`, {
              Target: GV === jV
            }),
            "data-district": GV,
            children: [(0, SV.jsx)(KG.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, SV.jsx)(xV.e, {
                name: RG(VV)
              })
            }), (0, SV.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: MV(`secretSantaHud:district_${VV}`)
            }), "greatTree" === VV && (0, SV.jsx)(xG, {
              on: IV
            })]
          }, VV)))
        }), jV >= 0 && (0, SV.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: NG(jV),
          children: [(0, SV.jsx)("div", {
            ref: iV.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, SV.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, yV)]
        }), dV.map((VV => (0, SV.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: NG(VV),
          "aria-label": MV("secretSantaHud:santaArea"),
          children: (0, SV.jsx)(KG.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, SV.jsx)(xV.e, {
              name: MG
            })
          })
        }, VV))), eV && (0, SV.jsxs)("div", {
          ref: iV.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, SV.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${eV.left}%`,
              top: `${eV.top}%`,
              width: `${eV.size}%`,
              height: `${eV.size}%`
            }
          }, eV.contract), (0, SV.jsx)(KG.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${eV.badgeLeft}%`,
              top: `${eV.badgeTop}%`
            },
            children: (0, SV.jsx)(xV.e, {
              name: XG
            })
          }, `badge-${eV.contract}`)]
        }), (0, SV.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, SV.jsx)("div", {
            ref: iV.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, SV.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, SV.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, SV.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, SV.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === LV && (0, SV.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, SV.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, SV.jsx)(xV.e, {
              name: "snowflake"
            })
          }), (0, SV.jsx)("span", {
            className: "SmallTextBold",
            children: MV("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function NG(VV) {
      const [GV, FV] = wV(VV);
      return {
        left: `${GV}%`,
        top: `${FV}%`
      }
    }

    function zG(VV) {
      return Math.min(91, Math.max(9, VV))
    }

    function bG(VV) {
      let {
        bells: GV
      } = VV;
      return (0, SV.jsx)("div", {
        className: KV()("SecretSantaFrost", `Bells-${GV}`),
        "aria-hidden": "true",
        children: (0, SV.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function hG(VV) {
      let {
        bells: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)();
      return (0, SV.jsxs)("span", {
        className: KV()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${GV}`),
        children: [(0, SV.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, SV.jsx)(xV.e, {
            name: "bell"
          })
        }), " ", FV(2 === GV ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const QG = [],
      VF = [eG, SG, JG, ZG];

    function GF(VV) {
      var GV, FV;
      let {
        controller: kV
      } = VV;
      const iV = (0, LV.f)(UV, kV.getView());
      return (0, SV.jsxs)(SV.Fragment, {
        children: [iV.shown && (0, SV.jsx)(bG, {
          bells: iV.bells
        }), (0, SV.jsx)("div", {
          ref: kV.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, SV.jsx)(IG, {
          controller: kV,
          naughtyEndsAt: iV.naughtyEndsAt
        }), iV.shown && (0, SV.jsxs)(SV.Fragment, {
          children: [(0, SV.jsx)(KF, {
            controller: kV,
            status: iV.status,
            endsAt: iV.endsAt,
            bells: iV.bells,
            treeLitAt: iV.treeLitAt,
            rush: iV.rush,
            rushBannerAt: iV.rushBannerAt
          }), (0, SV.jsx)(FF, {
            controller: kV,
            market: iV.market,
            hint: iV.hint,
            pulse: iV.pulse,
            treeLightsOn: 0 !== iV.treeLitAt,
            rush: iV.rush,
            santaDistricts: null !== (GV = null === (FV = iV.status) || void 0 === FV ? void 0 : FV.santaStatusSantaDistricts) && void 0 !== GV ? GV : QG
          }), (0, SV.jsx)(iG.f, {
            children: (0, SV.jsx)(mG, {
              controller: kV,
              market: iV.market,
              hint: iV.hint,
              nextHintAt: iV.nextHintAt,
              pulse: iV.pulse,
              rush: iV.rush
            })
          })]
        })]
      })
    }

    function FF(VV) {
      let {
        controller: GV,
        market: FV,
        hint: kV,
        pulse: lV,
        treeLightsOn: fV,
        rush: yV,
        santaDistricts: IV
      } = VV;
      const {
        t: dV
      } = (0, XV.D)(), [MV, LV] = (0, iV.useState)(null);
      (0, NV.p)(MV, kF);
      const jV = yV ? IV : QG;
      return (0, SV.jsx)("div", {
        ref: LV,
        className: KV()("SecretSantaMapPanel", {
          WithLegendRoom: yV
        }),
        children: (0, SV.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, SV.jsx)(sG, {
            controller: GV,
            market: FV,
            hint: kV,
            pulse: lV,
            treeLightsOn: fV,
            santaDistricts: jV
          }), yV && (0, SV.jsxs)(KG.e, {
            level: 3,
            surface: "hud",
            className: KV()("SecretSantaMapLegend", {
              Empty: 0 === jV.length
            }),
            children: [(0, SV.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, SV.jsx)(xV.e, {
                name: MG
              })
            }), (0, SV.jsx)("span", {
              children: dV("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function kF(VV) {
      const GV = () => {
        const GV = VV.getBoundingClientRect();
        let FV = 0;
        for (const VV of fF()) VV.left < GV.right && VV.right > GV.left && (FV = Math.max(FV, VV.bottom));
        const kV = (0, NV.l)(GV.left, GV.right, FV);
        iF(VV, "--ss-map-top", FV + 6), iF(VV, "--ss-map-bottom", null === kV ? null : (0, NV.h)(VV) - kV + 6)
      };
      GV();
      const FV = lF(GV);
      return {
        layout: GV,
        clear: () => {
          FV(), VV.style.removeProperty("--ss-map-top"), VV.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function iF(VV, GV, FV) {
      const kV = null === FV ? "" : `${Math.ceil(FV)}px`;
      VV.style.getPropertyValue(GV) !== kV && VV.style.setProperty(GV, kV)
    }

    function lF(VV) {
      const GV = document.querySelector(`.${lG.w}`),
        FV = new ResizeObserver(VV);
      for (const lV of [document.querySelector(lG.s), GV]) lV && FV.observe(lV);
      const kV = new MutationObserver(VV),
        iV = null === GV || void 0 === GV ? void 0 : GV.querySelector(".TopRightElementsRight");
      return iV && kV.observe(iV, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        FV.disconnect(), kV.disconnect()
      }
    }

    function fF() {
      const VV = `.${lG.w}`,
        GV = document.querySelectorAll(`${lG.s}, ${VV} .TopRightIcon, ${VV} .CondensedSocialBarInner`);
      return Array.from(GV, (VV => VV.getBoundingClientRect())).filter((VV => VV.width > 0 && VV.height > 0))
    }
    const KF = (0, iV.memo)((function(VV) {
      let {
        controller: GV,
        status: FV,
        endsAt: kV,
        bells: lV,
        treeLitAt: fV,
        rush: KV,
        rushBannerAt: yV
      } = VV;
      const {
        t: IV
      } = (0, XV.D)(), [dV, MV] = (0, iV.useState)(null);
      return function(VV) {
        (0, iV.useLayoutEffect)((() => {
          if (!VV) return;
          const GV = document.documentElement;
          let FV = 0,
            kV = window.innerWidth;
          const iV = () => {
              VV.style.removeProperty("top");
              const kV = fF(),
                iV = Array.from(VV.children).filter((VV => VV instanceof HTMLElement && !VF.some((GV => VV.classList.contains(GV))))),
                lV = VV.getBoundingClientRect(),
                fV = VV => {
                  const GV = lV.left + VV.offsetLeft,
                    FV = lV.top + VV.offsetTop;
                  return {
                    left: GV,
                    right: GV + VV.offsetWidth,
                    top: FV,
                    bottom: FV + VV.offsetHeight
                  }
                },
                KV = iV.map(fV);
              let yV = 0;
              for (let VV = 0; VV < kV.length; VV++) {
                let VV = yV;
                for (const GV of KV)
                  for (const FV of kV) {
                    GV.left < FV.right + lG.n && GV.right > FV.left - lG.n && GV.top + yV < FV.bottom + 4 && GV.bottom + yV > FV.top && (VV = Math.max(VV, Math.ceil(FV.bottom + 4 - GV.top)))
                  }
                if (VV === yV) break;
                yV = VV
              }
              yV > 0 && (VV.style.top = `${VV.getBoundingClientRect().top+yV}px`);
              const IV = VV.querySelector(`:scope > .${ZG}`),
                dV = Math.max(0, ...[...KV, ...IV ? [fV(IV)] : []].map((VV => VV.bottom - lV.top)));
              (0, fG.v)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (FV = Math.max(FV, Math.ceil(VV.getBoundingClientRect().top + dV)), GV.style.setProperty("--ss-top-bar-bottom", `${FV}px`))
            },
            lV = () => {
              window.innerWidth !== kV && (kV = window.innerWidth, FV = 0), iV()
            };
          iV();
          const fV = new ResizeObserver(iV);
          fV.observe(VV);
          const KV = lF(iV),
            yV = new MutationObserver((VV => {
              VV.some((VV => {
                const GV = VV.target instanceof Element ? VV.target : VV.target.parentElement;
                return !(null !== GV && void 0 !== GV && GV.closest(".SecretSantaClock"))
              })) && iV()
            }));
          yV.observe(VV, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const IV = new MutationObserver((VV => {
              VV.some((VV => VV.target instanceof Element && VV.target.classList.contains("Chat"))) && iV()
            })),
            dV = document.querySelector(".TopLeftElements");
          return dV && IV.observe(dV, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", lV), () => {
            fV.disconnect(), KV(), yV.disconnect(), IV.disconnect(), window.removeEventListener("resize", lV), GV.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [VV])
      }(dV), (0, SV.jsxs)("div", {
        ref: MV,
        className: "SecretSantaTop",
        children: [(0, SV.jsxs)(KG.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, SV.jsx)(yF, {
            endsAt: kV,
            rush: KV
          }), FV && (0, SV.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, SV.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, SV.jsx)(xV.e, {
                name: "star"
              }), " ", FV.santaStatusPoints]
            }, FV.santaStatusPoints), (0, SV.jsx)("span", {
              className: "SecretSantaRank",
              children: IV("secretSantaHud:rank", {
                rank: FV.santaStatusRank,
                players: FV.santaStatusPlayers
              })
            })]
          })]
        }), FV && (0, SV.jsx)(IF, {
          status: FV,
          bells: lV,
          treeLitAt: fV
        }), (0, SV.jsx)(WG, {
          controller: GV
        }), (0, SV.jsx)(YG, {
          controller: GV
        }), (0, SV.jsx)(HG, {
          shownAt: yV
        }), (0, SV.jsx)(EG, {
          controller: GV
        })]
      })
    }));

    function yF(VV) {
      let {
        endsAt: GV,
        rush: FV
      } = VV;
      const kV = (0, yG.j)(GV);
      return 0 === GV ? (0, SV.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, SV.jsxs)("span", {
        className: KV()("SecretSantaClock", {
          Rush: FV,
          Urgent: kV <= 30
        }),
        children: [(0, SV.jsx)(xV.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, SV.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, yG.d)(kV)
        }, FV ? kV : void 0)]
      })
    }
    const IF = (0, iV.memo)((function(VV) {
      let {
        status: GV,
        bells: FV,
        treeLitAt: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)(), lV = Math.min(2, Math.max(0, GV.santaStatusHunters)), fV = GV.santaStatusScarf, KV = (0, SV.jsx)(pG, {
        scarf: fV,
        hat: GV.santaStatusHat
      });
      let yV = (0, SV.jsx)("span", {
        children: aG(iV("secretSantaHud:youWearLook", {
          look: OG
        }), KV)
      });
      if (GV.santaStatusKnown) {
        const VV = GV.santaStatusHatKnown ? aG(iV("secretSantaHud:spottedLook", {
          look: OG
        }), KV) : aG(iV("secretSantaHud:spottedScarf", {
          scarf: OG
        }), (0, SV.jsx)(qG, {
          scarf: fV
        }));
        yV = (0, SV.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, SV.jsx)(xV.e, {
            name: "eye"
          }), " ", VV]
        })
      }
      let IV = null;
      return 0 !== kV ? IV = (0, SV.jsx)(nG, {
        litAt: kV,
        hunters: lV
      }) : 0 !== FV ? IV = (0, SV.jsx)(hG, {
        bells: FV
      }) : lV > 0 && (IV = (0, SV.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, SV.jsx)(xV.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", iV(1 === lV ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, SV.jsxs)(KG.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [IV, yV]
      }, lV)
    }));
    var dF = FV(3972);
    const XF = [226, 36, 52],
      MF = [246, 250, 255],
      LF = [168, 214, 255],
      jF = [24, 24, 28],
      RF = [44, 44, 50],
      eF = [112, 112, 122],
      gF = [255, 112, 36];

    function YF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [VV[0], VV[1], VV[2], FV],
        maxColor: [GV[0], GV[1], GV[2], FV]
      }, {
        timeFraction: 1,
        minColor: [VV[0], VV[1], VV[2], 0],
        maxColor: [GV[0], GV[1], GV[2], 0]
      }]
    }

    function wF(VV, GV, FV) {
      let [kV, iV, lV] = VV;
      return {
        pos1: [kV - GV, iV, lV - GV],
        pos2: [kV + GV, iV + FV, lV + GV]
      }
    }

    function oF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FV = .45 * GV;
      return [{
        texture: "square_particle",
        ...wF(VV, FV, 1.4 * GV),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * GV,
        maxSize: .34 * GV,
        manualEmitCount: Math.round(26 * GV),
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
        colorGradients: YF(RF, eF, .95),
        hideDist: 48,
        blendMode: dF.b.Standard
      }, {
        texture: "square_particle",
        ...wF(VV, .6 * FV, 1.2 * GV),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * GV),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [jF[0], jF[1], jF[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [jF[0], jF[1], jF[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: dF.b.Standard
      }, {
        texture: "glint",
        ...wF(VV, .7 * FV, 1.2 * GV),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * GV),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: YF(gF, XF),
        hideDist: 48,
        blendMode: dF.b.Add
      }]
    }

    function OF(VV, GV) {
      return {
        texture: "glint",
        ...wF(VV, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: GV,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: YF(MF, LF),
        hideDist: 16,
        blendMode: dF.b.Add
      }
    }
    var tF = FV(116);
    const qF = "harp_pling",
      AF = "cloth1",
      TF = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      cF = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      pF = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      aF = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      BF = "keysJingle",
      mF = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      DF = [.6, 1.35],
      CF = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function UF(VV, GV) {
      return 1 === GV ? VV : {
        ...VV,
        manualEmitCount: Math.max(1, Math.round(VV.manualEmitCount * GV))
      }
    }
    class JF {
      constructor(VV, GV) {
        this.api = VV, this.localPlayerId = GV, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, tF.isMobile)() ? .6 : 1, VV.preloadSounds([qF, BF, AF])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(VV) {
        const GV = this.hint;
        this.hint = VV, "none" !== VV.santaHintState && (GV && GV.santaHintContract === VV.santaHintContract ? null === GV.santaHintScarf && null !== VV.santaHintScarf ? this.play(cF) : null === GV.santaHintHat && null !== VV.santaHintHat && this.play(pF) : this.play(TF))
      }
      receiveStatus(VV) {
        (VV.santaStatusKnown && !this.spotted || VV.santaStatusHatKnown && !this.hatSpotted) && this.play(aF), this.spotted = VV.santaStatusKnown, this.hatSpotted = VV.santaStatusHatKnown;
        const GV = !0 === VV.santaStatusRush;
        if (GV !== this.rush) {
          if (this.rush = GV, GV) {
            const [VV, GV] = DF;
            this.api.playSound(this.localPlayerId, BF, VV, GV), this.play(CF)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, AF, .5, 1.2)
      }
      setBells(VV) {
        this.bells = VV;
        const GV = mF[VV],
          [FV, kV] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((VV, iV) => {
          var lV;
          const [fV, KV] = null !== (lV = GV[iV]) && void 0 !== lV ? lV : [0, 1], yV = Math.min(1, fV * FV), IV = KV * kV;
          var dV;
          (0 === yV && VV.target > 0 && VV.sound && this.stopLater(VV), VV.target = yV, yV > 0 && IV !== VV.rate) && (VV.rate = IV, null === (dV = VV.sound) || void 0 === dV || dV.rate(IV))
        }))
      }
      receiveFx(VV) {
        let {
          santaFxKind: GV,
          santaFxAt: FV
        } = VV;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === GV) FV && this.burst(oF(FV));
          else if ("toTunnel" === GV) this.later(300, (() => {
          const [VV, GV, FV] = this.ahead();
          this.burst([OF([VV, GV - 1, FV], 36)])
        }));
        else {
          const [VV, GV, FV] = this.ahead();
          this.burst(oF([VV, GV - .6, FV], .8))
        }
      }
      frame(VV) {
        const {
          cameraPosition: GV,
          cameraDirection: FV
        } = VV;
        this.camera[0] = GV[0], this.camera[1] = GV[1], this.camera[2] = GV[2], this.look[0] = FV[0], this.look[1] = FV[1], this.look[2] = FV[2];
        const kV = performance.now(),
          iV = Math.min(.1, (kV - (this.lastFrameAt || kV)) / 1e3);
        this.lastFrameAt = kV;
        for (const fV of this.layers) {
          if (0 === fV.volume && 0 === fV.target && !fV.sound) continue;
          fV.target > 0 && !fV.sound && (fV.sound = this.api.playSound(this.localPlayerId, BF, 0, fV.rate, void 0, !0));
          const VV = (fV.target > fV.volume ? 3 : 1.2) * iV;
          var lV;
          if (fV.volume = fV.target > fV.volume ? Math.min(fV.target, fV.volume + VV) : Math.max(fV.target, fV.volume - VV), fV.volume <= 0 && 0 === fV.target) this.silence(fV);
          else null === (lV = fV.sound) || void 0 === lV || lV.setRelativeVolume(fV.volume)
        }
      }
      dispose() {
        for (const VV of this.timers) window.clearTimeout(VV);
        this.timers.clear();
        for (const VV of this.layers) VV.target = 0, this.silence(VV)
      }
      silence(VV) {
        var GV;
        null === (GV = VV.sound) || void 0 === GV || GV.stop(), VV.sound = null, VV.volume = 0
      }
      stopLater(VV) {
        const GV = VV.sound,
          FV = window.setTimeout((() => {
            this.timers.delete(FV), VV.sound === GV && 0 === VV.target && this.silence(VV)
          }), VV.volume / 1.2 * 1e3 + 150);
        this.timers.add(FV)
      }
      ahead() {
        const [VV, GV, FV] = this.camera, [kV, iV, lV] = this.look;
        return [VV + 1.8 * kV, GV + 1.8 * iV - .35, FV + 1.8 * lV]
      }
      later(VV, GV) {
        const FV = window.setTimeout((() => {
          this.timers.delete(FV), GV()
        }), VV);
        this.timers.add(FV)
      }
      play(VV) {
        for (const [GV, FV, kV] of VV) 0 === GV ? this.api.playSound(this.localPlayerId, qF, FV, kV) : this.later(GV, (() => {
          this.api.playSound(this.localPlayerId, qF, FV, kV)
        }))
      }
      burst(VV) {
        for (const GV of VV) this.api.playParticleEffect(UF(GV, this.particleShare))
      }
    }
    class EF {
      constructor(VV) {
        this.api = VV, this.wait = null
      }
      WX(VV) {
        const GV = performance.now();
        this.wait = {
          min: VV.santaFlyoverMin,
          max: VV.santaFlyoverMax,
          start: VV.santaFlyoverStart,
          until: GV + VV.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: GV
        }
      }
      frame(VV) {
        const GV = this.wait;
        if (!GV) return;
        const FV = performance.now(),
          kV = FV - GV.lastFrameAt;
        GV.lastFrameAt = FV, FV > GV.until ? this.wait = null : null !== GV.loadedAt ? (GV.settledFrames = kV <= 60 ? GV.settledFrames + 1 : 0, GV.settledFrames >= 6 && FV - GV.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : VV && this.isLoaded(GV, VV) && (GV.loadedAt = FV)
      }
      isLoaded(VV, GV) {
        let {
          min: FV,
          max: kV,
          start: iV
        } = VV;
        if (GV[0] < FV[0] || GV[0] > kV[0] || GV[2] < FV[2] || GV[2] > kV[2]) return !1;
        const lV = QV.h.UX,
          fV = VV => VV.map((VV => Math.floor(VV / lV))),
          KV = [fV(GV), fV(iV)],
          [yV, IV] = [fV(FV), fV(kV)];
        for (let dV = yV[0]; dV <= IV[0]; dV++)
          for (let VV = yV[1]; VV <= IV[1]; VV++)
            for (let GV = yV[2]; GV <= IV[2]; GV++) {
              if (KV.some((FV => {
                  let [kV, iV, lV] = FV;
                  return (dV - kV) ** 2 + (VV - iV) ** 2 + (GV - lV) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(dV * lV, VV * lV, GV * lV)) return !1
            }
        return !0
      }
    }
    var uF = FV(1695);
    class rF {
      constructor(VV) {
        this.api = VV, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var VV, GV, FV;
        const kV = (0, uF.jb)().gameRender(),
          iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.backing) && void 0 !== VV ? VV : null === kV || void 0 === kV ? void 0 : kV.canvas,
          lV = null !== (GV = null === iV || void 0 === iV ? void 0 : iV.width) && void 0 !== GV ? GV : 0,
          fV = null !== (FV = null === iV || void 0 === iV ? void 0 : iV.height) && void 0 !== FV ? FV : 0;
        if (lV <= 0 || fV <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const KV = window.innerWidth / window.innerHeight,
          yV = function(VV, GV) {
            const FV = Math.max(VV, GV);
            return FV < 1400 ? Math.pow(1400 / FV, .45) : 1
          }(lV, fV),
          IV = this.sent;
        if (IV && Math.abs(KV / IV.aspect - 1) < .02 && Math.abs(yV / IV.tagScale - 1) < .02) return;
        this.sent = {
          aspect: KV,
          tagScale: yV
        };
        const dV = {
          santaViewAspect: KV,
          santaTagScale: yV
        };
        this.api.sendMessageToServer("secretSantaView", dV)
      }
    }
    var ZF = FV(65721),
      WF = FV(65727),
      vF = FV(42226);
    const SF = [{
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
      PF = (0, iV.memo)((function() {
        const {
          t: VV
        } = (0, XV.D)();
        return (0, SV.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [SF.map((GV => {
            let {
              icon: FV,
              title: kV,
              line: iV,
              points: lV
            } = GV;
            return (0, SV.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, SV.jsx)(KG.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, SV.jsx)(xV.e, {
                  name: FV
                })
              }), (0, SV.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, SV.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: VV(kV)
                }), (0, SV.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: VV(iV, {
                    points: lV
                  })
                })]
              })]
            }, kV)
          })), (0, SV.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, SV.jsx)(xV.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, SV.jsx)("span", {
              children: VV("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      HF = "secretSantaIntroShown";
    class nF {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = VV => {
          this.element = VV, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(VV) {
        this.armedUntil = performance.now() + VV + 3e3
      }
      close() {
        const VV = performance.now();
        this.closable(VV) && this.fadeOut(VV, 1)
      }
      frame(VV) {
        const GV = performance.now(),
          FV = this.snowAlpha(GV);
        if ("off" === this.stage) {
          if (!(FV >= 1 && (!VV || GV < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", GV)
        }
        const kV = Math.min(1, (GV - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (FV >= 1) return void this.draw(kV);
          if (!(GV < this.armedUntil)) return FV > 0 ? void this.draw(kV * FV) : (this.setStage("off", GV), void this.draw(0));
          this.armedUntil = 0, this.startIntro(GV, kV)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(GV)), this.snowCleared ||= FV <= 0, !(GV >= this.introUntil || this.snowCleared && FV > 0)) return void this.draw(kV);
          this.fadeOut(GV, this.drawn)
        }
        const iV = this.outFrom * (1 - (GV - this.stageAt) / 200);
        iV <= 0 && this.setStage("off", GV), this.draw(Math.max(0, iV))
      }
      closable(VV) {
        return "intro" === this.stage && VV - this.stageAt >= 1e3
      }
      setStage(VV, GV) {
        this.stage = VV, this.stageAt = GV, this.drawClosable(!1)
      }
      startIntro(VV, GV) {
        const FV = this.introCount();
        dV.j.setItem(HF, FV + 1), this.introUntil = VV + (FV < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", VV), this.stageAt = VV - 300 * GV
      }
      fadeOut(VV, GV) {
        this.outFrom = Math.max(0, GV), this.setStage("out", VV)
      }
      introCount() {
        var VV;
        return null !== (VV = dV.j.getItem(HF)) && void 0 !== VV ? VV : 0
      }
      snowAlpha(VV) {
        var GV, FV, kV, iV;
        (null === (GV = this.fade) || void 0 === GV || !GV.isConnected) && VV - this.fadeLookedAt >= 250 && (this.fadeLookedAt = VV, this.fade = document.querySelector(`[${vF.e}]`));
        const lV = null === (FV = this.fade) || void 0 === FV ? void 0 : FV.style;
        if (!lV || "none" === lV.display) return 0;
        const fV = null !== (kV = null === (iV = lV.backgroundColor.match(/\d+/g)) || void 0 === iV ? void 0 : iV.slice(0, 3).map(Number)) && void 0 !== kV ? kV : [];
        return 3 === fV.length && fV.every((VV => VV >= 200)) && Number(lV.opacity) || 0
      }
      draw(VV) {
        const GV = Math.round(100 * VV) / 100;
        this.element && GV !== this.drawn && (this.drawn = GV, this.element.style.opacity = String(GV), this.element.style.display = GV > 0 ? "flex" : "none")
      }
      drawClosable(VV) {
        this.element && VV !== this.drawnClosable && (this.drawnClosable = VV, this.element.classList.toggle("Closable", VV))
      }
    }
    const xF = (0, iV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const {
          t: FV
        } = (0, XV.D)(), {
          isTouchScreen: kV
        } = (0, yV.l)(["isTouchScreen"]), lV = (0, IV.x)();
        return (0, iV.useEffect)((() => {
          const VV = () => {
            GV.close()
          };
          return window.addEventListener("pointerdown", VV, !0), () => {
            window.removeEventListener("pointerdown", VV, !0)
          }
        }), [GV]), (0, SV.jsx)("div", {
          ref: GV.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, SV.jsxs)(KG.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, SV.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, SV.jsx)(xV.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), FV("secretSantaHud:titleName")]
            }), (0, SV.jsx)(PF, {}), !lV && (0, SV.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, SV.jsx)(xV.e, {
                name: kV ? "hand-back-point-up" : "computer-mouse"
              }), FV(kV ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      sF = "SecretSantaMode";

    function NF(VV) {
      document.body.classList.toggle("SecretSantaPodium", VV)
    }
    const zF = function(VV, GV, FV, kV) {
      let {
        localPlayerId: fV
      } = kV;
      const KV = new WV((() => {
          var VV;
          null === (VV = MV) || void 0 === VV || VV.wrapStarted()
        })),
        yV = new nF,
        IV = [0, 0, 0];
      let dV = null,
        XV = null,
        MV = null,
        LV = null,
        jV = null,
        RV = null,
        eV = null,
        gV = null;
      const YV = VV => {
          dV && null !== VV && VV !== fV && !gV && (gV = {
            target: VV,
            at: performance.now(),
            first: null
          })
        },
        wV = (VV, GV) => {
          gV = null, KV.pressGift(VV.at, GV)
        },
        oV = (VV, GV, FV) => {
          const kV = [0, 0, 0];
          FV && VV.readDrawnPosition(GV.target, kV) ? GV.first ? wV(GV, function(VV, GV, FV, kV) {
            const iV = FV[0] - VV[0],
              lV = FV[1] - VV[1],
              fV = FV[2] - VV[2],
              KV = Math.hypot(iV, lV, fV);
            return 0 === KV || kV <= 0 ? {
              distance: KV,
              awaySpeed: 0
            } : {
              distance: KV,
              awaySpeed: (iV * (FV[0] - GV[0]) + lV * (FV[1] - GV[1]) + fV * (FV[2] - GV[2])) / KV / kV
            }
          }(FV, GV.first.pos, kV, (performance.now() - GV.first.at) / 1e3)) : GV.first = {
            pos: kV,
            at: performance.now()
          } : wV(GV, null)
        };
      return {
        onCreate: VV => {
          dV = VV, document.body.classList.add(sF), MV = new JF(VV, fV), LV = new ZF.c(VV, WF.f), jV = new EF(VV), RV = new rF(VV);
          const GV = new kG(VV, (GV => {
            const FV = {
              santaGiveTarget: GV
            };
            VV.sendMessageToServer("secretSantaGive", FV), YV(GV)
          }));
          eV = GV, XV = (0, lV.Q)((0, iV.createElement)(iV.Fragment, null, (0, iV.createElement)(GF, {
            controller: KV
          }), (0, iV.createElement)(bV, {
            controller: KV,
            aim: GV
          }), (0, iV.createElement)(HV, {
            controller: KV
          }), (0, iV.createElement)(xF, {
            controller: yV
          })))
        },
        onClose: () => {
          var VV, GV, FV, kV, iV;
          document.body.classList.remove(sF), NF(!1), null === (VV = XV) || void 0 === VV || VV(), XV = null, KV.dispose(), null === (GV = MV) || void 0 === GV || GV.dispose(), MV = null, null === (FV = LV) || void 0 === FV || FV.dispose(), LV = null, jV = null, null === (kV = RV) || void 0 === kV || kV.dispose(), RV = null, null === (iV = eV) || void 0 === iV || iV.dispose(), eV = null, dV = null
        },
        onPlayerAltAction: (VV, GV, FV, kV, iV, lV) => {
          YV(lV)
        },
        onPlayerAttackEntity: (VV, GV) => {
          YV(GV)
        },
        onAfterRender: (VV, GV) => {
          var FV, kV, iV, lV, XV;
          const RV = null !== (FV = dV) && void 0 !== FV && FV.readDrawnPosition(fV, IV) ? IV : null;
          gV && dV && oV(dV, gV, RV), null === (kV = eV) || void 0 === kV || kV.frame(GV, RV, KV.getView().naughtyEndsAt > performance.now()), KV.frame(GV.cameraHeading, RV), null === (iV = MV) || void 0 === iV || iV.frame(GV), null === (lV = LV) || void 0 === lV || lV.onAfterRender(GV.cameraPosition), null === (XV = jV) || void 0 === XV || XV.frame(RV), yV.frame(KV.getView().shown)
        },
        onReceivedMessageFromServer: (VV, GV) => {
          var FV;
          if ("secretSantaHint" === VV) KV.receiveHint(GV), null === (FV = MV) || void 0 === FV || FV.receiveHint(GV);
          else if ("secretSantaStatus" === VV) {
            var kV;
            KV.receiveStatus(GV), null === (kV = MV) || void 0 === kV || kV.receiveStatus(GV)
          } else if ("secretSantaWrap" === VV) {
            gV && wV(gV, null);
            const {
              santaWrapMs: VV,
              santaWrapDone: FV
            } = GV;
            KV.receiveWrap(VV, FV)
          } else if ("secretSantaMarket" === VV) {
            var iV;
            null === (iV = MV) || void 0 === iV || iV.reset(), KV.receiveMarket(GV)
          } else if ("secretSantaBells" === VV) {
            var lV;
            const {
              santaBellsLevel: VV
            } = GV;
            KV.receiveBells(VV), null === (lV = MV) || void 0 === lV || lV.setBells(VV)
          } else if ("secretSantaFx" === VV) {
            var fV;
            const VV = GV;
            "toTunnel" === VV.santaFxKind && KV.snowBlink(), null === (fV = MV) || void 0 === fV || fV.receiveFx(VV)
          } else if ("secretSantaTip" === VV) KV.tips.WX(GV.santaTipMoment);
          else if ("secretSantaFlyover" === VV) {
            var IV, XV;
            if (null === (IV = jV) || void 0 === IV || IV.WX(GV), yV.receiveFlyover(GV.santaFlyoverWaitMs), yV.isFirstMatches()) null === (XV = dV) || void 0 === XV || XV.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === VV) {
            const {
              santaPodiumShown: VV
            } = GV;
            var LV;
            if (NF(VV), !VV) null === (LV = RV) || void 0 === LV || LV.resend()
          }
        }
      }
    }
  },
  65848: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => iV
    });
    var kV = FV(169);
    const iV = (0, kV.sb)([0, 0, -1]),
      lV = [{
        name: "S",
        bearing: (0, kV.sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kV.sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: iV
      }, {
        name: "W",
        bearing: (0, kV.sb)([1, 0, 0])
      }]
  },
  65851: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      f: () => lV
    });
    var kV = FV(65848);

    function iV(VV, GV, FV) {
      return [100 * (FV.mapMaxX - VV) / (FV.mapMaxX - FV.mapMinX), 100 * (GV - FV.mapMinZ) / (FV.mapMaxZ - FV.mapMinZ)]
    }

    function lV(VV, GV, FV, lV) {
      const [fV, KV] = iV(VV, GV, lV), yV = kV.f - FV;
      return {
        rotation: yV,
        transform: `rotate(${yV}rad) translate(-${fV}%, -${KV}%)`
      }
    }
  },
  65188: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => KV,
      j: () => iV
    });
    const kV = 1 / .6;

    function iV(VV, GV, FV) {
      return {
        at: VV,
        colours: [GV, FV],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const lV = {
      kind: "smokePuff"
    };

    function fV(VV) {
      const [
        [GV, FV, kV],
        [iV, lV, fV]
      ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
        minColor: [GV, FV, kV, KV],
        maxColor: [iV, lV, fV, yV]
      }, dV = [{
        timeFraction: 0,
        ...IV
      }];
      return VV.hold && dV.push({
        timeFraction: VV.hold,
        ...IV
      }), dV.push({
        timeFraction: 1,
        minColor: [GV, FV, kV, 0],
        maxColor: [iV, lV, fV, 0]
      }), dV
    }
    class KV {
      constructor(VV, GV, FV) {
        this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(VV, GV, FV) {
        var kV;
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FV === this.lastFrame) return !1;
        if (this.lastFrame = FV, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
        return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
      }
      make(VV, GV, FV) {
        if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
        const iV = VV.createParticles(function(VV, GV) {
          var FV, iV;
          return {
            texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
            capacity: GV,
            minLifeTime: VV.life[0] / kV,
            maxLifeTime: VV.life[1] / kV,
            minEmitPower: VV.power[0] * kV,
            maxEmitPower: VV.power[1] * kV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * kV * kV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
              let {
                at: GV,
                colours: [
                  [FV, kV, iV],
                  [lV, fV, KV]
                ],
                alpha: yV
              } = VV;
              return {
                timeFraction: GV,
                minColor: [FV, kV, iV, yV],
                maxColor: [lV, fV, KV, yV]
              }
            }))) : fV(VV),
            blendMode: VV.blendMode,
            shrinkFrom: VV.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: GV,
          half: this.half
        });
        return iV.isLive() ? (this.retryFrames = 0, this.particles = iV, iV) : (iV.dispose(), this.failedFrame = FV, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65721: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(116);
    class iV {
      constructor(VV, GV) {
        this.api = VV, this.style = GV, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kV.isMobile)() ? GV.touch : GV.desktop;
        const {
          half: FV,
          low: iV,
          high: lV
        } = GV.box;
        this.boxHalfExtents = [FV, (lV - iV) / 2, FV]
      }
      onAfterRender(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
        this.lastMs = FV;
        const {
          half: iV,
          low: lV,
          high: fV
        } = this.style.box, KV = Math.hypot(VV[0] - this.last[0], VV[1] - this.last[1], VV[2] - this.last[2]) > iV;
        if (this.last[0] = VV[0], this.last[1] = VV[1], this.last[2] = VV[2], KV && this.dispose(), (KV || FV >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = FV + 250, this.roofed = this.hasRoof(VV)), !this.api.particlesEnabled()) return void this.dispose();
        const yV = this.tier.perS * GV;
        if (this.roofed || yV <= 0) return void(this.budget = 0);
        const IV = this.at;
        let dV;
        IV[0] = VV[0], IV[1] = VV[1] + (lV + fV) / 2, IV[2] = VV[2], this.system ? (this.budget = Math.min(this.budget + yV * kV, yV / 4), dV = Math.floor(this.budget), this.budget -= dV) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: IV,
          half: this.boxHalfExtents
        }), dV = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), dV > 0 && (this.system.moveTo(IV, this.boxHalfExtents), this.system.emit(dV))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var VV;
        null === (VV = this.system) || void 0 === VV || VV.dispose(), this.system = null
      }
      hasRoof(VV) {
        let [GV, FV, kV] = VV;
        const iV = Math.floor(GV),
          lV = Math.floor(kV);
        let fV = 0;
        for (let KV = Math.floor(FV) + 1; KV <= Math.floor(FV) + this.style.box.high; KV++)
          if (fV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(iV, KV, lV)) ? fV + 1 : 0, fV >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65727: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      f: () => yV
    });
    var kV = FV(3972),
      iV = FV(65188);

    function lV(VV, GV, FV, kV) {
      let [iV, lV, fV] = VV;
      return [{
        timeFraction: 0,
        minColor: [iV, lV, fV, 0]
      }, {
        timeFraction: FV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: kV,
        minColor: [iV, lV, fV, GV]
      }, {
        timeFraction: 1,
        minColor: [iV, lV, fV, 0]
      }]
    }
    const fV = [8, 12],
      KV = .3,
      yV = {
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
          minLifeTime: fV[0] / iV.d,
          maxLifeTime: fV[1] / iV.d,
          minEmitPower: 1.1 * iV.d * .8,
          maxEmitPower: 1.1 * iV.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KV, -1, KV],
          colorGradients: lV([245, 250, 255], .9, .12, .85),
          blendMode: kV.b.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      IV = [.9, 1.2],
      dV = [.04, .1],
      XV = {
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
          minLifeTime: IV[0] / iV.d,
          maxLifeTime: IV[1] / iV.d,
          minEmitPower: 14 * iV.d * .9,
          maxEmitPower: 14 * iV.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [dV[0], -1, dV[0]],
          dir2: [dV[1], -1, dV[1]],
          colorGradients: lV([190, 210, 235], .6, .08, .9),
          blendMode: kV.b.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);