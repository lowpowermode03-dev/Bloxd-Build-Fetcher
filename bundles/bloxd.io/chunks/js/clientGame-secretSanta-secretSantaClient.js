export const id = 30;
export const ids = [30];
export const modules = {
  43128: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => eD,
      f: () => SD,
      i: () => WD,
      k: () => yD,
      o: () => bD,
      q: () => VD
    });
    var cD = aD(40062),
      mD = aD(4997),
      kD = aD(5e3),
      TD = aD(13602),
      vD = aD(2e3),
      nD = aD(7410),
      sD = aD(70),
      ID = aD(85),
      uD = aD(1435);

    function yD() {
      var DD;
      return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
        children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function SD(DD) {
      var ED;
      let {
        show: aD
      } = DD;
      (0, vD.i)(mD.g, (0, mD.D)());
      const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
      return (0, sD.useEffect)((() => {
        var DD;
        aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
      }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
        showing: aD,
        globallyUniqueKey: "clientGameMenu",
        children: null === nD || void 0 === nD ? void 0 : nD.content
      })
    }
    const CD = new Map;

    function FD(DD) {
      let ED = CD.get(DD);
      return ED || (ED = new nD.d, CD.set(DD, ED)), ED
    }

    function jD(DD) {
      let {
        placement: ED = "bottom"
      } = DD;
      const aD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => FD(ED).claim(aD.current)), [ED]), (0, uD.jsx)("div", {
        ref: aD,
        id: `clientGameHud-${ED}`,
        style: {
          display: "contents"
        }
      })
    }

    function VD(DD) {
      return (0, nD.h)(FD(DD))
    }

    function eD(DD) {
      let {
        children: ED,
        placement: aD = "bottom"
      } = DD;
      const cD = VD(aD);
      return cD ? (0, ID.createPortal)(ED, cD) : null
    }
    const bD = new nD.d;

    function WD() {
      const DD = (0, nD.h)(bD);
      return (0, uD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, uD.jsx)(jD, {
          placement: "topCentre"
        })
      })
    }
  },
  43031: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => HD,
      d: () => GD,
      g: () => tD,
      k: () => PD,
      l: () => ND
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(5815),
      vD = aD(4967),
      nD = aD(7174),
      sD = aD(28),
      ID = aD(2797),
      uD = aD(44),
      yD = aD(43035),
      SD = aD(2820),
      CD = aD(25),
      FD = aD(2734),
      jD = aD(1934),
      VD = aD(13760),
      eD = aD(2759),
      bD = aD(1522),
      WD = aD(43042),
      wD = aD(40291),
      MD = aD(1435);
    const AD = 7e3;

    function PD() {
      const {
        loadingOverlayVisible: DD,
        menuStack: ED
      } = (0, CD.n)(["loadingOverlayVisible", "menuStack"]), aD = (0, nD.h)(), cD = (0, wD.e)();
      return DD || ED.length > 0 || aD || cD
    }

    function ND(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD;
      const kD = (0, cD.useRef)({
        card: DD,
        ms: 0
      });
      (0, cD.useEffect)((() => {
        if (ED || null === DD) return;
        kD.current.card !== DD && (kD.current = {
          card: DD,
          ms: 0
        });
        const aD = kD.current,
          cD = performance.now(),
          TD = setTimeout((() => {
            mD.current()
          }), AD - aD.ms);
        return () => {
          clearTimeout(TD), aD.ms += performance.now() - cD
        }
      }), [ED, DD])
    }
    const GD = (0, cD.memo)((function() {
      const {
        isTouchScreen: DD
      } = (0, CD.n)(["isTouchScreen"]), ED = (0, jD.v)();
      (0, TD.e)();
      const aD = (0, vD.l)("showBasicMovementControls"),
        [mD, nD] = (0, cD.useState)("movement"),
        ID = "movement" === mD,
        uD = ED && !1 !== aD;
      (0, cD.useEffect)((() => {
        "padActions" !== mD || uD || nD("done")
      }), [mD, uD]);
      const SD = PD();
      ND("done" === mD ? null : mD, SD, (() => {
        nD("movement" === mD && (0, jD.j)() ? "padActions" : "done")
      }));
      const FD = (0, yD.j)() > 2,
        VD = (!DD || ED) && ID && !1 !== aD,
        eD = "padActions" === mD && uD,
        bD = (0, cD.useRef)(null);
      (0, WD.h)(!FD && !SD && VD, bD), (0, WD.h)(!FD && !SD && eD);
      const wD = !FD && VD;
      return (0, cD.useEffect)((() => {
        wD && !SD && sD.l.Ou("controlsTutorialShown", "movement")
      }), [wD, SD]), FD ? (0, MD.jsx)(QD, {
        showingMovementControls: !1
      }) : (0, MD.jsxs)(MD.Fragment, {
        children: [VD ? (0, MD.jsxs)("div", {
          ref: bD,
          className: kD()("ControlsTutorialDiv", {
            Covered: SD
          }),
          children: [(0, MD.jsx)(tD, {}), (0, MD.jsx)(HD, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, MD.jsx)(HD, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, eD && (0, MD.jsx)(KD, {
          covered: SD
        }), (0, MD.jsx)(QD, {
          showingMovementControls: "done" !== mD
        })]
      })
    }));

    function tD() {
      const DD = (0, jD.v)();
      return (0, MD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, MD.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), DD && (0, MD.jsx)(FD.e, {
          noaAction: "forward"
        }), !DD && (0, MD.jsxs)(MD.Fragment, {
          children: [(0, MD.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, MD.jsx)(FD.e, {
              noaAction: "forward"
            })
          }), (0, MD.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, MD.jsx)(FD.e, {
              noaAction: "left"
            }), (0, MD.jsx)(FD.e, {
              noaAction: "backward"
            }), (0, MD.jsx)(FD.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function KD(DD) {
      let {
        covered: ED
      } = DD;
      const {
        t: aD
      } = (0, bD.H)(), cD = (0, vD.l)("useInventory");
      return (0, MD.jsxs)("div", {
        className: kD()("ControlsTutorialDiv", {
          Covered: ED
        }),
        children: [(0, MD.jsx)(HD, {
          header: aD("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, MD.jsx)(HD, {
          header: aD("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== cD && (0, MD.jsx)(HD, {
          header: aD("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, MD.jsx)(HD, {
          header: aD("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function HD(DD) {
      let {
        header: ED,
        noaAction: aD
      } = DD;
      return (0, MD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, MD.jsx)("div", {
          className: "KeyHeader",
          children: ED
        }), (0, MD.jsx)(FD.e, {
          noaAction: aD
        })]
      })
    }

    function QD(DD) {
      let {
        showingMovementControls: ED
      } = DD;
      const {
        isTouchScreen: aD
      } = (0, CD.n)(["isTouchScreen"]), mD = (0, jD.v)(), kD = (0, eD.c)("OpenShop"), TD = (0, wD.e)(), [nD, yD] = (0, cD.useState)(!1);
      ND(nD ? "shop" : null, TD, (() => {
        yD(!1)
      }));
      const FD = `SeenShopControls|${(0,SD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`,
        bD = () => (!(0, jD.j)() || null !== (0, VD.c)("OpenShop")) && !uD.h.getItem(FD) && ID.e.get("shopInfo") && !ED,
        WD = nD && !TD;
      return (0, cD.useEffect)((() => {
        WD && !uD.h.getItem(FD) && (uD.h.setItem(FD, !0), (0, jD.j)() || sD.l.Ou("showShopTouchTutorial"))
      }), [WD, FD]), (0, cD.useEffect)((() => {
        const DD = sD.l.subscribe("showShopTutorial", (() => {
          bD() && yD(!0)
        }));
        return () => {
          sD.l.unsubscribe(DD)
        }
      }), [ED]), (0, vD.k)("currencyAmounts", (DD => {
        if (bD()) {
          let aD = !1;
          const cD = ID.e.get("shopInfo");
          for (const mD in cD) {
            for (const kD in cD[mD].items) {
              var ED;
              const TD = cD[mD].items[kD];
              if (void 0 !== TD.currency && DD[TD.currency] && TD.cost <= DD[TD.currency].amount && (null === (ED = TD.hidden) || void 0 === ED || !ED)) {
                aD = !0;
                break
              }
            }
            if (aD) break
          }
          aD && yD(!0)
        }
      })), !WD || mD && !kD ? null : (0, MD.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: aD && !mD ? null : (0, MD.jsx)(HD, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40291: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => TD
    });
    var cD = aD(2820),
      mD = aD(7321),
      kD = aD(7316);

    function TD() {
      const DD = (0, kD.q)(),
        ED = (0, cD.h)("replay", (DD => null !== DD));
      return DD || ED
    }

    function vD() {
      const DD = TD(),
        ED = (0, mD.i)(kD.i),
        aD = (0, cD.h)("connectedGame", (DD => DD.replay));
      return DD || ED || aD
    }
  },
  43112: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => CD,
      j: () => bD,
      k: () => VD,
      l: () => eD,
      n: () => jD,
      o: () => SD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(43105),
      vD = aD(28),
      nD = aD(4945),
      sD = aD(1598),
      ID = aD(7116),
      uD = aD(43121),
      yD = aD(1435);

    function SD(DD, ED) {
      const aD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => (TD.k.set(DD, aD.current, ED), () => {
        TD.k.set(DD, null)
      })), [DD, ED]), aD
    }
    const CD = {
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
      FD = (0, cD.forwardRef)((function(DD, ED) {
        let {
          slot: aD,
          canvasZone: mD = !1,
          lit: TD = !1,
          label: nD,
          className: sD,
          children: uD,
          ...SD
        } = DD;
        return (0, cD.useEffect)((() => (vD.l.Ou(ID.c), ID.r)), []), (0, yD.jsx)("div", {
          ref: ED,
          className: kD()("TouchKeyHit", `TouchSlot${aD}`, sD, {
            CanvasZone: mD
          }),
          ...SD,
          children: (0, yD.jsxs)("div", {
            className: kD()("TouchKey", {
              Lit: TD,
              Labelled: void 0 !== nD
            }),
            children: [uD, void 0 !== nD && (0, yD.jsx)("span", {
              className: "TouchKeyLabel",
              children: nD
            })]
          })
        })
      }));

    function jD(DD, ED) {
      (0, cD.useEffect)((() => () => {
        ED.current && (ED.current = !1, (0, nD.w)(DD, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function VD(DD) {
      const ED = ED => aD => {
        (0, sD.i)(aD.currentTarget, ED), DD(ED, aD.nativeEvent)
      };
      return {
        onPointerDown: ED(!0),
        onPointerUp: ED(!1),
        onPointerCancel: ED(!1)
      }
    }

    function eD(DD, ED) {
      const aD = (0, cD.useRef)(!1);
      jD(DD, aD);
      const mD = (0, cD.useRef)(null),
        kD = (ED, cD) => {
          ED && aD.current && (0, nD.w)(DD, !1, cD), aD.current = ED, (0, nD.w)(DD, ED, cD)
        },
        TD = () => {
          aD.current && (mD.current && (0, sD.i)(mD.current, !1), kD(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, cD.useEffect)((() => {
        ED || TD()
      }), [ED]);
      const vD = (0, uD.c)(TD, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: mD,
        handlers: {
          ...vD,
          ...VD(kD)
        }
      }
    }

    function bD(DD, ED) {
      return DD.filter((DD => null !== DD)).slice(0, ED.length).map(((DD, aD) => {
        const mD = ED[aD];
        return (0, yD.jsx)(cD.Fragment, {
          children: DD.render(mD)
        }, `${DD.id}:${mD}`)
      }))
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  43042: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      h: () => vD,
      i: () => sD
    });
    var cD = aD(70);
    const mD = new Set,
      kD = new Set;

    function TD() {
      for (const DD of kD) DD()
    }

    function vD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, cD.useEffect)((() => DD ? function() {
        const DD = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return mD.add(DD), TD(), () => {
          mD.delete(DD) && TD()
        }
      }(ED) : void 0), [DD, ED]), (0, cD.useEffect)((() => {
        DD && TD()
      }), [DD, aD])
    }

    function nD() {
      const DD = [];
      for (const {
          element: aD
        }
        of mD) {
        var ED;
        if (null === aD) return {
          anywhere: !0,
          boxes: []
        };
        const cD = null === (ED = aD.current) || void 0 === ED ? void 0 : ED.getBoundingClientRect();
        cD && cD.width > 0 && DD.push(cD)
      }
      return {
        anywhere: !1,
        boxes: DD
      }
    }

    function sD(DD) {
      return kD.add(DD), () => {
        kD.delete(DD)
      }
    }
  },
  43121: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(70);
    const mD = new Set;

    function kD(DD) {
      const ED = new Set(Array.from(DD.touches, (DD => DD.identifier)));
      for (const aD of mD) {
        for (const DD of aD.ids) ED.has(DD) || aD.ids.delete(DD);
        if (0 === aD.ids.size) {
          mD.delete(aD);
          aD.pressesOnPointerDown && "touchstart" === DD.type && Array.from(DD.changedTouches).some((DD => DD.target instanceof Node && aD.element.contains(DD.target))) || aD.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const vD of ["touchstart", "touchmove"]) window.addEventListener(vD, kD, {
        capture: !0,
        passive: !0
      });

    function TD(DD) {
      let {
        pressesOnPointerDown: ED = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aD = (0, cD.useRef)(DD);
      aD.current = DD;
      const kD = (0, cD.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ED,
        release: () => {
          aD.current()
        }
      });
      (0, cD.useEffect)((() => {
        const DD = kD.current;
        return () => {
          mD.delete(DD), DD.ids.clear()
        }
      }), []);
      const TD = DD => {
        const ED = kD.current;
        for (const aD of Array.from(DD.changedTouches)) ED.ids.delete(aD.identifier);
        0 === ED.ids.size && mD.delete(ED)
      };
      return {
        onTouchStart: DD => {
          const ED = kD.current;
          ED.element = DD.currentTarget;
          for (const aD of Array.from(DD.changedTouches)) aD.target instanceof Node && DD.currentTarget.contains(aD.target) && ED.ids.add(aD.identifier);
          ED.ids.size > 0 && mD.add(ED)
        },
        onTouchEnd: TD,
        onTouchCancel: TD
      }
    }
  },
  43139: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => mD,
      i: () => kD
    });
    var cD = aD(70);

    function mD(DD) {
      return vD(DD, nD)
    }

    function kD(DD) {
      return vD(DD, sD)
    }

    function TD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function vD(DD, ED) {
      const [, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        if (0 === DD) return;
        const cD = window.setInterval((() => {
          const cD = ED(DD);
          aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
            endsAt: DD,
            value: cD
          }))
        }), 250);
        return () => {
          window.clearInterval(cD)
        }
      }), [DD, ED]), ED(DD)
    }

    function nD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function sD(DD) {
      return Math.max(0, Math.ceil(nD(DD)))
    }
  },
  13760: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => nD,
      h: () => vD
    });
    aD(28);
    var cD = aD(2765),
      mD = aD(1953),
      kD = aD(1934);
    const TD = DD => {
        var ED, aD;
        return (0, kD.j)() && null !== (ED = null === (aD = (0, mD.d)()) || void 0 === aD ? void 0 : aD.getGlyphForNoaAction(DD)) && void 0 !== ED ? ED : null
      },
      vD = "controllerGlyph:",
      nD = DD => DD.startsWith(vD);
    kD.c, cD.e, cD.d
  },
  13602: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD
    });
    let cD = null;
    const mD = function(DD) {
        const ED = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return cD = ED, () => {
          cD === ED && (cD = null)
        }
      },
      kD = () => {
        var DD;
        return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
      }
  },
  66846: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => ga
    });
    const cD = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var mD = aD(70),
      kD = aD(4997),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(25),
      sD = aD(1934),
      ID = aD(44),
      uD = aD(1522),
      yD = aD(43031),
      SD = aD(2e3),
      CD = aD(28);
    var FD = aD(66848),
      jD = aD(66851);
    const VD = 2 * Math.PI * 17;

    function eD(DD, ED, aD) {
      const {
        santaMarketMinX: cD,
        santaMarketMinZ: mD,
        santaMarketSize: kD
      } = DD;
      return (0, jD.b)(ED, aD, {
        mapMinX: cD,
        mapMaxX: cD + kD,
        mapMinZ: mD,
        mapMaxZ: mD + kD
      })
    }

    function bD(DD) {
      const ED = 100 / 3;
      return [DD % 3 * ED, Math.floor(DD / 3) * ED]
    }

    function WD(DD, ED, aD) {
      return function(DD, ED, aD, cD, mD) {
        const kD = aD / 3,
          TD = DD => Math.min(2, Math.max(0, Math.floor(DD / kD)));
        return 3 * TD(mD - ED) + 2 - TD(cD - DD)
      }(DD.santaMarketMinX, DD.santaMarketMinZ, DD.santaMarketSize, ED, aD)
    }
    const wD = "secretSantaDistrictEntered",
      MD = "data-here";
    class AD {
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
      update(DD, ED, aD, cD, mD) {
        const kD = performance.now(),
          TD = 100 / DD.santaMarketSize,
          vD = 4 + .008 * Math.min(1e3, kD - this.lastAt),
          nD = Math.hypot(ED - this.lastLeft, aD - this.lastTop) > vD * TD;
        this.lastLeft = ED, this.lastTop = aD, this.lastAt = kD;
        const sD = nD ? -1 : this.here,
          ID = function(DD, ED, aD, cD, mD) {
            if (DD >= 0) {
              const ED = 100 / 3,
                [kD, TD] = bD(DD);
              if (aD >= kD - mD && aD <= kD + ED + mD && cD >= TD - mD && cD <= TD + ED + mD) return DD
            }
            return ED
          }(sD, cD, ED, aD, 1.5 * TD);
        if (ID !== this.here) {
          var uD, yD, SD;
          this.here = ID;
          const ED = DD.santaMarketDistricts[ID];
          sD >= 0 && kD - (null !== (uD = this.bannerAt[ID]) && void 0 !== uD ? uD : -1 / 0) >= 8e3 ? (this.bannerAt[ID] = kD, this.bannerSeq++, this.setBanner({
            key: ED,
            seq: this.bannerSeq,
            at: kD
          })) : (null !== (yD = null === (SD = this.getBanner()) || void 0 === SD ? void 0 : SD.key) && void 0 !== yD ? yD : ED) !== ED && this.setBanner(null)
        }
        var CD, FD;
        this.here !== this.drawnHere && (null === (CD = this.drawnCell) || void 0 === CD || CD.removeAttribute(MD), this.drawnCell = mD.querySelector(`[data-district="${this.here}"]`), null === (FD = this.drawnCell) || void 0 === FD || FD.setAttribute(MD, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(DD) {
        null === DD && null === this.banner || (this.banner = DD, CD.l.Ou(wD, DD))
      }
    }

    function PD(DD, ED) {
      if (!DD || "none" === DD.santaHintState || null === DD.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === DD.santaHintState) return {
        kind: "lost"
      };
      var aD;
      if (null !== DD.santaHintScarf) return {
        kind: "look",
        scarf: DD.santaHintScarf,
        hat: null !== (aD = DD.santaHintHat) && void 0 !== aD ? aD : null
      };
      const cD = null === ED || void 0 === ED ? void 0 : ED.santaMarketDistricts[DD.santaHintDistrict];
      return cD ? {
        kind: "district",
        district: cD
      } : {
        kind: "hunting"
      }
    }
    const ND = {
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
      GD = ["blend", "clues", "bells", "tree", "coal"],
      tD = "secretSantaGiftedTipNext";
    const KD = "secretSantaTipChanged";
    class HD {
      constructor() {
        this.shown = null, this.count = 0, this.Zk = null, this.hideTimer = null
      }
      Wy(DD) {
        this.clearTimers(), this.Zk = setTimeout((() => {
          var ED;
          this.Zk = null;
          const {
            tip: aD,
            next: cD
          } = function(DD, ED) {
            if ("caught" === DD || "coaled" === DD) return {
              tip: DD,
              next: ED
            };
            const aD = ED % GD.length;
            return {
              tip: GD[aD],
              next: aD + 1
            }
          }(DD, null !== (ED = ID.h.getItem(tD)) && void 0 !== ED ? ED : 0);
          "gifted" === DD && ID.h.setItem(tD, cD), this.showNow({
            tip: aD,
            id: ++this.count
          })
        }), 700)
      }
      show(DD) {
        this.clearTimers(), this.showNow({
          tip: DD,
          id: ++this.count
        })
      }
      showNaughty(DD, ED) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: PD(DD, ED)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(DD) {
        this.set(DD), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(DD) {
        DD !== this.shown && (this.shown = DD, CD.l.Ou(KD, DD))
      }
      clearTimers() {
        this.Zk && (clearTimeout(this.Zk), this.Zk = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class QD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = DD, this.minSpanMs = ED, this.element = null, this.animation = null
      }
      bind(DD, ED, aD) {
        this.element = DD, this.run(ED, aD)
      }
      run(DD) {
        var ED;
        let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ED = this.animation) || void 0 === ED || ED.cancel(), this.animation = null, !this.element || null === DD) return;
        const cD = Math.max(1, aD, this.minSpanMs),
          mD = cD - aD,
          kD = DD => Math.max(0, Math.min(1, DD / cD));
        this.animation = this.element.animate([this.at(kD(Math.max(0, DD) + mD)), this.at(kD(mD))], {
          duration: Math.max(1, DD),
          fill: "forwards"
        })
      }
    }

    function rD() {
      return new QD((DD => ({
        opacity: .5 + .5 * DD
      })), 5e3)
    }
    class qD {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(DD, ED, aD) {
        var cD, mD;
        this.forgetOldRoundTrips(DD);
        const kD = DD - this.lastPressAt;
        if (this.lastPressAt = DD, kD < this.quietMs() || this.awaitingTimedOut(DD) || "idle" !== this.state || aD || DD < this.cooldownUntil || null === ED) return 0;
        const TD = Math.max(0, ED.awaySpeed) * ((null !== (cD = this.averageRoundTrip) && void 0 !== cD ? cD : 300) / 1e3);
        return ED.distance + TD > 5 ? 0 : (this.state = "predicted", this.predictedAt = DD, 500 + (null !== (mD = this.averageRoundTrip) && void 0 !== mD ? mD : 0))
      }
      Wy(DD, ED, aD) {
        const cD = ED > 0 || !aD,
          mD = "predicted" === this.state;
        return aD && (this.cooldownUntil = DD + 1e3), cD && mD ? this.learnRoundTrip(DD, DD - this.predictedAt) : cD && this.awaitingTimedOut(DD) && (this.timedOutPressAt = null), ED > 0 ? (this.state = "confirmed", mD ? null : {
          kind: "start",
          ms: ED
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: aD
        })
      }
      expired(DD) {
        var ED;
        return !("predicted" !== this.state || DD - this.predictedAt < 1200 + (null !== (ED = this.averageRoundTrip) && void 0 !== ED ? ED : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(DD, DD - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var DD;
        const ED = this.recentRoundTrips.reduce(((DD, ED) => {
          let {
            ms: aD
          } = ED;
          return Math.max(DD, aD)
        }), null !== (DD = this.averageRoundTrip) && void 0 !== DD ? DD : 0);
        return Math.max(300, ED > 0 ? 1.5 * ED + 300 : 1e3)
      }
      awaitingTimedOut(DD) {
        return null !== this.timedOutPressAt && DD - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(DD) {
        for (; this.recentRoundTrips.length > 0 && DD - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(DD, ED) {
        const aD = Math.min(2e3, Math.max(0, ED));
        this.averageRoundTrip = null === this.averageRoundTrip ? aD : this.averageRoundTrip + .3 * (aD - this.averageRoundTrip), this.recentRoundTrips.push({
          at: DD,
          ms: aD
        })
      }
    }
    const BD = "secretSantaHudChanged",
      JD = "SecretSantaHudShown",
      RD = "SecretSantaMatchOrFinish",
      XD = "SecretSantaNaughtyLock",
      oD = ["Wrapping", "Naughty", "Cancelled"],
      LD = {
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
    class xD {
      constructor(DD) {
        this.onWrapStart = DD, this.view = LD, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new QD((DD => ({
          strokeDashoffset: 1 - DD
        }))), this.targetGlow = rD(), this.circleFade = rD(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new qD, this.district = new AD, this.tips = new HD, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = DD => {
          this.map = DD, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = DD => {
          this.arrow = DD, this.drawnArrow = ""
        }, this.bindCountdown = DD => {
          this.countdown.bind(DD, this.hintMsLeft())
        }, this.bindTargetGlow = DD => {
          this.targetGlow.bind(DD, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = DD => {
          this.circleFade.bind(DD, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = DD => {
          var ED;
          this.stopRing(), this.ring = DD, this.ringFill = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SecretSantaRingFill")) && void 0 !== ED ? ED : null;
          const aD = this.view.naughtyEndsAt - performance.now();
          DD && aD > 0 && this.runRing("Naughty", aD)
        }, this.bindFlash = DD => {
          var ED;
          null === (ED = this.flashAnimation) || void 0 === ED || ED.cancel(), this.flashAnimation = null, this.flash = DD
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(DD) {
        this.district.reset(), this.tips.clear(), this.Ou({
          ...this.view,
          market: DD,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(DD) {
        DD !== this.view.bells && this.Ou({
          ...this.view,
          bells: DD
        })
      }
      receiveHint(DD) {
        const ED = this.view.hint,
          aD = iD(this.view.nextHintAt, performance.now() + DD.santaHintNextInMs, 1e3),
          cD = aD > this.view.nextHintAt,
          mD = !ED || ED.santaHintContract !== DD.santaHintContract || ED.santaHintDistrict !== DD.santaHintDistrict || ED.santaHintCircleX !== DD.santaHintCircleX || ED.santaHintCircleZ !== DD.santaHintCircleZ,
          kD = "hunting" === DD.santaHintState && (cD || mD) ? this.view.pulse + 1 : this.view.pulse;
        kD !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ou({
          ...this.view,
          hint: DD,
          nextHintAt: aD,
          pulse: kD
        }), this.restartCountdown()
      }
      receiveStatus(DD) {
        var ED, aD;
        const cD = performance.now(),
          mD = iD(this.view.endsAt, cD + DD.santaStatusMsLeft),
          kD = DD.santaStatusNaughtyMs > 0 ? iD(this.view.naughtyEndsAt, cD + DD.santaStatusNaughtyMs) : 0,
          TD = 0 !== kD && 0 === this.view.naughtyEndsAt,
          vD = null !== (ED = DD.santaStatusTreeLitInMs) && void 0 !== ED ? ED : null,
          nD = null === vD ? 0 : iD(this.view.treeLitAt, cD + vD),
          sD = !0 === DD.santaStatusRush,
          ID = sD && 0 === this.view.rushBannerAt ? cD : this.view.rushBannerAt;
        this.Ou({
          ...this.view,
          status: DD,
          endsAt: mD,
          naughtyEndsAt: kD,
          treeLitAt: nD,
          rush: sD,
          rushBannerAt: ID,
          shown: DD.santaStatusMsLeft > 0
        }), this.scheduleEnd(mD - cD), TD ? (this.runRing("Naughty", DD.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === kD && null !== (aD = this.ring) && void 0 !== aD && aD.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(DD, ED) {
        if (!this.view.shown) return;
        const aD = this.wrap.press(DD, ED, this.view.naughtyEndsAt > DD);
        aD > 0 && this.startWrapRing(Math.max(1, aD - (performance.now() - DD)))
      }
      receiveWrap(DD, ED) {
        const aD = this.wrap.Wy(performance.now(), DD, ED);
        "start" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? this.startWrapRing(aD.ms): "end" === (null === aD || void 0 === aD ? void 0 : aD.kind) && this.endWrapRing(aD.done)
      }
      snowBlink() {
        var DD, ED, aD;
        null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel();
        this.flashAnimation = null !== (ED = null === (aD = this.flash) || void 0 === aD ? void 0 : aD.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ED ? ED : null
      }
      frame(DD, ED) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: aD,
          hint: cD
        } = this.view;
        if (!this.view.shown || !aD || !ED || !this.arrow || !this.map) return;
        const [mD, kD] = eD(aD, ED[0], ED[2]), TD = Math.min(100, Math.max(0, mD)), vD = Math.min(100, Math.max(0, kD)), nD = Math.min(95, Math.max(5, TD)), sD = Math.min(95, Math.max(5, vD)), ID = Math.round(180 * function(DD) {
          return DD - FD.f
        }(DD) / Math.PI), uD = `${nD.toFixed(1)}% ${sD.toFixed(1)}% ${ID}`;
        uD !== this.drawnArrow && (this.drawnArrow = uD, this.arrow.style.left = `${nD.toFixed(1)}%`, this.arrow.style.top = `${sD.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${ID}deg)`), this.district.update(aD, TD, vD, WD(aD, ED[0], ED[2]), this.map);
        const yD = "hunting" === (null === cD || void 0 === cD ? void 0 : cD.santaHintState) ? cD : null,
          SD = null !== yD && function(DD, ED) {
            let [aD, , cD] = ED;
            const {
              santaHintCircleX: mD,
              santaHintCircleZ: kD,
              santaHintCircleR: TD
            } = DD;
            return null !== mD && null !== kD && TD > 0 && Math.hypot(aD - mD, cD - kD) <= TD
          }(yD, ED);
        SD !== this.drawnInCircle && (this.drawnInCircle = SD, this.map.toggleAttribute("data-in-circle", SD))
      }
      dispose() {
        var DD;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(RD), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(JD, XD), this.view = LD
      }
      Ou(DD) {
        this.view = DD, document.body.classList.toggle(JD, DD.shown), document.body.classList.toggle(XD, DD.shown && 0 !== DD.naughtyEndsAt), DD.shown && (this.clearFinishEnd(), document.body.classList.add(RD)), CD.l.Ou(BD, DD, !0)
      }
      scheduleEnd(DD) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Ou({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(RD)
          }), 13e3)
        }), DD)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var DD;
        return "hunting" === (null === (DD = this.view.hint) || void 0 === DD ? void 0 : DD.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const DD = this.hintMsLeft();
        this.countdown.run(DD), this.targetGlow.run(DD, this.targetFadeMs()), this.circleFade.run(DD, this.targetFadeMs())
      }
      runRing(DD, ED) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(DD);
        const [aD, cD] = "Wrapping" === DD ? [VD, 0] : [0, VD], mD = [{
          strokeDashoffset: aD
        }, {
          strokeDashoffset: cD
        }], kD = this.ringFill.animate(mD, {
          duration: ED,
          fill: "forwards"
        });
        this.ringAnimation = kD, "Naughty" === DD && (kD.onfinish = () => {
          this.ringAnimation === kD && this.stopRing()
        })
      }
      startWrapRing(DD) {
        this.runRing("Wrapping", DD), this.onWrapStart()
      }
      endWrapRing(DD) {
        const ED = this.ring;
        if (null === ED || void 0 === ED || !ED.classList.contains("Wrapping")) return;
        var aD, cD;
        DD ? null === (aD = this.ringAnimation) || void 0 === aD || aD.finish() : null === (cD = this.ringAnimation) || void 0 === cD || cD.pause();
        ED.classList.toggle("Cancelled", !DD);
        const mD = ED.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: DD ? 1.6 : .8
        }], {
          duration: DD ? 350 : 300,
          easing: DD ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = mD, mD.onfinish = () => {
          this.ringEndAnimation === mD && this.stopRing()
        }
      }
      stopRing() {
        var DD, ED, aD;
        null === (DD = this.ringAnimation) || void 0 === DD || DD.cancel(), null === (ED = this.ringEndAnimation) || void 0 === ED || ED.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (aD = this.ring) || void 0 === aD || aD.classList.remove(...oD)
      }
    }

    function iD(DD, ED) {
      return 0 === DD || ED - DD > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ED : Math.min(DD, ED)
    }
    var zD = aD(1435);
    const fD = "secretSantaControlsShown",
      lD = (0, mD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const {
          isTouchScreen: aD
        } = (0, nD.n)(["isTouchScreen"]), cD = (0, sD.v)(), {
          t: kD
        } = (0, uD.H)(), TD = (0, SD.i)(BD, ED.getView()).shown, CD = (0, yD.k)(), [FD] = (0, mD.useState)((() => {
          var DD;
          return null !== (DD = ID.h.getItem(fD)) && void 0 !== DD ? DD : 0
        })), [jD, VD] = (0, mD.useState)(FD >= 2), [eD, bD] = (0, mD.useState)(!1), WD = (0, mD.useRef)(!1), wD = aD && !cD, MD = !jD && eD && TD && !wD;
        return (0, mD.useEffect)((() => {
          if (!TD || eD || jD) return;
          const DD = setTimeout((() => {
            bD(!0)
          }), 16500);
          return () => {
            clearTimeout(DD)
          }
        }), [TD, eD, jD]), (0, mD.useEffect)((() => {
          !MD || CD || WD.current || (WD.current = !0, ID.h.setItem(fD, FD + 1))
        }), [MD, CD, FD]), (0, mD.useEffect)((() => {
          !jD && eD && TD && wD && (ED.tips.show("give"), ID.h.setItem(fD, FD + 1), VD(!0))
        }), [jD, eD, TD, wD, ED, FD]), (0, yD.l)(MD ? "secretSanta" : null, CD, (() => {
          VD(!0)
        })), MD ? (0, zD.jsxs)("div", {
          className: vD()("ControlsTutorialDiv", {
            Covered: CD
          }),
          children: [(0, zD.jsx)(yD.g, {}), (0, zD.jsx)(yD.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, zD.jsx)(yD.b, {
            header: kD("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), cD && (0, zD.jsx)(yD.b, {
            header: kD("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var hD = aD(85),
      YD = aD(1911),
      UD = aD(43112),
      pD = aD(7116);

    function gD() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const ZD = (0, mD.memo)((function(DD) {
      let {
        controller: ED,
        aim: aD
      } = DD;
      const cD = (0, SD.i)(BD, ED.getView()).shown,
        {
          clientEscMenuOptions: kD
        } = (0, nD.n)(["clientEscMenuOptions"]),
        TD = kD.touchActionButtons ? UD.g.Context : UD.g.Primary,
        [vD, sD] = (0, mD.useState)(gD);
      return (0, SD.e)(pD.c, (() => {
        sD(gD())
      })), cD && null !== vD && void 0 !== vD && vD.isConnected ? (0, hD.createPortal)((0, zD.jsx)(OD, {
        aim: aD,
        slot: TD
      }, TD), vD) : null
    }));

    function OD(DD) {
      let {
        aim: ED,
        slot: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, zD.jsx)(UD.e, {
        ref: ED.bindKey,
        slot: aD,
        className: "SecretSantaGiveKey",
        label: cD("secretSantaHud:giveKey"),
        ...(0, UD.k)((DD => {
          DD && ED.press()
        })),
        children: (0, zD.jsx)(YD.e, {
          name: "gift"
        })
      })
    }
    var dD = aD(879);

    function DE(DD, ED, aD) {
      const cD = aD[0] - DD[0],
        mD = aD[2] - DD[2],
        kD = Math.hypot(ED[0], ED[2]);
      let TD = DD[1];
      const vD = kD > 0 ? (cD * ED[0] + mD * ED[2]) / kD : 0;
      vD > 0 && (TD += ED[1] / kD * vD), TD = Math.max(aD[1], Math.min(aD[1] + 1.8, TD));
      const nD = [cD, TD - DD[1], mD],
        sD = Math.hypot(nD[0], nD[1], nD[2]),
        ID = Math.hypot(ED[0], ED[1], ED[2]);
      if (0 === sD || 0 === ID) return 0;
      const uD = (nD[0] * ED[0] + nD[1] * ED[1] + nD[2] * ED[2]) / (sD * ID);
      return 180 * Math.acos(Math.max(-1, Math.min(1, uD))) / Math.PI
    }
    const EE = [1, .82, .3],
      aE = dD.f.hC * dD.f.playerEyeToHeightRatio;
    class cE {
      constructor(DD, ED) {
        this.api = DD, this.give = ED, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = DD => {
          this.key = DD, this.shownCheckedAt = -1 / 0, DD || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(DD, ED, aD) {
        this.refreshShown();
        const cD = this.shown && ED && !aD ? this.OC(DD, ED) : null;
        this.setPicked(cD), null !== cD && this.drawRing(cD)
      }
      press() {
        const DD = performance.now();
        null === this.picked || DD - this.lastSentAt < 300 || (this.lastSentAt = DD, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const DD = performance.now();
        if (DD - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = DD;
          const ED = this.key;
          this.setShown(null !== ED && null !== ED.offsetParent && "visible" === getComputedStyle(ED).visibility)
        }
      }
      setShown(DD) {
        DD !== this.shown && (this.shown = DD, document.body.classList.toggle("SecretSantaGiveKeyOn", DD))
      }
      OC(DD, ED) {
        const {
          api: aD,
          drawn: cD,
          eye: mD
        } = this;
        return mD[0] = ED[0], mD[1] = ED[1] + aE, mD[2] = ED[2], this.candidates.length = 0, aD.forEachEntity((kD => {
            if (aD.isLocalPlayer(kD) || !aD.isEntityInteractable(kD) || !aD.isEntityDrawn(kD) || !aD.readDrawnPosition(kD, cD)) return;
            const TD = Math.hypot(cD[0] - ED[0], cD[1] - ED[1], cD[2] - ED[2]);
            if (TD > 5 || DE(mD, DD.cameraDirection, cD) > 90) return;
            const vD = this.feet[this.candidates.length] ??= [0, 0, 0];
            vD[0] = cD[0], vD[1] = cD[1], vD[2] = cD[2], this.candidates.push({
              id: kD,
              feet: vD,
              distance: TD
            })
          })),
          function(DD, ED, aD, cD) {
            var mD, kD;
            let TD = null,
              vD = 1 / 0;
            for (const nD of aD) {
              const aD = DE(DD, ED, nD.feet);
              aD > 20 || (aD < vD || aD === vD && null !== TD && nD.distance < TD.distance) && cD(nD) && (TD = nD, vD = aD)
            }
            return null !== (mD = null === (kD = TD) || void 0 === kD ? void 0 : kD.id) && void 0 !== mD ? mD : null
          }(DD.cameraPosition, DD.cameraDirection, this.candidates, (DD => this.canSee(mD, DD.feet)))
      }
      canSee(DD, ED) {
        const {
          api: aD
        } = this, cD = ED[0] - DD[0], mD = ED[1] + 1.2 - DD[1], kD = ED[2] - DD[2], TD = Math.ceil(Math.hypot(cD, mD, kD) / .25);
        for (let vD = 1; vD < TD; vD++) {
          const ED = vD / TD;
          if (aD.isSolidToPlayerBlockId(aD.getBlockId(Math.floor(DD[0] + cD * ED), Math.floor(DD[1] + mD * ED), Math.floor(DD[2] + kD * ED)))) return !1
        }
        return !0
      }
      setPicked(DD) {
        var ED, aD;
        DD !== this.picked && (this.picked = DD, null === (ED = this.key) || void 0 === ED || null === (aD = ED.firstElementChild) || void 0 === aD || aD.classList.toggle("Lit", null !== DD), null === DD && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(DD) {
        const {
          anchor: ED
        } = this;
        if (!this.api.readDrawnPosition(DD, ED)) return;
        ED[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const DD = [],
            ED = [];
          for (let aD = 0; aD < 40; aD++) {
            const cD = aD / 40 * Math.PI * 2,
              [mD, kD] = [Math.cos(cD), Math.sin(cD)];
            DD.push(.48 * mD, 0, .48 * kD, .66 * mD, 0, .66 * kD);
            const [TD, vD] = [2 * aD, 2 * aD + 1], [nD, sD] = [(aD + 1) % 40 * 2, (aD + 1) % 40 * 2 + 1];
            ED.push(TD, vD, sD, TD, sD, nD, TD, sD, vD, TD, nD, sD)
          }
          return {
            positions: DD,
            indices: ED
          }
        }(), {
          rgb: EE,
          alpha: .9
        }, ED));
        const aD = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = aD, this.ringScale[2] = aD, this.api.setGameMesh(this.ring, {
          anchor: ED,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var mE = aD(43128),
      kE = aD(7400),
      TE = aD(1450),
      vE = aD(1583),
      nE = aD(43139);
    const sE = (0, mD.memo)((function(DD) {
      let {
        controller: ED,
        naughtyEndsAt: aD
      } = DD;
      return (0, zD.jsxs)("div", {
        ref: ED.bindRing,
        className: "SecretSantaRing",
        children: [(0, zD.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, zD.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, zD.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: VD,
              strokeDashoffset: VD
            }
          })]
        }), aD > 0 && (0, zD.jsx)(IE, {
          endsAt: aD
        })]
      })
    }));

    function IE(DD) {
      let {
        endsAt: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)(), cD = (0, nE.i)(ED);
      return cD <= 0 ? null : (0, zD.jsxs)(vE.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, zD.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, zD.jsx)(YD.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", aD("secretSantaHud:naughty")]
        }), (0, zD.jsx)("span", {
          children: aD("secretSantaHud:naughtyWait", {
            seconds: cD
          })
        })]
      })
    }
    const uE = "user-magnifying-glass",
      yE = "eyes",
      SE = "tree-christmas",
      CE = {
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

    function FE(DD) {
      return DD && CE[DD] || "snowflake"
    }
    const jE = "SecretSantaDistrictBanner",
      VE = {
        animationDuration: "2200ms"
      },
      eE = (0, mD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const {
          t: aD
        } = (0, uD.H)(), cD = (0, SD.i)(wD, ED.district.getBanner()), [kD, TD] = (0, mD.useState)(null), nD = function(DD) {
          const [ED, aD] = (0, mD.useState)(-1);
          return (0, mD.useEffect)((() => {
            if (!DD) return;
            const {
              seq: ED,
              element: cD
            } = DD, mD = () => {
              const DD = null === cD.nextElementSibling;
              return DD && aD(ED), DD
            };
            if (mD() || !cD.parentElement) return;
            const kD = new MutationObserver((() => {
              mD() && kD.disconnect()
            }));
            return kD.observe(cD.parentElement, {
              childList: !0
            }), () => {
              kD.disconnect()
            }
          }), [DD]), ED
        }(kD);
        return cD && cD.seq !== nD ? (0, zD.jsxs)(vE.c, {
          level: 3,
          surface: "hud",
          className: vD()(jE, `District-${cD.key}`),
          style: VE,
          onAnimationEnd: DD => {
            DD.target === DD.currentTarget && TD({
              seq: cD.seq,
              element: DD.currentTarget
            })
          },
          children: [(0, zD.jsx)(vE.c, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, zD.jsx)(YD.e, {
              name: FE(cD.key)
            })
          }), aD(`secretSantaHud:district_${cD.key}`)]
        }, cD.seq) : null
      }));
    var bE = aD(2820),
      WE = aD(1572);
    const wE = "\x01",
      ME = "\x02";

    function AE(DD) {
      let {
        scarf: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, zD.jsxs)("span", {
        className: vD()("SecretSantaScarf", `Scarf-${ED}`, aD),
        children: [(0, zD.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), cD(`secretSantaHud:scarfName_${ED}`)]
      })
    }
    const PE = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/M8/ADBFwhvAcwKYqiZADsALgO4DYh5A5j7BkAIIR8yhh7AOAhgE8A7FNKT3iPeRLCLCCRTqd3JEm6DuAlQsgdAHkA18YcVwRQsIR8YJrmJ41GYx9AO6BxeyJUAtLpdH6Kgo9jlJCCT0OeGa4CFEXZAbBDCPkGY+w2gDs+FHwcRQAPCCEPGWOPrelqf87PeS6BCkilUhuRSGRHkqQ8gO9PU3Aluoprch7PJvK4JucBAEW9gMN2AUW9ANqreB1WEcADAH8xTbNgGMa+pmmfeX2QaZmrALvgkUjkeccr/FkAy5M+RkK6gi05j63EC9iS81iPb194/y86ByjpBZTaH6KkF9A2m16GfArg0D5DDMP4aN5CfBVgJxXG2AuEkFenKTgA3Ei+MnHBx+EU8qT1vtfDB0IYY+8SQj70O2HNJOCcaHjV67SyZU0n/Vd6fpYhjaXULqCk96erUtvze3GREHLkZ+T1KmAoGkqSdHeagq/Ht7El53Ej+fLcCz6OUruAJ61HKOkFfNE58Hp4kRByZJrmvWkj7zgB02bxIeyC29NKQrri5fDAaJvNofePaYR4/QxyRoAf0dBOKrnUy6Eu+DhsIXvao5kS1kWRd0iAoii/AvDjWaOhEl31OtCFgPYqfkTeP1BKX7P/MBCgKMrfAHx3kkdxRsMbyVcubcHHQXsVPGm9P03kvU8p/R5sAdYr/xfn3dtrFn9a8fgZ5E1K6Wu2gAP3tBNkNLysjIm8RUrpti2AOW/5ycZvEJNkxIiMmCQHOeZLh2ao0Hp1NA0Vv6++PnQbpZRERx3UNTvomh0AdRBCBiJikowoiQU19oWkbWj9oluFN9C78P4jBThhjKHD2uiY/SjrFBKXkoiQiH+jX0C6po5672TigrsZK8CNU0gTFBKJDE1Xl11I19ShGSqaRh1aT0WX6TM9nmcBbkxmQDc06NAAYCBElhKISTIIpFmfgisGM6AZav9V7kPB3cwswM1AiNEXEpFiiBMZMSm+EELsgmu9/jzeNrW5Pp/vAtwYZhctdNEy+v+3hcStMyQMaIaKevckkIK7mbsAN18JaQDA4MwIMvI6o6FmqIE853kELsCNM/ICGJwZfkZeZzSs98K1WoW7ADcdc3Tk9SLEaxbnSegEOHF/Bjkv8vodDYMk1ALcjIq8tc7nC1VwN+HOhGMwmbHQxceiC7gMCAGcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcMYWUHT+sW7U+IzmEqOZZ668FWF/HW3t+hgsTfxj9Q0sRbLYiO9iI7aLjfguliLZgIe82GimimrvENXup6j2Ds8IIIQcAUAEAGRZXgGQc+7l6rAWvuyVUdQfYytfxrfvtBC70oIkmejqcTAzHOt/eF/TtYlEe7iSPYXyzOdYv7mPA+MR3iv/E9SojPrK/ADA73Rd/3sU/TWKbymK8i3rxpFLn+OpFlZ3i1jd7c9WLbqERjWLZiWLRjUDs/t0LVmMRHtILqtIZihSGRVyeuKl6QcA3qOUvgXnFTFK6Y8URfk5IeSHk+z7Sip1JJX6QEijmkWzmkGjkkWzejmnq5RdcOtfj9gb/P5kFx/uS5LWmfA2IeSnjLFfenn09EoN6ZUa1m9+DDiE0PIa2vRrXgcbCuR0E+nV2rQFH4IQ8lvG2K/dOyrPXBOmlJ4sL3va1jsSpxCjG7WEZNGoZEIrRE43kcqoSC73pxUp6u9qilHbWQO5KB+J9aBsHEPZOAaAISG0vIaulgxiGGeIJXSkV2tzK/gkcFkV4RSy+eJ/0dGSaFQz1hmSnZuQWEIfFDuZoYgl+F/QD8WylHiqhexWC9mtMgAMhKjl9ZkSlp1U0qu10BTcTSgEuHELmTTyzhANuRFKAW7ckbdFl6B+ttaPvFq/4OnV2kIU3M1CCHBjC1m/+THildniIW/Et6GcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcEYI4IwQwBkhgDNCAGeEAM4IAZwRAjgjBHBGCOCMEMAZIYAz5wk4dW5b2iuf4OFHZbT08P70V1jQuwYeFys4rAxtHClaNT3DyHVBVreHdwD8DAD2yjXslfv7xq6uLCG3mcVzGxnkNrNIygu5tMg39K6BUkXFYUVFqari+HTkz16+Y9X0DOdVb58QUmCM3Xc3dTiq1nFUreOv/+6fILaQF7dXkdu8nBsz3JQqKv5XPrmo4E7uW7Uc2a3v3CY+y8vL32SM/QDAqwC+M2kvsNxmFrnNDJ7bzAQi5DCAlXGliorDar3/Kq9MvCftFMA/ALxLCPnz6enpv0bd6cIuSlZDn5cA3AZwd5qmbLeurw2mq6srS14OnYh5CDg+1VCq9qeVvbLn3xm1m7/ds3qNfXBRr8qJ+4j50ZYwKUeH3j/8EOKHAGfBSxUVetfwcvhM7Q+n7qTnR2POpBzFre21wbSVXfK+MWMaAVTTrWLXsVeueS04/GwA6lsvST/6j2WXkshZ7x2TCplEgLPghxUVVPO8UWNuLXDn1k3Vj+bMk0TeUQImjIYXEVgT6KD6CfvSEtEp5Nb1NcAhYK984nfBA2mDzqujdkJRlK/P2oU1t5mF3u15iYY2Z7qiUkr/w6PvfCh6yvvVFvcCfG9D6xehEODGh8gbeGfsaQmlADcjhNwdcXYUAdwLe8HdLIQAN4qi7DDG1iRJSgCAaZptQsixX9FQIBAIBALBU8D/AWYl8SKImmzgAAAAAElFTkSuQmCC",
      antlers: "data:image/png;base64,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"
    };

    function NE(DD) {
      let {
        hat: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, zD.jsxs)("span", {
        className: vD()("SecretSantaHat", `Hat-${ED}`, aD),
        children: [(0, zD.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: PE[ED],
          alt: "",
          draggable: !1
        }), cD(`secretSantaHud:hatName_${ED}`)]
      })
    }

    function GE(DD) {
      let {
        district: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, zD.jsxs)("span", {
        className: vD()("SecretSantaDistrictName", void 0 !== ED && `District-${ED}`, aD),
        children: [(0, zD.jsx)(YD.e, {
          name: FE(ED)
        }), " ", void 0 !== ED ? cD(`secretSantaHud:district_${ED}`) : "?"]
      })
    }

    function tE(DD) {
      let {
        scarf: ED,
        hat: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, zD.jsx)(zD.Fragment, {
        children: KE(cD("secretSantaHud:lookName", {
          scarf: wE,
          hat: ME
        }), (0, zD.jsx)(AE, {
          scarf: ED
        }), (0, zD.jsx)(NE, {
          hat: aD
        }))
      })
    }

    function KE(DD) {
      for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
      const kD = [];
      return DD.split(wE).forEach(((DD, ED) => {
        ED > 0 && kD.push(aD[0]), DD.split(ME).forEach(((DD, ED) => {
          ED > 0 && kD.push(aD[1]), kD.push(DD)
        }))
      })), kD.map(((DD, ED) => (0, zD.jsx)(mD.Fragment, {
        children: DD
      }, ED)))
    }
    const HE = {
        circle: {
          icon: uE,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: uE,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: SE,
          text: "secretSantaHud:targetLit"
        }
      },
      QE = (0, mD.memo)((function(DD) {
        var ED, aD, cD;
        let {
          controller: kD,
          market: TD,
          hint: nD,
          nextHintAt: sD,
          pulse: ID,
          rush: yD
        } = DD;
        const {
          t: SD
        } = (0, uD.H)(), CD = (0, bE.j)("hiddenPlayerNames"), FD = null !== (ED = null === nD || void 0 === nD ? void 0 : nD.santaHintState) && void 0 !== ED ? ED : "none", jD = null !== (aD = null === nD || void 0 === nD ? void 0 : nD.santaHintTargetName) && void 0 !== aD ? aD : null, VD = null !== jD && (0, zD.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, WE.f)(jD, CD)
        }), eD = "hunting" === FD && null !== nD, bD = eD && !0 === nD.santaHintTreeLit, WD = function(DD, ED) {
          const [aD, cD] = (0, mD.useState)(null);
          ED && (null === aD || void 0 === aD ? void 0 : aD.contract) !== DD && cD({
            contract: DD,
            until: performance.now() + 1e4
          });
          const kD = (null === aD || void 0 === aD ? void 0 : aD.contract) === DD ? aD.until : 0,
            TD = (0, nE.i)(kD);
          0 !== kD && 0 === TD && cD({
            contract: DD,
            until: 0
          });
          return ED && TD > 0
        }(null !== (cD = null === nD || void 0 === nD ? void 0 : nD.santaHintContract) && void 0 !== cD ? cD : 0, eD && nD.santaHintCircleR > 0 && !bD && !yD), wD = eD && !0 === nD.santaHintCatchUp, MD = PD(nD, TD);
        let AD, ND = `${FD}-${null!==jD&&void 0!==jD?jD:""}`;
        if ("noGiftee" === MD.kind) AD = SD("secretSantaHud:finding");
        else if ("lost" === MD.kind) AD = (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(YD.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", KE(SD("secretSantaHud:lostLine", {
            name: wE
          }), VD)]
        });
        else if ("look" === MD.kind) {
          var GD;
          ND += `-scarf-${MD.scarf}-${null!==(GD=MD.hat)&&void 0!==GD?GD:""}`, AD = KE(SD("secretSantaHud:lookingFor", {
            name: wE,
            clue: ME
          }), VD, (0, zD.jsx)(qE, {
            scarf: MD.scarf,
            hat: MD.hat
          }))
        } else {
          const DD = "district" === MD.kind ? MD.district : void 0;
          ND += `-district-${null!==DD&&void 0!==DD?DD:"?"}`, AD = KE(SD("secretSantaHud:findIn", {
            name: wE,
            district: ME
          }), VD, (0, zD.jsx)(GE, {
            district: DD,
            className: "SecretSantaClueChip"
          }))
        }
        const [tD, KD] = (0, mD.useState)({
          key: ND,
          pulse: ID
        });
        tD.key !== ND && KD({
          key: ND,
          pulse: ID
        });
        const HD = tD.key === ND && ID !== tD.pulse;
        return (0, zD.jsxs)(vE.c, {
          level: 3,
          surface: "hud",
          className: vD()("SecretSantaTarget", `State-${FD}`),
          children: [AD, "hunting" === FD && (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsx)(rE, {
              controller: kD,
              nextHintAt: sD,
              note: bD ? "lit" : WD ? wD ? "catchUp" : "circle" : null
            }), HD && (0, zD.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, ID)]
          })]
        }, ND)
      }));

    function rE(DD) {
      let {
        controller: ED,
        nextHintAt: aD,
        note: cD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = (0, nE.i)(aD), [vD, nD] = (0, mD.useState)(null), [sD, ID] = (0, mD.useState)(null);
      (0, mD.useLayoutEffect)((() => {
        if (!vD) return;
        const DD = () => {
          const DD = vD.offsetWidth,
            ED = vD.offsetHeight;
          ID((aD => aD && aD.width === DD && aD.height === ED ? aD : {
            width: DD,
            height: ED
          }))
        };
        DD();
        const ED = new ResizeObserver(DD);
        return ED.observe(vD), () => {
          ED.disconnect()
        }
      }), [vD]);
      return (0, zD.jsxs)(zD.Fragment, {
        children: [(0, zD.jsx)("div", {
          ref: nD,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: sD && sD.width > 8 && sD.height > 8 && (0, zD.jsx)("svg", {
            viewBox: `0 0 ${sD.width} ${sD.height}`,
            children: (0, zD.jsx)("path", {
              ref: ED.bindCountdown,
              d: `M${sD.width/2} 2H${sD.width-2}V${sD.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === cD ? (0, zD.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, zD.jsx)(YD.e, {
            name: "arrows-rotate"
          }), " ", kD("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, TD)
          })]
        }) : (0, zD.jsx)(BE, {
          kind: cD
        }, cD)]
      })
    }

    function qE(DD) {
      let {
        scarf: ED,
        hat: aD
      } = DD;
      return (0, zD.jsxs)(zD.Fragment, {
        children: [(0, zD.jsx)(AE, {
          scarf: ED,
          className: "SecretSantaClueChip"
        }), null !== aD && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, zD.jsx)(NE, {
            hat: aD,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function BE(DD) {
      let {
        kind: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)(), {
        icon: cD,
        text: mD
      } = HE[ED];
      return (0, zD.jsxs)("div", {
        className: vD()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ED}`),
        children: [(0, zD.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, zD.jsx)(YD.e, {
            name: cD
          })
        }), " ", aD(mD)]
      })
    }
    const JE = "SecretSantaTip",
      RE = (0, mD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const {
          t: aD
        } = (0, uD.H)(), cD = (0, SD.i)(KD, ED.tips.getShown());
        return cD ? (0, zD.jsxs)(vE.c, {
          level: 3,
          surface: "panel",
          className: vD()(JE, {
            Naughty: "naughty" === cD.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, zD.jsx)(vE.c, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, zD.jsx)(YD.e, {
              name: ND[cD.tip]
            })
          }), (0, zD.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === cD.tip ? (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: aD("secretSantaHud:naughty")
              }), (0, zD.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, zD.jsx)(XE, {
                  clue: cD.clue
                })
              }), (0, zD.jsx)("span", {
                className: "SecretSantaTipRule",
                children: aD("secretSantaHud:naughtyRule")
              })]
            }) : (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, zD.jsx)(YD.e, {
                  name: "lightbulb"
                }), " ", aD("secretSantaHud:tipTitle")]
              }), (0, zD.jsx)("span", {
                className: "SecretSantaTipLine",
                children: aD(`secretSantaHud:tip_${cD.tip}`)
              })]
            })
          })]
        }, cD.id) : null
      }));

    function XE(DD) {
      let {
        clue: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)();
      switch (ED.kind) {
        case "look":
          return (0, zD.jsx)(zD.Fragment, {
            children: KE(aD("secretSantaHud:naughtyLook", {
              clue: wE
            }), null === ED.hat ? (0, zD.jsx)(AE, {
              scarf: ED.scarf
            }) : (0, zD.jsx)(tE, {
              scarf: ED.scarf,
              hat: ED.hat
            }))
          });
        case "district":
          return (0, zD.jsx)(zD.Fragment, {
            children: KE(aD("secretSantaHud:naughtyDistrict", {
              district: wE
            }), (0, zD.jsx)(GE, {
              district: ED.district
            }))
          });
        case "hunting":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return ED
      }
    }
    var oE = aD(2734);
    const LE = "SecretSantaNextStep",
      xE = (0, mD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const {
          status: aD,
          hint: cD,
          market: mD,
          bells: kD
        } = (0, SD.i)(BD, ED.getView()), TD = function(DD, ED, aD, cD) {
          if (!0 !== (null === DD || void 0 === DD ? void 0 : DD.santaStatusFirstMatch)) return null;
          if (0 !== cD) return {
            kind: "santaClose"
          };
          if ("lost" === (null === ED || void 0 === ED ? void 0 : ED.santaHintState)) return {
            kind: "lost"
          };
          if (!ED || "hunting" !== ED.santaHintState || null === ED.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== ED.santaHintScarf) return {
            kind: "look",
            scarf: ED.santaHintScarf
          };
          const mD = null === aD || void 0 === aD ? void 0 : aD.santaMarketDistricts[ED.santaHintDistrict];
          return mD ? {
            kind: "district",
            district: mD
          } : {
            kind: "blend"
          }
        }(aD, cD, mD, kD);
        return TD ? (0, zD.jsxs)(vE.c, {
          level: 3,
          surface: "hud",
          className: vD()(LE, {
            Danger: "santaClose" === TD.kind
          }),
          children: [(0, zD.jsx)(YD.e, {
            name: "santaClose" === TD.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, zD.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, zD.jsx)(iE, {
              step: TD
            })
          })]
        }) : null
      }));

    function iE(DD) {
      let {
        step: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)(), {
        isTouchScreen: cD
      } = (0, nD.n)(["isTouchScreen"]), mD = (0, sD.v)();
      switch (ED.kind) {
        case "santaClose":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:stepLost")
          });
        case "district":
          return (0, zD.jsx)(zD.Fragment, {
            children: KE(aD("secretSantaHud:stepDistrict", {
              district: wE
            }), (0, zD.jsxs)("span", {
              className: vD()("SecretSantaDistrictName", `District-${ED.district}`),
              children: [(0, zD.jsx)(YD.e, {
                name: FE(ED.district)
              }), " ", aD(`secretSantaHud:district_${ED.district}`)]
            }))
          });
        case "look":
          return cD && !mD ? (0, zD.jsx)(zD.Fragment, {
            children: KE(aD("secretSantaHud:stepLookTouch", {
              clue: wE,
              give: aD("secretSantaHud:giveKey")
            }), (0, zD.jsx)(AE, {
              scarf: ED.scarf
            }))
          }) : (0, zD.jsx)(zD.Fragment, {
            children: KE(aD("secretSantaHud:stepLookKey", {
              clue: wE,
              key: ME
            }), (0, zD.jsx)(AE, {
              scarf: ED.scarf
            }), (0, zD.jsx)(oE.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, zD.jsx)(zD.Fragment, {
            children: aD("secretSantaHud:stepBlend")
          });
        default:
          return ED
      }
    }
    const zE = "SecretSantaRushBanner",
      fE = {
        animationDuration: "4500ms"
      },
      lE = (0, mD.memo)((function(DD) {
        let {
          shownAt: ED
        } = DD;
        const {
          t: aD
        } = (0, uD.H)(), cD = (0, nE.i)(0 === ED ? 0 : ED + 4500);
        return 0 === ED || 0 === cD ? null : (0, zD.jsxs)(vE.c, {
          level: 3,
          className: zE,
          style: fE,
          children: [(0, zD.jsx)(vE.c, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, zD.jsx)(YD.e, {
              name: "bells"
            })
          }), (0, zD.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, zD.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: aD("secretSantaHud:rushTitle")
            }), (0, zD.jsx)("span", {
              className: "SecretSantaRushLine",
              children: aD("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function hE(DD) {
      let {
        litAt: ED,
        hunters: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = (0, nE.i)(ED);
      return (0, zD.jsxs)("span", {
        className: vD()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: mD <= 0
        }),
        children: [(0, zD.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, zD.jsx)(YD.e, {
            name: SE
          })
        }), " ", mD > 0 ? cD("secretSantaHud:treeLightsOn", {
          seconds: mD
        }) : cD(aD > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function YE(DD) {
      let {
        on: ED
      } = DD;
      return (0, zD.jsx)("span", {
        className: vD()("SecretSantaTreeLightString", {
          On: ED
        }),
        "aria-hidden": "true"
      })
    }
    const UE = (0, mD.memo)((function(DD) {
      var ED, aD;
      let {
        controller: mD,
        market: kD,
        hint: TD,
        pulse: nD,
        treeLightsOn: sD,
        santaDistricts: ID
      } = DD;
      const {
        t: yD
      } = (0, uD.H)(), SD = null !== (ED = null === TD || void 0 === TD ? void 0 : TD.santaHintState) && void 0 !== ED ? ED : "none", CD = "hunting" === SD && TD ? TD.santaHintDistrict : -1, FD = null !== (aD = null === kD || void 0 === kD ? void 0 : kD.santaMarketDistricts) && void 0 !== aD ? aD : cD, jD = "hunting" === SD && kD && TD ? function(DD, ED) {
        const {
          santaHintCircleX: aD,
          santaHintCircleZ: cD,
          santaHintCircleR: mD,
          santaHintContract: kD
        } = ED;
        if (null === aD || null === cD || mD <= 0) return null;
        const [TD, vD] = eD(DD, aD, cD), nD = 200 * mD / DD.santaMarketSize, sD = gE(TD), ID = Math.sqrt(Math.max(0, (nD / 2) ** 2 - (sD - TD) ** 2)), uD = gE(vD - ID >= 9 ? vD - ID : vD + ID);
        return {
          left: TD,
          top: vD,
          size: nD,
          contract: kD,
          badgeLeft: sD,
          badgeTop: uD
        }
      }(kD, TD) : null;
      return (0, zD.jsxs)(vE.c, {
        level: 3,
        ref: mD.bindMap,
        className: vD()("SecretSantaMinimap", `State-${SD}`, {
          WithCircle: null !== jD
        }),
        children: [(0, zD.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, zD.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: FD.map(((DD, ED) => (0, zD.jsxs)("div", {
            className: vD()("SecretSantaDistrict", `District-${DD}`, {
              Target: ED === CD
            }),
            "data-district": ED,
            children: [(0, zD.jsx)(vE.c, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, zD.jsx)(YD.e, {
                name: FE(DD)
              })
            }), (0, zD.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: yD(`secretSantaHud:district_${DD}`)
            }), "greatTree" === DD && (0, zD.jsx)(YE, {
              on: sD
            })]
          }, DD)))
        }), CD >= 0 && (0, zD.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: pE(CD),
          children: [(0, zD.jsx)("div", {
            ref: mD.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, zD.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, nD)]
        }), ID.map((DD => (0, zD.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: pE(DD),
          "aria-label": yD("secretSantaHud:santaArea"),
          children: (0, zD.jsx)(vE.c, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, zD.jsx)(YD.e, {
              name: yE
            })
          })
        }, DD))), jD && (0, zD.jsxs)("div", {
          ref: mD.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, zD.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${jD.left}%`,
              top: `${jD.top}%`,
              width: `${jD.size}%`,
              height: `${jD.size}%`
            }
          }, jD.contract), (0, zD.jsx)(vE.c, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${jD.badgeLeft}%`,
              top: `${jD.badgeTop}%`
            },
            children: (0, zD.jsx)(YD.e, {
              name: uE
            })
          }, `badge-${jD.contract}`)]
        }), (0, zD.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, zD.jsx)("div", {
            ref: mD.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, zD.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, zD.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, zD.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, zD.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === SD && (0, zD.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, zD.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, zD.jsx)(YD.e, {
              name: "snowflake"
            })
          }), (0, zD.jsx)("span", {
            className: "SmallTextBold",
            children: yD("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function pE(DD) {
      const [ED, aD] = bD(DD);
      return {
        left: `${ED}%`,
        top: `${aD}%`
      }
    }

    function gE(DD) {
      return Math.min(91, Math.max(9, DD))
    }

    function ZE(DD) {
      let {
        bells: ED
      } = DD;
      return (0, zD.jsx)("div", {
        className: vD()("SecretSantaFrost", `Bells-${ED}`),
        "aria-hidden": "true",
        children: (0, zD.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function OE(DD) {
      let {
        bells: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)();
      return (0, zD.jsxs)("span", {
        className: vD()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ED}`),
        children: [(0, zD.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, zD.jsx)(YD.e, {
            name: "bell"
          })
        }), " ", aD(2 === ED ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const dE = [],
      Da = [jE, zE, JE, LE];

    function Ea(DD) {
      var ED, aD;
      let {
        controller: cD
      } = DD;
      const mD = (0, SD.i)(BD, cD.getView());
      return (0, zD.jsxs)(zD.Fragment, {
        children: [mD.shown && (0, zD.jsx)(ZE, {
          bells: mD.bells
        }), (0, zD.jsx)("div", {
          ref: cD.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, zD.jsx)(sE, {
          controller: cD,
          naughtyEndsAt: mD.naughtyEndsAt
        }), mD.shown && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(va, {
            controller: cD,
            status: mD.status,
            endsAt: mD.endsAt,
            bells: mD.bells,
            treeLitAt: mD.treeLitAt,
            rush: mD.rush,
            rushBannerAt: mD.rushBannerAt
          }), (0, zD.jsx)(aa, {
            controller: cD,
            market: mD.market,
            hint: mD.hint,
            pulse: mD.pulse,
            treeLightsOn: 0 !== mD.treeLitAt,
            rush: mD.rush,
            santaDistricts: null !== (ED = null === (aD = mD.status) || void 0 === aD ? void 0 : aD.santaStatusSantaDistricts) && void 0 !== ED ? ED : dE
          }), (0, zD.jsx)(mE.e, {
            children: (0, zD.jsx)(QE, {
              controller: cD,
              market: mD.market,
              hint: mD.hint,
              nextHintAt: mD.nextHintAt,
              pulse: mD.pulse,
              rush: mD.rush
            })
          })]
        })]
      })
    }

    function aa(DD) {
      let {
        controller: ED,
        market: aD,
        hint: cD,
        pulse: kD,
        treeLightsOn: TD,
        rush: nD,
        santaDistricts: sD
      } = DD;
      const {
        t: ID
      } = (0, uD.H)(), [yD, SD] = (0, mD.useState)(null);
      (0, pD.z)(yD, ca);
      const CD = nD ? sD : dE;
      return (0, zD.jsx)("div", {
        ref: SD,
        className: vD()("SecretSantaMapPanel", {
          WithLegendRoom: nD
        }),
        children: (0, zD.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, zD.jsx)(UE, {
            controller: ED,
            market: aD,
            hint: cD,
            pulse: kD,
            treeLightsOn: TD,
            santaDistricts: CD
          }), nD && (0, zD.jsxs)(vE.c, {
            level: 3,
            surface: "hud",
            className: vD()("SecretSantaMapLegend", {
              Empty: 0 === CD.length
            }),
            children: [(0, zD.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, zD.jsx)(YD.e, {
                name: yE
              })
            }), (0, zD.jsx)("span", {
              children: ID("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function ca(DD) {
      const ED = () => {
        const ED = DD.getBoundingClientRect();
        let aD = 0;
        for (const DD of Ta()) DD.left < ED.right && DD.right > ED.left && (aD = Math.max(aD, DD.bottom));
        const cD = (0, pD.n)(ED.left, ED.right, aD);
        ma(DD, "--ss-map-top", aD + 6), ma(DD, "--ss-map-bottom", null === cD ? null : (0, pD.i)(DD) - cD + 6)
      };
      ED();
      const aD = ka(ED);
      return {
        layout: ED,
        clear: () => {
          aD(), DD.style.removeProperty("--ss-map-top"), DD.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function ma(DD, ED, aD) {
      const cD = null === aD ? "" : `${Math.ceil(aD)}px`;
      DD.style.getPropertyValue(ED) !== cD && DD.style.setProperty(ED, cD)
    }

    function ka(DD) {
      const ED = document.querySelector(`.${kE.z}`),
        aD = new ResizeObserver(DD);
      for (const kD of [document.querySelector(kE.x), ED]) kD && aD.observe(kD);
      const cD = new MutationObserver(DD),
        mD = null === ED || void 0 === ED ? void 0 : ED.querySelector(".TopRightElementsRight");
      return mD && cD.observe(mD, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        aD.disconnect(), cD.disconnect()
      }
    }

    function Ta() {
      const DD = `.${kE.z}`,
        ED = document.querySelectorAll(`${kE.x}, ${DD} .TopRightIcon, ${DD} .CondensedSocialBarInner`);
      return Array.from(ED, (DD => DD.getBoundingClientRect())).filter((DD => DD.width > 0 && DD.height > 0))
    }
    const va = (0, mD.memo)((function(DD) {
      let {
        controller: ED,
        status: aD,
        endsAt: cD,
        bells: kD,
        treeLitAt: TD,
        rush: vD,
        rushBannerAt: nD
      } = DD;
      const {
        t: sD
      } = (0, uD.H)(), [ID, yD] = (0, mD.useState)(null);
      return function(DD) {
        (0, mD.useLayoutEffect)((() => {
          if (!DD) return;
          const ED = document.documentElement;
          let aD = 0,
            cD = window.innerWidth;
          const mD = () => {
              DD.style.removeProperty("top");
              const cD = Ta(),
                mD = Array.from(DD.children).filter((DD => DD instanceof HTMLElement && !Da.some((ED => DD.classList.contains(ED))))),
                kD = DD.getBoundingClientRect(),
                TD = DD => {
                  const ED = kD.left + DD.offsetLeft,
                    aD = kD.top + DD.offsetTop;
                  return {
                    left: ED,
                    right: ED + DD.offsetWidth,
                    top: aD,
                    bottom: aD + DD.offsetHeight
                  }
                },
                vD = mD.map(TD);
              let nD = 0;
              for (let DD = 0; DD < cD.length; DD++) {
                let DD = nD;
                for (const ED of vD)
                  for (const aD of cD) {
                    ED.left < aD.right + kE.p && ED.right > aD.left - kE.p && ED.top + nD < aD.bottom + 4 && ED.bottom + nD > aD.top && (DD = Math.max(DD, Math.ceil(aD.bottom + 4 - ED.top)))
                  }
                if (DD === nD) break;
                nD = DD
              }
              nD > 0 && (DD.style.top = `${DD.getBoundingClientRect().top+nD}px`);
              const sD = DD.querySelector(`:scope > .${LE}`),
                ID = Math.max(0, ...[...vD, ...sD ? [TD(sD)] : []].map((DD => DD.bottom - kD.top)));
              (0, TE.o)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (aD = Math.max(aD, Math.ceil(DD.getBoundingClientRect().top + ID)), ED.style.setProperty("--ss-top-bar-bottom", `${aD}px`))
            },
            kD = () => {
              window.innerWidth !== cD && (cD = window.innerWidth, aD = 0), mD()
            };
          mD();
          const TD = new ResizeObserver(mD);
          TD.observe(DD);
          const vD = ka(mD),
            nD = new MutationObserver((DD => {
              DD.some((DD => {
                const ED = DD.target instanceof Element ? DD.target : DD.target.parentElement;
                return !(null !== ED && void 0 !== ED && ED.closest(".SecretSantaClock"))
              })) && mD()
            }));
          nD.observe(DD, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const sD = new MutationObserver((DD => {
              DD.some((DD => DD.target instanceof Element && DD.target.classList.contains("Chat"))) && mD()
            })),
            ID = document.querySelector(".TopLeftElements");
          return ID && sD.observe(ID, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", kD), () => {
            TD.disconnect(), vD(), nD.disconnect(), sD.disconnect(), window.removeEventListener("resize", kD), ED.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [DD])
      }(ID), (0, zD.jsxs)("div", {
        ref: yD,
        className: "SecretSantaTop",
        children: [(0, zD.jsxs)(vE.c, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, zD.jsx)(na, {
            endsAt: cD,
            rush: vD
          }), aD && (0, zD.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, zD.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, zD.jsx)(YD.e, {
                name: "star"
              }), " ", aD.santaStatusPoints]
            }, aD.santaStatusPoints), (0, zD.jsx)("span", {
              className: "SecretSantaRank",
              children: sD("secretSantaHud:rank", {
                rank: aD.santaStatusRank,
                players: aD.santaStatusPlayers
              })
            })]
          })]
        }), aD && (0, zD.jsx)(sa, {
          status: aD,
          bells: kD,
          treeLitAt: TD
        }), (0, zD.jsx)(xE, {
          controller: ED
        }), (0, zD.jsx)(eE, {
          controller: ED
        }), (0, zD.jsx)(lE, {
          shownAt: nD
        }), (0, zD.jsx)(RE, {
          controller: ED
        })]
      })
    }));

    function na(DD) {
      let {
        endsAt: ED,
        rush: aD
      } = DD;
      const cD = (0, nE.i)(ED);
      return 0 === ED ? (0, zD.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, zD.jsxs)("span", {
        className: vD()("SecretSantaClock", {
          Rush: aD,
          Urgent: cD <= 30
        }),
        children: [(0, zD.jsx)(YD.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, zD.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, nE.b)(cD)
        }, aD ? cD : void 0)]
      })
    }
    const sa = (0, mD.memo)((function(DD) {
      let {
        status: ED,
        bells: aD,
        treeLitAt: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)(), kD = Math.min(2, Math.max(0, ED.santaStatusHunters)), TD = ED.santaStatusScarf, vD = (0, zD.jsx)(tE, {
        scarf: TD,
        hat: ED.santaStatusHat
      });
      let nD = (0, zD.jsx)("span", {
        children: KE(mD("secretSantaHud:youWearLook", {
          look: wE
        }), vD)
      });
      if (ED.santaStatusKnown) {
        const DD = ED.santaStatusHatKnown ? KE(mD("secretSantaHud:spottedLook", {
          look: wE
        }), vD) : KE(mD("secretSantaHud:spottedScarf", {
          scarf: wE
        }), (0, zD.jsx)(AE, {
          scarf: TD
        }));
        nD = (0, zD.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, zD.jsx)(YD.e, {
            name: "eye"
          }), " ", DD]
        })
      }
      let sD = null;
      return 0 !== cD ? sD = (0, zD.jsx)(hE, {
        litAt: cD,
        hunters: kD
      }) : 0 !== aD ? sD = (0, zD.jsx)(OE, {
        bells: aD
      }) : kD > 0 && (sD = (0, zD.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, zD.jsx)(YD.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", mD(1 === kD ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, zD.jsxs)(vE.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [sD, nD]
      }, kD)
    }));
    var Ia = aD(4700);
    const ua = [226, 36, 52],
      ya = [246, 250, 255],
      Sa = [168, 214, 255],
      Ca = [24, 24, 28],
      Fa = [44, 44, 50],
      ja = [112, 112, 122],
      Va = [255, 112, 36];

    function ea(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [DD[0], DD[1], DD[2], aD],
        maxColor: [ED[0], ED[1], ED[2], aD]
      }, {
        timeFraction: 1,
        minColor: [DD[0], DD[1], DD[2], 0],
        maxColor: [ED[0], ED[1], ED[2], 0]
      }]
    }

    function ba(DD, ED, aD) {
      let [cD, mD, kD] = DD;
      return {
        pos1: [cD - ED, mD, kD - ED],
        pos2: [cD + ED, mD + aD, kD + ED]
      }
    }

    function Wa(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const aD = .45 * ED;
      return [{
        texture: "square_particle",
        ...ba(DD, aD, 1.4 * ED),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ED,
        maxSize: .34 * ED,
        manualEmitCount: Math.round(26 * ED),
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
        colorGradients: ea(Fa, ja, .95),
        hideDist: 48,
        blendMode: Ia.d.Standard
      }, {
        texture: "square_particle",
        ...ba(DD, .6 * aD, 1.2 * ED),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ED),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ca[0], Ca[1], Ca[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Ca[0], Ca[1], Ca[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Ia.d.Standard
      }, {
        texture: "glint",
        ...ba(DD, .7 * aD, 1.2 * ED),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ED),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ea(Va, ua),
        hideDist: 48,
        blendMode: Ia.d.Add
      }]
    }

    function wa(DD, ED) {
      return {
        texture: "glint",
        ...ba(DD, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ED,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ea(ya, Sa),
        hideDist: 16,
        blendMode: Ia.d.Add
      }
    }
    var Ma = aD(104);
    const Aa = "harp_pling",
      Pa = "cloth1",
      Na = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Ga = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ta = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Ka = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Ha = "keysJingle",
      Qa = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ra = [.6, 1.35],
      qa = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Ba(DD, ED) {
      return 1 === ED ? DD : {
        ...DD,
        manualEmitCount: Math.max(1, Math.round(DD.manualEmitCount * ED))
      }
    }
    class Ja {
      constructor(DD, ED) {
        this.api = DD, this.localPlayerId = ED, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Ma.isMobile)() ? .6 : 1, DD.preloadSounds([Aa, Ha, Pa])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(DD) {
        const ED = this.hint;
        this.hint = DD, "none" !== DD.santaHintState && (ED && ED.santaHintContract === DD.santaHintContract ? null === ED.santaHintScarf && null !== DD.santaHintScarf ? this.play(Ga) : null === ED.santaHintHat && null !== DD.santaHintHat && this.play(ta) : this.play(Na))
      }
      receiveStatus(DD) {
        (DD.santaStatusKnown && !this.spotted || DD.santaStatusHatKnown && !this.hatSpotted) && this.play(Ka), this.spotted = DD.santaStatusKnown, this.hatSpotted = DD.santaStatusHatKnown;
        const ED = !0 === DD.santaStatusRush;
        if (ED !== this.rush) {
          if (this.rush = ED, ED) {
            const [DD, ED] = ra;
            this.api.playSound(this.localPlayerId, Ha, DD, ED), this.play(qa)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Pa, .5, 1.2)
      }
      setBells(DD) {
        this.bells = DD;
        const ED = Qa[DD],
          [aD, cD] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((DD, mD) => {
          var kD;
          const [TD, vD] = null !== (kD = ED[mD]) && void 0 !== kD ? kD : [0, 1], nD = Math.min(1, TD * aD), sD = vD * cD;
          var ID;
          (0 === nD && DD.target > 0 && DD.sound && this.stopLater(DD), DD.target = nD, nD > 0 && sD !== DD.rate) && (DD.rate = sD, null === (ID = DD.sound) || void 0 === ID || ID.rate(sD))
        }))
      }
      receiveFx(DD) {
        let {
          santaFxKind: ED,
          santaFxAt: aD
        } = DD;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ED) aD && this.burst(Wa(aD));
          else if ("toTunnel" === ED) this.later(300, (() => {
          const [DD, ED, aD] = this.ahead();
          this.burst([wa([DD, ED - 1, aD], 36)])
        }));
        else {
          const [DD, ED, aD] = this.ahead();
          this.burst(Wa([DD, ED - .6, aD], .8))
        }
      }
      frame(DD) {
        const {
          cameraPosition: ED,
          cameraDirection: aD
        } = DD;
        this.camera[0] = ED[0], this.camera[1] = ED[1], this.camera[2] = ED[2], this.look[0] = aD[0], this.look[1] = aD[1], this.look[2] = aD[2];
        const cD = performance.now(),
          mD = Math.min(.1, (cD - (this.lastFrameAt || cD)) / 1e3);
        this.lastFrameAt = cD;
        for (const TD of this.layers) {
          if (0 === TD.volume && 0 === TD.target && !TD.sound) continue;
          TD.target > 0 && !TD.sound && (TD.sound = this.api.playSound(this.localPlayerId, Ha, 0, TD.rate, void 0, !0));
          const DD = (TD.target > TD.volume ? 3 : 1.2) * mD;
          var kD;
          if (TD.volume = TD.target > TD.volume ? Math.min(TD.target, TD.volume + DD) : Math.max(TD.target, TD.volume - DD), TD.volume <= 0 && 0 === TD.target) this.silence(TD);
          else null === (kD = TD.sound) || void 0 === kD || kD.setRelativeVolume(TD.volume)
        }
      }
      dispose() {
        for (const DD of this.timers) window.clearTimeout(DD);
        this.timers.clear();
        for (const DD of this.layers) DD.target = 0, this.silence(DD)
      }
      silence(DD) {
        var ED;
        null === (ED = DD.sound) || void 0 === ED || ED.stop(), DD.sound = null, DD.volume = 0
      }
      stopLater(DD) {
        const ED = DD.sound,
          aD = window.setTimeout((() => {
            this.timers.delete(aD), DD.sound === ED && 0 === DD.target && this.silence(DD)
          }), DD.volume / 1.2 * 1e3 + 150);
        this.timers.add(aD)
      }
      ahead() {
        const [DD, ED, aD] = this.camera, [cD, mD, kD] = this.look;
        return [DD + 1.8 * cD, ED + 1.8 * mD - .35, aD + 1.8 * kD]
      }
      later(DD, ED) {
        const aD = window.setTimeout((() => {
          this.timers.delete(aD), ED()
        }), DD);
        this.timers.add(aD)
      }
      play(DD) {
        for (const [ED, aD, cD] of DD) 0 === ED ? this.api.playSound(this.localPlayerId, Aa, aD, cD) : this.later(ED, (() => {
          this.api.playSound(this.localPlayerId, Aa, aD, cD)
        }))
      }
      burst(DD) {
        for (const ED of DD) this.api.playParticleEffect(Ba(ED, this.particleShare))
      }
    }
    class Ra {
      constructor(DD) {
        this.api = DD, this.wait = null
      }
      Wy(DD) {
        const ED = performance.now();
        this.wait = {
          min: DD.santaFlyoverMin,
          max: DD.santaFlyoverMax,
          start: DD.santaFlyoverStart,
          until: ED + DD.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ED
        }
      }
      frame(DD) {
        const ED = this.wait;
        if (!ED) return;
        const aD = performance.now(),
          cD = aD - ED.lastFrameAt;
        ED.lastFrameAt = aD, aD > ED.until ? this.wait = null : null !== ED.loadedAt ? (ED.settledFrames = cD <= 60 ? ED.settledFrames + 1 : 0, ED.settledFrames >= 6 && aD - ED.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : DD && this.isLoaded(ED, DD) && (ED.loadedAt = aD)
      }
      isLoaded(DD, ED) {
        let {
          min: aD,
          max: cD,
          start: mD
        } = DD;
        if (ED[0] < aD[0] || ED[0] > cD[0] || ED[2] < aD[2] || ED[2] > cD[2]) return !1;
        const kD = dD.f.Sy,
          TD = DD => DD.map((DD => Math.floor(DD / kD))),
          vD = [TD(ED), TD(mD)],
          [nD, sD] = [TD(aD), TD(cD)];
        for (let ID = nD[0]; ID <= sD[0]; ID++)
          for (let DD = nD[1]; DD <= sD[1]; DD++)
            for (let ED = nD[2]; ED <= sD[2]; ED++) {
              if (vD.some((aD => {
                  let [cD, mD, kD] = aD;
                  return (ID - cD) ** 2 + (DD - mD) ** 2 + (ED - kD) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(ID * kD, DD * kD, ED * kD)) return !1
            }
        return !0
      }
    }
    var Xa = aD(1656);
    class oa {
      constructor(DD) {
        this.api = DD, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var DD, ED, aD;
        const cD = (0, Xa.zb)().gameRender(),
          mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.backing) && void 0 !== DD ? DD : null === cD || void 0 === cD ? void 0 : cD.canvas,
          kD = null !== (ED = null === mD || void 0 === mD ? void 0 : mD.width) && void 0 !== ED ? ED : 0,
          TD = null !== (aD = null === mD || void 0 === mD ? void 0 : mD.height) && void 0 !== aD ? aD : 0;
        if (kD <= 0 || TD <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const vD = window.innerWidth / window.innerHeight,
          nD = function(DD, ED) {
            const aD = Math.max(DD, ED);
            return aD < 1400 ? Math.pow(1400 / aD, .45) : 1
          }(kD, TD),
          sD = this.sent;
        if (sD && Math.abs(vD / sD.aspect - 1) < .02 && Math.abs(nD / sD.tagScale - 1) < .02) return;
        this.sent = {
          aspect: vD,
          tagScale: nD
        };
        const ID = {
          santaViewAspect: vD,
          santaTagScale: nD
        };
        this.api.sendMessageToServer("secretSantaView", ID)
      }
    }
    var La = aD(66717),
      xa = aD(66724),
      ia = aD(4721);
    const za = [{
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
      fa = (0, mD.memo)((function() {
        const {
          t: DD
        } = (0, uD.H)();
        return (0, zD.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [za.map((ED => {
            let {
              icon: aD,
              title: cD,
              line: mD,
              points: kD
            } = ED;
            return (0, zD.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, zD.jsx)(vE.c, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, zD.jsx)(YD.e, {
                  name: aD
                })
              }), (0, zD.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, zD.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: DD(cD)
                }), (0, zD.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: DD(mD, {
                    points: kD
                  })
                })]
              })]
            }, cD)
          })), (0, zD.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, zD.jsx)(YD.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, zD.jsx)("span", {
              children: DD("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      la = "secretSantaIntroShown";
    class ha {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = DD => {
          this.element = DD, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(DD) {
        this.armedUntil = performance.now() + DD + 3e3
      }
      close() {
        const DD = performance.now();
        this.closable(DD) && this.fadeOut(DD, 1)
      }
      frame(DD) {
        const ED = performance.now(),
          aD = this.snowAlpha(ED);
        if ("off" === this.stage) {
          if (!(aD >= 1 && (!DD || ED < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", ED)
        }
        const cD = Math.min(1, (ED - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (aD >= 1) return void this.draw(cD);
          if (!(ED < this.armedUntil)) return aD > 0 ? void this.draw(cD * aD) : (this.setStage("off", ED), void this.draw(0));
          this.armedUntil = 0, this.startIntro(ED, cD)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(ED)), this.snowCleared ||= aD <= 0, !(ED >= this.introUntil || this.snowCleared && aD > 0)) return void this.draw(cD);
          this.fadeOut(ED, this.drawn)
        }
        const mD = this.outFrom * (1 - (ED - this.stageAt) / 200);
        mD <= 0 && this.setStage("off", ED), this.draw(Math.max(0, mD))
      }
      closable(DD) {
        return "intro" === this.stage && DD - this.stageAt >= 1e3
      }
      setStage(DD, ED) {
        this.stage = DD, this.stageAt = ED, this.drawClosable(!1)
      }
      startIntro(DD, ED) {
        const aD = this.introCount();
        ID.h.setItem(la, aD + 1), this.introUntil = DD + (aD < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", DD), this.stageAt = DD - 300 * ED
      }
      fadeOut(DD, ED) {
        this.outFrom = Math.max(0, ED), this.setStage("out", DD)
      }
      introCount() {
        var DD;
        return null !== (DD = ID.h.getItem(la)) && void 0 !== DD ? DD : 0
      }
      snowAlpha(DD) {
        var ED, aD, cD, mD;
        (null === (ED = this.fade) || void 0 === ED || !ED.isConnected) && DD - this.fadeLookedAt >= 250 && (this.fadeLookedAt = DD, this.fade = document.querySelector(`[${ia.d}]`));
        const kD = null === (aD = this.fade) || void 0 === aD ? void 0 : aD.style;
        if (!kD || "none" === kD.display) return 0;
        const TD = null !== (cD = null === (mD = kD.backgroundColor.match(/\d+/g)) || void 0 === mD ? void 0 : mD.slice(0, 3).map(Number)) && void 0 !== cD ? cD : [];
        return 3 === TD.length && TD.every((DD => DD >= 200)) && Number(kD.opacity) || 0
      }
      draw(DD) {
        const ED = Math.round(100 * DD) / 100;
        this.element && ED !== this.drawn && (this.drawn = ED, this.element.style.opacity = String(ED), this.element.style.display = ED > 0 ? "flex" : "none")
      }
      drawClosable(DD) {
        this.element && DD !== this.drawnClosable && (this.drawnClosable = DD, this.element.classList.toggle("Closable", DD))
      }
    }
    const Ya = (0, mD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const {
          t: aD
        } = (0, uD.H)(), {
          isTouchScreen: cD
        } = (0, nD.n)(["isTouchScreen"]), kD = (0, sD.v)();
        return (0, mD.useEffect)((() => {
          const DD = () => {
            ED.close()
          };
          return window.addEventListener("pointerdown", DD, !0), () => {
            window.removeEventListener("pointerdown", DD, !0)
          }
        }), [ED]), (0, zD.jsx)("div", {
          ref: ED.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, zD.jsxs)(vE.c, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, zD.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, zD.jsx)(YD.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), aD("secretSantaHud:titleName")]
            }), (0, zD.jsx)(fa, {}), !kD && (0, zD.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, zD.jsx)(YD.e, {
                name: cD ? "hand-back-point-up" : "computer-mouse"
              }), aD(cD ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Ua = "SecretSantaMode";

    function pa(DD) {
      document.body.classList.toggle("SecretSantaPodium", DD)
    }
    const ga = function(DD, ED, aD, cD) {
      let {
        localPlayerId: TD
      } = cD;
      const vD = new xD((() => {
          var DD;
          null === (DD = yD) || void 0 === DD || DD.wrapStarted()
        })),
        nD = new ha,
        sD = [0, 0, 0];
      let ID = null,
        uD = null,
        yD = null,
        SD = null,
        CD = null,
        FD = null,
        jD = null,
        VD = null;
      const eD = DD => {
          ID && null !== DD && DD !== TD && !VD && (VD = {
            target: DD,
            at: performance.now(),
            first: null
          })
        },
        bD = (DD, ED) => {
          VD = null, vD.pressGift(DD.at, ED)
        },
        WD = (DD, ED, aD) => {
          const cD = [0, 0, 0];
          aD && DD.readDrawnPosition(ED.target, cD) ? ED.first ? bD(ED, function(DD, ED, aD, cD) {
            const mD = aD[0] - DD[0],
              kD = aD[1] - DD[1],
              TD = aD[2] - DD[2],
              vD = Math.hypot(mD, kD, TD);
            return 0 === vD || cD <= 0 ? {
              distance: vD,
              awaySpeed: 0
            } : {
              distance: vD,
              awaySpeed: (mD * (aD[0] - ED[0]) + kD * (aD[1] - ED[1]) + TD * (aD[2] - ED[2])) / vD / cD
            }
          }(aD, ED.first.pos, cD, (performance.now() - ED.first.at) / 1e3)) : ED.first = {
            pos: cD,
            at: performance.now()
          } : bD(ED, null)
        };
      return {
        onCreate: DD => {
          ID = DD, document.body.classList.add(Ua), yD = new Ja(DD, TD), SD = new La.c(DD, xa.h), CD = new Ra(DD), FD = new oa(DD);
          const ED = new cE(DD, (ED => {
            const aD = {
              santaGiveTarget: ED
            };
            DD.sendMessageToServer("secretSantaGive", aD), eD(ED)
          }));
          jD = ED, uD = (0, kD.S)((0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(Ea, {
            controller: vD
          }), (0, mD.createElement)(ZD, {
            controller: vD,
            aim: ED
          }), (0, mD.createElement)(lD, {
            controller: vD
          }), (0, mD.createElement)(Ya, {
            controller: nD
          })))
        },
        onClose: () => {
          var DD, ED, aD, cD, mD;
          document.body.classList.remove(Ua), pa(!1), null === (DD = uD) || void 0 === DD || DD(), uD = null, vD.dispose(), null === (ED = yD) || void 0 === ED || ED.dispose(), yD = null, null === (aD = SD) || void 0 === aD || aD.dispose(), SD = null, CD = null, null === (cD = FD) || void 0 === cD || cD.dispose(), FD = null, null === (mD = jD) || void 0 === mD || mD.dispose(), jD = null, ID = null
        },
        onPlayerAltAction: (DD, ED, aD, cD, mD, kD) => {
          eD(kD)
        },
        onPlayerAttackEntity: (DD, ED) => {
          eD(ED)
        },
        onAfterRender: (DD, ED) => {
          var aD, cD, mD, kD, uD;
          const FD = null !== (aD = ID) && void 0 !== aD && aD.readDrawnPosition(TD, sD) ? sD : null;
          VD && ID && WD(ID, VD, FD), null === (cD = jD) || void 0 === cD || cD.frame(ED, FD, vD.getView().naughtyEndsAt > performance.now()), vD.frame(ED.cameraHeading, FD), null === (mD = yD) || void 0 === mD || mD.frame(ED), null === (kD = SD) || void 0 === kD || kD.onAfterRender(ED.cameraPosition), null === (uD = CD) || void 0 === uD || uD.frame(FD), nD.frame(vD.getView().shown)
        },
        onReceivedMessageFromServer: (DD, ED) => {
          var aD;
          if ("secretSantaHint" === DD) vD.receiveHint(ED), null === (aD = yD) || void 0 === aD || aD.receiveHint(ED);
          else if ("secretSantaStatus" === DD) {
            var cD;
            vD.receiveStatus(ED), null === (cD = yD) || void 0 === cD || cD.receiveStatus(ED)
          } else if ("secretSantaWrap" === DD) {
            VD && bD(VD, null);
            const {
              santaWrapMs: DD,
              santaWrapDone: aD
            } = ED;
            vD.receiveWrap(DD, aD)
          } else if ("secretSantaMarket" === DD) {
            var mD;
            null === (mD = yD) || void 0 === mD || mD.reset(), vD.receiveMarket(ED)
          } else if ("secretSantaBells" === DD) {
            var kD;
            const {
              santaBellsLevel: DD
            } = ED;
            vD.receiveBells(DD), null === (kD = yD) || void 0 === kD || kD.setBells(DD)
          } else if ("secretSantaFx" === DD) {
            var TD;
            const DD = ED;
            "toTunnel" === DD.santaFxKind && vD.snowBlink(), null === (TD = yD) || void 0 === TD || TD.receiveFx(DD)
          } else if ("secretSantaTip" === DD) vD.tips.Wy(ED.santaTipMoment);
          else if ("secretSantaFlyover" === DD) {
            var sD, uD;
            if (null === (sD = CD) || void 0 === sD || sD.Wy(ED), nD.receiveFlyover(ED.santaFlyoverWaitMs), nD.isFirstMatches()) null === (uD = ID) || void 0 === uD || uD.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === DD) {
            const {
              santaPodiumShown: DD
            } = ED;
            var SD;
            if (pa(DD), !DD) null === (SD = FD) || void 0 === SD || SD.resend()
          }
        }
      }
    }
  },
  66848: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => mD
    });
    var cD = aD(148);
    const mD = (0, cD.vb)([0, 0, -1]),
      kD = [{
        name: "S",
        bearing: (0, cD.vb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, cD.vb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: mD
      }, {
        name: "W",
        bearing: (0, cD.vb)([1, 0, 0])
      }]
  },
  66851: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => kD,
      f: () => TD
    });
    var cD = aD(66848);

    function mD(DD, ED, aD) {
      return [100 * (aD.mapMaxX - DD) / (aD.mapMaxX - aD.mapMinX), 100 * (ED - aD.mapMinZ) / (aD.mapMaxZ - aD.mapMinZ)]
    }

    function kD(DD) {
      return cD.f - DD
    }

    function TD(DD) {
      let {
        left: ED,
        top: aD,
        rotation: cD
      } = DD;
      return `rotate(${cD}rad) translate(-${ED}%, -${aD}%)`
    }
  },
  66197: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      l: () => mD
    });
    const cD = 1 / .6;

    function mD(DD, ED, aD) {
      return {
        at: DD,
        colours: [ED, aD],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kD = {
      kind: "smokePuff"
    };

    function TD(DD) {
      const [
        [ED, aD, cD],
        [mD, kD, TD]
      ] = DD.colours, [vD, nD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, sD = {
        minColor: [ED, aD, cD, vD],
        maxColor: [mD, kD, TD, nD]
      }, ID = [{
        timeFraction: 0,
        ...sD
      }];
      return DD.hold && ID.push({
        timeFraction: DD.hold,
        ...sD
      }), ID.push({
        timeFraction: 1,
        minColor: [ED, aD, cD, 0],
        maxColor: [mD, kD, TD, 0]
      }), ID
    }
    class vD {
      constructor(DD, ED, aD) {
        this.style = DD, this.capacity = ED, this.half = aD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, ED, aD) {
        var cD;
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aD === this.lastFrame) return !1;
        if (this.lastFrame = aD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
        return kD && (kD.moveTo(ED, this.half), kD.emit(mD)), !0
      }
      make(DD, ED, aD) {
        if (aD - this.failedFrame < this.retryFrames && aD >= this.failedFrame) return null;
        const mD = DD.createParticles(function(DD, ED) {
          var aD, mD;
          return {
            texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
            capacity: ED,
            minLifeTime: DD.life[0] / cD,
            maxLifeTime: DD.life[1] / cD,
            minEmitPower: DD.power[0] * cD,
            maxEmitPower: DD.power[1] * cD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * cD * cD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
              let {
                at: ED,
                colours: [
                  [aD, cD, mD],
                  [kD, TD, vD]
                ],
                alpha: nD
              } = DD;
              return {
                timeFraction: ED,
                minColor: [aD, cD, mD, nD],
                maxColor: [kD, TD, vD, nD]
              }
            }))) : TD(DD),
            blendMode: DD.blendMode,
            shrinkFrom: DD.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ED,
          half: this.half
        });
        return mD.isLive() ? (this.retryFrames = 0, this.particles = mD, mD) : (mD.dispose(), this.failedFrame = aD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66717: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(104);
    class mD {
      constructor(DD, ED) {
        this.api = DD, this.style = ED, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, cD.isMobile)() ? ED.touch : ED.desktop;
        const {
          half: aD,
          low: mD,
          high: kD
        } = ED.box;
        this.boxHalfExtents = [aD, (kD - mD) / 2, aD]
      }
      onAfterRender(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250) / 1e3;
        this.lastMs = aD;
        const {
          half: mD,
          low: kD,
          high: TD
        } = this.style.box, vD = Math.hypot(DD[0] - this.last[0], DD[1] - this.last[1], DD[2] - this.last[2]) > mD;
        if (this.last[0] = DD[0], this.last[1] = DD[1], this.last[2] = DD[2], vD && this.dispose(), (vD || aD >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = aD + 250, this.roofed = this.hasRoof(DD)), !this.api.particlesEnabled()) return void this.dispose();
        const nD = this.tier.perS * ED;
        if (this.roofed || nD <= 0) return void(this.budget = 0);
        const sD = this.at;
        let ID;
        sD[0] = DD[0], sD[1] = DD[1] + (kD + TD) / 2, sD[2] = DD[2], this.system ? (this.budget = Math.min(this.budget + nD * cD, nD / 4), ID = Math.floor(this.budget), this.budget -= ID) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: sD,
          half: this.boxHalfExtents
        }), ID = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), ID > 0 && (this.system.moveTo(sD, this.boxHalfExtents), this.system.emit(ID))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var DD;
        null === (DD = this.system) || void 0 === DD || DD.dispose(), this.system = null
      }
      hasRoof(DD) {
        let [ED, aD, cD] = DD;
        const mD = Math.floor(ED),
          kD = Math.floor(cD);
        let TD = 0;
        for (let vD = Math.floor(aD) + 1; vD <= Math.floor(aD) + this.style.box.high; vD++)
          if (TD = this.api.isSolidToPlayerBlockId(this.api.getBlockId(mD, vD, kD)) ? TD + 1 : 0, TD >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66724: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      h: () => nD
    });
    var cD = aD(4700),
      mD = aD(66197);

    function kD(DD, ED, aD, cD) {
      let [mD, kD, TD] = DD;
      return [{
        timeFraction: 0,
        minColor: [mD, kD, TD, 0]
      }, {
        timeFraction: aD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: cD,
        minColor: [mD, kD, TD, ED]
      }, {
        timeFraction: 1,
        minColor: [mD, kD, TD, 0]
      }]
    }
    const TD = [8, 12],
      vD = .3,
      nD = {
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
          minLifeTime: TD[0] / mD.e,
          maxLifeTime: TD[1] / mD.e,
          minEmitPower: 1.1 * mD.e * .8,
          maxEmitPower: 1.1 * mD.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [vD, -1, vD],
          colorGradients: kD([245, 250, 255], .9, .12, .85),
          blendMode: cD.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      sD = [.9, 1.2],
      ID = [.04, .1],
      uD = {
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
          minLifeTime: sD[0] / mD.e,
          maxLifeTime: sD[1] / mD.e,
          minEmitPower: 14 * mD.e * .9,
          maxEmitPower: 14 * mD.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [ID[0], -1, ID[0]],
          dir2: [ID[1], -1, ID[1]],
          colorGradients: kD([190, 210, 235], .6, .08, .9),
          blendMode: cD.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43035: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => nD,
      j: () => ID,
      n: () => sD
    });
    var cD = aD(442),
      mD = aD(806),
      kD = aD(44);

    function TD() {
      kD.h.setItem(cD.$b, kD.h.getItem(cD.$b) + 1), (0, mD.is99NightsCrazyGamesBundle)() && kD.h.setItem(cD.Yb, kD.h.getItem(cD.Yb) + 1)
    }
    const vD = "numReplayPages";

    function nD() {
      kD.h.setItem(vD, kD.h.getItem(vD) + 1)
    }

    function sD() {
      kD.h.setItem(vD, kD.h.getItem(vD) - 1)
    }

    function ID() {
      return kD.h.getItem(cD.$b) - kD.h.getItem(vD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);