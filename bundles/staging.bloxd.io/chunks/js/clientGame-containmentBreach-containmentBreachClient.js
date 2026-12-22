export const id = 17;
export const ids = [17];
export const modules = {
  39335: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1343);

    function ZF(FF) {
      let {
        owned: LF,
        total: yF
      } = FF;
      return yF <= 1 ? null : (0, UF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: yF
        }, ((FF, yF) => (0, UF.jsx)("span", {
          className: VF()("TierPip", {
            Filled: yF < LF
          })
        }, yF)))
      })
    }
  },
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
  65654: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    class EF {
      constructor(FF, LF, yF) {
        this.Hr = FF, this.beforeOpen = LF, this.afterClose = yF, this.open = !1, this.yJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.yJ && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(FF) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(FF)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.yJ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
      }
    }
  },
  65544: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => Ny
    });
    var EF = yF(70);
    var VF = yF(15),
      UF = yF(2781),
      ZF = yF(22),
      pF = yF(4263),
      uF = yF(1302),
      HF = yF.n(uF),
      NF = yF(1920),
      rF = yF(1469),
      AF = yF(6983),
      CF = yF(1952),
      JF = yF(1936),
      GF = yF(2783),
      eF = yF(1803),
      bF = yF(2597),
      vF = yF(2687),
      QF = yF(144);
    const MF = yF(65551),
      wF = Object.fromEntries(MF.keys().map((FF => [FF.replace(/^\.\/(.*)\.webp$/, "$1"), MF(FF)]))),
      aF = new Set;

    function RF(FF, LF) {
      const yF = LF ? FF : `${FF}-uncaught`,
        EF = (0, QF.b)(wF, yF);
      return void 0 !== EF || aF.has(yF) || (aF.add(yF), console.warn(`Containment Breach has no mugshot ${yF}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), EF
    }
    var qF = yF(1343);
    const gF = "containmentBreach",
      fF = "Gold Coin";

    function tF(FF) {
      let {
        open: LF,
        onDismiss: yF,
        title: EF,
        className: VF,
        decor: UF,
        headerExtra: ZF,
        status: pF,
        statusRefused: uF = !1,
        children: NF
      } = FF;
      const rF = `${VF}Title`;
      return (0, qF.jsx)(AF.c, {
        show: LF,
        close: yF,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, qF.jsxs)("section", {
          className: HF()("ContainmentBoardPanel", VF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": rF,
          children: [UF && (0, qF.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: UF
          }), (0, qF.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, qF.jsx)("h2", {
              id: rF,
              className: "VisuallyHidden",
              children: EF
            }), ZF, (0, qF.jsx)(JF.h, {
              onClick: yF
            })]
          }), (0, qF.jsx)("div", {
            className: "BoardBody",
            children: NF
          }), void 0 !== pF && (0, qF.jsx)("footer", {
            className: HF()("BoardStatus", {
              Refused: uF
            }),
            children: pF
          })]
        })
      })
    }

    function XF(FF) {
      let {
        itemName: LF
      } = FF;
      return (0, qF.jsx)(GF.d, {
        itemName: LF,
        amount: 0
      })
    }

    function kF(FF) {
      let {
        anomalyId: LF,
        caught: yF
      } = FF;
      const VF = (0, EF.useRef)(null);
      return (0, CF.e)(VF, !yF), (0, qF.jsx)("span", {
        ref: VF,
        className: HF()("BoardMugshot", {
          Uncaught: !yF
        }),
        children: (0, qF.jsx)("img", {
          src: RF(LF, yF),
          alt: "",
          draggable: !1
        })
      })
    }

    function PF(FF) {
      let {
        itemName: LF,
        amount: yF,
        held: EF,
        inTile: VF = !1
      } = FF;
      return (0, qF.jsx)(eF.e, {
        delayShow: 200,
        hoverOnly: VF,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, qF.jsx)(IF, {
          itemName: LF,
          amount: yF,
          held: EF
        }),
        children: (0, qF.jsxs)("span", {
          className: HF()("BoardChip", {
            Short: void 0 !== EF && EF < yF
          }),
          children: [(0, qF.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, qF.jsx)(XF, {
              itemName: LF
            })
          }), yF.toLocaleString()]
        })
      })
    }
    const nF = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function IF(FF) {
      var LF;
      let {
        itemName: yF,
        amount: EF,
        held: VF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = (0, vF.f)("itemInfo", (FF => FF[yF])), {
        lore: pF,
        droppedBy: uF
      } = function(FF) {
        if ("string" !== typeof FF) return {
          lore: FF,
          droppedBy: null
        };
        const LF = nF.exec(FF);
        return null === LF ? {
          lore: FF,
          droppedBy: null
        } : {
          lore: "" === LF[1] ? void 0 : LF[1],
          droppedBy: LF[2]
        }
      }(null === ZF || void 0 === ZF ? void 0 : ZF.description);
      return (0, qF.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, qF.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, qF.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, qF.jsx)(XF, {
              itemName: yF
            })
          }), (0, qF.jsx)(bF.b, {
            text: null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.displayName) && void 0 !== LF ? LF : yF,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== pF || null !== uF) && (0, qF.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== pF && (0, qF.jsx)(bF.b, {
            text: pF,
            className: "BoardChipTooltipDescription"
          }), null !== uF && (0, qF.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, qF.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: UF(`${gF}:chipDroppedBy`)
            }), uF]
          })]
        }), void 0 !== VF && (0, qF.jsxs)("div", {
          className: HF()("BoardChipTooltipHeld", {
            Short: VF < EF
          }),
          children: [(0, qF.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: UF(`${gF}:chipYouHave`)
          }), (0, qF.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, qF.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: VF.toLocaleString()
            }), ` / ${EF.toLocaleString()}`]
          }), (0, qF.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, qF.jsx)("span", {
              style: {
                width: (EF > 0 ? 100 * Math.min(1, VF / EF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function DF(FF) {
      let {
        icon: LF,
        name: yF,
        selected: EF,
        locked: VF,
        className: UF,
        buttonRef: ZF,
        onSelect: pF,
        children: uF
      } = FF;
      return (0, qF.jsxs)("button", {
        ref: ZF,
        type: "button",
        className: HF()("BoardTile", UF, {
          Selected: EF,
          Locked: VF
        }),
        onClick: pF,
        children: [(0, qF.jsx)("span", {
          className: "BoardTileIcon",
          children: LF
        }), (0, qF.jsx)("span", {
          className: "BoardTileName",
          children: yF
        }), uF]
      })
    }

    function WF(FF) {
      let {
        icon: LF,
        name: yF,
        children: EF
      } = FF;
      return (0, qF.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, qF.jsx)("span", {
          className: "BoardDetailIcon",
          children: LF
        }), (0, qF.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, qF.jsx)("h3", {
            children: yF
          }), (0, qF.jsx)("span", {
            className: "BoardDetailStatus",
            children: EF
          })]
        })]
      })
    }

    function KF(FF) {
      let {
        coins: LF,
        children: yF
      } = FF;
      return (0, qF.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, qF.jsx)(PF, {
          itemName: fF,
          amount: LF
        }), yF]
      })
    }
    var cF = yF(65654);
    const mF = "containmentCodexView";
    class hF extends cF.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = FF => {
          this.selectedId = FF, this.emit()
        }
      }
      Ir(FF) {
        this.entries = FF.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const zF = {
        codexAnyDifficulty: `${gF}:codexNeedsAny`,
        codexNormalOnly: `${gF}:codexNeedsNormal`,
        codexHardOnly: `${gF}:codexNeedsHard`
      },
      BF = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      oF = {
        codexContained: `${gF}:codexContainedBadge`,
        codexEncountered: `${gF}:codexEncounteredBadge`,
        codexUnidentified: `${gF}:codexUnidentifiedBadge`
      },
      sF = ["94%", "81%", "88%", "46%", "72%"];

    function SF(FF) {
      let {
        entry: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)();
      return (0, qF.jsx)("span", {
        className: HF()("BoardBadge", BF[LF.codexEntryState]),
        children: yF(oF[LF.codexEntryState])
      })
    }

    function lF(FF) {
      const {
        t: LF
      } = (0, rF.H)();
      return "codexUnidentified" === FF.codexEntryState ? LF(`${gF}:codexUnidentifiedName`) : FF.codexEntryName
    }

    function OF(FF) {
      let {
        entry: LF
      } = FF;
      return "codexUnidentified" === LF.codexEntryState ? (0, qF.jsx)(XF, {
        itemName: "Book"
      }) : (0, qF.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, qF.jsx)(kF, {
          anomalyId: LF.codexEntryId,
          caught: "codexContained" === LF.codexEntryState
        }), (0, qF.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function jF(FF) {
      let {
        entry: LF,
        selected: yF,
        onSelect: EF
      } = FF;
      const VF = "codexUnidentified" === LF.codexEntryState;
      return (0, qF.jsxs)(DF, {
        icon: (0, qF.jsx)(OF, {
          entry: LF
        }),
        name: lF(LF),
        selected: yF,
        locked: VF,
        className: HF()("CodexFolder", BF[LF.codexEntryState]),
        onSelect: () => {
          EF(LF.codexEntryId)
        },
        children: [!VF && (0, qF.jsx)(SF, {
          entry: LF
        }), VF && (0, qF.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function YF(FF) {
      let {
        count: LF
      } = FF;
      const yF = [];
      for (let EF = Math.min(LF, 25); EF > 0; EF -= 5) yF.push(Math.min(EF, 5));
      return (0, qF.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: yF.map(((FF, LF) => (0, qF.jsx)("span", {
          className: HF()("CodexTallyGroup", {
            Gate: 5 === FF
          }),
          children: Array.from({
            length: Math.min(FF, 4)
          }, ((FF, LF) => (0, qF.jsx)("span", {
            className: "CodexTallyMark"
          }, LF)))
        }, LF)))
      })
    }

    function xF(FF) {
      let {
        contained: LF,
        total: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return (0, qF.jsxs)("div", {
        className: "CodexProgress",
        children: [EF(`${gF}:codexProgress`, {
          contained: String(LF),
          total: String(yF)
        }), (0, qF.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, qF.jsx)("span", {
            style: {
              width: LF / yF * 100 + "%"
            }
          })
        })]
      })
    }

    function TF(FF) {
      let {
        entry: LF,
        fileNumber: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), VF = "codexContained" === LF.codexEntryState;
      return (0, qF.jsx)("section", {
        className: "BoardDetail",
        children: (0, qF.jsxs)("article", {
          className: HF()("CodexDossier", BF[LF.codexEntryState]),
          children: [(0, qF.jsx)("span", {
            className: "CodexFileNumber",
            children: EF(`${gF}:codexFileNumber`, {
              number: String(yF).padStart(3, "0")
            })
          }), (0, qF.jsx)(WF, {
            icon: (0, qF.jsx)(OF, {
              entry: LF
            }),
            name: lF(LF),
            children: (0, qF.jsx)(SF, {
              entry: LF
            })
          }), VF && (0, qF.jsxs)(qF.Fragment, {
            children: [(0, qF.jsx)("p", {
              className: "BoardDescription",
              children: LF.codexEntryLore
            }), (0, qF.jsxs)("p", {
              className: "CodexTally",
              children: [EF(`${gF}:codexContainments`, {
                count: String(LF.codexEntryContainedCount)
              }), (0, qF.jsx)(YF, {
                count: LF.codexEntryContainedCount
              })]
            }), (0, qF.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: EF(`${gF}:codexContainedBadge`)
            })]
          }), !VF && (0, qF.jsxs)(qF.Fragment, {
            children: [(0, qF.jsxs)("div", {
              className: "CodexRedaction",
              children: [sF.map((FF => (0, qF.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: FF
                }
              }, FF))), (0, qF.jsx)("p", {
                className: "CodexRedacted",
                children: EF(`${gF}:codexRedacted`)
              })]
            }), "" !== LF.codexEntryHint && (0, qF.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, qF.jsx)("h4", {
                children: EF(`${gF}:codexHintLabel`)
              }), (0, qF.jsx)("p", {
                children: LF.codexEntryHint
              })]
            }), (0, qF.jsx)("p", {
              className: "CodexClearance",
              children: EF(zF[LF.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function iF(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, NF.g)(mF, LF.getSnapshot()),
        {
          t: EF
        } = (0, rF.H)();
      if (0 === yF.entries.length) return null;
      const VF = yF.entries.find((FF => FF.codexEntryId === yF.selectedId)),
        UF = yF.entries.filter((FF => "codexContained" === FF.codexEntryState)).length,
        ZF = yF.entries.map((FF => FF.codexEntryId)).sort().indexOf(VF.codexEntryId) + 1;
      return (0, qF.jsxs)(tF, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF(`${gF}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, qF.jsx)(xF, {
          contained: UF,
          total: yF.entries.length
        }),
        children: [(0, qF.jsx)("div", {
          className: "BoardTiles",
          children: yF.entries.map((FF => (0, qF.jsx)(jF, {
            entry: FF,
            selected: FF === VF,
            onSelect: LF.select
          }, FF.codexEntryId)))
        }), (0, qF.jsx)(TF, {
          entry: VF,
          fileNumber: ZF
        })]
      })
    }
    var dF = yF(439),
      FL = yF(39335);
    class LL extends cF.e {
      constructor(FF, LF, yF, EF, VF, UF) {
        super(FF, LF, yF), this.requests = EF, this.toRequest = VF, this.predict = UF, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = FF => {
          this.selectedId = FF, this.emit()
        }, this.act = (FF, LF) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(FF, LF), this.rollBack)) return;
          const yF = this.predict(this.board, FF, LF);
          null !== yF && (this.board = yF.board, this.notice = yF.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = EF.subscribe((() => {
          this.emit()
        }))
      }
      Ir(FF) {
        const LF = this.messageOpens(FF);
        if (LF && this.open) return this.board === this.confirmed && (this.board = FF), this.confirmed = FF, void this.emit();
        this.board = FF, this.confirmed = FF;
        const yF = this.requests.settle();
        if (LF) return this.notice = null, this.selectedId = this.openingSelection(FF), void this.show();
        const EF = this.messageNotice(FF);
        (null !== EF || yF) && (this.notice = EF), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function yL(FF, LF) {
      return FF.loadoutCoins >= LF.loadoutCostCoins && LF.loadoutCostParts.every((LF => function(FF, LF) {
        return EL(FF, LF).loadoutHeldPartAmount
      }(FF, LF.loadoutPartCurrency) >= LF.loadoutPartAmount))
    }

    function EL(FF, LF) {
      return FF.loadoutHeldParts.find((FF => FF.loadoutHeldPartCurrency === LF))
    }

    function VL(FF, LF) {
      return FF.loadoutSlots.find((FF => FF.loadoutSlotKind === LF))
    }

    function UL(FF) {
      return FF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)).length >= FF.loadoutMaxPerks
    }

    function ZL(FF, LF, yF) {
      for (const VF of FF.loadoutSlots) {
        const EF = VF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === yF));
        if (EF) return "loadoutArmour" === VF.loadoutSlotKind ? uL(FF, VF, EF, LF) : pL(FF, VF, EF, LF)
      }
      const EF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === yF));
      return EF ? function(FF, LF, yF) {
        const EF = LF.loadoutPerkOwned,
          VF = LF.loadoutPerkEquipped,
          UF = LF.loadoutPerkName,
          ZF = UL(FF);
        if ("loadoutUnlock" === yF) {
          if (EF || !yL(FF, LF.loadoutPerkCost)) return null;
          const yF = {
            ...LF,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !ZF
          };
          return {
            board: NL(rL(FF, LF.loadoutPerkCost), yF),
            notice: AL(ZF ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", UF)
          }
        }
        if ("loadoutUpgrade" === yF || !EF || "loadoutEquip" === yF === VF || !VF && ZF) return null;
        return {
          board: NL(FF, {
            ...LF,
            loadoutPerkEquipped: !VF
          }),
          notice: AL(VF ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", UF)
        }
      }(FF, EF, LF) : null
    }

    function pL(FF, LF, yF, EF) {
      const VF = yF.loadoutOptionOwnedTier,
        UF = yF.loadoutOptionName;
      if ("loadoutEquip" === EF) return 0 === VF ? null : {
        board: HL(FF, LF, yF.loadoutOptionId, null),
        notice: AL("loadoutNoticeEquipped", UF)
      };
      const ZF = "loadoutUnlock" === EF;
      if (ZF && 0 !== VF || "loadoutUpgrade" === EF && (0 === VF || VF >= yF.loadoutOptionTiers.length) || "loadoutUnequip" === EF) return null;
      const pF = yF.loadoutOptionTiers[VF].loadoutTierCost;
      if (!yL(FF, pF)) return null;
      const uF = {
          ...yF,
          loadoutOptionOwnedTier: VF + 1
        },
        HF = ZF ? yF.loadoutOptionId : LF.loadoutSlotEquippedId;
      return {
        board: HL(rL(FF, pF), LF, HF, uF),
        notice: ZF ? AL("loadoutNoticeUnlocked", UF) : AL("loadoutNoticeUpgraded", UF, VF + 1)
      }
    }

    function uL(FF, LF, yF, EF) {
      const VF = yF.loadoutOptionOwnedTier > 0,
        UF = yF.loadoutOptionName;
      if ("loadoutEquip" === EF && VF) return {
        board: HL(FF, LF, yF.loadoutOptionId, null),
        notice: AL("loadoutNoticeEquipped", UF)
      };
      const ZF = yF.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== EF || VF || !yL(FF, ZF) ? null : {
        board: HL(rL(FF, ZF), LF, yF.loadoutOptionId, {
          ...yF,
          loadoutOptionOwnedTier: 1
        }),
        notice: AL("loadoutNoticeUnlocked", UF)
      }
    }

    function HL(FF, LF, yF, EF) {
      const VF = {
        ...LF,
        loadoutSlotEquippedId: yF,
        loadoutSlotOptions: LF.loadoutSlotOptions.map((FF => null !== EF && FF.loadoutOptionId === EF.loadoutOptionId ? EF : FF))
      };
      return {
        ...FF,
        loadoutSlots: FF.loadoutSlots.map((FF => FF === LF ? VF : FF))
      }
    }

    function NL(FF, LF) {
      return {
        ...FF,
        loadoutPerks: FF.loadoutPerks.map((FF => FF.loadoutPerkId === LF.loadoutPerkId ? LF : FF))
      }
    }

    function rL(FF, LF) {
      return {
        ...FF,
        loadoutCoins: FF.loadoutCoins - LF.loadoutCostCoins,
        loadoutHeldParts: FF.loadoutHeldParts.map((FF => {
          const yF = LF.loadoutCostParts.find((LF => LF.loadoutPartCurrency === FF.loadoutHeldPartCurrency));
          return yF ? {
            ...FF,
            loadoutHeldPartAmount: FF.loadoutHeldPartAmount - yF.loadoutPartAmount
          } : FF
        }))
      }
    }

    function AL(FF, LF) {
      return {
        loadoutNoticeKey: FF,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: LF,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const CL = "containmentLoadoutView";
    class JL extends LL {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, yF, EF, ((FF, LF) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: FF,
            loadoutOptionId: LF
          }
        })), ZL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = FF => {
          this.slot = FF, this.selectedId = GL(this.board, FF), this.emit()
        }
      }
      messageOpens(FF) {
        return FF.loadoutMessageOpens
      }
      messageNotice(FF) {
        return FF.loadoutNotice
      }
      openingSelection(FF) {
        return GL(FF, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }

    function GL(FF, LF) {
      if ("loadoutPerks" === LF) {
        var yF;
        const LF = FF.loadoutPerks;
        return (null !== (yF = LF.find((FF => FF.loadoutPerkEquipped))) && void 0 !== yF ? yF : LF[0]).loadoutPerkId
      }
      return VL(FF, LF).loadoutSlotEquippedId
    }
    const eL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var bL = yF(39043),
      vL = yF(1563);
    const QL = {
        loadoutPrimary: `${gF}:loadoutSlotPrimary`,
        loadoutSecondary: `${gF}:loadoutSlotSecondary`,
        loadoutOffensive: `${gF}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${gF}:loadoutSlotSelfHelp`,
        loadoutArmour: `${gF}:loadoutSlotArmour`,
        loadoutPerks: `${gF}:loadoutSlotPerks`
      },
      ML = {
        section: "right",
        EJ: "bottom",
        act: "top"
      },
      wL = (0, EF.createContext)({
        step: null,
        targetRef: () => {}
      });

    function aL() {
      const {
        step: FF,
        targetRef: LF
      } = (0, EF.useContext)(wL);
      return (yF, EF) => (null === FF || void 0 === FF ? void 0 : FF.kind) === yF && FF.id === EF ? LF : void 0
    }

    function RL(FF, LF) {
      const yF = LF.loadoutTargetId;
      if ("loadoutPerks" === LF.loadoutTargetSection) {
        const LF = FF.loadoutPerks.find((FF => FF.loadoutPerkId === yF));
        return {
          name: LF.loadoutPerkName,
          owned: LF.loadoutPerkOwned,
          equipped: LF.loadoutPerkEquipped
        }
      }
      const EF = VL(FF, LF.loadoutTargetSection),
        VF = EF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === yF));
      return {
        name: VF.loadoutOptionName,
        owned: VF.loadoutOptionOwnedTier > 0,
        equipped: EF.loadoutSlotEquippedId === yF
      }
    }

    function qL(FF, LF, yF, EF) {
      const [VF, UF] = FF(`${gF}:${LF}`, {
        [yF]: "\x01"
      }).split("\x01");
      return (0, qF.jsxs)(qF.Fragment, {
        children: [VF, (0, qF.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: EF
        }), UF]
      })
    }

    function gL(FF) {
      let {
        view: LF,
        onDismiss: yF,
        children: VF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = LF.loadout, pF = LF.open ? ZF.loadoutWalkthrough.map((FF => ({
        target: FF,
        info: RL(ZF, FF)
      }))).find((FF => {
        let {
          info: LF
        } = FF;
        return !LF.equipped
      })) : void 0;
      let uF = null,
        HF = null;
      if (void 0 !== pF) {
        const {
          target: FF,
          info: yF
        } = pF;
        LF.slot !== FF.loadoutTargetSection ? (uF = {
          kind: "section",
          id: FF.loadoutTargetSection
        }, HF = qL(UF, "loadoutWalkthroughSection", "section", UF(QL[FF.loadoutTargetSection]))) : LF.selectedId !== FF.loadoutTargetId ? (uF = {
          kind: "EJ",
          id: FF.loadoutTargetId
        }, HF = qL(UF, "loadoutWalkthroughPick", "name", yF.name)) : (uF = {
          kind: "act",
          id: FF.loadoutTargetId
        }, HF = qL(UF, yF.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", yF.name))
      }
      const NF = null === uF ? null : function(FF) {
          return `${FF.kind}:${FF.id}`
        }(uF),
        [AF, CF] = (0, EF.useState)(null),
        JF = (0, EF.useCallback)((FF => {
          CF((LF => null !== FF ? {
            key: NF,
            node: FF
          } : (null === LF || void 0 === LF ? void 0 : LF.key) === NF ? null : LF))
        }), [NF]),
        GF = null !== NF && (null === AF || void 0 === AF ? void 0 : AF.key) === NF ? AF.node : null;
      return (0, qF.jsxs)(wL.Provider, {
        value: {
          step: uF,
          targetRef: JF
        },
        children: [VF, null !== uF && null !== GF && (0, qF.jsx)(fL, {
          target: GF,
          placement: ML[uF.kind],
          onDismiss: yF,
          children: HF
        }, NF)]
      })
    }

    function fL(FF) {
      let {
        target: LF,
        placement: yF,
        onDismiss: VF,
        children: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)(), pF = (0, EF.useRef)(LF);
      return pF.current = LF, (0, vL.p)("popup", pF, VF), (0, qF.jsxs)(bL.g, {
        target: LF,
        placement: yF,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, qF.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, qF.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: eL,
            alt: "",
            draggable: !1
          }), (0, qF.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: ZF(`${gF}:operatorName`)
          }), (0, qF.jsx)(JF.h, {
            onClick: VF,
            ariaLabel: ZF(`${gF}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, qF.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: UF
        })]
      })
    }
    const tL = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function XL(FF) {
      let {
        cost: LF,
        loadout: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)();
      return LF.loadoutCostCoins <= 0 && 0 === LF.loadoutCostParts.length ? (0, qF.jsx)("span", {
        className: "LoadoutCost",
        children: EF(`${gF}:loadoutFree`)
      }) : (0, qF.jsxs)("span", {
        className: "LoadoutCost",
        children: [LF.loadoutCostCoins > 0 && (0, qF.jsx)(PF, {
          itemName: fF,
          amount: LF.loadoutCostCoins,
          held: yF.loadoutCoins
        }), LF.loadoutCostParts.map((FF => {
          const LF = EL(yF, FF.loadoutPartCurrency);
          return (0, qF.jsx)(PF, {
            itemName: LF.loadoutHeldPartItem,
            amount: FF.loadoutPartAmount,
            held: LF.loadoutHeldPartAmount
          }, FF.loadoutPartCurrency)
        }))]
      })
    }
    const kL = {
      loadoutStatFireRate: `${gF}:loadoutUnitPerMinute`,
      loadoutStatReload: `${gF}:loadoutUnitSeconds`,
      loadoutStatResupply: `${gF}:loadoutUnitSeconds`
    };

    function PL(FF) {
      return "loadoutStatPotency" === FF.loadoutStatKind ? (0, dF.B)(FF.loadoutStatValue) : String(FF.loadoutStatValue)
    }

    function nL(FF) {
      var LF;
      let {
        option: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), VF = yF.loadoutOptionTiers, UF = null === (LF = VF[0]) || void 0 === LF ? void 0 : LF.loadoutTierStats.map((FF => FF.loadoutStatKind));
      if (!UF || 0 === UF.length) return null;
      const ZF = yF.loadoutOptionOwnedTier,
        pF = (FF, LF) => {
          var yF;
          return null === (yF = VF[FF]) || void 0 === yF ? void 0 : yF.loadoutTierStats.find((FF => FF.loadoutStatKind === LF))
        };
      return (0, qF.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, qF.jsx)("thead", {
          children: (0, qF.jsxs)("tr", {
            children: [(0, qF.jsx)("th", {}), VF.map(((FF, LF) => (0, qF.jsx)("th", {
              className: HF()({
                Current: LF + 1 === ZF,
                Next: LF === ZF
              }),
              children: EF(`${gF}:loadoutTier`, {
                tier: (0, dF.B)(LF + 1)
              })
            }, LF)))]
          })
        }), (0, qF.jsx)("tbody", {
          children: UF.map((FF => {
            const LF = kL[FF];
            return (0, qF.jsxs)("tr", {
              children: [(0, qF.jsxs)("th", {
                scope: "row",
                children: [EF(`${gF}:${FF}`), LF && (0, qF.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: EF(LF)
                })]
              }), VF.map(((LF, yF) => {
                const EF = pF(yF, FF),
                  VF = yF > 0 ? pF(yF - 1, FF) : void 0,
                  UF = EF && VF ? EF.loadoutStatValue - VF.loadoutStatValue : 0,
                  uF = tL.has(FF) ? UF < 0 : UF > 0,
                  NF = yF === ZF;
                return (0, qF.jsxs)("td", {
                  className: HF()({
                    Current: yF + 1 === ZF,
                    Next: NF,
                    Gain: uF,
                    Owned: yF < ZF
                  }),
                  children: [NF && uF && (0, qF.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: UF < 0 ? "\u25bc" : "\u25b2"
                  }), EF ? PL(EF) : "-"]
                }, yF)
              }))]
            }, FF)
          }))
        })]
      })
    }

    function IL(FF) {
      let {
        view: LF,
        controller: yF,
        slot: EF,
        option: VF
      } = FF;
      const {
        t: UF
      } = (0, rF.H)(), ZF = LF.loadout, pF = VF.loadoutOptionOwnedTier, uF = VF.loadoutOptionTiers.length, HF = EF.loadoutSlotEquippedId === VF.loadoutOptionId, NF = pF < uF ? VF.loadoutOptionTiers[pF].loadoutTierCost : null, AF = null !== NF && yL(ZF, NF), CF = VF.loadoutOptionId, GF = aL();
      return (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(WL, {
          icon: VF.loadoutOptionIcon,
          name: VF.loadoutOptionName,
          status: 0 === pF ? UF(`${gF}:loadoutLocked`) : uF > 1 ? UF(`${gF}:loadoutTier`, {
            tier: (0, dF.B)(pF)
          }) : null,
          locked: 0 === pF,
          equipped: HF
        }), (0, qF.jsx)("p", {
          className: "BoardDescription",
          children: VF.loadoutOptionDescription
        }), (0, qF.jsx)(nL, {
          option: VF
        }), (0, qF.jsxs)("div", {
          ref: GF("act", CF),
          className: "BoardActions",
          children: [null !== NF && (0, qF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qF.jsx)(XL, {
              cost: NF,
              loadout: ZF
            }), (0, qF.jsx)(JF.i, {
              disabled: !AF || LF.pending,
              onClick: () => {
                yF.act(0 === pF ? "loadoutUnlock" : "loadoutUpgrade", CF)
              },
              children: 0 === pF ? UF(`${gF}:loadoutUnlock`) : UF(`${gF}:loadoutUpgrade`, {
                tier: (0, dF.B)(pF + 1)
              })
            })]
          }), null === NF && uF > 1 && (0, qF.jsx)("span", {
            className: "BoardHint",
            children: UF(`${gF}:loadoutMaxed`)
          }), pF > 0 && !HF && (0, qF.jsx)(JF.d, {
            disabled: LF.pending,
            onClick: () => {
              yF.act("loadoutEquip", CF)
            },
            children: UF(`${gF}:loadoutEquip`)
          })]
        })]
      })
    }

    function DL(FF) {
      let {
        view: LF,
        controller: yF,
        perk: EF
      } = FF;
      const {
        t: VF
      } = (0, rF.H)(), UF = LF.loadout, ZF = UL(UF), pF = EF.loadoutPerkId, uF = aL();
      return (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(WL, {
          icon: EF.loadoutPerkIcon,
          name: EF.loadoutPerkName,
          status: EF.loadoutPerkOwned ? null : VF(`${gF}:loadoutLocked`),
          locked: !EF.loadoutPerkOwned,
          equipped: EF.loadoutPerkEquipped
        }), (0, qF.jsx)("p", {
          className: "BoardDescription",
          children: EF.loadoutPerkDescription
        }), (0, qF.jsxs)("div", {
          ref: uF("act", pF),
          className: "BoardActions",
          children: [!EF.loadoutPerkOwned && (0, qF.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qF.jsx)(XL, {
              cost: EF.loadoutPerkCost,
              loadout: UF
            }), (0, qF.jsx)(JF.i, {
              disabled: !yL(UF, EF.loadoutPerkCost) || LF.pending,
              onClick: () => {
                yF.act("loadoutUnlock", pF)
              },
              children: VF(`${gF}:loadoutUnlock`)
            })]
          }), EF.loadoutPerkOwned && !EF.loadoutPerkEquipped && (0, qF.jsx)(JF.d, {
            disabled: ZF || LF.pending,
            onClick: () => {
              yF.act("loadoutEquip", pF)
            },
            children: VF(`${gF}:loadoutEquip`)
          }), EF.loadoutPerkOwned && !EF.loadoutPerkEquipped && ZF && (0, qF.jsx)("span", {
            className: "BoardHint",
            children: VF(`${gF}:loadoutSocketsFullHint`)
          }), EF.loadoutPerkEquipped && (0, qF.jsx)(JF.R, {
            disabled: LF.pending,
            onClick: () => {
              yF.act("loadoutUnequip", pF)
            },
            children: VF(`${gF}:loadoutUnequip`)
          })]
        })]
      })
    }

    function WL(FF) {
      let {
        icon: LF,
        name: yF,
        status: EF,
        locked: VF,
        equipped: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)();
      return (0, qF.jsxs)(WF, {
        icon: (0, qF.jsx)(XF, {
          itemName: LF
        }),
        name: yF,
        children: [null !== EF && (0, qF.jsx)("span", {
          className: HF()("LoadoutStatusText", {
            Locked: VF
          }),
          children: EF
        }), UF && (0, qF.jsx)("span", {
          className: "BoardBadge",
          children: ZF(`${gF}:loadoutEquippedBadge`)
        })]
      })
    }

    function KL(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const EF = LF.loadout;
      if ("loadoutPerks" === LF.slot) {
        const FF = EF.loadoutPerks.find((FF => FF.loadoutPerkId === LF.selectedId));
        return (0, qF.jsx)("section", {
          className: "BoardDetail",
          children: FF && (0, qF.jsx)(DL, {
            view: LF,
            controller: yF,
            perk: FF
          })
        })
      }
      const VF = VL(EF, LF.slot),
        UF = VF.loadoutSlotOptions.find((FF => FF.loadoutOptionId === LF.selectedId));
      return (0, qF.jsx)("section", {
        className: "BoardDetail",
        children: UF && (0, qF.jsx)(IL, {
          view: LF,
          controller: yF,
          slot: VF,
          option: UF
        })
      })
    }

    function cL(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), VF = LF.loadout, UF = aL();
      return (0, qF.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": EF(`${gF}:loadoutKit`),
        children: [VF.loadoutSlots.map((FF => {
          const VF = FF.loadoutSlotOptions.find((LF => LF.loadoutOptionId === FF.loadoutSlotEquippedId));
          return (0, qF.jsxs)("button", {
            ref: UF("section", FF.loadoutSlotKind),
            type: "button",
            className: HF()("LoadoutKitSlot", {
              Selected: LF.slot === FF.loadoutSlotKind
            }),
            onClick: () => {
              yF.selectSlot(FF.loadoutSlotKind)
            },
            children: [(0, qF.jsx)("span", {
              className: "LoadoutKitIcon",
              children: VF && (0, qF.jsx)(XF, {
                itemName: VF.loadoutOptionIcon
              })
            }), (0, qF.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, qF.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, qF.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: EF(QL[FF.loadoutSlotKind])
                }), VF && (0, qF.jsx)(FL.d, {
                  owned: VF.loadoutOptionOwnedTier,
                  total: VF.loadoutOptionTiers.length
                })]
              }), (0, qF.jsx)("span", {
                className: "LoadoutKitName",
                children: null === VF || void 0 === VF ? void 0 : VF.loadoutOptionName
              })]
            })]
          }, FF.loadoutSlotKind)
        })), (0, qF.jsx)(mL, {
          view: LF,
          controller: yF
        })]
      })
    }

    function mL(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, rF.H)(), VF = LF.loadout, UF = VF.loadoutPerks.filter((FF => FF.loadoutPerkEquipped)), ZF = aL();
      return (0, qF.jsxs)("button", {
        ref: ZF("section", "loadoutPerks"),
        type: "button",
        className: HF()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === LF.slot
        }),
        onClick: () => {
          yF.selectSlot("loadoutPerks")
        },
        children: [(0, qF.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, qF.jsx)("span", {
            className: "LoadoutKitLabel",
            children: EF(QL.loadoutPerks)
          }), (0, qF.jsx)("span", {
            className: "LoadoutPerkCount",
            children: EF(`${gF}:loadoutPerkCount`, {
              equipped: String(UF.length),
              max: String(VF.loadoutMaxPerks)
            })
          })]
        }), (0, qF.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: VF.loadoutMaxPerks
          }, ((FF, LF) => {
            const yF = UF[LF];
            return (0, qF.jsxs)("span", {
              className: HF()("LoadoutSocket", {
                Filled: yF,
                Empty: !yF
              }),
              children: [(0, qF.jsx)("span", {
                className: "LoadoutSocketWell",
                children: yF && (0, qF.jsx)(XF, {
                  itemName: yF.loadoutPerkIcon
                })
              }), (0, qF.jsx)("span", {
                className: "LoadoutSocketName",
                children: yF ? yF.loadoutPerkName : EF(`${gF}:loadoutPerkSocketEmpty`)
              })]
            }, LF)
          }))
        })]
      })
    }

    function hL(FF) {
      let {
        icon: LF,
        name: yF,
        selected: EF,
        equipped: VF,
        locked: UF,
        ownedTier: ZF,
        tiers: pF,
        buttonRef: uF,
        onSelect: HF
      } = FF;
      const {
        t: NF
      } = (0, rF.H)();
      return (0, qF.jsxs)(DF, {
        icon: (0, qF.jsx)(XF, {
          itemName: LF
        }),
        name: yF,
        selected: EF,
        locked: UF,
        buttonRef: uF,
        onSelect: HF,
        children: [VF && (0, qF.jsx)("span", {
          className: "BoardBadge",
          children: NF(`${gF}:loadoutEquippedBadge`)
        }), UF && (0, qF.jsx)("span", {
          className: "BoardBadge Muted",
          children: NF(`${gF}:loadoutLocked`)
        }), !UF && (0, qF.jsx)(FL.d, {
          owned: ZF,
          total: pF
        })]
      })
    }

    function zL(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const EF = LF.loadout,
        VF = aL();
      if ("loadoutPerks" === LF.slot) return (0, qF.jsx)("div", {
        className: "BoardTiles",
        children: EF.loadoutPerks.map((FF => (0, qF.jsx)(hL, {
          icon: FF.loadoutPerkIcon,
          name: FF.loadoutPerkName,
          selected: LF.selectedId === FF.loadoutPerkId,
          equipped: FF.loadoutPerkEquipped,
          locked: !FF.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: VF("EJ", FF.loadoutPerkId),
          onSelect: () => {
            yF.select(FF.loadoutPerkId)
          }
        }, FF.loadoutPerkId)))
      });
      const UF = VL(EF, LF.slot);
      return (0, qF.jsx)("div", {
        className: "BoardTiles",
        children: UF.loadoutSlotOptions.map((FF => (0, qF.jsx)(hL, {
          icon: FF.loadoutOptionIcon,
          name: FF.loadoutOptionName,
          selected: LF.selectedId === FF.loadoutOptionId,
          equipped: UF.loadoutSlotEquippedId === FF.loadoutOptionId,
          locked: 0 === FF.loadoutOptionOwnedTier,
          ownedTier: FF.loadoutOptionOwnedTier,
          tiers: FF.loadoutOptionTiers.length,
          buttonRef: VF("EJ", FF.loadoutOptionId),
          onSelect: () => {
            yF.select(FF.loadoutOptionId)
          }
        }, FF.loadoutOptionId)))
      })
    }

    function BL(FF) {
      let {
        loadout: LF
      } = FF;
      return (0, qF.jsx)(KF, {
        coins: LF.loadoutCoins,
        children: LF.loadoutHeldParts.filter((FF => FF.loadoutHeldPartAmount > 0)).map((FF => (0, qF.jsx)(PF, {
          itemName: FF.loadoutHeldPartItem,
          amount: FF.loadoutHeldPartAmount
        }, FF.loadoutHeldPartCurrency)))
      })
    }

    function oL(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, NF.g)(CL, LF.getSnapshot()),
        {
          t: EF
        } = (0, rF.H)();
      if (null === yF.loadout) return null;
      const VF = yF.notice;
      return (0, qF.jsx)(gL, {
        view: yF,
        onDismiss: LF.dismiss,
        children: (0, qF.jsxs)(tF, {
          open: yF.open,
          onDismiss: LF.dismiss,
          title: EF(`${gF}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, qF.jsx)(BL, {
            loadout: yF.loadout
          }),
          statusRefused: null === VF || void 0 === VF ? void 0 : VF.loadoutNoticeRefused,
          status: (0, qF.jsxs)(qF.Fragment, {
            children: [(0, qF.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: EF(`${gF}:loadoutRadioBadge`)
            }), null !== VF && EF(`${gF}:${VF.loadoutNoticeKey}`, {
              name: VF.loadoutNoticeName,
              tier: (0, dF.B)(VF.loadoutNoticeTier),
              max: String(yF.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, qF.jsx)(cL, {
            view: yF,
            controller: LF
          }), (0, qF.jsx)(zL, {
            view: yF,
            controller: LF
          }), (0, qF.jsx)(KL, {
            view: yF,
            controller: LF
          })]
        })
      })
    }

    function sL(FF, LF, yF) {
      const EF = FF.locatorEntries.find((FF => FF.locatorEntryId === yF));
      if (!EF) return null;
      const VF = EF.locatorEntryName;
      if ("locatorDisarm" === LF) return EF.locatorEntryArmed ? {
        board: SL(FF, null),
        notice: lL("locatorNoticeDisarmed", VF)
      } : null;
      if ("locatorArm" === LF) return EF.locatorEntryOwned && !EF.locatorEntryArmed ? {
        board: SL(FF, yF),
        notice: lL("locatorNoticeArmed", VF)
      } : null;
      if (EF.locatorEntryOwned || FF.locatorCoins < EF.locatorEntryPrice) return null;
      const UF = SL({
        ...FF,
        locatorCoins: FF.locatorCoins - EF.locatorEntryPrice
      }, yF);
      return {
        board: {
          ...UF,
          locatorEntries: UF.locatorEntries.map((FF => FF.locatorEntryId === yF ? {
            ...FF,
            locatorEntryOwned: !0
          } : FF))
        },
        notice: lL("locatorNoticeBought", VF)
      }
    }

    function SL(FF, LF) {
      return {
        ...FF,
        locatorEntries: FF.locatorEntries.map((FF => {
          const yF = FF.locatorEntryId === LF;
          return FF.locatorEntryArmed === yF ? FF : {
            ...FF,
            locatorEntryArmed: yF
          }
        }))
      }
    }

    function lL(FF, LF) {
      return {
        locatorNoticeKey: FF,
        locatorNoticeRefused: !1,
        locatorNoticeName: LF
      }
    }
    const OL = "containmentLocatorView";
    class jL extends LL {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, yF, EF, ((FF, LF) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: FF,
            locatorAnomalyId: LF
          }
        })), sL), this.snapshot = this.buildSnapshot()
      }
      messageOpens(FF) {
        return FF.locatorMessageOpens
      }
      messageNotice(FF) {
        return FF.locatorNotice
      }
      openingSelection(FF) {
        var LF;
        const yF = FF.locatorEntries;
        return (null !== (LF = yF.find((FF => FF.locatorEntryArmed))) && void 0 !== LF ? LF : yF[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }
    const YL = {
        locatorContained: `${gF}:locatorFlavourContained`,
        locatorEncountered: `${gF}:locatorFlavourEncountered`,
        locatorUnseen: `${gF}:locatorFlavourUnseen`
      },
      xL = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${gF}:locatorAttunedNormal`,
        codexHardOnly: `${gF}:locatorAttunedHard`
      };

    function TL() {
      return (0, qF.jsx)(qF.Fragment, {
        children: Array.from({
          length: 5
        }, ((FF, LF) => (0, qF.jsx)("span", {
          className: "LocatorFly",
          children: (0, qF.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, LF)))
      })
    }

    function iL(FF) {
      let {
        entry: LF
      } = FF;
      const {
        t: yF
      } = (0, rF.H)();
      return LF.locatorEntryArmed ? (0, qF.jsx)("span", {
        className: "BoardBadge Armed",
        children: yF(`${gF}:locatorArmedBadge`)
      }) : LF.locatorEntryOwned ? (0, qF.jsx)("span", {
        className: "BoardBadge",
        children: yF(`${gF}:locatorOwnedBadge`)
      }) : null
    }

    function dL(FF) {
      let {
        entry: LF,
        coins: yF,
        inTile: EF = !1
      } = FF;
      return (0, qF.jsx)(PF, {
        itemName: fF,
        amount: LF.locatorEntryPrice,
        held: yF,
        inTile: EF
      })
    }

    function Fy(FF) {
      let {
        view: LF,
        controller: yF,
        entry: EF
      } = FF;
      const {
        t: VF
      } = (0, rF.H)(), UF = EF.locatorEntryId, ZF = LF.locators.locatorEntries.find((FF => FF.locatorEntryArmed && FF !== EF));
      return (0, qF.jsxs)("div", {
        className: "BoardActions",
        children: [EF.locatorEntryArmed && (0, qF.jsx)(JF.R, {
          disabled: LF.pending,
          onClick: () => {
            yF.act("locatorDisarm", UF)
          },
          children: VF(`${gF}:locatorDisarm`)
        }), EF.locatorEntryOwned && !EF.locatorEntryArmed && (0, qF.jsx)(JF.d, {
          disabled: LF.pending,
          onClick: () => {
            yF.act("locatorArm", UF)
          },
          children: VF(`${gF}:locatorArm`)
        }), !EF.locatorEntryOwned && (0, qF.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, qF.jsx)(dL, {
            entry: EF,
            coins: LF.locators.locatorCoins
          }), (0, qF.jsx)(JF.i, {
            disabled: LF.locators.locatorCoins < EF.locatorEntryPrice || LF.pending,
            onClick: () => {
              yF.act("locatorBuy", UF)
            },
            children: VF(`${gF}:locatorBuy`)
          })]
        }), ZF && !EF.locatorEntryArmed && (0, qF.jsx)("span", {
          className: "BoardHint",
          children: VF(`${gF}:locatorReplacesHint`, {
            name: ZF.locatorEntryName
          })
        })]
      })
    }

    function Ly(FF) {
      let {
        entry: LF
      } = FF;
      return "locatorUnseen" === LF.locatorEntryStanding ? (0, qF.jsx)(XF, {
        itemName: "Compass"
      }) : (0, qF.jsx)(kF, {
        anomalyId: LF.locatorEntryId,
        caught: "locatorContained" === LF.locatorEntryStanding
      })
    }

    function yy(FF) {
      let {
        view: LF,
        controller: yF,
        entry: EF
      } = FF;
      const {
        t: VF
      } = (0, rF.H)(), UF = xL[EF.locatorEntryDifficulty];
      return (0, qF.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, qF.jsxs)("div", {
          className: HF()("LocatorLabel", {
            Armed: EF.locatorEntryArmed
          }),
          children: [(0, qF.jsx)(WF, {
            icon: (0, qF.jsx)(Ly, {
              entry: EF
            }),
            name: VF(`${gF}:locatorName`, {
              name: EF.locatorEntryName
            }),
            children: (0, qF.jsx)(iL, {
              entry: EF
            })
          }), (0, qF.jsx)("p", {
            className: "BoardDescription",
            children: VF(EF.locatorEntryArmed ? `${gF}:locatorFlavourArmed` : YL[EF.locatorEntryStanding])
          }), null !== UF && (0, qF.jsx)("p", {
            className: "LocatorAttuned",
            children: VF(UF)
          }), (0, qF.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: VF(`${gF}:locatorUsage`)
          })]
        }), (0, qF.jsx)(Fy, {
          view: LF,
          controller: yF,
          entry: EF
        })]
      })
    }

    function Ey(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, NF.g)(OL, LF.getSnapshot()),
        {
          t: EF
        } = (0, rF.H)(),
        VF = yF.locators;
      if (null === VF) return null;
      const UF = VF.locatorEntries.find((FF => FF.locatorEntryId === yF.selectedId)),
        ZF = yF.notice;
      return (0, qF.jsxs)(tF, {
        open: yF.open,
        onDismiss: LF.dismiss,
        title: EF(`${gF}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, qF.jsx)(TL, {}),
        headerExtra: (0, qF.jsx)(KF, {
          coins: VF.locatorCoins
        }),
        statusRefused: null === ZF || void 0 === ZF ? void 0 : ZF.locatorNoticeRefused,
        status: (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: EF(`${gF}:locatorKeeperName`)
          }), null !== ZF && EF(`${gF}:${ZF.locatorNoticeKey}`, {
            name: ZF.locatorNoticeName
          })]
        }),
        children: [(0, qF.jsx)("div", {
          className: "BoardTiles",
          children: VF.locatorEntries.map((FF => (0, qF.jsxs)(DF, {
            icon: (0, qF.jsx)(Ly, {
              entry: FF
            }),
            name: FF.locatorEntryName,
            selected: FF === UF,
            locked: !1,
            className: HF()("LocatorTag", {
              Armed: FF.locatorEntryArmed
            }),
            onSelect: () => {
              LF.select(FF.locatorEntryId)
            },
            children: [(0, qF.jsx)(iL, {
              entry: FF
            }), !FF.locatorEntryOwned && (0, qF.jsx)(dL, {
              entry: FF,
              coins: VF.locatorCoins,
              inTile: !0
            })]
          }, FF.locatorEntryId)))
        }), (0, qF.jsx)(yy, {
          view: yF,
          controller: LF,
          entry: UF
        })]
      })
    }

    function Vy(FF) {
      let {
        loadout: LF,
        codex: yF,
        locator: EF
      } = FF;
      return (0, qF.jsxs)(qF.Fragment, {
        children: [(0, qF.jsx)(oL, {
          controller: LF
        }), (0, qF.jsx)(iF, {
          controller: yF
        }), (0, qF.jsx)(Ey, {
          controller: EF
        })]
      })
    }
    var Uy = yF(45394);
    class Zy {
      constructor(FF) {
        this.sendMessageToServer = FF, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(FF, LF) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, LF(), this.notify()
        }), Uy.c), this.sendMessageToServer(FF), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    var py = yF(65659);
    const uy = new Map([
      ["npc_general", eL],
      ["npc_tentacle_guy", py]
    ]);

    function Hy(FF) {
      const LF = uy.get(FF);
      if (void 0 === LF) return null;
      const yF = document.createElement("img");
      return yF.src = LF, yF.alt = "", yF.draggable = !1, yF.style.imageRendering = "pixelated", yF
    }
    const Ny = function() {
      let FF, LF = !1,
        yF = null,
        uF = null;
      const HF = [],
        NF = FF => {
          for (const LF of HF) LF !== FF && LF.close();
          (0, pF.C)()
        },
        rF = FF => {
          FF && (0, pF.m)()
        },
        AF = new Zy((LF => {
          FF.sendMessageToServer(LF.messageType, LF.data)
        })),
        CF = new JL((FF => {
          ZF.j.Hr(CL, FF, !0)
        }), NF, rF, AF),
        JF = new hF((FF => {
          ZF.j.Hr(mF, FF, !0)
        }), NF, rF),
        GF = new jL((FF => {
          ZF.j.Hr(OL, FF, !0)
        }), NF, rF, AF);
      HF.push(CF, JF, GF);
      return {
        onCreate: LF => {
          FF = LF, yF = (0, pF.N)(null, {
            content: (0, EF.createElement)(Vy, {
              loadout: CF,
              codex: JF,
              locator: GF
            }),
            onClose: () => {
              for (const FF of HF) FF.close()
            }
          }), uF = (0, UF.g)(Hy)
        },
        onReceivedMessageFromServer: (FF, LF) => {
          "containmentLoadout" === FF ? CF.Ir(LF) : "containmentLoadoutClose" === FF ? CF.isOpen() && (CF.close(), (0, pF.k)()) : "containmentCodex" === FF ? JF.Ir(LF) : "containmentLocator" === FF && GF.Ir(LF)
        },
        Kr: () => {
          LF || VF.b.get("loadingOverlayVisible") || (LF = !0, FF.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var FF, LF;
          null === (FF = yF) || void 0 === FF || FF(), yF = null, null === (LF = uF) || void 0 === LF || LF(), uF = null;
          for (const yF of HF) yF.dispose();
          AF.dispose()
        }
      }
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
  65551: (FF, LF, yF) => {
    var EF = {
      "./breach-zero-uncaught.webp": 65555,
      "./breach-zero.webp": 65558,
      "./brood-father-uncaught.webp": 65564,
      "./brood-father.webp": 65570,
      "./carousel-uncaught.webp": 65574,
      "./carousel.webp": 65578,
      "./deadlock-uncaught.webp": 65586,
      "./deadlock.webp": 65591,
      "./doom-warlord-uncaught.webp": 65596,
      "./doom-warlord.webp": 65602,
      "./frost-revenant-uncaught.webp": 65608,
      "./frost-revenant.webp": 65611,
      "./hollow-choir-uncaught.webp": 65613,
      "./hollow-choir.webp": 65617,
      "./magma-warden-uncaught.webp": 65621,
      "./magma-warden.webp": 65623,
      "./patient-zero-uncaught.webp": 65629,
      "./patient-zero.webp": 65633,
      "./siege-engine-uncaught.webp": 65636,
      "./siege-engine.webp": 65640,
      "./warp-stalker-uncaught.webp": 65642,
      "./warp-stalker.webp": 65649
    };

    function VF(FF) {
      var LF = UF(FF);
      return yF(LF)
    }

    function UF(FF) {
      if (!yF.o(EF, FF)) {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }
      return EF[FF]
    }
    VF.keys = function() {
      return Object.keys(EF)
    }, VF.resolve = UF, FF.exports = VF, VF.id = 65551
  },
  65555: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65558: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65564: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65570: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65574: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65578: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65586: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65591: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65596: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65602: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65608: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65611: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65613: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65617: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65621: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65623: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65629: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65633: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65636: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65640: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65642: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65649: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65659: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);