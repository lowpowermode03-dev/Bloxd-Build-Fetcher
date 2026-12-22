export const id = 30;
export const ids = [30];
export const modules = {
  42142: (II, LI, eI) => {
    eI.d(LI, {
      d: () => FI,
      e: () => UI,
      f: () => sI,
      j: () => wI,
      n: () => mI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(4910),
      SI = eI(435),
      fI = eI(4126),
      GI = eI(6299),
      uI = eI(29),
      yI = eI(2562),
      TI = eI(42),
      HI = eI(2593),
      vI = eI(26),
      cI = eI(2494),
      JI = eI(1784),
      BI = eI(12757),
      hI = eI(2523),
      pI = eI(1438),
      zI = eI(42148),
      dI = eI(1336);
    const CI = 7e3;

    function wI() {
      const {
        loadingOverlayVisible: II,
        menuStack: LI
      } = (0, vI.n)(["loadingOverlayVisible", "menuStack"]), eI = (0, GI.d)();
      return II || LI.length > 0 || eI
    }

    function mI(II, LI, eI) {
      const XI = (0, AI.useRef)(eI);
      XI.current = eI;
      const aI = (0, AI.useRef)({
        card: II,
        ms: 0
      });
      (0, AI.useEffect)((() => {
        if (LI || null === II) return;
        aI.current.card !== II && (aI.current = {
          card: II,
          ms: 0
        });
        const eI = aI.current,
          AI = performance.now(),
          KI = setTimeout((() => {
            XI.current()
          }), CI - eI.ms);
        return () => {
          clearTimeout(KI), eI.ms += performance.now() - AI
        }
      }), [LI, II])
    }
    const UI = (0, AI.memo)((function() {
      const {
        isTouchScreen: II
      } = (0, vI.n)(["isTouchScreen"]), LI = (0, JI.w)();
      (0, KI.e)();
      const eI = (0, fI.j)("showBasicMovementControls"),
        [XI, GI] = (0, AI.useState)("movement"),
        yI = "movement" === XI,
        HI = LI && !1 !== eI;
      (0, AI.useEffect)((() => {
        "padActions" !== XI || HI || GI("done")
      }), [XI, HI]);
      const cI = wI();
      mI("done" === XI ? null : XI, cI, (() => {
        GI("movement" === XI && (0, JI.j)() ? "padActions" : "done")
      }));
      const BI = TI.g.getItem(SI.oc) > 2,
        hI = (!II || LI) && yI && !1 !== eI,
        pI = "padActions" === XI && HI,
        CI = (0, AI.useRef)(null);
      (0, zI.e)(!BI && !cI && hI, CI), (0, zI.e)(!BI && !cI && pI);
      const UI = !BI && hI;
      return (0, AI.useEffect)((() => {
        UI && !cI && uI.i.zy("controlsTutorialShown", "movement")
      }), [UI, cI]), BI ? (0, dI.jsx)(lI, {
        showingMovementControls: !1
      }) : (0, dI.jsxs)(dI.Fragment, {
        children: [hI ? (0, dI.jsxs)("div", {
          ref: CI,
          className: aI()("ControlsTutorialDiv", {
            Covered: cI
          }),
          children: [(0, dI.jsx)(sI, {}), (0, dI.jsx)(FI, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, dI.jsx)(FI, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pI && (0, dI.jsx)(WI, {
          covered: cI
        }), (0, dI.jsx)(lI, {
          showingMovementControls: "done" !== XI
        })]
      })
    }));

    function sI() {
      const II = (0, JI.w)();
      return (0, dI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, dI.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), II && (0, dI.jsx)(cI.d, {
          noaAction: "forward"
        }), !II && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, dI.jsx)(cI.d, {
              noaAction: "forward"
            })
          }), (0, dI.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, dI.jsx)(cI.d, {
              noaAction: "left"
            }), (0, dI.jsx)(cI.d, {
              noaAction: "backward"
            }), (0, dI.jsx)(cI.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function WI(II) {
      let {
        covered: LI
      } = II;
      const {
        t: eI
      } = (0, pI.C)(), AI = (0, fI.j)("useInventory");
      return (0, dI.jsxs)("div", {
        className: aI()("ControlsTutorialDiv", {
          Covered: LI
        }),
        children: [(0, dI.jsx)(FI, {
          header: eI("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, dI.jsx)(FI, {
          header: eI("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== AI && (0, dI.jsx)(FI, {
          header: eI("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, dI.jsx)(FI, {
          header: eI("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function FI(II) {
      let {
        header: LI,
        noaAction: eI
      } = II;
      return (0, dI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, dI.jsx)("div", {
          className: "KeyHeader",
          children: LI
        }), (0, dI.jsx)(cI.d, {
          noaAction: eI
        })]
      })
    }

    function lI(II) {
      let {
        showingMovementControls: LI
      } = II;
      const {
        isTouchScreen: eI
      } = (0, vI.n)(["isTouchScreen"]), XI = (0, JI.w)(), aI = (0, hI.d)("OpenShop"), [KI, SI] = (0, AI.useState)(!1), GI = `SeenShopControls|${(0,HI.i)("connectedGame",(II=>II.gameNameWithVariation))}`, cI = () => (!(0, JI.j)() || null !== (0, BI.e)("OpenShop")) && !TI.g.getItem(GI) && yI.c.get("shopInfo") && !LI, pI = () => (SI(!0), TI.g.setItem(GI, !0), (0, JI.j)() || uI.i.zy("showShopTouchTutorial"), setTimeout((() => {
        SI(!1)
      }), 7e3));
      (0, AI.useEffect)((() => {
        let II;
        const LI = uI.i.subscribe("showShopTutorial", (() => {
          cI() && (II = pI())
        }));
        return () => {
          clearTimeout(II), uI.i.unsubscribe(LI)
        }
      }), [LI]);
      const zI = (0, AI.useRef)();
      return (0, fI.g)("currencyAmounts", (II => {
        if (cI()) {
          let eI = !1;
          const AI = yI.c.get("shopInfo");
          for (const XI in AI) {
            for (const aI in AI[XI].items) {
              var LI;
              const KI = AI[XI].items[aI];
              if (void 0 !== KI.currency && II[KI.currency] && KI.cost <= II[KI.currency].amount && (null === (LI = KI.hidden) || void 0 === LI || !LI)) {
                eI = !0;
                break
              }
            }
            if (eI) break
          }
          eI && (zI.current = pI())
        }
      })), (0, AI.useEffect)((() => () => {
        clearTimeout(zI.current)
      }), [LI]), !KI || XI && !aI ? null : (0, dI.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: eI && !XI ? null : (0, dI.jsx)(FI, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42367: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cI,
      f: () => vI,
      g: () => pI,
      i: () => BI,
      k: () => hI,
      l: () => JI,
      n: () => HI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(42359),
      SI = eI(29),
      fI = eI(4102),
      GI = eI(1541),
      uI = eI(6254),
      yI = eI(42371),
      TI = eI(1336);

    function HI(II, LI) {
      const eI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => (KI.e.set(II, eI.current, LI), () => {
        KI.e.set(II, null)
      })), [II, LI]), eI
    }
    const vI = {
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
      cI = (0, AI.forwardRef)((function(II, LI) {
        let {
          slot: eI,
          canvasZone: XI = !1,
          lit: KI = !1,
          label: fI,
          className: GI,
          children: yI,
          ...HI
        } = II;
        return (0, AI.useEffect)((() => (SI.i.zy(uI.b), uI.j)), []), (0, TI.jsx)("div", {
          ref: LI,
          className: aI()("TouchKeyHit", `TouchSlot${eI}`, GI, {
            CanvasZone: XI
          }),
          ...HI,
          children: (0, TI.jsxs)("div", {
            className: aI()("TouchKey", {
              Lit: KI,
              Labelled: void 0 !== fI
            }),
            children: [yI, void 0 !== fI && (0, TI.jsx)("span", {
              className: "TouchKeyLabel",
              children: fI
            })]
          })
        })
      }));

    function JI(II, LI) {
      (0, AI.useEffect)((() => () => {
        LI.current && (LI.current = !1, (0, fI.k)(II, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function BI(II) {
      const LI = LI => eI => {
        (0, GI.j)(eI.currentTarget, LI), II(LI, eI.nativeEvent)
      };
      return {
        onPointerDown: LI(!0),
        onPointerUp: LI(!1),
        onPointerCancel: LI(!1)
      }
    }

    function hI(II, LI) {
      const eI = (0, AI.useRef)(!1);
      JI(II, eI);
      const XI = (0, AI.useRef)(null),
        aI = (LI, AI) => {
          LI && eI.current && (0, fI.k)(II, !1, AI), eI.current = LI, (0, fI.k)(II, LI, AI)
        },
        KI = () => {
          eI.current && (XI.current && (0, GI.j)(XI.current, !1), aI(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, AI.useEffect)((() => {
        LI || KI()
      }), [LI]);
      const SI = (0, yI.e)(KI, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: XI,
        handlers: {
          ...SI,
          ...BI(aI)
        }
      }
    }

    function pI(II, LI) {
      return II.filter((II => null !== II)).slice(0, LI.length).map(((II, eI) => {
        const XI = LI[eI];
        return (0, TI.jsx)(AI.Fragment, {
          children: II.render(XI)
        }, `${II.id}:${XI}`)
      }))
    }
  },
  42148: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      e: () => SI,
      g: () => GI
    });
    var AI = eI(73);
    const XI = new Set,
      aI = new Set;

    function KI() {
      for (const II of aI) II()
    }

    function SI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, AI.useEffect)((() => II ? function() {
        const II = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return XI.add(II), KI(), () => {
          XI.delete(II) && KI()
        }
      }(LI) : void 0), [II, LI]), (0, AI.useEffect)((() => {
        II && KI()
      }), [II, eI])
    }

    function fI() {
      const II = [];
      for (const {
          element: eI
        }
        of XI) {
        var LI;
        if (null === eI) return {
          anywhere: !0,
          boxes: []
        };
        const AI = null === (LI = eI.current) || void 0 === LI ? void 0 : LI.getBoundingClientRect();
        AI && AI.width > 0 && II.push(AI)
      }
      return {
        anywhere: !1,
        boxes: II
      }
    }

    function GI(II) {
      return aI.add(II), () => {
        aI.delete(II)
      }
    }
  },
  42371: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(73);
    const XI = new Set;

    function aI(II) {
      const LI = new Set(Array.from(II.touches, (II => II.identifier)));
      for (const eI of XI) {
        for (const II of eI.ids) LI.has(II) || eI.ids.delete(II);
        if (0 === eI.ids.size) {
          XI.delete(eI);
          eI.pressesOnPointerDown && "touchstart" === II.type && Array.from(II.changedTouches).some((II => II.target instanceof Node && eI.element.contains(II.target))) || eI.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const SI of ["touchstart", "touchmove"]) window.addEventListener(SI, aI, {
        capture: !0,
        passive: !0
      });

    function KI(II) {
      let {
        pressesOnPointerDown: LI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = (0, AI.useRef)(II);
      eI.current = II;
      const aI = (0, AI.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: LI,
        release: () => {
          eI.current()
        }
      });
      (0, AI.useEffect)((() => {
        const II = aI.current;
        return () => {
          XI.delete(II), II.ids.clear()
        }
      }), []);
      const KI = II => {
        const LI = aI.current;
        for (const eI of Array.from(II.changedTouches)) LI.ids.delete(eI.identifier);
        0 === LI.ids.size && XI.delete(LI)
      };
      return {
        onTouchStart: II => {
          const LI = aI.current;
          LI.element = II.currentTarget;
          for (const eI of Array.from(II.changedTouches)) eI.target instanceof Node && II.currentTarget.contains(eI.target) && LI.ids.add(eI.identifier);
          LI.ids.size > 0 && XI.add(LI)
        },
        onTouchEnd: KI,
        onTouchCancel: KI
      }
    }
  },
  12757: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      f: () => fI,
      h: () => SI
    });
    eI(29);
    var AI = eI(2528),
      XI = eI(1794),
      aI = eI(1784);
    const KI = II => {
        var LI, eI;
        return (0, aI.j)() && null !== (LI = null === (eI = (0, XI.i)()) || void 0 === eI ? void 0 : eI.getGlyphForNoaAction(II)) && void 0 !== LI ? LI : null
      },
      SI = "controllerGlyph:",
      fI = II => II.startsWith(SI);
    aI.c, AI.f, AI.d
  },
  66058: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => Pe
    });
    const AI = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var XI = eI(73),
      aI = eI(4155),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(26),
      GI = eI(1784),
      uI = eI(42),
      yI = eI(1438),
      TI = eI(42142),
      HI = eI(1840),
      vI = eI(29);
    var cI = eI(66060),
      JI = eI(66067);
    const BI = 2 * Math.PI * 17;

    function hI(II, LI, eI) {
      const {
        santaMarketMinX: AI,
        santaMarketMinZ: XI,
        santaMarketSize: aI
      } = II;
      return (0, JI.d)(LI, eI, {
        mapMinX: AI,
        mapMaxX: AI + aI,
        mapMinZ: XI,
        mapMaxZ: XI + aI
      })
    }

    function pI(II) {
      const LI = 100 / 3;
      return [II % 3 * LI, Math.floor(II / 3) * LI]
    }

    function zI(II, LI, eI) {
      return function(II, LI, eI, AI, XI) {
        const aI = eI / 3,
          KI = II => Math.min(2, Math.max(0, Math.floor(II / aI)));
        return 3 * KI(XI - LI) + 2 - KI(AI - II)
      }(II.santaMarketMinX, II.santaMarketMinZ, II.santaMarketSize, LI, eI)
    }
    const dI = "secretSantaDistrictEntered",
      CI = "data-here";
    class wI {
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
      update(II, LI, eI, AI, XI) {
        const aI = performance.now(),
          KI = 100 / II.santaMarketSize,
          SI = 4 + .008 * Math.min(1e3, aI - this.lastAt),
          fI = Math.hypot(LI - this.lastLeft, eI - this.lastTop) > SI * KI;
        this.lastLeft = LI, this.lastTop = eI, this.lastAt = aI;
        const GI = fI ? -1 : this.here,
          uI = function(II, LI, eI, AI, XI) {
            if (II >= 0) {
              const LI = 100 / 3,
                [aI, KI] = pI(II);
              if (eI >= aI - XI && eI <= aI + LI + XI && AI >= KI - XI && AI <= KI + LI + XI) return II
            }
            return LI
          }(GI, AI, LI, eI, 1.5 * KI);
        if (uI !== this.here) {
          var yI, TI, HI;
          this.here = uI;
          const LI = II.santaMarketDistricts[uI];
          GI >= 0 && aI - (null !== (yI = this.bannerAt[uI]) && void 0 !== yI ? yI : -1 / 0) >= 8e3 ? (this.bannerAt[uI] = aI, this.bannerSeq++, this.setBanner({
            key: LI,
            seq: this.bannerSeq,
            at: aI
          })) : (null !== (TI = null === (HI = this.getBanner()) || void 0 === HI ? void 0 : HI.key) && void 0 !== TI ? TI : LI) !== LI && this.setBanner(null)
        }
        var vI, cI;
        this.here !== this.drawnHere && (null === (vI = this.drawnCell) || void 0 === vI || vI.removeAttribute(CI), this.drawnCell = XI.querySelector(`[data-district="${this.here}"]`), null === (cI = this.drawnCell) || void 0 === cI || cI.setAttribute(CI, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(II) {
        null === II && null === this.banner || (this.banner = II, vI.i.zy(dI, II))
      }
    }

    function mI(II, LI) {
      if (!II || "none" === II.santaHintState || null === II.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === II.santaHintState) return {
        kind: "lost"
      };
      var eI;
      if (null !== II.santaHintScarf) return {
        kind: "look",
        scarf: II.santaHintScarf,
        hat: null !== (eI = II.santaHintHat) && void 0 !== eI ? eI : null
      };
      const AI = null === LI || void 0 === LI ? void 0 : LI.santaMarketDistricts[II.santaHintDistrict];
      return AI ? {
        kind: "district",
        district: AI
      } : {
        kind: "hunting"
      }
    }
    const UI = {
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
      sI = ["blend", "clues", "bells", "tree", "coal"],
      WI = "secretSantaGiftedTipNext";
    const FI = "secretSantaTipChanged";
    class lI {
      constructor() {
        this.shown = null, this.count = 0, this.rX = null, this.hideTimer = null
      }
      Ry(II) {
        this.clearTimers(), this.rX = setTimeout((() => {
          var LI;
          this.rX = null;
          const {
            tip: eI,
            next: AI
          } = function(II, LI) {
            if ("caught" === II || "coaled" === II) return {
              tip: II,
              next: LI
            };
            const eI = LI % sI.length;
            return {
              tip: sI[eI],
              next: eI + 1
            }
          }(II, null !== (LI = uI.g.getItem(WI)) && void 0 !== LI ? LI : 0);
          "gifted" === II && uI.g.setItem(WI, AI), this.showNow({
            tip: eI,
            id: ++this.count
          })
        }), 700)
      }
      show(II) {
        this.clearTimers(), this.showNow({
          tip: II,
          id: ++this.count
        })
      }
      showNaughty(II, LI) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: mI(II, LI)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(II) {
        this.set(II), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(II) {
        II !== this.shown && (this.shown = II, vI.i.zy(FI, II))
      }
      clearTimers() {
        this.rX && (clearTimeout(this.rX), this.rX = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class nI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = II, this.minSpanMs = LI, this.element = null, this.animation = null
      }
      bind(II, LI, eI) {
        this.element = II, this.run(LI, eI)
      }
      run(II) {
        var LI;
        let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (LI = this.animation) || void 0 === LI || LI.cancel(), this.animation = null, !this.element || null === II) return;
        const AI = Math.max(1, eI, this.minSpanMs),
          XI = AI - eI,
          aI = II => Math.max(0, Math.min(1, II / AI));
        this.animation = this.element.animate([this.at(aI(Math.max(0, II) + XI)), this.at(aI(XI))], {
          duration: Math.max(1, II),
          fill: "forwards"
        })
      }
    }

    function DI() {
      return new nI((II => ({
        opacity: .5 + .5 * II
      })), 5e3)
    }
    class OI {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(II, LI, eI) {
        var AI, XI;
        this.forgetOldRoundTrips(II);
        const aI = II - this.lastPressAt;
        if (this.lastPressAt = II, aI < this.quietMs() || this.awaitingTimedOut(II) || "idle" !== this.state || eI || II < this.cooldownUntil || null === LI) return 0;
        const KI = Math.max(0, LI.awaySpeed) * ((null !== (AI = this.averageRoundTrip) && void 0 !== AI ? AI : 300) / 1e3);
        return LI.distance + KI > 5 ? 0 : (this.state = "predicted", this.predictedAt = II, 500 + (null !== (XI = this.averageRoundTrip) && void 0 !== XI ? XI : 0))
      }
      Ry(II, LI, eI) {
        const AI = LI > 0 || !eI,
          XI = "predicted" === this.state;
        return eI && (this.cooldownUntil = II + 1e3), AI && XI ? this.learnRoundTrip(II, II - this.predictedAt) : AI && this.awaitingTimedOut(II) && (this.timedOutPressAt = null), LI > 0 ? (this.state = "confirmed", XI ? null : {
          kind: "start",
          ms: LI
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: eI
        })
      }
      expired(II) {
        var LI;
        return !("predicted" !== this.state || II - this.predictedAt < 1200 + (null !== (LI = this.averageRoundTrip) && void 0 !== LI ? LI : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(II, II - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var II;
        const LI = this.recentRoundTrips.reduce(((II, LI) => {
          let {
            ms: eI
          } = LI;
          return Math.max(II, eI)
        }), null !== (II = this.averageRoundTrip) && void 0 !== II ? II : 0);
        return Math.max(300, LI > 0 ? 1.5 * LI + 300 : 1e3)
      }
      awaitingTimedOut(II) {
        return null !== this.timedOutPressAt && II - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(II) {
        for (; this.recentRoundTrips.length > 0 && II - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(II, LI) {
        const eI = Math.min(2e3, Math.max(0, LI));
        this.averageRoundTrip = null === this.averageRoundTrip ? eI : this.averageRoundTrip + .3 * (eI - this.averageRoundTrip), this.recentRoundTrips.push({
          at: II,
          ms: eI
        })
      }
    }
    const MI = "secretSantaHudChanged",
      NI = "SecretSantaHudShown",
      ZI = "SecretSantaMatchOrFinish",
      jI = "SecretSantaNaughtyLock",
      QI = ["Wrapping", "Naughty", "Cancelled"],
      iI = {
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
    class VI {
      constructor(II) {
        this.onWrapStart = II, this.view = iI, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new nI((II => ({
          strokeDashoffset: 1 - II
        }))), this.targetGlow = DI(), this.circleFade = DI(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new OI, this.district = new wI, this.tips = new lI, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = II => {
          this.map = II, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = II => {
          this.arrow = II, this.drawnArrow = ""
        }, this.bindCountdown = II => {
          this.countdown.bind(II, this.hintMsLeft())
        }, this.bindTargetGlow = II => {
          this.targetGlow.bind(II, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = II => {
          this.circleFade.bind(II, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = II => {
          var LI;
          this.stopRing(), this.ring = II, this.ringFill = null !== (LI = null === II || void 0 === II ? void 0 : II.querySelector(".SecretSantaRingFill")) && void 0 !== LI ? LI : null;
          const eI = this.view.naughtyEndsAt - performance.now();
          II && eI > 0 && this.runRing("Naughty", eI)
        }, this.bindFlash = II => {
          var LI;
          null === (LI = this.flashAnimation) || void 0 === LI || LI.cancel(), this.flashAnimation = null, this.flash = II
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(II) {
        this.district.reset(), this.tips.clear(), this.zy({
          ...this.view,
          market: II,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(II) {
        II !== this.view.bells && this.zy({
          ...this.view,
          bells: II
        })
      }
      receiveHint(II) {
        const LI = this.view.hint,
          eI = EI(this.view.nextHintAt, performance.now() + II.santaHintNextInMs, 1e3),
          AI = eI > this.view.nextHintAt,
          XI = !LI || LI.santaHintContract !== II.santaHintContract || LI.santaHintDistrict !== II.santaHintDistrict || LI.santaHintCircleX !== II.santaHintCircleX || LI.santaHintCircleZ !== II.santaHintCircleZ,
          aI = "hunting" === II.santaHintState && (AI || XI) ? this.view.pulse + 1 : this.view.pulse;
        aI !== this.view.pulse && (this.targetFreshAt = performance.now()), this.zy({
          ...this.view,
          hint: II,
          nextHintAt: eI,
          pulse: aI
        }), this.restartCountdown()
      }
      receiveStatus(II) {
        var LI, eI;
        const AI = performance.now(),
          XI = EI(this.view.endsAt, AI + II.santaStatusMsLeft),
          aI = II.santaStatusNaughtyMs > 0 ? EI(this.view.naughtyEndsAt, AI + II.santaStatusNaughtyMs) : 0,
          KI = 0 !== aI && 0 === this.view.naughtyEndsAt,
          SI = null !== (LI = II.santaStatusTreeLitInMs) && void 0 !== LI ? LI : null,
          fI = null === SI ? 0 : EI(this.view.treeLitAt, AI + SI),
          GI = !0 === II.santaStatusRush,
          uI = GI && 0 === this.view.rushBannerAt ? AI : this.view.rushBannerAt;
        this.zy({
          ...this.view,
          status: II,
          endsAt: XI,
          naughtyEndsAt: aI,
          treeLitAt: fI,
          rush: GI,
          rushBannerAt: uI,
          shown: II.santaStatusMsLeft > 0
        }), this.scheduleEnd(XI - AI), KI ? (this.runRing("Naughty", II.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === aI && null !== (eI = this.ring) && void 0 !== eI && eI.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(II, LI) {
        if (!this.view.shown) return;
        const eI = this.wrap.press(II, LI, this.view.naughtyEndsAt > II);
        eI > 0 && this.startWrapRing(Math.max(1, eI - (performance.now() - II)))
      }
      receiveWrap(II, LI) {
        const eI = this.wrap.Ry(performance.now(), II, LI);
        "start" === (null === eI || void 0 === eI ? void 0 : eI.kind) ? this.startWrapRing(eI.ms): "end" === (null === eI || void 0 === eI ? void 0 : eI.kind) && this.endWrapRing(eI.done)
      }
      snowBlink() {
        var II, LI, eI;
        null === (II = this.flashAnimation) || void 0 === II || II.cancel();
        this.flashAnimation = null !== (LI = null === (eI = this.flash) || void 0 === eI ? void 0 : eI.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== LI ? LI : null
      }
      frame(II, LI) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: eI,
          hint: AI
        } = this.view;
        if (!this.view.shown || !eI || !LI || !this.arrow || !this.map) return;
        const [XI, aI] = hI(eI, LI[0], LI[2]), KI = Math.min(100, Math.max(0, XI)), SI = Math.min(100, Math.max(0, aI)), fI = Math.min(95, Math.max(5, KI)), GI = Math.min(95, Math.max(5, SI)), uI = Math.round(180 * function(II) {
          return II - cI.h
        }(II) / Math.PI), yI = `${fI.toFixed(1)}% ${GI.toFixed(1)}% ${uI}`;
        yI !== this.drawnArrow && (this.drawnArrow = yI, this.arrow.style.left = `${fI.toFixed(1)}%`, this.arrow.style.top = `${GI.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${uI}deg)`), this.district.update(eI, KI, SI, zI(eI, LI[0], LI[2]), this.map);
        const TI = "hunting" === (null === AI || void 0 === AI ? void 0 : AI.santaHintState) ? AI : null,
          HI = null !== TI && function(II, LI) {
            let [eI, , AI] = LI;
            const {
              santaHintCircleX: XI,
              santaHintCircleZ: aI,
              santaHintCircleR: KI
            } = II;
            return null !== XI && null !== aI && KI > 0 && Math.hypot(eI - XI, AI - aI) <= KI
          }(TI, LI);
        HI !== this.drawnInCircle && (this.drawnInCircle = HI, this.map.toggleAttribute("data-in-circle", HI))
      }
      dispose() {
        var II;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(ZI), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (II = this.flashAnimation) || void 0 === II || II.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(NI, jI), this.view = iI
      }
      zy(II) {
        this.view = II, document.body.classList.toggle(NI, II.shown), document.body.classList.toggle(jI, II.shown && 0 !== II.naughtyEndsAt), II.shown && (this.clearFinishEnd(), document.body.classList.add(ZI)), vI.i.zy(MI, II, !0)
      }
      scheduleEnd(II) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.zy({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(ZI)
          }), 13e3)
        }), II)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var II;
        return "hunting" === (null === (II = this.view.hint) || void 0 === II ? void 0 : II.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const II = this.hintMsLeft();
        this.countdown.run(II), this.targetGlow.run(II, this.targetFadeMs()), this.circleFade.run(II, this.targetFadeMs())
      }
      runRing(II, LI) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(II);
        const [eI, AI] = "Wrapping" === II ? [BI, 0] : [0, BI], XI = [{
          strokeDashoffset: eI
        }, {
          strokeDashoffset: AI
        }], aI = this.ringFill.animate(XI, {
          duration: LI,
          fill: "forwards"
        });
        this.ringAnimation = aI, "Naughty" === II && (aI.onfinish = () => {
          this.ringAnimation === aI && this.stopRing()
        })
      }
      startWrapRing(II) {
        this.runRing("Wrapping", II), this.onWrapStart()
      }
      endWrapRing(II) {
        const LI = this.ring;
        if (null === LI || void 0 === LI || !LI.classList.contains("Wrapping")) return;
        var eI, AI;
        II ? null === (eI = this.ringAnimation) || void 0 === eI || eI.finish() : null === (AI = this.ringAnimation) || void 0 === AI || AI.pause();
        LI.classList.toggle("Cancelled", !II);
        const XI = LI.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: II ? 1.6 : .8
        }], {
          duration: II ? 350 : 300,
          easing: II ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = XI, XI.onfinish = () => {
          this.ringEndAnimation === XI && this.stopRing()
        }
      }
      stopRing() {
        var II, LI, eI;
        null === (II = this.ringAnimation) || void 0 === II || II.cancel(), null === (LI = this.ringEndAnimation) || void 0 === LI || LI.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (eI = this.ring) || void 0 === eI || eI.classList.remove(...QI)
      }
    }

    function EI(II, LI) {
      return 0 === II || LI - II > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? LI : Math.min(II, LI)
    }
    var xI = eI(1336);
    const YI = "secretSantaControlsShown",
      rI = (0, XI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const {
          isTouchScreen: eI
        } = (0, fI.n)(["isTouchScreen"]), AI = (0, GI.w)(), {
          t: aI
        } = (0, yI.C)(), KI = (0, HI.m)(MI, LI.getView()).shown, vI = (0, TI.j)(), [cI] = (0, XI.useState)((() => {
          var II;
          return null !== (II = uI.g.getItem(YI)) && void 0 !== II ? II : 0
        })), [JI, BI] = (0, XI.useState)(cI >= 2), [hI, pI] = (0, XI.useState)(!1), zI = (0, XI.useRef)(!1), dI = eI && !AI, CI = !JI && hI && KI && !dI;
        return (0, XI.useEffect)((() => {
          if (!KI || hI || JI) return;
          const II = setTimeout((() => {
            pI(!0)
          }), 16500);
          return () => {
            clearTimeout(II)
          }
        }), [KI, hI, JI]), (0, XI.useEffect)((() => {
          !CI || vI || zI.current || (zI.current = !0, uI.g.setItem(YI, cI + 1))
        }), [CI, vI, cI]), (0, XI.useEffect)((() => {
          !JI && hI && KI && dI && (LI.tips.show("give"), uI.g.setItem(YI, cI + 1), BI(!0))
        }), [JI, hI, KI, dI, LI, cI]), (0, TI.n)(CI ? "secretSanta" : null, vI, (() => {
          BI(!0)
        })), CI ? (0, xI.jsxs)("div", {
          className: SI()("ControlsTutorialDiv", {
            Covered: vI
          }),
          children: [(0, xI.jsx)(TI.f, {}), (0, xI.jsx)(TI.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, xI.jsx)(TI.d, {
            header: aI("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), AI && (0, xI.jsx)(TI.d, {
            header: aI("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var RI = eI(97),
      qI = eI(1771),
      tI = eI(42367),
      gI = eI(6254);

    function PI() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const bI = (0, XI.memo)((function(II) {
      let {
        controller: LI,
        aim: eI
      } = II;
      const AI = (0, HI.m)(MI, LI.getView()).shown,
        {
          clientEscMenuOptions: aI
        } = (0, fI.n)(["clientEscMenuOptions"]),
        KI = aI.touchActionButtons ? tI.f.Context : tI.f.Primary,
        [SI, GI] = (0, XI.useState)(PI);
      return (0, HI.i)(gI.b, (() => {
        GI(PI())
      })), AI && null !== SI && void 0 !== SI && SI.isConnected ? (0, RI.createPortal)((0, xI.jsx)(kI, {
        aim: eI,
        slot: KI
      }, KI), SI) : null
    }));

    function kI(II) {
      let {
        aim: LI,
        slot: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, xI.jsx)(tI.b, {
        ref: LI.bindKey,
        slot: eI,
        className: "SecretSantaGiveKey",
        label: AI("secretSantaHud:giveKey"),
        ...(0, tI.i)((II => {
          II && LI.press()
        })),
        children: (0, xI.jsx)(qI.d, {
          name: "gift"
        })
      })
    }
    var oI = eI(896);

    function IL(II, LI, eI) {
      const AI = eI[0] - II[0],
        XI = eI[2] - II[2],
        aI = Math.hypot(LI[0], LI[2]);
      let KI = II[1];
      const SI = aI > 0 ? (AI * LI[0] + XI * LI[2]) / aI : 0;
      SI > 0 && (KI += LI[1] / aI * SI), KI = Math.max(eI[1], Math.min(eI[1] + 1.8, KI));
      const fI = [AI, KI - II[1], XI],
        GI = Math.hypot(fI[0], fI[1], fI[2]),
        uI = Math.hypot(LI[0], LI[1], LI[2]);
      if (0 === GI || 0 === uI) return 0;
      const yI = (fI[0] * LI[0] + fI[1] * LI[1] + fI[2] * LI[2]) / (GI * uI);
      return 180 * Math.acos(Math.max(-1, Math.min(1, yI))) / Math.PI
    }
    const LL = [1, .82, .3],
      eL = oI.i.kH * oI.i.playerEyeToHeightRatio;
    class AL {
      constructor(II, LI) {
        this.api = II, this.give = LI, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = II => {
          this.key = II, this.shownCheckedAt = -1 / 0, II || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(II, LI, eI) {
        this.refreshShown();
        const AI = this.shown && LI && !eI ? this.Xv(II, LI) : null;
        this.setPicked(AI), null !== AI && this.drawRing(AI)
      }
      press() {
        const II = performance.now();
        null === this.picked || II - this.lastSentAt < 300 || (this.lastSentAt = II, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const II = performance.now();
        if (II - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = II;
          const LI = this.key;
          this.setShown(null !== LI && null !== LI.offsetParent && "visible" === getComputedStyle(LI).visibility)
        }
      }
      setShown(II) {
        II !== this.shown && (this.shown = II, document.body.classList.toggle("SecretSantaGiveKeyOn", II))
      }
      Xv(II, LI) {
        const {
          api: eI,
          drawn: AI,
          eye: XI
        } = this;
        return XI[0] = LI[0], XI[1] = LI[1] + eL, XI[2] = LI[2], this.candidates.length = 0, eI.forEachEntity((aI => {
            if (eI.isLocalPlayer(aI) || !eI.isEntityInteractable(aI) || !eI.isEntityDrawn(aI) || !eI.readDrawnPosition(aI, AI)) return;
            const KI = Math.hypot(AI[0] - LI[0], AI[1] - LI[1], AI[2] - LI[2]);
            if (KI > 5 || IL(XI, II.cameraDirection, AI) > 90) return;
            const SI = this.feet[this.candidates.length] ??= [0, 0, 0];
            SI[0] = AI[0], SI[1] = AI[1], SI[2] = AI[2], this.candidates.push({
              id: aI,
              feet: SI,
              distance: KI
            })
          })),
          function(II, LI, eI, AI) {
            var XI, aI;
            let KI = null,
              SI = 1 / 0;
            for (const fI of eI) {
              const eI = IL(II, LI, fI.feet);
              eI > 20 || (eI < SI || eI === SI && null !== KI && fI.distance < KI.distance) && AI(fI) && (KI = fI, SI = eI)
            }
            return null !== (XI = null === (aI = KI) || void 0 === aI ? void 0 : aI.id) && void 0 !== XI ? XI : null
          }(II.cameraPosition, II.cameraDirection, this.candidates, (II => this.canSee(XI, II.feet)))
      }
      canSee(II, LI) {
        const {
          api: eI
        } = this, AI = LI[0] - II[0], XI = LI[1] + 1.2 - II[1], aI = LI[2] - II[2], KI = Math.ceil(Math.hypot(AI, XI, aI) / .25);
        for (let SI = 1; SI < KI; SI++) {
          const LI = SI / KI;
          if (eI.isSolidToPlayerBlockId(eI.getBlockId(Math.floor(II[0] + AI * LI), Math.floor(II[1] + XI * LI), Math.floor(II[2] + aI * LI)))) return !1
        }
        return !0
      }
      setPicked(II) {
        var LI, eI;
        II !== this.picked && (this.picked = II, null === (LI = this.key) || void 0 === LI || null === (eI = LI.firstElementChild) || void 0 === eI || eI.classList.toggle("Lit", null !== II), null === II && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(II) {
        const {
          anchor: LI
        } = this;
        if (!this.api.readDrawnPosition(II, LI)) return;
        LI[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const II = [],
            LI = [];
          for (let eI = 0; eI < 40; eI++) {
            const AI = eI / 40 * Math.PI * 2,
              [XI, aI] = [Math.cos(AI), Math.sin(AI)];
            II.push(.48 * XI, 0, .48 * aI, .66 * XI, 0, .66 * aI);
            const [KI, SI] = [2 * eI, 2 * eI + 1], [fI, GI] = [(eI + 1) % 40 * 2, (eI + 1) % 40 * 2 + 1];
            LI.push(KI, SI, GI, KI, GI, fI, KI, GI, SI, KI, fI, GI)
          }
          return {
            positions: II,
            indices: LI
          }
        }(), {
          rgb: LL,
          alpha: .9
        }, LI));
        const eI = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = eI, this.ringScale[2] = eI, this.api.setGameMesh(this.ring, {
          anchor: LI,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var XL = eI(42380),
      aL = eI(12858),
      KL = eI(1360),
      SL = eI(1533),
      fL = eI(42394);
    const GL = (0, XI.memo)((function(II) {
      let {
        controller: LI,
        naughtyEndsAt: eI
      } = II;
      return (0, xI.jsxs)("div", {
        ref: LI.bindRing,
        className: "SecretSantaRing",
        children: [(0, xI.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, xI.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, xI.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: BI,
              strokeDashoffset: BI
            }
          })]
        }), eI > 0 && (0, xI.jsx)(uL, {
          endsAt: eI
        })]
      })
    }));

    function uL(II) {
      let {
        endsAt: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)(), AI = (0, fL.i)(LI);
      return AI <= 0 ? null : (0, xI.jsxs)(SL.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, xI.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, xI.jsx)(qI.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", eI("secretSantaHud:naughty")]
        }), (0, xI.jsx)("span", {
          children: eI("secretSantaHud:naughtyWait", {
            seconds: AI
          })
        })]
      })
    }
    const yL = "user-magnifying-glass",
      TL = "eyes",
      HL = "tree-christmas",
      vL = {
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

    function cL(II) {
      return II && vL[II] || "snowflake"
    }
    const JL = "SecretSantaDistrictBanner",
      BL = {
        animationDuration: "2200ms"
      },
      hL = (0, XI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const {
          t: eI
        } = (0, yI.C)(), AI = (0, HI.m)(dI, LI.district.getBanner()), [aI, KI] = (0, XI.useState)(null), fI = function(II) {
          const [LI, eI] = (0, XI.useState)(-1);
          return (0, XI.useEffect)((() => {
            if (!II) return;
            const {
              seq: LI,
              element: AI
            } = II, XI = () => {
              const II = null === AI.nextElementSibling;
              return II && eI(LI), II
            };
            if (XI() || !AI.parentElement) return;
            const aI = new MutationObserver((() => {
              XI() && aI.disconnect()
            }));
            return aI.observe(AI.parentElement, {
              childList: !0
            }), () => {
              aI.disconnect()
            }
          }), [II]), LI
        }(aI);
        return AI && AI.seq !== fI ? (0, xI.jsxs)(SL.b, {
          level: 3,
          surface: "hud",
          className: SI()(JL, `District-${AI.key}`),
          style: BL,
          onAnimationEnd: II => {
            II.target === II.currentTarget && KI({
              seq: AI.seq,
              element: II.currentTarget
            })
          },
          children: [(0, xI.jsx)(SL.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, xI.jsx)(qI.d, {
              name: cL(AI.key)
            })
          }), eI(`secretSantaHud:district_${AI.key}`)]
        }, AI.seq) : null
      }));
    var pL = eI(2593),
      zL = eI(1509);
    const dL = "\x01",
      CL = "\x02";

    function wL(II) {
      let {
        scarf: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, xI.jsxs)("span", {
        className: SI()("SecretSantaScarf", `Scarf-${LI}`, eI),
        children: [(0, xI.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), AI(`secretSantaHud:scarfName_${LI}`)]
      })
    }
    const mL = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function UL(II) {
      let {
        hat: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, xI.jsxs)("span", {
        className: SI()("SecretSantaHat", `Hat-${LI}`, eI),
        children: [(0, xI.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: mL[LI],
          alt: "",
          draggable: !1
        }), AI(`secretSantaHud:hatName_${LI}`)]
      })
    }

    function sL(II) {
      let {
        district: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, xI.jsxs)("span", {
        className: SI()("SecretSantaDistrictName", void 0 !== LI && `District-${LI}`, eI),
        children: [(0, xI.jsx)(qI.d, {
          name: cL(LI)
        }), " ", void 0 !== LI ? AI(`secretSantaHud:district_${LI}`) : "?"]
      })
    }

    function WL(II) {
      let {
        scarf: LI,
        hat: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, xI.jsx)(xI.Fragment, {
        children: FL(AI("secretSantaHud:lookName", {
          scarf: dL,
          hat: CL
        }), (0, xI.jsx)(wL, {
          scarf: LI
        }), (0, xI.jsx)(UL, {
          hat: eI
        }))
      })
    }

    function FL(II) {
      for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
      const aI = [];
      return II.split(dL).forEach(((II, LI) => {
        LI > 0 && aI.push(eI[0]), II.split(CL).forEach(((II, LI) => {
          LI > 0 && aI.push(eI[1]), aI.push(II)
        }))
      })), aI.map(((II, LI) => (0, xI.jsx)(XI.Fragment, {
        children: II
      }, LI)))
    }
    const lL = {
        circle: {
          icon: yL,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: yL,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: HL,
          text: "secretSantaHud:targetLit"
        }
      },
      nL = (0, XI.memo)((function(II) {
        var LI, eI, AI;
        let {
          controller: aI,
          market: KI,
          hint: fI,
          nextHintAt: GI,
          pulse: uI,
          rush: TI
        } = II;
        const {
          t: HI
        } = (0, yI.C)(), vI = (0, pL.m)("hiddenPlayerNames"), cI = null !== (LI = null === fI || void 0 === fI ? void 0 : fI.santaHintState) && void 0 !== LI ? LI : "none", JI = null !== (eI = null === fI || void 0 === fI ? void 0 : fI.santaHintTargetName) && void 0 !== eI ? eI : null, BI = null !== JI && (0, xI.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, zL.e)(JI, vI)
        }), hI = "hunting" === cI && null !== fI, pI = hI && !0 === fI.santaHintTreeLit, zI = function(II, LI) {
          const [eI, AI] = (0, XI.useState)(null);
          LI && (null === eI || void 0 === eI ? void 0 : eI.contract) !== II && AI({
            contract: II,
            until: performance.now() + 1e4
          });
          const aI = (null === eI || void 0 === eI ? void 0 : eI.contract) === II ? eI.until : 0,
            KI = (0, fL.i)(aI);
          0 !== aI && 0 === KI && AI({
            contract: II,
            until: 0
          });
          return LI && KI > 0
        }(null !== (AI = null === fI || void 0 === fI ? void 0 : fI.santaHintContract) && void 0 !== AI ? AI : 0, hI && fI.santaHintCircleR > 0 && !pI && !TI), dI = hI && !0 === fI.santaHintCatchUp, CI = mI(fI, KI);
        let wI, UI = `${cI}-${null!==JI&&void 0!==JI?JI:""}`;
        if ("noGiftee" === CI.kind) wI = HI("secretSantaHud:finding");
        else if ("lost" === CI.kind) wI = (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(qI.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", FL(HI("secretSantaHud:lostLine", {
            name: dL
          }), BI)]
        });
        else if ("look" === CI.kind) {
          var sI;
          UI += `-scarf-${CI.scarf}-${null!==(sI=CI.hat)&&void 0!==sI?sI:""}`, wI = FL(HI("secretSantaHud:lookingFor", {
            name: dL,
            clue: CL
          }), BI, (0, xI.jsx)(OL, {
            scarf: CI.scarf,
            hat: CI.hat
          }))
        } else {
          const II = "district" === CI.kind ? CI.district : void 0;
          UI += `-district-${null!==II&&void 0!==II?II:"?"}`, wI = FL(HI("secretSantaHud:findIn", {
            name: dL,
            district: CL
          }), BI, (0, xI.jsx)(sL, {
            district: II,
            className: "SecretSantaClueChip"
          }))
        }
        const [WI, FI] = (0, XI.useState)({
          key: UI,
          pulse: uI
        });
        WI.key !== UI && FI({
          key: UI,
          pulse: uI
        });
        const lI = WI.key === UI && uI !== WI.pulse;
        return (0, xI.jsxs)(SL.b, {
          level: 3,
          surface: "hud",
          className: SI()("SecretSantaTarget", `State-${cI}`),
          children: [wI, "hunting" === cI && (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)(DL, {
              controller: aI,
              nextHintAt: GI,
              note: pI ? "lit" : zI ? dI ? "catchUp" : "circle" : null
            }), lI && (0, xI.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, uI)]
          })]
        }, UI)
      }));

    function DL(II) {
      let {
        controller: LI,
        nextHintAt: eI,
        note: AI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = (0, fL.i)(eI), [SI, fI] = (0, XI.useState)(null), [GI, uI] = (0, XI.useState)(null);
      (0, XI.useLayoutEffect)((() => {
        if (!SI) return;
        const II = () => {
          const II = SI.offsetWidth,
            LI = SI.offsetHeight;
          uI((eI => eI && eI.width === II && eI.height === LI ? eI : {
            width: II,
            height: LI
          }))
        };
        II();
        const LI = new ResizeObserver(II);
        return LI.observe(SI), () => {
          LI.disconnect()
        }
      }), [SI]);
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)("div", {
          ref: fI,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: GI && GI.width > 8 && GI.height > 8 && (0, xI.jsx)("svg", {
            viewBox: `0 0 ${GI.width} ${GI.height}`,
            children: (0, xI.jsx)("path", {
              ref: LI.bindCountdown,
              d: `M${GI.width/2} 2H${GI.width-2}V${GI.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === AI ? (0, xI.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, xI.jsx)(qI.d, {
            name: "arrows-rotate"
          }), " ", aI("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, KI)
          })]
        }) : (0, xI.jsx)(ML, {
          kind: AI
        }, AI)]
      })
    }

    function OL(II) {
      let {
        scarf: LI,
        hat: eI
      } = II;
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(wL, {
          scarf: LI,
          className: "SecretSantaClueChip"
        }), null !== eI && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, xI.jsx)(UL, {
            hat: eI,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function ML(II) {
      let {
        kind: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)(), {
        icon: AI,
        text: XI
      } = lL[LI];
      return (0, xI.jsxs)("div", {
        className: SI()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${LI}`),
        children: [(0, xI.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, xI.jsx)(qI.d, {
            name: AI
          })
        }), " ", eI(XI)]
      })
    }
    const NL = "SecretSantaTip",
      ZL = (0, XI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const {
          t: eI
        } = (0, yI.C)(), AI = (0, HI.m)(FI, LI.tips.getShown());
        return AI ? (0, xI.jsxs)(SL.b, {
          level: 3,
          surface: "panel",
          className: SI()(NL, {
            Naughty: "naughty" === AI.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, xI.jsx)(SL.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, xI.jsx)(qI.d, {
              name: UI[AI.tip]
            })
          }), (0, xI.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === AI.tip ? (0, xI.jsxs)(xI.Fragment, {
              children: [(0, xI.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: eI("secretSantaHud:naughty")
              }), (0, xI.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, xI.jsx)(jL, {
                  clue: AI.clue
                })
              }), (0, xI.jsx)("span", {
                className: "SecretSantaTipRule",
                children: eI("secretSantaHud:naughtyRule")
              })]
            }) : (0, xI.jsxs)(xI.Fragment, {
              children: [(0, xI.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, xI.jsx)(qI.d, {
                  name: "lightbulb"
                }), " ", eI("secretSantaHud:tipTitle")]
              }), (0, xI.jsx)("span", {
                className: "SecretSantaTipLine",
                children: eI(`secretSantaHud:tip_${AI.tip}`)
              })]
            })
          })]
        }, AI.id) : null
      }));

    function jL(II) {
      let {
        clue: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)();
      switch (LI.kind) {
        case "look":
          return (0, xI.jsx)(xI.Fragment, {
            children: FL(eI("secretSantaHud:naughtyLook", {
              clue: dL
            }), null === LI.hat ? (0, xI.jsx)(wL, {
              scarf: LI.scarf
            }) : (0, xI.jsx)(WL, {
              scarf: LI.scarf,
              hat: LI.hat
            }))
          });
        case "district":
          return (0, xI.jsx)(xI.Fragment, {
            children: FL(eI("secretSantaHud:naughtyDistrict", {
              district: dL
            }), (0, xI.jsx)(sL, {
              district: LI.district
            }))
          });
        case "hunting":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return LI
      }
    }
    var QL = eI(2494);
    const iL = "SecretSantaNextStep",
      VL = (0, XI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const {
          status: eI,
          hint: AI,
          market: XI,
          bells: aI
        } = (0, HI.m)(MI, LI.getView()), KI = function(II, LI, eI, AI) {
          if (!0 !== (null === II || void 0 === II ? void 0 : II.santaStatusFirstMatch)) return null;
          if (0 !== AI) return {
            kind: "santaClose"
          };
          if ("lost" === (null === LI || void 0 === LI ? void 0 : LI.santaHintState)) return {
            kind: "lost"
          };
          if (!LI || "hunting" !== LI.santaHintState || null === LI.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== LI.santaHintScarf) return {
            kind: "look",
            scarf: LI.santaHintScarf
          };
          const XI = null === eI || void 0 === eI ? void 0 : eI.santaMarketDistricts[LI.santaHintDistrict];
          return XI ? {
            kind: "district",
            district: XI
          } : {
            kind: "blend"
          }
        }(eI, AI, XI, aI);
        return KI ? (0, xI.jsxs)(SL.b, {
          level: 3,
          surface: "hud",
          className: SI()(iL, {
            Danger: "santaClose" === KI.kind
          }),
          children: [(0, xI.jsx)(qI.d, {
            name: "santaClose" === KI.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, xI.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, xI.jsx)(EL, {
              step: KI
            })
          })]
        }) : null
      }));

    function EL(II) {
      let {
        step: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)(), {
        isTouchScreen: AI
      } = (0, fI.n)(["isTouchScreen"]), XI = (0, GI.w)();
      switch (LI.kind) {
        case "santaClose":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:stepLost")
          });
        case "district":
          return (0, xI.jsx)(xI.Fragment, {
            children: FL(eI("secretSantaHud:stepDistrict", {
              district: dL
            }), (0, xI.jsxs)("span", {
              className: SI()("SecretSantaDistrictName", `District-${LI.district}`),
              children: [(0, xI.jsx)(qI.d, {
                name: cL(LI.district)
              }), " ", eI(`secretSantaHud:district_${LI.district}`)]
            }))
          });
        case "look":
          return AI && !XI ? (0, xI.jsx)(xI.Fragment, {
            children: FL(eI("secretSantaHud:stepLookTouch", {
              clue: dL,
              give: eI("secretSantaHud:giveKey")
            }), (0, xI.jsx)(wL, {
              scarf: LI.scarf
            }))
          }) : (0, xI.jsx)(xI.Fragment, {
            children: FL(eI("secretSantaHud:stepLookKey", {
              clue: dL,
              key: CL
            }), (0, xI.jsx)(wL, {
              scarf: LI.scarf
            }), (0, xI.jsx)(QL.d, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, xI.jsx)(xI.Fragment, {
            children: eI("secretSantaHud:stepBlend")
          });
        default:
          return LI
      }
    }
    const xL = "SecretSantaRushBanner",
      YL = {
        animationDuration: "4500ms"
      },
      rL = (0, XI.memo)((function(II) {
        let {
          shownAt: LI
        } = II;
        const {
          t: eI
        } = (0, yI.C)(), AI = (0, fL.i)(0 === LI ? 0 : LI + 4500);
        return 0 === LI || 0 === AI ? null : (0, xI.jsxs)(SL.b, {
          level: 3,
          className: xL,
          style: YL,
          children: [(0, xI.jsx)(SL.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, xI.jsx)(qI.d, {
              name: "bells"
            })
          }), (0, xI.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, xI.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: eI("secretSantaHud:rushTitle")
            }), (0, xI.jsx)("span", {
              className: "SecretSantaRushLine",
              children: eI("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function RL(II) {
      let {
        litAt: LI,
        hunters: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), XI = (0, fL.i)(LI);
      return (0, xI.jsxs)("span", {
        className: SI()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: XI <= 0
        }),
        children: [(0, xI.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, xI.jsx)(qI.d, {
            name: HL
          })
        }), " ", XI > 0 ? AI("secretSantaHud:treeLightsOn", {
          seconds: XI
        }) : AI(eI > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function qL(II) {
      let {
        on: LI
      } = II;
      return (0, xI.jsx)("span", {
        className: SI()("SecretSantaTreeLightString", {
          On: LI
        }),
        "aria-hidden": "true"
      })
    }
    const tL = (0, XI.memo)((function(II) {
      var LI, eI;
      let {
        controller: XI,
        market: aI,
        hint: KI,
        pulse: fI,
        treeLightsOn: GI,
        santaDistricts: uI
      } = II;
      const {
        t: TI
      } = (0, yI.C)(), HI = null !== (LI = null === KI || void 0 === KI ? void 0 : KI.santaHintState) && void 0 !== LI ? LI : "none", vI = "hunting" === HI && KI ? KI.santaHintDistrict : -1, cI = null !== (eI = null === aI || void 0 === aI ? void 0 : aI.santaMarketDistricts) && void 0 !== eI ? eI : AI, JI = "hunting" === HI && aI && KI ? function(II, LI) {
        const {
          santaHintCircleX: eI,
          santaHintCircleZ: AI,
          santaHintCircleR: XI,
          santaHintContract: aI
        } = LI;
        if (null === eI || null === AI || XI <= 0) return null;
        const [KI, SI] = hI(II, eI, AI), fI = 200 * XI / II.santaMarketSize, GI = PL(KI), uI = Math.sqrt(Math.max(0, (fI / 2) ** 2 - (GI - KI) ** 2)), yI = PL(SI - uI >= 9 ? SI - uI : SI + uI);
        return {
          left: KI,
          top: SI,
          size: fI,
          contract: aI,
          badgeLeft: GI,
          badgeTop: yI
        }
      }(aI, KI) : null;
      return (0, xI.jsxs)(SL.b, {
        level: 3,
        ref: XI.bindMap,
        className: SI()("SecretSantaMinimap", `State-${HI}`, {
          WithCircle: null !== JI
        }),
        children: [(0, xI.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, xI.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: cI.map(((II, LI) => (0, xI.jsxs)("div", {
            className: SI()("SecretSantaDistrict", `District-${II}`, {
              Target: LI === vI
            }),
            "data-district": LI,
            children: [(0, xI.jsx)(SL.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, xI.jsx)(qI.d, {
                name: cL(II)
              })
            }), (0, xI.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: TI(`secretSantaHud:district_${II}`)
            }), "greatTree" === II && (0, xI.jsx)(qL, {
              on: GI
            })]
          }, II)))
        }), vI >= 0 && (0, xI.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: gL(vI),
          children: [(0, xI.jsx)("div", {
            ref: XI.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, xI.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, fI)]
        }), uI.map((II => (0, xI.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: gL(II),
          "aria-label": TI("secretSantaHud:santaArea"),
          children: (0, xI.jsx)(SL.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, xI.jsx)(qI.d, {
              name: TL
            })
          })
        }, II))), JI && (0, xI.jsxs)("div", {
          ref: XI.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, xI.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${JI.left}%`,
              top: `${JI.top}%`,
              width: `${JI.size}%`,
              height: `${JI.size}%`
            }
          }, JI.contract), (0, xI.jsx)(SL.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${JI.badgeLeft}%`,
              top: `${JI.badgeTop}%`
            },
            children: (0, xI.jsx)(qI.d, {
              name: yL
            })
          }, `badge-${JI.contract}`)]
        }), (0, xI.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, xI.jsx)("div", {
            ref: XI.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, xI.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, xI.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, xI.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, xI.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === HI && (0, xI.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, xI.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, xI.jsx)(qI.d, {
              name: "snowflake"
            })
          }), (0, xI.jsx)("span", {
            className: "SmallTextBold",
            children: TI("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function gL(II) {
      const [LI, eI] = pI(II);
      return {
        left: `${LI}%`,
        top: `${eI}%`
      }
    }

    function PL(II) {
      return Math.min(91, Math.max(9, II))
    }

    function bL(II) {
      let {
        bells: LI
      } = II;
      return (0, xI.jsx)("div", {
        className: SI()("SecretSantaFrost", `Bells-${LI}`),
        "aria-hidden": "true",
        children: (0, xI.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function kL(II) {
      let {
        bells: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)();
      return (0, xI.jsxs)("span", {
        className: SI()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${LI}`),
        children: [(0, xI.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, xI.jsx)(qI.d, {
            name: "bell"
          })
        }), " ", eI(2 === LI ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const oL = [],
      Ie = [JL, xL, NL, iL];

    function Le(II) {
      var LI, eI;
      let {
        controller: AI
      } = II;
      const XI = (0, HI.m)(MI, AI.getView());
      return (0, xI.jsxs)(xI.Fragment, {
        children: [XI.shown && (0, xI.jsx)(bL, {
          bells: XI.bells
        }), (0, xI.jsx)("div", {
          ref: AI.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, xI.jsx)(GL, {
          controller: AI,
          naughtyEndsAt: XI.naughtyEndsAt
        }), XI.shown && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(Se, {
            controller: AI,
            status: XI.status,
            endsAt: XI.endsAt,
            bells: XI.bells,
            treeLitAt: XI.treeLitAt,
            rush: XI.rush,
            rushBannerAt: XI.rushBannerAt
          }), (0, xI.jsx)(ee, {
            controller: AI,
            market: XI.market,
            hint: XI.hint,
            pulse: XI.pulse,
            treeLightsOn: 0 !== XI.treeLitAt,
            rush: XI.rush,
            santaDistricts: null !== (LI = null === (eI = XI.status) || void 0 === eI ? void 0 : eI.santaStatusSantaDistricts) && void 0 !== LI ? LI : oL
          }), (0, xI.jsx)(XL.h, {
            children: (0, xI.jsx)(nL, {
              controller: AI,
              market: XI.market,
              hint: XI.hint,
              nextHintAt: XI.nextHintAt,
              pulse: XI.pulse,
              rush: XI.rush
            })
          })]
        })]
      })
    }

    function ee(II) {
      let {
        controller: LI,
        market: eI,
        hint: AI,
        pulse: aI,
        treeLightsOn: KI,
        rush: fI,
        santaDistricts: GI
      } = II;
      const {
        t: uI
      } = (0, yI.C)(), [TI, HI] = (0, XI.useState)(null);
      (0, gI.n)(TI, Ae);
      const vI = fI ? GI : oL;
      return (0, xI.jsx)("div", {
        ref: HI,
        className: SI()("SecretSantaMapPanel", {
          WithLegendRoom: fI
        }),
        children: (0, xI.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, xI.jsx)(tL, {
            controller: LI,
            market: eI,
            hint: AI,
            pulse: aI,
            treeLightsOn: KI,
            santaDistricts: vI
          }), fI && (0, xI.jsxs)(SL.b, {
            level: 3,
            surface: "hud",
            className: SI()("SecretSantaMapLegend", {
              Empty: 0 === vI.length
            }),
            children: [(0, xI.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, xI.jsx)(qI.d, {
                name: TL
              })
            }), (0, xI.jsx)("span", {
              children: uI("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ae(II) {
      const LI = () => {
        const LI = II.getBoundingClientRect();
        let eI = 0;
        for (const II of Ke()) II.left < LI.right && II.right > LI.left && (eI = Math.max(eI, II.bottom));
        const AI = (0, gI.i)(LI.left, LI.right, eI);
        Xe(II, "--ss-map-top", eI + 6), Xe(II, "--ss-map-bottom", null === AI ? null : (0, gI.f)(II) - AI + 6)
      };
      LI();
      const eI = ae(LI);
      return {
        layout: LI,
        clear: () => {
          eI(), II.style.removeProperty("--ss-map-top"), II.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Xe(II, LI, eI) {
      const AI = null === eI ? "" : `${Math.ceil(eI)}px`;
      II.style.getPropertyValue(LI) !== AI && II.style.setProperty(LI, AI)
    }

    function ae(II) {
      const LI = document.querySelector(`.${aL.s}`),
        eI = new ResizeObserver(II);
      for (const aI of [document.querySelector(aL.r), LI]) aI && eI.observe(aI);
      const AI = new MutationObserver(II),
        XI = null === LI || void 0 === LI ? void 0 : LI.querySelector(".TopRightElementsRight");
      return XI && AI.observe(XI, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        eI.disconnect(), AI.disconnect()
      }
    }

    function Ke() {
      const II = `.${aL.s}`,
        LI = document.querySelectorAll(`${aL.r}, ${II} .TopRightIcon, ${II} .CondensedSocialBarInner`);
      return Array.from(LI, (II => II.getBoundingClientRect())).filter((II => II.width > 0 && II.height > 0))
    }
    const Se = (0, XI.memo)((function(II) {
      let {
        controller: LI,
        status: eI,
        endsAt: AI,
        bells: aI,
        treeLitAt: KI,
        rush: SI,
        rushBannerAt: fI
      } = II;
      const {
        t: GI
      } = (0, yI.C)(), [uI, TI] = (0, XI.useState)(null);
      return function(II) {
        (0, XI.useLayoutEffect)((() => {
          if (!II) return;
          const LI = document.documentElement;
          let eI = 0,
            AI = window.innerWidth;
          const XI = () => {
              II.style.removeProperty("top");
              const AI = Ke(),
                XI = Array.from(II.children).filter((II => II instanceof HTMLElement && !Ie.some((LI => II.classList.contains(LI))))),
                aI = II.getBoundingClientRect(),
                KI = II => {
                  const LI = aI.left + II.offsetLeft,
                    eI = aI.top + II.offsetTop;
                  return {
                    left: LI,
                    right: LI + II.offsetWidth,
                    top: eI,
                    bottom: eI + II.offsetHeight
                  }
                },
                SI = XI.map(KI);
              let fI = 0;
              for (let II = 0; II < AI.length; II++) {
                let II = fI;
                for (const LI of SI)
                  for (const eI of AI) {
                    LI.left < eI.right + aL.j && LI.right > eI.left - aL.j && LI.top + fI < eI.bottom + 4 && LI.bottom + fI > eI.top && (II = Math.max(II, Math.ceil(eI.bottom + 4 - LI.top)))
                  }
                if (II === fI) break;
                fI = II
              }
              fI > 0 && (II.style.top = `${II.getBoundingClientRect().top+fI}px`);
              const GI = II.querySelector(`:scope > .${iL}`),
                uI = Math.max(0, ...[...SI, ...GI ? [KI(GI)] : []].map((II => II.bottom - aI.top)));
              (0, KL.q)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (eI = Math.max(eI, Math.ceil(II.getBoundingClientRect().top + uI)), LI.style.setProperty("--ss-top-bar-bottom", `${eI}px`))
            },
            aI = () => {
              window.innerWidth !== AI && (AI = window.innerWidth, eI = 0), XI()
            };
          XI();
          const KI = new ResizeObserver(XI);
          KI.observe(II);
          const SI = ae(XI),
            fI = new MutationObserver((II => {
              II.some((II => {
                const LI = II.target instanceof Element ? II.target : II.target.parentElement;
                return !(null !== LI && void 0 !== LI && LI.closest(".SecretSantaClock"))
              })) && XI()
            }));
          fI.observe(II, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const GI = new MutationObserver((II => {
              II.some((II => II.target instanceof Element && II.target.classList.contains("Chat"))) && XI()
            })),
            uI = document.querySelector(".TopLeftElements");
          return uI && GI.observe(uI, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", aI), () => {
            KI.disconnect(), SI(), fI.disconnect(), GI.disconnect(), window.removeEventListener("resize", aI), LI.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [II])
      }(uI), (0, xI.jsxs)("div", {
        ref: TI,
        className: "SecretSantaTop",
        children: [(0, xI.jsxs)(SL.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, xI.jsx)(fe, {
            endsAt: AI,
            rush: SI
          }), eI && (0, xI.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, xI.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, xI.jsx)(qI.d, {
                name: "star"
              }), " ", eI.santaStatusPoints]
            }, eI.santaStatusPoints), (0, xI.jsx)("span", {
              className: "SecretSantaRank",
              children: GI("secretSantaHud:rank", {
                rank: eI.santaStatusRank,
                players: eI.santaStatusPlayers
              })
            })]
          })]
        }), eI && (0, xI.jsx)(Ge, {
          status: eI,
          bells: aI,
          treeLitAt: KI
        }), (0, xI.jsx)(VL, {
          controller: LI
        }), (0, xI.jsx)(hL, {
          controller: LI
        }), (0, xI.jsx)(rL, {
          shownAt: fI
        }), (0, xI.jsx)(ZL, {
          controller: LI
        })]
      })
    }));

    function fe(II) {
      let {
        endsAt: LI,
        rush: eI
      } = II;
      const AI = (0, fL.i)(LI);
      return 0 === LI ? (0, xI.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, xI.jsxs)("span", {
        className: SI()("SecretSantaClock", {
          Rush: eI,
          Urgent: AI <= 30
        }),
        children: [(0, xI.jsx)(qI.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, xI.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, fL.c)(AI)
        }, eI ? AI : void 0)]
      })
    }
    const Ge = (0, XI.memo)((function(II) {
      let {
        status: LI,
        bells: eI,
        treeLitAt: AI
      } = II;
      const {
        t: XI
      } = (0, yI.C)(), aI = Math.min(2, Math.max(0, LI.santaStatusHunters)), KI = LI.santaStatusScarf, SI = (0, xI.jsx)(WL, {
        scarf: KI,
        hat: LI.santaStatusHat
      });
      let fI = (0, xI.jsx)("span", {
        children: FL(XI("secretSantaHud:youWearLook", {
          look: dL
        }), SI)
      });
      if (LI.santaStatusKnown) {
        const II = LI.santaStatusHatKnown ? FL(XI("secretSantaHud:spottedLook", {
          look: dL
        }), SI) : FL(XI("secretSantaHud:spottedScarf", {
          scarf: dL
        }), (0, xI.jsx)(wL, {
          scarf: KI
        }));
        fI = (0, xI.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, xI.jsx)(qI.d, {
            name: "eye"
          }), " ", II]
        })
      }
      let GI = null;
      return 0 !== AI ? GI = (0, xI.jsx)(RL, {
        litAt: AI,
        hunters: aI
      }) : 0 !== eI ? GI = (0, xI.jsx)(kL, {
        bells: eI
      }) : aI > 0 && (GI = (0, xI.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, xI.jsx)(qI.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", XI(1 === aI ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, xI.jsxs)(SL.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [GI, fI]
      }, aI)
    }));
    var ue = eI(3831);
    const ye = [226, 36, 52],
      Te = [246, 250, 255],
      He = [168, 214, 255],
      ve = [24, 24, 28],
      ce = [44, 44, 50],
      Je = [112, 112, 122],
      Be = [255, 112, 36];

    function he(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [II[0], II[1], II[2], eI],
        maxColor: [LI[0], LI[1], LI[2], eI]
      }, {
        timeFraction: 1,
        minColor: [II[0], II[1], II[2], 0],
        maxColor: [LI[0], LI[1], LI[2], 0]
      }]
    }

    function pe(II, LI, eI) {
      let [AI, XI, aI] = II;
      return {
        pos1: [AI - LI, XI, aI - LI],
        pos2: [AI + LI, XI + eI, aI + LI]
      }
    }

    function ze(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eI = .45 * LI;
      return [{
        texture: "square_particle",
        ...pe(II, eI, 1.4 * LI),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * LI,
        maxSize: .34 * LI,
        manualEmitCount: Math.round(26 * LI),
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
        colorGradients: he(ce, Je, .95),
        hideDist: 48,
        blendMode: ue.d.Standard
      }, {
        texture: "square_particle",
        ...pe(II, .6 * eI, 1.2 * LI),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * LI),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [ve[0], ve[1], ve[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [ve[0], ve[1], ve[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: ue.d.Standard
      }, {
        texture: "glint",
        ...pe(II, .7 * eI, 1.2 * LI),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * LI),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: he(Be, ye),
        hideDist: 48,
        blendMode: ue.d.Add
      }]
    }

    function de(II, LI) {
      return {
        texture: "glint",
        ...pe(II, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: LI,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: he(Te, He),
        hideDist: 16,
        blendMode: ue.d.Add
      }
    }
    var Ce = eI(121);
    const we = "harp_pling",
      me = "cloth1",
      Ue = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      se = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      We = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Fe = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      le = "keysJingle",
      ne = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      De = [.6, 1.35],
      Oe = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Me(II, LI) {
      return 1 === LI ? II : {
        ...II,
        manualEmitCount: Math.max(1, Math.round(II.manualEmitCount * LI))
      }
    }
    class Ne {
      constructor(II, LI) {
        this.api = II, this.localPlayerId = LI, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Ce.isMobile)() ? .6 : 1, II.preloadSounds([we, le, me])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(II) {
        const LI = this.hint;
        this.hint = II, "none" !== II.santaHintState && (LI && LI.santaHintContract === II.santaHintContract ? null === LI.santaHintScarf && null !== II.santaHintScarf ? this.play(se) : null === LI.santaHintHat && null !== II.santaHintHat && this.play(We) : this.play(Ue))
      }
      receiveStatus(II) {
        (II.santaStatusKnown && !this.spotted || II.santaStatusHatKnown && !this.hatSpotted) && this.play(Fe), this.spotted = II.santaStatusKnown, this.hatSpotted = II.santaStatusHatKnown;
        const LI = !0 === II.santaStatusRush;
        if (LI !== this.rush) {
          if (this.rush = LI, LI) {
            const [II, LI] = De;
            this.api.playSound(this.localPlayerId, le, II, LI), this.play(Oe)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, me, .5, 1.2)
      }
      setBells(II) {
        this.bells = II;
        const LI = ne[II],
          [eI, AI] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((II, XI) => {
          var aI;
          const [KI, SI] = null !== (aI = LI[XI]) && void 0 !== aI ? aI : [0, 1], fI = Math.min(1, KI * eI), GI = SI * AI;
          var uI;
          (0 === fI && II.target > 0 && II.sound && this.stopLater(II), II.target = fI, fI > 0 && GI !== II.rate) && (II.rate = GI, null === (uI = II.sound) || void 0 === uI || uI.rate(GI))
        }))
      }
      receiveFx(II) {
        let {
          santaFxKind: LI,
          santaFxAt: eI
        } = II;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === LI) eI && this.burst(ze(eI));
          else if ("toTunnel" === LI) this.later(300, (() => {
          const [II, LI, eI] = this.ahead();
          this.burst([de([II, LI - 1, eI], 36)])
        }));
        else {
          const [II, LI, eI] = this.ahead();
          this.burst(ze([II, LI - .6, eI], .8))
        }
      }
      frame(II) {
        const {
          cameraPosition: LI,
          cameraDirection: eI
        } = II;
        this.camera[0] = LI[0], this.camera[1] = LI[1], this.camera[2] = LI[2], this.look[0] = eI[0], this.look[1] = eI[1], this.look[2] = eI[2];
        const AI = performance.now(),
          XI = Math.min(.1, (AI - (this.lastFrameAt || AI)) / 1e3);
        this.lastFrameAt = AI;
        for (const KI of this.layers) {
          if (0 === KI.volume && 0 === KI.target && !KI.sound) continue;
          KI.target > 0 && !KI.sound && (KI.sound = this.api.playSound(this.localPlayerId, le, 0, KI.rate, void 0, !0));
          const II = (KI.target > KI.volume ? 3 : 1.2) * XI;
          var aI;
          if (KI.volume = KI.target > KI.volume ? Math.min(KI.target, KI.volume + II) : Math.max(KI.target, KI.volume - II), KI.volume <= 0 && 0 === KI.target) this.silence(KI);
          else null === (aI = KI.sound) || void 0 === aI || aI.setRelativeVolume(KI.volume)
        }
      }
      dispose() {
        for (const II of this.timers) window.clearTimeout(II);
        this.timers.clear();
        for (const II of this.layers) II.target = 0, this.silence(II)
      }
      silence(II) {
        var LI;
        null === (LI = II.sound) || void 0 === LI || LI.stop(), II.sound = null, II.volume = 0
      }
      stopLater(II) {
        const LI = II.sound,
          eI = window.setTimeout((() => {
            this.timers.delete(eI), II.sound === LI && 0 === II.target && this.silence(II)
          }), II.volume / 1.2 * 1e3 + 150);
        this.timers.add(eI)
      }
      ahead() {
        const [II, LI, eI] = this.camera, [AI, XI, aI] = this.look;
        return [II + 1.8 * AI, LI + 1.8 * XI - .35, eI + 1.8 * aI]
      }
      later(II, LI) {
        const eI = window.setTimeout((() => {
          this.timers.delete(eI), LI()
        }), II);
        this.timers.add(eI)
      }
      play(II) {
        for (const [LI, eI, AI] of II) 0 === LI ? this.api.playSound(this.localPlayerId, we, eI, AI) : this.later(LI, (() => {
          this.api.playSound(this.localPlayerId, we, eI, AI)
        }))
      }
      burst(II) {
        for (const LI of II) this.api.playParticleEffect(Me(LI, this.particleShare))
      }
    }
    class Ze {
      constructor(II) {
        this.api = II, this.wait = null
      }
      Ry(II) {
        const LI = performance.now();
        this.wait = {
          min: II.santaFlyoverMin,
          max: II.santaFlyoverMax,
          start: II.santaFlyoverStart,
          until: LI + II.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: LI
        }
      }
      frame(II) {
        const LI = this.wait;
        if (!LI) return;
        const eI = performance.now(),
          AI = eI - LI.lastFrameAt;
        LI.lastFrameAt = eI, eI > LI.until ? this.wait = null : null !== LI.loadedAt ? (LI.settledFrames = AI <= 60 ? LI.settledFrames + 1 : 0, LI.settledFrames >= 6 && eI - LI.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : II && this.isLoaded(LI, II) && (LI.loadedAt = eI)
      }
      isLoaded(II, LI) {
        let {
          min: eI,
          max: AI,
          start: XI
        } = II;
        if (LI[0] < eI[0] || LI[0] > AI[0] || LI[2] < eI[2] || LI[2] > AI[2]) return !1;
        const aI = oI.i.jy,
          KI = II => II.map((II => Math.floor(II / aI))),
          SI = [KI(LI), KI(XI)],
          [fI, GI] = [KI(eI), KI(AI)];
        for (let uI = fI[0]; uI <= GI[0]; uI++)
          for (let II = fI[1]; II <= GI[1]; II++)
            for (let LI = fI[2]; LI <= GI[2]; LI++) {
              if (SI.some((eI => {
                  let [AI, XI, aI] = eI;
                  return (uI - AI) ** 2 + (II - XI) ** 2 + (LI - aI) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(uI * aI, II * aI, LI * aI)) return !1
            }
        return !0
      }
    }
    var je = eI(1576);
    class Qe {
      constructor(II) {
        this.api = II, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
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
        var II, LI, eI;
        const AI = (0, je.lb)().gameRender(),
          XI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.backing) && void 0 !== II ? II : null === AI || void 0 === AI ? void 0 : AI.canvas,
          aI = null !== (LI = null === XI || void 0 === XI ? void 0 : XI.width) && void 0 !== LI ? LI : 0,
          KI = null !== (eI = null === XI || void 0 === XI ? void 0 : XI.height) && void 0 !== eI ? eI : 0;
        if (aI <= 0 || KI <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const SI = window.innerWidth / window.innerHeight,
          fI = function(II, LI) {
            const eI = Math.max(II, LI);
            return eI < 1400 ? Math.pow(1400 / eI, .45) : 1
          }(aI, KI),
          GI = this.sent;
        if (GI && Math.abs(SI / GI.aspect - 1) < .02 && Math.abs(fI / GI.tagScale - 1) < .02) return;
        this.sent = {
          aspect: SI,
          tagScale: fI
        };
        const uI = {
          santaViewAspect: SI,
          santaTagScale: fI
        };
        this.api.sendMessageToServer("secretSantaView", uI)
      }
    }
    var ie = eI(65925),
      Ve = eI(65933),
      Ee = eI(42213);
    const xe = [{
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
      Ye = (0, XI.memo)((function() {
        const {
          t: II
        } = (0, yI.C)();
        return (0, xI.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [xe.map((LI => {
            let {
              icon: eI,
              title: AI,
              line: XI,
              points: aI
            } = LI;
            return (0, xI.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, xI.jsx)(SL.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, xI.jsx)(qI.d, {
                  name: eI
                })
              }), (0, xI.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, xI.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: II(AI)
                }), (0, xI.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: II(XI, {
                    points: aI
                  })
                })]
              })]
            }, AI)
          })), (0, xI.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, xI.jsx)(qI.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, xI.jsx)("span", {
              children: II("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      re = "secretSantaIntroShown";
    class Re {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = II => {
          this.element = II, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(II) {
        this.armedUntil = performance.now() + II + 3e3
      }
      close() {
        const II = performance.now();
        this.closable(II) && this.fadeOut(II, 1)
      }
      frame(II) {
        const LI = performance.now(),
          eI = this.snowAlpha(LI);
        if ("off" === this.stage) {
          if (!(eI >= 1 && (!II || LI < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", LI)
        }
        const AI = Math.min(1, (LI - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (eI >= 1) return void this.draw(AI);
          if (!(LI < this.armedUntil)) return eI > 0 ? void this.draw(AI * eI) : (this.setStage("off", LI), void this.draw(0));
          this.armedUntil = 0, this.startIntro(LI, AI)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(LI)), this.snowCleared ||= eI <= 0, !(LI >= this.introUntil || this.snowCleared && eI > 0)) return void this.draw(AI);
          this.fadeOut(LI, this.drawn)
        }
        const XI = this.outFrom * (1 - (LI - this.stageAt) / 200);
        XI <= 0 && this.setStage("off", LI), this.draw(Math.max(0, XI))
      }
      closable(II) {
        return "intro" === this.stage && II - this.stageAt >= 1e3
      }
      setStage(II, LI) {
        this.stage = II, this.stageAt = LI, this.drawClosable(!1)
      }
      startIntro(II, LI) {
        const eI = this.introCount();
        uI.g.setItem(re, eI + 1), this.introUntil = II + (eI < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", II), this.stageAt = II - 300 * LI
      }
      fadeOut(II, LI) {
        this.outFrom = Math.max(0, LI), this.setStage("out", II)
      }
      introCount() {
        var II;
        return null !== (II = uI.g.getItem(re)) && void 0 !== II ? II : 0
      }
      snowAlpha(II) {
        var LI, eI, AI, XI;
        (null === (LI = this.fade) || void 0 === LI || !LI.isConnected) && II - this.fadeLookedAt >= 250 && (this.fadeLookedAt = II, this.fade = document.querySelector(`[${Ee.b}]`));
        const aI = null === (eI = this.fade) || void 0 === eI ? void 0 : eI.style;
        if (!aI || "none" === aI.display) return 0;
        const KI = null !== (AI = null === (XI = aI.backgroundColor.match(/\d+/g)) || void 0 === XI ? void 0 : XI.slice(0, 3).map(Number)) && void 0 !== AI ? AI : [];
        return 3 === KI.length && KI.every((II => II >= 200)) && Number(aI.opacity) || 0
      }
      draw(II) {
        const LI = Math.round(100 * II) / 100;
        this.element && LI !== this.drawn && (this.drawn = LI, this.element.style.opacity = String(LI), this.element.style.display = LI > 0 ? "flex" : "none")
      }
      drawClosable(II) {
        this.element && II !== this.drawnClosable && (this.drawnClosable = II, this.element.classList.toggle("Closable", II))
      }
    }
    const qe = (0, XI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const {
          t: eI
        } = (0, yI.C)(), {
          isTouchScreen: AI
        } = (0, fI.n)(["isTouchScreen"]), aI = (0, GI.w)();
        return (0, XI.useEffect)((() => {
          const II = () => {
            LI.close()
          };
          return window.addEventListener("pointerdown", II, !0), () => {
            window.removeEventListener("pointerdown", II, !0)
          }
        }), [LI]), (0, xI.jsx)("div", {
          ref: LI.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, xI.jsxs)(SL.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, xI.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, xI.jsx)(qI.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), eI("secretSantaHud:titleName")]
            }), (0, xI.jsx)(Ye, {}), !aI && (0, xI.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, xI.jsx)(qI.d, {
                name: AI ? "hand-back-point-up" : "computer-mouse"
              }), eI(AI ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      te = "SecretSantaMode";

    function ge(II) {
      document.body.classList.toggle("SecretSantaPodium", II)
    }
    const Pe = function(II, LI, eI, AI) {
      let {
        localPlayerId: KI
      } = AI;
      const SI = new VI((() => {
          var II;
          null === (II = TI) || void 0 === II || II.wrapStarted()
        })),
        fI = new Re,
        GI = [0, 0, 0];
      let uI = null,
        yI = null,
        TI = null,
        HI = null,
        vI = null,
        cI = null,
        JI = null,
        BI = null;
      const hI = II => {
          uI && null !== II && II !== KI && !BI && (BI = {
            target: II,
            at: performance.now(),
            first: null
          })
        },
        pI = (II, LI) => {
          BI = null, SI.pressGift(II.at, LI)
        },
        zI = (II, LI, eI) => {
          const AI = [0, 0, 0];
          eI && II.readDrawnPosition(LI.target, AI) ? LI.first ? pI(LI, function(II, LI, eI, AI) {
            const XI = eI[0] - II[0],
              aI = eI[1] - II[1],
              KI = eI[2] - II[2],
              SI = Math.hypot(XI, aI, KI);
            return 0 === SI || AI <= 0 ? {
              distance: SI,
              awaySpeed: 0
            } : {
              distance: SI,
              awaySpeed: (XI * (eI[0] - LI[0]) + aI * (eI[1] - LI[1]) + KI * (eI[2] - LI[2])) / SI / AI
            }
          }(eI, LI.first.pos, AI, (performance.now() - LI.first.at) / 1e3)) : LI.first = {
            pos: AI,
            at: performance.now()
          } : pI(LI, null)
        };
      return {
        onCreate: II => {
          uI = II, document.body.classList.add(te), TI = new Ne(II, KI), HI = new ie.e(II, Ve.h), vI = new Ze(II), cI = new Qe(II);
          const LI = new AL(II, (LI => {
            const eI = {
              santaGiveTarget: LI
            };
            II.sendMessageToServer("secretSantaGive", eI), hI(LI)
          }));
          JI = LI, yI = (0, aI.I)((0, XI.createElement)(XI.Fragment, null, (0, XI.createElement)(Le, {
            controller: SI
          }), (0, XI.createElement)(bI, {
            controller: SI,
            aim: LI
          }), (0, XI.createElement)(rI, {
            controller: SI
          }), (0, XI.createElement)(qe, {
            controller: fI
          })))
        },
        onClose: () => {
          var II, LI, eI, AI, XI;
          document.body.classList.remove(te), ge(!1), null === (II = yI) || void 0 === II || II(), yI = null, SI.dispose(), null === (LI = TI) || void 0 === LI || LI.dispose(), TI = null, null === (eI = HI) || void 0 === eI || eI.dispose(), HI = null, vI = null, null === (AI = cI) || void 0 === AI || AI.dispose(), cI = null, null === (XI = JI) || void 0 === XI || XI.dispose(), JI = null, uI = null
        },
        onPlayerAltAction: (II, LI, eI, AI, XI, aI) => {
          hI(aI)
        },
        onPlayerAttackEntity: (II, LI) => {
          hI(LI)
        },
        onAfterRender: (II, LI) => {
          var eI, AI, XI, aI, yI;
          const cI = null !== (eI = uI) && void 0 !== eI && eI.readDrawnPosition(KI, GI) ? GI : null;
          BI && uI && zI(uI, BI, cI), null === (AI = JI) || void 0 === AI || AI.frame(LI, cI, SI.getView().naughtyEndsAt > performance.now()), SI.frame(LI.cameraHeading, cI), null === (XI = TI) || void 0 === XI || XI.frame(LI), null === (aI = HI) || void 0 === aI || aI.onAfterRender(LI.cameraPosition), null === (yI = vI) || void 0 === yI || yI.frame(cI), fI.frame(SI.getView().shown)
        },
        onReceivedMessageFromServer: (II, LI) => {
          var eI;
          if ("secretSantaHint" === II) SI.receiveHint(LI), null === (eI = TI) || void 0 === eI || eI.receiveHint(LI);
          else if ("secretSantaStatus" === II) {
            var AI;
            SI.receiveStatus(LI), null === (AI = TI) || void 0 === AI || AI.receiveStatus(LI)
          } else if ("secretSantaWrap" === II) {
            BI && pI(BI, null);
            const {
              santaWrapMs: II,
              santaWrapDone: eI
            } = LI;
            SI.receiveWrap(II, eI)
          } else if ("secretSantaMarket" === II) {
            var XI;
            null === (XI = TI) || void 0 === XI || XI.reset(), SI.receiveMarket(LI)
          } else if ("secretSantaBells" === II) {
            var aI;
            const {
              santaBellsLevel: II
            } = LI;
            SI.receiveBells(II), null === (aI = TI) || void 0 === aI || aI.setBells(II)
          } else if ("secretSantaFx" === II) {
            var KI;
            const II = LI;
            "toTunnel" === II.santaFxKind && SI.snowBlink(), null === (KI = TI) || void 0 === KI || KI.receiveFx(II)
          } else if ("secretSantaTip" === II) SI.tips.Ry(LI.santaTipMoment);
          else if ("secretSantaFlyover" === II) {
            var GI, yI;
            if (null === (GI = vI) || void 0 === GI || GI.Ry(LI), fI.receiveFlyover(LI.santaFlyoverWaitMs), fI.isFirstMatches()) null === (yI = uI) || void 0 === yI || yI.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === II) {
            const {
              santaPodiumShown: II
            } = LI;
            var HI;
            if (ge(II), !II) null === (HI = cI) || void 0 === HI || HI.resend()
          }
        }
      }
    }
  },
  66060: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      h: () => XI
    });
    var AI = eI(441);
    const XI = (0, AI.zb)([0, 0, -1]),
      aI = [{
        name: "S",
        bearing: (0, AI.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, AI.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: XI
      }, {
        name: "W",
        bearing: (0, AI.zb)([1, 0, 0])
      }]
  },
  66067: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => aI
    });
    var AI = eI(66060);

    function XI(II, LI, eI) {
      return [100 * (eI.mapMaxX - II) / (eI.mapMaxX - eI.mapMinX), 100 * (LI - eI.mapMinZ) / (eI.mapMaxZ - eI.mapMinZ)]
    }

    function aI(II, LI, eI, aI) {
      const [KI, SI] = XI(II, LI, aI), fI = AI.h - eI;
      return {
        rotation: fI,
        transform: `rotate(${fI}rad) translate(-${KI}%, -${SI}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);