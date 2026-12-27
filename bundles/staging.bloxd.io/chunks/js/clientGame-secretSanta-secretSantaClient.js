export const id = 30;
export const ids = [30];
export const modules = {
  42900: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      e: () => hZ,
      g: () => KZ,
      i: () => nZ,
      l: () => CZ,
      o: () => oZ,
      q: () => zZ
    });
    var aZ = QZ(39794),
      sZ = QZ(4607),
      GZ = QZ(4610),
      pZ = QZ(13327),
      yZ = QZ(1900),
      rZ = QZ(7099),
      NZ = QZ(74),
      gZ = QZ(92),
      IZ = QZ(1395);

    function CZ() {
      var ZZ;
      return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
        children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
      })
    }

    function KZ(ZZ) {
      var fZ;
      let {
        show: QZ
      } = ZZ;
      (0, yZ.k)(sZ.d, (0, sZ.u)());
      const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
      return (0, NZ.useEffect)((() => {
        var ZZ;
        QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
      }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
        showing: QZ,
        globallyUniqueKey: "clientGameMenu",
        children: null === rZ || void 0 === rZ ? void 0 : rZ.content
      })
    }
    const vZ = new Map;

    function uZ(ZZ) {
      let fZ = vZ.get(ZZ);
      return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
    }

    function qZ(ZZ) {
      let {
        placement: fZ = "bottom"
      } = ZZ;
      const QZ = (0, NZ.useRef)(null);
      return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
        ref: QZ,
        id: `clientGameHud-${fZ}`,
        style: {
          display: "contents"
        }
      })
    }

    function zZ(ZZ) {
      return (0, rZ.d)(uZ(ZZ))
    }

    function hZ(ZZ) {
      let {
        children: fZ,
        placement: QZ = "bottom"
      } = ZZ;
      const aZ = zZ(QZ);
      return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
    }
    const oZ = new rZ.c;

    function nZ() {
      const ZZ = (0, rZ.d)(oZ);
      return (0, IZ.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ZZ ? void 0 : {
          "--top-hud-floor": `${ZZ}px`
        },
        children: (0, IZ.jsx)(qZ, {
          placement: "topCentre"
        })
      })
    }
  },
  42797: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => eZ,
      e: () => WZ,
      h: () => SZ,
      i: () => bZ,
      k: () => AZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(5412),
      yZ = QZ(481),
      rZ = QZ(4573),
      NZ = QZ(6879),
      gZ = QZ(23),
      IZ = QZ(2671),
      CZ = QZ(34),
      KZ = QZ(2696),
      vZ = QZ(20),
      uZ = QZ(2602),
      qZ = QZ(1845),
      zZ = QZ(13483),
      hZ = QZ(2626),
      oZ = QZ(1509),
      nZ = QZ(42804),
      JZ = QZ(1395);
    const cZ = 7e3;

    function bZ() {
      const {
        loadingOverlayVisible: ZZ,
        menuStack: fZ
      } = (0, vZ.p)(["loadingOverlayVisible", "menuStack"]), QZ = (0, NZ.e)();
      return ZZ || fZ.length > 0 || QZ
    }

    function AZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ;
      const GZ = (0, aZ.useRef)({
        card: ZZ,
        ms: 0
      });
      (0, aZ.useEffect)((() => {
        if (fZ || null === ZZ) return;
        GZ.current.card !== ZZ && (GZ.current = {
          card: ZZ,
          ms: 0
        });
        const QZ = GZ.current,
          aZ = performance.now(),
          pZ = setTimeout((() => {
            sZ.current()
          }), cZ - QZ.ms);
        return () => {
          clearTimeout(pZ), QZ.ms += performance.now() - aZ
        }
      }), [fZ, ZZ])
    }
    const WZ = (0, aZ.memo)((function() {
      const {
        isTouchScreen: ZZ
      } = (0, vZ.p)(["isTouchScreen"]), fZ = (0, qZ.w)();
      (0, pZ.b)();
      const QZ = (0, rZ.i)("showBasicMovementControls"),
        [sZ, NZ] = (0, aZ.useState)("movement"),
        IZ = "movement" === sZ,
        KZ = fZ && !1 !== QZ;
      (0, aZ.useEffect)((() => {
        "padActions" !== sZ || KZ || NZ("done")
      }), [sZ, KZ]);
      const uZ = bZ();
      AZ("done" === sZ ? null : sZ, uZ, (() => {
        NZ("movement" === sZ && (0, qZ.k)() ? "padActions" : "done")
      }));
      const zZ = CZ.j.getItem(yZ.fc) > 2,
        hZ = (!ZZ || fZ) && IZ && !1 !== QZ,
        oZ = "padActions" === sZ && KZ,
        cZ = (0, aZ.useRef)(null);
      (0, nZ.d)(!zZ && !uZ && hZ, cZ), (0, nZ.d)(!zZ && !uZ && oZ);
      const WZ = !zZ && hZ;
      return (0, aZ.useEffect)((() => {
        WZ && !uZ && gZ.l.jI("controlsTutorialShown", "movement")
      }), [WZ, uZ]), zZ ? (0, JZ.jsx)(MZ, {
        showingMovementControls: !1
      }) : (0, JZ.jsxs)(JZ.Fragment, {
        children: [hZ ? (0, JZ.jsxs)("div", {
          ref: cZ,
          className: GZ()("ControlsTutorialDiv", {
            Covered: uZ
          }),
          children: [(0, JZ.jsx)(SZ, {}), (0, JZ.jsx)(eZ, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, JZ.jsx)(eZ, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, oZ && (0, JZ.jsx)(LZ, {
          covered: uZ
        }), (0, JZ.jsx)(MZ, {
          showingMovementControls: "done" !== sZ
        })]
      })
    }));

    function SZ() {
      const ZZ = (0, qZ.w)();
      return (0, JZ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, JZ.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ZZ && (0, JZ.jsx)(uZ.b, {
          noaAction: "forward"
        }), !ZZ && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, JZ.jsx)(uZ.b, {
              noaAction: "forward"
            })
          }), (0, JZ.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, JZ.jsx)(uZ.b, {
              noaAction: "left"
            }), (0, JZ.jsx)(uZ.b, {
              noaAction: "backward"
            }), (0, JZ.jsx)(uZ.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function LZ(ZZ) {
      let {
        covered: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, oZ.J)(), aZ = (0, rZ.i)("useInventory");
      return (0, JZ.jsxs)("div", {
        className: GZ()("ControlsTutorialDiv", {
          Covered: fZ
        }),
        children: [(0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== aZ && (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, JZ.jsx)(eZ, {
          header: QZ("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function eZ(ZZ) {
      let {
        header: fZ,
        noaAction: QZ
      } = ZZ;
      return (0, JZ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, JZ.jsx)("div", {
          className: "KeyHeader",
          children: fZ
        }), (0, JZ.jsx)(uZ.b, {
          noaAction: QZ
        })]
      })
    }

    function MZ(ZZ) {
      let {
        showingMovementControls: fZ
      } = ZZ;
      const {
        isTouchScreen: QZ
      } = (0, vZ.p)(["isTouchScreen"]), sZ = (0, qZ.w)(), GZ = (0, hZ.b)("OpenShop"), [pZ, yZ] = (0, aZ.useState)(!1), NZ = `SeenShopControls|${(0,KZ.f)("connectedGame",(ZZ=>ZZ.gameNameWithVariation))}`, uZ = () => (!(0, qZ.k)() || null !== (0, zZ.e)("OpenShop")) && !CZ.j.getItem(NZ) && IZ.c.get("shopInfo") && !fZ, oZ = () => (yZ(!0), CZ.j.setItem(NZ, !0), (0, qZ.k)() || gZ.l.jI("showShopTouchTutorial"), setTimeout((() => {
        yZ(!1)
      }), 7e3));
      (0, aZ.useEffect)((() => {
        let ZZ;
        const fZ = gZ.l.subscribe("showShopTutorial", (() => {
          uZ() && (ZZ = oZ())
        }));
        return () => {
          clearTimeout(ZZ), gZ.l.unsubscribe(fZ)
        }
      }), [fZ]);
      const nZ = (0, aZ.useRef)();
      return (0, rZ.g)("currencyAmounts", (ZZ => {
        if (uZ()) {
          let QZ = !1;
          const aZ = IZ.c.get("shopInfo");
          for (const sZ in aZ) {
            for (const GZ in aZ[sZ].items) {
              var fZ;
              const pZ = aZ[sZ].items[GZ];
              if (void 0 !== pZ.currency && ZZ[pZ.currency] && pZ.cost <= ZZ[pZ.currency].amount && (null === (fZ = pZ.hidden) || void 0 === fZ || !fZ)) {
                QZ = !0;
                break
              }
            }
            if (QZ) break
          }
          QZ && (nZ.current = oZ())
        }
      })), (0, aZ.useEffect)((() => () => {
        clearTimeout(nZ.current)
      }), [fZ]), !pZ || sZ && !GZ ? null : (0, JZ.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: QZ && !sZ ? null : (0, JZ.jsx)(eZ, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42885: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      e: () => vZ,
      f: () => oZ,
      h: () => zZ,
      j: () => hZ,
      m: () => qZ,
      o: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(42878),
      yZ = QZ(23),
      rZ = QZ(4548),
      NZ = QZ(1588),
      gZ = QZ(6829),
      IZ = QZ(42893),
      CZ = QZ(1395);

    function KZ(ZZ, fZ) {
      const QZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => (pZ.n.set(ZZ, QZ.current, fZ), () => {
        pZ.n.set(ZZ, null)
      })), [ZZ, fZ]), QZ
    }
    const vZ = {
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
      uZ = (0, aZ.forwardRef)((function(ZZ, fZ) {
        let {
          slot: QZ,
          canvasZone: sZ = !1,
          lit: pZ = !1,
          label: rZ,
          className: NZ,
          children: IZ,
          ...KZ
        } = ZZ;
        return (0, aZ.useEffect)((() => (yZ.l.jI(gZ.c), gZ.l)), []), (0, CZ.jsx)("div", {
          ref: fZ,
          className: GZ()("TouchKeyHit", `TouchSlot${QZ}`, NZ, {
            CanvasZone: sZ
          }),
          ...KZ,
          children: (0, CZ.jsxs)("div", {
            className: GZ()("TouchKey", {
              Lit: pZ,
              Labelled: void 0 !== rZ
            }),
            children: [IZ, void 0 !== rZ && (0, CZ.jsx)("span", {
              className: "TouchKeyLabel",
              children: rZ
            })]
          })
        })
      }));

    function qZ(ZZ, fZ) {
      (0, aZ.useEffect)((() => () => {
        fZ.current && (fZ.current = !1, (0, rZ.t)(ZZ, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zZ(ZZ) {
      const fZ = fZ => QZ => {
        (0, NZ.h)(QZ.currentTarget, fZ), ZZ(fZ, QZ.nativeEvent)
      };
      return {
        onPointerDown: fZ(!0),
        onPointerUp: fZ(!1),
        onPointerCancel: fZ(!1)
      }
    }

    function hZ(ZZ, fZ) {
      const QZ = (0, aZ.useRef)(!1);
      qZ(ZZ, QZ);
      const sZ = (0, aZ.useRef)(null),
        GZ = (fZ, aZ) => {
          fZ && QZ.current && (0, rZ.t)(ZZ, !1, aZ), QZ.current = fZ, (0, rZ.t)(ZZ, fZ, aZ)
        },
        pZ = () => {
          QZ.current && (sZ.current && (0, NZ.h)(sZ.current, !1), GZ(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, aZ.useEffect)((() => {
        fZ || pZ()
      }), [fZ]);
      const yZ = (0, IZ.d)(pZ, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: sZ,
        handlers: {
          ...yZ,
          ...zZ(GZ)
        }
      }
    }

    function oZ(ZZ, fZ) {
      return ZZ.filter((ZZ => null !== ZZ)).slice(0, fZ.length).map(((ZZ, QZ) => {
        const sZ = fZ[QZ];
        return (0, CZ.jsx)(aZ.Fragment, {
          children: ZZ.render(sZ)
        }, `${ZZ.id}:${sZ}`)
      }))
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  42804: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => yZ,
      f: () => NZ
    });
    var aZ = QZ(74);
    const sZ = new Set,
      GZ = new Set;

    function pZ() {
      for (const ZZ of GZ) ZZ()
    }

    function yZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, aZ.useEffect)((() => ZZ ? function() {
        const ZZ = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sZ.add(ZZ), pZ(), () => {
          sZ.delete(ZZ) && pZ()
        }
      }(fZ) : void 0), [ZZ, fZ]), (0, aZ.useEffect)((() => {
        ZZ && pZ()
      }), [ZZ, QZ])
    }

    function rZ() {
      const ZZ = [];
      for (const {
          element: QZ
        }
        of sZ) {
        var fZ;
        if (null === QZ) return {
          anywhere: !0,
          boxes: []
        };
        const aZ = null === (fZ = QZ.current) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
        aZ && aZ.width > 0 && ZZ.push(aZ)
      }
      return {
        anywhere: !1,
        boxes: ZZ
      }
    }

    function NZ(ZZ) {
      return GZ.add(ZZ), () => {
        GZ.delete(ZZ)
      }
    }
  },
  42893: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74);
    const sZ = new Set;

    function GZ(ZZ) {
      const fZ = new Set(Array.from(ZZ.touches, (ZZ => ZZ.identifier)));
      for (const QZ of sZ) {
        for (const ZZ of QZ.ids) fZ.has(ZZ) || QZ.ids.delete(ZZ);
        if (0 === QZ.ids.size) {
          sZ.delete(QZ);
          QZ.pressesOnPointerDown && "touchstart" === ZZ.type && Array.from(ZZ.changedTouches).some((ZZ => ZZ.target instanceof Node && QZ.element.contains(ZZ.target))) || QZ.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const yZ of ["touchstart", "touchmove"]) window.addEventListener(yZ, GZ, {
        capture: !0,
        passive: !0
      });

    function pZ(ZZ) {
      let {
        pressesOnPointerDown: fZ = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const QZ = (0, aZ.useRef)(ZZ);
      QZ.current = ZZ;
      const GZ = (0, aZ.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: fZ,
        release: () => {
          QZ.current()
        }
      });
      (0, aZ.useEffect)((() => {
        const ZZ = GZ.current;
        return () => {
          sZ.delete(ZZ), ZZ.ids.clear()
        }
      }), []);
      const pZ = ZZ => {
        const fZ = GZ.current;
        for (const QZ of Array.from(ZZ.changedTouches)) fZ.ids.delete(QZ.identifier);
        0 === fZ.ids.size && sZ.delete(fZ)
      };
      return {
        onTouchStart: ZZ => {
          const fZ = GZ.current;
          fZ.element = ZZ.currentTarget;
          for (const QZ of Array.from(ZZ.changedTouches)) QZ.target instanceof Node && ZZ.currentTarget.contains(QZ.target) && fZ.ids.add(QZ.identifier);
          fZ.ids.size > 0 && sZ.add(fZ)
        },
        onTouchEnd: pZ,
        onTouchCancel: pZ
      }
    }
  },
  42908: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      h: () => GZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      return yZ(ZZ, rZ)
    }

    function GZ(ZZ) {
      return yZ(ZZ, NZ)
    }

    function pZ(ZZ) {
      return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
    }

    function yZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (0 === ZZ) return;
        const aZ = window.setInterval((() => {
          const aZ = fZ(ZZ);
          QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
            endsAt: ZZ,
            value: aZ
          }))
        }), 250);
        return () => {
          window.clearInterval(aZ)
        }
      }), [ZZ, fZ]), fZ(ZZ)
    }

    function rZ(ZZ) {
      return (ZZ - performance.now()) / 1e3
    }

    function NZ(ZZ) {
      return Math.max(0, Math.ceil(rZ(ZZ)))
    }
  },
  13483: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => rZ,
      m: () => yZ
    });
    QZ(23);
    var aZ = QZ(2631),
      sZ = QZ(1857),
      GZ = QZ(1845);
    const pZ = ZZ => {
        var fZ, QZ;
        return (0, GZ.k)() && null !== (fZ = null === (QZ = (0, sZ.e)()) || void 0 === QZ ? void 0 : QZ.getGlyphForNoaAction(ZZ)) && void 0 !== fZ ? fZ : null
      },
      yZ = "controllerGlyph:",
      rZ = ZZ => ZZ.startsWith(yZ);
    GZ.d, aZ.e, aZ.c
  },
  13327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      e: () => sZ
    });
    let aZ = null;
    const sZ = function(ZZ) {
        const fZ = {
          cycle: ZZ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return aZ = fZ, () => {
          aZ === fZ && (aZ = null)
        }
      },
      GZ = () => {
        var ZZ;
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
      }
  },
  66685: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => jQ
    });
    const aZ = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var sZ = QZ(74),
      GZ = QZ(4607),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(20),
      NZ = QZ(1845),
      gZ = QZ(34),
      IZ = QZ(1509),
      CZ = QZ(42797),
      KZ = QZ(1900),
      vZ = QZ(23);
    var uZ = QZ(66694),
      qZ = QZ(66703);
    const zZ = 2 * Math.PI * 17;

    function hZ(ZZ, fZ, QZ) {
      const {
        santaMarketMinX: aZ,
        santaMarketMinZ: sZ,
        santaMarketSize: GZ
      } = ZZ;
      return (0, qZ.d)(fZ, QZ, {
        mapMinX: aZ,
        mapMaxX: aZ + GZ,
        mapMinZ: sZ,
        mapMaxZ: sZ + GZ
      })
    }

    function oZ(ZZ) {
      const fZ = 100 / 3;
      return [ZZ % 3 * fZ, Math.floor(ZZ / 3) * fZ]
    }

    function nZ(ZZ, fZ, QZ) {
      return function(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = QZ / 3,
          pZ = ZZ => Math.min(2, Math.max(0, Math.floor(ZZ / GZ)));
        return 3 * pZ(sZ - fZ) + 2 - pZ(aZ - ZZ)
      }(ZZ.santaMarketMinX, ZZ.santaMarketMinZ, ZZ.santaMarketSize, fZ, QZ)
    }
    const JZ = "secretSantaDistrictEntered",
      cZ = "data-here";
    class bZ {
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
      update(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = performance.now(),
          pZ = 100 / ZZ.santaMarketSize,
          yZ = 4 + .008 * Math.min(1e3, GZ - this.lastAt),
          rZ = Math.hypot(fZ - this.lastLeft, QZ - this.lastTop) > yZ * pZ;
        this.lastLeft = fZ, this.lastTop = QZ, this.lastAt = GZ;
        const NZ = rZ ? -1 : this.here,
          gZ = function(ZZ, fZ, QZ, aZ, sZ) {
            if (ZZ >= 0) {
              const fZ = 100 / 3,
                [GZ, pZ] = oZ(ZZ);
              if (QZ >= GZ - sZ && QZ <= GZ + fZ + sZ && aZ >= pZ - sZ && aZ <= pZ + fZ + sZ) return ZZ
            }
            return fZ
          }(NZ, aZ, fZ, QZ, 1.5 * pZ);
        if (gZ !== this.here) {
          var IZ, CZ, KZ;
          this.here = gZ;
          const fZ = ZZ.santaMarketDistricts[gZ];
          NZ >= 0 && GZ - (null !== (IZ = this.bannerAt[gZ]) && void 0 !== IZ ? IZ : -1 / 0) >= 8e3 ? (this.bannerAt[gZ] = GZ, this.bannerSeq++, this.setBanner({
            key: fZ,
            seq: this.bannerSeq,
            at: GZ
          })) : (null !== (CZ = null === (KZ = this.getBanner()) || void 0 === KZ ? void 0 : KZ.key) && void 0 !== CZ ? CZ : fZ) !== fZ && this.setBanner(null)
        }
        var vZ, uZ;
        this.here !== this.drawnHere && (null === (vZ = this.drawnCell) || void 0 === vZ || vZ.removeAttribute(cZ), this.drawnCell = sZ.querySelector(`[data-district="${this.here}"]`), null === (uZ = this.drawnCell) || void 0 === uZ || uZ.setAttribute(cZ, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ZZ) {
        null === ZZ && null === this.banner || (this.banner = ZZ, vZ.l.jI(JZ, ZZ))
      }
    }

    function AZ(ZZ, fZ) {
      if (!ZZ || "none" === ZZ.santaHintState || null === ZZ.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === ZZ.santaHintState) return {
        kind: "lost"
      };
      var QZ;
      if (null !== ZZ.santaHintScarf) return {
        kind: "look",
        scarf: ZZ.santaHintScarf,
        hat: null !== (QZ = ZZ.santaHintHat) && void 0 !== QZ ? QZ : null
      };
      const aZ = null === fZ || void 0 === fZ ? void 0 : fZ.santaMarketDistricts[ZZ.santaHintDistrict];
      return aZ ? {
        kind: "district",
        district: aZ
      } : {
        kind: "hunting"
      }
    }
    const WZ = {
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
      SZ = ["blend", "clues", "bells", "tree", "coal"],
      LZ = "secretSantaGiftedTipNext";
    const eZ = "secretSantaTipChanged";
    class MZ {
      constructor() {
        this.shown = null, this.count = 0, this.LQ = null, this.hideTimer = null
      }
      zC(ZZ) {
        this.clearTimers(), this.LQ = setTimeout((() => {
          var fZ;
          this.LQ = null;
          const {
            tip: QZ,
            next: aZ
          } = function(ZZ, fZ) {
            if ("caught" === ZZ || "coaled" === ZZ) return {
              tip: ZZ,
              next: fZ
            };
            const QZ = fZ % SZ.length;
            return {
              tip: SZ[QZ],
              next: QZ + 1
            }
          }(ZZ, null !== (fZ = gZ.j.getItem(LZ)) && void 0 !== fZ ? fZ : 0);
          "gifted" === ZZ && gZ.j.setItem(LZ, aZ), this.showNow({
            tip: QZ,
            id: ++this.count
          })
        }), 700)
      }
      show(ZZ) {
        this.clearTimers(), this.showNow({
          tip: ZZ,
          id: ++this.count
        })
      }
      showNaughty(ZZ, fZ) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: AZ(ZZ, fZ)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ZZ) {
        this.set(ZZ), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ZZ) {
        ZZ !== this.shown && (this.shown = ZZ, vZ.l.jI(eZ, ZZ))
      }
      clearTimers() {
        this.LQ && (clearTimeout(this.LQ), this.LQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class XZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ZZ, this.minSpanMs = fZ, this.element = null, this.animation = null
      }
      bind(ZZ, fZ, QZ) {
        this.element = ZZ, this.run(fZ, QZ)
      }
      run(ZZ) {
        var fZ;
        let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (fZ = this.animation) || void 0 === fZ || fZ.cancel(), this.animation = null, !this.element || null === ZZ) return;
        const aZ = Math.max(1, QZ, this.minSpanMs),
          sZ = aZ - QZ,
          GZ = ZZ => Math.max(0, Math.min(1, ZZ / aZ));
        this.animation = this.element.animate([this.at(GZ(Math.max(0, ZZ) + sZ)), this.at(GZ(sZ))], {
          duration: Math.max(1, ZZ),
          fill: "forwards"
        })
      }
    }

    function dZ() {
      return new XZ((ZZ => ({
        opacity: .5 + .5 * ZZ
      })), 5e3)
    }
    class EZ {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ZZ, fZ, QZ) {
        var aZ, sZ;
        this.forgetOldRoundTrips(ZZ);
        const GZ = ZZ - this.lastPressAt;
        if (this.lastPressAt = ZZ, GZ < this.quietMs() || this.awaitingTimedOut(ZZ) || "idle" !== this.state || QZ || ZZ < this.cooldownUntil || null === fZ) return 0;
        const pZ = Math.max(0, fZ.awaySpeed) * ((null !== (aZ = this.averageRoundTrip) && void 0 !== aZ ? aZ : 300) / 1e3);
        return fZ.distance + pZ > 5 ? 0 : (this.state = "predicted", this.predictedAt = ZZ, 500 + (null !== (sZ = this.averageRoundTrip) && void 0 !== sZ ? sZ : 0))
      }
      zC(ZZ, fZ, QZ) {
        const aZ = fZ > 0 || !QZ,
          sZ = "predicted" === this.state;
        return QZ && (this.cooldownUntil = ZZ + 1e3), aZ && sZ ? this.learnRoundTrip(ZZ, ZZ - this.predictedAt) : aZ && this.awaitingTimedOut(ZZ) && (this.timedOutPressAt = null), fZ > 0 ? (this.state = "confirmed", sZ ? null : {
          kind: "start",
          ms: fZ
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: QZ
        })
      }
      expired(ZZ) {
        var fZ;
        return !("predicted" !== this.state || ZZ - this.predictedAt < 1200 + (null !== (fZ = this.averageRoundTrip) && void 0 !== fZ ? fZ : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ZZ, ZZ - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ZZ;
        const fZ = this.recentRoundTrips.reduce(((ZZ, fZ) => {
          let {
            ms: QZ
          } = fZ;
          return Math.max(ZZ, QZ)
        }), null !== (ZZ = this.averageRoundTrip) && void 0 !== ZZ ? ZZ : 0);
        return Math.max(300, fZ > 0 ? 1.5 * fZ + 300 : 1e3)
      }
      awaitingTimedOut(ZZ) {
        return null !== this.timedOutPressAt && ZZ - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ZZ) {
        for (; this.recentRoundTrips.length > 0 && ZZ - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ZZ, fZ) {
        const QZ = Math.min(2e3, Math.max(0, fZ));
        this.averageRoundTrip = null === this.averageRoundTrip ? QZ : this.averageRoundTrip + .3 * (QZ - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ZZ,
          ms: QZ
        })
      }
    }
    const tZ = "secretSantaHudChanged",
      iZ = "SecretSantaHudShown",
      HZ = "SecretSantaMatchOrFinish",
      PZ = "SecretSantaNaughtyLock",
      UZ = ["Wrapping", "Naughty", "Cancelled"],
      kZ = {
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
    class VZ {
      constructor(ZZ) {
        this.onWrapStart = ZZ, this.view = kZ, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new XZ((ZZ => ({
          strokeDashoffset: 1 - ZZ
        }))), this.targetGlow = dZ(), this.circleFade = dZ(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new EZ, this.district = new bZ, this.tips = new MZ, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ZZ => {
          this.map = ZZ, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ZZ => {
          this.arrow = ZZ, this.drawnArrow = ""
        }, this.bindCountdown = ZZ => {
          this.countdown.bind(ZZ, this.hintMsLeft())
        }, this.bindTargetGlow = ZZ => {
          this.targetGlow.bind(ZZ, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ZZ => {
          this.circleFade.bind(ZZ, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ZZ => {
          var fZ;
          this.stopRing(), this.ring = ZZ, this.ringFill = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".SecretSantaRingFill")) && void 0 !== fZ ? fZ : null;
          const QZ = this.view.naughtyEndsAt - performance.now();
          ZZ && QZ > 0 && this.runRing("Naughty", QZ)
        }, this.bindFlash = ZZ => {
          var fZ;
          null === (fZ = this.flashAnimation) || void 0 === fZ || fZ.cancel(), this.flashAnimation = null, this.flash = ZZ
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ZZ) {
        this.district.reset(), this.tips.clear(), this.jI({
          ...this.view,
          market: ZZ,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ZZ) {
        ZZ !== this.view.bells && this.jI({
          ...this.view,
          bells: ZZ
        })
      }
      receiveHint(ZZ) {
        const fZ = this.view.hint,
          QZ = DZ(this.view.nextHintAt, performance.now() + ZZ.santaHintNextInMs, 1e3),
          aZ = QZ > this.view.nextHintAt,
          sZ = !fZ || fZ.santaHintContract !== ZZ.santaHintContract || fZ.santaHintDistrict !== ZZ.santaHintDistrict || fZ.santaHintCircleX !== ZZ.santaHintCircleX || fZ.santaHintCircleZ !== ZZ.santaHintCircleZ,
          GZ = "hunting" === ZZ.santaHintState && (aZ || sZ) ? this.view.pulse + 1 : this.view.pulse;
        GZ !== this.view.pulse && (this.targetFreshAt = performance.now()), this.jI({
          ...this.view,
          hint: ZZ,
          nextHintAt: QZ,
          pulse: GZ
        }), this.restartCountdown()
      }
      receiveStatus(ZZ) {
        var fZ, QZ;
        const aZ = performance.now(),
          sZ = DZ(this.view.endsAt, aZ + ZZ.santaStatusMsLeft),
          GZ = ZZ.santaStatusNaughtyMs > 0 ? DZ(this.view.naughtyEndsAt, aZ + ZZ.santaStatusNaughtyMs) : 0,
          pZ = 0 !== GZ && 0 === this.view.naughtyEndsAt,
          yZ = null !== (fZ = ZZ.santaStatusTreeLitInMs) && void 0 !== fZ ? fZ : null,
          rZ = null === yZ ? 0 : DZ(this.view.treeLitAt, aZ + yZ),
          NZ = !0 === ZZ.santaStatusRush,
          gZ = NZ && 0 === this.view.rushBannerAt ? aZ : this.view.rushBannerAt;
        this.jI({
          ...this.view,
          status: ZZ,
          endsAt: sZ,
          naughtyEndsAt: GZ,
          treeLitAt: rZ,
          rush: NZ,
          rushBannerAt: gZ,
          shown: ZZ.santaStatusMsLeft > 0
        }), this.scheduleEnd(sZ - aZ), pZ ? (this.runRing("Naughty", ZZ.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === GZ && null !== (QZ = this.ring) && void 0 !== QZ && QZ.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ZZ, fZ) {
        if (!this.view.shown) return;
        const QZ = this.wrap.press(ZZ, fZ, this.view.naughtyEndsAt > ZZ);
        QZ > 0 && this.startWrapRing(Math.max(1, QZ - (performance.now() - ZZ)))
      }
      receiveWrap(ZZ, fZ) {
        const QZ = this.wrap.zC(performance.now(), ZZ, fZ);
        "start" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) ? this.startWrapRing(QZ.ms): "end" === (null === QZ || void 0 === QZ ? void 0 : QZ.kind) && this.endWrapRing(QZ.done)
      }
      snowBlink() {
        var ZZ, fZ, QZ;
        null === (ZZ = this.flashAnimation) || void 0 === ZZ || ZZ.cancel();
        this.flashAnimation = null !== (fZ = null === (QZ = this.flash) || void 0 === QZ ? void 0 : QZ.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== fZ ? fZ : null
      }
      frame(ZZ, fZ) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: QZ,
          hint: aZ
        } = this.view;
        if (!this.view.shown || !QZ || !fZ || !this.arrow || !this.map) return;
        const [sZ, GZ] = hZ(QZ, fZ[0], fZ[2]), pZ = Math.min(100, Math.max(0, sZ)), yZ = Math.min(100, Math.max(0, GZ)), rZ = Math.min(95, Math.max(5, pZ)), NZ = Math.min(95, Math.max(5, yZ)), gZ = Math.round(180 * function(ZZ) {
          return ZZ - uZ.h
        }(ZZ) / Math.PI), IZ = `${rZ.toFixed(1)}% ${NZ.toFixed(1)}% ${gZ}`;
        IZ !== this.drawnArrow && (this.drawnArrow = IZ, this.arrow.style.left = `${rZ.toFixed(1)}%`, this.arrow.style.top = `${NZ.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${gZ}deg)`), this.district.update(QZ, pZ, yZ, nZ(QZ, fZ[0], fZ[2]), this.map);
        const CZ = "hunting" === (null === aZ || void 0 === aZ ? void 0 : aZ.santaHintState) ? aZ : null,
          KZ = null !== CZ && function(ZZ, fZ) {
            let [QZ, , aZ] = fZ;
            const {
              santaHintCircleX: sZ,
              santaHintCircleZ: GZ,
              santaHintCircleR: pZ
            } = ZZ;
            return null !== sZ && null !== GZ && pZ > 0 && Math.hypot(QZ - sZ, aZ - GZ) <= pZ
          }(CZ, fZ);
        KZ !== this.drawnInCircle && (this.drawnInCircle = KZ, this.map.toggleAttribute("data-in-circle", KZ))
      }
      dispose() {
        var ZZ;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(HZ), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ZZ = this.flashAnimation) || void 0 === ZZ || ZZ.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(iZ, PZ), this.view = kZ
      }
      jI(ZZ) {
        this.view = ZZ, document.body.classList.toggle(iZ, ZZ.shown), document.body.classList.toggle(PZ, ZZ.shown && 0 !== ZZ.naughtyEndsAt), ZZ.shown && (this.clearFinishEnd(), document.body.classList.add(HZ)), vZ.l.jI(tZ, ZZ, !0)
      }
      scheduleEnd(ZZ) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.jI({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(HZ)
          }), 13e3)
        }), ZZ)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ZZ;
        return "hunting" === (null === (ZZ = this.view.hint) || void 0 === ZZ ? void 0 : ZZ.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ZZ = this.hintMsLeft();
        this.countdown.run(ZZ), this.targetGlow.run(ZZ, this.targetFadeMs()), this.circleFade.run(ZZ, this.targetFadeMs())
      }
      runRing(ZZ, fZ) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ZZ);
        const [QZ, aZ] = "Wrapping" === ZZ ? [zZ, 0] : [0, zZ], sZ = [{
          strokeDashoffset: QZ
        }, {
          strokeDashoffset: aZ
        }], GZ = this.ringFill.animate(sZ, {
          duration: fZ,
          fill: "forwards"
        });
        this.ringAnimation = GZ, "Naughty" === ZZ && (GZ.onfinish = () => {
          this.ringAnimation === GZ && this.stopRing()
        })
      }
      startWrapRing(ZZ) {
        this.runRing("Wrapping", ZZ), this.onWrapStart()
      }
      endWrapRing(ZZ) {
        const fZ = this.ring;
        if (null === fZ || void 0 === fZ || !fZ.classList.contains("Wrapping")) return;
        var QZ, aZ;
        ZZ ? null === (QZ = this.ringAnimation) || void 0 === QZ || QZ.finish() : null === (aZ = this.ringAnimation) || void 0 === aZ || aZ.pause();
        fZ.classList.toggle("Cancelled", !ZZ);
        const sZ = fZ.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ZZ ? 1.6 : .8
        }], {
          duration: ZZ ? 350 : 300,
          easing: ZZ ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = sZ, sZ.onfinish = () => {
          this.ringEndAnimation === sZ && this.stopRing()
        }
      }
      stopRing() {
        var ZZ, fZ, QZ;
        null === (ZZ = this.ringAnimation) || void 0 === ZZ || ZZ.cancel(), null === (fZ = this.ringEndAnimation) || void 0 === fZ || fZ.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (QZ = this.ring) || void 0 === QZ || QZ.classList.remove(...UZ)
      }
    }

    function DZ(ZZ, fZ) {
      return 0 === ZZ || fZ - ZZ > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? fZ : Math.min(ZZ, fZ)
    }
    var YZ = QZ(1395);
    const OZ = "secretSantaControlsShown",
      FZ = (0, sZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const {
          isTouchScreen: QZ
        } = (0, rZ.p)(["isTouchScreen"]), aZ = (0, NZ.w)(), {
          t: GZ
        } = (0, IZ.J)(), pZ = (0, KZ.k)(tZ, fZ.getView()).shown, vZ = (0, CZ.i)(), [uZ] = (0, sZ.useState)((() => {
          var ZZ;
          return null !== (ZZ = gZ.j.getItem(OZ)) && void 0 !== ZZ ? ZZ : 0
        })), [qZ, zZ] = (0, sZ.useState)(uZ >= 2), [hZ, oZ] = (0, sZ.useState)(!1), nZ = (0, sZ.useRef)(!1), JZ = QZ && !aZ, cZ = !qZ && hZ && pZ && !JZ;
        return (0, sZ.useEffect)((() => {
          if (!pZ || hZ || qZ) return;
          const ZZ = setTimeout((() => {
            oZ(!0)
          }), 16500);
          return () => {
            clearTimeout(ZZ)
          }
        }), [pZ, hZ, qZ]), (0, sZ.useEffect)((() => {
          !cZ || vZ || nZ.current || (nZ.current = !0, gZ.j.setItem(OZ, uZ + 1))
        }), [cZ, vZ, uZ]), (0, sZ.useEffect)((() => {
          !qZ && hZ && pZ && JZ && (fZ.tips.show("give"), gZ.j.setItem(OZ, uZ + 1), zZ(!0))
        }), [qZ, hZ, pZ, JZ, fZ, uZ]), (0, CZ.k)(cZ ? "secretSanta" : null, vZ, (() => {
          zZ(!0)
        })), cZ ? (0, YZ.jsxs)("div", {
          className: yZ()("ControlsTutorialDiv", {
            Covered: vZ
          }),
          children: [(0, YZ.jsx)(CZ.h, {}), (0, YZ.jsx)(CZ.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, YZ.jsx)(CZ.c, {
            header: GZ("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), aZ && (0, YZ.jsx)(CZ.c, {
            header: GZ("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var TZ = QZ(92),
      RZ = QZ(1829),
      mZ = QZ(42885),
      lZ = QZ(6829);

    function xZ() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const wZ = (0, sZ.memo)((function(ZZ) {
      let {
        controller: fZ,
        aim: QZ
      } = ZZ;
      const aZ = (0, KZ.k)(tZ, fZ.getView()).shown,
        {
          clientEscMenuOptions: GZ
        } = (0, rZ.p)(["clientEscMenuOptions"]),
        pZ = GZ.touchActionButtons ? mZ.e.Context : mZ.e.Primary,
        [yZ, NZ] = (0, sZ.useState)(xZ);
      return (0, KZ.i)(lZ.c, (() => {
        NZ(xZ())
      })), aZ && null !== yZ && void 0 !== yZ && yZ.isConnected ? (0, TZ.createPortal)((0, YZ.jsx)(jZ, {
        aim: QZ,
        slot: pZ
      }, pZ), yZ) : null
    }));

    function jZ(ZZ) {
      let {
        aim: fZ,
        slot: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, YZ.jsx)(mZ.c, {
        ref: fZ.bindKey,
        slot: QZ,
        className: "SecretSantaGiveKey",
        label: aZ("secretSantaHud:giveKey"),
        ...(0, mZ.h)((ZZ => {
          ZZ && fZ.press()
        })),
        children: (0, YZ.jsx)(RZ.d, {
          name: "gift"
        })
      })
    }
    var BZ = QZ(913);

    function Zf(ZZ, fZ, QZ) {
      const aZ = QZ[0] - ZZ[0],
        sZ = QZ[2] - ZZ[2],
        GZ = Math.hypot(fZ[0], fZ[2]);
      let pZ = ZZ[1];
      const yZ = GZ > 0 ? (aZ * fZ[0] + sZ * fZ[2]) / GZ : 0;
      yZ > 0 && (pZ += fZ[1] / GZ * yZ), pZ = Math.max(QZ[1], Math.min(QZ[1] + 1.8, pZ));
      const rZ = [aZ, pZ - ZZ[1], sZ],
        NZ = Math.hypot(rZ[0], rZ[1], rZ[2]),
        gZ = Math.hypot(fZ[0], fZ[1], fZ[2]);
      if (0 === NZ || 0 === gZ) return 0;
      const IZ = (rZ[0] * fZ[0] + rZ[1] * fZ[1] + rZ[2] * fZ[2]) / (NZ * gZ);
      return 180 * Math.acos(Math.max(-1, Math.min(1, IZ))) / Math.PI
    }
    const ff = [1, .82, .3],
      Qf = BZ.h.qv * BZ.h.playerEyeToHeightRatio;
    class af {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.give = fZ, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ZZ => {
          this.key = ZZ, this.shownCheckedAt = -1 / 0, ZZ || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ZZ, fZ, QZ) {
        this.refreshShown();
        const aZ = this.shown && fZ && !QZ ? this.cv(ZZ, fZ) : null;
        this.setPicked(aZ), null !== aZ && this.drawRing(aZ)
      }
      press() {
        const ZZ = performance.now();
        null === this.picked || ZZ - this.lastSentAt < 300 || (this.lastSentAt = ZZ, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ZZ = performance.now();
        if (ZZ - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ZZ;
          const fZ = this.key;
          this.setShown(null !== fZ && null !== fZ.offsetParent && "visible" === getComputedStyle(fZ).visibility)
        }
      }
      setShown(ZZ) {
        ZZ !== this.shown && (this.shown = ZZ, document.body.classList.toggle("SecretSantaGiveKeyOn", ZZ))
      }
      cv(ZZ, fZ) {
        const {
          api: QZ,
          drawn: aZ,
          eye: sZ
        } = this;
        return sZ[0] = fZ[0], sZ[1] = fZ[1] + Qf, sZ[2] = fZ[2], this.candidates.length = 0, QZ.forEachEntity((GZ => {
            if (QZ.isLocalPlayer(GZ) || !QZ.isEntityInteractable(GZ) || !QZ.isEntityDrawn(GZ) || !QZ.readDrawnPosition(GZ, aZ)) return;
            const pZ = Math.hypot(aZ[0] - fZ[0], aZ[1] - fZ[1], aZ[2] - fZ[2]);
            if (pZ > 5 || Zf(sZ, ZZ.cameraDirection, aZ) > 90) return;
            const yZ = this.feet[this.candidates.length] ??= [0, 0, 0];
            yZ[0] = aZ[0], yZ[1] = aZ[1], yZ[2] = aZ[2], this.candidates.push({
              id: GZ,
              feet: yZ,
              distance: pZ
            })
          })),
          function(ZZ, fZ, QZ, aZ) {
            var sZ, GZ;
            let pZ = null,
              yZ = 1 / 0;
            for (const rZ of QZ) {
              const QZ = Zf(ZZ, fZ, rZ.feet);
              QZ > 20 || (QZ < yZ || QZ === yZ && null !== pZ && rZ.distance < pZ.distance) && aZ(rZ) && (pZ = rZ, yZ = QZ)
            }
            return null !== (sZ = null === (GZ = pZ) || void 0 === GZ ? void 0 : GZ.id) && void 0 !== sZ ? sZ : null
          }(ZZ.cameraPosition, ZZ.cameraDirection, this.candidates, (ZZ => this.canSee(sZ, ZZ.feet)))
      }
      canSee(ZZ, fZ) {
        const {
          api: QZ
        } = this, aZ = fZ[0] - ZZ[0], sZ = fZ[1] + 1.2 - ZZ[1], GZ = fZ[2] - ZZ[2], pZ = Math.ceil(Math.hypot(aZ, sZ, GZ) / .25);
        for (let yZ = 1; yZ < pZ; yZ++) {
          const fZ = yZ / pZ;
          if (QZ.isSolidToPlayerBlockId(QZ.getBlockId(Math.floor(ZZ[0] + aZ * fZ), Math.floor(ZZ[1] + sZ * fZ), Math.floor(ZZ[2] + GZ * fZ)))) return !1
        }
        return !0
      }
      setPicked(ZZ) {
        var fZ, QZ;
        ZZ !== this.picked && (this.picked = ZZ, null === (fZ = this.key) || void 0 === fZ || null === (QZ = fZ.firstElementChild) || void 0 === QZ || QZ.classList.toggle("Lit", null !== ZZ), null === ZZ && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ZZ) {
        const {
          anchor: fZ
        } = this;
        if (!this.api.readDrawnPosition(ZZ, fZ)) return;
        fZ[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ZZ = [],
            fZ = [];
          for (let QZ = 0; QZ < 40; QZ++) {
            const aZ = QZ / 40 * Math.PI * 2,
              [sZ, GZ] = [Math.cos(aZ), Math.sin(aZ)];
            ZZ.push(.48 * sZ, 0, .48 * GZ, .66 * sZ, 0, .66 * GZ);
            const [pZ, yZ] = [2 * QZ, 2 * QZ + 1], [rZ, NZ] = [(QZ + 1) % 40 * 2, (QZ + 1) % 40 * 2 + 1];
            fZ.push(pZ, yZ, NZ, pZ, NZ, rZ, pZ, NZ, yZ, pZ, rZ, NZ)
          }
          return {
            positions: ZZ,
            indices: fZ
          }
        }(), {
          rgb: ff,
          alpha: .9
        }, fZ));
        const QZ = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = QZ, this.ringScale[2] = QZ, this.api.setGameMesh(this.ring, {
          anchor: fZ,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var sf = QZ(42900),
      Gf = QZ(7076),
      pf = QZ(1415),
      yf = QZ(1581),
      rf = QZ(42908);
    const Nf = (0, sZ.memo)((function(ZZ) {
      let {
        controller: fZ,
        naughtyEndsAt: QZ
      } = ZZ;
      return (0, YZ.jsxs)("div", {
        ref: fZ.bindRing,
        className: "SecretSantaRing",
        children: [(0, YZ.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, YZ.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, YZ.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: zZ,
              strokeDashoffset: zZ
            }
          })]
        }), QZ > 0 && (0, YZ.jsx)(gf, {
          endsAt: QZ
        })]
      })
    }));

    function gf(ZZ) {
      let {
        endsAt: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)(), aZ = (0, rf.h)(fZ);
      return aZ <= 0 ? null : (0, YZ.jsxs)(yf.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, YZ.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, YZ.jsx)(RZ.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", QZ("secretSantaHud:naughty")]
        }), (0, YZ.jsx)("span", {
          children: QZ("secretSantaHud:naughtyWait", {
            seconds: aZ
          })
        })]
      })
    }
    const If = "user-magnifying-glass",
      Cf = "eyes",
      Kf = "tree-christmas",
      vf = {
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

    function uf(ZZ) {
      return ZZ && vf[ZZ] || "snowflake"
    }
    const qf = "SecretSantaDistrictBanner",
      zf = {
        animationDuration: "2200ms"
      },
      hf = (0, sZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, IZ.J)(), aZ = (0, KZ.k)(JZ, fZ.district.getBanner()), [GZ, pZ] = (0, sZ.useState)(null), rZ = function(ZZ) {
          const [fZ, QZ] = (0, sZ.useState)(-1);
          return (0, sZ.useEffect)((() => {
            if (!ZZ) return;
            const {
              seq: fZ,
              element: aZ
            } = ZZ, sZ = () => {
              const ZZ = null === aZ.nextElementSibling;
              return ZZ && QZ(fZ), ZZ
            };
            if (sZ() || !aZ.parentElement) return;
            const GZ = new MutationObserver((() => {
              sZ() && GZ.disconnect()
            }));
            return GZ.observe(aZ.parentElement, {
              childList: !0
            }), () => {
              GZ.disconnect()
            }
          }), [ZZ]), fZ
        }(GZ);
        return aZ && aZ.seq !== rZ ? (0, YZ.jsxs)(yf.d, {
          level: 3,
          surface: "hud",
          className: yZ()(qf, `District-${aZ.key}`),
          style: zf,
          onAnimationEnd: ZZ => {
            ZZ.target === ZZ.currentTarget && pZ({
              seq: aZ.seq,
              element: ZZ.currentTarget
            })
          },
          children: [(0, YZ.jsx)(yf.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, YZ.jsx)(RZ.d, {
              name: uf(aZ.key)
            })
          }), QZ(`secretSantaHud:district_${aZ.key}`)]
        }, aZ.seq) : null
      }));
    var of = QZ(2696), nf = QZ(1571);
    const Jf = "\x01",
      bf = "\x02";

    function Af(ZZ) {
      let {
        scarf: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaScarf", `Scarf-${fZ}`, QZ),
        children: [(0, YZ.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), aZ(`secretSantaHud:scarfName_${fZ}`)]
      })
    }
    const Wf = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Sf(ZZ) {
      let {
        hat: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaHat", `Hat-${fZ}`, QZ),
        children: [(0, YZ.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Wf[fZ],
          alt: "",
          draggable: !1
        }), aZ(`secretSantaHud:hatName_${fZ}`)]
      })
    }

    function Lf(ZZ) {
      let {
        district: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaDistrictName", void 0 !== fZ && `District-${fZ}`, QZ),
        children: [(0, YZ.jsx)(RZ.d, {
          name: uf(fZ)
        }), " ", void 0 !== fZ ? aZ(`secretSantaHud:district_${fZ}`) : "?"]
      })
    }

    function ef(ZZ) {
      let {
        scarf: fZ,
        hat: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, YZ.jsx)(YZ.Fragment, {
        children: Mf(aZ("secretSantaHud:lookName", {
          scarf: Jf,
          hat: bf
        }), (0, YZ.jsx)(Af, {
          scarf: fZ
        }), (0, YZ.jsx)(Sf, {
          hat: QZ
        }))
      })
    }

    function Mf(ZZ) {
      for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
      const GZ = [];
      return ZZ.split(Jf).forEach(((ZZ, fZ) => {
        fZ > 0 && GZ.push(QZ[0]), ZZ.split(bf).forEach(((ZZ, fZ) => {
          fZ > 0 && GZ.push(QZ[1]), GZ.push(ZZ)
        }))
      })), GZ.map(((ZZ, fZ) => (0, YZ.jsx)(sZ.Fragment, {
        children: ZZ
      }, fZ)))
    }
    const Xf = {
        circle: {
          icon: If,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: If,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Kf,
          text: "secretSantaHud:targetLit"
        }
      },
      df = (0, sZ.memo)((function(ZZ) {
        var fZ, QZ, aZ;
        let {
          controller: GZ,
          market: pZ,
          hint: rZ,
          nextHintAt: NZ,
          pulse: gZ,
          rush: CZ
        } = ZZ;
        const {
          t: KZ
        } = (0, IZ.J)(), vZ = (0, of.i)("hiddenPlayerNames"), uZ = null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.santaHintState) && void 0 !== fZ ? fZ : "none", qZ = null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.santaHintTargetName) && void 0 !== QZ ? QZ : null, zZ = null !== qZ && (0, YZ.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, nf.h)(qZ, vZ)
        }), hZ = "hunting" === uZ && null !== rZ, oZ = hZ && !0 === rZ.santaHintTreeLit, nZ = function(ZZ, fZ) {
          const [QZ, aZ] = (0, sZ.useState)(null);
          fZ && (null === QZ || void 0 === QZ ? void 0 : QZ.contract) !== ZZ && aZ({
            contract: ZZ,
            until: performance.now() + 1e4
          });
          const GZ = (null === QZ || void 0 === QZ ? void 0 : QZ.contract) === ZZ ? QZ.until : 0,
            pZ = (0, rf.h)(GZ);
          0 !== GZ && 0 === pZ && aZ({
            contract: ZZ,
            until: 0
          });
          return fZ && pZ > 0
        }(null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.santaHintContract) && void 0 !== aZ ? aZ : 0, hZ && rZ.santaHintCircleR > 0 && !oZ && !CZ), JZ = hZ && !0 === rZ.santaHintCatchUp, cZ = AZ(rZ, pZ);
        let bZ, WZ = `${uZ}-${null!==qZ&&void 0!==qZ?qZ:""}`;
        if ("noGiftee" === cZ.kind) bZ = KZ("secretSantaHud:finding");
        else if ("lost" === cZ.kind) bZ = (0, YZ.jsxs)(YZ.Fragment, {
          children: [(0, YZ.jsx)(RZ.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Mf(KZ("secretSantaHud:lostLine", {
            name: Jf
          }), zZ)]
        });
        else if ("look" === cZ.kind) {
          var SZ;
          WZ += `-scarf-${cZ.scarf}-${null!==(SZ=cZ.hat)&&void 0!==SZ?SZ:""}`, bZ = Mf(KZ("secretSantaHud:lookingFor", {
            name: Jf,
            clue: bf
          }), zZ, (0, YZ.jsx)(tf, {
            scarf: cZ.scarf,
            hat: cZ.hat
          }))
        } else {
          const ZZ = "district" === cZ.kind ? cZ.district : void 0;
          WZ += `-district-${null!==ZZ&&void 0!==ZZ?ZZ:"?"}`, bZ = Mf(KZ("secretSantaHud:findIn", {
            name: Jf,
            district: bf
          }), zZ, (0, YZ.jsx)(Lf, {
            district: ZZ,
            className: "SecretSantaClueChip"
          }))
        }
        const [LZ, eZ] = (0, sZ.useState)({
          key: WZ,
          pulse: gZ
        });
        LZ.key !== WZ && eZ({
          key: WZ,
          pulse: gZ
        });
        const MZ = LZ.key === WZ && gZ !== LZ.pulse;
        return (0, YZ.jsxs)(yf.d, {
          level: 3,
          surface: "hud",
          className: yZ()("SecretSantaTarget", `State-${uZ}`),
          children: [bZ, "hunting" === uZ && (0, YZ.jsxs)(YZ.Fragment, {
            children: [(0, YZ.jsx)(Ef, {
              controller: GZ,
              nextHintAt: NZ,
              note: oZ ? "lit" : nZ ? JZ ? "catchUp" : "circle" : null
            }), MZ && (0, YZ.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, gZ)]
          })]
        }, WZ)
      }));

    function Ef(ZZ) {
      let {
        controller: fZ,
        nextHintAt: QZ,
        note: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = (0, rf.h)(QZ), [yZ, rZ] = (0, sZ.useState)(null), [NZ, gZ] = (0, sZ.useState)(null);
      (0, sZ.useLayoutEffect)((() => {
        if (!yZ) return;
        const ZZ = () => {
          const ZZ = yZ.offsetWidth,
            fZ = yZ.offsetHeight;
          gZ((QZ => QZ && QZ.width === ZZ && QZ.height === fZ ? QZ : {
            width: ZZ,
            height: fZ
          }))
        };
        ZZ();
        const fZ = new ResizeObserver(ZZ);
        return fZ.observe(yZ), () => {
          fZ.disconnect()
        }
      }), [yZ]);
      return (0, YZ.jsxs)(YZ.Fragment, {
        children: [(0, YZ.jsx)("div", {
          ref: rZ,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: NZ && NZ.width > 8 && NZ.height > 8 && (0, YZ.jsx)("svg", {
            viewBox: `0 0 ${NZ.width} ${NZ.height}`,
            children: (0, YZ.jsx)("path", {
              ref: fZ.bindCountdown,
              d: `M${NZ.width/2} 2H${NZ.width-2}V${NZ.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === aZ ? (0, YZ.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, YZ.jsx)(RZ.d, {
            name: "arrows-rotate"
          }), " ", GZ("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, pZ)
          })]
        }) : (0, YZ.jsx)(Hf, {
          kind: aZ
        }, aZ)]
      })
    }

    function tf(ZZ) {
      let {
        scarf: fZ,
        hat: QZ
      } = ZZ;
      return (0, YZ.jsxs)(YZ.Fragment, {
        children: [(0, YZ.jsx)(Af, {
          scarf: fZ,
          className: "SecretSantaClueChip"
        }), null !== QZ && (0, YZ.jsxs)(YZ.Fragment, {
          children: [(0, YZ.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, YZ.jsx)(Sf, {
            hat: QZ,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Hf(ZZ) {
      let {
        kind: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)(), {
        icon: aZ,
        text: sZ
      } = Xf[fZ];
      return (0, YZ.jsxs)("div", {
        className: yZ()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${fZ}`),
        children: [(0, YZ.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, YZ.jsx)(RZ.d, {
            name: aZ
          })
        }), " ", QZ(sZ)]
      })
    }
    const Pf = "SecretSantaTip",
      Uf = (0, sZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, IZ.J)(), aZ = (0, KZ.k)(eZ, fZ.tips.getShown());
        return aZ ? (0, YZ.jsxs)(yf.d, {
          level: 3,
          surface: "panel",
          className: yZ()(Pf, {
            Naughty: "naughty" === aZ.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, YZ.jsx)(yf.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, YZ.jsx)(RZ.d, {
              name: WZ[aZ.tip]
            })
          }), (0, YZ.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === aZ.tip ? (0, YZ.jsxs)(YZ.Fragment, {
              children: [(0, YZ.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: QZ("secretSantaHud:naughty")
              }), (0, YZ.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, YZ.jsx)(kf, {
                  clue: aZ.clue
                })
              }), (0, YZ.jsx)("span", {
                className: "SecretSantaTipRule",
                children: QZ("secretSantaHud:naughtyRule")
              })]
            }) : (0, YZ.jsxs)(YZ.Fragment, {
              children: [(0, YZ.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, YZ.jsx)(RZ.d, {
                  name: "lightbulb"
                }), " ", QZ("secretSantaHud:tipTitle")]
              }), (0, YZ.jsx)("span", {
                className: "SecretSantaTipLine",
                children: QZ(`secretSantaHud:tip_${aZ.tip}`)
              })]
            })
          })]
        }, aZ.id) : null
      }));

    function kf(ZZ) {
      let {
        clue: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)();
      switch (fZ.kind) {
        case "look":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: Mf(QZ("secretSantaHud:naughtyLook", {
              clue: Jf
            }), null === fZ.hat ? (0, YZ.jsx)(Af, {
              scarf: fZ.scarf
            }) : (0, YZ.jsx)(ef, {
              scarf: fZ.scarf,
              hat: fZ.hat
            }))
          });
        case "district":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: Mf(QZ("secretSantaHud:naughtyDistrict", {
              district: Jf
            }), (0, YZ.jsx)(Lf, {
              district: fZ.district
            }))
          });
        case "hunting":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return fZ
      }
    }
    var Vf = QZ(2602);
    const Df = "SecretSantaNextStep",
      Yf = (0, sZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const {
          status: QZ,
          hint: aZ,
          market: sZ,
          bells: GZ
        } = (0, KZ.k)(tZ, fZ.getView()), pZ = function(ZZ, fZ, QZ, aZ) {
          if (!0 !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.santaStatusFirstMatch)) return null;
          if (0 !== aZ) return {
            kind: "santaClose"
          };
          if ("lost" === (null === fZ || void 0 === fZ ? void 0 : fZ.santaHintState)) return {
            kind: "lost"
          };
          if (!fZ || "hunting" !== fZ.santaHintState || null === fZ.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== fZ.santaHintScarf) return {
            kind: "look",
            scarf: fZ.santaHintScarf
          };
          const sZ = null === QZ || void 0 === QZ ? void 0 : QZ.santaMarketDistricts[fZ.santaHintDistrict];
          return sZ ? {
            kind: "district",
            district: sZ
          } : {
            kind: "blend"
          }
        }(QZ, aZ, sZ, GZ);
        return pZ ? (0, YZ.jsxs)(yf.d, {
          level: 3,
          surface: "hud",
          className: yZ()(Df, {
            Danger: "santaClose" === pZ.kind
          }),
          children: [(0, YZ.jsx)(RZ.d, {
            name: "santaClose" === pZ.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, YZ.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, YZ.jsx)(Of, {
              step: pZ
            })
          })]
        }) : null
      }));

    function Of(ZZ) {
      let {
        step: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)(), {
        isTouchScreen: aZ
      } = (0, rZ.p)(["isTouchScreen"]), sZ = (0, NZ.w)();
      switch (fZ.kind) {
        case "santaClose":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:stepLost")
          });
        case "district":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: Mf(QZ("secretSantaHud:stepDistrict", {
              district: Jf
            }), (0, YZ.jsxs)("span", {
              className: yZ()("SecretSantaDistrictName", `District-${fZ.district}`),
              children: [(0, YZ.jsx)(RZ.d, {
                name: uf(fZ.district)
              }), " ", QZ(`secretSantaHud:district_${fZ.district}`)]
            }))
          });
        case "look":
          return aZ && !sZ ? (0, YZ.jsx)(YZ.Fragment, {
            children: Mf(QZ("secretSantaHud:stepLookTouch", {
              clue: Jf,
              give: QZ("secretSantaHud:giveKey")
            }), (0, YZ.jsx)(Af, {
              scarf: fZ.scarf
            }))
          }) : (0, YZ.jsx)(YZ.Fragment, {
            children: Mf(QZ("secretSantaHud:stepLookKey", {
              clue: Jf,
              key: bf
            }), (0, YZ.jsx)(Af, {
              scarf: fZ.scarf
            }), (0, YZ.jsx)(Vf.b, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, YZ.jsx)(YZ.Fragment, {
            children: QZ("secretSantaHud:stepBlend")
          });
        default:
          return fZ
      }
    }
    const Ff = "SecretSantaRushBanner",
      Tf = {
        animationDuration: "4500ms"
      },
      Rf = (0, sZ.memo)((function(ZZ) {
        let {
          shownAt: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, IZ.J)(), aZ = (0, rf.h)(0 === fZ ? 0 : fZ + 4500);
        return 0 === fZ || 0 === aZ ? null : (0, YZ.jsxs)(yf.d, {
          level: 3,
          className: Ff,
          style: Tf,
          children: [(0, YZ.jsx)(yf.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, YZ.jsx)(RZ.d, {
              name: "bells"
            })
          }), (0, YZ.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, YZ.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: QZ("secretSantaHud:rushTitle")
            }), (0, YZ.jsx)("span", {
              className: "SecretSantaRushLine",
              children: QZ("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function mf(ZZ) {
      let {
        litAt: fZ,
        hunters: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = (0, rf.h)(fZ);
      return (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: sZ <= 0
        }),
        children: [(0, YZ.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, YZ.jsx)(RZ.d, {
            name: Kf
          })
        }), " ", sZ > 0 ? aZ("secretSantaHud:treeLightsOn", {
          seconds: sZ
        }) : aZ(QZ > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function lf(ZZ) {
      let {
        on: fZ
      } = ZZ;
      return (0, YZ.jsx)("span", {
        className: yZ()("SecretSantaTreeLightString", {
          On: fZ
        }),
        "aria-hidden": "true"
      })
    }
    const xf = (0, sZ.memo)((function(ZZ) {
      var fZ, QZ;
      let {
        controller: sZ,
        market: GZ,
        hint: pZ,
        pulse: rZ,
        treeLightsOn: NZ,
        santaDistricts: gZ
      } = ZZ;
      const {
        t: CZ
      } = (0, IZ.J)(), KZ = null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.santaHintState) && void 0 !== fZ ? fZ : "none", vZ = "hunting" === KZ && pZ ? pZ.santaHintDistrict : -1, uZ = null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.santaMarketDistricts) && void 0 !== QZ ? QZ : aZ, qZ = "hunting" === KZ && GZ && pZ ? function(ZZ, fZ) {
        const {
          santaHintCircleX: QZ,
          santaHintCircleZ: aZ,
          santaHintCircleR: sZ,
          santaHintContract: GZ
        } = fZ;
        if (null === QZ || null === aZ || sZ <= 0) return null;
        const [pZ, yZ] = hZ(ZZ, QZ, aZ), rZ = 200 * sZ / ZZ.santaMarketSize, NZ = jf(pZ), gZ = Math.sqrt(Math.max(0, (rZ / 2) ** 2 - (NZ - pZ) ** 2)), IZ = jf(yZ - gZ >= 9 ? yZ - gZ : yZ + gZ);
        return {
          left: pZ,
          top: yZ,
          size: rZ,
          contract: GZ,
          badgeLeft: NZ,
          badgeTop: IZ
        }
      }(GZ, pZ) : null;
      return (0, YZ.jsxs)(yf.d, {
        level: 3,
        ref: sZ.bindMap,
        className: yZ()("SecretSantaMinimap", `State-${KZ}`, {
          WithCircle: null !== qZ
        }),
        children: [(0, YZ.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, YZ.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: uZ.map(((ZZ, fZ) => (0, YZ.jsxs)("div", {
            className: yZ()("SecretSantaDistrict", `District-${ZZ}`, {
              Target: fZ === vZ
            }),
            "data-district": fZ,
            children: [(0, YZ.jsx)(yf.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, YZ.jsx)(RZ.d, {
                name: uf(ZZ)
              })
            }), (0, YZ.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: CZ(`secretSantaHud:district_${ZZ}`)
            }), "greatTree" === ZZ && (0, YZ.jsx)(lf, {
              on: NZ
            })]
          }, ZZ)))
        }), vZ >= 0 && (0, YZ.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: wf(vZ),
          children: [(0, YZ.jsx)("div", {
            ref: sZ.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, YZ.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, rZ)]
        }), gZ.map((ZZ => (0, YZ.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: wf(ZZ),
          "aria-label": CZ("secretSantaHud:santaArea"),
          children: (0, YZ.jsx)(yf.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, YZ.jsx)(RZ.d, {
              name: Cf
            })
          })
        }, ZZ))), qZ && (0, YZ.jsxs)("div", {
          ref: sZ.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, YZ.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${qZ.left}%`,
              top: `${qZ.top}%`,
              width: `${qZ.size}%`,
              height: `${qZ.size}%`
            }
          }, qZ.contract), (0, YZ.jsx)(yf.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${qZ.badgeLeft}%`,
              top: `${qZ.badgeTop}%`
            },
            children: (0, YZ.jsx)(RZ.d, {
              name: If
            })
          }, `badge-${qZ.contract}`)]
        }), (0, YZ.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, YZ.jsx)("div", {
            ref: sZ.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, YZ.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, YZ.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, YZ.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, YZ.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === KZ && (0, YZ.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, YZ.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, YZ.jsx)(RZ.d, {
              name: "snowflake"
            })
          }), (0, YZ.jsx)("span", {
            className: "SmallTextBold",
            children: CZ("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function wf(ZZ) {
      const [fZ, QZ] = oZ(ZZ);
      return {
        left: `${fZ}%`,
        top: `${QZ}%`
      }
    }

    function jf(ZZ) {
      return Math.min(91, Math.max(9, ZZ))
    }

    function Bf(ZZ) {
      let {
        bells: fZ
      } = ZZ;
      return (0, YZ.jsx)("div", {
        className: yZ()("SecretSantaFrost", `Bells-${fZ}`),
        "aria-hidden": "true",
        children: (0, YZ.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function ZQ(ZZ) {
      let {
        bells: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)();
      return (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${fZ}`),
        children: [(0, YZ.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, YZ.jsx)(RZ.d, {
            name: "bell"
          })
        }), " ", QZ(2 === fZ ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const fQ = [],
      QQ = [qf, Ff, Pf, Df];

    function aQ(ZZ) {
      var fZ, QZ;
      let {
        controller: aZ
      } = ZZ;
      const sZ = (0, KZ.k)(tZ, aZ.getView());
      return (0, YZ.jsxs)(YZ.Fragment, {
        children: [sZ.shown && (0, YZ.jsx)(Bf, {
          bells: sZ.bells
        }), (0, YZ.jsx)("div", {
          ref: aZ.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, YZ.jsx)(Nf, {
          controller: aZ,
          naughtyEndsAt: sZ.naughtyEndsAt
        }), sZ.shown && (0, YZ.jsxs)(YZ.Fragment, {
          children: [(0, YZ.jsx)(NQ, {
            controller: aZ,
            status: sZ.status,
            endsAt: sZ.endsAt,
            bells: sZ.bells,
            treeLitAt: sZ.treeLitAt,
            rush: sZ.rush,
            rushBannerAt: sZ.rushBannerAt
          }), (0, YZ.jsx)(sQ, {
            controller: aZ,
            market: sZ.market,
            hint: sZ.hint,
            pulse: sZ.pulse,
            treeLightsOn: 0 !== sZ.treeLitAt,
            rush: sZ.rush,
            santaDistricts: null !== (fZ = null === (QZ = sZ.status) || void 0 === QZ ? void 0 : QZ.santaStatusSantaDistricts) && void 0 !== fZ ? fZ : fQ
          }), (0, YZ.jsx)(sf.e, {
            children: (0, YZ.jsx)(df, {
              controller: aZ,
              market: sZ.market,
              hint: sZ.hint,
              nextHintAt: sZ.nextHintAt,
              pulse: sZ.pulse,
              rush: sZ.rush
            })
          })]
        })]
      })
    }

    function sQ(ZZ) {
      let {
        controller: fZ,
        market: QZ,
        hint: aZ,
        pulse: GZ,
        treeLightsOn: pZ,
        rush: rZ,
        santaDistricts: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, IZ.J)(), [CZ, KZ] = (0, sZ.useState)(null);
      (0, lZ.r)(CZ, GQ);
      const vZ = rZ ? NZ : fQ;
      return (0, YZ.jsx)("div", {
        ref: KZ,
        className: yZ()("SecretSantaMapPanel", {
          WithLegendRoom: rZ
        }),
        children: (0, YZ.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, YZ.jsx)(xf, {
            controller: fZ,
            market: QZ,
            hint: aZ,
            pulse: GZ,
            treeLightsOn: pZ,
            santaDistricts: vZ
          }), rZ && (0, YZ.jsxs)(yf.d, {
            level: 3,
            surface: "hud",
            className: yZ()("SecretSantaMapLegend", {
              Empty: 0 === vZ.length
            }),
            children: [(0, YZ.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, YZ.jsx)(RZ.d, {
                name: Cf
              })
            }), (0, YZ.jsx)("span", {
              children: gZ("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function GQ(ZZ) {
      const fZ = () => {
        const fZ = ZZ.getBoundingClientRect();
        let QZ = 0;
        for (const ZZ of rQ()) ZZ.left < fZ.right && ZZ.right > fZ.left && (QZ = Math.max(QZ, ZZ.bottom));
        const aZ = (0, lZ.j)(fZ.left, fZ.right, QZ);
        pQ(ZZ, "--ss-map-top", QZ + 6), pQ(ZZ, "--ss-map-bottom", null === aZ ? null : (0, lZ.h)(ZZ) - aZ + 6)
      };
      fZ();
      const QZ = yQ(fZ);
      return {
        layout: fZ,
        clear: () => {
          QZ(), ZZ.style.removeProperty("--ss-map-top"), ZZ.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function pQ(ZZ, fZ, QZ) {
      const aZ = null === QZ ? "" : `${Math.ceil(QZ)}px`;
      ZZ.style.getPropertyValue(fZ) !== aZ && ZZ.style.setProperty(fZ, aZ)
    }

    function yQ(ZZ) {
      const fZ = document.querySelector(`.${Gf.D}`),
        QZ = new ResizeObserver(ZZ);
      for (const GZ of [document.querySelector(Gf.z), fZ]) GZ && QZ.observe(GZ);
      const aZ = new MutationObserver(ZZ),
        sZ = null === fZ || void 0 === fZ ? void 0 : fZ.querySelector(".TopRightElementsRight");
      return sZ && aZ.observe(sZ, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        QZ.disconnect(), aZ.disconnect()
      }
    }

    function rQ() {
      const ZZ = `.${Gf.D}`,
        fZ = document.querySelectorAll(`${Gf.z}, ${ZZ} .TopRightIcon, ${ZZ} .CondensedSocialBarInner`);
      return Array.from(fZ, (ZZ => ZZ.getBoundingClientRect())).filter((ZZ => ZZ.width > 0 && ZZ.height > 0))
    }
    const NQ = (0, sZ.memo)((function(ZZ) {
      let {
        controller: fZ,
        status: QZ,
        endsAt: aZ,
        bells: GZ,
        treeLitAt: pZ,
        rush: yZ,
        rushBannerAt: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, IZ.J)(), [gZ, CZ] = (0, sZ.useState)(null);
      return function(ZZ) {
        (0, sZ.useLayoutEffect)((() => {
          if (!ZZ) return;
          const fZ = document.documentElement;
          let QZ = 0,
            aZ = window.innerWidth;
          const sZ = () => {
              ZZ.style.removeProperty("top");
              const aZ = rQ(),
                sZ = Array.from(ZZ.children).filter((ZZ => ZZ instanceof HTMLElement && !QQ.some((fZ => ZZ.classList.contains(fZ))))),
                GZ = ZZ.getBoundingClientRect(),
                pZ = ZZ => {
                  const fZ = GZ.left + ZZ.offsetLeft,
                    QZ = GZ.top + ZZ.offsetTop;
                  return {
                    left: fZ,
                    right: fZ + ZZ.offsetWidth,
                    top: QZ,
                    bottom: QZ + ZZ.offsetHeight
                  }
                },
                yZ = sZ.map(pZ);
              let rZ = 0;
              for (let ZZ = 0; ZZ < aZ.length; ZZ++) {
                let ZZ = rZ;
                for (const fZ of yZ)
                  for (const QZ of aZ) {
                    fZ.left < QZ.right + Gf.u && fZ.right > QZ.left - Gf.u && fZ.top + rZ < QZ.bottom + 4 && fZ.bottom + rZ > QZ.top && (ZZ = Math.max(ZZ, Math.ceil(QZ.bottom + 4 - fZ.top)))
                  }
                if (ZZ === rZ) break;
                rZ = ZZ
              }
              rZ > 0 && (ZZ.style.top = `${ZZ.getBoundingClientRect().top+rZ}px`);
              const NZ = ZZ.querySelector(`:scope > .${Df}`),
                gZ = Math.max(0, ...[...yZ, ...NZ ? [pZ(NZ)] : []].map((ZZ => ZZ.bottom - GZ.top)));
              (0, pf.r)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (QZ = Math.max(QZ, Math.ceil(ZZ.getBoundingClientRect().top + gZ)), fZ.style.setProperty("--ss-top-bar-bottom", `${QZ}px`))
            },
            GZ = () => {
              window.innerWidth !== aZ && (aZ = window.innerWidth, QZ = 0), sZ()
            };
          sZ();
          const pZ = new ResizeObserver(sZ);
          pZ.observe(ZZ);
          const yZ = yQ(sZ),
            rZ = new MutationObserver((ZZ => {
              ZZ.some((ZZ => {
                const fZ = ZZ.target instanceof Element ? ZZ.target : ZZ.target.parentElement;
                return !(null !== fZ && void 0 !== fZ && fZ.closest(".SecretSantaClock"))
              })) && sZ()
            }));
          rZ.observe(ZZ, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const NZ = new MutationObserver((ZZ => {
              ZZ.some((ZZ => ZZ.target instanceof Element && ZZ.target.classList.contains("Chat"))) && sZ()
            })),
            gZ = document.querySelector(".TopLeftElements");
          return gZ && NZ.observe(gZ, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", GZ), () => {
            pZ.disconnect(), yZ(), rZ.disconnect(), NZ.disconnect(), window.removeEventListener("resize", GZ), fZ.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ZZ])
      }(gZ), (0, YZ.jsxs)("div", {
        ref: CZ,
        className: "SecretSantaTop",
        children: [(0, YZ.jsxs)(yf.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, YZ.jsx)(gQ, {
            endsAt: aZ,
            rush: yZ
          }), QZ && (0, YZ.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, YZ.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, YZ.jsx)(RZ.d, {
                name: "star"
              }), " ", QZ.santaStatusPoints]
            }, QZ.santaStatusPoints), (0, YZ.jsx)("span", {
              className: "SecretSantaRank",
              children: NZ("secretSantaHud:rank", {
                rank: QZ.santaStatusRank,
                players: QZ.santaStatusPlayers
              })
            })]
          })]
        }), QZ && (0, YZ.jsx)(IQ, {
          status: QZ,
          bells: GZ,
          treeLitAt: pZ
        }), (0, YZ.jsx)(Yf, {
          controller: fZ
        }), (0, YZ.jsx)(hf, {
          controller: fZ
        }), (0, YZ.jsx)(Rf, {
          shownAt: rZ
        }), (0, YZ.jsx)(Uf, {
          controller: fZ
        })]
      })
    }));

    function gQ(ZZ) {
      let {
        endsAt: fZ,
        rush: QZ
      } = ZZ;
      const aZ = (0, rf.h)(fZ);
      return 0 === fZ ? (0, YZ.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, YZ.jsxs)("span", {
        className: yZ()("SecretSantaClock", {
          Rush: QZ,
          Urgent: aZ <= 30
        }),
        children: [(0, YZ.jsx)(RZ.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, YZ.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, rf.d)(aZ)
        }, QZ ? aZ : void 0)]
      })
    }
    const IQ = (0, sZ.memo)((function(ZZ) {
      let {
        status: fZ,
        bells: QZ,
        treeLitAt: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)(), GZ = Math.min(2, Math.max(0, fZ.santaStatusHunters)), pZ = fZ.santaStatusScarf, yZ = (0, YZ.jsx)(ef, {
        scarf: pZ,
        hat: fZ.santaStatusHat
      });
      let rZ = (0, YZ.jsx)("span", {
        children: Mf(sZ("secretSantaHud:youWearLook", {
          look: Jf
        }), yZ)
      });
      if (fZ.santaStatusKnown) {
        const ZZ = fZ.santaStatusHatKnown ? Mf(sZ("secretSantaHud:spottedLook", {
          look: Jf
        }), yZ) : Mf(sZ("secretSantaHud:spottedScarf", {
          scarf: Jf
        }), (0, YZ.jsx)(Af, {
          scarf: pZ
        }));
        rZ = (0, YZ.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, YZ.jsx)(RZ.d, {
            name: "eye"
          }), " ", ZZ]
        })
      }
      let NZ = null;
      return 0 !== aZ ? NZ = (0, YZ.jsx)(mf, {
        litAt: aZ,
        hunters: GZ
      }) : 0 !== QZ ? NZ = (0, YZ.jsx)(ZQ, {
        bells: QZ
      }) : GZ > 0 && (NZ = (0, YZ.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, YZ.jsx)(RZ.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", sZ(1 === GZ ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, YZ.jsxs)(yf.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [NZ, rZ]
      }, GZ)
    }));
    var CQ = QZ(3988);
    const KQ = [226, 36, 52],
      vQ = [246, 250, 255],
      uQ = [168, 214, 255],
      qQ = [24, 24, 28],
      zQ = [44, 44, 50],
      hQ = [112, 112, 122],
      oQ = [255, 112, 36];

    function nQ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ZZ[0], ZZ[1], ZZ[2], QZ],
        maxColor: [fZ[0], fZ[1], fZ[2], QZ]
      }, {
        timeFraction: 1,
        minColor: [ZZ[0], ZZ[1], ZZ[2], 0],
        maxColor: [fZ[0], fZ[1], fZ[2], 0]
      }]
    }

    function JQ(ZZ, fZ, QZ) {
      let [aZ, sZ, GZ] = ZZ;
      return {
        pos1: [aZ - fZ, sZ, GZ - fZ],
        pos2: [aZ + fZ, sZ + QZ, GZ + fZ]
      }
    }

    function cQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const QZ = .45 * fZ;
      return [{
        texture: "square_particle",
        ...JQ(ZZ, QZ, 1.4 * fZ),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * fZ,
        maxSize: .34 * fZ,
        manualEmitCount: Math.round(26 * fZ),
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
        colorGradients: nQ(zQ, hQ, .95),
        hideDist: 48,
        blendMode: CQ.d.Standard
      }, {
        texture: "square_particle",
        ...JQ(ZZ, .6 * QZ, 1.2 * fZ),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * fZ),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [qQ[0], qQ[1], qQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [qQ[0], qQ[1], qQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: CQ.d.Standard
      }, {
        texture: "glint",
        ...JQ(ZZ, .7 * QZ, 1.2 * fZ),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * fZ),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: nQ(oQ, KQ),
        hideDist: 48,
        blendMode: CQ.d.Add
      }]
    }

    function bQ(ZZ, fZ) {
      return {
        texture: "glint",
        ...JQ(ZZ, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: fZ,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: nQ(vQ, uQ),
        hideDist: 16,
        blendMode: CQ.d.Add
      }
    }
    var AQ = QZ(116);
    const WQ = "harp_pling",
      SQ = "cloth1",
      LQ = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      eQ = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      MQ = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      XQ = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      dQ = "keysJingle",
      EQ = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      tQ = [.6, 1.35],
      iQ = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function HQ(ZZ, fZ) {
      return 1 === fZ ? ZZ : {
        ...ZZ,
        manualEmitCount: Math.max(1, Math.round(ZZ.manualEmitCount * fZ))
      }
    }
    class PQ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, AQ.isMobile)() ? .6 : 1, ZZ.preloadSounds([WQ, dQ, SQ])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ZZ) {
        const fZ = this.hint;
        this.hint = ZZ, "none" !== ZZ.santaHintState && (fZ && fZ.santaHintContract === ZZ.santaHintContract ? null === fZ.santaHintScarf && null !== ZZ.santaHintScarf ? this.play(eQ) : null === fZ.santaHintHat && null !== ZZ.santaHintHat && this.play(MQ) : this.play(LQ))
      }
      receiveStatus(ZZ) {
        (ZZ.santaStatusKnown && !this.spotted || ZZ.santaStatusHatKnown && !this.hatSpotted) && this.play(XQ), this.spotted = ZZ.santaStatusKnown, this.hatSpotted = ZZ.santaStatusHatKnown;
        const fZ = !0 === ZZ.santaStatusRush;
        if (fZ !== this.rush) {
          if (this.rush = fZ, fZ) {
            const [ZZ, fZ] = tQ;
            this.api.playSound(this.localPlayerId, dQ, ZZ, fZ), this.play(iQ)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, SQ, .5, 1.2)
      }
      setBells(ZZ) {
        this.bells = ZZ;
        const fZ = EQ[ZZ],
          [QZ, aZ] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ZZ, sZ) => {
          var GZ;
          const [pZ, yZ] = null !== (GZ = fZ[sZ]) && void 0 !== GZ ? GZ : [0, 1], rZ = Math.min(1, pZ * QZ), NZ = yZ * aZ;
          var gZ;
          (0 === rZ && ZZ.target > 0 && ZZ.sound && this.stopLater(ZZ), ZZ.target = rZ, rZ > 0 && NZ !== ZZ.rate) && (ZZ.rate = NZ, null === (gZ = ZZ.sound) || void 0 === gZ || gZ.rate(NZ))
        }))
      }
      receiveFx(ZZ) {
        let {
          santaFxKind: fZ,
          santaFxAt: QZ
        } = ZZ;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === fZ) QZ && this.burst(cQ(QZ));
          else if ("toTunnel" === fZ) this.later(300, (() => {
          const [ZZ, fZ, QZ] = this.ahead();
          this.burst([bQ([ZZ, fZ - 1, QZ], 36)])
        }));
        else {
          const [ZZ, fZ, QZ] = this.ahead();
          this.burst(cQ([ZZ, fZ - .6, QZ], .8))
        }
      }
      frame(ZZ) {
        const {
          cameraPosition: fZ,
          cameraDirection: QZ
        } = ZZ;
        this.camera[0] = fZ[0], this.camera[1] = fZ[1], this.camera[2] = fZ[2], this.look[0] = QZ[0], this.look[1] = QZ[1], this.look[2] = QZ[2];
        const aZ = performance.now(),
          sZ = Math.min(.1, (aZ - (this.lastFrameAt || aZ)) / 1e3);
        this.lastFrameAt = aZ;
        for (const pZ of this.layers) {
          if (0 === pZ.volume && 0 === pZ.target && !pZ.sound) continue;
          pZ.target > 0 && !pZ.sound && (pZ.sound = this.api.playSound(this.localPlayerId, dQ, 0, pZ.rate, void 0, !0));
          const ZZ = (pZ.target > pZ.volume ? 3 : 1.2) * sZ;
          var GZ;
          if (pZ.volume = pZ.target > pZ.volume ? Math.min(pZ.target, pZ.volume + ZZ) : Math.max(pZ.target, pZ.volume - ZZ), pZ.volume <= 0 && 0 === pZ.target) this.silence(pZ);
          else null === (GZ = pZ.sound) || void 0 === GZ || GZ.setRelativeVolume(pZ.volume)
        }
      }
      dispose() {
        for (const ZZ of this.timers) window.clearTimeout(ZZ);
        this.timers.clear();
        for (const ZZ of this.layers) ZZ.target = 0, this.silence(ZZ)
      }
      silence(ZZ) {
        var fZ;
        null === (fZ = ZZ.sound) || void 0 === fZ || fZ.stop(), ZZ.sound = null, ZZ.volume = 0
      }
      stopLater(ZZ) {
        const fZ = ZZ.sound,
          QZ = window.setTimeout((() => {
            this.timers.delete(QZ), ZZ.sound === fZ && 0 === ZZ.target && this.silence(ZZ)
          }), ZZ.volume / 1.2 * 1e3 + 150);
        this.timers.add(QZ)
      }
      ahead() {
        const [ZZ, fZ, QZ] = this.camera, [aZ, sZ, GZ] = this.look;
        return [ZZ + 1.8 * aZ, fZ + 1.8 * sZ - .35, QZ + 1.8 * GZ]
      }
      later(ZZ, fZ) {
        const QZ = window.setTimeout((() => {
          this.timers.delete(QZ), fZ()
        }), ZZ);
        this.timers.add(QZ)
      }
      play(ZZ) {
        for (const [fZ, QZ, aZ] of ZZ) 0 === fZ ? this.api.playSound(this.localPlayerId, WQ, QZ, aZ) : this.later(fZ, (() => {
          this.api.playSound(this.localPlayerId, WQ, QZ, aZ)
        }))
      }
      burst(ZZ) {
        for (const fZ of ZZ) this.api.playParticleEffect(HQ(fZ, this.particleShare))
      }
    }
    class UQ {
      constructor(ZZ) {
        this.api = ZZ, this.wait = null
      }
      zC(ZZ) {
        const fZ = performance.now();
        this.wait = {
          min: ZZ.santaFlyoverMin,
          max: ZZ.santaFlyoverMax,
          start: ZZ.santaFlyoverStart,
          until: fZ + ZZ.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: fZ
        }
      }
      frame(ZZ) {
        const fZ = this.wait;
        if (!fZ) return;
        const QZ = performance.now(),
          aZ = QZ - fZ.lastFrameAt;
        fZ.lastFrameAt = QZ, QZ > fZ.until ? this.wait = null : null !== fZ.loadedAt ? (fZ.settledFrames = aZ <= 60 ? fZ.settledFrames + 1 : 0, fZ.settledFrames >= 6 && QZ - fZ.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ZZ && this.isLoaded(fZ, ZZ) && (fZ.loadedAt = QZ)
      }
      isLoaded(ZZ, fZ) {
        let {
          min: QZ,
          max: aZ,
          start: sZ
        } = ZZ;
        if (fZ[0] < QZ[0] || fZ[0] > aZ[0] || fZ[2] < QZ[2] || fZ[2] > aZ[2]) return !1;
        const GZ = BZ.h.IC,
          pZ = ZZ => ZZ.map((ZZ => Math.floor(ZZ / GZ))),
          yZ = [pZ(fZ), pZ(sZ)],
          [rZ, NZ] = [pZ(QZ), pZ(aZ)];
        for (let gZ = rZ[0]; gZ <= NZ[0]; gZ++)
          for (let ZZ = rZ[1]; ZZ <= NZ[1]; ZZ++)
            for (let fZ = rZ[2]; fZ <= NZ[2]; fZ++) {
              if (yZ.some((QZ => {
                  let [aZ, sZ, GZ] = QZ;
                  return (gZ - aZ) ** 2 + (ZZ - sZ) ** 2 + (fZ - GZ) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(gZ * GZ, ZZ * GZ, fZ * GZ)) return !1
            }
        return !0
      }
    }
    var kQ = QZ(1614);
    class VQ {
      constructor(ZZ) {
        this.api = ZZ, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var ZZ, fZ, QZ;
        const aZ = (0, kQ.ub)().gameRender(),
          sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.backing) && void 0 !== ZZ ? ZZ : null === aZ || void 0 === aZ ? void 0 : aZ.canvas,
          GZ = null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.width) && void 0 !== fZ ? fZ : 0,
          pZ = null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.height) && void 0 !== QZ ? QZ : 0;
        if (GZ <= 0 || pZ <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const yZ = window.innerWidth / window.innerHeight,
          rZ = function(ZZ, fZ) {
            const QZ = Math.max(ZZ, fZ);
            return QZ < 1400 ? Math.pow(1400 / QZ, .45) : 1
          }(GZ, pZ),
          NZ = this.sent;
        if (NZ && Math.abs(yZ / NZ.aspect - 1) < .02 && Math.abs(rZ / NZ.tagScale - 1) < .02) return;
        this.sent = {
          aspect: yZ,
          tagScale: rZ
        };
        const gZ = {
          santaViewAspect: yZ,
          santaTagScale: rZ
        };
        this.api.sendMessageToServer("secretSantaView", gZ)
      }
    }
    var DQ = QZ(66547),
      YQ = QZ(66555),
      OQ = QZ(42858);
    const FQ = [{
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
      TQ = (0, sZ.memo)((function() {
        const {
          t: ZZ
        } = (0, IZ.J)();
        return (0, YZ.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [FQ.map((fZ => {
            let {
              icon: QZ,
              title: aZ,
              line: sZ,
              points: GZ
            } = fZ;
            return (0, YZ.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, YZ.jsx)(yf.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, YZ.jsx)(RZ.d, {
                  name: QZ
                })
              }), (0, YZ.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, YZ.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ZZ(aZ)
                }), (0, YZ.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ZZ(sZ, {
                    points: GZ
                  })
                })]
              })]
            }, aZ)
          })), (0, YZ.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, YZ.jsx)(RZ.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, YZ.jsx)("span", {
              children: ZZ("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      RQ = "secretSantaIntroShown";
    class mQ {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ZZ => {
          this.element = ZZ, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ZZ) {
        this.armedUntil = performance.now() + ZZ + 3e3
      }
      close() {
        const ZZ = performance.now();
        this.closable(ZZ) && this.fadeOut(ZZ, 1)
      }
      frame(ZZ) {
        const fZ = performance.now(),
          QZ = this.snowAlpha(fZ);
        if ("off" === this.stage) {
          if (!(QZ >= 1 && (!ZZ || fZ < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", fZ)
        }
        const aZ = Math.min(1, (fZ - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (QZ >= 1) return void this.draw(aZ);
          if (!(fZ < this.armedUntil)) return QZ > 0 ? void this.draw(aZ * QZ) : (this.setStage("off", fZ), void this.draw(0));
          this.armedUntil = 0, this.startIntro(fZ, aZ)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(fZ)), this.snowCleared ||= QZ <= 0, !(fZ >= this.introUntil || this.snowCleared && QZ > 0)) return void this.draw(aZ);
          this.fadeOut(fZ, this.drawn)
        }
        const sZ = this.outFrom * (1 - (fZ - this.stageAt) / 200);
        sZ <= 0 && this.setStage("off", fZ), this.draw(Math.max(0, sZ))
      }
      closable(ZZ) {
        return "intro" === this.stage && ZZ - this.stageAt >= 1e3
      }
      setStage(ZZ, fZ) {
        this.stage = ZZ, this.stageAt = fZ, this.drawClosable(!1)
      }
      startIntro(ZZ, fZ) {
        const QZ = this.introCount();
        gZ.j.setItem(RQ, QZ + 1), this.introUntil = ZZ + (QZ < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ZZ), this.stageAt = ZZ - 300 * fZ
      }
      fadeOut(ZZ, fZ) {
        this.outFrom = Math.max(0, fZ), this.setStage("out", ZZ)
      }
      introCount() {
        var ZZ;
        return null !== (ZZ = gZ.j.getItem(RQ)) && void 0 !== ZZ ? ZZ : 0
      }
      snowAlpha(ZZ) {
        var fZ, QZ, aZ, sZ;
        (null === (fZ = this.fade) || void 0 === fZ || !fZ.isConnected) && ZZ - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ZZ, this.fade = document.querySelector(`[${OQ.b}]`));
        const GZ = null === (QZ = this.fade) || void 0 === QZ ? void 0 : QZ.style;
        if (!GZ || "none" === GZ.display) return 0;
        const pZ = null !== (aZ = null === (sZ = GZ.backgroundColor.match(/\d+/g)) || void 0 === sZ ? void 0 : sZ.slice(0, 3).map(Number)) && void 0 !== aZ ? aZ : [];
        return 3 === pZ.length && pZ.every((ZZ => ZZ >= 200)) && Number(GZ.opacity) || 0
      }
      draw(ZZ) {
        const fZ = Math.round(100 * ZZ) / 100;
        this.element && fZ !== this.drawn && (this.drawn = fZ, this.element.style.opacity = String(fZ), this.element.style.display = fZ > 0 ? "flex" : "none")
      }
      drawClosable(ZZ) {
        this.element && ZZ !== this.drawnClosable && (this.drawnClosable = ZZ, this.element.classList.toggle("Closable", ZZ))
      }
    }
    const lQ = (0, sZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, IZ.J)(), {
          isTouchScreen: aZ
        } = (0, rZ.p)(["isTouchScreen"]), GZ = (0, NZ.w)();
        return (0, sZ.useEffect)((() => {
          const ZZ = () => {
            fZ.close()
          };
          return window.addEventListener("pointerdown", ZZ, !0), () => {
            window.removeEventListener("pointerdown", ZZ, !0)
          }
        }), [fZ]), (0, YZ.jsx)("div", {
          ref: fZ.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, YZ.jsxs)(yf.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, YZ.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, YZ.jsx)(RZ.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), QZ("secretSantaHud:titleName")]
            }), (0, YZ.jsx)(TQ, {}), !GZ && (0, YZ.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, YZ.jsx)(RZ.d, {
                name: aZ ? "hand-back-point-up" : "computer-mouse"
              }), QZ(aZ ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      xQ = "SecretSantaMode";

    function wQ(ZZ) {
      document.body.classList.toggle("SecretSantaPodium", ZZ)
    }
    const jQ = function(ZZ, fZ, QZ, aZ) {
      let {
        localPlayerId: pZ
      } = aZ;
      const yZ = new VZ((() => {
          var ZZ;
          null === (ZZ = CZ) || void 0 === ZZ || ZZ.wrapStarted()
        })),
        rZ = new mQ,
        NZ = [0, 0, 0];
      let gZ = null,
        IZ = null,
        CZ = null,
        KZ = null,
        vZ = null,
        uZ = null,
        qZ = null,
        zZ = null;
      const hZ = ZZ => {
          gZ && null !== ZZ && ZZ !== pZ && !zZ && (zZ = {
            target: ZZ,
            at: performance.now(),
            first: null
          })
        },
        oZ = (ZZ, fZ) => {
          zZ = null, yZ.pressGift(ZZ.at, fZ)
        },
        nZ = (ZZ, fZ, QZ) => {
          const aZ = [0, 0, 0];
          QZ && ZZ.readDrawnPosition(fZ.target, aZ) ? fZ.first ? oZ(fZ, function(ZZ, fZ, QZ, aZ) {
            const sZ = QZ[0] - ZZ[0],
              GZ = QZ[1] - ZZ[1],
              pZ = QZ[2] - ZZ[2],
              yZ = Math.hypot(sZ, GZ, pZ);
            return 0 === yZ || aZ <= 0 ? {
              distance: yZ,
              awaySpeed: 0
            } : {
              distance: yZ,
              awaySpeed: (sZ * (QZ[0] - fZ[0]) + GZ * (QZ[1] - fZ[1]) + pZ * (QZ[2] - fZ[2])) / yZ / aZ
            }
          }(QZ, fZ.first.pos, aZ, (performance.now() - fZ.first.at) / 1e3)) : fZ.first = {
            pos: aZ,
            at: performance.now()
          } : oZ(fZ, null)
        };
      return {
        onCreate: ZZ => {
          gZ = ZZ, document.body.classList.add(xQ), CZ = new PQ(ZZ, pZ), KZ = new DQ.c(ZZ, YQ.f), vZ = new UQ(ZZ), uZ = new VQ(ZZ);
          const fZ = new af(ZZ, (fZ => {
            const QZ = {
              santaGiveTarget: fZ
            };
            ZZ.sendMessageToServer("secretSantaGive", QZ), hZ(fZ)
          }));
          qZ = fZ, IZ = (0, GZ.J)((0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(aQ, {
            controller: yZ
          }), (0, sZ.createElement)(wZ, {
            controller: yZ,
            aim: fZ
          }), (0, sZ.createElement)(FZ, {
            controller: yZ
          }), (0, sZ.createElement)(lQ, {
            controller: rZ
          })))
        },
        onClose: () => {
          var ZZ, fZ, QZ, aZ, sZ;
          document.body.classList.remove(xQ), wQ(!1), null === (ZZ = IZ) || void 0 === ZZ || ZZ(), IZ = null, yZ.dispose(), null === (fZ = CZ) || void 0 === fZ || fZ.dispose(), CZ = null, null === (QZ = KZ) || void 0 === QZ || QZ.dispose(), KZ = null, vZ = null, null === (aZ = uZ) || void 0 === aZ || aZ.dispose(), uZ = null, null === (sZ = qZ) || void 0 === sZ || sZ.dispose(), qZ = null, gZ = null
        },
        onPlayerAltAction: (ZZ, fZ, QZ, aZ, sZ, GZ) => {
          hZ(GZ)
        },
        onPlayerAttackEntity: (ZZ, fZ) => {
          hZ(fZ)
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ, aZ, sZ, GZ, IZ;
          const uZ = null !== (QZ = gZ) && void 0 !== QZ && QZ.readDrawnPosition(pZ, NZ) ? NZ : null;
          zZ && gZ && nZ(gZ, zZ, uZ), null === (aZ = qZ) || void 0 === aZ || aZ.frame(fZ, uZ, yZ.getView().naughtyEndsAt > performance.now()), yZ.frame(fZ.cameraHeading, uZ), null === (sZ = CZ) || void 0 === sZ || sZ.frame(fZ), null === (GZ = KZ) || void 0 === GZ || GZ.onAfterRender(fZ.cameraPosition), null === (IZ = vZ) || void 0 === IZ || IZ.frame(uZ), rZ.frame(yZ.getView().shown)
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          var QZ;
          if ("secretSantaHint" === ZZ) yZ.receiveHint(fZ), null === (QZ = CZ) || void 0 === QZ || QZ.receiveHint(fZ);
          else if ("secretSantaStatus" === ZZ) {
            var aZ;
            yZ.receiveStatus(fZ), null === (aZ = CZ) || void 0 === aZ || aZ.receiveStatus(fZ)
          } else if ("secretSantaWrap" === ZZ) {
            zZ && oZ(zZ, null);
            const {
              santaWrapMs: ZZ,
              santaWrapDone: QZ
            } = fZ;
            yZ.receiveWrap(ZZ, QZ)
          } else if ("secretSantaMarket" === ZZ) {
            var sZ;
            null === (sZ = CZ) || void 0 === sZ || sZ.reset(), yZ.receiveMarket(fZ)
          } else if ("secretSantaBells" === ZZ) {
            var GZ;
            const {
              santaBellsLevel: ZZ
            } = fZ;
            yZ.receiveBells(ZZ), null === (GZ = CZ) || void 0 === GZ || GZ.setBells(ZZ)
          } else if ("secretSantaFx" === ZZ) {
            var pZ;
            const ZZ = fZ;
            "toTunnel" === ZZ.santaFxKind && yZ.snowBlink(), null === (pZ = CZ) || void 0 === pZ || pZ.receiveFx(ZZ)
          } else if ("secretSantaTip" === ZZ) yZ.tips.zC(fZ.santaTipMoment);
          else if ("secretSantaFlyover" === ZZ) {
            var NZ, IZ;
            if (null === (NZ = vZ) || void 0 === NZ || NZ.zC(fZ), rZ.receiveFlyover(fZ.santaFlyoverWaitMs), rZ.isFirstMatches()) null === (IZ = gZ) || void 0 === IZ || IZ.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ZZ) {
            const {
              santaPodiumShown: ZZ
            } = fZ;
            var KZ;
            if (wQ(ZZ), !ZZ) null === (KZ = uZ) || void 0 === KZ || KZ.resend()
          }
        }
      }
    }
  },
  66694: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => sZ
    });
    var aZ = QZ(167);
    const sZ = (0, aZ.zb)([0, 0, -1]),
      GZ = [{
        name: "S",
        bearing: (0, aZ.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, aZ.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sZ
      }, {
        name: "W",
        bearing: (0, aZ.zb)([1, 0, 0])
      }]
  },
  66703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => GZ
    });
    var aZ = QZ(66694);

    function sZ(ZZ, fZ, QZ) {
      return [100 * (QZ.mapMaxX - ZZ) / (QZ.mapMaxX - QZ.mapMinX), 100 * (fZ - QZ.mapMinZ) / (QZ.mapMaxZ - QZ.mapMinZ)]
    }

    function GZ(ZZ, fZ, QZ, GZ) {
      const [pZ, yZ] = sZ(ZZ, fZ, GZ), rZ = aZ.h - QZ;
      return {
        rotation: rZ,
        transform: `rotate(${rZ}rad) translate(-${pZ}%, -${yZ}%)`
      }
    }
  },
  65973: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => yZ,
      k: () => sZ
    });
    const aZ = 1 / .6;

    function sZ(ZZ, fZ, QZ) {
      return {
        at: ZZ,
        colours: [fZ, QZ],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const GZ = {
      kind: "smokePuff"
    };

    function pZ(ZZ) {
      const [
        [fZ, QZ, aZ],
        [sZ, GZ, pZ]
      ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
        minColor: [fZ, QZ, aZ, yZ],
        maxColor: [sZ, GZ, pZ, rZ]
      }, gZ = [{
        timeFraction: 0,
        ...NZ
      }];
      return ZZ.hold && gZ.push({
        timeFraction: ZZ.hold,
        ...NZ
      }), gZ.push({
        timeFraction: 1,
        minColor: [fZ, QZ, aZ, 0],
        maxColor: [sZ, GZ, pZ, 0]
      }), gZ
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.style = ZZ, this.capacity = fZ, this.half = QZ, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (QZ === this.lastFrame) return !1;
        if (this.lastFrame = QZ, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const GZ = null !== (aZ = this.particles) && void 0 !== aZ ? aZ : this.make(ZZ, fZ, QZ);
        return GZ && (GZ.moveTo(fZ, this.half), GZ.emit(sZ)), !0
      }
      make(ZZ, fZ, QZ) {
        if (QZ - this.failedFrame < this.retryFrames && QZ >= this.failedFrame) return null;
        const sZ = ZZ.createParticles(function(ZZ, fZ) {
          var QZ, sZ;
          return {
            texture: null !== (QZ = ZZ.texture) && void 0 !== QZ ? QZ : ZZ.soft ? GZ : "square_particle",
            capacity: fZ,
            minLifeTime: ZZ.life[0] / aZ,
            maxLifeTime: ZZ.life[1] / aZ,
            minEmitPower: ZZ.power[0] * aZ,
            maxEmitPower: ZZ.power[1] * aZ,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            emitRate: 0,
            gravity: [0, ZZ.lift * aZ * aZ, 0],
            dir1: [-ZZ.spread, 1, -ZZ.spread],
            dir2: [ZZ.spread, 1, ZZ.spread],
            colorGradients: ZZ.ramp ? (sZ = ZZ.ramp, sZ.map((ZZ => {
              let {
                at: fZ,
                colours: [
                  [QZ, aZ, sZ],
                  [GZ, pZ, yZ]
                ],
                alpha: rZ
              } = ZZ;
              return {
                timeFraction: fZ,
                minColor: [QZ, aZ, sZ, rZ],
                maxColor: [GZ, pZ, yZ, rZ]
              }
            }))) : pZ(ZZ),
            blendMode: ZZ.blendMode,
            shrinkFrom: ZZ.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: fZ,
          half: this.half
        });
        return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66547: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(116);
    class sZ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.style = fZ, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, aZ.isMobile)() ? fZ.touch : fZ.desktop;
        const {
          half: QZ,
          low: sZ,
          high: GZ
        } = fZ.box;
        this.boxHalfExtents = [QZ, (GZ - sZ) / 2, QZ]
      }
      onAfterRender(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250) / 1e3;
        this.lastMs = QZ;
        const {
          half: sZ,
          low: GZ,
          high: pZ
        } = this.style.box, yZ = Math.hypot(ZZ[0] - this.last[0], ZZ[1] - this.last[1], ZZ[2] - this.last[2]) > sZ;
        if (this.last[0] = ZZ[0], this.last[1] = ZZ[1], this.last[2] = ZZ[2], yZ && this.dispose(), (yZ || QZ >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = QZ + 250, this.roofed = this.hasRoof(ZZ)), !this.api.particlesEnabled()) return void this.dispose();
        const rZ = this.tier.perS * fZ;
        if (this.roofed || rZ <= 0) return void(this.budget = 0);
        const NZ = this.at;
        let gZ;
        NZ[0] = ZZ[0], NZ[1] = ZZ[1] + (GZ + pZ) / 2, NZ[2] = ZZ[2], this.system ? (this.budget = Math.min(this.budget + rZ * aZ, rZ / 4), gZ = Math.floor(this.budget), this.budget -= gZ) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: NZ,
          half: this.boxHalfExtents
        }), gZ = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), gZ > 0 && (this.system.moveTo(NZ, this.boxHalfExtents), this.system.emit(gZ))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.system) || void 0 === ZZ || ZZ.dispose(), this.system = null
      }
      hasRoof(ZZ) {
        let [fZ, QZ, aZ] = ZZ;
        const sZ = Math.floor(fZ),
          GZ = Math.floor(aZ);
        let pZ = 0;
        for (let yZ = Math.floor(QZ) + 1; yZ <= Math.floor(QZ) + this.style.box.high; yZ++)
          if (pZ = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sZ, yZ, GZ)) ? pZ + 1 : 0, pZ >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66555: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      f: () => rZ
    });
    var aZ = QZ(3988),
      sZ = QZ(65973);

    function GZ(ZZ, fZ, QZ, aZ) {
      let [sZ, GZ, pZ] = ZZ;
      return [{
        timeFraction: 0,
        minColor: [sZ, GZ, pZ, 0]
      }, {
        timeFraction: QZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: aZ,
        minColor: [sZ, GZ, pZ, fZ]
      }, {
        timeFraction: 1,
        minColor: [sZ, GZ, pZ, 0]
      }]
    }
    const pZ = [8, 12],
      yZ = .3,
      rZ = {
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
          minLifeTime: pZ[0] / sZ.e,
          maxLifeTime: pZ[1] / sZ.e,
          minEmitPower: 1.1 * sZ.e * .8,
          maxEmitPower: 1.1 * sZ.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yZ, -1, yZ],
          colorGradients: GZ([245, 250, 255], .9, .12, .85),
          blendMode: aZ.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      NZ = [.9, 1.2],
      gZ = [.04, .1],
      IZ = {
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
          minLifeTime: NZ[0] / sZ.e,
          maxLifeTime: NZ[1] / sZ.e,
          minEmitPower: 14 * sZ.e * .9,
          maxEmitPower: 14 * sZ.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [gZ[0], -1, gZ[0]],
          dir2: [gZ[1], -1, gZ[1]],
          colorGradients: GZ([190, 210, 235], .6, .08, .9),
          blendMode: aZ.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);