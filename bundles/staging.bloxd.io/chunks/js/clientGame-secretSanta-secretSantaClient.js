export const id = 30;
export const ids = [30];
export const modules = {
  42259: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => XF,
      g: () => gF,
      k: () => fF,
      m: () => RF,
      p: () => qF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(4973),
      pF = yF(430),
      uF = yF(4224),
      HF = yF(6433),
      NF = yF(22),
      rF = yF(2669),
      AF = yF(36),
      CF = yF(2687),
      JF = yF(15),
      GF = yF(2605),
      eF = yF(1842),
      bF = yF(12916),
      vF = yF(2625),
      QF = yF(1469),
      MF = yF(42261),
      wF = yF(1343);
    const aF = 7e3;

    function RF() {
      const {
        loadingOverlayVisible: FF,
        menuStack: LF
      } = (0, JF.k)(["loadingOverlayVisible", "menuStack"]), yF = (0, HF.e)();
      return FF || LF.length > 0 || yF
    }

    function qF(FF, LF, yF) {
      const VF = (0, EF.useRef)(yF);
      VF.current = yF;
      const UF = (0, EF.useRef)({
        card: FF,
        ms: 0
      });
      (0, EF.useEffect)((() => {
        if (LF || null === FF) return;
        UF.current.card !== FF && (UF.current = {
          card: FF,
          ms: 0
        });
        const yF = UF.current,
          EF = performance.now(),
          ZF = setTimeout((() => {
            VF.current()
          }), aF - yF.ms);
        return () => {
          clearTimeout(ZF), yF.ms += performance.now() - EF
        }
      }), [LF, FF])
    }
    const gF = (0, EF.memo)((function() {
      const {
        isTouchScreen: FF
      } = (0, JF.k)(["isTouchScreen"]), LF = (0, eF.D)();
      (0, ZF.b)();
      const yF = (0, uF.j)("showBasicMovementControls"),
        [VF, HF] = (0, EF.useState)("movement"),
        rF = "movement" === VF,
        CF = LF && !1 !== yF;
      (0, EF.useEffect)((() => {
        "padActions" !== VF || CF || HF("done")
      }), [VF, CF]);
      const GF = RF();
      qF("done" === VF ? null : VF, GF, (() => {
        HF("movement" === VF && (0, eF.m)() ? "padActions" : "done")
      }));
      const bF = AF.g.getItem(pF.Zb) > 2,
        vF = (!FF || LF) && rF && !1 !== yF,
        QF = "padActions" === VF && CF,
        aF = (0, EF.useRef)(null);
      (0, MF.d)(!bF && !GF && vF, aF), (0, MF.d)(!bF && !GF && QF);
      const gF = !bF && vF;
      return (0, EF.useEffect)((() => {
        gF && !GF && NF.j.Hr("controlsTutorialShown", "movement")
      }), [gF, GF]), bF ? (0, wF.jsx)(kF, {
        showingMovementControls: !1
      }) : (0, wF.jsxs)(wF.Fragment, {
        children: [vF ? (0, wF.jsxs)("div", {
          ref: aF,
          className: UF()("ControlsTutorialDiv", {
            Covered: GF
          }),
          children: [(0, wF.jsx)(fF, {}), (0, wF.jsx)(XF, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, wF.jsx)(XF, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, QF && (0, wF.jsx)(tF, {
          covered: GF
        }), (0, wF.jsx)(kF, {
          showingMovementControls: "done" !== VF
        })]
      })
    }));

    function fF() {
      const FF = (0, eF.D)();
      return (0, wF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, wF.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), FF && (0, wF.jsx)(GF.c, {
          noaAction: "forward"
        }), !FF && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, wF.jsx)(GF.c, {
              noaAction: "forward"
            })
          }), (0, wF.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, wF.jsx)(GF.c, {
              noaAction: "left"
            }), (0, wF.jsx)(GF.c, {
              noaAction: "backward"
            }), (0, wF.jsx)(GF.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function tF(FF) {
      let {
        covered: LF
      } = FF;
      const {
        t: yF
      } = (0, QF.H)(), EF = (0, uF.j)("useInventory");
      return (0, wF.jsxs)("div", {
        className: UF()("ControlsTutorialDiv", {
          Covered: LF
        }),
        children: [(0, wF.jsx)(XF, {
          header: yF("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, wF.jsx)(XF, {
          header: yF("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== EF && (0, wF.jsx)(XF, {
          header: yF("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, wF.jsx)(XF, {
          header: yF("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function XF(FF) {
      let {
        header: LF,
        noaAction: yF
      } = FF;
      return (0, wF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, wF.jsx)("div", {
          className: "KeyHeader",
          children: LF
        }), (0, wF.jsx)(GF.c, {
          noaAction: yF
        })]
      })
    }

    function kF(FF) {
      let {
        showingMovementControls: LF
      } = FF;
      const {
        isTouchScreen: yF
      } = (0, JF.k)(["isTouchScreen"]), VF = (0, eF.D)(), UF = (0, vF.e)("OpenShop"), [ZF, pF] = (0, EF.useState)(!1), HF = `SeenShopControls|${(0,CF.f)("connectedGame",(FF=>FF.gameNameWithVariation))}`, GF = () => (!(0, eF.m)() || null !== (0, bF.b)("OpenShop")) && !AF.g.getItem(HF) && rF.c.get("shopInfo") && !LF, QF = () => (pF(!0), AF.g.setItem(HF, !0), (0, eF.m)() || NF.j.Hr("showShopTouchTutorial"), setTimeout((() => {
        pF(!1)
      }), 7e3));
      (0, EF.useEffect)((() => {
        let FF;
        const LF = NF.j.subscribe("showShopTutorial", (() => {
          GF() && (FF = QF())
        }));
        return () => {
          clearTimeout(FF), NF.j.unsubscribe(LF)
        }
      }), [LF]);
      const MF = (0, EF.useRef)();
      return (0, uF.g)("currencyAmounts", (FF => {
        if (GF()) {
          let yF = !1;
          const EF = rF.c.get("shopInfo");
          for (const VF in EF) {
            for (const UF in EF[VF].items) {
              var LF;
              const ZF = EF[VF].items[UF];
              if (void 0 !== ZF.currency && FF[ZF.currency] && ZF.cost <= FF[ZF.currency].amount && (null === (LF = ZF.hidden) || void 0 === LF || !LF)) {
                yF = !0;
                break
              }
            }
            if (yF) break
          }
          yF && (MF.current = QF())
        }
      })), (0, EF.useEffect)((() => () => {
        clearTimeout(MF.current)
      }), [LF]), !ZF || VF && !UF ? null : (0, wF.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: yF && !VF ? null : (0, wF.jsx)(XF, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42433: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      f: () => JF,
      g: () => QF,
      j: () => bF,
      l: () => vF,
      n: () => eF,
      o: () => CF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(42425),
      pF = yF(22),
      uF = yF(4200),
      HF = yF(1555),
      NF = yF(6391),
      rF = yF(42435),
      AF = yF(1343);

    function CF(FF, LF) {
      const yF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => (ZF.g.set(FF, yF.current, LF), () => {
        ZF.g.set(FF, null)
      })), [FF, LF]), yF
    }
    const JF = {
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
      GF = (0, EF.forwardRef)((function(FF, LF) {
        let {
          slot: yF,
          canvasZone: VF = !1,
          lit: ZF = !1,
          label: uF,
          className: HF,
          children: rF,
          ...CF
        } = FF;
        return (0, EF.useEffect)((() => (pF.j.Hr(NF.c), NF.s)), []), (0, AF.jsx)("div", {
          ref: LF,
          className: UF()("TouchKeyHit", `TouchSlot${yF}`, HF, {
            CanvasZone: VF
          }),
          ...CF,
          children: (0, AF.jsxs)("div", {
            className: UF()("TouchKey", {
              Lit: ZF,
              Labelled: void 0 !== uF
            }),
            children: [rF, void 0 !== uF && (0, AF.jsx)("span", {
              className: "TouchKeyLabel",
              children: uF
            })]
          })
        })
      }));

    function eF(FF, LF) {
      (0, EF.useEffect)((() => () => {
        LF.current && (LF.current = !1, (0, uF.v)(FF, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function bF(FF) {
      const LF = LF => yF => {
        (0, HF.h)(yF.currentTarget, LF), FF(LF, yF.nativeEvent)
      };
      return {
        onPointerDown: LF(!0),
        onPointerUp: LF(!1),
        onPointerCancel: LF(!1)
      }
    }

    function vF(FF, LF) {
      const yF = (0, EF.useRef)(!1);
      eF(FF, yF);
      const VF = (0, EF.useRef)(null),
        UF = (LF, EF) => {
          LF && yF.current && (0, uF.v)(FF, !1, EF), yF.current = LF, (0, uF.v)(FF, LF, EF)
        },
        ZF = () => {
          yF.current && (VF.current && (0, HF.h)(VF.current, !1), UF(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, EF.useEffect)((() => {
        LF || ZF()
      }), [LF]);
      const pF = (0, rF.b)(ZF, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: VF,
        handlers: {
          ...pF,
          ...bF(UF)
        }
      }
    }

    function QF(FF, LF) {
      return FF.filter((FF => null !== FF)).slice(0, LF.length).map(((FF, yF) => {
        const VF = LF[yF];
        return (0, AF.jsx)(EF.Fragment, {
          children: FF.render(VF)
        }, `${FF.id}:${VF}`)
      }))
    }
  },
  42261: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => pF,
      g: () => HF
    });
    var EF = yF(70);
    const VF = new Set,
      UF = new Set;

    function ZF() {
      for (const FF of UF) FF()
    }

    function pF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, EF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return VF.add(FF), ZF(), () => {
          VF.delete(FF) && ZF()
        }
      }(LF) : void 0), [FF, LF]), (0, EF.useEffect)((() => {
        FF && ZF()
      }), [FF, yF])
    }

    function uF() {
      const FF = [];
      for (const {
          element: yF
        }
        of VF) {
        var LF;
        if (null === yF) return {
          anywhere: !0,
          boxes: []
        };
        const EF = null === (LF = yF.current) || void 0 === LF ? void 0 : LF.getBoundingClientRect();
        EF && EF.width > 0 && FF.push(EF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function HF(FF) {
      return UF.add(FF), () => {
        UF.delete(FF)
      }
    }
  },
  42435: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(70);
    const VF = new Set;

    function UF(FF) {
      const LF = new Set(Array.from(FF.touches, (FF => FF.identifier)));
      for (const yF of VF) {
        for (const FF of yF.ids) LF.has(FF) || yF.ids.delete(FF);
        if (0 === yF.ids.size) {
          VF.delete(yF);
          yF.pressesOnPointerDown && "touchstart" === FF.type && Array.from(FF.changedTouches).some((FF => FF.target instanceof Node && yF.element.contains(FF.target))) || yF.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const pF of ["touchstart", "touchmove"]) window.addEventListener(pF, UF, {
        capture: !0,
        passive: !0
      });

    function ZF(FF) {
      let {
        pressesOnPointerDown: LF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const yF = (0, EF.useRef)(FF);
      yF.current = FF;
      const UF = (0, EF.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: LF,
        release: () => {
          yF.current()
        }
      });
      (0, EF.useEffect)((() => {
        const FF = UF.current;
        return () => {
          VF.delete(FF), FF.ids.clear()
        }
      }), []);
      const ZF = FF => {
        const LF = UF.current;
        for (const yF of Array.from(FF.changedTouches)) LF.ids.delete(yF.identifier);
        0 === LF.ids.size && VF.delete(LF)
      };
      return {
        onTouchStart: FF => {
          const LF = UF.current;
          LF.element = FF.currentTarget;
          for (const yF of Array.from(FF.changedTouches)) yF.target instanceof Node && FF.currentTarget.contains(yF.target) && LF.ids.add(yF.identifier);
          LF.ids.size > 0 && VF.add(LF)
        },
        onTouchEnd: ZF,
        onTouchCancel: ZF
      }
    }
  },
  12916: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => uF,
      i: () => pF
    });
    yF(22);
    var EF = yF(2633),
      VF = yF(1867),
      UF = yF(1842);
    const ZF = FF => {
        var LF, yF;
        return (0, UF.m)() && null !== (LF = null === (yF = (0, VF.d)()) || void 0 === yF ? void 0 : yF.getGlyphForNoaAction(FF)) && void 0 !== LF ? LF : null
      },
      pF = "controllerGlyph:",
      uF = FF => FF.startsWith(pF);
    UF.e, EF.d, EF.b
  },
  65918: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => xy
    });
    const EF = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var VF = yF(70),
      UF = yF(4263),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(15),
      HF = yF(1842),
      NF = yF(36),
      rF = yF(1469),
      AF = yF(42259),
      CF = yF(1920),
      JF = yF(22);
    var GF = yF(65926),
      eF = yF(65930);
    const bF = 2 * Math.PI * 17;

    function vF(FF, LF, yF) {
      const {
        santaMarketMinX: EF,
        santaMarketMinZ: VF,
        santaMarketSize: UF
      } = FF;
      return (0, eF.e)(LF, yF, {
        mapMinX: EF,
        mapMaxX: EF + UF,
        mapMinZ: VF,
        mapMaxZ: VF + UF
      })
    }

    function QF(FF) {
      const LF = 100 / 3;
      return [FF % 3 * LF, Math.floor(FF / 3) * LF]
    }

    function MF(FF, LF, yF) {
      return function(FF, LF, yF, EF, VF) {
        const UF = yF / 3,
          ZF = FF => Math.min(2, Math.max(0, Math.floor(FF / UF)));
        return 3 * ZF(VF - LF) + 2 - ZF(EF - FF)
      }(FF.santaMarketMinX, FF.santaMarketMinZ, FF.santaMarketSize, LF, yF)
    }
    const wF = "secretSantaDistrictEntered",
      aF = "data-here";
    class RF {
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
      update(FF, LF, yF, EF, VF) {
        const UF = performance.now(),
          ZF = 100 / FF.santaMarketSize,
          pF = 4 + .008 * Math.min(1e3, UF - this.lastAt),
          uF = Math.hypot(LF - this.lastLeft, yF - this.lastTop) > pF * ZF;
        this.lastLeft = LF, this.lastTop = yF, this.lastAt = UF;
        const HF = uF ? -1 : this.here,
          NF = function(FF, LF, yF, EF, VF) {
            if (FF >= 0) {
              const LF = 100 / 3,
                [UF, ZF] = QF(FF);
              if (yF >= UF - VF && yF <= UF + LF + VF && EF >= ZF - VF && EF <= ZF + LF + VF) return FF
            }
            return LF
          }(HF, EF, LF, yF, 1.5 * ZF);
        if (NF !== this.here) {
          var rF, AF, CF;
          this.here = NF;
          const LF = FF.santaMarketDistricts[NF];
          HF >= 0 && UF - (null !== (rF = this.bannerAt[NF]) && void 0 !== rF ? rF : -1 / 0) >= 8e3 ? (this.bannerAt[NF] = UF, this.bannerSeq++, this.setBanner({
            key: LF,
            seq: this.bannerSeq,
            at: UF
          })) : (null !== (AF = null === (CF = this.getBanner()) || void 0 === CF ? void 0 : CF.key) && void 0 !== AF ? AF : LF) !== LF && this.setBanner(null)
        }
        var JF, GF;
        this.here !== this.drawnHere && (null === (JF = this.drawnCell) || void 0 === JF || JF.removeAttribute(aF), this.drawnCell = VF.querySelector(`[data-district="${this.here}"]`), null === (GF = this.drawnCell) || void 0 === GF || GF.setAttribute(aF, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(FF) {
        null === FF && null === this.banner || (this.banner = FF, JF.j.Hr(wF, FF))
      }
    }

    function qF(FF, LF) {
      if (!FF || "none" === FF.santaHintState || null === FF.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === FF.santaHintState) return {
        kind: "lost"
      };
      var yF;
      if (null !== FF.santaHintScarf) return {
        kind: "look",
        scarf: FF.santaHintScarf,
        hat: null !== (yF = FF.santaHintHat) && void 0 !== yF ? yF : null
      };
      const EF = null === LF || void 0 === LF ? void 0 : LF.santaMarketDistricts[FF.santaHintDistrict];
      return EF ? {
        kind: "district",
        district: EF
      } : {
        kind: "hunting"
      }
    }
    const gF = {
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
      fF = ["blend", "clues", "bells", "tree", "coal"],
      tF = "secretSantaGiftedTipNext";
    const XF = "secretSantaTipChanged";
    class kF {
      constructor() {
        this.shown = null, this.count = 0, this.OV = null, this.hideTimer = null
      }
      Ir(FF) {
        this.clearTimers(), this.OV = setTimeout((() => {
          var LF;
          this.OV = null;
          const {
            tip: yF,
            next: EF
          } = function(FF, LF) {
            if ("caught" === FF || "coaled" === FF) return {
              tip: FF,
              next: LF
            };
            const yF = LF % fF.length;
            return {
              tip: fF[yF],
              next: yF + 1
            }
          }(FF, null !== (LF = NF.g.getItem(tF)) && void 0 !== LF ? LF : 0);
          "gifted" === FF && NF.g.setItem(tF, EF), this.showNow({
            tip: yF,
            id: ++this.count
          })
        }), 700)
      }
      show(FF) {
        this.clearTimers(), this.showNow({
          tip: FF,
          id: ++this.count
        })
      }
      showNaughty(FF, LF) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: qF(FF, LF)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(FF) {
        this.set(FF), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(FF) {
        FF !== this.shown && (this.shown = FF, JF.j.Hr(XF, FF))
      }
      clearTimers() {
        this.OV && (clearTimeout(this.OV), this.OV = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class PF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = FF, this.minSpanMs = LF, this.element = null, this.animation = null
      }
      bind(FF, LF, yF) {
        this.element = FF, this.run(LF, yF)
      }
      run(FF) {
        var LF;
        let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (LF = this.animation) || void 0 === LF || LF.cancel(), this.animation = null, !this.element || null === FF) return;
        const EF = Math.max(1, yF, this.minSpanMs),
          VF = EF - yF,
          UF = FF => Math.max(0, Math.min(1, FF / EF));
        this.animation = this.element.animate([this.at(UF(Math.max(0, FF) + VF)), this.at(UF(VF))], {
          duration: Math.max(1, FF),
          fill: "forwards"
        })
      }
    }

    function nF() {
      return new PF((FF => ({
        opacity: .5 + .5 * FF
      })), 5e3)
    }
    class IF {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(FF, LF, yF) {
        var EF, VF;
        this.forgetOldRoundTrips(FF);
        const UF = FF - this.lastPressAt;
        if (this.lastPressAt = FF, UF < this.quietMs() || this.awaitingTimedOut(FF) || "idle" !== this.state || yF || FF < this.cooldownUntil || null === LF) return 0;
        const ZF = Math.max(0, LF.awaySpeed) * ((null !== (EF = this.averageRoundTrip) && void 0 !== EF ? EF : 300) / 1e3);
        return LF.distance + ZF > 5 ? 0 : (this.state = "predicted", this.predictedAt = FF, 500 + (null !== (VF = this.averageRoundTrip) && void 0 !== VF ? VF : 0))
      }
      Ir(FF, LF, yF) {
        const EF = LF > 0 || !yF,
          VF = "predicted" === this.state;
        return yF && (this.cooldownUntil = FF + 1e3), EF && VF ? this.learnRoundTrip(FF, FF - this.predictedAt) : EF && this.awaitingTimedOut(FF) && (this.timedOutPressAt = null), LF > 0 ? (this.state = "confirmed", VF ? null : {
          kind: "start",
          ms: LF
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: yF
        })
      }
      expired(FF) {
        var LF;
        return !("predicted" !== this.state || FF - this.predictedAt < 1200 + (null !== (LF = this.averageRoundTrip) && void 0 !== LF ? LF : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(FF, FF - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var FF;
        const LF = this.recentRoundTrips.reduce(((FF, LF) => {
          let {
            ms: yF
          } = LF;
          return Math.max(FF, yF)
        }), null !== (FF = this.averageRoundTrip) && void 0 !== FF ? FF : 0);
        return Math.max(300, LF > 0 ? 1.5 * LF + 300 : 1e3)
      }
      awaitingTimedOut(FF) {
        return null !== this.timedOutPressAt && FF - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(FF) {
        for (; this.recentRoundTrips.length > 0 && FF - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(FF, LF) {
        const yF = Math.min(2e3, Math.max(0, LF));
        this.averageRoundTrip = null === this.averageRoundTrip ? yF : this.averageRoundTrip + .3 * (yF - this.averageRoundTrip), this.recentRoundTrips.push({
          at: FF,
          ms: yF
        })
      }
    }
    const DF = "secretSantaHudChanged",
      WF = "SecretSantaHudShown",
      KF = "SecretSantaMatchOrFinish",
      cF = "SecretSantaNaughtyLock",
      mF = ["Wrapping", "Naughty", "Cancelled"],
      hF = {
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
    class zF {
      constructor(FF) {
        this.onWrapStart = FF, this.view = hF, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new PF((FF => ({
          strokeDashoffset: 1 - FF
        }))), this.targetGlow = nF(), this.circleFade = nF(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new IF, this.district = new RF, this.tips = new kF, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = FF => {
          this.map = FF, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = FF => {
          this.arrow = FF, this.drawnArrow = ""
        }, this.bindCountdown = FF => {
          this.countdown.bind(FF, this.hintMsLeft())
        }, this.bindTargetGlow = FF => {
          this.targetGlow.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = FF => {
          this.circleFade.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = FF => {
          var LF;
          this.stopRing(), this.ring = FF, this.ringFill = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SecretSantaRingFill")) && void 0 !== LF ? LF : null;
          const yF = this.view.naughtyEndsAt - performance.now();
          FF && yF > 0 && this.runRing("Naughty", yF)
        }, this.bindFlash = FF => {
          var LF;
          null === (LF = this.flashAnimation) || void 0 === LF || LF.cancel(), this.flashAnimation = null, this.flash = FF
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(FF) {
        this.district.reset(), this.tips.clear(), this.Hr({
          ...this.view,
          market: FF,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(FF) {
        FF !== this.view.bells && this.Hr({
          ...this.view,
          bells: FF
        })
      }
      receiveHint(FF) {
        const LF = this.view.hint,
          yF = BF(this.view.nextHintAt, performance.now() + FF.santaHintNextInMs, 1e3),
          EF = yF > this.view.nextHintAt,
          VF = !LF || LF.santaHintContract !== FF.santaHintContract || LF.santaHintDistrict !== FF.santaHintDistrict || LF.santaHintCircleX !== FF.santaHintCircleX || LF.santaHintCircleZ !== FF.santaHintCircleZ,
          UF = "hunting" === FF.santaHintState && (EF || VF) ? this.view.pulse + 1 : this.view.pulse;
        UF !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Hr({
          ...this.view,
          hint: FF,
          nextHintAt: yF,
          pulse: UF
        }), this.restartCountdown()
      }
      receiveStatus(FF) {
        var LF, yF;
        const EF = performance.now(),
          VF = BF(this.view.endsAt, EF + FF.santaStatusMsLeft),
          UF = FF.santaStatusNaughtyMs > 0 ? BF(this.view.naughtyEndsAt, EF + FF.santaStatusNaughtyMs) : 0,
          ZF = 0 !== UF && 0 === this.view.naughtyEndsAt,
          pF = null !== (LF = FF.santaStatusTreeLitInMs) && void 0 !== LF ? LF : null,
          uF = null === pF ? 0 : BF(this.view.treeLitAt, EF + pF),
          HF = !0 === FF.santaStatusRush,
          NF = HF && 0 === this.view.rushBannerAt ? EF : this.view.rushBannerAt;
        this.Hr({
          ...this.view,
          status: FF,
          endsAt: VF,
          naughtyEndsAt: UF,
          treeLitAt: uF,
          rush: HF,
          rushBannerAt: NF,
          shown: FF.santaStatusMsLeft > 0
        }), this.scheduleEnd(VF - EF), ZF ? (this.runRing("Naughty", FF.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === UF && null !== (yF = this.ring) && void 0 !== yF && yF.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(FF, LF) {
        if (!this.view.shown) return;
        const yF = this.wrap.press(FF, LF, this.view.naughtyEndsAt > FF);
        yF > 0 && this.startWrapRing(Math.max(1, yF - (performance.now() - FF)))
      }
      receiveWrap(FF, LF) {
        const yF = this.wrap.Ir(performance.now(), FF, LF);
        "start" === (null === yF || void 0 === yF ? void 0 : yF.kind) ? this.startWrapRing(yF.ms): "end" === (null === yF || void 0 === yF ? void 0 : yF.kind) && this.endWrapRing(yF.done)
      }
      snowBlink() {
        var FF, LF, yF;
        null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel();
        this.flashAnimation = null !== (LF = null === (yF = this.flash) || void 0 === yF ? void 0 : yF.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== LF ? LF : null
      }
      frame(FF, LF) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: yF,
          hint: EF
        } = this.view;
        if (!this.view.shown || !yF || !LF || !this.arrow || !this.map) return;
        const [VF, UF] = vF(yF, LF[0], LF[2]), ZF = Math.min(100, Math.max(0, VF)), pF = Math.min(100, Math.max(0, UF)), uF = Math.min(95, Math.max(5, ZF)), HF = Math.min(95, Math.max(5, pF)), NF = Math.round(180 * function(FF) {
          return FF - GF.f
        }(FF) / Math.PI), rF = `${uF.toFixed(1)}% ${HF.toFixed(1)}% ${NF}`;
        rF !== this.drawnArrow && (this.drawnArrow = rF, this.arrow.style.left = `${uF.toFixed(1)}%`, this.arrow.style.top = `${HF.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${NF}deg)`), this.district.update(yF, ZF, pF, MF(yF, LF[0], LF[2]), this.map);
        const AF = "hunting" === (null === EF || void 0 === EF ? void 0 : EF.santaHintState) ? EF : null,
          CF = null !== AF && function(FF, LF) {
            let [yF, , EF] = LF;
            const {
              santaHintCircleX: VF,
              santaHintCircleZ: UF,
              santaHintCircleR: ZF
            } = FF;
            return null !== VF && null !== UF && ZF > 0 && Math.hypot(yF - VF, EF - UF) <= ZF
          }(AF, LF);
        CF !== this.drawnInCircle && (this.drawnInCircle = CF, this.map.toggleAttribute("data-in-circle", CF))
      }
      dispose() {
        var FF;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(KF), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(WF, cF), this.view = hF
      }
      Hr(FF) {
        this.view = FF, document.body.classList.toggle(WF, FF.shown), document.body.classList.toggle(cF, FF.shown && 0 !== FF.naughtyEndsAt), FF.shown && (this.clearFinishEnd(), document.body.classList.add(KF)), JF.j.Hr(DF, FF, !0)
      }
      scheduleEnd(FF) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Hr({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(KF)
          }), 13e3)
        }), FF)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var FF;
        return "hunting" === (null === (FF = this.view.hint) || void 0 === FF ? void 0 : FF.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const FF = this.hintMsLeft();
        this.countdown.run(FF), this.targetGlow.run(FF, this.targetFadeMs()), this.circleFade.run(FF, this.targetFadeMs())
      }
      runRing(FF, LF) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(FF);
        const [yF, EF] = "Wrapping" === FF ? [bF, 0] : [0, bF], VF = [{
          strokeDashoffset: yF
        }, {
          strokeDashoffset: EF
        }], UF = this.ringFill.animate(VF, {
          duration: LF,
          fill: "forwards"
        });
        this.ringAnimation = UF, "Naughty" === FF && (UF.onfinish = () => {
          this.ringAnimation === UF && this.stopRing()
        })
      }
      startWrapRing(FF) {
        this.runRing("Wrapping", FF), this.onWrapStart()
      }
      endWrapRing(FF) {
        const LF = this.ring;
        if (null === LF || void 0 === LF || !LF.classList.contains("Wrapping")) return;
        var yF, EF;
        FF ? null === (yF = this.ringAnimation) || void 0 === yF || yF.finish() : null === (EF = this.ringAnimation) || void 0 === EF || EF.pause();
        LF.classList.toggle("Cancelled", !FF);
        const VF = LF.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: FF ? 1.6 : .8
        }], {
          duration: FF ? 350 : 300,
          easing: FF ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = VF, VF.onfinish = () => {
          this.ringEndAnimation === VF && this.stopRing()
        }
      }
      stopRing() {
        var FF, LF, yF;
        null === (FF = this.ringAnimation) || void 0 === FF || FF.cancel(), null === (LF = this.ringEndAnimation) || void 0 === LF || LF.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (yF = this.ring) || void 0 === yF || yF.classList.remove(...mF)
      }
    }

    function BF(FF, LF) {
      return 0 === FF || LF - FF > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? LF : Math.min(FF, LF)
    }
    var oF = yF(1343);
    const sF = "secretSantaControlsShown",
      SF = (0, VF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const {
          isTouchScreen: yF
        } = (0, uF.k)(["isTouchScreen"]), EF = (0, HF.D)(), {
          t: UF
        } = (0, rF.H)(), ZF = (0, CF.g)(DF, LF.getView()).shown, JF = (0, AF.m)(), [GF] = (0, VF.useState)((() => {
          var FF;
          return null !== (FF = NF.g.getItem(sF)) && void 0 !== FF ? FF : 0
        })), [eF, bF] = (0, VF.useState)(GF >= 2), [vF, QF] = (0, VF.useState)(!1), MF = (0, VF.useRef)(!1), wF = yF && !EF, aF = !eF && vF && ZF && !wF;
        return (0, VF.useEffect)((() => {
          if (!ZF || vF || eF) return;
          const FF = setTimeout((() => {
            QF(!0)
          }), 16500);
          return () => {
            clearTimeout(FF)
          }
        }), [ZF, vF, eF]), (0, VF.useEffect)((() => {
          !aF || JF || MF.current || (MF.current = !0, NF.g.setItem(sF, GF + 1))
        }), [aF, JF, GF]), (0, VF.useEffect)((() => {
          !eF && vF && ZF && wF && (LF.tips.show("give"), NF.g.setItem(sF, GF + 1), bF(!0))
        }), [eF, vF, ZF, wF, LF, GF]), (0, AF.p)(aF ? "secretSanta" : null, JF, (() => {
          bF(!0)
        })), aF ? (0, oF.jsxs)("div", {
          className: pF()("ControlsTutorialDiv", {
            Covered: JF
          }),
          children: [(0, oF.jsx)(AF.k, {}), (0, oF.jsx)(AF.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, oF.jsx)(AF.e, {
            header: UF("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), EF && (0, oF.jsx)(AF.e, {
            header: UF("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var lF = yF(87),
      OF = yF(1824),
      jF = yF(42433),
      YF = yF(6391);

    function xF() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const TF = (0, VF.memo)((function(FF) {
      let {
        controller: LF,
        aim: yF
      } = FF;
      const EF = (0, CF.g)(DF, LF.getView()).shown,
        {
          clientEscMenuOptions: UF
        } = (0, uF.k)(["clientEscMenuOptions"]),
        ZF = UF.touchActionButtons ? jF.f.Context : jF.f.Primary,
        [pF, HF] = (0, VF.useState)(xF);
      return (0, CF.f)(YF.c, (() => {
        HF(xF())
      })), EF && null !== pF && void 0 !== pF && pF.isConnected ? (0, lF.createPortal)((0, oF.jsx)(iF, {
        aim: yF,
        slot: ZF
      }, ZF), pF) : null
    }));

    function iF(FF) {
      let {
        aim: LF,
        slot: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, oF.jsx)(jF.b, {
        ref: LF.bindKey,
        slot: yF,
        className: "SecretSantaGiveKey",
        label: EF("secretSantaHud:giveKey"),
        ...(0, jF.j)((FF => {
          FF && LF.press()
        })),
        children: (0, oF.jsx)(OF.b, {
          name: "gift"
        })
      })
    }
    var dF = yF(870);

    function FL(FF, LF, yF) {
      const EF = yF[0] - FF[0],
        VF = yF[2] - FF[2],
        UF = Math.hypot(LF[0], LF[2]);
      let ZF = FF[1];
      const pF = UF > 0 ? (EF * LF[0] + VF * LF[2]) / UF : 0;
      pF > 0 && (ZF += LF[1] / UF * pF), ZF = Math.max(yF[1], Math.min(yF[1] + 1.8, ZF));
      const uF = [EF, ZF - FF[1], VF],
        HF = Math.hypot(uF[0], uF[1], uF[2]),
        NF = Math.hypot(LF[0], LF[1], LF[2]);
      if (0 === HF || 0 === NF) return 0;
      const rF = (uF[0] * LF[0] + uF[1] * LF[1] + uF[2] * LF[2]) / (HF * NF);
      return 180 * Math.acos(Math.max(-1, Math.min(1, rF))) / Math.PI
    }
    const LL = [1, .82, .3],
      yL = dF.g.YC * dF.g.playerEyeToHeightRatio;
    class EL {
      constructor(FF, LF) {
        this.api = FF, this.give = LF, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = FF => {
          this.key = FF, this.shownCheckedAt = -1 / 0, FF || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(FF, LF, yF) {
        this.refreshShown();
        const EF = this.shown && LF && !yF ? this.EJ(FF, LF) : null;
        this.setPicked(EF), null !== EF && this.drawRing(EF)
      }
      press() {
        const FF = performance.now();
        null === this.picked || FF - this.lastSentAt < 300 || (this.lastSentAt = FF, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const FF = performance.now();
        if (FF - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = FF;
          const LF = this.key;
          this.setShown(null !== LF && null !== LF.offsetParent && "visible" === getComputedStyle(LF).visibility)
        }
      }
      setShown(FF) {
        FF !== this.shown && (this.shown = FF, document.body.classList.toggle("SecretSantaGiveKeyOn", FF))
      }
      EJ(FF, LF) {
        const {
          api: yF,
          drawn: EF,
          eye: VF
        } = this;
        return VF[0] = LF[0], VF[1] = LF[1] + yL, VF[2] = LF[2], this.candidates.length = 0, yF.forEachEntity((UF => {
            if (yF.isLocalPlayer(UF) || !yF.isEntityInteractable(UF) || !yF.isEntityDrawn(UF) || !yF.readDrawnPosition(UF, EF)) return;
            const ZF = Math.hypot(EF[0] - LF[0], EF[1] - LF[1], EF[2] - LF[2]);
            if (ZF > 5 || FL(VF, FF.cameraDirection, EF) > 90) return;
            const pF = this.feet[this.candidates.length] ??= [0, 0, 0];
            pF[0] = EF[0], pF[1] = EF[1], pF[2] = EF[2], this.candidates.push({
              id: UF,
              feet: pF,
              distance: ZF
            })
          })),
          function(FF, LF, yF, EF) {
            var VF, UF;
            let ZF = null,
              pF = 1 / 0;
            for (const uF of yF) {
              const yF = FL(FF, LF, uF.feet);
              yF > 20 || (yF < pF || yF === pF && null !== ZF && uF.distance < ZF.distance) && EF(uF) && (ZF = uF, pF = yF)
            }
            return null !== (VF = null === (UF = ZF) || void 0 === UF ? void 0 : UF.id) && void 0 !== VF ? VF : null
          }(FF.cameraPosition, FF.cameraDirection, this.candidates, (FF => this.canSee(VF, FF.feet)))
      }
      canSee(FF, LF) {
        const {
          api: yF
        } = this, EF = LF[0] - FF[0], VF = LF[1] + 1.2 - FF[1], UF = LF[2] - FF[2], ZF = Math.ceil(Math.hypot(EF, VF, UF) / .25);
        for (let pF = 1; pF < ZF; pF++) {
          const LF = pF / ZF;
          if (yF.isSolidToPlayerBlockId(yF.getBlockId(Math.floor(FF[0] + EF * LF), Math.floor(FF[1] + VF * LF), Math.floor(FF[2] + UF * LF)))) return !1
        }
        return !0
      }
      setPicked(FF) {
        var LF, yF;
        FF !== this.picked && (this.picked = FF, null === (LF = this.key) || void 0 === LF || null === (yF = LF.firstElementChild) || void 0 === yF || yF.classList.toggle("Lit", null !== FF), null === FF && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(FF) {
        const {
          anchor: LF
        } = this;
        if (!this.api.readDrawnPosition(FF, LF)) return;
        LF[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const FF = [],
            LF = [];
          for (let yF = 0; yF < 40; yF++) {
            const EF = yF / 40 * Math.PI * 2,
              [VF, UF] = [Math.cos(EF), Math.sin(EF)];
            FF.push(.48 * VF, 0, .48 * UF, .66 * VF, 0, .66 * UF);
            const [ZF, pF] = [2 * yF, 2 * yF + 1], [uF, HF] = [(yF + 1) % 40 * 2, (yF + 1) % 40 * 2 + 1];
            LF.push(ZF, pF, HF, ZF, HF, uF, ZF, HF, pF, ZF, uF, HF)
          }
          return {
            positions: FF,
            indices: LF
          }
        }(), {
          rgb: LL,
          alpha: .9
        }, LF));
        const yF = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = yF, this.ringScale[2] = yF, this.api.setGameMesh(this.ring, {
          anchor: LF,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var VL = yF(42453),
      UL = yF(13025),
      ZL = yF(1368),
      pL = yF(1546),
      uL = yF(42466);
    const HL = (0, VF.memo)((function(FF) {
      let {
        controller: LF,
        naughtyEndsAt: yF
      } = FF;
      return (0, oF.jsxs)("div", {
        ref: LF.bindRing,
        className: "SecretSantaRing",
        children: [(0, oF.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, oF.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, oF.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: bF,
              strokeDashoffset: bF
            }
          })]
        }), yF > 0 && (0, oF.jsx)(NL, {
          endsAt: yF
        })]
      })
    }));

    function NL(FF) {
      let {
        endsAt: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)(), EF = (0, uL.e)(LF);
      return EF <= 0 ? null : (0, oF.jsxs)(pL.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, oF.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, oF.jsx)(OF.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", yF("secretSantaHud:naughty")]
        }), (0, oF.jsx)("span", {
          children: yF("secretSantaHud:naughtyWait", {
            seconds: EF
          })
        })]
      })
    }
    const rL = "user-magnifying-glass",
      AL = "eyes",
      CL = "tree-christmas",
      JL = {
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

    function GL(FF) {
      return FF && JL[FF] || "snowflake"
    }
    const eL = "SecretSantaDistrictBanner",
      bL = {
        animationDuration: "2200ms"
      },
      vL = (0, VF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const {
          t: yF
        } = (0, rF.H)(), EF = (0, CF.g)(wF, LF.district.getBanner()), [UF, ZF] = (0, VF.useState)(null), uF = function(FF) {
          const [LF, yF] = (0, VF.useState)(-1);
          return (0, VF.useEffect)((() => {
            if (!FF) return;
            const {
              seq: LF,
              element: EF
            } = FF, VF = () => {
              const FF = null === EF.nextElementSibling;
              return FF && yF(LF), FF
            };
            if (VF() || !EF.parentElement) return;
            const UF = new MutationObserver((() => {
              VF() && UF.disconnect()
            }));
            return UF.observe(EF.parentElement, {
              childList: !0
            }), () => {
              UF.disconnect()
            }
          }), [FF]), LF
        }(UF);
        return EF && EF.seq !== uF ? (0, oF.jsxs)(pL.d, {
          level: 3,
          surface: "hud",
          className: pF()(eL, `District-${EF.key}`),
          style: bL,
          onAnimationEnd: FF => {
            FF.target === FF.currentTarget && ZF({
              seq: EF.seq,
              element: FF.currentTarget
            })
          },
          children: [(0, oF.jsx)(pL.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, oF.jsx)(OF.b, {
              name: GL(EF.key)
            })
          }), yF(`secretSantaHud:district_${EF.key}`)]
        }, EF.seq) : null
      }));
    var QL = yF(2687),
      ML = yF(1527);
    const wL = "\x01",
      aL = "\x02";

    function RL(FF) {
      let {
        scarf: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, oF.jsxs)("span", {
        className: pF()("SecretSantaScarf", `Scarf-${LF}`, yF),
        children: [(0, oF.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), EF(`secretSantaHud:scarfName_${LF}`)]
      })
    }
    const qL = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function gL(FF) {
      let {
        hat: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, oF.jsxs)("span", {
        className: pF()("SecretSantaHat", `Hat-${LF}`, yF),
        children: [(0, oF.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: qL[LF],
          alt: "",
          draggable: !1
        }), EF(`secretSantaHud:hatName_${LF}`)]
      })
    }

    function fL(FF) {
      let {
        district: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, oF.jsxs)("span", {
        className: pF()("SecretSantaDistrictName", void 0 !== LF && `District-${LF}`, yF),
        children: [(0, oF.jsx)(OF.b, {
          name: GL(LF)
        }), " ", void 0 !== LF ? EF(`secretSantaHud:district_${LF}`) : "?"]
      })
    }

    function tL(FF) {
      let {
        scarf: LF,
        hat: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, oF.jsx)(oF.Fragment, {
        children: XL(EF("secretSantaHud:lookName", {
          scarf: wL,
          hat: aL
        }), (0, oF.jsx)(RL, {
          scarf: LF
        }), (0, oF.jsx)(gL, {
          hat: yF
        }))
      })
    }

    function XL(FF) {
      for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
      const UF = [];
      return FF.split(wL).forEach(((FF, LF) => {
        LF > 0 && UF.push(yF[0]), FF.split(aL).forEach(((FF, LF) => {
          LF > 0 && UF.push(yF[1]), UF.push(FF)
        }))
      })), UF.map(((FF, LF) => (0, oF.jsx)(VF.Fragment, {
        children: FF
      }, LF)))
    }
    const kL = {
        circle: {
          icon: rL,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: rL,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: CL,
          text: "secretSantaHud:targetLit"
        }
      },
      PL = (0, VF.memo)((function(FF) {
        var LF, yF, EF;
        let {
          controller: UF,
          market: ZF,
          hint: uF,
          nextHintAt: HF,
          pulse: NF,
          rush: AF
        } = FF;
        const {
          t: CF
        } = (0, rF.H)(), JF = (0, QL.i)("hiddenPlayerNames"), GF = null !== (LF = null === uF || void 0 === uF ? void 0 : uF.santaHintState) && void 0 !== LF ? LF : "none", eF = null !== (yF = null === uF || void 0 === uF ? void 0 : uF.santaHintTargetName) && void 0 !== yF ? yF : null, bF = null !== eF && (0, oF.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, ML.g)(eF, JF)
        }), vF = "hunting" === GF && null !== uF, QF = vF && !0 === uF.santaHintTreeLit, MF = function(FF, LF) {
          const [yF, EF] = (0, VF.useState)(null);
          LF && (null === yF || void 0 === yF ? void 0 : yF.contract) !== FF && EF({
            contract: FF,
            until: performance.now() + 1e4
          });
          const UF = (null === yF || void 0 === yF ? void 0 : yF.contract) === FF ? yF.until : 0,
            ZF = (0, uL.e)(UF);
          0 !== UF && 0 === ZF && EF({
            contract: FF,
            until: 0
          });
          return LF && ZF > 0
        }(null !== (EF = null === uF || void 0 === uF ? void 0 : uF.santaHintContract) && void 0 !== EF ? EF : 0, vF && uF.santaHintCircleR > 0 && !QF && !AF), wF = vF && !0 === uF.santaHintCatchUp, aF = qF(uF, ZF);
        let RF, gF = `${GF}-${null!==eF&&void 0!==eF?eF:""}`;
        if ("noGiftee" === aF.kind) RF = CF("secretSantaHud:finding");
        else if ("lost" === aF.kind) RF = (0, oF.jsxs)(oF.Fragment, {
          children: [(0, oF.jsx)(OF.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", XL(CF("secretSantaHud:lostLine", {
            name: wL
          }), bF)]
        });
        else if ("look" === aF.kind) {
          var fF;
          gF += `-scarf-${aF.scarf}-${null!==(fF=aF.hat)&&void 0!==fF?fF:""}`, RF = XL(CF("secretSantaHud:lookingFor", {
            name: wL,
            clue: aL
          }), bF, (0, oF.jsx)(IL, {
            scarf: aF.scarf,
            hat: aF.hat
          }))
        } else {
          const FF = "district" === aF.kind ? aF.district : void 0;
          gF += `-district-${null!==FF&&void 0!==FF?FF:"?"}`, RF = XL(CF("secretSantaHud:findIn", {
            name: wL,
            district: aL
          }), bF, (0, oF.jsx)(fL, {
            district: FF,
            className: "SecretSantaClueChip"
          }))
        }
        const [tF, XF] = (0, VF.useState)({
          key: gF,
          pulse: NF
        });
        tF.key !== gF && XF({
          key: gF,
          pulse: NF
        });
        const kF = tF.key === gF && NF !== tF.pulse;
        return (0, oF.jsxs)(pL.d, {
          level: 3,
          surface: "hud",
          className: pF()("SecretSantaTarget", `State-${GF}`),
          children: [RF, "hunting" === GF && (0, oF.jsxs)(oF.Fragment, {
            children: [(0, oF.jsx)(nL, {
              controller: UF,
              nextHintAt: HF,
              note: QF ? "lit" : MF ? wF ? "catchUp" : "circle" : null
            }), kF && (0, oF.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, NF)]
          })]
        }, gF)
      }));

    function nL(FF) {
      let {
        controller: LF,
        nextHintAt: yF,
        note: EF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = (0, uL.e)(yF), [pF, uF] = (0, VF.useState)(null), [HF, NF] = (0, VF.useState)(null);
      (0, VF.useLayoutEffect)((() => {
        if (!pF) return;
        const FF = () => {
          const FF = pF.offsetWidth,
            LF = pF.offsetHeight;
          NF((yF => yF && yF.width === FF && yF.height === LF ? yF : {
            width: FF,
            height: LF
          }))
        };
        FF();
        const LF = new ResizeObserver(FF);
        return LF.observe(pF), () => {
          LF.disconnect()
        }
      }), [pF]);
      return (0, oF.jsxs)(oF.Fragment, {
        children: [(0, oF.jsx)("div", {
          ref: uF,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: HF && HF.width > 8 && HF.height > 8 && (0, oF.jsx)("svg", {
            viewBox: `0 0 ${HF.width} ${HF.height}`,
            children: (0, oF.jsx)("path", {
              ref: LF.bindCountdown,
              d: `M${HF.width/2} 2H${HF.width-2}V${HF.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === EF ? (0, oF.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, oF.jsx)(OF.b, {
            name: "arrows-rotate"
          }), " ", UF("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, ZF)
          })]
        }) : (0, oF.jsx)(DL, {
          kind: EF
        }, EF)]
      })
    }

    function IL(FF) {
      let {
        scarf: LF,
        hat: yF
      } = FF;
      return (0, oF.jsxs)(oF.Fragment, {
        children: [(0, oF.jsx)(RL, {
          scarf: LF,
          className: "SecretSantaClueChip"
        }), null !== yF && (0, oF.jsxs)(oF.Fragment, {
          children: [(0, oF.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, oF.jsx)(gL, {
            hat: yF,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function DL(FF) {
      let {
        kind: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)(), {
        icon: EF,
        text: VF
      } = kL[LF];
      return (0, oF.jsxs)("div", {
        className: pF()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${LF}`),
        children: [(0, oF.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, oF.jsx)(OF.b, {
            name: EF
          })
        }), " ", yF(VF)]
      })
    }
    const WL = "SecretSantaTip",
      KL = (0, VF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const {
          t: yF
        } = (0, rF.H)(), EF = (0, CF.g)(XF, LF.tips.getShown());
        return EF ? (0, oF.jsxs)(pL.d, {
          level: 3,
          surface: "panel",
          className: pF()(WL, {
            Naughty: "naughty" === EF.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, oF.jsx)(pL.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, oF.jsx)(OF.b, {
              name: gF[EF.tip]
            })
          }), (0, oF.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === EF.tip ? (0, oF.jsxs)(oF.Fragment, {
              children: [(0, oF.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: yF("secretSantaHud:naughty")
              }), (0, oF.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, oF.jsx)(cL, {
                  clue: EF.clue
                })
              }), (0, oF.jsx)("span", {
                className: "SecretSantaTipRule",
                children: yF("secretSantaHud:naughtyRule")
              })]
            }) : (0, oF.jsxs)(oF.Fragment, {
              children: [(0, oF.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, oF.jsx)(OF.b, {
                  name: "lightbulb"
                }), " ", yF("secretSantaHud:tipTitle")]
              }), (0, oF.jsx)("span", {
                className: "SecretSantaTipLine",
                children: yF(`secretSantaHud:tip_${EF.tip}`)
              })]
            })
          })]
        }, EF.id) : null
      }));

    function cL(FF) {
      let {
        clue: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)();
      switch (LF.kind) {
        case "look":
          return (0, oF.jsx)(oF.Fragment, {
            children: XL(yF("secretSantaHud:naughtyLook", {
              clue: wL
            }), null === LF.hat ? (0, oF.jsx)(RL, {
              scarf: LF.scarf
            }) : (0, oF.jsx)(tL, {
              scarf: LF.scarf,
              hat: LF.hat
            }))
          });
        case "district":
          return (0, oF.jsx)(oF.Fragment, {
            children: XL(yF("secretSantaHud:naughtyDistrict", {
              district: wL
            }), (0, oF.jsx)(fL, {
              district: LF.district
            }))
          });
        case "hunting":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return LF
      }
    }
    var mL = yF(2605);
    const hL = "SecretSantaNextStep",
      zL = (0, VF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const {
          status: yF,
          hint: EF,
          market: VF,
          bells: UF
        } = (0, CF.g)(DF, LF.getView()), ZF = function(FF, LF, yF, EF) {
          if (!0 !== (null === FF || void 0 === FF ? void 0 : FF.santaStatusFirstMatch)) return null;
          if (0 !== EF) return {
            kind: "santaClose"
          };
          if ("lost" === (null === LF || void 0 === LF ? void 0 : LF.santaHintState)) return {
            kind: "lost"
          };
          if (!LF || "hunting" !== LF.santaHintState || null === LF.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== LF.santaHintScarf) return {
            kind: "look",
            scarf: LF.santaHintScarf
          };
          const VF = null === yF || void 0 === yF ? void 0 : yF.santaMarketDistricts[LF.santaHintDistrict];
          return VF ? {
            kind: "district",
            district: VF
          } : {
            kind: "blend"
          }
        }(yF, EF, VF, UF);
        return ZF ? (0, oF.jsxs)(pL.d, {
          level: 3,
          surface: "hud",
          className: pF()(hL, {
            Danger: "santaClose" === ZF.kind
          }),
          children: [(0, oF.jsx)(OF.b, {
            name: "santaClose" === ZF.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, oF.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, oF.jsx)(BL, {
              step: ZF
            })
          })]
        }) : null
      }));

    function BL(FF) {
      let {
        step: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)(), {
        isTouchScreen: EF
      } = (0, uF.k)(["isTouchScreen"]), VF = (0, HF.D)();
      switch (LF.kind) {
        case "santaClose":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:stepLost")
          });
        case "district":
          return (0, oF.jsx)(oF.Fragment, {
            children: XL(yF("secretSantaHud:stepDistrict", {
              district: wL
            }), (0, oF.jsxs)("span", {
              className: pF()("SecretSantaDistrictName", `District-${LF.district}`),
              children: [(0, oF.jsx)(OF.b, {
                name: GL(LF.district)
              }), " ", yF(`secretSantaHud:district_${LF.district}`)]
            }))
          });
        case "look":
          return EF && !VF ? (0, oF.jsx)(oF.Fragment, {
            children: XL(yF("secretSantaHud:stepLookTouch", {
              clue: wL,
              give: yF("secretSantaHud:giveKey")
            }), (0, oF.jsx)(RL, {
              scarf: LF.scarf
            }))
          }) : (0, oF.jsx)(oF.Fragment, {
            children: XL(yF("secretSantaHud:stepLookKey", {
              clue: wL,
              key: aL
            }), (0, oF.jsx)(RL, {
              scarf: LF.scarf
            }), (0, oF.jsx)(mL.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, oF.jsx)(oF.Fragment, {
            children: yF("secretSantaHud:stepBlend")
          });
        default:
          return LF
      }
    }
    const oL = "SecretSantaRushBanner",
      sL = {
        animationDuration: "4500ms"
      },
      SL = (0, VF.memo)((function(FF) {
        let {
          shownAt: LF
        } = FF;
        const {
          t: yF
        } = (0, rF.H)(), EF = (0, uL.e)(0 === LF ? 0 : LF + 4500);
        return 0 === LF || 0 === EF ? null : (0, oF.jsxs)(pL.d, {
          level: 3,
          className: oL,
          style: sL,
          children: [(0, oF.jsx)(pL.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, oF.jsx)(OF.b, {
              name: "bells"
            })
          }), (0, oF.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, oF.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: yF("secretSantaHud:rushTitle")
            }), (0, oF.jsx)("span", {
              className: "SecretSantaRushLine",
              children: yF("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function lL(FF) {
      let {
        litAt: LF,
        hunters: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), VF = (0, uL.e)(LF);
      return (0, oF.jsxs)("span", {
        className: pF()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: VF <= 0
        }),
        children: [(0, oF.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, oF.jsx)(OF.b, {
            name: CL
          })
        }), " ", VF > 0 ? EF("secretSantaHud:treeLightsOn", {
          seconds: VF
        }) : EF(yF > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function OL(FF) {
      let {
        on: LF
      } = FF;
      return (0, oF.jsx)("span", {
        className: pF()("SecretSantaTreeLightString", {
          On: LF
        }),
        "aria-hidden": "true"
      })
    }
    const jL = (0, VF.memo)((function(FF) {
      var LF, yF;
      let {
        controller: VF,
        market: UF,
        hint: ZF,
        pulse: uF,
        treeLightsOn: HF,
        santaDistricts: NF
      } = FF;
      const {
        t: AF
      } = (0, rF.H)(), CF = null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.santaHintState) && void 0 !== LF ? LF : "none", JF = "hunting" === CF && ZF ? ZF.santaHintDistrict : -1, GF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.santaMarketDistricts) && void 0 !== yF ? yF : EF, eF = "hunting" === CF && UF && ZF ? function(FF, LF) {
        const {
          santaHintCircleX: yF,
          santaHintCircleZ: EF,
          santaHintCircleR: VF,
          santaHintContract: UF
        } = LF;
        if (null === yF || null === EF || VF <= 0) return null;
        const [ZF, pF] = vF(FF, yF, EF), uF = 200 * VF / FF.santaMarketSize, HF = xL(ZF), NF = Math.sqrt(Math.max(0, (uF / 2) ** 2 - (HF - ZF) ** 2)), rF = xL(pF - NF >= 9 ? pF - NF : pF + NF);
        return {
          left: ZF,
          top: pF,
          size: uF,
          contract: UF,
          badgeLeft: HF,
          badgeTop: rF
        }
      }(UF, ZF) : null;
      return (0, oF.jsxs)(pL.d, {
        level: 3,
        ref: VF.bindMap,
        className: pF()("SecretSantaMinimap", `State-${CF}`, {
          WithCircle: null !== eF
        }),
        children: [(0, oF.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, oF.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: GF.map(((FF, LF) => (0, oF.jsxs)("div", {
            className: pF()("SecretSantaDistrict", `District-${FF}`, {
              Target: LF === JF
            }),
            "data-district": LF,
            children: [(0, oF.jsx)(pL.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, oF.jsx)(OF.b, {
                name: GL(FF)
              })
            }), (0, oF.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: AF(`secretSantaHud:district_${FF}`)
            }), "greatTree" === FF && (0, oF.jsx)(OL, {
              on: HF
            })]
          }, FF)))
        }), JF >= 0 && (0, oF.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: YL(JF),
          children: [(0, oF.jsx)("div", {
            ref: VF.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, oF.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, uF)]
        }), NF.map((FF => (0, oF.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: YL(FF),
          "aria-label": AF("secretSantaHud:santaArea"),
          children: (0, oF.jsx)(pL.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, oF.jsx)(OF.b, {
              name: AL
            })
          })
        }, FF))), eF && (0, oF.jsxs)("div", {
          ref: VF.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, oF.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${eF.left}%`,
              top: `${eF.top}%`,
              width: `${eF.size}%`,
              height: `${eF.size}%`
            }
          }, eF.contract), (0, oF.jsx)(pL.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${eF.badgeLeft}%`,
              top: `${eF.badgeTop}%`
            },
            children: (0, oF.jsx)(OF.b, {
              name: rL
            })
          }, `badge-${eF.contract}`)]
        }), (0, oF.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, oF.jsx)("div", {
            ref: VF.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, oF.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, oF.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, oF.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, oF.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === CF && (0, oF.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, oF.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, oF.jsx)(OF.b, {
              name: "snowflake"
            })
          }), (0, oF.jsx)("span", {
            className: "SmallTextBold",
            children: AF("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function YL(FF) {
      const [LF, yF] = QF(FF);
      return {
        left: `${LF}%`,
        top: `${yF}%`
      }
    }

    function xL(FF) {
      return Math.min(91, Math.max(9, FF))
    }

    function TL(FF) {
      let {
        bells: LF
      } = FF;
      return (0, oF.jsx)("div", {
        className: pF()("SecretSantaFrost", `Bells-${LF}`),
        "aria-hidden": "true",
        children: (0, oF.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function iL(FF) {
      let {
        bells: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)();
      return (0, oF.jsxs)("span", {
        className: pF()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${LF}`),
        children: [(0, oF.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, oF.jsx)(OF.b, {
            name: "bell"
          })
        }), " ", yF(2 === LF ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const dL = [],
      Fy = [eL, oL, WL, hL];

    function Ly(FF) {
      var LF, yF;
      let {
        controller: EF
      } = FF;
      const VF = (0, CF.g)(DF, EF.getView());
      return (0, oF.jsxs)(oF.Fragment, {
        children: [VF.shown && (0, oF.jsx)(TL, {
          bells: VF.bells
        }), (0, oF.jsx)("div", {
          ref: EF.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, oF.jsx)(HL, {
          controller: EF,
          naughtyEndsAt: VF.naughtyEndsAt
        }), VF.shown && (0, oF.jsxs)(oF.Fragment, {
          children: [(0, oF.jsx)(py, {
            controller: EF,
            status: VF.status,
            endsAt: VF.endsAt,
            bells: VF.bells,
            treeLitAt: VF.treeLitAt,
            rush: VF.rush,
            rushBannerAt: VF.rushBannerAt
          }), (0, oF.jsx)(yy, {
            controller: EF,
            market: VF.market,
            hint: VF.hint,
            pulse: VF.pulse,
            treeLightsOn: 0 !== VF.treeLitAt,
            rush: VF.rush,
            santaDistricts: null !== (LF = null === (yF = VF.status) || void 0 === yF ? void 0 : yF.santaStatusSantaDistricts) && void 0 !== LF ? LF : dL
          }), (0, oF.jsx)(VL.f, {
            children: (0, oF.jsx)(PL, {
              controller: EF,
              market: VF.market,
              hint: VF.hint,
              nextHintAt: VF.nextHintAt,
              pulse: VF.pulse,
              rush: VF.rush
            })
          })]
        })]
      })
    }

    function yy(FF) {
      let {
        controller: LF,
        market: yF,
        hint: EF,
        pulse: UF,
        treeLightsOn: ZF,
        rush: uF,
        santaDistricts: HF
      } = FF;
      const {
        t: NF
      } = (0, rF.H)(), [AF, CF] = (0, VF.useState)(null);
      (0, YF.w)(AF, Ey);
      const JF = uF ? HF : dL;
      return (0, oF.jsx)("div", {
        ref: CF,
        className: pF()("SecretSantaMapPanel", {
          WithLegendRoom: uF
        }),
        children: (0, oF.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, oF.jsx)(jL, {
            controller: LF,
            market: yF,
            hint: EF,
            pulse: UF,
            treeLightsOn: ZF,
            santaDistricts: JF
          }), uF && (0, oF.jsxs)(pL.d, {
            level: 3,
            surface: "hud",
            className: pF()("SecretSantaMapLegend", {
              Empty: 0 === JF.length
            }),
            children: [(0, oF.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, oF.jsx)(OF.b, {
                name: AL
              })
            }), (0, oF.jsx)("span", {
              children: NF("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ey(FF) {
      const LF = () => {
        const LF = FF.getBoundingClientRect();
        let yF = 0;
        for (const FF of Zy()) FF.left < LF.right && FF.right > LF.left && (yF = Math.max(yF, FF.bottom));
        const EF = (0, YF.q)(LF.left, LF.right, yF);
        Vy(FF, "--ss-map-top", yF + 6), Vy(FF, "--ss-map-bottom", null === EF ? null : (0, YF.k)(FF) - EF + 6)
      };
      LF();
      const yF = Uy(LF);
      return {
        layout: LF,
        clear: () => {
          yF(), FF.style.removeProperty("--ss-map-top"), FF.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Vy(FF, LF, yF) {
      const EF = null === yF ? "" : `${Math.ceil(yF)}px`;
      FF.style.getPropertyValue(LF) !== EF && FF.style.setProperty(LF, EF)
    }

    function Uy(FF) {
      const LF = document.querySelector(`.${UL.A}`),
        yF = new ResizeObserver(FF);
      for (const UF of [document.querySelector(UL.w), LF]) UF && yF.observe(UF);
      const EF = new MutationObserver(FF),
        VF = null === LF || void 0 === LF ? void 0 : LF.querySelector(".TopRightElementsRight");
      return VF && EF.observe(VF, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        yF.disconnect(), EF.disconnect()
      }
    }

    function Zy() {
      const FF = `.${UL.A}`,
        LF = document.querySelectorAll(`${UL.w}, ${FF} .TopRightIcon, ${FF} .CondensedSocialBarInner`);
      return Array.from(LF, (FF => FF.getBoundingClientRect())).filter((FF => FF.width > 0 && FF.height > 0))
    }
    const py = (0, VF.memo)((function(FF) {
      let {
        controller: LF,
        status: yF,
        endsAt: EF,
        bells: UF,
        treeLitAt: ZF,
        rush: pF,
        rushBannerAt: uF
      } = FF;
      const {
        t: HF
      } = (0, rF.H)(), [NF, AF] = (0, VF.useState)(null);
      return function(FF) {
        (0, VF.useLayoutEffect)((() => {
          if (!FF) return;
          const LF = document.documentElement;
          let yF = 0,
            EF = window.innerWidth;
          const VF = () => {
              FF.style.removeProperty("top");
              const EF = Zy(),
                VF = Array.from(FF.children).filter((FF => FF instanceof HTMLElement && !Fy.some((LF => FF.classList.contains(LF))))),
                UF = FF.getBoundingClientRect(),
                ZF = FF => {
                  const LF = UF.left + FF.offsetLeft,
                    yF = UF.top + FF.offsetTop;
                  return {
                    left: LF,
                    right: LF + FF.offsetWidth,
                    top: yF,
                    bottom: yF + FF.offsetHeight
                  }
                },
                pF = VF.map(ZF);
              let uF = 0;
              for (let FF = 0; FF < EF.length; FF++) {
                let FF = uF;
                for (const LF of pF)
                  for (const yF of EF) {
                    LF.left < yF.right + UL.s && LF.right > yF.left - UL.s && LF.top + uF < yF.bottom + 4 && LF.bottom + uF > yF.top && (FF = Math.max(FF, Math.ceil(yF.bottom + 4 - LF.top)))
                  }
                if (FF === uF) break;
                uF = FF
              }
              uF > 0 && (FF.style.top = `${FF.getBoundingClientRect().top+uF}px`);
              const HF = FF.querySelector(`:scope > .${hL}`),
                NF = Math.max(0, ...[...pF, ...HF ? [ZF(HF)] : []].map((FF => FF.bottom - UF.top)));
              (0, ZL.u)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (yF = Math.max(yF, Math.ceil(FF.getBoundingClientRect().top + NF)), LF.style.setProperty("--ss-top-bar-bottom", `${yF}px`))
            },
            UF = () => {
              window.innerWidth !== EF && (EF = window.innerWidth, yF = 0), VF()
            };
          VF();
          const ZF = new ResizeObserver(VF);
          ZF.observe(FF);
          const pF = Uy(VF),
            uF = new MutationObserver((FF => {
              FF.some((FF => {
                const LF = FF.target instanceof Element ? FF.target : FF.target.parentElement;
                return !(null !== LF && void 0 !== LF && LF.closest(".SecretSantaClock"))
              })) && VF()
            }));
          uF.observe(FF, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const HF = new MutationObserver((FF => {
              FF.some((FF => FF.target instanceof Element && FF.target.classList.contains("Chat"))) && VF()
            })),
            NF = document.querySelector(".TopLeftElements");
          return NF && HF.observe(NF, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", UF), () => {
            ZF.disconnect(), pF(), uF.disconnect(), HF.disconnect(), window.removeEventListener("resize", UF), LF.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [FF])
      }(NF), (0, oF.jsxs)("div", {
        ref: AF,
        className: "SecretSantaTop",
        children: [(0, oF.jsxs)(pL.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, oF.jsx)(uy, {
            endsAt: EF,
            rush: pF
          }), yF && (0, oF.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, oF.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, oF.jsx)(OF.b, {
                name: "star"
              }), " ", yF.santaStatusPoints]
            }, yF.santaStatusPoints), (0, oF.jsx)("span", {
              className: "SecretSantaRank",
              children: HF("secretSantaHud:rank", {
                rank: yF.santaStatusRank,
                players: yF.santaStatusPlayers
              })
            })]
          })]
        }), yF && (0, oF.jsx)(Hy, {
          status: yF,
          bells: UF,
          treeLitAt: ZF
        }), (0, oF.jsx)(zL, {
          controller: LF
        }), (0, oF.jsx)(vL, {
          controller: LF
        }), (0, oF.jsx)(SL, {
          shownAt: uF
        }), (0, oF.jsx)(KL, {
          controller: LF
        })]
      })
    }));

    function uy(FF) {
      let {
        endsAt: LF,
        rush: yF
      } = FF;
      const EF = (0, uL.e)(LF);
      return 0 === LF ? (0, oF.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, oF.jsxs)("span", {
        className: pF()("SecretSantaClock", {
          Rush: yF,
          Urgent: EF <= 30
        }),
        children: [(0, oF.jsx)(OF.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, oF.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, uL.b)(EF)
        }, yF ? EF : void 0)]
      })
    }
    const Hy = (0, VF.memo)((function(FF) {
      let {
        status: LF,
        bells: yF,
        treeLitAt: EF
      } = FF;
      const {
        t: VF
      } = (0, rF.H)(), UF = Math.min(2, Math.max(0, LF.santaStatusHunters)), ZF = LF.santaStatusScarf, pF = (0, oF.jsx)(tL, {
        scarf: ZF,
        hat: LF.santaStatusHat
      });
      let uF = (0, oF.jsx)("span", {
        children: XL(VF("secretSantaHud:youWearLook", {
          look: wL
        }), pF)
      });
      if (LF.santaStatusKnown) {
        const FF = LF.santaStatusHatKnown ? XL(VF("secretSantaHud:spottedLook", {
          look: wL
        }), pF) : XL(VF("secretSantaHud:spottedScarf", {
          scarf: wL
        }), (0, oF.jsx)(RL, {
          scarf: ZF
        }));
        uF = (0, oF.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, oF.jsx)(OF.b, {
            name: "eye"
          }), " ", FF]
        })
      }
      let HF = null;
      return 0 !== EF ? HF = (0, oF.jsx)(lL, {
        litAt: EF,
        hunters: UF
      }) : 0 !== yF ? HF = (0, oF.jsx)(iL, {
        bells: yF
      }) : UF > 0 && (HF = (0, oF.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, oF.jsx)(OF.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", VF(1 === UF ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, oF.jsxs)(pL.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [HF, uF]
      }, UF)
    }));
    var Ny = yF(3889);
    const ry = [226, 36, 52],
      Ay = [246, 250, 255],
      Cy = [168, 214, 255],
      Jy = [24, 24, 28],
      Gy = [44, 44, 50],
      ey = [112, 112, 122],
      by = [255, 112, 36];

    function vy(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [FF[0], FF[1], FF[2], yF],
        maxColor: [LF[0], LF[1], LF[2], yF]
      }, {
        timeFraction: 1,
        minColor: [FF[0], FF[1], FF[2], 0],
        maxColor: [LF[0], LF[1], LF[2], 0]
      }]
    }

    function Qy(FF, LF, yF) {
      let [EF, VF, UF] = FF;
      return {
        pos1: [EF - LF, VF, UF - LF],
        pos2: [EF + LF, VF + yF, UF + LF]
      }
    }

    function My(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const yF = .45 * LF;
      return [{
        texture: "square_particle",
        ...Qy(FF, yF, 1.4 * LF),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * LF,
        maxSize: .34 * LF,
        manualEmitCount: Math.round(26 * LF),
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
        colorGradients: vy(Gy, ey, .95),
        hideDist: 48,
        blendMode: Ny.c.Standard
      }, {
        texture: "square_particle",
        ...Qy(FF, .6 * yF, 1.2 * LF),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * LF),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Jy[0], Jy[1], Jy[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Jy[0], Jy[1], Jy[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Ny.c.Standard
      }, {
        texture: "glint",
        ...Qy(FF, .7 * yF, 1.2 * LF),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * LF),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: vy(by, ry),
        hideDist: 48,
        blendMode: Ny.c.Add
      }]
    }

    function wy(FF, LF) {
      return {
        texture: "glint",
        ...Qy(FF, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: LF,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: vy(Ay, Cy),
        hideDist: 16,
        blendMode: Ny.c.Add
      }
    }
    var ay = yF(104);
    const Ry = "harp_pling",
      qy = "cloth1",
      gy = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      fy = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ty = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Xy = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ky = "keysJingle",
      Py = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ny = [.6, 1.35],
      Iy = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Dy(FF, LF) {
      return 1 === LF ? FF : {
        ...FF,
        manualEmitCount: Math.max(1, Math.round(FF.manualEmitCount * LF))
      }
    }
    class Wy {
      constructor(FF, LF) {
        this.api = FF, this.localPlayerId = LF, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, ay.isMobile)() ? .6 : 1, FF.preloadSounds([Ry, ky, qy])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(FF) {
        const LF = this.hint;
        this.hint = FF, "none" !== FF.santaHintState && (LF && LF.santaHintContract === FF.santaHintContract ? null === LF.santaHintScarf && null !== FF.santaHintScarf ? this.play(fy) : null === LF.santaHintHat && null !== FF.santaHintHat && this.play(ty) : this.play(gy))
      }
      receiveStatus(FF) {
        (FF.santaStatusKnown && !this.spotted || FF.santaStatusHatKnown && !this.hatSpotted) && this.play(Xy), this.spotted = FF.santaStatusKnown, this.hatSpotted = FF.santaStatusHatKnown;
        const LF = !0 === FF.santaStatusRush;
        if (LF !== this.rush) {
          if (this.rush = LF, LF) {
            const [FF, LF] = ny;
            this.api.playSound(this.localPlayerId, ky, FF, LF), this.play(Iy)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, qy, .5, 1.2)
      }
      setBells(FF) {
        this.bells = FF;
        const LF = Py[FF],
          [yF, EF] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((FF, VF) => {
          var UF;
          const [ZF, pF] = null !== (UF = LF[VF]) && void 0 !== UF ? UF : [0, 1], uF = Math.min(1, ZF * yF), HF = pF * EF;
          var NF;
          (0 === uF && FF.target > 0 && FF.sound && this.stopLater(FF), FF.target = uF, uF > 0 && HF !== FF.rate) && (FF.rate = HF, null === (NF = FF.sound) || void 0 === NF || NF.rate(HF))
        }))
      }
      receiveFx(FF) {
        let {
          santaFxKind: LF,
          santaFxAt: yF
        } = FF;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === LF) yF && this.burst(My(yF));
          else if ("toTunnel" === LF) this.later(300, (() => {
          const [FF, LF, yF] = this.ahead();
          this.burst([wy([FF, LF - 1, yF], 36)])
        }));
        else {
          const [FF, LF, yF] = this.ahead();
          this.burst(My([FF, LF - .6, yF], .8))
        }
      }
      frame(FF) {
        const {
          cameraPosition: LF,
          cameraDirection: yF
        } = FF;
        this.camera[0] = LF[0], this.camera[1] = LF[1], this.camera[2] = LF[2], this.look[0] = yF[0], this.look[1] = yF[1], this.look[2] = yF[2];
        const EF = performance.now(),
          VF = Math.min(.1, (EF - (this.lastFrameAt || EF)) / 1e3);
        this.lastFrameAt = EF;
        for (const ZF of this.layers) {
          if (0 === ZF.volume && 0 === ZF.target && !ZF.sound) continue;
          ZF.target > 0 && !ZF.sound && (ZF.sound = this.api.playSound(this.localPlayerId, ky, 0, ZF.rate, void 0, !0));
          const FF = (ZF.target > ZF.volume ? 3 : 1.2) * VF;
          var UF;
          if (ZF.volume = ZF.target > ZF.volume ? Math.min(ZF.target, ZF.volume + FF) : Math.max(ZF.target, ZF.volume - FF), ZF.volume <= 0 && 0 === ZF.target) this.silence(ZF);
          else null === (UF = ZF.sound) || void 0 === UF || UF.setRelativeVolume(ZF.volume)
        }
      }
      dispose() {
        for (const FF of this.timers) window.clearTimeout(FF);
        this.timers.clear();
        for (const FF of this.layers) FF.target = 0, this.silence(FF)
      }
      silence(FF) {
        var LF;
        null === (LF = FF.sound) || void 0 === LF || LF.stop(), FF.sound = null, FF.volume = 0
      }
      stopLater(FF) {
        const LF = FF.sound,
          yF = window.setTimeout((() => {
            this.timers.delete(yF), FF.sound === LF && 0 === FF.target && this.silence(FF)
          }), FF.volume / 1.2 * 1e3 + 150);
        this.timers.add(yF)
      }
      ahead() {
        const [FF, LF, yF] = this.camera, [EF, VF, UF] = this.look;
        return [FF + 1.8 * EF, LF + 1.8 * VF - .35, yF + 1.8 * UF]
      }
      later(FF, LF) {
        const yF = window.setTimeout((() => {
          this.timers.delete(yF), LF()
        }), FF);
        this.timers.add(yF)
      }
      play(FF) {
        for (const [LF, yF, EF] of FF) 0 === LF ? this.api.playSound(this.localPlayerId, Ry, yF, EF) : this.later(LF, (() => {
          this.api.playSound(this.localPlayerId, Ry, yF, EF)
        }))
      }
      burst(FF) {
        for (const LF of FF) this.api.playParticleEffect(Dy(LF, this.particleShare))
      }
    }
    class Ky {
      constructor(FF) {
        this.api = FF, this.wait = null
      }
      Ir(FF) {
        const LF = performance.now();
        this.wait = {
          min: FF.santaFlyoverMin,
          max: FF.santaFlyoverMax,
          start: FF.santaFlyoverStart,
          until: LF + FF.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: LF
        }
      }
      frame(FF) {
        const LF = this.wait;
        if (!LF) return;
        const yF = performance.now(),
          EF = yF - LF.lastFrameAt;
        LF.lastFrameAt = yF, yF > LF.until ? this.wait = null : null !== LF.loadedAt ? (LF.settledFrames = EF <= 60 ? LF.settledFrames + 1 : 0, LF.settledFrames >= 6 && yF - LF.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : FF && this.isLoaded(LF, FF) && (LF.loadedAt = yF)
      }
      isLoaded(FF, LF) {
        let {
          min: yF,
          max: EF,
          start: VF
        } = FF;
        if (LF[0] < yF[0] || LF[0] > EF[0] || LF[2] < yF[2] || LF[2] > EF[2]) return !1;
        const UF = dF.g.qr,
          ZF = FF => FF.map((FF => Math.floor(FF / UF))),
          pF = [ZF(LF), ZF(VF)],
          [uF, HF] = [ZF(yF), ZF(EF)];
        for (let NF = uF[0]; NF <= HF[0]; NF++)
          for (let FF = uF[1]; FF <= HF[1]; FF++)
            for (let LF = uF[2]; LF <= HF[2]; LF++) {
              if (pF.some((yF => {
                  let [EF, VF, UF] = yF;
                  return (NF - EF) ** 2 + (FF - VF) ** 2 + (LF - UF) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(NF * UF, FF * UF, LF * UF)) return !1
            }
        return !0
      }
    }
    var cy = yF(1609);
    class my {
      constructor(FF) {
        this.api = FF, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.br()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.br()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.br()
      }
      resend() {
        this.sent = null, this.br()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      br() {
        var FF, LF, yF;
        const EF = (0, cy.kb)().gameRender(),
          VF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.backing) && void 0 !== FF ? FF : null === EF || void 0 === EF ? void 0 : EF.canvas,
          UF = null !== (LF = null === VF || void 0 === VF ? void 0 : VF.width) && void 0 !== LF ? LF : 0,
          ZF = null !== (yF = null === VF || void 0 === VF ? void 0 : VF.height) && void 0 !== yF ? yF : 0;
        if (UF <= 0 || ZF <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const pF = window.innerWidth / window.innerHeight,
          uF = function(FF, LF) {
            const yF = Math.max(FF, LF);
            return yF < 1400 ? Math.pow(1400 / yF, .45) : 1
          }(UF, ZF),
          HF = this.sent;
        if (HF && Math.abs(pF / HF.aspect - 1) < .02 && Math.abs(uF / HF.tagScale - 1) < .02) return;
        this.sent = {
          aspect: pF,
          tagScale: uF
        };
        const NF = {
          santaViewAspect: pF,
          santaTagScale: uF
        };
        this.api.sendMessageToServer("secretSantaView", NF)
      }
    }
    var hy = yF(65801),
      zy = yF(65808),
      By = yF(42307);
    const oy = [{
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
      sy = (0, VF.memo)((function() {
        const {
          t: FF
        } = (0, rF.H)();
        return (0, oF.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [oy.map((LF => {
            let {
              icon: yF,
              title: EF,
              line: VF,
              points: UF
            } = LF;
            return (0, oF.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, oF.jsx)(pL.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, oF.jsx)(OF.b, {
                  name: yF
                })
              }), (0, oF.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, oF.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: FF(EF)
                }), (0, oF.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: FF(VF, {
                    points: UF
                  })
                })]
              })]
            }, EF)
          })), (0, oF.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, oF.jsx)(OF.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, oF.jsx)("span", {
              children: FF("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Sy = "secretSantaIntroShown";
    class ly {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = FF => {
          this.element = FF, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(FF) {
        this.armedUntil = performance.now() + FF + 3e3
      }
      close() {
        const FF = performance.now();
        this.closable(FF) && this.fadeOut(FF, 1)
      }
      frame(FF) {
        const LF = performance.now(),
          yF = this.snowAlpha(LF);
        if ("off" === this.stage) {
          if (!(yF >= 1 && (!FF || LF < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", LF)
        }
        const EF = Math.min(1, (LF - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (yF >= 1) return void this.draw(EF);
          if (!(LF < this.armedUntil)) return yF > 0 ? void this.draw(EF * yF) : (this.setStage("off", LF), void this.draw(0));
          this.armedUntil = 0, this.startIntro(LF, EF)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(LF)), this.snowCleared ||= yF <= 0, !(LF >= this.introUntil || this.snowCleared && yF > 0)) return void this.draw(EF);
          this.fadeOut(LF, this.drawn)
        }
        const VF = this.outFrom * (1 - (LF - this.stageAt) / 200);
        VF <= 0 && this.setStage("off", LF), this.draw(Math.max(0, VF))
      }
      closable(FF) {
        return "intro" === this.stage && FF - this.stageAt >= 1e3
      }
      setStage(FF, LF) {
        this.stage = FF, this.stageAt = LF, this.drawClosable(!1)
      }
      startIntro(FF, LF) {
        const yF = this.introCount();
        NF.g.setItem(Sy, yF + 1), this.introUntil = FF + (yF < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", FF), this.stageAt = FF - 300 * LF
      }
      fadeOut(FF, LF) {
        this.outFrom = Math.max(0, LF), this.setStage("out", FF)
      }
      introCount() {
        var FF;
        return null !== (FF = NF.g.getItem(Sy)) && void 0 !== FF ? FF : 0
      }
      snowAlpha(FF) {
        var LF, yF, EF, VF;
        (null === (LF = this.fade) || void 0 === LF || !LF.isConnected) && FF - this.fadeLookedAt >= 250 && (this.fadeLookedAt = FF, this.fade = document.querySelector(`[${By.d}]`));
        const UF = null === (yF = this.fade) || void 0 === yF ? void 0 : yF.style;
        if (!UF || "none" === UF.display) return 0;
        const ZF = null !== (EF = null === (VF = UF.backgroundColor.match(/\d+/g)) || void 0 === VF ? void 0 : VF.slice(0, 3).map(Number)) && void 0 !== EF ? EF : [];
        return 3 === ZF.length && ZF.every((FF => FF >= 200)) && Number(UF.opacity) || 0
      }
      draw(FF) {
        const LF = Math.round(100 * FF) / 100;
        this.element && LF !== this.drawn && (this.drawn = LF, this.element.style.opacity = String(LF), this.element.style.display = LF > 0 ? "flex" : "none")
      }
      drawClosable(FF) {
        this.element && FF !== this.drawnClosable && (this.drawnClosable = FF, this.element.classList.toggle("Closable", FF))
      }
    }
    const Oy = (0, VF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const {
          t: yF
        } = (0, rF.H)(), {
          isTouchScreen: EF
        } = (0, uF.k)(["isTouchScreen"]), UF = (0, HF.D)();
        return (0, VF.useEffect)((() => {
          const FF = () => {
            LF.close()
          };
          return window.addEventListener("pointerdown", FF, !0), () => {
            window.removeEventListener("pointerdown", FF, !0)
          }
        }), [LF]), (0, oF.jsx)("div", {
          ref: LF.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, oF.jsxs)(pL.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, oF.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, oF.jsx)(OF.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), yF("secretSantaHud:titleName")]
            }), (0, oF.jsx)(sy, {}), !UF && (0, oF.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, oF.jsx)(OF.b, {
                name: EF ? "hand-back-point-up" : "computer-mouse"
              }), yF(EF ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      jy = "SecretSantaMode";

    function Yy(FF) {
      document.body.classList.toggle("SecretSantaPodium", FF)
    }
    const xy = function(FF, LF, yF, EF) {
      let {
        localPlayerId: ZF
      } = EF;
      const pF = new zF((() => {
          var FF;
          null === (FF = AF) || void 0 === FF || FF.wrapStarted()
        })),
        uF = new ly,
        HF = [0, 0, 0];
      let NF = null,
        rF = null,
        AF = null,
        CF = null,
        JF = null,
        GF = null,
        eF = null,
        bF = null;
      const vF = FF => {
          NF && null !== FF && FF !== ZF && !bF && (bF = {
            target: FF,
            at: performance.now(),
            first: null
          })
        },
        QF = (FF, LF) => {
          bF = null, pF.pressGift(FF.at, LF)
        },
        MF = (FF, LF, yF) => {
          const EF = [0, 0, 0];
          yF && FF.readDrawnPosition(LF.target, EF) ? LF.first ? QF(LF, function(FF, LF, yF, EF) {
            const VF = yF[0] - FF[0],
              UF = yF[1] - FF[1],
              ZF = yF[2] - FF[2],
              pF = Math.hypot(VF, UF, ZF);
            return 0 === pF || EF <= 0 ? {
              distance: pF,
              awaySpeed: 0
            } : {
              distance: pF,
              awaySpeed: (VF * (yF[0] - LF[0]) + UF * (yF[1] - LF[1]) + ZF * (yF[2] - LF[2])) / pF / EF
            }
          }(yF, LF.first.pos, EF, (performance.now() - LF.first.at) / 1e3)) : LF.first = {
            pos: EF,
            at: performance.now()
          } : QF(LF, null)
        };
      return {
        onCreate: FF => {
          NF = FF, document.body.classList.add(jy), AF = new Wy(FF, ZF), CF = new hy.c(FF, zy.i), JF = new Ky(FF), GF = new my(FF);
          const LF = new EL(FF, (LF => {
            const yF = {
              santaGiveTarget: LF
            };
            FF.sendMessageToServer("secretSantaGive", yF), vF(LF)
          }));
          eF = LF, rF = (0, UF.N)((0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(Ly, {
            controller: pF
          }), (0, VF.createElement)(TF, {
            controller: pF,
            aim: LF
          }), (0, VF.createElement)(SF, {
            controller: pF
          }), (0, VF.createElement)(Oy, {
            controller: uF
          })))
        },
        onClose: () => {
          var FF, LF, yF, EF, VF;
          document.body.classList.remove(jy), Yy(!1), null === (FF = rF) || void 0 === FF || FF(), rF = null, pF.dispose(), null === (LF = AF) || void 0 === LF || LF.dispose(), AF = null, null === (yF = CF) || void 0 === yF || yF.dispose(), CF = null, JF = null, null === (EF = GF) || void 0 === EF || EF.dispose(), GF = null, null === (VF = eF) || void 0 === VF || VF.dispose(), eF = null, NF = null
        },
        onPlayerAltAction: (FF, LF, yF, EF, VF, UF) => {
          vF(UF)
        },
        onPlayerAttackEntity: (FF, LF) => {
          vF(LF)
        },
        onAfterRender: (FF, LF) => {
          var yF, EF, VF, UF, rF;
          const GF = null !== (yF = NF) && void 0 !== yF && yF.readDrawnPosition(ZF, HF) ? HF : null;
          bF && NF && MF(NF, bF, GF), null === (EF = eF) || void 0 === EF || EF.frame(LF, GF, pF.getView().naughtyEndsAt > performance.now()), pF.frame(LF.cameraHeading, GF), null === (VF = AF) || void 0 === VF || VF.frame(LF), null === (UF = CF) || void 0 === UF || UF.onAfterRender(LF.cameraPosition), null === (rF = JF) || void 0 === rF || rF.frame(GF), uF.frame(pF.getView().shown)
        },
        onReceivedMessageFromServer: (FF, LF) => {
          var yF;
          if ("secretSantaHint" === FF) pF.receiveHint(LF), null === (yF = AF) || void 0 === yF || yF.receiveHint(LF);
          else if ("secretSantaStatus" === FF) {
            var EF;
            pF.receiveStatus(LF), null === (EF = AF) || void 0 === EF || EF.receiveStatus(LF)
          } else if ("secretSantaWrap" === FF) {
            bF && QF(bF, null);
            const {
              santaWrapMs: FF,
              santaWrapDone: yF
            } = LF;
            pF.receiveWrap(FF, yF)
          } else if ("secretSantaMarket" === FF) {
            var VF;
            null === (VF = AF) || void 0 === VF || VF.reset(), pF.receiveMarket(LF)
          } else if ("secretSantaBells" === FF) {
            var UF;
            const {
              santaBellsLevel: FF
            } = LF;
            pF.receiveBells(FF), null === (UF = AF) || void 0 === UF || UF.setBells(FF)
          } else if ("secretSantaFx" === FF) {
            var ZF;
            const FF = LF;
            "toTunnel" === FF.santaFxKind && pF.snowBlink(), null === (ZF = AF) || void 0 === ZF || ZF.receiveFx(FF)
          } else if ("secretSantaTip" === FF) pF.tips.Ir(LF.santaTipMoment);
          else if ("secretSantaFlyover" === FF) {
            var HF, rF;
            if (null === (HF = JF) || void 0 === HF || HF.Ir(LF), uF.receiveFlyover(LF.santaFlyoverWaitMs), uF.isFirstMatches()) null === (rF = NF) || void 0 === rF || rF.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === FF) {
            const {
              santaPodiumShown: FF
            } = LF;
            var CF;
            if (Yy(FF), !FF) null === (CF = GF) || void 0 === CF || CF.resend()
          }
        }
      }
    }
  },
  65926: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    var EF = yF(439);
    const VF = (0, EF.sb)([0, 0, -1]),
      UF = [{
        name: "S",
        bearing: (0, EF.sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, EF.sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: VF
      }, {
        name: "W",
        bearing: (0, EF.sb)([1, 0, 0])
      }]
  },
  65930: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      g: () => UF
    });
    var EF = yF(65926);

    function VF(FF, LF, yF) {
      return [100 * (yF.mapMaxX - FF) / (yF.mapMaxX - yF.mapMinX), 100 * (LF - yF.mapMinZ) / (yF.mapMaxZ - yF.mapMinZ)]
    }

    function UF(FF, LF, yF, UF) {
      const [ZF, pF] = VF(FF, LF, UF), uF = EF.f - yF;
      return {
        rotation: uF,
        transform: `rotate(${uF}rad) translate(-${ZF}%, -${pF}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);