export const id = 30;
export const ids = [30];
export const modules = {
  43102: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      e: () => fC,
      g: () => MC,
      i: () => SC,
      m: () => nC,
      o: () => UC,
      q: () => JC
    });
    var IC = zC(40037),
      wC = zC(5129),
      cC = zC(5138),
      gC = zC(13789),
      yC = zC(1981),
      kC = zC(3981),
      GC = zC(81),
      vC = zC(98),
      pC = zC(1449);

    function nC() {
      var CC;
      return (0, yC.g)(wC.f, (0, wC.C)()), (0, pC.jsx)(pC.Fragment, {
        children: null === (CC = (0, wC.C)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function MC(CC) {
      var FC;
      let {
        show: zC
      } = CC;
      (0, yC.g)(wC.f, (0, wC.C)());
      const kC = null === (FC = (0, wC.C)()) || void 0 === FC ? void 0 : FC.menu;
      return (0, GC.useEffect)((() => {
        var CC;
        zC || (null === kC || void 0 === kC || null === (CC = kC.onClose) || void 0 === CC || CC.call(kC), (0, cC.m)())
      }), [zC, kC]), (0, GC.useEffect)((() => zC ? (0, gC.g)(cC.q, cC.d) : void 0), [zC]), (0, pC.jsx)(IC.e, {
        showing: zC,
        globallyUniqueKey: "clientGameMenu",
        children: null === kC || void 0 === kC ? void 0 : kC.content
      })
    }
    const NC = new Map;

    function iC(CC) {
      let FC = NC.get(CC);
      return FC || (FC = new kC.e, NC.set(CC, FC)), FC
    }

    function tC(CC) {
      let {
        placement: FC = "bottom"
      } = CC;
      const zC = (0, GC.useRef)(null);
      return (0, GC.useLayoutEffect)((() => iC(FC).claim(zC.current)), [FC]), (0, pC.jsx)("div", {
        ref: zC,
        id: `clientGameHud-${FC}`,
        style: {
          display: "contents"
        }
      })
    }

    function JC(CC) {
      return (0, kC.f)(iC(CC))
    }

    function fC(CC) {
      let {
        children: FC,
        placement: zC = "bottom"
      } = CC;
      const IC = JC(zC);
      return IC ? (0, vC.createPortal)(FC, IC) : null
    }
    const UC = new kC.e;

    function SC() {
      const CC = (0, kC.f)(UC);
      return (0, pC.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === CC ? void 0 : {
          "--top-hud-floor": `${CC}px`
        },
        children: (0, pC.jsx)(tC, {
          placement: "topCentre"
        })
      })
    }
  },
  43023: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => xC,
      i: () => RC,
      k: () => OC,
      o: () => aC,
      q: () => HC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(5096),
      yC = zC(7266),
      kC = zC(37),
      GC = zC(2778),
      vC = zC(53),
      pC = zC(43029),
      nC = zC(2808),
      MC = zC(29),
      NC = zC(2719),
      iC = zC(1930),
      tC = zC(13939),
      JC = zC(2736),
      fC = zC(1598),
      UC = zC(43034),
      SC = zC(1245),
      PC = zC(40249),
      WC = zC(1449);
    const VC = 7e3;

    function aC() {
      const {
        loadingOverlayVisible: CC,
        menuStack: FC
      } = (0, MC.q)(["loadingOverlayVisible", "menuStack"]), zC = (0, yC.h)(), IC = (0, PC.d)();
      return CC || FC.length > 0 || zC || IC
    }

    function HC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC;
      const cC = (0, IC.useRef)({
        card: CC,
        ms: 0
      });
      (0, IC.useEffect)((() => {
        if (FC || null === CC) return;
        cC.current.card !== CC && (cC.current = {
          card: CC,
          ms: 0
        });
        const zC = cC.current,
          IC = performance.now(),
          gC = setTimeout((() => {
            wC.current()
          }), VC - zC.ms);
        return () => {
          clearTimeout(gC), zC.ms += performance.now() - IC
        }
      }), [FC, CC])
    }
    const RC = (0, IC.memo)((function() {
      const {
        isTouchScreen: CC
      } = (0, MC.q)(["isTouchScreen"]), FC = (0, iC.C)();
      (0, SC.o)();
      const zC = (0, gC.l)("showBasicMovementControls"),
        [wC, yC] = (0, IC.useState)("movement"),
        GC = "movement" === wC,
        vC = FC && !1 !== zC;
      (0, IC.useEffect)((() => {
        "padActions" !== wC || vC || yC("done")
      }), [wC, vC]);
      const nC = aC();
      HC("done" === wC ? null : wC, nC, (() => {
        yC("movement" === wC && (0, iC.n)() ? "padActions" : "done")
      }));
      const NC = (0, pC.j)() > 2,
        tC = (!CC || FC) && GC && !1 !== zC,
        JC = "padActions" === wC && vC,
        fC = (0, IC.useRef)(null);
      (0, UC.g)(!NC && !nC && tC, fC), (0, UC.g)(!NC && !nC && JC);
      const PC = !NC && tC;
      return (0, IC.useEffect)((() => {
        PC && !nC && kC.k.sp("controlsTutorialShown", "movement")
      }), [PC, nC]), NC ? (0, WC.jsx)(ZC, {
        showingMovementControls: !1
      }) : (0, WC.jsxs)(WC.Fragment, {
        children: [tC ? (0, WC.jsxs)("div", {
          ref: fC,
          className: cC()("ControlsTutorialDiv", {
            Covered: nC
          }),
          children: [(0, WC.jsx)(OC, {}), (0, WC.jsx)(xC, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, WC.jsx)(xC, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, JC && (0, WC.jsx)(bC, {
          covered: nC
        }), (0, WC.jsx)(ZC, {
          showingMovementControls: "done" !== wC
        })]
      })
    }));

    function OC() {
      const CC = (0, iC.C)();
      return (0, WC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WC.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), CC && (0, WC.jsx)(NC.b, {
          noaAction: "forward"
        }), !CC && (0, WC.jsxs)(WC.Fragment, {
          children: [(0, WC.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, WC.jsx)(NC.b, {
              noaAction: "forward"
            })
          }), (0, WC.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, WC.jsx)(NC.b, {
              noaAction: "left"
            }), (0, WC.jsx)(NC.b, {
              noaAction: "backward"
            }), (0, WC.jsx)(NC.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function bC(CC) {
      let {
        covered: FC
      } = CC;
      const {
        t: zC
      } = (0, fC.D)(), IC = (0, gC.l)("useInventory");
      return (0, WC.jsxs)("div", {
        className: cC()("ControlsTutorialDiv", {
          Covered: FC
        }),
        children: [(0, WC.jsx)(xC, {
          header: zC("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, WC.jsx)(xC, {
          header: zC("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== IC && (0, WC.jsx)(xC, {
          header: zC("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, WC.jsx)(xC, {
          header: zC("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function xC(CC) {
      let {
        header: FC,
        noaAction: zC
      } = CC;
      return (0, WC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, WC.jsx)("div", {
          className: "KeyHeader",
          children: FC
        }), (0, WC.jsx)(NC.b, {
          noaAction: zC
        })]
      })
    }

    function ZC(CC) {
      let {
        showingMovementControls: FC
      } = CC;
      const {
        isTouchScreen: zC
      } = (0, MC.q)(["isTouchScreen"]), wC = (0, iC.C)(), cC = (0, JC.c)("OpenShop"), yC = (0, PC.d)(), [pC, NC] = (0, IC.useState)(!1);
      HC(pC ? "shop" : null, yC, (() => {
        NC(!1)
      }));
      const fC = `SeenShopControls|${(0,nC.j)("connectedGame",(CC=>CC.gameNameWithVariation))}`,
        UC = () => (!(0, iC.n)() || null !== (0, tC.b)("OpenShop")) && !vC.k.getItem(fC) && GC.d.get("shopInfo") && !FC,
        SC = pC && !yC;
      return (0, IC.useEffect)((() => {
        SC && !vC.k.getItem(fC) && (vC.k.setItem(fC, !0), (0, iC.n)() || kC.k.sp("showShopTouchTutorial"))
      }), [SC, fC]), (0, IC.useEffect)((() => {
        const CC = kC.k.subscribe("showShopTutorial", (() => {
          UC() && NC(!0)
        }));
        return () => {
          kC.k.unsubscribe(CC)
        }
      }), [FC]), (0, gC.i)("currencyAmounts", (CC => {
        if (UC()) {
          let zC = !1;
          const IC = GC.d.get("shopInfo");
          for (const wC in IC) {
            for (const cC in IC[wC].items) {
              var FC;
              const gC = IC[wC].items[cC];
              if (void 0 !== gC.currency && CC[gC.currency] && gC.cost <= CC[gC.currency].amount && (null === (FC = gC.hidden) || void 0 === FC || !FC)) {
                zC = !0;
                break
              }
            }
            if (zC) break
          }
          zC && NC(!0)
        }
      })), !SC || wC && !cC ? null : (0, WC.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: zC && !wC ? null : (0, WC.jsx)(xC, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40249: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC
    });
    var IC = zC(2808),
      wC = zC(5607),
      cC = zC(7404);

    function gC() {
      const CC = (0, cC.o)(),
        FC = (0, IC.j)("replay", (CC => null !== CC));
      return CC || FC
    }

    function yC() {
      const CC = gC(),
        FC = (0, wC.h)(cC.j),
        zC = (0, IC.j)("connectedGame", (CC => CC.replay));
      return CC || FC || zC
    }
  },
  43088: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      f: () => NC,
      i: () => UC,
      k: () => JC,
      o: () => fC,
      r: () => tC,
      s: () => MC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(43086),
      yC = zC(37),
      kC = zC(5074),
      GC = zC(1648),
      vC = zC(7226),
      pC = zC(43093),
      nC = zC(1449);

    function MC(CC, FC) {
      const zC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => (gC.l.set(CC, zC.current, FC), () => {
        gC.l.set(CC, null)
      })), [CC, FC]), zC
    }
    const NC = {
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
      iC = (0, IC.forwardRef)((function(CC, FC) {
        let {
          slot: zC,
          canvasZone: wC = !1,
          lit: gC = !1,
          label: kC,
          className: GC,
          children: pC,
          ...MC
        } = CC;
        return (0, IC.useEffect)((() => (yC.k.sp(vC.c), vC.u)), []), (0, nC.jsx)("div", {
          ref: FC,
          className: cC()("TouchKeyHit", `TouchSlot${zC}`, GC, {
            CanvasZone: wC
          }),
          ...MC,
          children: (0, nC.jsxs)("div", {
            className: cC()("TouchKey", {
              Lit: gC,
              Labelled: void 0 !== kC
            }),
            children: [pC, void 0 !== kC && (0, nC.jsx)("span", {
              className: "TouchKeyLabel",
              children: kC
            })]
          })
        })
      }));

    function tC(CC, FC) {
      (0, IC.useEffect)((() => () => {
        FC.current && (FC.current = !1, (0, kC.u)(CC, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function JC(CC) {
      const FC = FC => zC => {
        (0, GC.k)(zC.currentTarget, FC), CC(FC, zC.nativeEvent)
      };
      return {
        onPointerDown: FC(!0),
        onPointerUp: FC(!1),
        onPointerCancel: FC(!1)
      }
    }

    function fC(CC, FC) {
      const zC = (0, IC.useRef)(!1);
      tC(CC, zC);
      const wC = (0, IC.useRef)(null),
        cC = (FC, IC) => {
          FC && zC.current && (0, kC.u)(CC, !1, IC), zC.current = FC, (0, kC.u)(CC, FC, IC)
        },
        gC = () => {
          zC.current && (wC.current && (0, GC.k)(wC.current, !1), cC(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, IC.useEffect)((() => {
        FC || gC()
      }), [FC]);
      const yC = (0, pC.c)(gC, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: wC,
        handlers: {
          ...yC,
          ...JC(cC)
        }
      }
    }

    function UC(CC, FC) {
      return CC.filter((CC => null !== CC)).slice(0, FC.length).map(((CC, zC) => {
        const wC = FC[zC];
        return (0, nC.jsx)(IC.Fragment, {
          children: CC.render(wC)
        }, `${CC.id}:${wC}`)
      }))
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  43034: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      g: () => kC,
      h: () => vC
    });
    var IC = zC(81);
    const wC = new Set,
      cC = new Set;

    function gC() {
      for (const CC of cC) CC()
    }

    function yC() {
      const CC = {
        element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
      };
      return wC.add(CC), gC(), () => {
        wC.delete(CC) && gC()
      }
    }

    function kC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, IC.useEffect)((() => CC ? yC(FC) : void 0), [CC, FC]), (0, IC.useEffect)((() => {
        CC && gC()
      }), [CC, zC])
    }

    function GC() {
      const CC = [];
      for (const {
          element: zC
        }
        of wC) {
        var FC;
        if (null === zC) return {
          anywhere: !0,
          boxes: []
        };
        const IC = null === (FC = zC.current) || void 0 === FC ? void 0 : FC.getBoundingClientRect();
        IC && IC.width > 0 && CC.push(IC)
      }
      return {
        anywhere: !1,
        boxes: CC
      }
    }

    function vC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }
  },
  43093: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81);
    const wC = new Set;

    function cC(CC) {
      const FC = new Set(Array.from(CC.touches, (CC => CC.identifier)));
      for (const zC of wC) {
        for (const CC of zC.ids) FC.has(CC) || zC.ids.delete(CC);
        if (0 === zC.ids.size) {
          wC.delete(zC);
          zC.pressesOnPointerDown && "touchstart" === CC.type && Array.from(CC.changedTouches).some((CC => CC.target instanceof Node && zC.element.contains(CC.target))) || zC.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const yC of ["touchstart", "touchmove"]) window.addEventListener(yC, cC, {
        capture: !0,
        passive: !0
      });

    function gC(CC) {
      let {
        pressesOnPointerDown: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const zC = (0, IC.useRef)(CC);
      zC.current = CC;
      const cC = (0, IC.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: FC,
        release: () => {
          zC.current()
        }
      });
      (0, IC.useEffect)((() => {
        const CC = cC.current;
        return () => {
          wC.delete(CC), CC.ids.clear()
        }
      }), []);
      const gC = CC => {
        const FC = cC.current;
        for (const zC of Array.from(CC.changedTouches)) FC.ids.delete(zC.identifier);
        0 === FC.ids.size && wC.delete(FC)
      };
      return {
        onTouchStart: CC => {
          const FC = cC.current;
          FC.element = CC.currentTarget;
          for (const zC of Array.from(CC.changedTouches)) zC.target instanceof Node && CC.currentTarget.contains(zC.target) && FC.ids.add(zC.identifier);
          FC.ids.size > 0 && wC.add(FC)
        },
        onTouchEnd: gC,
        onTouchCancel: gC
      }
    }
  },
  43119: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => wC,
      h: () => cC
    });
    var IC = zC(81);

    function wC(CC) {
      return yC(CC, kC)
    }

    function cC(CC) {
      return yC(CC, GC)
    }

    function gC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function yC(CC, FC) {
      const [, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (0 === CC) return;
        const IC = window.setInterval((() => {
          const IC = FC(CC);
          zC((FC => (null === FC || void 0 === FC ? void 0 : FC.endsAt) === CC && FC.value === IC ? FC : {
            endsAt: CC,
            value: IC
          }))
        }), 250);
        return () => {
          window.clearInterval(IC)
        }
      }), [CC, FC]), FC(CC)
    }

    function kC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function GC(CC) {
      return Math.max(0, Math.ceil(kC(CC)))
    }
  },
  13939: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => kC,
      g: () => yC
    });
    zC(37);
    var IC = zC(2739),
      wC = zC(1943),
      cC = zC(1930);
    const gC = CC => {
        var FC, zC;
        return (0, cC.n)() && null !== (FC = null === (zC = (0, wC.g)()) || void 0 === zC ? void 0 : zC.getGlyphForNoaAction(CC)) && void 0 !== FC ? FC : null
      },
      yC = "controllerGlyph:",
      kC = CC => CC.startsWith(yC);
    cC.e, IC.e, IC.b
  },
  13789: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = null;
    const wC = function(CC) {
        const FC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return IC = FC, () => {
          IC === FC && (IC = null)
        }
      },
      cC = () => {
        var CC;
        return null !== (CC = IC) && void 0 !== CC && CC.canCycle() ? IC.cycle : null
      }
  },
  66596: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => vI
    });
    const IC = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var wC = zC(81),
      cC = zC(5129),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(29),
      GC = zC(1930),
      vC = zC(53),
      pC = zC(1598),
      nC = zC(43023),
      MC = zC(1981),
      NC = zC(37);

    function iC(CC, FC, zC, IC, wC) {
      const cC = zC / 3,
        gC = CC => Math.min(2, Math.max(0, Math.floor(CC / cC)));
      return 3 * gC(wC - FC) + 2 - gC(IC - CC)
    }
    var tC = zC(66601),
      JC = zC(66605);
    const fC = 2 * Math.PI * 17;

    function UC(CC, FC, zC) {
      const {
        santaMarketMinX: IC,
        santaMarketMinZ: wC,
        santaMarketSize: cC
      } = CC;
      return (0, JC.e)(FC, zC, {
        mapMinX: IC,
        mapMaxX: IC + cC,
        mapMinZ: wC,
        mapMaxZ: wC + cC
      })
    }

    function SC(CC) {
      const FC = 100 / 3;
      return [CC % 3 * FC, Math.floor(CC / 3) * FC]
    }

    function PC(CC, FC, zC) {
      return iC(CC.santaMarketMinX, CC.santaMarketMinZ, CC.santaMarketSize, FC, zC)
    }

    function WC(CC, FC, zC, IC, wC) {
      if (CC >= 0) {
        const FC = 100 / 3,
          [cC, gC] = SC(CC);
        if (zC >= cC - wC && zC <= cC + FC + wC && IC >= gC - wC && IC <= gC + FC + wC) return CC
      }
      return FC
    }

    function VC(CC) {
      return CC - tC.e
    }
    const aC = "secretSantaDistrictEntered",
      HC = "data-here";
    class RC {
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
      update(CC, FC, zC, IC, wC) {
        const cC = performance.now(),
          gC = 100 / CC.santaMarketSize,
          yC = 4 + .008 * Math.min(1e3, cC - this.lastAt),
          kC = Math.hypot(FC - this.lastLeft, zC - this.lastTop) > yC * gC;
        this.lastLeft = FC, this.lastTop = zC, this.lastAt = cC;
        const GC = kC ? -1 : this.here,
          vC = WC(GC, IC, FC, zC, 1.5 * gC);
        if (vC !== this.here) {
          var pC, nC, MC;
          this.here = vC;
          const FC = CC.santaMarketDistricts[vC];
          GC >= 0 && cC - (null !== (pC = this.bannerAt[vC]) && void 0 !== pC ? pC : -1 / 0) >= 8e3 ? (this.bannerAt[vC] = cC, this.bannerSeq++, this.setBanner({
            key: FC,
            seq: this.bannerSeq,
            at: cC
          })) : (null !== (nC = null === (MC = this.getBanner()) || void 0 === MC ? void 0 : MC.key) && void 0 !== nC ? nC : FC) !== FC && this.setBanner(null)
        }
        var NC, iC;
        this.here !== this.drawnHere && (null === (NC = this.drawnCell) || void 0 === NC || NC.removeAttribute(HC), this.drawnCell = wC.querySelector(`[data-district="${this.here}"]`), null === (iC = this.drawnCell) || void 0 === iC || iC.setAttribute(HC, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(CC) {
        null === CC && null === this.banner || (this.banner = CC, NC.k.sp(aC, CC))
      }
    }

    function OC(CC, FC) {
      if (!CC || "none" === CC.santaHintState || null === CC.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === CC.santaHintState) return {
        kind: "lost"
      };
      var zC;
      if (null !== CC.santaHintScarf) return {
        kind: "look",
        scarf: CC.santaHintScarf,
        hat: null !== (zC = CC.santaHintHat) && void 0 !== zC ? zC : null
      };
      const IC = null === FC || void 0 === FC ? void 0 : FC.santaMarketDistricts[CC.santaHintDistrict];
      return IC ? {
        kind: "district",
        district: IC
      } : {
        kind: "hunting"
      }
    }
    const bC = {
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
      xC = ["blend", "clues", "bells", "tree", "coal"],
      ZC = "secretSantaGiftedTipNext";

    function EC(CC, FC) {
      if ("caught" === CC || "coaled" === CC) return {
        tip: CC,
        next: FC
      };
      const zC = FC % xC.length;
      return {
        tip: xC[zC],
        next: zC + 1
      }
    }
    const QC = "secretSantaTipChanged";
    class DC {
      constructor() {
        this.shown = null, this.count = 0, this.qc = null, this.hideTimer = null
      }
      Mn(CC) {
        this.clearTimers(), this.qc = setTimeout((() => {
          var FC;
          this.qc = null;
          const {
            tip: zC,
            next: IC
          } = EC(CC, null !== (FC = vC.k.getItem(ZC)) && void 0 !== FC ? FC : 0);
          "gifted" === CC && vC.k.setItem(ZC, IC), this.showNow({
            tip: zC,
            id: ++this.count
          })
        }), 700)
      }
      show(CC) {
        this.clearTimers(), this.showNow({
          tip: CC,
          id: ++this.count
        })
      }
      showNaughty(CC, FC) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: OC(CC, FC)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(CC) {
        this.set(CC), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(CC) {
        CC !== this.shown && (this.shown = CC, NC.k.sp(QC, CC))
      }
      clearTimers() {
        this.qc && (clearTimeout(this.qc), this.qc = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class uC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = CC, this.minSpanMs = FC, this.element = null, this.animation = null
      }
      bind(CC, FC, zC) {
        this.element = CC, this.run(FC, zC)
      }
      run(CC) {
        var FC;
        let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (FC = this.animation) || void 0 === FC || FC.cancel(), this.animation = null, !this.element || null === CC) return;
        const IC = Math.max(1, zC, this.minSpanMs),
          wC = IC - zC,
          cC = CC => Math.max(0, Math.min(1, CC / IC));
        this.animation = this.element.animate([this.at(cC(Math.max(0, CC) + wC)), this.at(cC(wC))], {
          duration: Math.max(1, CC),
          fill: "forwards"
        })
      }
    }

    function qC() {
      return new uC((CC => ({
        opacity: .5 + .5 * CC
      })), 5e3)
    }
    class dC {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(CC, FC, zC) {
        var IC, wC;
        this.forgetOldRoundTrips(CC);
        const cC = CC - this.lastPressAt;
        if (this.lastPressAt = CC, cC < this.quietMs() || this.awaitingTimedOut(CC) || "idle" !== this.state || zC || CC < this.cooldownUntil || null === FC) return 0;
        const gC = Math.max(0, FC.awaySpeed) * ((null !== (IC = this.averageRoundTrip) && void 0 !== IC ? IC : 300) / 1e3);
        return FC.distance + gC > 5 ? 0 : (this.state = "predicted", this.predictedAt = CC, 500 + (null !== (wC = this.averageRoundTrip) && void 0 !== wC ? wC : 0))
      }
      Mn(CC, FC, zC) {
        const IC = FC > 0 || !zC,
          wC = "predicted" === this.state;
        return zC && (this.cooldownUntil = CC + 1e3), IC && wC ? this.learnRoundTrip(CC, CC - this.predictedAt) : IC && this.awaitingTimedOut(CC) && (this.timedOutPressAt = null), FC > 0 ? (this.state = "confirmed", wC ? null : {
          kind: "start",
          ms: FC
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: zC
        })
      }
      expired(CC) {
        var FC;
        return !("predicted" !== this.state || CC - this.predictedAt < 1200 + (null !== (FC = this.averageRoundTrip) && void 0 !== FC ? FC : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(CC, CC - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var CC;
        const FC = this.recentRoundTrips.reduce(((CC, FC) => {
          let {
            ms: zC
          } = FC;
          return Math.max(CC, zC)
        }), null !== (CC = this.averageRoundTrip) && void 0 !== CC ? CC : 0);
        return Math.max(300, FC > 0 ? 1.5 * FC + 300 : 1e3)
      }
      awaitingTimedOut(CC) {
        return null !== this.timedOutPressAt && CC - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(CC) {
        for (; this.recentRoundTrips.length > 0 && CC - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(CC, FC) {
        const zC = Math.min(2e3, Math.max(0, FC));
        this.averageRoundTrip = null === this.averageRoundTrip ? zC : this.averageRoundTrip + .3 * (zC - this.averageRoundTrip), this.recentRoundTrips.push({
          at: CC,
          ms: zC
        })
      }
    }

    function hC(CC, FC, zC, IC) {
      const wC = zC[0] - CC[0],
        cC = zC[1] - CC[1],
        gC = zC[2] - CC[2],
        yC = Math.hypot(wC, cC, gC);
      if (0 === yC || IC <= 0) return {
        distance: yC,
        awaySpeed: 0
      };
      return {
        distance: yC,
        awaySpeed: (wC * (zC[0] - FC[0]) + cC * (zC[1] - FC[1]) + gC * (zC[2] - FC[2])) / yC / IC
      }
    }
    const TC = "secretSantaHudChanged",
      BC = "SecretSantaHudShown",
      XC = "SecretSantaMatchOrFinish",
      mC = "SecretSantaNaughtyLock",
      LC = ["Wrapping", "Naughty", "Cancelled"],
      lC = {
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
    class eC {
      constructor(CC) {
        this.onWrapStart = CC, this.view = lC, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new uC((CC => ({
          strokeDashoffset: 1 - CC
        }))), this.targetGlow = qC(), this.circleFade = qC(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new dC, this.district = new RC, this.tips = new DC, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = CC => {
          this.map = CC, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = CC => {
          this.arrow = CC, this.drawnArrow = ""
        }, this.bindCountdown = CC => {
          this.countdown.bind(CC, this.hintMsLeft())
        }, this.bindTargetGlow = CC => {
          this.targetGlow.bind(CC, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = CC => {
          this.circleFade.bind(CC, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = CC => {
          var FC;
          this.stopRing(), this.ring = CC, this.ringFill = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SecretSantaRingFill")) && void 0 !== FC ? FC : null;
          const zC = this.view.naughtyEndsAt - performance.now();
          CC && zC > 0 && this.runRing("Naughty", zC)
        }, this.bindFlash = CC => {
          var FC;
          null === (FC = this.flashAnimation) || void 0 === FC || FC.cancel(), this.flashAnimation = null, this.flash = CC
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(CC) {
        this.district.reset(), this.tips.clear(), this.sp({
          ...this.view,
          market: CC,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(CC) {
        CC !== this.view.bells && this.sp({
          ...this.view,
          bells: CC
        })
      }
      receiveHint(CC) {
        const FC = this.view.hint,
          zC = sC(this.view.nextHintAt, performance.now() + CC.santaHintNextInMs, 1e3),
          IC = zC > this.view.nextHintAt,
          wC = !FC || FC.santaHintContract !== CC.santaHintContract || FC.santaHintDistrict !== CC.santaHintDistrict || FC.santaHintCircleX !== CC.santaHintCircleX || FC.santaHintCircleZ !== CC.santaHintCircleZ,
          cC = "hunting" === CC.santaHintState && (IC || wC) ? this.view.pulse + 1 : this.view.pulse;
        cC !== this.view.pulse && (this.targetFreshAt = performance.now()), this.sp({
          ...this.view,
          hint: CC,
          nextHintAt: zC,
          pulse: cC
        }), this.restartCountdown()
      }
      receiveStatus(CC) {
        var FC, zC;
        const IC = performance.now(),
          wC = sC(this.view.endsAt, IC + CC.santaStatusMsLeft),
          cC = CC.santaStatusNaughtyMs > 0 ? sC(this.view.naughtyEndsAt, IC + CC.santaStatusNaughtyMs) : 0,
          gC = 0 !== cC && 0 === this.view.naughtyEndsAt,
          yC = null !== (FC = CC.santaStatusTreeLitInMs) && void 0 !== FC ? FC : null,
          kC = null === yC ? 0 : sC(this.view.treeLitAt, IC + yC),
          GC = !0 === CC.santaStatusRush,
          vC = GC && 0 === this.view.rushBannerAt ? IC : this.view.rushBannerAt;
        this.sp({
          ...this.view,
          status: CC,
          endsAt: wC,
          naughtyEndsAt: cC,
          treeLitAt: kC,
          rush: GC,
          rushBannerAt: vC,
          shown: CC.santaStatusMsLeft > 0
        }), this.scheduleEnd(wC - IC), gC ? (this.runRing("Naughty", CC.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === cC && null !== (zC = this.ring) && void 0 !== zC && zC.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(CC, FC) {
        if (!this.view.shown) return;
        const zC = this.wrap.press(CC, FC, this.view.naughtyEndsAt > CC);
        zC > 0 && this.startWrapRing(Math.max(1, zC - (performance.now() - CC)))
      }
      receiveWrap(CC, FC) {
        const zC = this.wrap.Mn(performance.now(), CC, FC);
        "start" === (null === zC || void 0 === zC ? void 0 : zC.kind) ? this.startWrapRing(zC.ms): "end" === (null === zC || void 0 === zC ? void 0 : zC.kind) && this.endWrapRing(zC.done)
      }
      snowBlink() {
        var CC, FC, zC;
        null === (CC = this.flashAnimation) || void 0 === CC || CC.cancel();
        this.flashAnimation = null !== (FC = null === (zC = this.flash) || void 0 === zC ? void 0 : zC.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== FC ? FC : null
      }
      frame(CC, FC) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: zC,
          hint: IC
        } = this.view;
        if (!this.view.shown || !zC || !FC || !this.arrow || !this.map) return;
        const [wC, cC] = UC(zC, FC[0], FC[2]), gC = Math.min(100, Math.max(0, wC)), yC = Math.min(100, Math.max(0, cC)), kC = Math.min(95, Math.max(5, gC)), GC = Math.min(95, Math.max(5, yC)), vC = Math.round(180 * VC(CC) / Math.PI), pC = `${kC.toFixed(1)}% ${GC.toFixed(1)}% ${vC}`;
        pC !== this.drawnArrow && (this.drawnArrow = pC, this.arrow.style.left = `${kC.toFixed(1)}%`, this.arrow.style.top = `${GC.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${vC}deg)`), this.district.update(zC, gC, yC, PC(zC, FC[0], FC[2]), this.map);
        const nC = "hunting" === (null === IC || void 0 === IC ? void 0 : IC.santaHintState) ? IC : null,
          MC = null !== nC && jC(nC, FC);
        MC !== this.drawnInCircle && (this.drawnInCircle = MC, this.map.toggleAttribute("data-in-circle", MC))
      }
      dispose() {
        var CC;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(XC), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (CC = this.flashAnimation) || void 0 === CC || CC.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(BC, mC), this.view = lC
      }
      sp(CC) {
        this.view = CC, document.body.classList.toggle(BC, CC.shown), document.body.classList.toggle(mC, CC.shown && 0 !== CC.naughtyEndsAt), CC.shown && (this.clearFinishEnd(), document.body.classList.add(XC)), NC.k.sp(TC, CC, !0)
      }
      scheduleEnd(CC) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.sp({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(XC)
          }), 13e3)
        }), CC)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var CC;
        return "hunting" === (null === (CC = this.view.hint) || void 0 === CC ? void 0 : CC.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const CC = this.hintMsLeft();
        this.countdown.run(CC), this.targetGlow.run(CC, this.targetFadeMs()), this.circleFade.run(CC, this.targetFadeMs())
      }
      runRing(CC, FC) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(CC);
        const [zC, IC] = "Wrapping" === CC ? [fC, 0] : [0, fC], wC = [{
          strokeDashoffset: zC
        }, {
          strokeDashoffset: IC
        }], cC = this.ringFill.animate(wC, {
          duration: FC,
          fill: "forwards"
        });
        this.ringAnimation = cC, "Naughty" === CC && (cC.onfinish = () => {
          this.ringAnimation === cC && this.stopRing()
        })
      }
      startWrapRing(CC) {
        this.runRing("Wrapping", CC), this.onWrapStart()
      }
      endWrapRing(CC) {
        const FC = this.ring;
        if (null === FC || void 0 === FC || !FC.classList.contains("Wrapping")) return;
        var zC, IC;
        CC ? null === (zC = this.ringAnimation) || void 0 === zC || zC.finish() : null === (IC = this.ringAnimation) || void 0 === IC || IC.pause();
        FC.classList.toggle("Cancelled", !CC);
        const wC = FC.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: CC ? 1.6 : .8
        }], {
          duration: CC ? 350 : 300,
          easing: CC ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = wC, wC.onfinish = () => {
          this.ringEndAnimation === wC && this.stopRing()
        }
      }
      stopRing() {
        var CC, FC, zC;
        null === (CC = this.ringAnimation) || void 0 === CC || CC.cancel(), null === (FC = this.ringEndAnimation) || void 0 === FC || FC.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (zC = this.ring) || void 0 === zC || zC.classList.remove(...LC)
      }
    }

    function sC(CC, FC) {
      return 0 === CC || FC - CC > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? FC : Math.min(CC, FC)
    }

    function jC(CC, FC) {
      let [zC, , IC] = FC;
      const {
        santaHintCircleX: wC,
        santaHintCircleZ: cC,
        santaHintCircleR: gC
      } = CC;
      return null !== wC && null !== cC && gC > 0 && Math.hypot(zC - wC, IC - cC) <= gC
    }
    var KC = zC(1449);
    const YC = "secretSantaControlsShown",
      rC = (0, wC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const {
          isTouchScreen: zC
        } = (0, kC.q)(["isTouchScreen"]), IC = (0, GC.C)(), {
          t: cC
        } = (0, pC.D)(), gC = (0, MC.g)(TC, FC.getView()).shown, NC = (0, nC.o)(), [iC] = (0, wC.useState)((() => {
          var CC;
          return null !== (CC = vC.k.getItem(YC)) && void 0 !== CC ? CC : 0
        })), [tC, JC] = (0, wC.useState)(iC >= 2), [fC, UC] = (0, wC.useState)(!1), SC = (0, wC.useRef)(!1), PC = zC && !IC, WC = !tC && fC && gC && !PC;
        return (0, wC.useEffect)((() => {
          if (!gC || fC || tC) return;
          const CC = setTimeout((() => {
            UC(!0)
          }), 16500);
          return () => {
            clearTimeout(CC)
          }
        }), [gC, fC, tC]), (0, wC.useEffect)((() => {
          !WC || NC || SC.current || (SC.current = !0, vC.k.setItem(YC, iC + 1))
        }), [WC, NC, iC]), (0, wC.useEffect)((() => {
          !tC && fC && gC && PC && (FC.tips.show("give"), vC.k.setItem(YC, iC + 1), JC(!0))
        }), [tC, fC, gC, PC, FC, iC]), (0, nC.q)(WC ? "secretSanta" : null, NC, (() => {
          JC(!0)
        })), WC ? (0, KC.jsxs)("div", {
          className: yC()("ControlsTutorialDiv", {
            Covered: NC
          }),
          children: [(0, KC.jsx)(nC.k, {}), (0, KC.jsx)(nC.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, KC.jsx)(nC.e, {
            header: cC("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), IC && (0, KC.jsx)(nC.e, {
            header: cC("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var AC = zC(98),
      oC = zC(1918),
      CF = zC(43088),
      FF = zC(7226);

    function zF() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const IF = (0, wC.memo)((function(CC) {
      let {
        controller: FC,
        aim: zC
      } = CC;
      const IC = (0, MC.g)(TC, FC.getView()).shown,
        {
          clientEscMenuOptions: cC
        } = (0, kC.q)(["clientEscMenuOptions"]),
        gC = cC.touchActionButtons ? CF.f.Context : CF.f.Primary,
        [yC, GC] = (0, wC.useState)(zF);
      return (0, MC.d)(FF.c, (() => {
        GC(zF())
      })), IC && null !== yC && void 0 !== yC && yC.isConnected ? (0, AC.createPortal)((0, KC.jsx)(wF, {
        aim: zC,
        slot: gC
      }, gC), yC) : null
    }));

    function wF(CC) {
      let {
        aim: FC,
        slot: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, KC.jsx)(CF.b, {
        ref: FC.bindKey,
        slot: zC,
        className: "SecretSantaGiveKey",
        label: IC("secretSantaHud:giveKey"),
        ...(0, CF.k)((CC => {
          CC && FC.press()
        })),
        children: (0, KC.jsx)(oC.d, {
          name: "gift"
        })
      })
    }
    var cF = zC(990);

    function gF(CC, FC, zC) {
      const IC = zC[0] - CC[0],
        wC = zC[2] - CC[2],
        cC = Math.hypot(FC[0], FC[2]);
      let gC = CC[1];
      const yC = cC > 0 ? (IC * FC[0] + wC * FC[2]) / cC : 0;
      yC > 0 && (gC += FC[1] / cC * yC), gC = Math.max(zC[1], Math.min(zC[1] + 1.8, gC));
      const kC = [IC, gC - CC[1], wC],
        GC = Math.hypot(kC[0], kC[1], kC[2]),
        vC = Math.hypot(FC[0], FC[1], FC[2]);
      if (0 === GC || 0 === vC) return 0;
      const pC = (kC[0] * FC[0] + kC[1] * FC[1] + kC[2] * FC[2]) / (GC * vC);
      return 180 * Math.acos(Math.max(-1, Math.min(1, pC))) / Math.PI
    }
    const yF = [1, .82, .3],
      kF = cF.j.rN * cF.j.playerEyeToHeightRatio;

    function GF(CC, FC, zC, IC) {
      var wC, cC;
      let gC = null,
        yC = 1 / 0;
      for (const kC of zC) {
        const zC = gF(CC, FC, kC.feet);
        if (zC > 20) continue;
        (zC < yC || zC === yC && null !== gC && kC.distance < gC.distance) && IC(kC) && (gC = kC, yC = zC)
      }
      return null !== (wC = null === (cC = gC) || void 0 === cC ? void 0 : cC.id) && void 0 !== wC ? wC : null
    }

    function vF() {
      const CC = [],
        FC = [];
      for (let zC = 0; zC < 40; zC++) {
        const IC = zC / 40 * Math.PI * 2,
          [wC, cC] = [Math.cos(IC), Math.sin(IC)];
        CC.push(.48 * wC, 0, .48 * cC, .66 * wC, 0, .66 * cC);
        const [gC, yC] = [2 * zC, 2 * zC + 1], [kC, GC] = [(zC + 1) % 40 * 2, (zC + 1) % 40 * 2 + 1];
        FC.push(gC, yC, GC, gC, GC, kC, gC, GC, yC, gC, kC, GC)
      }
      return {
        positions: CC,
        indices: FC
      }
    }
    class pF {
      constructor(CC, FC) {
        this.api = CC, this.give = FC, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = CC => {
          this.key = CC, this.shownCheckedAt = -1 / 0, CC || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(CC, FC, zC) {
        this.refreshShown();
        const IC = this.shown && FC && !zC ? this.Ii(CC, FC) : null;
        this.setPicked(IC), null !== IC && this.drawRing(IC)
      }
      press() {
        const CC = performance.now();
        null === this.picked || CC - this.lastSentAt < 300 || (this.lastSentAt = CC, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const CC = performance.now();
        if (CC - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = CC;
          const FC = this.key;
          this.setShown(null !== FC && null !== FC.offsetParent && "visible" === getComputedStyle(FC).visibility)
        }
      }
      setShown(CC) {
        CC !== this.shown && (this.shown = CC, document.body.classList.toggle("SecretSantaGiveKeyOn", CC))
      }
      Ii(CC, FC) {
        const {
          api: zC,
          drawn: IC,
          eye: wC
        } = this;
        return wC[0] = FC[0], wC[1] = FC[1] + kF, wC[2] = FC[2], this.candidates.length = 0, zC.forEachEntity((cC => {
          if (zC.isLocalPlayer(cC) || !zC.isEntityInteractable(cC) || !zC.isEntityDrawn(cC) || !zC.readDrawnPosition(cC, IC)) return;
          const gC = Math.hypot(IC[0] - FC[0], IC[1] - FC[1], IC[2] - FC[2]);
          if (gC > 5 || gF(wC, CC.cameraDirection, IC) > 90) return;
          const yC = this.feet[this.candidates.length] ??= [0, 0, 0];
          yC[0] = IC[0], yC[1] = IC[1], yC[2] = IC[2], this.candidates.push({
            id: cC,
            feet: yC,
            distance: gC
          })
        })), GF(CC.cameraPosition, CC.cameraDirection, this.candidates, (CC => this.canSee(wC, CC.feet)))
      }
      canSee(CC, FC) {
        const {
          api: zC
        } = this, IC = FC[0] - CC[0], wC = FC[1] + 1.2 - CC[1], cC = FC[2] - CC[2], gC = Math.ceil(Math.hypot(IC, wC, cC) / .25);
        for (let yC = 1; yC < gC; yC++) {
          const FC = yC / gC;
          if (zC.isSolidToPlayerBlockId(zC.getBlockId(Math.floor(CC[0] + IC * FC), Math.floor(CC[1] + wC * FC), Math.floor(CC[2] + cC * FC)))) return !1
        }
        return !0
      }
      setPicked(CC) {
        var FC, zC;
        CC !== this.picked && (this.picked = CC, null === (FC = this.key) || void 0 === FC || null === (zC = FC.firstElementChild) || void 0 === zC || zC.classList.toggle("Lit", null !== CC), null === CC && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(CC) {
        const {
          anchor: FC
        } = this;
        if (!this.api.readDrawnPosition(CC, FC)) return;
        FC[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(vF(), {
          rgb: yF,
          alpha: .9
        }, FC));
        const zC = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = zC, this.ringScale[2] = zC, this.api.setGameMesh(this.ring, {
          anchor: FC,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var nF = zC(43102),
      MF = zC(7477),
      NF = zC(1470),
      iF = zC(1644),
      tF = zC(43119);
    const JF = (0, wC.memo)((function(CC) {
      let {
        controller: FC,
        naughtyEndsAt: zC
      } = CC;
      return (0, KC.jsxs)("div", {
        ref: FC.bindRing,
        className: "SecretSantaRing",
        children: [(0, KC.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, KC.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, KC.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: fC,
              strokeDashoffset: fC
            }
          })]
        }), zC > 0 && (0, KC.jsx)(fF, {
          endsAt: zC
        })]
      })
    }));

    function fF(CC) {
      let {
        endsAt: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)(), IC = (0, tF.h)(FC);
      return IC <= 0 ? null : (0, KC.jsxs)(iF.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, KC.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, KC.jsx)(oC.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", zC("secretSantaHud:naughty")]
        }), (0, KC.jsx)("span", {
          children: zC("secretSantaHud:naughtyWait", {
            seconds: IC
          })
        })]
      })
    }
    const UF = "user-magnifying-glass",
      SF = "eyes",
      PF = "tree-christmas",
      WF = {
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

    function VF(CC) {
      return CC && WF[CC] || "snowflake"
    }
    const aF = "SecretSantaDistrictBanner",
      HF = {
        animationDuration: "2200ms"
      },
      RF = (0, wC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const {
          t: zC
        } = (0, pC.D)(), IC = (0, MC.g)(aC, FC.district.getBanner()), [cC, gC] = (0, wC.useState)(null), kC = OF(cC);
        return IC && IC.seq !== kC ? (0, KC.jsxs)(iF.d, {
          level: 3,
          surface: "hud",
          className: yC()(aF, `District-${IC.key}`),
          style: HF,
          onAnimationEnd: CC => {
            CC.target === CC.currentTarget && gC({
              seq: IC.seq,
              element: CC.currentTarget
            })
          },
          children: [(0, KC.jsx)(iF.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, KC.jsx)(oC.d, {
              name: VF(IC.key)
            })
          }), zC(`secretSantaHud:district_${IC.key}`)]
        }, IC.seq) : null
      }));

    function OF(CC) {
      const [FC, zC] = (0, wC.useState)(-1);
      return (0, wC.useEffect)((() => {
        if (!CC) return;
        const {
          seq: FC,
          element: IC
        } = CC, wC = () => {
          const CC = null === IC.nextElementSibling;
          return CC && zC(FC), CC
        };
        if (wC() || !IC.parentElement) return;
        const cC = new MutationObserver((() => {
          wC() && cC.disconnect()
        }));
        return cC.observe(IC.parentElement, {
          childList: !0
        }), () => {
          cC.disconnect()
        }
      }), [CC]), FC
    }
    var bF = zC(2808),
      xF = zC(1628);
    const ZF = "\x01",
      EF = "\x02";

    function QF(CC) {
      let {
        scarf: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, KC.jsxs)("span", {
        className: yC()("SecretSantaScarf", `Scarf-${FC}`, zC),
        children: [(0, KC.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), IC(`secretSantaHud:scarfName_${FC}`)]
      })
    }
    const DF = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function uF(CC) {
      let {
        hat: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, KC.jsxs)("span", {
        className: yC()("SecretSantaHat", `Hat-${FC}`, zC),
        children: [(0, KC.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: DF[FC],
          alt: "",
          draggable: !1
        }), IC(`secretSantaHud:hatName_${FC}`)]
      })
    }

    function qF(CC) {
      let {
        district: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, KC.jsxs)("span", {
        className: yC()("SecretSantaDistrictName", void 0 !== FC && `District-${FC}`, zC),
        children: [(0, KC.jsx)(oC.d, {
          name: VF(FC)
        }), " ", void 0 !== FC ? IC(`secretSantaHud:district_${FC}`) : "?"]
      })
    }

    function dF(CC) {
      let {
        scarf: FC,
        hat: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, KC.jsx)(KC.Fragment, {
        children: hF(IC("secretSantaHud:lookName", {
          scarf: ZF,
          hat: EF
        }), (0, KC.jsx)(QF, {
          scarf: FC
        }), (0, KC.jsx)(uF, {
          hat: zC
        }))
      })
    }

    function hF(CC) {
      for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
      const cC = [];
      return CC.split(ZF).forEach(((CC, FC) => {
        FC > 0 && cC.push(zC[0]), CC.split(EF).forEach(((CC, FC) => {
          FC > 0 && cC.push(zC[1]), cC.push(CC)
        }))
      })), cC.map(((CC, FC) => (0, KC.jsx)(wC.Fragment, {
        children: CC
      }, FC)))
    }
    const TF = {
        circle: {
          icon: UF,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: UF,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: PF,
          text: "secretSantaHud:targetLit"
        }
      },
      BF = (0, wC.memo)((function(CC) {
        var FC, zC, IC;
        let {
          controller: cC,
          market: gC,
          hint: kC,
          nextHintAt: GC,
          pulse: vC,
          rush: nC
        } = CC;
        const {
          t: MC
        } = (0, pC.D)(), NC = (0, bF.k)("hiddenPlayerNames"), iC = null !== (FC = null === kC || void 0 === kC ? void 0 : kC.santaHintState) && void 0 !== FC ? FC : "none", tC = null !== (zC = null === kC || void 0 === kC ? void 0 : kC.santaHintTargetName) && void 0 !== zC ? zC : null, JC = null !== tC && (0, KC.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, xF.f)(tC, NC)
        }), fC = "hunting" === iC && null !== kC, UC = fC && !0 === kC.santaHintTreeLit, SC = XF(null !== (IC = null === kC || void 0 === kC ? void 0 : kC.santaHintContract) && void 0 !== IC ? IC : 0, fC && kC.santaHintCircleR > 0 && !UC && !nC), PC = fC && !0 === kC.santaHintCatchUp, WC = OC(kC, gC);
        let VC, aC = `${iC}-${null!==tC&&void 0!==tC?tC:""}`;
        if ("noGiftee" === WC.kind) VC = MC("secretSantaHud:finding");
        else if ("lost" === WC.kind) VC = (0, KC.jsxs)(KC.Fragment, {
          children: [(0, KC.jsx)(oC.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", hF(MC("secretSantaHud:lostLine", {
            name: ZF
          }), JC)]
        });
        else if ("look" === WC.kind) {
          var HC;
          aC += `-scarf-${WC.scarf}-${null!==(HC=WC.hat)&&void 0!==HC?HC:""}`, VC = hF(MC("secretSantaHud:lookingFor", {
            name: ZF,
            clue: EF
          }), JC, (0, KC.jsx)(LF, {
            scarf: WC.scarf,
            hat: WC.hat
          }))
        } else {
          const CC = "district" === WC.kind ? WC.district : void 0;
          aC += `-district-${null!==CC&&void 0!==CC?CC:"?"}`, VC = hF(MC("secretSantaHud:findIn", {
            name: ZF,
            district: EF
          }), JC, (0, KC.jsx)(qF, {
            district: CC,
            className: "SecretSantaClueChip"
          }))
        }
        const [RC, bC] = (0, wC.useState)({
          key: aC,
          pulse: vC
        });
        RC.key !== aC && bC({
          key: aC,
          pulse: vC
        });
        const xC = RC.key === aC && vC !== RC.pulse;
        return (0, KC.jsxs)(iF.d, {
          level: 3,
          surface: "hud",
          className: yC()("SecretSantaTarget", `State-${iC}`),
          children: [VC, "hunting" === iC && (0, KC.jsxs)(KC.Fragment, {
            children: [(0, KC.jsx)(mF, {
              controller: cC,
              nextHintAt: GC,
              note: UC ? "lit" : SC ? PC ? "catchUp" : "circle" : null
            }), xC && (0, KC.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, vC)]
          })]
        }, aC)
      }));

    function XF(CC, FC) {
      const [zC, IC] = (0, wC.useState)(null);
      FC && (null === zC || void 0 === zC ? void 0 : zC.contract) !== CC && IC({
        contract: CC,
        until: performance.now() + 1e4
      });
      const cC = (null === zC || void 0 === zC ? void 0 : zC.contract) === CC ? zC.until : 0,
        gC = (0, tF.h)(cC);
      return 0 !== cC && 0 === gC && IC({
        contract: CC,
        until: 0
      }), FC && gC > 0
    }

    function mF(CC) {
      let {
        controller: FC,
        nextHintAt: zC,
        note: IC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = (0, tF.h)(zC), [yC, kC] = (0, wC.useState)(null), [GC, vC] = (0, wC.useState)(null);
      (0, wC.useLayoutEffect)((() => {
        if (!yC) return;
        const CC = () => {
          const CC = yC.offsetWidth,
            FC = yC.offsetHeight;
          vC((zC => zC && zC.width === CC && zC.height === FC ? zC : {
            width: CC,
            height: FC
          }))
        };
        CC();
        const FC = new ResizeObserver(CC);
        return FC.observe(yC), () => {
          FC.disconnect()
        }
      }), [yC]);
      return (0, KC.jsxs)(KC.Fragment, {
        children: [(0, KC.jsx)("div", {
          ref: kC,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: GC && GC.width > 8 && GC.height > 8 && (0, KC.jsx)("svg", {
            viewBox: `0 0 ${GC.width} ${GC.height}`,
            children: (0, KC.jsx)("path", {
              ref: FC.bindCountdown,
              d: `M${GC.width/2} 2H${GC.width-2}V${GC.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === IC ? (0, KC.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, KC.jsx)(oC.d, {
            name: "arrows-rotate"
          }), " ", cC("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, gC)
          })]
        }) : (0, KC.jsx)(lF, {
          kind: IC
        }, IC)]
      })
    }

    function LF(CC) {
      let {
        scarf: FC,
        hat: zC
      } = CC;
      return (0, KC.jsxs)(KC.Fragment, {
        children: [(0, KC.jsx)(QF, {
          scarf: FC,
          className: "SecretSantaClueChip"
        }), null !== zC && (0, KC.jsxs)(KC.Fragment, {
          children: [(0, KC.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, KC.jsx)(uF, {
            hat: zC,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function lF(CC) {
      let {
        kind: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)(), {
        icon: IC,
        text: wC
      } = TF[FC];
      return (0, KC.jsxs)("div", {
        className: yC()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${FC}`),
        children: [(0, KC.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, KC.jsx)(oC.d, {
            name: IC
          })
        }), " ", zC(wC)]
      })
    }
    const eF = "SecretSantaTip",
      sF = (0, wC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const {
          t: zC
        } = (0, pC.D)(), IC = (0, MC.g)(QC, FC.tips.getShown());
        return IC ? (0, KC.jsxs)(iF.d, {
          level: 3,
          surface: "panel",
          className: yC()(eF, {
            Naughty: "naughty" === IC.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, KC.jsx)(iF.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, KC.jsx)(oC.d, {
              name: bC[IC.tip]
            })
          }), (0, KC.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === IC.tip ? (0, KC.jsxs)(KC.Fragment, {
              children: [(0, KC.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: zC("secretSantaHud:naughty")
              }), (0, KC.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, KC.jsx)(jF, {
                  clue: IC.clue
                })
              }), (0, KC.jsx)("span", {
                className: "SecretSantaTipRule",
                children: zC("secretSantaHud:naughtyRule")
              })]
            }) : (0, KC.jsxs)(KC.Fragment, {
              children: [(0, KC.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, KC.jsx)(oC.d, {
                  name: "lightbulb"
                }), " ", zC("secretSantaHud:tipTitle")]
              }), (0, KC.jsx)("span", {
                className: "SecretSantaTipLine",
                children: zC(`secretSantaHud:tip_${IC.tip}`)
              })]
            })
          })]
        }, IC.id) : null
      }));

    function jF(CC) {
      let {
        clue: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)();
      switch (FC.kind) {
        case "look":
          return (0, KC.jsx)(KC.Fragment, {
            children: hF(zC("secretSantaHud:naughtyLook", {
              clue: ZF
            }), null === FC.hat ? (0, KC.jsx)(QF, {
              scarf: FC.scarf
            }) : (0, KC.jsx)(dF, {
              scarf: FC.scarf,
              hat: FC.hat
            }))
          });
        case "district":
          return (0, KC.jsx)(KC.Fragment, {
            children: hF(zC("secretSantaHud:naughtyDistrict", {
              district: ZF
            }), (0, KC.jsx)(qF, {
              district: FC.district
            }))
          });
        case "hunting":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return FC
      }
    }
    var KF = zC(2719);

    function YF(CC, FC, zC, IC) {
      if (!0 !== (null === CC || void 0 === CC ? void 0 : CC.santaStatusFirstMatch)) return null;
      if (0 !== IC) return {
        kind: "santaClose"
      };
      if ("lost" === (null === FC || void 0 === FC ? void 0 : FC.santaHintState)) return {
        kind: "lost"
      };
      if (!FC || "hunting" !== FC.santaHintState || null === FC.santaHintTargetName) return {
        kind: "blend"
      };
      if (null !== FC.santaHintScarf) return {
        kind: "look",
        scarf: FC.santaHintScarf
      };
      const wC = null === zC || void 0 === zC ? void 0 : zC.santaMarketDistricts[FC.santaHintDistrict];
      return wC ? {
        kind: "district",
        district: wC
      } : {
        kind: "blend"
      }
    }
    const rF = "SecretSantaNextStep",
      AF = (0, wC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const {
          status: zC,
          hint: IC,
          market: wC,
          bells: cC
        } = (0, MC.g)(TC, FC.getView()), gC = YF(zC, IC, wC, cC);
        return gC ? (0, KC.jsxs)(iF.d, {
          level: 3,
          surface: "hud",
          className: yC()(rF, {
            Danger: "santaClose" === gC.kind
          }),
          children: [(0, KC.jsx)(oC.d, {
            name: "santaClose" === gC.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, KC.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, KC.jsx)(oF, {
              step: gC
            })
          })]
        }) : null
      }));

    function oF(CC) {
      let {
        step: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)(), {
        isTouchScreen: IC
      } = (0, kC.q)(["isTouchScreen"]), wC = (0, GC.C)();
      switch (FC.kind) {
        case "santaClose":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:stepLost")
          });
        case "district":
          return (0, KC.jsx)(KC.Fragment, {
            children: hF(zC("secretSantaHud:stepDistrict", {
              district: ZF
            }), (0, KC.jsxs)("span", {
              className: yC()("SecretSantaDistrictName", `District-${FC.district}`),
              children: [(0, KC.jsx)(oC.d, {
                name: VF(FC.district)
              }), " ", zC(`secretSantaHud:district_${FC.district}`)]
            }))
          });
        case "look":
          return IC && !wC ? (0, KC.jsx)(KC.Fragment, {
            children: hF(zC("secretSantaHud:stepLookTouch", {
              clue: ZF,
              give: zC("secretSantaHud:giveKey")
            }), (0, KC.jsx)(QF, {
              scarf: FC.scarf
            }))
          }) : (0, KC.jsx)(KC.Fragment, {
            children: hF(zC("secretSantaHud:stepLookKey", {
              clue: ZF,
              key: EF
            }), (0, KC.jsx)(QF, {
              scarf: FC.scarf
            }), (0, KC.jsx)(KF.b, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, KC.jsx)(KC.Fragment, {
            children: zC("secretSantaHud:stepBlend")
          });
        default:
          return FC
      }
    }
    const Cz = "SecretSantaRushBanner",
      Fz = {
        animationDuration: "4500ms"
      },
      zz = (0, wC.memo)((function(CC) {
        let {
          shownAt: FC
        } = CC;
        const {
          t: zC
        } = (0, pC.D)(), IC = (0, tF.h)(0 === FC ? 0 : FC + 4500);
        return 0 === FC || 0 === IC ? null : (0, KC.jsxs)(iF.d, {
          level: 3,
          className: Cz,
          style: Fz,
          children: [(0, KC.jsx)(iF.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, KC.jsx)(oC.d, {
              name: "bells"
            })
          }), (0, KC.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, KC.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: zC("secretSantaHud:rushTitle")
            }), (0, KC.jsx)("span", {
              className: "SecretSantaRushLine",
              children: zC("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Iz(CC) {
      let {
        litAt: FC,
        hunters: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = (0, tF.h)(FC);
      return (0, KC.jsxs)("span", {
        className: yC()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: wC <= 0
        }),
        children: [(0, KC.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, KC.jsx)(oC.d, {
            name: PF
          })
        }), " ", wC > 0 ? IC("secretSantaHud:treeLightsOn", {
          seconds: wC
        }) : IC(zC > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function wz(CC) {
      let {
        on: FC
      } = CC;
      return (0, KC.jsx)("span", {
        className: yC()("SecretSantaTreeLightString", {
          On: FC
        }),
        "aria-hidden": "true"
      })
    }
    const cz = (0, wC.memo)((function(CC) {
      var FC, zC;
      let {
        controller: wC,
        market: cC,
        hint: gC,
        pulse: kC,
        treeLightsOn: GC,
        santaDistricts: vC
      } = CC;
      const {
        t: nC
      } = (0, pC.D)(), MC = null !== (FC = null === gC || void 0 === gC ? void 0 : gC.santaHintState) && void 0 !== FC ? FC : "none", NC = "hunting" === MC && gC ? gC.santaHintDistrict : -1, iC = null !== (zC = null === cC || void 0 === cC ? void 0 : cC.santaMarketDistricts) && void 0 !== zC ? zC : IC, tC = "hunting" === MC && cC && gC ? gz(cC, gC) : null;
      return (0, KC.jsxs)(iF.d, {
        level: 3,
        ref: wC.bindMap,
        className: yC()("SecretSantaMinimap", `State-${MC}`, {
          WithCircle: null !== tC
        }),
        children: [(0, KC.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, KC.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: iC.map(((CC, FC) => (0, KC.jsxs)("div", {
            className: yC()("SecretSantaDistrict", `District-${CC}`, {
              Target: FC === NC
            }),
            "data-district": FC,
            children: [(0, KC.jsx)(iF.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, KC.jsx)(oC.d, {
                name: VF(CC)
              })
            }), (0, KC.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: nC(`secretSantaHud:district_${CC}`)
            }), "greatTree" === CC && (0, KC.jsx)(wz, {
              on: GC
            })]
          }, CC)))
        }), NC >= 0 && (0, KC.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: yz(NC),
          children: [(0, KC.jsx)("div", {
            ref: wC.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, KC.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, kC)]
        }), vC.map((CC => (0, KC.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: yz(CC),
          "aria-label": nC("secretSantaHud:santaArea"),
          children: (0, KC.jsx)(iF.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, KC.jsx)(oC.d, {
              name: SF
            })
          })
        }, CC))), tC && (0, KC.jsxs)("div", {
          ref: wC.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, KC.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${tC.left}%`,
              top: `${tC.top}%`,
              width: `${tC.size}%`,
              height: `${tC.size}%`
            }
          }, tC.contract), (0, KC.jsx)(iF.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${tC.badgeLeft}%`,
              top: `${tC.badgeTop}%`
            },
            children: (0, KC.jsx)(oC.d, {
              name: UF
            })
          }, `badge-${tC.contract}`)]
        }), (0, KC.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, KC.jsx)("div", {
            ref: wC.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, KC.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, KC.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, KC.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, KC.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === MC && (0, KC.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, KC.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, KC.jsx)(oC.d, {
              name: "snowflake"
            })
          }), (0, KC.jsx)("span", {
            className: "SmallTextBold",
            children: nC("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function gz(CC, FC) {
      const {
        santaHintCircleX: zC,
        santaHintCircleZ: IC,
        santaHintCircleR: wC,
        santaHintContract: cC
      } = FC;
      if (null === zC || null === IC || wC <= 0) return null;
      const [gC, yC] = UC(CC, zC, IC), kC = 200 * wC / CC.santaMarketSize, GC = kz(gC), vC = Math.sqrt(Math.max(0, (kC / 2) ** 2 - (GC - gC) ** 2));
      return {
        left: gC,
        top: yC,
        size: kC,
        contract: cC,
        badgeLeft: GC,
        badgeTop: kz(yC - vC >= 9 ? yC - vC : yC + vC)
      }
    }

    function yz(CC) {
      const [FC, zC] = SC(CC);
      return {
        left: `${FC}%`,
        top: `${zC}%`
      }
    }

    function kz(CC) {
      return Math.min(91, Math.max(9, CC))
    }

    function Gz(CC) {
      let {
        bells: FC
      } = CC;
      return (0, KC.jsx)("div", {
        className: yC()("SecretSantaFrost", `Bells-${FC}`),
        "aria-hidden": "true",
        children: (0, KC.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function vz(CC) {
      let {
        bells: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)();
      return (0, KC.jsxs)("span", {
        className: yC()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${FC}`),
        children: [(0, KC.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, KC.jsx)(oC.d, {
            name: "bell"
          })
        }), " ", zC(2 === FC ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const pz = [],
      nz = [aF, Cz, eF, rF];

    function Mz(CC) {
      var FC, zC;
      let {
        controller: IC
      } = CC;
      const wC = (0, MC.g)(TC, IC.getView());
      return (0, KC.jsxs)(KC.Fragment, {
        children: [wC.shown && (0, KC.jsx)(Gz, {
          bells: wC.bells
        }), (0, KC.jsx)("div", {
          ref: IC.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, KC.jsx)(JF, {
          controller: IC,
          naughtyEndsAt: wC.naughtyEndsAt
        }), wC.shown && (0, KC.jsxs)(KC.Fragment, {
          children: [(0, KC.jsx)(Uz, {
            controller: IC,
            status: wC.status,
            endsAt: wC.endsAt,
            bells: wC.bells,
            treeLitAt: wC.treeLitAt,
            rush: wC.rush,
            rushBannerAt: wC.rushBannerAt
          }), (0, KC.jsx)(Nz, {
            controller: IC,
            market: wC.market,
            hint: wC.hint,
            pulse: wC.pulse,
            treeLightsOn: 0 !== wC.treeLitAt,
            rush: wC.rush,
            santaDistricts: null !== (FC = null === (zC = wC.status) || void 0 === zC ? void 0 : zC.santaStatusSantaDistricts) && void 0 !== FC ? FC : pz
          }), (0, KC.jsx)(nF.e, {
            children: (0, KC.jsx)(BF, {
              controller: IC,
              market: wC.market,
              hint: wC.hint,
              nextHintAt: wC.nextHintAt,
              pulse: wC.pulse,
              rush: wC.rush
            })
          })]
        })]
      })
    }

    function Nz(CC) {
      let {
        controller: FC,
        market: zC,
        hint: IC,
        pulse: cC,
        treeLightsOn: gC,
        rush: kC,
        santaDistricts: GC
      } = CC;
      const {
        t: vC
      } = (0, pC.D)(), [nC, MC] = (0, wC.useState)(null);
      (0, FF.z)(nC, iz);
      const NC = kC ? GC : pz;
      return (0, KC.jsx)("div", {
        ref: MC,
        className: yC()("SecretSantaMapPanel", {
          WithLegendRoom: kC
        }),
        children: (0, KC.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, KC.jsx)(cz, {
            controller: FC,
            market: zC,
            hint: IC,
            pulse: cC,
            treeLightsOn: gC,
            santaDistricts: NC
          }), kC && (0, KC.jsxs)(iF.d, {
            level: 3,
            surface: "hud",
            className: yC()("SecretSantaMapLegend", {
              Empty: 0 === NC.length
            }),
            children: [(0, KC.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, KC.jsx)(oC.d, {
                name: SF
              })
            }), (0, KC.jsx)("span", {
              children: vC("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function iz(CC) {
      const FC = () => {
        const FC = CC.getBoundingClientRect();
        let zC = 0;
        for (const CC of fz()) CC.left < FC.right && CC.right > FC.left && (zC = Math.max(zC, CC.bottom));
        const IC = (0, FF.s)(FC.left, FC.right, zC);
        tz(CC, "--ss-map-top", zC + 6), tz(CC, "--ss-map-bottom", null === IC ? null : (0, FF.m)(CC) - IC + 6)
      };
      FC();
      const zC = Jz(FC);
      return {
        layout: FC,
        clear: () => {
          zC(), CC.style.removeProperty("--ss-map-top"), CC.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function tz(CC, FC, zC) {
      const IC = null === zC ? "" : `${Math.ceil(zC)}px`;
      CC.style.getPropertyValue(FC) !== IC && CC.style.setProperty(FC, IC)
    }

    function Jz(CC) {
      const FC = document.querySelector(`.${MF.J}`),
        zC = new ResizeObserver(CC);
      for (const cC of [document.querySelector(MF.G), FC]) cC && zC.observe(cC);
      const IC = new MutationObserver(CC),
        wC = null === FC || void 0 === FC ? void 0 : FC.querySelector(".TopRightElementsRight");
      return wC && IC.observe(wC, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        zC.disconnect(), IC.disconnect()
      }
    }

    function fz() {
      const CC = `.${MF.J}`,
        FC = document.querySelectorAll(`${MF.G}, ${CC} .TopRightIcon, ${CC} .CondensedSocialBarInner`);
      return Array.from(FC, (CC => CC.getBoundingClientRect())).filter((CC => CC.width > 0 && CC.height > 0))
    }
    const Uz = (0, wC.memo)((function(CC) {
      let {
        controller: FC,
        status: zC,
        endsAt: IC,
        bells: cC,
        treeLitAt: gC,
        rush: yC,
        rushBannerAt: kC
      } = CC;
      const {
        t: GC
      } = (0, pC.D)(), [vC, nC] = (0, wC.useState)(null);
      return Sz(vC), (0, KC.jsxs)("div", {
        ref: nC,
        className: "SecretSantaTop",
        children: [(0, KC.jsxs)(iF.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, KC.jsx)(Pz, {
            endsAt: IC,
            rush: yC
          }), zC && (0, KC.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, KC.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, KC.jsx)(oC.d, {
                name: "star"
              }), " ", zC.santaStatusPoints]
            }, zC.santaStatusPoints), (0, KC.jsx)("span", {
              className: "SecretSantaRank",
              children: GC("secretSantaHud:rank", {
                rank: zC.santaStatusRank,
                players: zC.santaStatusPlayers
              })
            })]
          })]
        }), zC && (0, KC.jsx)(Wz, {
          status: zC,
          bells: cC,
          treeLitAt: gC
        }), (0, KC.jsx)(AF, {
          controller: FC
        }), (0, KC.jsx)(RF, {
          controller: FC
        }), (0, KC.jsx)(zz, {
          shownAt: kC
        }), (0, KC.jsx)(sF, {
          controller: FC
        })]
      })
    }));

    function Sz(CC) {
      (0, wC.useLayoutEffect)((() => {
        if (!CC) return;
        const FC = document.documentElement;
        let zC = 0,
          IC = window.innerWidth;
        const wC = () => {
            CC.style.removeProperty("top");
            const IC = fz(),
              wC = Array.from(CC.children).filter((CC => CC instanceof HTMLElement && !nz.some((FC => CC.classList.contains(FC))))),
              cC = CC.getBoundingClientRect(),
              gC = CC => {
                const FC = cC.left + CC.offsetLeft,
                  zC = cC.top + CC.offsetTop;
                return {
                  left: FC,
                  right: FC + CC.offsetWidth,
                  top: zC,
                  bottom: zC + CC.offsetHeight
                }
              },
              yC = wC.map(gC);
            let kC = 0;
            for (let CC = 0; CC < IC.length; CC++) {
              let CC = kC;
              for (const FC of yC)
                for (const zC of IC) {
                  FC.left < zC.right + MF.y && FC.right > zC.left - MF.y && FC.top + kC < zC.bottom + 4 && FC.bottom + kC > zC.top && (CC = Math.max(CC, Math.ceil(zC.bottom + 4 - FC.top)))
                }
              if (CC === kC) break;
              kC = CC
            }
            kC > 0 && (CC.style.top = `${CC.getBoundingClientRect().top+kC}px`);
            const GC = CC.querySelector(`:scope > .${rF}`),
              vC = Math.max(0, ...[...yC, ...GC ? [gC(GC)] : []].map((CC => CC.bottom - cC.top)));
            (0, NF.t)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (zC = Math.max(zC, Math.ceil(CC.getBoundingClientRect().top + vC)), FC.style.setProperty("--ss-top-bar-bottom", `${zC}px`))
          },
          cC = () => {
            window.innerWidth !== IC && (IC = window.innerWidth, zC = 0), wC()
          };
        wC();
        const gC = new ResizeObserver(wC);
        gC.observe(CC);
        const yC = Jz(wC),
          kC = new MutationObserver((CC => {
            CC.some((CC => {
              const FC = CC.target instanceof Element ? CC.target : CC.target.parentElement;
              return !(null !== FC && void 0 !== FC && FC.closest(".SecretSantaClock"))
            })) && wC()
          }));
        kC.observe(CC, {
          childList: !0,
          subtree: !0,
          characterData: !0
        });
        const GC = new MutationObserver((CC => {
            CC.some((CC => CC.target instanceof Element && CC.target.classList.contains("Chat"))) && wC()
          })),
          vC = document.querySelector(".TopLeftElements");
        return vC && GC.observe(vC, {
          attributes: !0,
          attributeFilter: ["class"],
          subtree: !0
        }), window.addEventListener("resize", cC), () => {
          gC.disconnect(), yC(), kC.disconnect(), GC.disconnect(), window.removeEventListener("resize", cC), FC.style.removeProperty("--ss-top-bar-bottom")
        }
      }), [CC])
    }

    function Pz(CC) {
      let {
        endsAt: FC,
        rush: zC
      } = CC;
      const IC = (0, tF.h)(FC);
      return 0 === FC ? (0, KC.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, KC.jsxs)("span", {
        className: yC()("SecretSantaClock", {
          Rush: zC,
          Urgent: IC <= 30
        }),
        children: [(0, KC.jsx)(oC.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, KC.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, tF.b)(IC)
        }, zC ? IC : void 0)]
      })
    }
    const Wz = (0, wC.memo)((function(CC) {
      let {
        status: FC,
        bells: zC,
        treeLitAt: IC
      } = CC;
      const {
        t: wC
      } = (0, pC.D)(), cC = Math.min(2, Math.max(0, FC.santaStatusHunters)), gC = FC.santaStatusScarf, yC = (0, KC.jsx)(dF, {
        scarf: gC,
        hat: FC.santaStatusHat
      });
      let kC = (0, KC.jsx)("span", {
        children: hF(wC("secretSantaHud:youWearLook", {
          look: ZF
        }), yC)
      });
      if (FC.santaStatusKnown) {
        const CC = FC.santaStatusHatKnown ? hF(wC("secretSantaHud:spottedLook", {
          look: ZF
        }), yC) : hF(wC("secretSantaHud:spottedScarf", {
          scarf: ZF
        }), (0, KC.jsx)(QF, {
          scarf: gC
        }));
        kC = (0, KC.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, KC.jsx)(oC.d, {
            name: "eye"
          }), " ", CC]
        })
      }
      let GC = null;
      return 0 !== IC ? GC = (0, KC.jsx)(Iz, {
        litAt: IC,
        hunters: cC
      }) : 0 !== zC ? GC = (0, KC.jsx)(vz, {
        bells: zC
      }) : cC > 0 && (GC = (0, KC.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, KC.jsx)(oC.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", wC(1 === cC ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, KC.jsxs)(iF.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [GC, kC]
      }, cC)
    }));
    var Vz = zC(4830);
    const az = [226, 36, 52],
      Hz = [246, 250, 255],
      Rz = [168, 214, 255],
      Oz = [24, 24, 28],
      bz = [44, 44, 50],
      xz = [112, 112, 122],
      Zz = [255, 112, 36];

    function Ez(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [CC[0], CC[1], CC[2], zC],
        maxColor: [FC[0], FC[1], FC[2], zC]
      }, {
        timeFraction: 1,
        minColor: [CC[0], CC[1], CC[2], 0],
        maxColor: [FC[0], FC[1], FC[2], 0]
      }]
    }

    function Qz(CC, FC, zC) {
      let [IC, wC, cC] = CC;
      return {
        pos1: [IC - FC, wC, cC - FC],
        pos2: [IC + FC, wC + zC, cC + FC]
      }
    }

    function Dz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const zC = .45 * FC;
      return [{
        texture: "square_particle",
        ...Qz(CC, zC, 1.4 * FC),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * FC,
        maxSize: .34 * FC,
        manualEmitCount: Math.round(26 * FC),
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
        colorGradients: Ez(bz, xz, .95),
        hideDist: 48,
        blendMode: Vz.e.Standard
      }, {
        texture: "square_particle",
        ...Qz(CC, .6 * zC, 1.2 * FC),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * FC),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Oz[0], Oz[1], Oz[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Oz[0], Oz[1], Oz[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Vz.e.Standard
      }, {
        texture: "glint",
        ...Qz(CC, .7 * zC, 1.2 * FC),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * FC),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ez(Zz, az),
        hideDist: 48,
        blendMode: Vz.e.Add
      }]
    }

    function uz(CC, FC) {
      return {
        texture: "glint",
        ...Qz(CC, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: FC,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ez(Hz, Rz),
        hideDist: 16,
        blendMode: Vz.e.Add
      }
    }
    var qz = zC(119);
    const dz = "harp_pling",
      hz = "cloth1",
      Tz = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Bz = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Xz = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      mz = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Lz = "keysJingle",
      lz = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ez = [.6, 1.35],
      sz = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function jz(CC, FC) {
      return 1 === FC ? CC : {
        ...CC,
        manualEmitCount: Math.max(1, Math.round(CC.manualEmitCount * FC))
      }
    }
    class Kz {
      constructor(CC, FC) {
        this.api = CC, this.localPlayerId = FC, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qz.isMobile)() ? .6 : 1, CC.preloadSounds([dz, Lz, hz])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(CC) {
        const FC = this.hint;
        this.hint = CC, "none" !== CC.santaHintState && (FC && FC.santaHintContract === CC.santaHintContract ? null === FC.santaHintScarf && null !== CC.santaHintScarf ? this.play(Bz) : null === FC.santaHintHat && null !== CC.santaHintHat && this.play(Xz) : this.play(Tz))
      }
      receiveStatus(CC) {
        (CC.santaStatusKnown && !this.spotted || CC.santaStatusHatKnown && !this.hatSpotted) && this.play(mz), this.spotted = CC.santaStatusKnown, this.hatSpotted = CC.santaStatusHatKnown;
        const FC = !0 === CC.santaStatusRush;
        if (FC !== this.rush) {
          if (this.rush = FC, FC) {
            const [CC, FC] = ez;
            this.api.playSound(this.localPlayerId, Lz, CC, FC), this.play(sz)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, hz, .5, 1.2)
      }
      setBells(CC) {
        this.bells = CC;
        const FC = lz[CC],
          [zC, IC] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((CC, wC) => {
          var cC;
          const [gC, yC] = null !== (cC = FC[wC]) && void 0 !== cC ? cC : [0, 1], kC = Math.min(1, gC * zC), GC = yC * IC;
          var vC;
          (0 === kC && CC.target > 0 && CC.sound && this.stopLater(CC), CC.target = kC, kC > 0 && GC !== CC.rate) && (CC.rate = GC, null === (vC = CC.sound) || void 0 === vC || vC.rate(GC))
        }))
      }
      receiveFx(CC) {
        let {
          santaFxKind: FC,
          santaFxAt: zC
        } = CC;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === FC) zC && this.burst(Dz(zC));
          else if ("toTunnel" === FC) this.later(300, (() => {
          const [CC, FC, zC] = this.ahead();
          this.burst([uz([CC, FC - 1, zC], 36)])
        }));
        else {
          const [CC, FC, zC] = this.ahead();
          this.burst(Dz([CC, FC - .6, zC], .8))
        }
      }
      frame(CC) {
        const {
          cameraPosition: FC,
          cameraDirection: zC
        } = CC;
        this.camera[0] = FC[0], this.camera[1] = FC[1], this.camera[2] = FC[2], this.look[0] = zC[0], this.look[1] = zC[1], this.look[2] = zC[2];
        const IC = performance.now(),
          wC = Math.min(.1, (IC - (this.lastFrameAt || IC)) / 1e3);
        this.lastFrameAt = IC;
        for (const gC of this.layers) {
          if (0 === gC.volume && 0 === gC.target && !gC.sound) continue;
          gC.target > 0 && !gC.sound && (gC.sound = this.api.playSound(this.localPlayerId, Lz, 0, gC.rate, void 0, !0));
          const CC = (gC.target > gC.volume ? 3 : 1.2) * wC;
          var cC;
          if (gC.volume = gC.target > gC.volume ? Math.min(gC.target, gC.volume + CC) : Math.max(gC.target, gC.volume - CC), gC.volume <= 0 && 0 === gC.target) this.silence(gC);
          else null === (cC = gC.sound) || void 0 === cC || cC.setRelativeVolume(gC.volume)
        }
      }
      dispose() {
        for (const CC of this.timers) window.clearTimeout(CC);
        this.timers.clear();
        for (const CC of this.layers) CC.target = 0, this.silence(CC)
      }
      silence(CC) {
        var FC;
        null === (FC = CC.sound) || void 0 === FC || FC.stop(), CC.sound = null, CC.volume = 0
      }
      stopLater(CC) {
        const FC = CC.sound,
          zC = window.setTimeout((() => {
            this.timers.delete(zC), CC.sound === FC && 0 === CC.target && this.silence(CC)
          }), CC.volume / 1.2 * 1e3 + 150);
        this.timers.add(zC)
      }
      ahead() {
        const [CC, FC, zC] = this.camera, [IC, wC, cC] = this.look;
        return [CC + 1.8 * IC, FC + 1.8 * wC - .35, zC + 1.8 * cC]
      }
      later(CC, FC) {
        const zC = window.setTimeout((() => {
          this.timers.delete(zC), FC()
        }), CC);
        this.timers.add(zC)
      }
      play(CC) {
        for (const [FC, zC, IC] of CC) 0 === FC ? this.api.playSound(this.localPlayerId, dz, zC, IC) : this.later(FC, (() => {
          this.api.playSound(this.localPlayerId, dz, zC, IC)
        }))
      }
      burst(CC) {
        for (const FC of CC) this.api.playParticleEffect(jz(FC, this.particleShare))
      }
    }
    class Yz {
      constructor(CC) {
        this.api = CC, this.wait = null
      }
      Mn(CC) {
        const FC = performance.now();
        this.wait = {
          min: CC.santaFlyoverMin,
          max: CC.santaFlyoverMax,
          start: CC.santaFlyoverStart,
          until: FC + CC.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: FC
        }
      }
      frame(CC) {
        const FC = this.wait;
        if (!FC) return;
        const zC = performance.now(),
          IC = zC - FC.lastFrameAt;
        FC.lastFrameAt = zC, zC > FC.until ? this.wait = null : null !== FC.loadedAt ? (FC.settledFrames = IC <= 60 ? FC.settledFrames + 1 : 0, FC.settledFrames >= 6 && zC - FC.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : CC && this.isLoaded(FC, CC) && (FC.loadedAt = zC)
      }
      isLoaded(CC, FC) {
        let {
          min: zC,
          max: IC,
          start: wC
        } = CC;
        if (FC[0] < zC[0] || FC[0] > IC[0] || FC[2] < zC[2] || FC[2] > IC[2]) return !1;
        const cC = cF.j.yn,
          gC = CC => CC.map((CC => Math.floor(CC / cC))),
          yC = [gC(FC), gC(wC)],
          [kC, GC] = [gC(zC), gC(IC)];
        for (let vC = kC[0]; vC <= GC[0]; vC++)
          for (let CC = kC[1]; CC <= GC[1]; CC++)
            for (let FC = kC[2]; FC <= GC[2]; FC++) {
              if (yC.some((zC => {
                  let [IC, wC, cC] = zC;
                  return (vC - IC) ** 2 + (CC - wC) ** 2 + (FC - cC) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(vC * cC, CC * cC, FC * cC)) return !1
            }
        return !0
      }
    }

    function rz(CC, FC) {
      const zC = Math.max(CC, FC);
      return zC < 1400 ? Math.pow(1400 / zC, .45) : 1
    }
    var Az = zC(1701);
    class oz {
      constructor(CC) {
        this.api = CC, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var CC, FC, zC;
        const IC = (0, Az.xb)().gameRender(),
          wC = null !== (CC = null === IC || void 0 === IC ? void 0 : IC.backing) && void 0 !== CC ? CC : null === IC || void 0 === IC ? void 0 : IC.canvas,
          cC = null !== (FC = null === wC || void 0 === wC ? void 0 : wC.width) && void 0 !== FC ? FC : 0,
          gC = null !== (zC = null === wC || void 0 === wC ? void 0 : wC.height) && void 0 !== zC ? zC : 0;
        if (cC <= 0 || gC <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const yC = window.innerWidth / window.innerHeight,
          kC = rz(cC, gC),
          GC = this.sent;
        if (GC && Math.abs(yC / GC.aspect - 1) < .02 && Math.abs(kC / GC.tagScale - 1) < .02) return;
        this.sent = {
          aspect: yC,
          tagScale: kC
        };
        const vC = {
          santaViewAspect: yC,
          santaTagScale: kC
        };
        this.api.sendMessageToServer("secretSantaView", vC)
      }
    }
    var CI = zC(66452),
      FI = zC(66460),
      zI = zC(4851);
    const II = [{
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
      wI = (0, wC.memo)((function() {
        const {
          t: CC
        } = (0, pC.D)();
        return (0, KC.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [II.map((FC => {
            let {
              icon: zC,
              title: IC,
              line: wC,
              points: cC
            } = FC;
            return (0, KC.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, KC.jsx)(iF.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, KC.jsx)(oC.d, {
                  name: zC
                })
              }), (0, KC.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, KC.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: CC(IC)
                }), (0, KC.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: CC(wC, {
                    points: cC
                  })
                })]
              })]
            }, IC)
          })), (0, KC.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, KC.jsx)(oC.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, KC.jsx)("span", {
              children: CC("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      cI = "secretSantaIntroShown";
    class gI {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = CC => {
          this.element = CC, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(CC) {
        this.armedUntil = performance.now() + CC + 3e3
      }
      close() {
        const CC = performance.now();
        this.closable(CC) && this.fadeOut(CC, 1)
      }
      frame(CC) {
        const FC = performance.now(),
          zC = this.snowAlpha(FC);
        if ("off" === this.stage) {
          if (!(zC >= 1 && (!CC || FC < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", FC)
        }
        const IC = Math.min(1, (FC - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (zC >= 1) return void this.draw(IC);
          if (!(FC < this.armedUntil)) return zC > 0 ? void this.draw(IC * zC) : (this.setStage("off", FC), void this.draw(0));
          this.armedUntil = 0, this.startIntro(FC, IC)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(FC)), this.snowCleared ||= zC <= 0, !(FC >= this.introUntil || this.snowCleared && zC > 0)) return void this.draw(IC);
          this.fadeOut(FC, this.drawn)
        }
        const wC = this.outFrom * (1 - (FC - this.stageAt) / 200);
        wC <= 0 && this.setStage("off", FC), this.draw(Math.max(0, wC))
      }
      closable(CC) {
        return "intro" === this.stage && CC - this.stageAt >= 1e3
      }
      setStage(CC, FC) {
        this.stage = CC, this.stageAt = FC, this.drawClosable(!1)
      }
      startIntro(CC, FC) {
        const zC = this.introCount();
        vC.k.setItem(cI, zC + 1), this.introUntil = CC + (zC < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", CC), this.stageAt = CC - 300 * FC
      }
      fadeOut(CC, FC) {
        this.outFrom = Math.max(0, FC), this.setStage("out", CC)
      }
      introCount() {
        var CC;
        return null !== (CC = vC.k.getItem(cI)) && void 0 !== CC ? CC : 0
      }
      snowAlpha(CC) {
        var FC, zC, IC, wC;
        (null === (FC = this.fade) || void 0 === FC || !FC.isConnected) && CC - this.fadeLookedAt >= 250 && (this.fadeLookedAt = CC, this.fade = document.querySelector(`[${zI.e}]`));
        const cC = null === (zC = this.fade) || void 0 === zC ? void 0 : zC.style;
        if (!cC || "none" === cC.display) return 0;
        const gC = null !== (IC = null === (wC = cC.backgroundColor.match(/\d+/g)) || void 0 === wC ? void 0 : wC.slice(0, 3).map(Number)) && void 0 !== IC ? IC : [];
        return 3 === gC.length && gC.every((CC => CC >= 200)) && Number(cC.opacity) || 0
      }
      draw(CC) {
        const FC = Math.round(100 * CC) / 100;
        this.element && FC !== this.drawn && (this.drawn = FC, this.element.style.opacity = String(FC), this.element.style.display = FC > 0 ? "flex" : "none")
      }
      drawClosable(CC) {
        this.element && CC !== this.drawnClosable && (this.drawnClosable = CC, this.element.classList.toggle("Closable", CC))
      }
    }
    const yI = (0, wC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const {
          t: zC
        } = (0, pC.D)(), {
          isTouchScreen: IC
        } = (0, kC.q)(["isTouchScreen"]), cC = (0, GC.C)();
        return (0, wC.useEffect)((() => {
          const CC = () => {
            FC.close()
          };
          return window.addEventListener("pointerdown", CC, !0), () => {
            window.removeEventListener("pointerdown", CC, !0)
          }
        }), [FC]), (0, KC.jsx)("div", {
          ref: FC.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, KC.jsxs)(iF.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, KC.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, KC.jsx)(oC.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), zC("secretSantaHud:titleName")]
            }), (0, KC.jsx)(wI, {}), !cC && (0, KC.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, KC.jsx)(oC.d, {
                name: IC ? "hand-back-point-up" : "computer-mouse"
              }), zC(IC ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      kI = "SecretSantaMode";

    function GI(CC) {
      document.body.classList.toggle("SecretSantaPodium", CC)
    }
    const vI = function(CC, FC, zC, IC) {
      let {
        localPlayerId: gC
      } = IC;
      const yC = new eC((() => {
          var CC;
          null === (CC = nC) || void 0 === CC || CC.wrapStarted()
        })),
        kC = new gI,
        GC = [0, 0, 0];
      let vC = null,
        pC = null,
        nC = null,
        MC = null,
        NC = null,
        iC = null,
        tC = null,
        JC = null;
      const fC = CC => {
          vC && null !== CC && CC !== gC && !JC && (JC = {
            target: CC,
            at: performance.now(),
            first: null
          })
        },
        UC = (CC, FC) => {
          JC = null, yC.pressGift(CC.at, FC)
        },
        SC = (CC, FC, zC) => {
          const IC = [0, 0, 0];
          zC && CC.readDrawnPosition(FC.target, IC) ? FC.first ? UC(FC, hC(zC, FC.first.pos, IC, (performance.now() - FC.first.at) / 1e3)) : FC.first = {
            pos: IC,
            at: performance.now()
          } : UC(FC, null)
        };
      return {
        onCreate: CC => {
          vC = CC, document.body.classList.add(kI), nC = new Kz(CC, gC), MC = new CI.c(CC, FI.d), NC = new Yz(CC), iC = new oz(CC);
          const FC = new pF(CC, (FC => {
            const zC = {
              santaGiveTarget: FC
            };
            CC.sendMessageToServer("secretSantaGive", zC), fC(FC)
          }));
          tC = FC, pC = (0, cC.R)((0, wC.createElement)(wC.Fragment, null, (0, wC.createElement)(Mz, {
            controller: yC
          }), (0, wC.createElement)(IF, {
            controller: yC,
            aim: FC
          }), (0, wC.createElement)(rC, {
            controller: yC
          }), (0, wC.createElement)(yI, {
            controller: kC
          })))
        },
        onClose: () => {
          var CC, FC, zC, IC, wC;
          document.body.classList.remove(kI), GI(!1), null === (CC = pC) || void 0 === CC || CC(), pC = null, yC.dispose(), null === (FC = nC) || void 0 === FC || FC.dispose(), nC = null, null === (zC = MC) || void 0 === zC || zC.dispose(), MC = null, NC = null, null === (IC = iC) || void 0 === IC || IC.dispose(), iC = null, null === (wC = tC) || void 0 === wC || wC.dispose(), tC = null, vC = null
        },
        onPlayerAltAction: (CC, FC, zC, IC, wC, cC) => {
          fC(cC)
        },
        onPlayerAttackEntity: (CC, FC) => {
          fC(FC)
        },
        onAfterRender: (CC, FC) => {
          var zC, IC, wC, cC, pC;
          const iC = null !== (zC = vC) && void 0 !== zC && zC.readDrawnPosition(gC, GC) ? GC : null;
          JC && vC && SC(vC, JC, iC), null === (IC = tC) || void 0 === IC || IC.frame(FC, iC, yC.getView().naughtyEndsAt > performance.now()), yC.frame(FC.cameraHeading, iC), null === (wC = nC) || void 0 === wC || wC.frame(FC), null === (cC = MC) || void 0 === cC || cC.onAfterRender(FC.cameraPosition), null === (pC = NC) || void 0 === pC || pC.frame(iC), kC.frame(yC.getView().shown)
        },
        onReceivedMessageFromServer: (CC, FC) => {
          var zC;
          if ("secretSantaHint" === CC) yC.receiveHint(FC), null === (zC = nC) || void 0 === zC || zC.receiveHint(FC);
          else if ("secretSantaStatus" === CC) {
            var IC;
            yC.receiveStatus(FC), null === (IC = nC) || void 0 === IC || IC.receiveStatus(FC)
          } else if ("secretSantaWrap" === CC) {
            JC && UC(JC, null);
            const {
              santaWrapMs: CC,
              santaWrapDone: zC
            } = FC;
            yC.receiveWrap(CC, zC)
          } else if ("secretSantaMarket" === CC) {
            var wC;
            null === (wC = nC) || void 0 === wC || wC.reset(), yC.receiveMarket(FC)
          } else if ("secretSantaBells" === CC) {
            var cC;
            const {
              santaBellsLevel: CC
            } = FC;
            yC.receiveBells(CC), null === (cC = nC) || void 0 === cC || cC.setBells(CC)
          } else if ("secretSantaFx" === CC) {
            var gC;
            const CC = FC;
            "toTunnel" === CC.santaFxKind && yC.snowBlink(), null === (gC = nC) || void 0 === gC || gC.receiveFx(CC)
          } else if ("secretSantaTip" === CC) yC.tips.Mn(FC.santaTipMoment);
          else if ("secretSantaFlyover" === CC) {
            var GC, pC;
            if (null === (GC = NC) || void 0 === GC || GC.Mn(FC), kC.receiveFlyover(FC.santaFlyoverWaitMs), kC.isFirstMatches()) null === (pC = vC) || void 0 === pC || pC.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === CC) {
            const {
              santaPodiumShown: CC
            } = FC;
            var MC;
            if (GI(CC), !CC) null === (MC = iC) || void 0 === MC || MC.resend()
          }
        }
      }
    }
  },
  66601: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => wC
    });
    var IC = zC(169);
    const wC = (0, IC.ub)([0, 0, -1]),
      cC = [{
        name: "S",
        bearing: (0, IC.ub)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, IC.ub)([-1, 0, 0])
      }, {
        name: "N",
        bearing: wC
      }, {
        name: "W",
        bearing: (0, IC.ub)([1, 0, 0])
      }]
  },
  66605: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      h: () => cC,
      j: () => gC
    });
    var IC = zC(66601);

    function wC(CC, FC, zC) {
      return [100 * (zC.mapMaxX - CC) / (zC.mapMaxX - zC.mapMinX), 100 * (FC - zC.mapMinZ) / (zC.mapMaxZ - zC.mapMinZ)]
    }

    function cC(CC) {
      return IC.e - CC
    }

    function gC(CC) {
      let {
        left: FC,
        top: zC,
        rotation: IC
      } = CC;
      return `rotate(${IC}rad) translate(-${FC}%, -${zC}%)`
    }
  },
  65908: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => kC,
      g: () => wC
    });
    const IC = 1 / .6;

    function wC(CC, FC, zC) {
      return {
        at: CC,
        colours: [FC, zC],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const cC = {
      kind: "smokePuff"
    };

    function gC(CC, FC) {
      var zC, wC;
      return {
        texture: null !== (zC = CC.texture) && void 0 !== zC ? zC : CC.soft ? cC : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / IC,
        maxLifeTime: CC.life[1] / IC,
        minEmitPower: CC.power[0] * IC,
        maxEmitPower: CC.power[1] * IC,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * IC * IC, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: CC.ramp ? (wC = CC.ramp, wC.map((CC => {
          let {
            at: FC,
            colours: [
              [zC, IC, wC],
              [cC, gC, yC]
            ],
            alpha: kC
          } = CC;
          return {
            timeFraction: FC,
            minColor: [zC, IC, wC, kC],
            maxColor: [cC, gC, yC, kC]
          }
        }))) : yC(CC),
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      }
    }

    function yC(CC) {
      const [
        [FC, zC, IC],
        [wC, cC, gC]
      ] = CC.colours, [yC, kC] = "number" === typeof CC.alpha ? [CC.alpha, CC.alpha] : CC.alpha, GC = {
        minColor: [FC, zC, IC, yC],
        maxColor: [wC, cC, gC, kC]
      }, vC = [{
        timeFraction: 0,
        ...GC
      }];
      return CC.hold && vC.push({
        timeFraction: CC.hold,
        ...GC
      }), vC.push({
        timeFraction: 1,
        minColor: [FC, zC, IC, 0],
        maxColor: [wC, cC, gC, 0]
      }), vC
    }
    class kC {
      constructor(CC, FC, zC) {
        this.style = CC, this.capacity = FC, this.half = zC, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(CC, FC, zC) {
        var IC;
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (zC === this.lastFrame) return !1;
        if (this.lastFrame = zC, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cC = null !== (IC = this.particles) && void 0 !== IC ? IC : this.make(CC, FC, zC);
        return cC && (cC.moveTo(FC, this.half), cC.emit(wC)), !0
      }
      make(CC, FC, zC) {
        if (zC - this.failedFrame < this.retryFrames && zC >= this.failedFrame) return null;
        const IC = CC.createParticles(gC(this.style, this.capacity), {
          pos: FC,
          half: this.half
        });
        return IC.isLive() ? (this.retryFrames = 0, this.particles = IC, IC) : (IC.dispose(), this.failedFrame = zC, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66452: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(119);
    class wC {
      constructor(CC, FC) {
        this.api = CC, this.style = FC, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, IC.isMobile)() ? FC.touch : FC.desktop;
        const {
          half: zC,
          low: wC,
          high: cC
        } = FC.box;
        this.boxHalfExtents = [zC, (cC - wC) / 2, zC]
      }
      onAfterRender(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250) / 1e3;
        this.lastMs = zC;
        const {
          half: wC,
          low: cC,
          high: gC
        } = this.style.box, yC = Math.hypot(CC[0] - this.last[0], CC[1] - this.last[1], CC[2] - this.last[2]) > wC;
        if (this.last[0] = CC[0], this.last[1] = CC[1], this.last[2] = CC[2], yC && this.dispose(), (yC || zC >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = zC + 250, this.roofed = this.hasRoof(CC)), !this.api.particlesEnabled()) return void this.dispose();
        const kC = this.tier.perS * FC;
        if (this.roofed || kC <= 0) return void(this.budget = 0);
        const GC = this.at;
        let vC;
        GC[0] = CC[0], GC[1] = CC[1] + (cC + gC) / 2, GC[2] = CC[2], this.system ? (this.budget = Math.min(this.budget + kC * IC, kC / 4), vC = Math.floor(this.budget), this.budget -= vC) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: GC,
          half: this.boxHalfExtents
        }), vC = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vC > 0 && (this.system.moveTo(GC, this.boxHalfExtents), this.system.emit(vC))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var CC;
        null === (CC = this.system) || void 0 === CC || CC.dispose(), this.system = null
      }
      hasRoof(CC) {
        let [FC, zC, IC] = CC;
        const wC = Math.floor(FC),
          cC = Math.floor(IC);
        let gC = 0;
        for (let yC = Math.floor(zC) + 1; yC <= Math.floor(zC) + this.style.box.high; yC++)
          if (gC = this.api.isSolidToPlayerBlockId(this.api.getBlockId(wC, yC, cC)) ? gC + 1 : 0, gC >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66460: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      d: () => kC
    });
    var IC = zC(4830),
      wC = zC(65908);

    function cC(CC, FC, zC, IC) {
      let [wC, cC, gC] = CC;
      return [{
        timeFraction: 0,
        minColor: [wC, cC, gC, 0]
      }, {
        timeFraction: zC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: IC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: 1,
        minColor: [wC, cC, gC, 0]
      }]
    }
    const gC = [8, 12],
      yC = .3,
      kC = {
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
          minLifeTime: gC[0] / wC.b,
          maxLifeTime: gC[1] / wC.b,
          minEmitPower: 1.1 * wC.b * .8,
          maxEmitPower: 1.1 * wC.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yC, -1, yC],
          colorGradients: cC([245, 250, 255], .9, .12, .85),
          blendMode: IC.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      GC = [.9, 1.2],
      vC = [.04, .1],
      pC = {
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
          minLifeTime: GC[0] / wC.b,
          maxLifeTime: GC[1] / wC.b,
          minEmitPower: 14 * wC.b * .9,
          maxEmitPower: 14 * wC.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vC[0], -1, vC[0]],
          dir2: [vC[1], -1, vC[1]],
          colorGradients: cC([190, 210, 235], .6, .08, .9),
          blendMode: IC.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43029: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => kC,
      j: () => vC,
      k: () => GC
    });
    var IC = zC(481),
      wC = zC(921),
      cC = zC(53);

    function gC() {
      cC.k.setItem(IC.Zb, cC.k.getItem(IC.Zb) + 1), (0, wC.is99NightsCrazyGamesBundle)() && cC.k.setItem(IC.Wb, cC.k.getItem(IC.Wb) + 1)
    }
    const yC = "numReplayPages";

    function kC() {
      cC.k.setItem(yC, cC.k.getItem(yC) + 1)
    }

    function GC() {
      cC.k.setItem(yC, cC.k.getItem(yC) - 1)
    }

    function vC() {
      return cC.k.getItem(IC.Zb) - cC.k.getItem(yC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);