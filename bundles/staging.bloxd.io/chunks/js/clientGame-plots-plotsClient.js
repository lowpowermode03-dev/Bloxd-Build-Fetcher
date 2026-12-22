export const id = 28;
export const ids = [28];
export const modules = {
  39043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => qF,
      g: () => aF,
      i: () => RF,
      k: () => JF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(87),
      pF = yF(1808),
      uF = yF(1936),
      HF = yF(1803),
      NF = yF(1563),
      rF = yF(1469),
      AF = yF(39047),
      CF = yF(1343);

    function JF(FF) {
      const [LF, yF] = (0, UF.useState)((() => (0, AF.m)(FF)));
      return (0, UF.useEffect)((() => (yF((0, AF.m)(FF)), (0, AF.I)((() => {
        yF((0, AF.m)(FF))
      })))), [FF]), LF
    }

    function GF(FF, LF) {
      "function" === typeof FF ? FF(LF) : FF && (FF.current = LF)
    }

    function eF(FF) {
      let {
        tutorial: LF,
        step: yF,
        enabled: EF = !0
      } = FF;
      const VF = JF(LF);
      return EF && VF === yF
    }

    function bF(FF, LF) {
      const yF = (0, AF.o)(FF),
        EF = yF.indexOf(LF);
      return !yF.slice(EF + 1).some((LF => (0, AF.v)(FF, LF)))
    }

    function vF(FF, LF, yF, EF) {
      let {
        tutorial: VF,
        step: UF,
        waitForClick: ZF = !1,
        onPrevious: pF
      } = FF;
      const uF = LF && (0, AF.s)(VF, UF),
        HF = LF && !bF(VF, UF),
        rF = ZF ? EF : yF;
      let CF = null;
      uF ? CF = () => {
        null === pF || void 0 === pF || pF(), (0, AF.q)(VF, UF)
      } : HF && (CF = () => {
        (0, AF.k)(VF)
      }), (0, NF.p)("popup", null !== rF && void 0 !== rF ? rF : yF, CF, LF && null !== rF, null, uF ? void 0 : "controller:menusSkipTutorial")
    }

    function QF(FF) {
      let {
        tutorial: LF,
        step: yF,
        text: EF,
        waitForClick: VF = !1,
        onPrevious: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)(), pF = bF(LF, yF);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialStepText",
          children: EF
        }), (0, CF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AF.s)(LF, yF) && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UF || void 0 === UF || UF(), (0, AF.q)(LF, yF)
            },
            children: ZF("tutorial:back")
          }), !VF && (0, CF.jsx)(uF.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.d)(yF)
            },
            padDefaultFocus: !0,
            children: ZF(pF ? "tutorial:done" : "tutorial:next")
          }), !pF && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.k)(LF)
            },
            children: ZF("tutorial:skip")
          })]
        })]
      })
    }
    const MF = 6;

    function wF(FF) {
      let {
        rect: LF,
        margin: yF
      } = FF;
      const EF = Math.max(0, LF.top - yF),
        VF = LF.bottom + yF,
        UF = Math.max(0, LF.left - yF),
        ZF = LF.right + yF;
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: VF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: 0,
            width: UF,
            height: VF - EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: ZF,
            right: 0,
            height: VF - EF
          }
        })]
      })
    }

    function aF(FF) {
      let {
        target: LF,
        placement: yF,
        boxRef: EF,
        className: uF,
        spotlight: NF = !0,
        spotlightMargin: rF = MF,
        children: AF
      } = FF;
      const {
        getArrowProps: JF,
        getTooltipProps: GF,
        setTooltipRef: eF,
        setTriggerRef: bF,
        update: vF
      } = (0, pF.e)({
        placement: yF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, rF]
      });
      (0, UF.useLayoutEffect)((() => {
        bF(LF)
      }), [LF, bF]);
      const QF = function(FF, LF) {
        const [yF, EF] = (0, UF.useState)(null);
        return (0, UF.useEffect)((() => {
          if (!LF || !FF) return void EF(null);
          let yF = 0,
            VF = null;
          const UF = () => {
            const LF = FF.getBoundingClientRect();
            VF && LF.left === VF.left && LF.top === VF.top && LF.width === VF.width && LF.height === VF.height || (VF = LF, EF(LF)), yF = requestAnimationFrame(UF)
          };
          return UF(), () => {
            cancelAnimationFrame(yF)
          }
        }), [FF, LF]), yF
      }(LF, NF);
      (0, UF.useEffect)((() => {
        null === vF || void 0 === vF || vF()
      }), [QF, vF]), (0, UF.useEffect)((() => {
        if (NF || !LF || !vF) return;
        const FF = new ResizeObserver((() => {
          vF()
        }));
        return FF.observe(LF), LF.parentElement && FF.observe(LF.parentElement), () => {
          FF.disconnect()
        }
      }), [LF, NF, vF]), (0, UF.useEffect)((() => {
        NF && (null === LF || void 0 === LF || LF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LF, NF]);
      const aF = (0, UF.useCallback)((FF => {
        eF(FF), EF && (EF.current = FF)
      }), [eF, EF]);
      return (0, ZF.createPortal)((0, CF.jsxs)(CF.Fragment, {
        children: [QF && (0, CF.jsx)(wF, {
          rect: QF,
          margin: rF
        }), (0, CF.jsxs)("div", {
          ref: aF,
          ...GF({
            className: VF()("tooltip-container SmallTextLight TutorialStep", uF)
          }),
          children: [AF, (0, CF.jsx)("div", {
            ...JF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HF.l)())
    }
    const RF = (0, UF.forwardRef)((function(FF, LF) {
      let {
        placement: yF = "right",
        children: EF,
        ...VF
      } = FF;
      const ZF = eF(VF),
        pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null);
      vF(VF, ZF, pF, uF);
      const [HF, NF] = (0, UF.useState)(null), rF = EF.ref, AF = (0, UF.useCallback)((FF => {
        uF.current = FF, NF(FF), GF(LF, FF), GF(rF, FF)
      }), [LF, rF]);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, UF.cloneElement)(EF, {
          ref: AF
        }), ZF && (0, CF.jsx)(aF, {
          target: HF,
          placement: yF,
          boxRef: pF,
          children: (0, CF.jsx)(QF, {
            ...VF
          })
        })]
      })
    }));

    function qF(FF) {
      const LF = eF(FF),
        yF = (0, UF.useRef)(null);
      return vF(FF, LF, yF, null), LF ? (0, ZF.createPortal)((0, CF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CF.jsx)("div", {
          ref: yF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CF.jsx)(QF, {
            ...FF
          })
        })
      }), (0, HF.l)()) : null
    }
  },
  65278: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => HF,
      f: () => EF,
      j: () => pF,
      k: () => VF,
      o: () => ZF
    });
    const EF = 1.001,
      VF = .501,
      UF = .025,
      ZF = .75;
    const pF = .08,
      uF = 4;

    function HF() {
      const FF = VF,
        LF = UF,
        yF = FF - LF / 2,
        EF = (2 * FF - 2 * LF) / (2 * uF - 1),
        ZF = [];
      for (const VF of [-yF, yF])
        for (const UF of [-yF, yF])
          for (let yF = 0; yF < uF; yF++) {
            const pF = -FF + LF + EF * (2 * yF + .5);
            ZF.push([EF, LF, LF, pF, VF, UF]), ZF.push([LF, EF, LF, VF, pF, UF]), ZF.push([LF, LF, EF, VF, UF, pF])
          }
      for (const VF of [-yF, yF])
        for (const FF of [-yF, yF])
          for (const EF of [-yF, yF]) ZF.push([LF, LF, LF, VF, FF, EF]);
      return ZF
    }
  },
  65830: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => uF,
      h: () => ZF,
      l: () => HF,
      m: () => NF
    });
    var EF = yF(65836),
      VF = yF(65283);
    const UF = .35,
      ZF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      pF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      uF = [.95, .2, .15];
    class HF {
      constructor() {
        this.groups = []
      }
      add(FF, LF, yF, VF, UF) {
        let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EF.d;
        for (const EF of this.groups)
          if (AF(EF, VF, UF)) return EF.cells.push(FF, LF, yF), void EF.boxes.push(ZF);
        this.groups.push({
          rgb: VF,
          look: UF,
          cells: [FF, LF, yF],
          boxes: [ZF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class NF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const LF = [];
        for (const yF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: LF
            } = FF;
            return AF(LF, yF.rgb, yF.look) && CF(LF, yF)
          })); - 1 === FF ? LF.push(this.build(yF)) : (LF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = LF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const LF of FF) this.api.disposeGameMesh(LF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: LF,
          look: yF,
          boxes: EF
        } = FF, ZF = [LF[0] + (1 - LF[0]) * UF, LF[1] + (1 - LF[1]) * UF, LF[2] + (1 - LF[2]) * UF], pF = [this.buildMesh(FF.cells, LF, yF.alpha, ((FF, LF, VF, UF) => {
          rF(FF, LF, VF, EF[UF], yF.size, !1)
        })), this.buildMesh(FF.cells, ZF, yF.alpha, ((FF, LF, VF, UF) => {
          rF(FF, LF, VF, EF[UF], yF.size, !0)
        }))];
        return yF.crossed && pF.push(this.buildMesh(FF.cells, LF, .9, ((FF, LF, EF) => {
          (0, VF.l)(FF, LF, EF, yF.size + .01, .12)
        }))), {
          group: FF,
          meshes: pF
        }
      }
      buildMesh(FF, LF, yF, EF) {
        const VF = [FF[0], FF[1], FF[2]],
          UF = [],
          ZF = [];
        for (let pF = 0; pF < FF.length; pF += 3) EF(UF, ZF, [FF[pF] - VF[0] + .5, FF[pF + 1] - VF[1] + .5, FF[pF + 2] - VF[2] + .5], pF / 3);
        return this.api.createGameMesh({
          positions: UF,
          indices: ZF
        }, {
          rgb: [LF[0], LF[1], LF[2]],
          alpha: yF
        }, VF)
      }
    }

    function rF(FF, LF, yF, EF, UF, ZF) {
      for (let pF = 0; pF < EF.length; pF += 6) {
        const uF = [0, 0, 0],
          HF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) uF[FF] = yF[FF] + ((EF[pF + FF] + EF[pF + FF + 3]) / 2 - .5) * UF, HF[FF] = (EF[pF + FF + 3] - EF[pF + FF]) * UF;
        (0, VF.f)(FF, LF, uF, HF, ZF)
      }
    }

    function AF(FF, LF, yF) {
      return FF.rgb[0] === LF[0] && FF.rgb[1] === LF[1] && FF.rgb[2] === LF[2] && FF.look === yF
    }

    function CF(FF, LF) {
      if (FF.cells.length !== LF.cells.length) return !1;
      for (let yF = 0; yF < FF.cells.length; yF++)
        if (FF.cells[yF] !== LF.cells[yF]) return !1;
      return FF.boxes.every(((FF, yF) => FF === LF.boxes[yF]))
    }
  },
  65844: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => AV
    });
    const EF = [0, 90, 180, 270],
      VF = "plotsBlueprintRequest";
    var UF = yF(70),
      ZF = yF(4263),
      pF = yF(15),
      uF = yF(1920),
      HF = yF(2611),
      NF = yF(1469),
      rF = yF(1302),
      AF = yF.n(rF),
      CF = yF(2172),
      JF = yF(42956),
      GF = yF(42453),
      eF = yF(1824),
      bF = yF(2783),
      vF = yF(2605),
      QF = yF(6114),
      MF = yF(2378);

    function wF() {}
    const aF = (0, UF.createContext)({
      hint: null,
      journalRef: wF,
      placementCardRef: wF,
      buildRef: wF
    });
    var RF = yF(22);
    const qF = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      gF = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      fF = ["small", "medium", "large"].flatMap((FF => qF.flat().filter((LF => gF[LF].tier === FF))));

    function tF(FF) {
      return gF[FF]
    }
    const XF = new Map(qF.flatMap((FF => FF.slice(1).map(((LF, yF) => [LF, FF[yF]])))));

    function kF(FF) {
      var LF;
      return null !== (LF = XF.get(FF)) && void 0 !== LF ? LF : null
    }
    const PF = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function nF(FF, LF) {
      const yF = new Set(FF),
        EF = function(FF) {
          const LF = new Set(FF);
          return new Set(fF.filter((FF => {
            const yF = kF(FF);
            return null === yF || LF.has(yF)
          })))
        }(yF);
      return fF.map((FF => {
        const VF = FF === LF;
        if (yF.has(FF)) return {
          id: FF,
          active: VF,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const UF = PF[FF],
          ZF = void 0 === UF || UF.firstBuild && yF.size > 0 ? null : UF.key;
        return EF.has(FF) ? {
          id: FF,
          active: VF,
          note: ZF,
          state: "open",
          unlockedBy: null
        } : {
          id: FF,
          active: VF,
          note: ZF,
          state: "locked",
          unlockedBy: kF(FF)
        }
      }))
    }
    const IF = "plotsJournalChanged";
    class DF {
      constructor(FF, LF) {
        this.api = FF, this.placement = LF, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.br(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = FF => {
          this.placement.start(FF), (0, ZF.k)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(VF, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Ir(FF) {
        let [, LF, yF] = FF;
        this.pages = nF(LF, yF), RF.j.Hr(IF, this.pages, !0)
      }
      openFromServer(FF) {
        let [, LF] = FF;
        this.openRequested = LF, this.Kr()
      }
      Kr() {
        const FF = this.openRequested;
        null === FF || pF.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, CF.p)() || (0, MF.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = FF, (0, ZF.C)()))
      }
      br(FF) {
        this.reported.has(FF) || (this.reported.add(FF), this.api.sendMessageToServer(VF, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: FF
        }))
      }
    }
    var WF = yF(1343);
    const KF = "KeyJ";

    function cF(FF) {
      let {
        journal: LF
      } = FF;
      const yF = (0, uF.g)(IF, LF.getPages()),
        {
          isTouchScreen: EF
        } = (0, pF.k)(["isTouchScreen"]),
        {
          t: VF
        } = (0, NF.H)(),
        HF = (0, UF.useContext)(aF),
        rF = null !== yF;
      return (0, UF.useEffect)((() => rF ? (0, JF.d)(KF) : void 0), [rF]), (0, QF.c)((FF => rF && FF.code === KF && !FF.repeat && !(0, MF.isTypingInInput)()), (FF => {
        (0, CF.V)(FF, !0, ZF.C)
      })), null === yF ? null : (0, WF.jsx)(GF.f, {
        placement: "topRight",
        children: (0, WF.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, WF.jsxs)("button", {
            ref: HF.journalRef,
            type: "button",
            className: AF()("PlotsJournalButton SmallTextBold", {
              Touch: EF
            }),
            onClick: ZF.C,
            children: [(0, WF.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, WF.jsx)(bF.d, {
                itemName: "Book",
                amount: 0
              })
            }), VF("plotsGame:journalButton"), !EF && (0, WF.jsx)(vF.c, {
              className: "PlotsJournalButtonKey",
              keyCode: KF
            }), "openJournal" === HF.hint && (0, WF.jsx)(eF.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var mF = yF(9693);
    const hF = [0, 90, 180, 270],
      zF = /^(meta\|rot\d)\|([lrud]+)$/,
      BF = "nesw",
      oF = /^meta\|([nesw]*)\|?(Stacked)?$/,
      sF = ["nx", "px", "ny", "py", "nz", "pz"],
      SF = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      lF = /^meta\|conn\|([a-z_]+)$/;

    function OF(FF, LF, yF) {
      const EF = new Set(FF.split("_").map((FF => {
        const [EF, VF, UF] = SF[sF.indexOf(FF)];
        let [ZF, pF] = [EF, UF];
        yF && ([ZF, pF] = [pF, ZF]);
        for (let yF = 0; yF < LF; yF++)[ZF, pF] = [-pF, ZF];
        return SF.findIndex((FF => FF[0] === ZF && FF[1] === VF && FF[2] === pF))
      })));
      return sF.filter(((FF, LF) => EF.has(LF))).join("_")
    }
    const jF = /(?:^| )Glass Pane$/,
      YF = /^Patterned .+ Glass Pane$/,
      xF = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      TF = /^meta\|arms\|([a-z_]+)$/,
      iF = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };
    const dF = function(FF) {
      const LF = new WeakMap;
      return (yF, EF) => {
        let VF = LF.get(yF);
        return void 0 === VF && (VF = FF(yF, EF), LF.set(yF, VF)), VF
      }
    }((FF => new FL(FF)));
    class FL {
      constructor(FF) {
        this.blockMetadata = FF, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const LF = new Set(Object.keys(FF).map((LF => FF[LF].id)));
        LF.add(0), this.maxBlockId = Math.max(...LF)
      }
      static
      for (FF) {
        return dF(FF)
      }
      getBlockIdMapping(FF, LF) {
        const yF = this.getBlockIdMappingKey(FF, LF);
        let EF = this.blockIdMappings.get(yF);
        return void 0 === EF && hF.includes(FF) && (EF = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, FF, LF), this.blockIdMappings.set(yF, EF)), EF
      }
      turnBlockId(FF, LF, yF) {
        return this.mapBlockId(this.blockMetadata[FF], LF, this.getRotationMapping(LF, yF), yF)
      }
      getBlockIdMappingKey(FF, LF) {
        return `r${FF}|m${Number(LF)}`
      }
      createBlockIdMapping(FF, LF, yF, EF) {
        const VF = new Uint16Array(LF + 1),
          UF = this.getRotationMapping(yF, EF);
        for (const ZF in FF) {
          const LF = FF[ZF];
          VF[LF.id] = this.mapBlockId(LF, yF, UF, EF)
        }
        return VF
      }
      getRotationMapping(FF, LF) {
        const yF = Math.round(FF / 90),
          EF = new Uint8Array(4);
        for (let VF = 0; VF < 4; VF++) EF[VF] = (4 + VF - yF) % 4;
        if (LF) {
          let FF = EF[0];
          EF[0] = EF[1], EF[1] = FF, FF = EF[2], EF[2] = EF[3], EF[3] = FF
        }
        return EF
      }
      mapBlockId(FF, LF, yF, EF) {
        var VF, UF, ZF;
        const {
          blockMetadata: pF
        } = this, uF = Math.round(LF / 90), {
          id: HF,
          meta: NF
        } = FF, {
          rot: rF,
          rootName: AF,
          metaStr: CF
        } = NF;
        let JF;
        const [, GF, eF] = null !== (VF = oF.exec(CF)) && void 0 !== VF ? VF : [], bF = !0 === (null === (UF = pF[AF]) || void 0 === UF ? void 0 : UF.connectedTexture) ? null === (ZF = lF.exec(CF)) || void 0 === ZF ? void 0 : ZF[1] : void 0;
        var vF, QF;
        if (jF.test(AF)) JF = null !== (vF = null === (QF = pF[function(FF, LF, yF, EF) {
          var VF, UF;
          const ZF = null === (VF = TF.exec(LF)) || void 0 === VF ? void 0 : VF[1];
          if (void 0 !== ZF) return `${FF}|meta|arms|${OF(ZF,yF,EF)}`;
          const [, pF = "z", uF] = null !== (UF = xF.exec(LF)) && void 0 !== UF ? UF : [], HF = (Number(EF) + yF) % 2 === 0 ? pF : "x" === pF ? "z" : "x";
          if (YF.test(FF)) return "z" === HF ? FF : `${FF}|meta|x`;
          const NF = null !== uF && void 0 !== uF ? uF : iF[pF],
            rF = "none" === NF ? "" : OF(NF, yF, EF);
          return "z" === HF && rF === iF.z ? FF : `${FF}|meta|${HF}|${""===rF?"none":rF}`
        }(AF, CF, uF, EF)]) || void 0 === QF ? void 0 : QF.id) && void 0 !== vF ? vF : HF;
        else if (void 0 !== bF) {
          var MF, wF;
          JF = null !== (MF = null === (wF = pF[`${AF}|meta|conn|${OF(bF,uF,EF)}`]) || void 0 === wF ? void 0 : wF.id) && void 0 !== MF ? MF : HF
        } else if (void 0 !== GF) {
          var aF, RF;
          JF = null !== (aF = null === (RF = pF[`${AF}|meta|${[BF.split("").filter(((FF,LF)=>GF.split("").some((FF=>{const yF=BF.indexOf(FF);return((EF?3-yF:yF)+uF)%4===LF})))).join(""),eF].filter(Boolean).join("|")}`]) || void 0 === RF ? void 0 : RF.id) && void 0 !== aF ? aF : HF
        } else if (null === rF) JF = HF;
        else {
          var qF, gF, fF;
          const FF = yF[rF - 1] + 1;
          let LF = CF.replace(`rot${rF}`, `rot${FF}`);
          EF && NF.stairsCorner && (LF = LF.replace(/(Left|Right)$/, (FF => "Left" === FF ? "Right" : "Left"))), EF && "Chest" === AF && (LF = LF.replace(/\|(left|right)$/, ((FF, LF) => "left" === LF ? "|right" : "|left"))), EF && "door" === (null === (qF = pF[AF]) || void 0 === qF ? void 0 : qF.model) && (LF = LF.endsWith("|right") ? LF.slice(0, -6) : `${LF}|right`);
          const VF = zF.exec(LF);
          if (EF && null !== VF) {
            const FF = "lrud".split("").filter((FF => VF[2].includes("l" === FF ? "r" : "r" === FF ? "l" : FF)));
            LF = `${VF[1]}|${FF.join("")}`
          }
          const UF = `${AF}|${LF}`;
          if (JF = null !== (gF = null === (fF = pF[UF]) || void 0 === fF ? void 0 : fF.id) && void 0 !== gF ? gF : null, null === JF) {
            const FF = pF[AF];
            JF = FF.rootMetaDesc === UF ? FF.id : HF
          }
        }
        return JF
      }
    }

    function LL(FF, LF, yF) {
      let {
        xRotationMappedOrigin: EF,
        shouldSwapXZ: VF
      } = yF;
      const UF = VF ? LF : FF;
      return null === EF ? UF : EF - UF
    }

    function yL(FF, LF, yF) {
      let {
        zRotationMappedOrigin: EF,
        shouldSwapXZ: VF
      } = yF;
      const UF = VF ? FF : LF;
      return null === EF ? UF : EF - UF
    }
    const EL = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      VL = new Map;

    function UL(FF, LF) {
      const yF = `${FF}|${LF}`;
      let EF = VL.get(yF);
      if (void 0 === EF) {
        const {
          size: VF,
          palette: UF,
          layers: ZF
        } = EL[FF], pF = 90 === LF || 270 === LF, [uF, HF] = pF ? [VF[2], VF[0]] : [VF[0], VF[2]], NF = function(FF, LF, yF) {
          let EF = null,
            VF = null,
            UF = !1;
          switch (FF) {
            case 0:
              break;
            case 90:
              EF = LF - 1, UF = !0;
              break;
            case 180:
              EF = LF - 1, VF = yF - 1;
              break;
            case 270:
              VF = yF - 1, UF = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${FF}`)
          }
          return {
            xRotationMappedOrigin: EF,
            zRotationMappedOrigin: VF,
            shouldSwapXZ: UF
          }
        }(LF, uF, HF), rF = FL.for(mF.f), AF = UF.map((FF => (0, mF.c)(rF.turnBlockId((0, mF.i)(FF), LF, !1)))), CF = [];
        ZF.forEach(((FF, LF) => {
          FF.split(" ").forEach(((FF, yF) => {
            for (let EF = 0; EF < FF.length; EF++)
              if ("." !== FF[EF]) {
                const VF = [LL(EF, yF, NF), LF, yL(EF, yF, NF)];
                CF.push({
                  offset: VF,
                  block: AF[FF.charCodeAt(EF) - "a".charCodeAt(0)]
                })
              }
          }))
        })), EF = {
          size: [uF, VF[1], HF],
          cells: CF
        }, VL.set(yF, EF)
      }
      return EF
    }
    const ZL = "plotsBuildProgressChanged",
      pL = new Map;

    function uL(FF, LF, yF) {
      let EF = 0,
        VF = 0;
      return function(FF) {
        let LF = pL.get(FF);
        if (void 0 === LF) {
          const EF = [];
          for (const {
              offset: LF
            }
            of UL(FF, 0).cells) {
            var yF;
            EF[LF[1]] = (null !== (yF = EF[LF[1]]) && void 0 !== yF ? yF : 0) + 1
          }
          LF = EF, pL.set(FF, LF)
        }
        return LF
      }(FF).forEach(((FF, yF) => {
        EF += FF, yF > LF && (VF += FF)
      })), {
        id: FF,
        filled: EF - VF - yF,
        total: EF
      }
    }
    class HL {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(FF) {
        this.shown = FF, this.topOpen = 0, null === FF && this.Hr(null)
      }
      update(FF, LF, yF) {
        const EF = this.shown;
        null !== EF && (FF >= LF && (this.topOpen = yF), this.Hr(uL(EF.id, LF - EF.y, FF >= LF ? yF : this.topOpen + yF)))
      }
      Hr(FF) {
        const LF = this.progress;
        (null === FF || void 0 === FF ? void 0 : FF.id) === (null === LF || void 0 === LF ? void 0 : LF.id) && (null === FF || void 0 === FF ? void 0 : FF.filled) === (null === LF || void 0 === LF ? void 0 : LF.filled) && (null === FF || void 0 === FF ? void 0 : FF.total) === (null === LF || void 0 === LF ? void 0 : LF.total) || (this.progress = FF, RF.j.Hr(ZL, FF, !0))
      }
    }
    const NL = "plotsPlotChanged",
      rL = "plotsGuideChanged",
      AL = "plotsGuideDone";
    class CL {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(FF) {
        this.plot = FF, RF.j.Hr(NL, FF, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(FF) {
        this.guide = FF, RF.j.Hr(rL, FF, !0)
      }
      receiveGuideDone() {
        RF.j.Hr(AL, void 0, !0)
      }
    }
    var JL = yF(1563),
      GL = yF(65759),
      eL = yF(39043),
      bL = yF(1958);

    function vL(FF) {
      let {
        onSkip: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)();
      return (0, WF.jsx)("button", {
        type: "button",
        className: AF()("PlotsGuideSkipButton", yF),
        ...(0, bL.f)(LF, "pointerup"),
        children: EF("tutorial:skip")
      })
    }

    function QL(FF) {
      let {
        target: LF,
        placement: yF,
        spotlight: EF = null,
        children: VF
      } = FF;
      const {
        t: ZF
      } = (0, NF.H)(), pF = (0, UF.useRef)(LF);
      return pF.current = LF, (0, JL.p)("popup", pF, null === EF ? null : EF.onSkip, null !== EF, null, "controller:menusSkipTutorial"), (0, WF.jsxs)(eL.g, {
        target: LF,
        placement: yF,
        className: AF()("PlotsGuideBubble", {
          Passive: null === EF
        }),
        spotlight: null !== EF,
        spotlightMargin: 30,
        children: [(0, WF.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, WF.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: GL,
            alt: "",
            draggable: !1
          }), (0, WF.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: ZF("plotsGame:maverickName")
          }), null !== EF && (0, WF.jsx)(vL, {
            onSkip: EF.onSkip
          })]
        }), (0, WF.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: VF
        })]
      })
    }

    function ML(FF) {
      let {
        className: LF,
        icon: yF,
        title: EF,
        children: VF
      } = FF;
      return (0, WF.jsxs)("div", {
        className: AF()("PlotsCard", LF),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, WF.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, WF.jsx)(eF.b, {
            name: yF
          })
        }), (0, WF.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, WF.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: EF
          }), VF]
        })]
      })
    }

    function wL(FF) {
      let {
        progress: LF,
        goal: yF
      } = FF;
      const EF = Math.min(LF, yF);
      return (0, WF.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, WF.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": yF,
          "aria-valuenow": EF,
          children: (0, WF.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${EF/yF})`
            }
          })
        }), (0, WF.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [EF, "/", yF]
        })]
      })
    }

    function aL(FF) {
      let {
        progress: LF,
        guide: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)(), {
        isTouchScreen: VF
      } = (0, pF.k)(["isTouchScreen"]), UF = LF.filled < 5;
      return (0, WF.jsxs)(WF.Fragment, {
        children: [(UF || LF.total - LF.filled <= 5) && (0, WF.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, WF.jsx)("div", {
            ref: yF.bindHand,
            className: "PlotsGuideHand",
            children: (0, WF.jsx)(eF.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, WF.jsx)(GF.f, {
          placement: "bottom",
          children: (0, WF.jsxs)(ML, {
            icon: "hammer",
            title: EF(tF(LF.id).displayName.translationKey),
            children: [UF && (0, WF.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: VF ? EF("plotsGame:guideBuildTouch") : RL(EF)
            }), (0, WF.jsx)(wL, {
              progress: LF.filled,
              goal: LF.total
            })]
          })
        })]
      })
    }

    function RL(FF) {
      const LF = HF.x["alt-fire"][0];
      return "Mouse3" === LF ? FF("plotsGame:guideBuildRightClick") : FF("plotsGame:guideBuildKeys", {
        key: (0, HF.n)(LF)
      })
    }

    function qL() {
      return (0, WF.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, WF.jsx)(eF.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var gL = yF(1309),
      fL = yF(1325),
      tL = yF(1591),
      XL = yF(5369),
      kL = yF(45394),
      PL = yF(9728);
    const nL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var IL = yF(9736),
      DL = yF(65271),
      WL = yF(9733);
    const KL = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function cL(FF) {
      let [LF, yF] = FF;
      return [-yF, LF]
    }

    function mL(FF, LF) {
      return FF[0] === LF[0] && FF[1] === LF[1]
    }

    function hL(FF, LF) {
      return FF[0] * LF[0] + FF[1] * LF[1] === 0
    }
    const zL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var BL = yF(9762);

    function oL(FF, LF, yF, EF, VF) {
      return LF < BL.n || LF >= BL.n + BL.q || Math.floor(FF / BL.t) === Math.floor(EF / BL.t) && Math.floor(yF / BL.t) === Math.floor(VF / BL.t)
    }
    const sL = "Splitter",
      SL = "Sorting Gate",
      lL = new Set(BL.E),
      OL = new Set([...BL.E, "Belt Loader", "Fast Loader", SL]),
      jL = new Set(BL.s),
      YL = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function xL(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = mF.f[FF]) || void 0 === yF ? void 0 : yF.meta.rootName) && void 0 !== LF ? LF : ""
    }

    function TL(FF) {
      return xL(FF) === BL.f && (0, BL.P)(mF.f[FF].name)
    }
    var iL = yF(9730),
      dL = yF(9746);
    const Fy = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ly(FF) {
      var LF, yF;
      const EF = null === (LF = mF.f[FF]) || void 0 === LF ? void 0 : LF.meta;
      return (null === EF || void 0 === EF ? void 0 : EF.rootName) !== dL.k ? null : {
        rot: null !== (yF = EF.rot) && void 0 !== yF ? yF : 1,
        half: (0, dL.f)(EF.rootName, EF.metaStr)
      }
    }

    function yy(FF, LF, yF, EF) {
      return Ly(FF(LF, yF, EF))
    }

    function Ey(FF, LF) {
      return null !== LF ? (0, dL.b)(dL.k, FF, LF) : 1 === FF ? dL.k : `${dL.k}|meta|rot${FF}`
    }

    function Vy(FF, LF, yF, EF, VF) {
      let {
        rot: UF,
        half: ZF
      } = VF;
      const [pF, uF] = (0, dL.i)(UF, ZF), HF = yy(FF, LF + pF, yF, EF + uF);
      return null !== HF && HF.rot === UF && HF.half === dL.m[ZF]
    }

    function Uy(FF, LF, yF, EF, VF) {
      return null === VF.half || !Vy(FF, LF, yF, EF, VF)
    }
    var Zy = yF(9793),
      py = yF(65262),
      uy = yF(9796);
    const Hy = [0, 1, 4, 5];

    function Ny(FF, LF, yF, EF) {
      return 0 !== LF && (yF ? function(FF, LF) {
        return LF === uy.k || void 0 === (0, py.n)(FF) || (0, py.b)(FF) === (0, uy.H)(LF)
      }(FF, LF) : !EF || void 0 === (0, py.n)(FF) || LF === uy.k)
    }

    function ry(FF, LF, yF, EF, VF, UF) {
      const ZF = (0, py.b)(VF);
      if (ZF === UF) return VF;
      let pF = ZF;
      return Zy.g.forEach(((UF, ZF) => {
        let [uF, HF, NF] = UF;
        if (0 === (pF & 1 << ZF)) return;
        const rF = FF(LF + uF, yF + HF, EF + NF);
        (0, py.s)(rF, VF) || function(FF, LF, yF) {
          const EF = (0, py.j)(FF);
          return 0 === (uy.m & 1 << yF) && void 0 !== EF && (0, py.j)(LF) === EF && 0 !== ((0, py.g)(LF) & 1 << (0, Zy.m)(yF))
        }(VF, rF, ZF) || (pF &= ~(1 << ZF))
      })), pF === ZF ? VF : (0, py.p)(VF, pF)
    }
    var Ay = yF(65499),
      Cy = yF(6222);

    function Jy(FF) {
      const LF = mF.f[FF];
      if (void 0 === LF || 0 === FF) return null;
      const {
        rootName: yF,
        rot: EF,
        open: VF,
        metaStr: UF
      } = LF.meta;
      return "door" !== mF.f[yF].model || yF.startsWith("_") || null === EF || null === VF ? null : {
        root: yF,
        rot: EF,
        open: VF,
        hingeRight: (0, Cy.f)(UF)
      }
    }

    function Gy(FF) {
      let {
        root: LF,
        rot: yF,
        open: EF,
        hingeRight: VF
      } = FF;
      return VF ? (0, mF.i)((0, Cy.m)(LF, yF, EF)) : 1 !== yF || EF ? (0, mF.i)(`${LF}|meta|rot${yF}|${EF?"open":"closed"}`) : (0, mF.i)(LF)
    }
    const ey = [new class {
      constructor() {
        this.reshapeOffsets = zL
      }
      handles(FF) {
        var LF;
        return "Stairs" === (null === (LF = mF.f[FF]) || void 0 === LF ? void 0 : LF.model)
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, LF, yF, EF, VF) {
        const UF = this.stairsOf(VF),
          ZF = this.cornerAt(FF, LF, yF, EF, UF),
          pF = UF.half === WL.b.top ? "top" : "bot";
        return (0, mF.i)(`${mF.f[VF].meta.rootName}|meta|rot${UF.rot}|${pF}${null===ZF?"":`|${ZF}`}`)
      }
      stairsOf(FF) {
        const {
          rot: LF,
          halfblockPlacement: yF
        } = mF.f[FF].meta;
        return {
          rot: LF,
          half: yF
        }
      }
      stairsAt(FF, LF, yF, EF) {
        const VF = FF(LF, yF, EF);
        return this.handles(VF) ? this.stairsOf(VF) : null
      }
      cornerAt(FF, LF, yF, EF, VF) {
        let {
          rot: UF,
          half: ZF
        } = VF;
        const pF = KL[UF],
          uF = VF => {
            let [pF, uF] = VF;
            const HF = this.stairsAt(FF, LF + pF, yF, EF + uF);
            return null !== HF && HF.rot === UF && HF.half === ZF
          },
          HF = this.stairsAt(FF, LF + pF[0], yF, EF + pF[1]);
        if (null !== HF && HF.half === ZF) {
          const FF = KL[HF.rot];
          if (hL(pF, FF) && !uF([-FF[0], -FF[1]])) return mL(FF, cL(pF)) ? "outerLeft" : "outerRight"
        }
        const NF = this.stairsAt(FF, LF - pF[0], yF, EF - pF[1]);
        if (null !== NF && NF.half === ZF) {
          const FF = KL[NF.rot];
          if (hL(pF, FF) && !uF(FF)) return mL(FF, cL(pF)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = nL, this.rootIds = new Set(PL.e.map((FF => (0, mF.i)(FF))))
      }
      handles(FF) {
        var LF;
        const yF = null === (LF = mF.f[FF]) || void 0 === LF ? void 0 : LF.meta;
        return void 0 !== yF && this.rootIds.has(yF.rootId)
      }
      affects(FF) {
        return this.handles(FF)
      }
      placedBy(FF) {
        return mF.f[FF].meta.rootName === PL.i ? null : PL.i
      }
      shape(FF, LF, yF, EF, VF) {
        const {
          rootId: UF,
          rootName: ZF,
          rot: pF
        } = mF.f[VF].meta;
        let uF = 0;
        return PL.r[pF].forEach(((VF, ZF) => {
          var HF;
          let [NF, rF, AF] = VF;
          const CF = null === (HF = mF.f[FF(LF + NF, yF + rF, EF + AF)]) || void 0 === HF ? void 0 : HF.meta;
          (null === CF || void 0 === CF ? void 0 : CF.rootId) === UF && CF.rot === pF && (uF |= 1 << ZF)
        })), (0, mF.i)((0, PL.c)(ZF, pF, uF))
      }
    }, ...IL.b.map((FF => new DL.c(FF))), new class {
      constructor() {
        this.reshapeOffsets = YL
      }
      handles(FF) {
        const LF = xL(FF);
        return lL.has(LF) || LF === BL.f
      }
      affects(FF) {
        const LF = xL(FF);
        return OL.has(LF) || jL.has(LF) || LF === sL || LF === BL.f || void 0 !== BL.c[LF]
      }
      shape(FF, LF, yF, EF, VF, UF) {
        const {
          rootName: ZF,
          rot: pF
        } = mF.f[VF].meta;
        return ZF === BL.f ? UF ? VF : function(FF, LF, yF, EF, VF) {
          const [UF, ZF] = BL.d[VF - 1];
          for (let pF = 1; pF <= BL.D; pF++) {
            const [uF, HF] = [LF - UF * pF, EF - ZF * pF], NF = FF(uF, yF, HF);
            if (xL(NF) === BL.f && mF.f[NF].meta.rot === VF && oL(LF, yF, EF, uF, HF)) return (0, mF.i)((0, BL.T)(VF, !TL(NF)))
          }
          return (0, mF.i)((0, BL.T)(VF, !1))
        }(FF, LF, yF, EF, pF) : (0, mF.i)((0, BL.F)(ZF, pF, function(FF, LF, yF, EF, VF) {
          const [UF, ZF] = BL.d[VF - 1], pF = (VF, UF) => function(FF, LF, yF) {
            var EF;
            const VF = null === (EF = mF.f[FF]) || void 0 === EF ? void 0 : EF.meta;
            if (!VF) return !1;
            const UF = VF.rootName,
              ZF = OL.has(UF) || TL(FF);
            if (!ZF && !jL.has(UF) && UF !== sL) return !1;
            const [pF, uF] = BL.d[VF.rot - 1];
            if (ZF && pF === -LF && uF === -yF) return !0;
            if (jL.has(UF)) return pF === LF && uF === yF;
            const HF = mF.f[FF].name;
            return (UF === sL ? (0, BL.R)(HF, pF, uF) : UF === SL ? [(0, BL.J)(HF, pF, uF)] : []).some((FF => {
              let [EF, VF] = FF;
              return EF === -LF && VF === -yF
            }))
          }(FF(LF + VF, yF, EF + UF), VF, UF), uF = FF(LF - UF, yF, EF - ZF), HF = xL(uF) === sL && mF.f[uF].meta.rot === VF, NF = 1 === BL.c[xL(FF(LF, yF - 1, EF))] || -1 === BL.c[xL(FF(LF, yF + 1, EF))];
          if (NF || HF || pF(-UF, -ZF)) return null;
          const rF = pF(-ZF, UF),
            AF = pF(ZF, -UF);
          if (rF === AF) return null;
          return rF ? "turnLeft" : "turnRight"
        }(FF, LF, yF, EF, pF)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Fy, this.rootId = (0, mF.i)(dL.k)
      }
      handles(FF) {
        var LF;
        return (null === (LF = mF.f[FF]) || void 0 === LF ? void 0 : LF.meta.rootId) === this.rootId
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = Ly(VF);
        return UF ? (0, mF.i)(Ey(pF.rot, this.reshapedHalf(FF, LF, yF, EF, pF))) : (0, mF.i)(Ey(pF.rot, ZF ? null : this.placedHalf(FF, LF, yF, EF, pF.rot)))
      }
      placedHalf(FF, LF, yF, EF, VF) {
        const [UF, ZF] = iL.d[VF];
        for (const [pF, uF] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const HF = LF + uF * UF,
            NF = EF + uF * ZF,
            rF = yy(FF, HF, yF, NF);
          if (null !== rF && rF.rot === VF && Uy(FF, HF, yF, NF, rF)) return pF
        }
        return null
      }
      reshapedHalf(FF, LF, yF, EF, VF) {
        if (null !== VF.half && Vy(FF, LF, yF, EF, VF)) return VF.half;
        for (const UF of ["right", "left"]) {
          const [ZF, pF] = (0, dL.i)(VF.rot, UF), uF = yy(FF, LF + ZF, yF, EF + pF);
          if (null !== uF && uF.rot === VF.rot && uF.half === dL.m[UF]) return UF
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Zy.g
      }
      handles(FF) {
        return void 0 !== (0, py.n)(FF) || 0 !== (0, py.c)(FF)
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = (0, py.c)(VF);
        if (Ny(VF, pF, UF, ZF)) return this.standingPane(FF, LF, yF, EF, VF, UF);
        const uF = 0 === pF ? Zy.c : (0, uy.H)(pF);
        return UF ? ry(FF, LF, yF, EF, VF, uF) : (0, py.p)(VF, ZF ? 0 : uF)
      }
      standingPane(FF, LF, yF, EF, VF, UF) {
        const ZF = (0, py.j)(VF);
        if (void 0 === ZF) return VF;
        const pF = void 0 === (0, py.n)(VF),
          uF = (0, py.c)(VF),
          HF = 0 === uF ? 0 : uF === uy.k ? (0, py.g)(VF) : (0, uy.C)(uF, 0),
          NF = function(FF, LF, yF, EF, VF, UF) {
            let ZF = 0;
            for (const pF of Hy) {
              const [uF, HF, NF] = Zy.g[pF], rF = FF(LF + uF, yF + HF, EF + NF), AF = (0, py.c)(rF);
              if (0 === AF || (0, py.j)(rF) !== VF) continue;
              const CF = 1 << (1 ^ pF),
                JF = AF === uy.k ? (0, py.g)(rF) : (0, uy.C)(AF, 0),
                GF = AF === uy.k || void 0 === (0, py.n)(rF) || 0 !== ((0, py.b)(rF) & CF),
                eF = AF !== uy.k || 0 !== (UF & 1 << pF);
              JF & CF && GF && eF && (ZF |= 1 << pF)
            }
            return ZF
          }(FF, LF, yF, EF, ZF, HF),
          {
            kind: rF,
            arms: AF
          } = (0, uy.P)(function(FF) {
            const LF = (0, py.c)(FF);
            if (0 !== LF) return LF === uy.k ? (0, uy.E)((0, py.g)(FF)) : LF
          }(VF), NF, function(FF) {
            return (0, py.c)(FF) === uy.k ? (0, py.g)(FF) : 0
          }(VF), function(FF, LF, yF, EF, VF) {
            let UF = 0;
            for (const ZF of Hy) {
              if (0 === (VF & 1 << ZF)) continue;
              const [pF, uF, HF] = Zy.g[ZF], NF = FF(LF + pF, yF + uF, EF + HF), rF = (0, py.c)(NF);
              0 !== rF && (0 === ((rF === uy.k ? (0, py.g)(NF) : (0, uy.C)(rF, 0)) & 1 << (1 ^ ZF)) && (UF |= 1 << ZF))
            }
            return UF
          }(FF, LF, yF, EF, HF)),
          CF = pF ? 0 : UF ? (0, py.b)(VF) & uy.m : uy.m;
        return rF === uy.k ? (0, py.l)(ZF, rF, AF | CF) : (0, py.l)(ZF, rF, pF ? 0 : AF | CF)
      }
    }, new Ay.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(FF) {
        return null !== Jy(FF)
      }
      affects() {
        return !1
      }
      shape(FF, LF, yF, EF, VF, UF, ZF) {
        const pF = Jy(VF);
        if (UF || null === pF) return VF;
        const [uF, HF] = iL.d[pF.rot], NF = Jy(FF(LF + uF, yF, EF + HF)), rF = !ZF && null !== NF && NF.root === pF.root && NF.rot === pF.rot && !NF.hingeRight;
        return Gy({
          ...pF,
          hingeRight: rF
        })
      }
    }];

    function by(FF) {
      for (const EF of ey) {
        var LF, yF;
        if (EF.handles(FF)) return null !== (LF = null === (yF = EF.placedBy) || void 0 === yF ? void 0 : yF.call(EF, FF)) && void 0 !== LF ? LF : null
      }
      return null
    }
    const vy = ["Chest", "Loot Chest", "Moonstone Chest"],
      Qy = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function My(FF) {
      return Qy.find((LF => LF.exactMatch ? FF === LF.name : FF.includes(LF.name)))
    }
    var wy = yF(42747),
      ay = yF(439),
      Ry = yF(54209);
    const qy = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      gy = [...wy.e.blockRemoveActionRoots, ...vy, ...PL.e, "Board", "Code Block", "Custom Lobby Block"],
      fy = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let ty = null;

    function Xy() {
      return ty ??= function() {
        const FF = ky(),
          LF = Math.max(...FF.map((FF => mF.f[FF].id))) + 1,
          yF = new Int32Array(LF),
          EF = new Int32Array(LF),
          VF = new Uint8Array(LF).fill(1),
          UF = new Uint8Array(LF),
          ZF = new Uint8Array(LF),
          pF = new Array(LF).fill("Air"),
          uF = new Map,
          HF = FF => {
            let LF = uF.get(FF);
            return void 0 === LF && (LF = uF.size + 1, uF.set(FF, LF)), LF
          },
          NF = new Set(gy);
        for (const AF of FF) {
          var rF;
          const {
            id: FF,
            meta: LF,
            altActionable: uF,
            canBePlacedOver: CF
          } = mF.f[AF];
          yF[FF] = HF(Py(AF));
          const JF = LF.stairsCorner;
          if (null === JF) EF[FF] = yF[FF];
          else {
            const yF = JF.endsWith("Right");
            EF[FF] = HF(`${LF.rootName}|rot${yF?LF.rot%4+1:LF.rot}|${LF.halfblockPlacement}|${JF.replace("Right","Left")}`)
          }
          VF[FF] = CF ? 1 : 0, UF[FF] = uF || null !== LF.open || AF in Ry.c || NF.has(LF.rootName) || void 0 !== My(LF.rootName) ? 1 : 0;
          const {
            rootName: GF
          } = LF;
          ZF[FF] = null !== LF.open || vy.includes(GF) || GF.includes("Bookshelf") || GF.includes("Mailbox") ? 1 : 0, pF[FF] = null !== (rF = by(FF)) && void 0 !== rF ? rF : GF
        }
        return {
          kinds: yF,
          shapes: EF,
          empty: VF,
          inUse: UF,
          ownAltActionMessage: ZF,
          placingItems: pF
        }
      }(), ty
    }

    function ky() {
      return Object.keys(mF.f).filter((FF => mF.f[FF].name === FF))
    }

    function Py(FF) {
      var LF;
      const yF = mF.f[FF],
        {
          rootName: EF,
          rot: VF
        } = yF.meta;
      if (void 0 !== (0, py.n)(yF.id) || 0 !== (0, py.c)(yF.id)) return EF;
      const [, ...UF] = (null !== (LF = yF.rootMetaDesc) && void 0 !== LF ? LF : FF).split("|"), ZF = UF.filter((FF => !("meta" === FF || fy.test(FF) || (0, IL.o)(yF) && /^[nesw]+$/.test(FF) || PL.e.includes(EF) && /^[lrud]+$/.test(FF) || ay.t.includes(EF) && /^(left|right)$/.test(FF))));
      return [EF, ...ZF].map((FF => "fenceGate" === yF.model && FF === `rot${VF}` ? "rot" + ((VF - 1) % 2 + 1) : FF)).join("|")
    }

    function ny(FF, LF) {
      const {
        kinds: yF,
        shapes: EF
      } = Xy();
      return yF[FF] === yF[LF] || EF[FF] === EF[LF]
    }

    function Iy(FF) {
      return 1 === Xy().empty[FF]
    }

    function Dy(FF) {
      return Xy().placingItems[FF]
    }

    function Wy(FF) {
      return qy.get(mF.f[FF].meta.rootName)
    }
    var Ky = yF(65836),
      cy = yF(870);
    class my {
      constructor(FF) {
        this.api = FF, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(FF) {
        const LF = cy.g.qr;
        this.chunks = [];
        for (let yF = 0; yF < FF.length; yF += 3) {
          const EF = Math.floor(FF[yF] / LF),
            VF = Math.floor(FF[yF + 1] / LF),
            UF = Math.floor(FF[yF + 2] / LF);
          this.watches(EF, VF, UF) || this.chunks.push(EF, VF, UF)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const FF = performance.now();
        if (FF - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = FF;
        let LF = !1;
        for (let yF = 0; yF < this.chunks.length; yF += 3) {
          const FF = this.api.getChunkVersion(this.chunks[yF], this.chunks[yF + 1], this.chunks[yF + 2]);
          this.versions[yF / 3] !== FF && (this.versions[yF / 3] = FF, LF = !0)
        }
        return LF
      }
      watches(FF, LF, yF) {
        for (let EF = 0; EF < this.chunks.length; EF += 3)
          if (this.chunks[EF] === FF && this.chunks[EF + 1] === LF && this.chunks[EF + 2] === yF) return !0;
        return !1
      }
    }
    var hy = yF(65830);

    function zy(FF, LF, yF, EF, VF) {
      if (!FF.isBlockInLoadedChunk(LF, EF - 6, yF) || !FF.isBlockInLoadedChunk(LF, EF + 6 + VF, yF) || !FF.canModifyBlockAt(LF, EF, yF)) return NaN;
      let UF = EF - 1;
      if (0 !== FF.getBlockId(LF, UF, yF)) {
        for (; UF < EF + 6 && 0 !== FF.getBlockId(LF, UF + 1, yF);) UF++;
        return UF
      }
      for (; UF > EF - 6;)
        if (UF--, 0 !== FF.getBlockId(LF, UF, yF)) return UF;
      return NaN
    }

    function By(FF, LF, yF, EF, VF) {
      let UF = 0;
      for (let ZF = EF + 1; ZF <= EF + VF; ZF++) 0 !== FF.getBlockId(LF, ZF, yF) && UF++;
      return UF
    }

    function oy(FF) {
      const LF = new Map;
      for (const ZF of FF) {
        var yF;
        if (Number.isNaN(ZF)) return null;
        LF.set(ZF, (null !== (yF = LF.get(ZF)) && void 0 !== yF ? yF : 0) + 1)
      }
      let EF = NaN,
        VF = 0;
      for (const [ZF, pF] of LF)(pF > VF || pF === VF && ZF < EF) && (EF = ZF, VF = pF);
      let UF = 0;
      for (const ZF of FF) UF += Math.abs(ZF - EF);
      return UF
    }

    function sy(FF, LF, yF, EF) {
      const {
        eye: VF,
        forward: UF,
        tanHalfFovX: ZF,
        tanHalfFovY: pF
      } = FF, [uF, HF] = function(FF) {
        let [LF, yF, EF] = FF;
        const VF = Math.hypot(LF, EF),
          [UF, ZF] = [EF / VF, -LF / VF];
        return [
          [UF, 0, ZF],
          [yF * ZF, EF * UF - LF * ZF, -yF * UF]
        ]
      }(UF), [NF, rF] = [LF * ZF, yF * pF], AF = UF[0] + NF * uF[0] + rF * HF[0], CF = UF[1] + rF * HF[1], JF = UF[2] + NF * uF[2] + rF * HF[2], GF = (EF - VF[1]) / CF;
      return GF > 0 && GF < 1 / 0 ? [VF[0] + GF * AF, VF[2] + GF * JF] : null
    }
    const Sy = "plotsBlueprintPlacementChanged",
      ly = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Oy {
      constructor(FF, LF) {
        this.api = FF, this.localPlayerId = LF, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = FF => {
          var LF, yF, EF, UF;
          const ZF = null !== (LF = null === (yF = this.placing) || void 0 === yF ? void 0 : yF.rotation) && void 0 !== LF ? LF : 0,
            {
              size: pF
            } = UL(FF, ZF),
            uF = this.api.YM(this.localPlayerId),
            [HF, NF] = null !== (EF = null !== (UF = function(FF, LF, yF, EF) {
              const [VF, UF, ZF] = LF, [pF, uF, HF] = [Math.floor(yF[0]), Math.floor(yF[1]), Math.floor(yF[2])], NF = 6 + Math.max(VF, ZF) / 2, [rF, AF] = [Math.ceil(NF + VF / 2), Math.ceil(NF + ZF / 2)], [CF, JF] = [pF - rF, HF - AF], [GF, eF] = [2 * rF + 1, 2 * AF + 1], bF = new Float64Array(GF * eF), vF = new Uint16Array(GF * eF);
              for (let RF = 0; RF < GF; RF++)
                for (let LF = 0; LF < eF; LF++) {
                  const yF = zy(FF, CF + RF, JF + LF, uF, UF);
                  bF[RF * eF + LF] = yF, Number.isNaN(yF) || (vF[RF * eF + LF] = By(FF, CF + RF, JF + LF, yF, UF))
                }
              const QF = Math.hypot(EF[0], EF[2]),
                MF = [];
              let wF = null,
                aF = 1 / 0;
              for (let RF = 0; RF + VF <= GF; RF++)
                for (let FF = 0; FF + ZF <= eF; FF++) {
                  const [LF, UF] = [CF + RF, JF + FF], [uF, rF] = [LF + VF / 2 - yF[0], UF + ZF / 2 - yF[2]], AF = Math.hypot(uF, rF);
                  if (AF > NF || pF >= LF - 2 && pF < LF + VF + 2 && HF >= UF - 2 && HF < UF + ZF + 2) continue;
                  MF.length = 0;
                  let GF = 0;
                  for (let yF = 0; yF < VF; yF++)
                    for (let LF = 0; LF < ZF; LF++) MF.push(bF[(RF + yF) * eF + FF + LF]), GF += vF[(RF + yF) * eF + FF + LF];
                  const qF = oy(MF);
                  if (null === qF) continue;
                  const gF = AF + 3 * (qF + GF) + (1 - (0 === QF ? 1 : (uF * EF[0] + rF * EF[2]) / (AF * QF))) / 2 * 6;
                  gF < aF && (aF = gF, wF = [LF, UF])
                }
              return wF
            }(this.api, pF, uF, this.camera.forward)) && void 0 !== UF ? UF : this.cornerOnTarget(pF)) && void 0 !== EF ? EF : [Math.floor(uF[0]) + 2, Math.floor(uF[2])];
          this.placing = {
            id: FF,
            rotation: ZF,
            corner: [HF, this.playerLevel(), NF],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(VF, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: FF,
            rotation: LF,
            corner: yF
          } = this.placing, VF = EF[(EF.indexOf(LF) + 1) % EF.length], [UF, , ZF] = UL(FF, LF).size, [pF, , uF] = UL(FF, VF).size;
          this.moveTo(yF[0] + Math.floor(UF / 2) - Math.floor(pF / 2), yF[2] + Math.floor(ZF / 2) - Math.floor(uF / 2), VF)
        }, this.hoverAt = (FF, LF) => {
          this.placing.hover = [FF, LF], this.moveCentreTo(this.camera, FF, LF)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (FF, LF) => {
          const yF = this.placing,
            {
              eye: EF,
              forward: VF,
              tanHalfFovX: UF,
              tanHalfFovY: ZF
            } = this.camera,
            pF = {
              eye: [EF[0], EF[1], EF[2]],
              forward: [VF[0], VF[1], VF[2]],
              tanHalfFovX: UF,
              tanHalfFovY: ZF
            },
            uF = yF.corner[1],
            HF = sy(pF, FF, LF, uF);
          yF.hover = null, yF.drag = HF && {
            view: pF,
            ground: HF,
            corner: [yF.corner[0], yF.corner[2]],
            level: uF
          }
        }, this.dragTo = (FF, LF) => {
          const yF = this.placing.drag,
            EF = yF && sy(yF.view, FF, LF, yF.level);
          null !== yF && null !== EF && this.moveTo(yF.corner[0] + Math.round(EF[0] - yF.ground[0]), yF.corner[1] + Math.round(EF[1] - yF.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const FF = this.view;
          FF.waiting || (FF.blocked ? this.Hr({
            ...FF,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const FF = this.placing,
            {
              id: LF,
              rotation: yF,
              corner: EF
            } = FF;
          this.api.sendMessageToServer(VF, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: LF,
            plotsCornerX: EF[0],
            plotsCornerY: EF[1],
            plotsCornerZ: EF[2],
            plotsRotation: yF
          }), FF.sent = {
            atMs: performance.now(),
            corner: [...EF],
            rotation: yF,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(VF, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new my(FF), this.meshes = new hy.m(FF)
      }
      getView() {
        return this.view
      }
      Kr() {
        const FF = this.placing;
        null !== FF && (null !== FF.sent && !FF.sent.timedOut && performance.now() - FF.sent.atMs > kL.c ? (FF.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(FF) || this.chunkWatch.changed() || this.view.settled !== jy(FF, this.view.blocked)) && this.update())
      }
      afterRender(FF) {
        ! function(FF, LF) {
          for (let yF = 0; yF < 3; yF++) LF.eye[yF] = FF.cameraPosition[yF], LF.forward[yF] = FF.cameraDirection[yF];
          LF.tanHalfFovX = FF.tanHalfFovX, LF.tanHalfFovY = FF.tanHalfFovY
        }(FF, this.camera);
        const LF = this.placing;
        null !== LF && null !== LF.hover && this.moveCentreTo(this.camera, LF.hover[0], LF.hover[1])
      }
      Ir(FF) {
        const LF = this.placing;
        if (null === LF || null === LF.sent || "active" !== FF[0]) return;
        const {
          sent: yF
        } = LF, [, EF, VF, UF, ZF, pF, uF] = FF;
        VF && EF === LF.id && uF === yF.rotation && UF === yF.corner[0] && ZF === yF.corner[1] && pF === yF.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(FF) {
        let [LF, , yF] = FF;
        const EF = this.api.getTargetedBlock();
        if (null === EF) return null;
        const [VF, , UF] = EF.position;
        return [VF - Math.floor(LF / 2), UF - Math.floor(yF / 2)]
      }
      playerLevel() {
        var FF;
        const [LF, yF, EF] = this.api.YM(this.localPlayerId);
        if (null !== (FF = this.api.getLocalPlayerMovement()) && void 0 !== FF && FF.onGround) return Math.ceil(yF - .01);
        const [VF, UF, ZF] = [Math.floor(LF), Math.floor(yF), Math.floor(EF)];
        for (let pF = UF; pF >= UF - 2; pF--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(VF, pF, ZF))) return pF + 1;
        return UF
      }
      followPlayerLevel(FF) {
        if (Yy(FF)) return !1;
        const LF = this.playerLevel();
        return LF !== FF.corner[1] && (FF.corner[1] = LF, !0)
      }
      moveCentreTo(FF, LF, yF) {
        const EF = this.placing,
          VF = sy(FF, LF, yF, EF.corner[1]);
        if (null !== VF) {
          const [FF, , LF] = UL(EF.id, EF.rotation).size;
          this.moveTo(Math.round(VF[0] - FF / 2), Math.round(VF[1] - LF / 2))
        }
      }
      moveTo(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const EF = this.placing;
        if (Yy(EF)) return;
        const [VF, UF, ZF] = EF.corner;
        if (this.centreOnPlot(VF, ZF) && !this.centreOnPlot(FF, LF, yF))
          if (this.centreOnPlot(FF, ZF, yF)) LF = ZF;
          else {
            if (!this.centreOnPlot(VF, LF, yF)) return;
            FF = VF
          } FF === VF && LF === ZF && yF === EF.rotation || (EF.rotation = yF, EF.corner = [FF, UF, LF], EF.moved = !0, EF.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: EF,
          corner: VF
        } = this.placing, [UF, , ZF] = UL(EF, yF).size;
        return this.api.canModifyBlockAt(FF + Math.floor(UF / 2), VF[1], LF + Math.floor(ZF / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Hr(null)
      }
      update() {
        const {
          id: FF,
          rotation: LF,
          corner: yF,
          refusals: EF
        } = this.placing, VF = new hy.l, UF = [];
        let ZF = !1,
          pF = 0;
        for (const {
            offset: rF,
            block: AF
          }
          of UL(FF, LF).cells) {
          const [FF, LF, EF] = [yF[0] + rF[0], yF[1] + rF[1], yF[2] + rF[2]];
          UF.push(FF, LF, EF);
          const uF = !this.api.canModifyBlockAt(FF, LF, EF),
            HF = this.api.getBlockId(FF, LF, EF),
            NF = !Iy(HF) && !ny(this.api.blockNameToBlockId(AF), HF);
          ZF ||= uF, pF += NF ? 1 : 0, uF || NF ? VF.add(FF, LF, EF, hy.f, hy.d) : VF.add(FF, LF, EF, Wy(AF), ly, (0, Ky.h)(AF))
        }
        this.chunkWatch.watch(UF), this.meshes.show(VF.toArray());
        const uF = this.view,
          HF = Yy(this.placing),
          NF = jy(this.placing, ZF);
        (null === uF || void 0 === uF ? void 0 : uF.id) === FF && uF.blocked === ZF && uF.toClear === pF && uF.waiting === HF && uF.refusals === EF && uF.settled === NF || this.Hr({
          id: FF,
          blocked: ZF,
          toClear: pF,
          waiting: HF,
          refusals: EF,
          settled: NF
        })
      }
      Hr(FF) {
        this.view = FF, RF.j.Hr(Sy, FF, !0)
      }
    }

    function jy(FF, LF) {
      let {
        moved: yF,
        stillSinceMs: EF
      } = FF;
      return !LF && performance.now() - EF >= (yF ? 1500 : 6e3)
    }

    function Yy(FF) {
      let {
        sent: LF
      } = FF;
      return null !== LF && !LF.timedOut
    }
    var xy = yF(6981);
    class Ty {
      constructor(FF) {
        this.placement = FF, this.press = null
      }
      down(FF) {
        if (null !== this.press) return !1;
        const {
          id: LF,
          mouse: yF,
          x: EF,
          y: VF,
          atMs: UF
        } = FF;
        return this.press = {
          id: LF,
          mouse: yF,
          x: EF,
          y: VF,
          atMs: UF,
          moved: !1
        }, yF || this.placement.beginDrag(FF.ndcX, FF.ndcY), !0
      }
      move(FF) {
        const LF = this.press;
        null !== LF && LF.id === FF.id && (LF.moved ||= Math.hypot(FF.x - LF.x, FF.y - LF.y) > 8), FF.mouse ? this.placement.hoverAt(FF.ndcX, FF.ndcY) : (null === LF || void 0 === LF ? void 0 : LF.id) === FF.id && this.placement.dragTo(FF.ndcX, FF.ndcY)
      }
      up(FF) {
        const LF = this.press;
        (null === LF || void 0 === LF ? void 0 : LF.id) === FF.id && (this.move(FF), this.end(), !LF.moved && (LF.mouse || FF.atMs - LF.atMs <= 250) && this.placement.tap())
      }
      cancel(FF) {
        var LF;
        (null === (LF = this.press) || void 0 === LF ? void 0 : LF.id) === FF && this.end()
      }
      leave(FF) {
        let {
          id: LF,
          mouse: yF
        } = FF;
        yF && this.placement.endHover(), this.cancel(LF)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const iy = "PlotsPlacementLayer";

    function dy(FF) {
      let {
        placement: LF
      } = FF;
      return null === (0, uF.g)(Sy, LF.getView()) ? null : (0, WF.jsx)(FE, {
        placement: LF
      })
    }

    function FE(FF) {
      let {
        placement: LF
      } = FF;
      (0, xy.c)(!0, !0, iy);
      const yF = (0, UF.useMemo)((() => new Ty(LF)), [LF]);
      return (0, WF.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: FF => {
          "mouse" === FF.pointerType && 0 !== FF.button || !yF.down(LE(FF)) || FF.currentTarget.setPointerCapture(FF.pointerId)
        },
        onPointerMove: FF => {
          yF.move(LE(FF))
        },
        onPointerUp: FF => {
          yF.up(LE(FF))
        },
        onPointerCancel: FF => {
          yF.cancel(FF.pointerId)
        },
        onLostPointerCapture: FF => {
          yF.cancel(FF.pointerId)
        },
        onPointerLeave: FF => {
          yF.leave(LE(FF))
        },
        "aria-hidden": !0
      })
    }

    function LE(FF) {
      const {
        left: LF,
        top: yF,
        width: EF,
        height: VF
      } = FF.currentTarget.getBoundingClientRect();
      return {
        id: FF.pointerId,
        mouse: "mouse" === FF.pointerType,
        x: FF.clientX,
        y: FF.clientY,
        ndcX: (FF.clientX - LF) / EF * 2 - 1,
        ndcY: 1 - (FF.clientY - yF) / VF * 2,
        atMs: FF.timeStamp
      }
    }

    function yE() {
      return (0, tL.r)().some((FF => FF !== tL.e && FF !== iy))
    }
    const EE = 2500;

    function VE(FF) {
      let {
        hud: LF,
        guide: yF,
        tracker: EF,
        placement: VF,
        children: ZF
      } = FF;
      const {
        t: rF
      } = (0, NF.H)(), {
        isTouchScreen: AF
      } = (0, pF.k)(["isTouchScreen"]), CF = (0, uF.g)(rL, LF.getGuide()), JF = (0, uF.g)(NL, LF.getPlot()), GF = (0, uF.g)(ZL, EF.get()), eF = function(FF) {
        const {
          loadingOverlayVisible: LF
        } = (0, pF.k)(["loadingOverlayVisible"]), yF = (0, gL.l)(), EF = (0, XL.c)(), [VF, ZF] = (0, UF.useState)(yE);
        (0, UF.useEffect)((() => {
          const FF = () => {
            ZF(yE())
          };
          FF();
          const LF = (0, tL.o)(FF),
            yF = (0, tL.m)(FF);
          return () => {
            LF(), yF()
          }
        }), []);
        const HF = (0, uF.g)(Sy, FF.getView()),
          NF = "clientGame" === (0, fL.w)(yF);
        return {
          hudHidden: EF || LF,
          journalOpen: NF,
          covered: VF || yF.length > 0 && !NF,
          placing: null === HF ? null : HF.settled ? "placeBuild" : "placeSpot"
        }
      }(VF), bF = function(FF, LF, yF) {
        return "none" === FF[0] || yF.hudHidden || yF.journalOpen || yF.covered ? null : null !== yF.placing ? yF.placing : null !== LF ? "build" : "choose" === FF[1] ? "openJournal" : null
      }(CF, null === GF ? null : GF.id, eF), vF = function() {
        const [FF, LF] = (0, UF.useState)(null), [yF, EF] = (0, UF.useState)(!1);
        return (0, uF.f)(AL, (() => {
          LF(performance.now())
        })), (0, UF.useEffect)((() => {
          if (null === FF) return;
          const LF = window.setTimeout((() => {
              EF(!0)
            }), EE),
            yF = window.setTimeout((() => {
              EF(!1)
            }), 7500);
          return () => {
            window.clearTimeout(LF), window.clearTimeout(yF)
          }
        }), [FF]), yF
      }() && !eF.hudHidden && !eF.covered && !eF.journalOpen && null === eF.placing, [QF, MF] = (0, UF.useState)(!1);
      (0, UF.useEffect)((() => {
        eF.journalOpen && MF(!0)
      }), [eF.journalOpen]);
      const [wF, RF] = (0, UF.useState)(null), [qF, gF] = (0, UF.useState)(null), [fF, tF] = (0, UF.useState)(null), XF = (0, UF.useMemo)((() => ({
        hint: bF,
        journalRef: RF,
        placementCardRef: gF,
        buildRef: tF
      })), [bF]), kF = "plot" === JF[0] && "own" === JF[5], PF = AF && !QF && kF ? {
        onSkip: yF.skip
      } : null;
      return (0, WF.jsxs)(aF.Provider, {
        value: XF,
        children: [ZF, "openJournal" === bF && null !== wF && (0, WF.jsx)(QL, {
          target: wF,
          placement: "left",
          spotlight: PF,
          children: AF ? rF("plotsGame:guideOpenJournal") : rF("plotsGame:guideOpenJournalKeys", {
            key: (0, HF.n)(KF)
          })
        }), "placeSpot" === bF && null !== qF && (0, WF.jsxs)(WF.Fragment, {
          children: [AF && (0, WF.jsx)(qL, {}), (0, WF.jsx)(QL, {
            target: qF,
            placement: "top",
            children: rF(AF ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === bF && null !== fF && null !== qF && (0, WF.jsx)(QL, {
          target: AF ? fF : qF,
          placement: "top",
          children: rF(AF ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === bF && null !== GF && (0, WF.jsx)(aL, {
          progress: GF,
          guide: yF
        }), vF && null !== wF && (0, WF.jsx)(QL, {
          target: wF,
          placement: "left",
          children: rF("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var UE = yF(65466),
      ZE = yF(65473);
    class pE {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.nextCell = yF, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = FF => {
          this.hand = FF
        }
      }
      afterRender(FF) {
        const LF = this.hand;
        if (null === LF) return;
        const yF = this.nextCell.get();
        if (null === yF) return void(0, UE.d)(LF, !0);
        const EF = (0, ZE.e)(LF, FF, this.api.getPositionView(this.localPlayerId), yF, 1, 40);
        null !== EF && (0, UE.b)(LF, Math.round(100 * EF.x) / 100, Math.round(100 * EF.y) / 100)
      }
    }
    var uE = yF(1936),
      HE = yF(6983),
      NE = yF(1078);
    const rE = {
        farm_hut: yF.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: yF.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: yF.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: yF.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: yF.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: yF.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: yF.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: yF.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: yF.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: yF.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: yF.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: yF.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      AE = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      CE = ["market_stand", "rusticHome_tent", "farm_hut"].map((FF => ({
        id: FF,
        blocks: UL(FF, 0).cells.length
      }))).sort(((FF, LF) => FF.blocks - LF.blocks)).map(((FF, LF) => ({
        ...FF,
        effortKey: AE[LF]
      })));

    function JE(FF) {
      let {
        onBuild: LF
      } = FF;
      const {
        t: yF
      } = (0, NF.H)();
      return (0, WF.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, WF.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, WF.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: yF("plotsGame:guidePickTitle")
          }), (0, WF.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, WF.jsx)("img", {
              src: GL,
              alt: "",
              draggable: !1
            }), yF("plotsGame:guidePickNote")]
          }), (0, WF.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: CE.map((FF => {
              let {
                id: EF,
                blocks: VF,
                effortKey: UF
              } = FF;
              return (0, WF.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, WF.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    LF(EF)
                  },
                  children: (0, WF.jsx)("img", {
                    src: rE[EF],
                    alt: "",
                    draggable: !1
                  })
                }), (0, WF.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, WF.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, WF.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: yF(tF(EF).displayName.translationKey)
                    }), (0, WF.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: yF(UF)
                    }), (0, WF.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: yF("plotsGame:journalBlocks", {
                        blocks: String(VF)
                      })
                    })]
                  }), (0, WF.jsx)(uE.i, {
                    onClick: () => {
                      LF(EF)
                    },
                    children: yF("plotsGame:placementBuild")
                  })]
                })]
              }, EF)
            }))
          })]
        })
      })
    }

    function GE(FF) {
      let {
        direction: LF,
        disabled: yF,
        onTurn: EF
      } = FF;
      const {
        t: VF
      } = (0, NF.H)();
      return (0, WF.jsx)("div", {
        className: AF()("PlotsJournalArrow", LF),
        children: (0, WF.jsx)(uE.d, {
          disabled: yF,
          ariaLabel: VF("Forward" === LF ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            EF(LF)
          },
          children: (0, WF.jsx)(eF.b, {
            name: "angle-up"
          })
        })
      })
    }
    var eE = yF(5728);
    const bE = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function vE(FF) {
      let {
        page: LF,
        building: yF,
        onBuild: EF,
        onPutAway: VF
      } = FF;
      const {
        t: UF
      } = (0, NF.H)(), {
        displayName: ZF,
        tier: pF
      } = tF(LF.id), uF = UL(LF.id, 0).cells.length, HF = "locked" === LF.state, rF = yF ? uE.d : uE.i;
      return (0, WF.jsxs)("article", {
        className: AF()("PlotsJournalPage", {
          Locked: HF
        }),
        children: [(0, WF.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: UF(ZF.translationKey)
        }), (0, WF.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [UF(bE[pF]), " \xb7 ", UF("plotsGame:journalBlocks", {
            blocks: String(uF)
          })]
        }), (0, WF.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [fF.map((FF => (0, WF.jsx)("img", {
            className: AF()({
              Shown: FF === LF.id
            }),
            src: rE[FF],
            alt: "",
            draggable: !1
          }, FF))), "completed" === LF.state && (0, WF.jsx)("span", {
            className: "PlotsJournalStamp",
            children: UF("plotsGame:journalBuilt")
          }), HF && (0, WF.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, WF.jsx)(eF.b, {
              name: "lock"
            })
          })]
        }), null !== LF.note && (0, WF.jsx)("p", {
          className: "PlotsJournalNote",
          children: UF(LF.note)
        }), (0, WF.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === LF.state && (0, WF.jsx)("p", {
            className: "PlotsJournalHint",
            children: UF("plotsGame:journalLocked", {
              name: UF(tF(LF.unlockedBy).displayName.translationKey)
            })
          }), LF.active && (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: UF("plotsGame:journalBuilding")
            }), (0, WF.jsx)(uE.e, {
              onClick: VF,
              children: UF("plotsGame:journalPutAway")
            })]
          }), !HF && !LF.active && (0, WF.jsx)(rF, {
            onClick: () => {
              EF(LF.id)
            },
            children: UF("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function QE(FF) {
      let {
        className: LF,
        page: yF,
        hidden: EF,
        building: VF,
        journal: ZF
      } = FF;
      const pF = (0, UF.useRef)(null);
      return (0, eE.d)(pF, EF), (0, WF.jsxs)("div", {
        ref: pF,
        className: AF()("PlotsJournalSide", LF),
        children: [void 0 !== yF && (0, WF.jsx)(vE, {
          page: yF,
          building: VF,
          onBuild: ZF.build,
          onPutAway: ZF.putAway
        }), void 0 === yF && (0, WF.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var ME = yF(2589);

    function wE(FF) {
      return Math.cos((0, ME.h)(FF))
    }

    function aE(FF) {
      return (0, ME.t)(Math.acos(ay.b.clamp(FF, -1, 1)))
    }

    function RE(FF, LF, yF, EF, VF) {
      const UF = Math.abs(LF - FF),
        ZF = (0, ME.t)(VF / (yF * Math.abs(Math.sin((0, ME.h)(FF))))),
        pF = 450 * Math.min(1, UF / EF),
        uF = ZF > 0 ? 3 * UF / ZF : 1 / 0;
      return Math.round(Math.max(120, Math.min(pF, uF)))
    }
    class qE {
      constructor() {
        this.samples = []
      }
      add(FF, LF) {
        for (this.samples.push({
            x: FF,
            at: LF
          }); LF - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const FF = this.samples[0],
          LF = this.samples[this.samples.length - 1];
        return LF.at > FF.at ? (LF.x - FF.x) / (LF.at - FF.at) : 0
      }
    }
    var gE = yF(4492);

    function fE(FF) {
      return aE(new DOMMatrixReadOnly(getComputedStyle(FF).transform).m11)
    }

    function tE(FF, LF) {
      FF.style.transform = `rotateY(${-LF}deg)`, FF.classList.add("Turning")
    }

    function XE(FF, LF, yF) {
      const [EF, VF] = (0, UF.useState)(yF), ZF = (0, UF.useRef)(null), pF = (0, UF.useRef)(null), uF = (0, UF.useRef)({
        Forward: null,
        Back: null
      }), HF = LF ? 2 : 1, NF = LF ? 180 : 90, rF = EF - EF % HF, AF = rF > 0, CF = rF + HF < FF, JF = (0, UF.useCallback)((() => {
        const FF = pF.current;
        return null === FF ? rF : (pF.current = null, FF.animation.cancel(), (LF = uF.current[FF.direction]).style.transform = "", LF.classList.remove("Turning"), null === FF.next ? rF : (VF(FF.next), FF.next));
        var LF
      }), [rF]), GF = (0, UF.useCallback)(((FF, LF, yF, EF) => {
        const VF = uF.current[FF],
          UF = fE(VF),
          ZF = LF === ("Forward" === FF) ? NF : 0;
        tE(VF, ZF);
        const rF = VF.animate([{
          transform: `rotateY(${-UF}deg)`
        }, {
          transform: `rotateY(${-ZF}deg)`
        }], {
          duration: (0, gE.b)() ? 0 : RE(UF, ZF, VF.offsetWidth, NF, ZF > UF ? -yF : yF),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        pF.current = {
          direction: FF,
          animation: rF,
          next: LF ? EF + ("Forward" === FF ? HF : -HF) : null
        }, rF.onfinish = () => {
          var FF;
          (null === (FF = pF.current) || void 0 === FF ? void 0 : FF.animation) === rF && JF()
        }
      }), [HF, NF, JF]), eF = (0, UF.useCallback)((LF => {
        if (null !== ZF.current) return;
        const yF = JF();
        ("Forward" === LF ? yF + HF < FF : yF > 0) && GF(LF, !0, 0, yF)
      }), [JF, GF, HF, FF]);
      (0, UF.useEffect)((() => () => {
        var FF;
        null === (FF = pF.current) || void 0 === FF || FF.animation.cancel()
      }), []), (0, UF.useEffect)((() => {
        const FF = FF => {
          var LF;
          FF.pointerId !== (null === (LF = ZF.current) || void 0 === LF ? void 0 : LF.pointerId) || ZF.current.following || (ZF.current = null)
        };
        return window.addEventListener("pointerup", FF), () => {
          window.removeEventListener("pointerup", FF)
        }
      }), []);
      const bF = (FF, LF, yF) => {
          const EF = function(FF, LF, yF, EF) {
            return (FF < 0 ? yF : EF) ? ay.b.clampAbs(FF, LF) : Math.sign(FF) * LF * (1 - 1 / (.55 * Math.abs(FF) / LF + 1))
          }(FF.base + yF, HF * FF.width, CF, AF);
          return "Forward" === LF ? Math.min(EF, 0) : Math.max(EF, 0)
        },
        vF = (FF, LF) => {
          const yF = ZF.current;
          if (ZF.current = null, null === yF.direction) return;
          yF.speed.add(FF, LF);
          const EF = yF.speed.get(),
            VF = bF(yF, yF.direction, FF - yF.x);
          GF(yF.direction, null !== function(FF, LF, yF, EF, VF) {
            if (Math.abs(LF) >= .3 ? Math.sign(LF) !== Math.sign(FF) : Math.abs(FF) < .5 * yF) return null;
            const UF = FF < 0 ? "Forward" : "Back";
            return ("Forward" === UF ? EF : VF) ? UF : null
          }(VF, EF, HF * yF.width, CF, AF), EF, rF)
        },
        QF = {
          onPointerDown: FF => {
            var LF;
            if (!FF.isPrimary || 0 !== FF.button || null !== pF.current && null !== FF.target.closest("button")) return;
            const yF = new qE;
            yF.add(FF.clientX, FF.timeStamp);
            const EF = uF.current.Forward.offsetWidth,
              VF = pF.current;
            pF.current = null;
            let UF = 0;
            if (null !== VF) {
              const LF = uF.current[VF.direction],
                yF = fE(LF);
              VF.animation.cancel(), tE(LF, yF), UF = function(FF, LF, yF, EF) {
                return (FF < 0 ? yF : EF) ? FF : Math.sign(FF) * LF * (1 / (1 - Math.min(Math.abs(FF) / LF, .99)) - 1) / .55
              }(function(FF, LF, yF, EF) {
                return yF * (wE(LF) - wE("Forward" === FF ? 0 : EF))
              }(VF.direction, yF, EF, NF), HF * EF, CF, AF), FF.currentTarget.setPointerCapture(FF.pointerId)
            }
            ZF.current = {
              pointerId: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              base: UF,
              width: EF,
              following: null !== VF,
              direction: null !== (LF = null === VF || void 0 === VF ? void 0 : VF.direction) && void 0 !== LF ? LF : null,
              speed: yF
            }
          },
          onPointerMove: FF => {
            const LF = ZF.current;
            if (null === LF || FF.pointerId !== LF.pointerId) return;
            if (0 === FF.buttons) return void vF(FF.clientX, FF.timeStamp);
            const yF = FF.clientX - LF.x;
            !LF.following && function(FF, LF) {
              return Math.abs(FF) > 8 && Math.abs(FF) > Math.abs(LF)
            }(yF, FF.clientY - LF.y) && (LF.following = !0, LF.direction = yF < 0 ? "Forward" : "Back", FF.currentTarget.setPointerCapture(FF.pointerId)), null !== LF.direction && (LF.speed.add(FF.clientX, FF.timeStamp), tE(uF.current[LF.direction], function(FF, LF, yF, EF) {
              const VF = yF * wE("Forward" === FF ? 0 : EF) + LF;
              return ay.b.clamp(aE(VF / yF), 0, EF)
            }(LF.direction, bF(LF, LF.direction, yF), LF.width, NF)))
          },
          onPointerUp: FF => {
            var LF;
            FF.pointerId === (null === (LF = ZF.current) || void 0 === LF ? void 0 : LF.pointerId) && vF(FF.clientX, FF.timeStamp)
          },
          onPointerCancel: FF => {
            const LF = ZF.current;
            FF.pointerId === (null === LF || void 0 === LF ? void 0 : LF.pointerId) && (ZF.current = null, null !== LF.direction && GF(LF.direction, !1, 0, rF))
          }
        };
      return {
        first: rF,
        step: HF,
        canGoBack: AF,
        canGoForward: CF,
        turnPage: eF,
        leaves: uF,
        pagesHandlers: QF
      }
    }

    function kE(FF, LF) {
      return FF > LF && FF >= 600
    }

    function PE(FF) {
      let {
        journal: LF,
        hud: yF,
        guide: EF
      } = FF;
      const {
        t: VF
      } = (0, NF.H)(), pF = (0, uF.g)(IF, LF.getPages()), HF = (0, uF.g)(rL, yF.getGuide()), rF = pF.find((FF => FF.active)), CF = (JF = HF, GF = void 0 === rF ? null : rF.id, "active" === JF[0] && null === GF);
      var JF, GF;
      const eF = (0, NE.l)(kE),
        {
          first: bF,
          step: vF,
          canGoBack: wF,
          canGoForward: aF,
          turnPage: RF,
          leaves: qF,
          pagesHandlers: gF
        } = XE(pF.length, eF, (() => function(FF) {
          const LF = FF.findIndex((FF => FF.active));
          return -1 !== LF ? LF : Math.max(0, FF.findIndex((FF => "open" === FF.state)))
        }(pF)));
      (0, UF.useEffect)((() => {
        LF.onOpened()
      }), [LF]), (0, QF.c)((FF => !CF && ("ArrowLeft" === FF.code || "ArrowRight" === FF.code) && !(0, MF.isTypingInInput)()), (FF => {
        FF.stopPropagation(), RF("ArrowLeft" === FF.code ? "Back" : "Forward")
      }));
      const fF = void 0 !== rF,
        tF = (FF, yF, EF) => (0, WF.jsx)(QE, {
          className: FF,
          page: yF >= 0 && yF < pF.length ? pF[yF] : void 0,
          hidden: EF,
          building: fF,
          journal: LF
        });
      return (0, WF.jsx)(HE.c, {
        close: ZF.m,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, WF.jsxs)("section", {
          className: AF()("PlotsJournal", {
            Spread: eF
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": VF("plotsGame:journalTitle"),
          children: [(0, WF.jsx)(uE.h, {
            className: "PlotsJournalClose",
            onClick: ZF.m
          }), "active" === HF[0] && (0, WF.jsx)(vL, {
            className: "PlotsJournalGuideSkip",
            onSkip: EF.skip
          }), CF && (0, WF.jsx)(JE, {
            onBuild: LF.build
          }), !CF && (0, WF.jsx)(GE, {
            direction: "Back",
            disabled: !wF,
            onTurn: RF
          }), (0, WF.jsx)("div", {
            hidden: CF,
            className: "PlotsJournalBookPages",
            ...gF,
            children: (0, WF.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [eF && tF("Left", bF - 2, !0), tF("Right", bF + 2 * vF - 1, !0), (0, WF.jsxs)("div", {
                ref: FF => {
                  qF.current.Back = FF
                },
                className: "PlotsJournalLeaf Back",
                children: [tF("Recto", bF - 1, !0), eF && tF("Verso", bF, !1)]
              }), (0, WF.jsxs)("div", {
                ref: FF => {
                  qF.current.Forward = FF
                },
                className: "PlotsJournalLeaf Forward",
                children: [tF("Recto", bF + vF - 1, !1), eF && tF("Verso", bF + vF, !0)]
              })]
            })
          }), !CF && (0, WF.jsx)(GE, {
            direction: "Forward",
            disabled: !aF,
            onTurn: RF
          })]
        })
      })
    }

    function nE(FF, LF, yF, EF, VF) {
      const UF = Math.hypot(...LF.dir);
      if (!Number.isFinite(UF) || 0 === UF) return -1;
      const {
        from: ZF,
        reach: pF,
        solid: uF
      } = LF, HF = [LF.dir[0] / UF, LF.dir[1] / UF, LF.dir[2] / UF], NF = null === uF ? pF : Math.min(pF, function(FF, LF, yF) {
        const EF = IE(FF, LF, yF);
        if (EF !== 1 / 0) return EF;
        return (yF[0] + .5 - FF[0]) * LF[0] + (yF[1] + .5 - FF[1]) * LF[1] + (yF[2] + .5 - FF[2]) * LF[2]
      }(ZF, HF, uF) + .75);
      let rF = -1,
        AF = 1 / 0,
        CF = 1 / 0;
      for (let JF = 0; JF < FF.length; JF += 4) {
        const LF = [FF[JF], FF[JF + 1], FF[JF + 2]],
          UF = VF(JF) ? pF : NF;
        let uF = -1,
          GF = IE(ZF, HF, LF);
        if (GF > UF) {
          const FF = [LF[0] + .5 - ZF[0], LF[1] + .5 - ZF[1], LF[2] + .5 - ZF[2]];
          if (GF = FF[0] * HF[0] + FF[1] * HF[1] + FF[2] * HF[2], GF <= 0 || GF > UF) continue;
          if (uF = Math.hypot(FF[0] - GF * HF[0], FF[1] - GF * HF[1], FF[2] - GF * HF[2]), uF > .7 || !EF(JF)) continue
        }(uF < AF || uF === AF && GF < CF) && yF(JF) && (rF = JF, AF = uF, CF = GF)
      }
      return rF
    }

    function IE(FF, LF, yF) {
      let EF = 0,
        VF = 1 / 0;
      for (let UF = 0; UF < 3; UF++) {
        const ZF = yF[UF] - FF[UF];
        if (0 === LF[UF]) {
          if (ZF > 0 || ZF + 1 < 0) return 1 / 0;
          continue
        }
        const pF = ZF / LF[UF],
          uF = (ZF + 1) / LF[UF];
        EF = Math.max(EF, Math.min(pF, uF)), VF = Math.min(VF, Math.max(pF, uF))
      }
      return EF <= VF ? EF : 1 / 0
    }
    var DE = yF(42690),
      WE = yF(65278),
      KE = yF(65283);
    const cE = [1, 1, 1];
    class mE {
      constructor(FF) {
        this.api = FF, this.meshes = null, this.shown = null
      }
      show(FF) {
        if (!(0, DE.d)(FF, this.shown))
          if (this.shown = null === FF ? null : [FF[0], FF[1], FF[2]], null !== this.meshes)
            for (const LF of this.meshes) this.api.setGameMesh(LF, null === FF ? {
              visible: !1
            } : {
              anchor: FF,
              visible: !0
            });
          else if (null !== FF) {
          const LF = [WE.f, WE.f, WE.f, 0, 0, 0];
          this.meshes = [this.build([LF], WE.j, FF), this.build((0, WE.c)(), WE.o, FF)]
        }
      }
      dispose() {
        for (const LF of null !== (FF = this.meshes) && void 0 !== FF ? FF : []) {
          var FF;
          this.api.disposeGameMesh(LF)
        }
        this.meshes = null, this.shown = null
      }
      build(FF, LF, yF) {
        return (0, KE.q)(this.api, FF, {
          rgb: cE,
          alpha: LF,
          onTop: !0
        }, yF)
      }
    }

    function hE(FF, LF) {
      const yF = cy.g.jC / 2;
      return FF[0] < LF[0] + yF && FF[0] + 1 > LF[0] - yF && FF[1] < LF[1] + cy.g.YC && FF[1] + 1 > LF[1] && FF[2] < LF[2] + yF && FF[2] + 1 > LF[2] - yF
    }

    function zE(FF, LF) {
      return FF.getClientOption(LF, "blockReach") + 1
    }
    class BE {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.foreseen = yF, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(FF) {
        this.cells = FF
      }
      playerMoved() {
        return oE(this.api.getPositionView(this.localPlayerId)).some(((FF, LF) => FF !== this.playerCells[LF]))
      }
      EJ(FF) {
        const LF = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...oE(LF)), this.next = this.pickFrom(null === FF ? [LF[0], LF[1] + 1, LF[2]] : (0, DE.c)(FF), (() => !1)), this.next
      }
      pickFrom(FF, LF) {
        const yF = this.api.getPositionView(this.localPlayerId),
          EF = [yF[0], yF[1] + cy.g.YC * cy.g.playerEyeToHeightRatio, yF[2]],
          VF = zE(this.api, this.localPlayerId),
          {
            cells: UF
          } = this,
          ZF = FF => [UF[FF], UF[FF + 1], UF[FF + 2]],
          pF = function(FF, LF, yF, EF, VF, UF) {
            let ZF = -1,
              pF = -1,
              uF = 1 / 0;
            for (let HF = 0; HF < FF.length; HF += LF) {
              const LF = (UF(HF) ? 2 : 0) + (EF(HF) ? 1 : 0);
              if (LF < pF || VF(HF)) continue;
              const NF = (FF[HF] + .5 - yF[0]) ** 2 + (FF[HF + 1] + .5 - yF[1]) ** 2 + (FF[HF + 2] + .5 - yF[2]) ** 2;
              (LF > pF || NF < uF) && (ZF = HF, pF = LF, uF = NF)
            }
            return ZF
          }(UF, 4, FF, (FF => 1 === UF[FF + 3]), (FF => {
            const EF = ZF(FF);
            return hE(EF, yF) || this.foreseen.has(EF.join()) || LF(EF)
          }), (FF => function(FF, LF, yF) {
            return (LF[0] + .5 - FF[0]) ** 2 + (LF[1] + .5 - FF[1]) ** 2 + (LF[2] + .5 - FF[2]) ** 2 <= yF ** 2
          }(EF, ZF(FF), VF)));
        return -1 === pF ? null : ZF(pF)
      }
    }

    function oE(FF) {
      let [LF, yF, EF] = FF;
      const VF = cy.g.jC / 2;
      return [Math.floor(LF), Math.floor(yF), Math.floor(EF), Math.floor(LF - VF), Math.floor(LF + VF), Math.floor(yF + cy.g.YC), Math.floor(EF - VF), Math.floor(EF + VF)]
    }
    class sE {
      constructor(FF, LF, yF) {
        this.api = FF, this.localPlayerId = LF, this.pickNext = yF, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(FF) {
        const [LF, , yF] = FF.cameraDirection, EF = Math.hypot(LF, yF);
        EF > .001 && (this.heading = [LF / EF, yF / EF])
      }
      tapped(FF, LF, yF) {
        const EF = zE(this.api, this.localPlayerId),
          {
            origin: VF,
            direction: UF
          } = this.api.getActionRay(),
          ZF = [...VF],
          pF = [
            [ZF, [ZF[0] + UF[0] * EF, ZF[1] + UF[1] * EF, ZF[2] + UF[2] * EF]]
          ];
        null !== FF && pF.push([ZF, (0, DE.c)(FF)]), this.tap = {
          lines: pF,
          next: LF,
          ms: yF
        }
      }
      filled(FF, LF) {
        this.tap = null, this.turnFrom(FF, LF), this.retry(LF)
      }
      arrived(FF, LF) {
        const {
          tap: yF
        } = this;
        if (null === yF || LF - yF.ms > 1500) return null;
        const EF = (0, DE.c)(FF);
        return (0, DE.d)(yF.next, FF) || yF.lines.some((FF => {
          let [LF, yF] = FF;
          return function(FF, LF, yF) {
            const EF = [yF[0] - LF[0], yF[1] - LF[1], yF[2] - LF[2]],
              VF = [FF[0] - LF[0], FF[1] - LF[1], FF[2] - LF[2]],
              UF = EF[0] ** 2 + EF[1] ** 2 + EF[2] ** 2,
              ZF = 0 === UF ? 0 : Math.min(1, Math.max(0, (VF[0] * EF[0] + VF[1] * EF[1] + VF[2] * EF[2]) / UF));
            return Math.hypot(VF[0] - EF[0] * ZF, VF[1] - EF[1] * ZF, VF[2] - EF[2] * ZF)
          }(EF, LF, yF) <= .9
        })) ? (this.tap = null, this.turnFrom(FF, LF), yF.ms) : null
      }
      turnFrom(FF, LF) {
        this.pending = {
          from: FF,
          ms: LF,
          turnMs: Math.max(50, Math.min(250, LF - this.lastFillMs))
        }, this.lastFillMs = LF
      }
      retry(FF) {
        const {
          pending: LF
        } = this;
        if (null === LF) return;
        if (FF - LF.ms > 1500) return void(this.pending = null);
        const yF = this.pickNext((0, DE.c)(LF.from), (FF => (0, DE.d)(FF, LF.from)));
        if (null === yF) return;
        this.pending = null;
        const {
          turning: EF
        } = this;
        if (null !== EF && FF < EF.endMs && (0, DE.d)(EF.to, yF)) return;
        const VF = this.api.getActionRay().origin,
          UF = [yF[0] + .5 - VF[0], yF[1] + .5 - VF[1], yF[2] + .5 - VF[2]],
          ZF = Math.hypot(UF[0], UF[2]);
        if (ZF < .3) {
          const FF = Math.max(ZF, .001);
          UF[0] = this.heading[0] * FF, UF[2] = this.heading[1] * FF
        }
        this.api.turnCamera(UF, LF.turnMs), this.turning = {
          to: yF,
          endMs: FF + LF.turnMs
        }
      }
    }
    class SE {
      constructor(FF, LF, yF, EF) {
        this.api = FF, this.localPlayerId = LF, this.juice = yF, this.tracker = EF, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new my(FF), this.meshes = new hy.m(FF), this.outline = new mE(FF), this.nextCell = new BE(FF, LF, this.foreseen), this.turn = new sE(FF, LF, ((FF, LF) => this.nextCell.pickFrom(FF, LF)))
      }
      Ir(FF) {
        const LF = "active" === FF[0] ? `${FF[1]}|${FF[3]}|${FF[4]}|${FF[5]}|${FF[6]}` : "";
        if ("active" !== FF[0]) "built" === FF[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , yF, EF, VF, UF] = FF;
          LF !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = yF) : yF === this.layerY ? this.burstUnlisted(EF) : yF > this.layerY && this.finishLayer(yF), this.layerY = yF, this.layerCells.has(yF) || this.layerCells.set(yF, EF.filter(lE)), this.ghostCells = EF, this.palette = VF, this.occupiedCells = UF
        }
        LF !== this.blueprint && (this.tracker.show("active" === FF[0] && FF[2] ? {
          id: FF[1],
          y: FF[4]
        } : null), this.blueprint = LF, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((FF => this.api.blockNameToBlockId(FF))), this.chunkWatch.watch([...this.ghostCells.filter(lE), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(FF) {
        this.burstUnlisted([]), FF > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = FF)
      }
      Kr() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const FF = performance.now();
        let LF = !1;
        for (const [EF, VF] of this.foreseen) {
          var yF;
          if (FF - VF > 1e3) this.foreseen.delete(EF), LF = !0, (null === (yF = this.lastFilled) || void 0 === yF ? void 0 : yF.join()) === EF && (this.lastFilled = this.lastSeenFilled)
        }(LF || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(FF) {
        const LF = new Set;
        for (let VF = 0; VF < FF.length; VF += 4) LF.add(`${FF[VF]},${FF[VF+1]},${FF[VF+2]}`);
        const yF = [],
          {
            ghostCells: EF
          } = this;
        for (let VF = 0; VF < EF.length; VF += 4) {
          const FF = `${EF[VF]},${EF[VF+1]},${EF[VF+2]}`;
          !LF.has(FF) && this.open.delete(FF) && yF.push(this.filledCell(VF))
        }
        this.burst(yF)
      }
      refresh() {
        const {
          ghostCells: FF,
          palette: LF,
          occupiedCells: yF
        } = this, EF = new hy.l, VF = new Set, UF = [], ZF = [];
        let pF = 0;
        for (let uF = 0; uF < FF.length; uF += 4) {
          const [yF, HF, NF, rF] = [FF[uF], FF[uF + 1], FF[uF + 2], FF[uF + 3]], AF = this.api.getBlockId(yF, HF, NF), CF = `${yF},${HF},${NF}`, JF = ny(this.blockIds[rF], AF);
          !JF && Iy(AF) ? EF.add(yF, HF, NF, Wy(LF[rF]), hy.h, (0, Ky.h)(LF[rF])) : JF ? this.open.has(CF) && UF.push(this.filledCell(uF)) : EF.add(yF, HF, NF, hy.f, hy.d), JF || pF++, !JF && this.api.isBlockInLoadedChunk(yF, HF, NF) && (VF.add(CF), ZF.push(yF, HF, NF, Iy(AF) ? 0 : 1))
        }
        this.open = VF, this.nextCell.setCells(ZF), this.tracker.update(this.layerY, this.topLayerY, pF);
        for (let uF = 0; uF < yF.length; uF += 3) {
          const [FF, LF, VF] = [yF[uF], yF[uF + 1], yF[uF + 2]];
          Iy(this.api.getBlockId(FF, LF, VF)) || EF.add(FF, LF, VF, hy.f, hy.d)
        }
        this.meshes.show(EF.toArray()), this.burst(UF), this.showNext(), this.turn.retry(performance.now())
      }
      burst(FF) {
        const LF = performance.now(),
          yF = [];
        for (const [VF, UF, ZF] of FF) {
          const FF = [VF, UF, ZF];
          this.lastSeenFilled = FF, this.foreseen.delete(FF.join()) || yF.push(FF)
        }
        const EF = this.isHolding(LF);
        for (const VF of yF) {
          if (this.lastFilled = VF, EF && this.pressFilled) {
            this.turn.filled(VF, LF);
            continue
          }
          const FF = this.turn.arrived(VF, LF);
          if (null !== FF) {
            this.pressFilled = EF;
            for (const [LF, yF] of this.foreseen) yF <= FF && this.foreseen.delete(LF)
          }
        }
        this.juice.filled(FF)
      }
      showNext() {
        var FF;
        this.outline.show(null !== (FF = this.aimed) && void 0 !== FF ? FF : this.nextCell.EJ(this.lastFilled))
      }
      afterRender(FF) {
        var LF;
        this.turn.look(FF);
        const yF = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === yF ? null : yF.position), this.outline.show(null !== (LF = this.aimed) && void 0 !== LF ? LF : this.nextCell.get())
      }
      isHolding(FF) {
        return null !== this.altMs && FF - this.altMs <= 500
      }
      attemptAltAction(FF) {
        const LF = performance.now();
        if (this.isHolding(LF) || (this.pressFilled = !1), this.altMs = LF, this.pressFilled) return "preventPlacement";
        const yF = this.findAimed(FF);
        if (null !== yF) return this.foreseen.set(yF.join(), LF), this.lastFilled = yF, this.aimed = null, this.showNext(), this.turn.filled(yF, LF), this.pressFilled = !0, "preventPlacement";
        {
          const yF = this.nextCell.get();
          null !== yF && this.turn.tapped(FF, yF, LF)
        }
      }
      holdPressOnEntity() {
        const FF = performance.now();
        this.pressFilled && this.isHolding(FF) && (this.altMs = FF)
      }
      findAimed(FF) {
        return function(FF, LF, yF, EF, VF, UF, ZF) {
          const pF = FF.LO(LF),
            uF = null === pF || null === FF.blockNameToBlockId(pF.name, !0) ? null : pF.name,
            HF = FF.getPositionView(LF),
            {
              origin: NF,
              direction: rF
            } = FF.getActionRay(),
            AF = nE(EF, {
              from: NF,
              dir: rF,
              reach: zE(FF, LF),
              solid: yF
            }, (LF => {
              const yF = [EF[LF], EF[LF + 1], EF[LF + 2]];
              return !ny(VF[EF[LF + 3]], FF.getBlockId(...yF)) && !ZF.has(yF.join()) && FF.isBlockInLoadedChunk(...yF) && !hE(yF, HF)
            }), (FF => null === uF || uF === Dy(VF[EF[FF + 3]])), (FF => null !== UF && EF[FF] === UF[0] && EF[FF + 1] === UF[1] && EF[FF + 2] === UF[2]));
          return -1 === AF ? null : [EF[AF], EF[AF + 1], EF[AF + 2]]
        }(this.api, this.localPlayerId, FF, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(FF) {
        const {
          ghostCells: LF
        } = this, [yF, EF, VF] = Wy(this.palette[LF[FF + 3]]);
        return [LF[FF], LF[FF + 1], LF[FF + 2], yF, EF, VF]
      }
    }

    function lE(FF, LF) {
      return LF % 4 !== 3
    }
    class OE {
      constructor(FF) {
        this.api = FF, this.sent = !1
      }
      Kr() {
        this.sent || pF.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var jE = yF(3889),
      YE = yF(65258);

    function xE(FF, LF, yF) {
      const EF = [255 * FF, 255 * LF, 255 * yF],
        [VF, UF, ZF] = EF.map((FF => FF + .4 * (255 - FF)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / YE.d,
        maxLifeTime: .55 / YE.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * YE.d * YE.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...EF, 1],
          maxColor: [VF, UF, ZF, 1]
        }, {
          timeFraction: 1,
          minColor: [...EF, 0],
          maxColor: [VF, UF, ZF, 0]
        }],
        blendMode: jE.c.Standard
      }
    }
    const TE = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / YE.d,
      maxLifeTime: .9 / YE.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * YE.d * YE.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: jE.c.OneOne
    };
    class iE {
      constructor(FF, LF) {
        this.api = FF, this.localPlayerId = LF, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(FF) {
        if (this.api.particlesEnabled())
          for (const [LF, yF, EF, VF, UF, ZF] of FF.slice(0, 3)) {
            const FF = `${VF},${UF},${ZF}`;
            let pF = this.chips.get(FF);
            void 0 === pF && (pF = this.api.createParticles(xE(VF, UF, ZF), {
              pos: [LF + .5, yF + .5, EF + .5]
            }), this.chips.set(FF, pF));
            for (let LF = 0; LF < 8; LF++) this.setPoint(LF, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            pF.emitPoints([LF + .5, yF + .5, EF + .5], this.points, 8)
          }
      }
      layerDone(FF) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const LF = FF.length / 3;
        if (0 === LF || !this.api.particlesEnabled()) return;
        const yF = Math.min(LF, 48),
          [EF, VF, UF] = [FF[0] + .5, FF[1] + 1, FF[2] + .5];
        let ZF = 0;
        for (let pF = 0; pF < yF; pF++) {
          const uF = 3 * Math.floor(pF * LF / yF);
          for (let LF = 0; LF < 2; LF++) this.setPoint(ZF++, FF[uF] + Math.random() - EF, FF[uF + 1] + 1 - VF, FF[uF + 2] + Math.random() - UF, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(TE, {
          pos: [EF, VF, UF]
        }), this.sparkles.emitPoints([EF, VF, UF], this.points, ZF)
      }
      dispose() {
        var FF;
        for (const LF of this.chips.values()) LF.stop();
        this.chips.clear(), null === (FF = this.sparkles) || void 0 === FF || FF.stop(), this.sparkles = null
      }
      setPoint(FF, LF, yF, EF, VF) {
        const UF = 4 * FF;
        this.points[UF] = LF, this.points[UF + 1] = yF, this.points[UF + 2] = EF, this.points[UF + 3] = VF
      }
    }
    const dE = "SpecialAction1",
      FV = "KeyY",
      LV = "KeyX";

    function yV(FF) {
      let {
        placement: LF
      } = FF;
      const yF = (0, uF.g)(Sy, LF.getView()),
        {
          t: EF
        } = (0, NF.H)(),
        {
          isTouchScreen: VF
        } = (0, pF.k)(["isTouchScreen"]),
        ZF = (0, UF.useContext)(aF),
        rF = null !== yF,
        JF = rF && !yF.blocked && !yF.waiting;
      if ((0, QF.c)((FF => rF && !FF.repeat && !(0, MF.isTypingInInput)() && !(0, CF.p)() && !VF), (FF => {
          const yF = function(FF, LF, yF) {
            if (FF === LV) return LF.stop;
            if (FF === FV) return yF ? LF.build : VV;
            return HF.x[dE].includes(FF) ? LF.rotate : null
          }(FF.code, LF, JF);
          null !== yF && (FF.stopPropagation(), yF())
        })), !rF) return null;
      let eF = VF ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return yF.blocked ? eF = "plotsGame:placementOffPlot" : yF.toClear > 0 ? eF = "plotsGame:placementClear" : "placeSpot" !== ZF.hint && "placeBuild" !== ZF.hint || (eF = null), (0, WF.jsx)(GF.f, {
        placement: "bottom",
        children: (0, WF.jsxs)("div", {
          ref: ZF.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, WF.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: EF(tF(yF.id).displayName.translationKey)
          }), null !== eF && (0, WF.jsx)("div", {
            className: AF()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: yF.refusals > 0
            }),
            children: EF(eF)
          }, yF.refusals), (0, WF.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, WF.jsxs)(uE.d, {
              onClick: LF.rotate,
              children: [(0, WF.jsx)(EV, {
                noaAction: dE
              }), EF("plotsGame:placementRotate")]
            }), (0, WF.jsxs)(uE.I, {
              onClick: LF.stop,
              children: [(0, WF.jsx)(EV, {
                keyCode: LV
              }), EF("general:cancel")]
            }), (0, WF.jsx)("span", {
              ref: ZF.buildRef,
              className: AF()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === ZF.hint && JF && VF
              }),
              children: (0, WF.jsxs)(uE.i, {
                disabled: !JF,
                onClick: LF.build,
                children: [(0, WF.jsx)(EV, {
                  keyCode: FV
                }), EF("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function EV(FF) {
      return (0, WF.jsx)(vF.c, {
        className: "PlotsPlacementKey",
        ...FF
      })
    }

    function VV() {}
    var UV = yF(4166),
      ZV = yF(13025),
      pV = yF(2687),
      uV = yF(1527);
    const HV = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function NV(FF) {
      let {
        hud: LF
      } = FF;
      const yF = (0, uF.g)(NL, LF.getPlot()),
        [EF, VF] = (0, UF.useState)(null),
        ZF = (0, ZV.L)(EF);
      if ("none" === yF[0]) return null;
      const [, pF, HF, NF, rF, CF] = yF;
      return (0, WF.jsx)("div", {
        className: AF()("PlotsPlotBannerContainer", {
          Below: ZF
        }),
        children: (0, WF.jsx)(rV, {
          plotX: pF,
          plotZ: HF,
          ownerName: NF,
          ownerId: rF,
          relation: CF,
          plaqueRef: VF
        }, `${pF},${HF}`)
      })
    }

    function rV(FF) {
      var LF, yF;
      let {
        plotX: EF,
        plotZ: VF,
        ownerName: UF,
        ownerId: ZF,
        relation: pF,
        plaqueRef: uF
      } = FF;
      const {
        t: HF
      } = (0, NF.H)(), rF = (0, pV.i)("hiddenPlayerNames"), CF = (0, pV.i)("players"), JF = null === ZF ? null : null !== (LF = null === (yF = CF.byId[ZF]) || void 0 === yF ? void 0 : yF.cosmetics) && void 0 !== LF ? LF : null, GF = HF("plotsGame:plotBannerCoords", {
        x: EF,
        z: VF
      }), bF = "own" === pF || null !== UF;
      return (0, WF.jsxs)("div", {
        ref: uF,
        className: AF()("PlotsPlotBanner", {
          Own: "own" === pF,
          Shared: "shared" === pF
        }),
        role: "status",
        children: [(0, WF.jsxs)("span", {
          className: AF()("PlotsPlotBannerSeal", {
            Face: null !== JF
          }),
          children: [null !== JF && (0, WF.jsx)(UV.b, {
            cosmetics: JF
          }), null === JF && (0, WF.jsx)(eF.b, {
            name: HV[pF]
          })]
        }), (0, WF.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, WF.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === pF && HF("plotsGame:plotBannerYours"), "own" !== pF && null !== UF && HF("plotsGame:plotBannerOwner", {
              name: (0, uV.g)(UF, rF)
            }), !bF && GF]
          }), bF && (0, WF.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [GF, "shared" === pF && (0, WF.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: HF("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const AV = function(FF, LF, yF, EF) {
      let {
        localPlayerId: VF
      } = EF;
      const pF = new CL;
      let uF = null,
        HF = null,
        NF = null,
        rF = null,
        AF = null,
        CF = null;
      const JF = [];
      return {
        onCreate: FF => {
          uF = new iE(FF, VF);
          const LF = new HL;
          HF = new SE(FF, VF, uF, LF), NF = new Oy(FF, VF), rF = new DF(FF, NF), AF = new pE(FF, VF, HF.nextCell), CF = new OE(FF), JF.push((0, ZF.N)((0, UF.createElement)(VE, {
            hud: pF,
            guide: AF,
            tracker: LF,
            placement: NF
          }, (0, UF.createElement)(NV, {
            hud: pF
          }), (0, UF.createElement)(cF, {
            journal: rF
          }), (0, UF.createElement)(dy, {
            placement: NF
          }), (0, UF.createElement)(yV, {
            placement: NF
          })), {
            content: (0, UF.createElement)(PE, {
              journal: rF,
              hud: pF,
              guide: AF
            })
          }))
        },
        Kr: () => {
          CF.Kr(), HF.Kr(), NF.Kr(), rF.Kr()
        },
        onPlayerAttemptAltAction: (FF, LF, yF, EF, VF, UF) => {
          if (null !== UF) return void HF.holdPressOnEntity();
          const ZF = void 0 === LF ? null : [LF, yF, EF];
          return HF.attemptAltAction(ZF)
        },
        onPlayerClickUp: () => {
          HF.endPress()
        },
        onAfterRender: (FF, LF) => {
          NF.afterRender(LF), HF.afterRender(LF), AF.afterRender(LF)
        },
        onClose: () => {
          for (const FF of JF) FF();
          uF.dispose(), HF.dispose(), NF.dispose(), uF = null, HF = null, NF = null, rF = null, AF = null, CF = null
        },
        onReceivedMessageFromServer: (FF, LF) => {
          if ("plotsPlot" === FF) pF.receivePlot(LF);
          else if ("plotsBlueprint" === FF) {
            const FF = LF;
            HF.Ir(FF), NF.Ir(FF)
          } else "plotsJournal" === FF ? rF.Ir(LF) : "plotsJournalOpen" === FF ? rF.openFromServer(LF) : "plotsPreviewEnd" === FF ? NF.endFromServer() : "plotsGuide" === FF ? pF.receiveGuide(LF) : "plotsGuideDone" === FF && pF.receiveGuideDone()
        }
      }
    }
  },
  65258: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      f: () => pF,
      i: () => VF
    });
    const EF = 1 / .6;

    function VF(FF, LF, yF) {
      return {
        at: FF,
        colours: [LF, yF],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const UF = {
      kind: "smokePuff"
    };

    function ZF(FF) {
      const [
        [LF, yF, EF],
        [VF, UF, ZF]
      ] = FF.colours, [pF, uF] = "number" === typeof FF.alpha ? [FF.alpha, FF.alpha] : FF.alpha, HF = {
        minColor: [LF, yF, EF, pF],
        maxColor: [VF, UF, ZF, uF]
      }, NF = [{
        timeFraction: 0,
        ...HF
      }];
      return FF.hold && NF.push({
        timeFraction: FF.hold,
        ...HF
      }), NF.push({
        timeFraction: 1,
        minColor: [LF, yF, EF, 0],
        maxColor: [VF, UF, ZF, 0]
      }), NF
    }
    class pF {
      constructor(FF, LF, yF) {
        this.style = FF, this.capacity = LF, this.half = yF, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(FF, LF, yF) {
        var EF;
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (yF === this.lastFrame) return !1;
        if (this.lastFrame = yF, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UF = null !== (EF = this.particles) && void 0 !== EF ? EF : this.make(FF, LF, yF);
        return UF && (UF.moveTo(LF, this.half), UF.emit(VF)), !0
      }
      make(FF, LF, yF) {
        if (yF - this.failedFrame < this.retryFrames && yF >= this.failedFrame) return null;
        const VF = FF.createParticles(function(FF, LF) {
          var yF, VF;
          return {
            texture: null !== (yF = FF.texture) && void 0 !== yF ? yF : FF.soft ? UF : "square_particle",
            capacity: LF,
            minLifeTime: FF.life[0] / EF,
            maxLifeTime: FF.life[1] / EF,
            minEmitPower: FF.power[0] * EF,
            maxEmitPower: FF.power[1] * EF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * EF * EF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: FF.ramp ? (VF = FF.ramp, VF.map((FF => {
              let {
                at: LF,
                colours: [
                  [yF, EF, VF],
                  [UF, ZF, pF]
                ],
                alpha: uF
              } = FF;
              return {
                timeFraction: LF,
                minColor: [yF, EF, VF, uF],
                maxColor: [UF, ZF, pF, uF]
              }
            }))) : ZF(FF),
            blendMode: FF.blendMode,
            shrinkFrom: FF.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LF,
          half: this.half
        });
        return VF.isLive() ? (this.retryFrames = 0, this.particles = VF, VF) : (VF.dispose(), this.failedFrame = yF, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42956: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => pF,
      j: () => uF
    });
    const EF = new Map,
      VF = [];

    function UF() {
      for (const FF of VF) FF()
    }

    function ZF(FF) {
      var LF;
      return EF.set(FF, (null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : 0) + 1), UF(), () => {
        const LF = EF.get(FF) - 1;
        0 === LF ? EF.delete(FF) : EF.set(FF, LF), UF()
      }
    }

    function pF() {
      return [...EF.keys()]
    }

    function uF(FF) {
      VF.push(FF)
    }
  },
  39047: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => cF,
      E: () => DF,
      I: () => mF,
      c: () => uF,
      d: () => XF,
      h: () => pF,
      k: () => IF,
      m: () => fF,
      o: () => aF,
      q: () => nF,
      s: () => PF,
      v: () => gF,
      w: () => WF,
      z: () => KF
    });
    var EF = yF(36);
    const VF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      ZF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pF = UF.filter((FF => "docsButton" !== FF)),
      uF = ZF.filter((FF => "aiHelperButton" !== FF)),
      HF = "codeEditorTutorials",
      NF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      rF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AF = null,
      CF = null;
    const JF = new Set,
      GF = new Set;
    let eF = null;
    const bF = new Set,
      vF = new Set;

    function QF() {
      vF.forEach((FF => {
        FF()
      }))
    }

    function MF() {
      if (!AF) {
        const FF = EF.g.getItem(HF);
        AF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return AF
    }

    function wF(FF) {
      const LF = MF();
      LF[FF] || (AF = {
        ...LF,
        [FF]: !0
      }, EF.g.setItem(HF, AF))
    }

    function aF(FF) {
      return "docsOverview" === FF ? UF : "aiHelperOverview" === FF ? ZF : CF ? VF[CF] : []
    }

    function RF(FF) {
      return ("worldCodeButton" !== FF || !MF().worldCodeIntroShown) && !bF.has(FF)
    }

    function qF(FF) {
      var LF;
      return (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF ? eF.stepsDone : JF
    }

    function gF(FF, LF) {
      if (! function(FF) {
          return eF ? eF.name === FF : "welcome" === FF
        }(FF) || !RF(LF) || qF(FF).has(LF)) return !1;
      if (eF) return !0;
      const yF = NF[LF];
      return yF ? !MF()[yF] || GF.has(LF) : !MF()[rF[FF]]
    }

    function fF(FF) {
      var LF;
      return null !== (LF = aF(FF).find((LF => gF(FF, LF)))) && void 0 !== LF ? LF : null
    }

    function tF(FF) {
      var LF;
      wF(rF[FF]), (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF && (eF = null)
    }

    function XF(FF) {
      const LF = (eF ? [eF.name] : ["welcome", "docsOverview"]).find((LF => fF(LF) === FF));
      if (!LF) return;
      qF(LF).add(FF);
      const yF = NF[FF];
      yF && (wF(yF), eF || GF.add(FF)), null === fF(LF) && tF(LF), QF()
    }

    function kF(FF, LF) {
      const yF = aF(FF),
        EF = qF(FF);
      for (let VF = yF.indexOf(LF) - 1; VF >= 0; VF--)
        if (EF.has(yF[VF]) && RF(yF[VF])) return yF[VF];
      return null
    }

    function PF(FF, LF) {
      return null !== kF(FF, LF)
    }

    function nF(FF, LF) {
      const yF = kF(FF, LF);
      yF && (qF(FF).delete(yF), QF())
    }

    function IF(FF) {
      tF(FF), "welcome" === FF && aF("welcome").forEach((FF => {
        const LF = NF[FF];
        LF && wF(LF)
      })), QF()
    }

    function DF(FF) {
      eF = {
        name: FF,
        stepsDone: new Set
      }, QF()
    }

    function WF() {
      (eF || 0 !== JF.size || 0 !== GF.size) && (eF = null, JF.clear(), GF.clear(), QF())
    }

    function KF(FF, LF) {
      const yF = LF ? FF : CF === FF ? null : CF;
      yF !== CF && (CF = yF, QF())
    }

    function cF(FF, LF) {
      bF.has(FF) === LF && (LF ? bF.delete(FF) : bF.add(FF), QF())
    }

    function mF(FF) {
      return vF.add(FF), () => {
        vF.delete(FF)
      }
    }
  },
  65836: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => rF
    });
    var EF = yF(9693),
      VF = yF(9720),
      UF = yF(9733);
    const ZF = [0, 0, 0, 1, 1, 1],
      pF = (0, VF.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      uF = (0, VF.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      HF = (0, VF.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      NF = [0, 1, 2, 3].map((FF => (0, VF.c)((0, VF.m)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function rF(FF) {
      const {
        aY: LF,
        model: yF,
        blockModel: VF,
        meta: rF
      } = EF.f[FF];
      return void 0 !== LF ? LF : "CentreCross" === yF ? pF : null !== VF && void 0 !== VF && VF.startsWith("torch") ? rF.halfblockPlacement === UF.b.side ? NF[rF.rot - 1] : rF.halfblockPlacement === UF.b.top ? HF : uF : ZF
    }
  },
  65271: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => pF
    });
    var EF = yF(9693),
      VF = yF(9736),
      UF = yF(9740);
    const ZF = VF.j.map((FF => {
      let {
        dx: LF,
        dz: yF
      } = FF;
      return [LF, 0, yF]
    }));

    function pF(FF) {
      const LF = EF.f[FF];
      return !!LF && FF !== EF.b && !LF.model && !LF.NA && !1 !== LF.solid && !LF.aY
    }
    class uF {
      constructor(FF) {
        this.model = FF, this.reshapeOffsets = [...ZF, [0, -1, 0]]
      }
      handles(FF) {
        const LF = EF.f[FF];
        return (null === LF || void 0 === LF ? void 0 : LF.model) === this.model && void 0 !== LF.attachedTop
      }
      affects(FF) {
        return this.handles(FF) || pF(FF) || (0, UF.u)(EF.f[FF])
      }
      shape(FF, LF, yF, ZF, uF) {
        let HF = this.handles(FF(LF, yF + 1, ZF)) ? VF.g : 0;
        return VF.j.forEach(((uF, NF) => {
          let {
            dx: rF,
            dz: AF
          } = uF;
          const CF = FF(LF + rF, yF, ZF + AF);
          (this.handles(CF) || pF(CF) || function(FF, LF) {
            const yF = EF.f[FF];
            return (0, UF.u)(yF) && (0, UF.o)(yF.meta.rot) === (0 !== VF.j[LF].dx)
          }(CF, NF)) && (HF |= 1 << NF)
        })), (0, EF.i)((0, VF.h)(EF.f[uF].meta.rootName, HF))
      }
    }
  },
  42690: (FF, LF, yF) => {
    function EF(FF, LF) {
      return null === FF || null === LF ? FF === LF : FF[0] === LF[0] && FF[1] === LF[1] && FF[2] === LF[2]
    }

    function VF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    yF.d(LF, {
      c: () => VF,
      d: () => EF
    })
  },
  42751: (FF, LF, yF) => {
    function EF(FF) {
      return FF.includes("Leaf Bed")
    }

    function VF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !EF(FF)
    }

    function UF(FF) {
      return FF.includes(" Strongbed")
    }

    function ZF(FF) {
      return EF(FF) || VF(FF) || UF(FF)
    }
    yF.d(LF, {
      d: () => ZF,
      e: () => EF,
      h: () => UF,
      l: () => VF
    })
  },
  42747: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(42751),
      VF = yF(9693);
    let UF = null;

    function ZF() {
      if (null !== UF) return UF;
      const FF = [],
        LF = [],
        yF = [],
        ZF = [];
      for (const UF of Object.keys(VF.m))(0, EF.e)(UF) ? FF.push(UF) : (0, EF.l)(UF) && LF.push(UF), (0, EF.h)(UF) && yF.push(UF), (UF.includes(" Bed Head") || UF.includes(" Strongbed Head")) && ZF.push(UF);
      return UF = {
        leafBeds: FF,
        woolBeds: LF,
        strongBeds: yF,
        beds: [...FF, ...LF, ...yF],
        bedHeads: ZF
      }, UF
    }
    const pF = {
      get leafBeds() {
        return ZF().leafBeds
      },
      get woolBeds() {
        return ZF().woolBeds
      },
      get strongBeds() {
        return ZF().strongBeds
      },
      get beds() {
        return ZF().beds
      },
      get bedHeads() {
        return ZF().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65262: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      c: () => NF,
      g: () => AF,
      j: () => rF,
      l: () => CF,
      n: () => uF,
      p: () => JF,
      s: () => GF
    });
    var EF = yF(9693),
      VF = yF(9793),
      UF = yF(9796);
    let ZF;

    function pF() {
      if (ZF) return ZF;
      let FF = 0;
      for (const VF of Object.keys(EF.f)) FF = Math.max(FF, EF.f[VF].id);
      const LF = {
          rootOf: new Uint16Array(FF + 1),
          maskOf: new Int8Array(FF + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(FF + 1),
          paneRootOf: new Uint16Array(FF + 1),
          paneArmsOf: new Uint8Array(FF + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(FF + 1)
        },
        yF = (FF, yF, VF, ZF, pF, uF) => {
          const HF = (0, EF.i)(pF);
          LF.paneAxisOf[HF] = VF, LF.paneRootOf[HF] = FF, VF === UF.k && (LF.paneArmsOf[HF] = ZF & UF.b), LF.lookOf[HF] = yF, uF && (LF.rootOf[HF] = FF, LF.maskOf[HF] = ZF);
          let NF = LF.paneVariants.get(FF);
          NF || (NF = [], LF.paneVariants.set(FF, NF)), NF[64 * (VF - 1) + ZF] = HF
        };
      for (const ZF of Object.keys(EF.f)) {
        const FF = EF.f[ZF];
        if (Number.isNaN(Number(ZF)) && "" === FF.meta.metaStr)
          if ((0, VF.t)(ZF, EF.f)) {
            const pF = [];
            for (let yF = 0; yF <= VF.c; yF++) {
              const UF = (0, EF.i)((0, VF.p)(ZF, yF));
              pF.push(UF), LF.rootOf[UF] = FF.id, LF.maskOf[UF] = yF, UF !== FF.id && 0 !== yF && (LF.lookOf[UF] = FF.id)
            }
            LF.variants.set(FF.id, pF);
            const uF = (0, EF.i)((0, UF.M)(ZF), !0);
            if (null !== uF) {
              for (const LF of [UF.f, UF.e])
                for (const EF of (0, UF.J)(LF)) yF(uF, FF.id, LF, EF, (0, UF.R)((0, UF.M)(ZF), LF, EF), !0);
              for (const LF of UF.i)
                for (const EF of UF.n) {
                  const VF = LF | EF;
                  yF(uF, FF.id, UF.k, VF, (0, UF.R)((0, UF.M)(ZF), UF.k, VF), !0)
                }
            }
          } else if ((0, UF.S)(ZF)) {
          const LF = (0, UF.M)(ZF),
            VF = (0, EF.i)(LF, !0);
          if (null !== VF) {
            for (const EF of [UF.f, UF.e]) yF(VF, FF.id, EF, 0, (0, UF.U)(LF, EF), !1);
            for (const EF of UF.i) {
              const ZF = (0, UF.U)(LF, UF.k, EF);
              yF(VF, FF.id, UF.k, EF, ZF, !1)
            }
          }
        }
      }
      return ZF = LF, LF
    }

    function uF(FF) {
      return pF().rootOf[FF] || void 0
    }

    function HF(FF) {
      var LF;
      return null !== (LF = pF().maskOf[FF]) && void 0 !== LF ? LF : -1
    }

    function NF(FF) {
      var LF;
      return null !== (LF = pF().paneAxisOf[FF]) && void 0 !== LF ? LF : 0
    }

    function rF(FF) {
      return pF().paneRootOf[FF] || void 0
    }

    function AF(FF) {
      var LF;
      return null !== (LF = pF().paneArmsOf[FF]) && void 0 !== LF ? LF : 0
    }

    function CF(FF, LF, yF) {
      var EF;
      const VF = 0 === (yF & ~(LF === UF.k ? 63 : (0, UF.H)(LF))) ? null === (EF = pF().paneVariants.get(FF)) || void 0 === EF ? void 0 : EF[64 * (LF - 1) + yF] : void 0;
      if (void 0 === VF) throw new Error(`No glass pane variant of ${FF} across ${LF} with joins ${yF}`);
      return VF
    }

    function JF(FF, LF) {
      const yF = uF(FF),
        EF = NF(FF);
      if (void 0 === yF) throw new Error(`${FF} is no connected glass`);
      return 0 === EF ? function(FF, LF) {
        var yF;
        const EF = null === (yF = pF().variants.get(FF)) || void 0 === yF ? void 0 : yF[LF];
        if (void 0 === EF) throw new Error(`No connected glass variant of ${FF} with joins ${LF}`);
        return EF
      }(yF, LF) : CF(yF, EF, LF)
    }

    function GF(FF, LF) {
      const yF = uF(FF),
        EF = NF(FF);
      return void 0 !== yF && EF !== UF.k && uF(LF) === yF && NF(LF) === EF
    }
  },
  65759: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);