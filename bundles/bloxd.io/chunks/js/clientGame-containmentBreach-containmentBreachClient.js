export const id = 17;
export const ids = [17];
export const modules = {
  39228: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1336);

    function KI(II) {
      let {
        owned: LI,
        total: eI
      } = II;
      return eI <= 1 ? null : (0, aI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eI
        }, ((II, eI) => (0, aI.jsx)("span", {
          className: XI()("TierPip", {
            Filled: eI < LI
          })
        }, eI)))
      })
    }
  },
  38957: (II, LI, eI) => {
    eI.d(LI, {
      e: () => mI,
      i: () => CI,
      m: () => wI,
      o: () => vI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(1750),
      fI = eI(1853),
      GI = eI(1745),
      uI = eI(1543),
      yI = eI(1438),
      TI = eI(38961),
      HI = eI(1336);

    function vI(II) {
      const [LI, eI] = (0, aI.useState)((() => (0, TI.m)(II)));
      return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
        eI((0, TI.m)(II))
      })))), [II]), LI
    }

    function cI(II, LI) {
      "function" === typeof II ? II(LI) : II && (II.current = LI)
    }

    function JI(II) {
      let {
        tutorial: LI,
        step: eI,
        enabled: AI = !0
      } = II;
      const XI = vI(LI);
      return AI && XI === eI
    }

    function BI(II, LI) {
      const eI = (0, TI.o)(II),
        AI = eI.indexOf(LI);
      return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
    }

    function hI(II, LI, eI, AI) {
      let {
        tutorial: XI,
        step: aI,
        waitForClick: KI = !1,
        onPrevious: SI
      } = II;
      const fI = LI && (0, TI.r)(XI, aI),
        GI = LI && !BI(XI, aI),
        yI = KI ? AI : eI;
      let HI = null;
      fI ? HI = () => {
        null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
      } : GI && (HI = () => {
        (0, TI.l)(XI)
      }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
    }

    function pI(II) {
      let {
        tutorial: LI,
        step: eI,
        text: AI,
        waitForClick: XI = !1,
        onPrevious: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), SI = BI(LI, eI);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialStepText",
          children: AI
        }), (0, HI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
            },
            children: KI("tutorial:back")
          }), !XI && (0, HI.jsx)(fI.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.f)(eI)
            },
            padDefaultFocus: !0,
            children: KI(SI ? "tutorial:done" : "tutorial:next")
          }), !SI && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.l)(LI)
            },
            children: KI("tutorial:skip")
          })]
        })]
      })
    }
    const zI = 6;

    function dI(II) {
      let {
        rect: LI,
        margin: eI
      } = II;
      const AI = Math.max(0, LI.top - eI),
        XI = LI.bottom + eI,
        aI = Math.max(0, LI.left - eI),
        KI = LI.right + eI;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: XI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: 0,
            width: aI,
            height: XI - AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: KI,
            right: 0,
            height: XI - AI
          }
        })]
      })
    }

    function CI(II) {
      let {
        target: LI,
        placement: eI,
        boxRef: AI,
        className: fI,
        spotlight: uI = !0,
        spotlightMargin: yI = zI,
        children: TI
      } = II;
      const {
        getArrowProps: vI,
        getTooltipProps: cI,
        setTooltipRef: JI,
        setTriggerRef: BI,
        update: hI
      } = (0, SI.e)({
        placement: eI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, yI]
      });
      (0, aI.useLayoutEffect)((() => {
        BI(LI)
      }), [LI, BI]);
      const pI = function(II, LI) {
        const [eI, AI] = (0, aI.useState)(null);
        return (0, aI.useEffect)((() => {
          if (!LI || !II) return void AI(null);
          let eI = 0,
            XI = null;
          const aI = () => {
            const LI = II.getBoundingClientRect();
            XI && LI.left === XI.left && LI.top === XI.top && LI.width === XI.width && LI.height === XI.height || (XI = LI, AI(LI)), eI = requestAnimationFrame(aI)
          };
          return aI(), () => {
            cancelAnimationFrame(eI)
          }
        }), [II, LI]), eI
      }(LI, uI);
      (0, aI.useEffect)((() => {
        null === hI || void 0 === hI || hI()
      }), [pI, hI]), (0, aI.useEffect)((() => {
        if (uI || !LI || !hI) return;
        const II = new ResizeObserver((() => {
          hI()
        }));
        return II.observe(LI), LI.parentElement && II.observe(LI.parentElement), () => {
          II.disconnect()
        }
      }), [LI, uI, hI]), (0, aI.useEffect)((() => {
        uI && (null === LI || void 0 === LI || LI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LI, uI]);
      const CI = (0, aI.useCallback)((II => {
        JI(II), AI && (AI.current = II)
      }), [JI, AI]);
      return (0, KI.createPortal)((0, HI.jsxs)(HI.Fragment, {
        children: [pI && (0, HI.jsx)(dI, {
          rect: pI,
          margin: yI
        }), (0, HI.jsxs)("div", {
          ref: CI,
          ...cI({
            className: XI()("tooltip-container SmallTextLight TutorialStep", fI)
          }),
          children: [TI, (0, HI.jsx)("div", {
            ...vI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GI.h)())
    }
    const wI = (0, aI.forwardRef)((function(II, LI) {
      let {
        placement: eI = "right",
        children: AI,
        ...XI
      } = II;
      const KI = JI(XI),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null);
      hI(XI, KI, SI, fI);
      const [GI, uI] = (0, aI.useState)(null), yI = AI.ref, TI = (0, aI.useCallback)((II => {
        fI.current = II, uI(II), cI(LI, II), cI(yI, II)
      }), [LI, yI]);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, aI.cloneElement)(AI, {
          ref: TI
        }), KI && (0, HI.jsx)(CI, {
          target: GI,
          placement: eI,
          boxRef: SI,
          children: (0, HI.jsx)(pI, {
            ...XI
          })
        })]
      })
    }));

    function mI(II) {
      const LI = JI(II),
        eI = (0, aI.useRef)(null);
      return hI(II, LI, eI, null), LI ? (0, KI.createPortal)((0, HI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, HI.jsx)("div", {
          ref: eI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, HI.jsx)(pI, {
            ...II
          })
        })
      }), (0, GI.h)()) : null
    }
  },
  65792: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    class AI {
      constructor(II, LI, eI) {
        this.zy = II, this.beforeOpen = LI, this.afterClose = eI, this.open = !1, this.Av = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Av && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Av = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Av || (this.snapshot = this.buildSnapshot(), this.zy(this.snapshot))
      }
    }
  },
  65648: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => ue
    });
    var AI = eI(73);
    var XI = eI(26),
      aI = eI(2700),
      KI = eI(29),
      SI = eI(4155),
      fI = eI(1309),
      GI = eI.n(fI),
      uI = eI(1840),
      yI = eI(1438),
      TI = eI(6828),
      HI = eI(1871),
      vI = eI(1853),
      cI = eI(2706),
      JI = eI(1745),
      BI = eI(2492),
      hI = eI(2593),
      pI = eI(162);
    const zI = eI(65654),
      dI = Object.fromEntries(zI.keys().map((II => [II.replace(/^\.\/(.*)\.webp$/, "$1"), zI(II)]))),
      CI = new Set;

    function wI(II, LI) {
      const eI = LI ? II : `${II}-uncaught`,
        AI = (0, pI.b)(dI, eI);
      return void 0 !== AI || CI.has(eI) || (CI.add(eI), console.warn(`Containment Breach has no mugshot ${eI}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), AI
    }
    var mI = eI(1336);
    const UI = "containmentBreach",
      sI = "Gold Coin";

    function WI(II) {
      let {
        open: LI,
        onDismiss: eI,
        title: AI,
        className: XI,
        decor: aI,
        headerExtra: KI,
        status: SI,
        statusRefused: fI = !1,
        children: uI
      } = II;
      const yI = `${XI}Title`;
      return (0, mI.jsx)(TI.b, {
        show: LI,
        close: eI,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, mI.jsxs)("section", {
          className: GI()("ContainmentBoardPanel", XI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": yI,
          children: [aI && (0, mI.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: aI
          }), (0, mI.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, mI.jsx)("h2", {
              id: yI,
              className: "VisuallyHidden",
              children: AI
            }), KI, (0, mI.jsx)(vI.i, {
              onClick: eI
            })]
          }), (0, mI.jsx)("div", {
            className: "BoardBody",
            children: uI
          }), void 0 !== SI && (0, mI.jsx)("footer", {
            className: GI()("BoardStatus", {
              Refused: fI
            }),
            children: SI
          })]
        })
      })
    }

    function FI(II) {
      let {
        itemName: LI
      } = II;
      return (0, mI.jsx)(cI.b, {
        itemName: LI,
        amount: 0
      })
    }

    function lI(II) {
      let {
        anomalyId: LI,
        caught: eI
      } = II;
      const XI = (0, AI.useRef)(null);
      return (0, HI.e)(XI, !eI), (0, mI.jsx)("span", {
        ref: XI,
        className: GI()("BoardMugshot", {
          Uncaught: !eI
        }),
        children: (0, mI.jsx)("img", {
          src: wI(LI, eI),
          alt: "",
          draggable: !1
        })
      })
    }

    function nI(II) {
      let {
        itemName: LI,
        amount: eI,
        held: AI,
        inTile: XI = !1
      } = II;
      return (0, mI.jsx)(JI.c, {
        delayShow: 200,
        hoverOnly: XI,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, mI.jsx)(OI, {
          itemName: LI,
          amount: eI,
          held: AI
        }),
        children: (0, mI.jsxs)("span", {
          className: GI()("BoardChip", {
            Short: void 0 !== AI && AI < eI
          }),
          children: [(0, mI.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, mI.jsx)(FI, {
              itemName: LI
            })
          }), eI.toLocaleString()]
        })
      })
    }
    const DI = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function OI(II) {
      var LI;
      let {
        itemName: eI,
        amount: AI,
        held: XI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = (0, hI.i)("itemInfo", (II => II[eI])), {
        lore: SI,
        droppedBy: fI
      } = function(II) {
        if ("string" !== typeof II) return {
          lore: II,
          droppedBy: null
        };
        const LI = DI.exec(II);
        return null === LI ? {
          lore: II,
          droppedBy: null
        } : {
          lore: "" === LI[1] ? void 0 : LI[1],
          droppedBy: LI[2]
        }
      }(null === KI || void 0 === KI ? void 0 : KI.description);
      return (0, mI.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, mI.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, mI.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, mI.jsx)(FI, {
              itemName: eI
            })
          }), (0, mI.jsx)(BI.b, {
            text: null !== (LI = null === KI || void 0 === KI ? void 0 : KI.displayName) && void 0 !== LI ? LI : eI,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== SI || null !== fI) && (0, mI.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== SI && (0, mI.jsx)(BI.b, {
            text: SI,
            className: "BoardChipTooltipDescription"
          }), null !== fI && (0, mI.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, mI.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: aI(`${UI}:chipDroppedBy`)
            }), fI]
          })]
        }), void 0 !== XI && (0, mI.jsxs)("div", {
          className: GI()("BoardChipTooltipHeld", {
            Short: XI < AI
          }),
          children: [(0, mI.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: aI(`${UI}:chipYouHave`)
          }), (0, mI.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, mI.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: XI.toLocaleString()
            }), ` / ${AI.toLocaleString()}`]
          }), (0, mI.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, mI.jsx)("span", {
              style: {
                width: (AI > 0 ? 100 * Math.min(1, XI / AI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function MI(II) {
      let {
        icon: LI,
        name: eI,
        selected: AI,
        locked: XI,
        className: aI,
        buttonRef: KI,
        onSelect: SI,
        children: fI
      } = II;
      return (0, mI.jsxs)("button", {
        ref: KI,
        type: "button",
        className: GI()("BoardTile", aI, {
          Selected: AI,
          Locked: XI
        }),
        onClick: SI,
        children: [(0, mI.jsx)("span", {
          className: "BoardTileIcon",
          children: LI
        }), (0, mI.jsx)("span", {
          className: "BoardTileName",
          children: eI
        }), fI]
      })
    }

    function NI(II) {
      let {
        icon: LI,
        name: eI,
        children: AI
      } = II;
      return (0, mI.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, mI.jsx)("span", {
          className: "BoardDetailIcon",
          children: LI
        }), (0, mI.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, mI.jsx)("h3", {
            children: eI
          }), (0, mI.jsx)("span", {
            className: "BoardDetailStatus",
            children: AI
          })]
        })]
      })
    }

    function ZI(II) {
      let {
        coins: LI,
        children: eI
      } = II;
      return (0, mI.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, mI.jsx)(nI, {
          itemName: sI,
          amount: LI
        }), eI]
      })
    }
    var jI = eI(65792);
    const QI = "containmentCodexView";
    class iI extends jI.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = II => {
          this.selectedId = II, this.emit()
        }
      }
      Ry(II) {
        this.entries = II.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const VI = {
        codexAnyDifficulty: `${UI}:codexNeedsAny`,
        codexNormalOnly: `${UI}:codexNeedsNormal`,
        codexHardOnly: `${UI}:codexNeedsHard`
      },
      EI = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      xI = {
        codexContained: `${UI}:codexContainedBadge`,
        codexEncountered: `${UI}:codexEncounteredBadge`,
        codexUnidentified: `${UI}:codexUnidentifiedBadge`
      },
      YI = ["94%", "81%", "88%", "46%", "72%"];

    function rI(II) {
      let {
        entry: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)();
      return (0, mI.jsx)("span", {
        className: GI()("BoardBadge", EI[LI.codexEntryState]),
        children: eI(xI[LI.codexEntryState])
      })
    }

    function RI(II) {
      const {
        t: LI
      } = (0, yI.C)();
      return "codexUnidentified" === II.codexEntryState ? LI(`${UI}:codexUnidentifiedName`) : II.codexEntryName
    }

    function qI(II) {
      let {
        entry: LI
      } = II;
      return "codexUnidentified" === LI.codexEntryState ? (0, mI.jsx)(FI, {
        itemName: "Book"
      }) : (0, mI.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, mI.jsx)(lI, {
          anomalyId: LI.codexEntryId,
          caught: "codexContained" === LI.codexEntryState
        }), (0, mI.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function tI(II) {
      let {
        entry: LI,
        selected: eI,
        onSelect: AI
      } = II;
      const XI = "codexUnidentified" === LI.codexEntryState;
      return (0, mI.jsxs)(MI, {
        icon: (0, mI.jsx)(qI, {
          entry: LI
        }),
        name: RI(LI),
        selected: eI,
        locked: XI,
        className: GI()("CodexFolder", EI[LI.codexEntryState]),
        onSelect: () => {
          AI(LI.codexEntryId)
        },
        children: [!XI && (0, mI.jsx)(rI, {
          entry: LI
        }), XI && (0, mI.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gI(II) {
      let {
        count: LI
      } = II;
      const eI = [];
      for (let AI = Math.min(LI, 25); AI > 0; AI -= 5) eI.push(Math.min(AI, 5));
      return (0, mI.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: eI.map(((II, LI) => (0, mI.jsx)("span", {
          className: GI()("CodexTallyGroup", {
            Gate: 5 === II
          }),
          children: Array.from({
            length: Math.min(II, 4)
          }, ((II, LI) => (0, mI.jsx)("span", {
            className: "CodexTallyMark"
          }, LI)))
        }, LI)))
      })
    }

    function PI(II) {
      let {
        contained: LI,
        total: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return (0, mI.jsxs)("div", {
        className: "CodexProgress",
        children: [AI(`${UI}:codexProgress`, {
          contained: String(LI),
          total: String(eI)
        }), (0, mI.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, mI.jsx)("span", {
            style: {
              width: LI / eI * 100 + "%"
            }
          })
        })]
      })
    }

    function bI(II) {
      let {
        entry: LI,
        fileNumber: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), XI = "codexContained" === LI.codexEntryState;
      return (0, mI.jsx)("section", {
        className: "BoardDetail",
        children: (0, mI.jsxs)("article", {
          className: GI()("CodexDossier", EI[LI.codexEntryState]),
          children: [(0, mI.jsx)("span", {
            className: "CodexFileNumber",
            children: AI(`${UI}:codexFileNumber`, {
              number: String(eI).padStart(3, "0")
            })
          }), (0, mI.jsx)(NI, {
            icon: (0, mI.jsx)(qI, {
              entry: LI
            }),
            name: RI(LI),
            children: (0, mI.jsx)(rI, {
              entry: LI
            })
          }), XI && (0, mI.jsxs)(mI.Fragment, {
            children: [(0, mI.jsx)("p", {
              className: "BoardDescription",
              children: LI.codexEntryLore
            }), (0, mI.jsxs)("p", {
              className: "CodexTally",
              children: [AI(`${UI}:codexContainments`, {
                count: String(LI.codexEntryContainedCount)
              }), (0, mI.jsx)(gI, {
                count: LI.codexEntryContainedCount
              })]
            }), (0, mI.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: AI(`${UI}:codexContainedBadge`)
            })]
          }), !XI && (0, mI.jsxs)(mI.Fragment, {
            children: [(0, mI.jsxs)("div", {
              className: "CodexRedaction",
              children: [YI.map((II => (0, mI.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: II
                }
              }, II))), (0, mI.jsx)("p", {
                className: "CodexRedacted",
                children: AI(`${UI}:codexRedacted`)
              })]
            }), "" !== LI.codexEntryHint && (0, mI.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, mI.jsx)("h4", {
                children: AI(`${UI}:codexHintLabel`)
              }), (0, mI.jsx)("p", {
                children: LI.codexEntryHint
              })]
            }), (0, mI.jsx)("p", {
              className: "CodexClearance",
              children: AI(VI[LI.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function kI(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, uI.m)(QI, LI.getSnapshot()),
        {
          t: AI
        } = (0, yI.C)();
      if (0 === eI.entries.length) return null;
      const XI = eI.entries.find((II => II.codexEntryId === eI.selectedId)),
        aI = eI.entries.filter((II => "codexContained" === II.codexEntryState)).length,
        KI = eI.entries.map((II => II.codexEntryId)).sort().indexOf(XI.codexEntryId) + 1;
      return (0, mI.jsxs)(WI, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI(`${UI}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, mI.jsx)(PI, {
          contained: aI,
          total: eI.entries.length
        }),
        children: [(0, mI.jsx)("div", {
          className: "BoardTiles",
          children: eI.entries.map((II => (0, mI.jsx)(tI, {
            entry: II,
            selected: II === XI,
            onSelect: LI.select
          }, II.codexEntryId)))
        }), (0, mI.jsx)(bI, {
          entry: XI,
          fileNumber: KI
        })]
      })
    }
    var oI = eI(441),
      IL = eI(39228);
    class LL extends jI.c {
      constructor(II, LI, eI, AI, XI, aI) {
        super(II, LI, eI), this.requests = AI, this.toRequest = XI, this.predict = aI, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = II => {
          this.selectedId = II, this.emit()
        }, this.act = (II, LI) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(II, LI), this.rollBack)) return;
          const eI = this.predict(this.board, II, LI);
          null !== eI && (this.board = eI.board, this.notice = eI.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = AI.subscribe((() => {
          this.emit()
        }))
      }
      Ry(II) {
        const LI = this.messageOpens(II);
        if (LI && this.open) return this.board === this.confirmed && (this.board = II), this.confirmed = II, void this.emit();
        this.board = II, this.confirmed = II;
        const eI = this.requests.settle();
        if (LI) return this.notice = null, this.selectedId = this.openingSelection(II), void this.show();
        const AI = this.messageNotice(II);
        (null !== AI || eI) && (this.notice = AI), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function eL(II, LI) {
      return II.loadoutCoins >= LI.loadoutCostCoins && LI.loadoutCostParts.every((LI => function(II, LI) {
        return AL(II, LI).loadoutHeldPartAmount
      }(II, LI.loadoutPartCurrency) >= LI.loadoutPartAmount))
    }

    function AL(II, LI) {
      return II.loadoutHeldParts.find((II => II.loadoutHeldPartCurrency === LI))
    }

    function XL(II, LI) {
      return II.loadoutSlots.find((II => II.loadoutSlotKind === LI))
    }

    function aL(II) {
      return II.loadoutPerks.filter((II => II.loadoutPerkEquipped)).length >= II.loadoutMaxPerks
    }

    function KL(II, LI, eI) {
      for (const XI of II.loadoutSlots) {
        const AI = XI.loadoutSlotOptions.find((II => II.loadoutOptionId === eI));
        if (AI) return "loadoutArmour" === XI.loadoutSlotKind ? fL(II, XI, AI, LI) : SL(II, XI, AI, LI)
      }
      const AI = II.loadoutPerks.find((II => II.loadoutPerkId === eI));
      return AI ? function(II, LI, eI) {
        const AI = LI.loadoutPerkOwned,
          XI = LI.loadoutPerkEquipped,
          aI = LI.loadoutPerkName,
          KI = aL(II);
        if ("loadoutUnlock" === eI) {
          if (AI || !eL(II, LI.loadoutPerkCost)) return null;
          const eI = {
            ...LI,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !KI
          };
          return {
            board: uL(yL(II, LI.loadoutPerkCost), eI),
            notice: TL(KI ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", aI)
          }
        }
        if ("loadoutUpgrade" === eI || !AI || "loadoutEquip" === eI === XI || !XI && KI) return null;
        return {
          board: uL(II, {
            ...LI,
            loadoutPerkEquipped: !XI
          }),
          notice: TL(XI ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", aI)
        }
      }(II, AI, LI) : null
    }

    function SL(II, LI, eI, AI) {
      const XI = eI.loadoutOptionOwnedTier,
        aI = eI.loadoutOptionName;
      if ("loadoutEquip" === AI) return 0 === XI ? null : {
        board: GL(II, LI, eI.loadoutOptionId, null),
        notice: TL("loadoutNoticeEquipped", aI)
      };
      const KI = "loadoutUnlock" === AI;
      if (KI && 0 !== XI || "loadoutUpgrade" === AI && (0 === XI || XI >= eI.loadoutOptionTiers.length) || "loadoutUnequip" === AI) return null;
      const SI = eI.loadoutOptionTiers[XI].loadoutTierCost;
      if (!eL(II, SI)) return null;
      const fI = {
          ...eI,
          loadoutOptionOwnedTier: XI + 1
        },
        GI = KI ? eI.loadoutOptionId : LI.loadoutSlotEquippedId;
      return {
        board: GL(yL(II, SI), LI, GI, fI),
        notice: KI ? TL("loadoutNoticeUnlocked", aI) : TL("loadoutNoticeUpgraded", aI, XI + 1)
      }
    }

    function fL(II, LI, eI, AI) {
      const XI = eI.loadoutOptionOwnedTier > 0,
        aI = eI.loadoutOptionName;
      if ("loadoutEquip" === AI && XI) return {
        board: GL(II, LI, eI.loadoutOptionId, null),
        notice: TL("loadoutNoticeEquipped", aI)
      };
      const KI = eI.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== AI || XI || !eL(II, KI) ? null : {
        board: GL(yL(II, KI), LI, eI.loadoutOptionId, {
          ...eI,
          loadoutOptionOwnedTier: 1
        }),
        notice: TL("loadoutNoticeUnlocked", aI)
      }
    }

    function GL(II, LI, eI, AI) {
      const XI = {
        ...LI,
        loadoutSlotEquippedId: eI,
        loadoutSlotOptions: LI.loadoutSlotOptions.map((II => null !== AI && II.loadoutOptionId === AI.loadoutOptionId ? AI : II))
      };
      return {
        ...II,
        loadoutSlots: II.loadoutSlots.map((II => II === LI ? XI : II))
      }
    }

    function uL(II, LI) {
      return {
        ...II,
        loadoutPerks: II.loadoutPerks.map((II => II.loadoutPerkId === LI.loadoutPerkId ? LI : II))
      }
    }

    function yL(II, LI) {
      return {
        ...II,
        loadoutCoins: II.loadoutCoins - LI.loadoutCostCoins,
        loadoutHeldParts: II.loadoutHeldParts.map((II => {
          const eI = LI.loadoutCostParts.find((LI => LI.loadoutPartCurrency === II.loadoutHeldPartCurrency));
          return eI ? {
            ...II,
            loadoutHeldPartAmount: II.loadoutHeldPartAmount - eI.loadoutPartAmount
          } : II
        }))
      }
    }

    function TL(II, LI) {
      return {
        loadoutNoticeKey: II,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: LI,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const HL = "containmentLoadoutView";
    class vL extends LL {
      constructor(II, LI, eI, AI) {
        super(II, LI, eI, AI, ((II, LI) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: II,
            loadoutOptionId: LI
          }
        })), KL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = II => {
          this.slot = II, this.selectedId = cL(this.board, II), this.emit()
        }
      }
      messageOpens(II) {
        return II.loadoutMessageOpens
      }
      messageNotice(II) {
        return II.loadoutNotice
      }
      openingSelection(II) {
        return cL(II, this.slot)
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

    function cL(II, LI) {
      if ("loadoutPerks" === LI) {
        var eI;
        const LI = II.loadoutPerks;
        return (null !== (eI = LI.find((II => II.loadoutPerkEquipped))) && void 0 !== eI ? eI : LI[0]).loadoutPerkId
      }
      return XL(II, LI).loadoutSlotEquippedId
    }
    const JL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var BL = eI(38957),
      hL = eI(1543);
    const pL = {
        loadoutPrimary: `${UI}:loadoutSlotPrimary`,
        loadoutSecondary: `${UI}:loadoutSlotSecondary`,
        loadoutOffensive: `${UI}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${UI}:loadoutSlotSelfHelp`,
        loadoutArmour: `${UI}:loadoutSlotArmour`,
        loadoutPerks: `${UI}:loadoutSlotPerks`
      },
      zL = {
        section: "right",
        Xv: "bottom",
        act: "top"
      },
      dL = (0, AI.createContext)({
        step: null,
        targetRef: () => {}
      });

    function CL() {
      const {
        step: II,
        targetRef: LI
      } = (0, AI.useContext)(dL);
      return (eI, AI) => (null === II || void 0 === II ? void 0 : II.kind) === eI && II.id === AI ? LI : void 0
    }

    function wL(II, LI) {
      const eI = LI.loadoutTargetId;
      if ("loadoutPerks" === LI.loadoutTargetSection) {
        const LI = II.loadoutPerks.find((II => II.loadoutPerkId === eI));
        return {
          name: LI.loadoutPerkName,
          owned: LI.loadoutPerkOwned,
          equipped: LI.loadoutPerkEquipped
        }
      }
      const AI = XL(II, LI.loadoutTargetSection),
        XI = AI.loadoutSlotOptions.find((II => II.loadoutOptionId === eI));
      return {
        name: XI.loadoutOptionName,
        owned: XI.loadoutOptionOwnedTier > 0,
        equipped: AI.loadoutSlotEquippedId === eI
      }
    }

    function mL(II, LI, eI, AI) {
      const [XI, aI] = II(`${UI}:${LI}`, {
        [eI]: "\x01"
      }).split("\x01");
      return (0, mI.jsxs)(mI.Fragment, {
        children: [XI, (0, mI.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: AI
        }), aI]
      })
    }

    function UL(II) {
      let {
        view: LI,
        onDismiss: eI,
        children: XI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = LI.loadout, SI = LI.open ? KI.loadoutWalkthrough.map((II => ({
        target: II,
        info: wL(KI, II)
      }))).find((II => {
        let {
          info: LI
        } = II;
        return !LI.equipped
      })) : void 0;
      let fI = null,
        GI = null;
      if (void 0 !== SI) {
        const {
          target: II,
          info: eI
        } = SI;
        LI.slot !== II.loadoutTargetSection ? (fI = {
          kind: "section",
          id: II.loadoutTargetSection
        }, GI = mL(aI, "loadoutWalkthroughSection", "section", aI(pL[II.loadoutTargetSection]))) : LI.selectedId !== II.loadoutTargetId ? (fI = {
          kind: "Xv",
          id: II.loadoutTargetId
        }, GI = mL(aI, "loadoutWalkthroughPick", "name", eI.name)) : (fI = {
          kind: "act",
          id: II.loadoutTargetId
        }, GI = mL(aI, eI.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", eI.name))
      }
      const uI = null === fI ? null : function(II) {
          return `${II.kind}:${II.id}`
        }(fI),
        [TI, HI] = (0, AI.useState)(null),
        vI = (0, AI.useCallback)((II => {
          HI((LI => null !== II ? {
            key: uI,
            node: II
          } : (null === LI || void 0 === LI ? void 0 : LI.key) === uI ? null : LI))
        }), [uI]),
        cI = null !== uI && (null === TI || void 0 === TI ? void 0 : TI.key) === uI ? TI.node : null;
      return (0, mI.jsxs)(dL.Provider, {
        value: {
          step: fI,
          targetRef: vI
        },
        children: [XI, null !== fI && null !== cI && (0, mI.jsx)(sL, {
          target: cI,
          placement: zL[fI.kind],
          onDismiss: eI,
          children: GI
        }, uI)]
      })
    }

    function sL(II) {
      let {
        target: LI,
        placement: eI,
        onDismiss: XI,
        children: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), SI = (0, AI.useRef)(LI);
      return SI.current = LI, (0, hL.p)("popup", SI, XI), (0, mI.jsxs)(BL.i, {
        target: LI,
        placement: eI,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, mI.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, mI.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: JL,
            alt: "",
            draggable: !1
          }), (0, mI.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: KI(`${UI}:operatorName`)
          }), (0, mI.jsx)(vI.i, {
            onClick: XI,
            ariaLabel: KI(`${UI}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, mI.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: aI
        })]
      })
    }
    const WL = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function FL(II) {
      let {
        cost: LI,
        loadout: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)();
      return LI.loadoutCostCoins <= 0 && 0 === LI.loadoutCostParts.length ? (0, mI.jsx)("span", {
        className: "LoadoutCost",
        children: AI(`${UI}:loadoutFree`)
      }) : (0, mI.jsxs)("span", {
        className: "LoadoutCost",
        children: [LI.loadoutCostCoins > 0 && (0, mI.jsx)(nI, {
          itemName: sI,
          amount: LI.loadoutCostCoins,
          held: eI.loadoutCoins
        }), LI.loadoutCostParts.map((II => {
          const LI = AL(eI, II.loadoutPartCurrency);
          return (0, mI.jsx)(nI, {
            itemName: LI.loadoutHeldPartItem,
            amount: II.loadoutPartAmount,
            held: LI.loadoutHeldPartAmount
          }, II.loadoutPartCurrency)
        }))]
      })
    }
    const lL = {
      loadoutStatFireRate: `${UI}:loadoutUnitPerMinute`,
      loadoutStatReload: `${UI}:loadoutUnitSeconds`,
      loadoutStatResupply: `${UI}:loadoutUnitSeconds`
    };

    function nL(II) {
      return "loadoutStatPotency" === II.loadoutStatKind ? (0, oI.G)(II.loadoutStatValue) : String(II.loadoutStatValue)
    }

    function DL(II) {
      var LI;
      let {
        option: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), XI = eI.loadoutOptionTiers, aI = null === (LI = XI[0]) || void 0 === LI ? void 0 : LI.loadoutTierStats.map((II => II.loadoutStatKind));
      if (!aI || 0 === aI.length) return null;
      const KI = eI.loadoutOptionOwnedTier,
        SI = (II, LI) => {
          var eI;
          return null === (eI = XI[II]) || void 0 === eI ? void 0 : eI.loadoutTierStats.find((II => II.loadoutStatKind === LI))
        };
      return (0, mI.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, mI.jsx)("thead", {
          children: (0, mI.jsxs)("tr", {
            children: [(0, mI.jsx)("th", {}), XI.map(((II, LI) => (0, mI.jsx)("th", {
              className: GI()({
                Current: LI + 1 === KI,
                Next: LI === KI
              }),
              children: AI(`${UI}:loadoutTier`, {
                tier: (0, oI.G)(LI + 1)
              })
            }, LI)))]
          })
        }), (0, mI.jsx)("tbody", {
          children: aI.map((II => {
            const LI = lL[II];
            return (0, mI.jsxs)("tr", {
              children: [(0, mI.jsxs)("th", {
                scope: "row",
                children: [AI(`${UI}:${II}`), LI && (0, mI.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: AI(LI)
                })]
              }), XI.map(((LI, eI) => {
                const AI = SI(eI, II),
                  XI = eI > 0 ? SI(eI - 1, II) : void 0,
                  aI = AI && XI ? AI.loadoutStatValue - XI.loadoutStatValue : 0,
                  fI = WL.has(II) ? aI < 0 : aI > 0,
                  uI = eI === KI;
                return (0, mI.jsxs)("td", {
                  className: GI()({
                    Current: eI + 1 === KI,
                    Next: uI,
                    Gain: fI,
                    Owned: eI < KI
                  }),
                  children: [uI && fI && (0, mI.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: aI < 0 ? "\u25bc" : "\u25b2"
                  }), AI ? nL(AI) : "-"]
                }, eI)
              }))]
            }, II)
          }))
        })]
      })
    }

    function OL(II) {
      let {
        view: LI,
        controller: eI,
        slot: AI,
        option: XI
      } = II;
      const {
        t: aI
      } = (0, yI.C)(), KI = LI.loadout, SI = XI.loadoutOptionOwnedTier, fI = XI.loadoutOptionTiers.length, GI = AI.loadoutSlotEquippedId === XI.loadoutOptionId, uI = SI < fI ? XI.loadoutOptionTiers[SI].loadoutTierCost : null, TI = null !== uI && eL(KI, uI), HI = XI.loadoutOptionId, cI = CL();
      return (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsx)(NL, {
          icon: XI.loadoutOptionIcon,
          name: XI.loadoutOptionName,
          status: 0 === SI ? aI(`${UI}:loadoutLocked`) : fI > 1 ? aI(`${UI}:loadoutTier`, {
            tier: (0, oI.G)(SI)
          }) : null,
          locked: 0 === SI,
          equipped: GI
        }), (0, mI.jsx)("p", {
          className: "BoardDescription",
          children: XI.loadoutOptionDescription
        }), (0, mI.jsx)(DL, {
          option: XI
        }), (0, mI.jsxs)("div", {
          ref: cI("act", HI),
          className: "BoardActions",
          children: [null !== uI && (0, mI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, mI.jsx)(FL, {
              cost: uI,
              loadout: KI
            }), (0, mI.jsx)(vI.k, {
              disabled: !TI || LI.pending,
              onClick: () => {
                eI.act(0 === SI ? "loadoutUnlock" : "loadoutUpgrade", HI)
              },
              children: 0 === SI ? aI(`${UI}:loadoutUnlock`) : aI(`${UI}:loadoutUpgrade`, {
                tier: (0, oI.G)(SI + 1)
              })
            })]
          }), null === uI && fI > 1 && (0, mI.jsx)("span", {
            className: "BoardHint",
            children: aI(`${UI}:loadoutMaxed`)
          }), SI > 0 && !GI && (0, mI.jsx)(vI.f, {
            disabled: LI.pending,
            onClick: () => {
              eI.act("loadoutEquip", HI)
            },
            children: aI(`${UI}:loadoutEquip`)
          })]
        })]
      })
    }

    function ML(II) {
      let {
        view: LI,
        controller: eI,
        perk: AI
      } = II;
      const {
        t: XI
      } = (0, yI.C)(), aI = LI.loadout, KI = aL(aI), SI = AI.loadoutPerkId, fI = CL();
      return (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsx)(NL, {
          icon: AI.loadoutPerkIcon,
          name: AI.loadoutPerkName,
          status: AI.loadoutPerkOwned ? null : XI(`${UI}:loadoutLocked`),
          locked: !AI.loadoutPerkOwned,
          equipped: AI.loadoutPerkEquipped
        }), (0, mI.jsx)("p", {
          className: "BoardDescription",
          children: AI.loadoutPerkDescription
        }), (0, mI.jsxs)("div", {
          ref: fI("act", SI),
          className: "BoardActions",
          children: [!AI.loadoutPerkOwned && (0, mI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, mI.jsx)(FL, {
              cost: AI.loadoutPerkCost,
              loadout: aI
            }), (0, mI.jsx)(vI.k, {
              disabled: !eL(aI, AI.loadoutPerkCost) || LI.pending,
              onClick: () => {
                eI.act("loadoutUnlock", SI)
              },
              children: XI(`${UI}:loadoutUnlock`)
            })]
          }), AI.loadoutPerkOwned && !AI.loadoutPerkEquipped && (0, mI.jsx)(vI.f, {
            disabled: KI || LI.pending,
            onClick: () => {
              eI.act("loadoutEquip", SI)
            },
            children: XI(`${UI}:loadoutEquip`)
          }), AI.loadoutPerkOwned && !AI.loadoutPerkEquipped && KI && (0, mI.jsx)("span", {
            className: "BoardHint",
            children: XI(`${UI}:loadoutSocketsFullHint`)
          }), AI.loadoutPerkEquipped && (0, mI.jsx)(vI.W, {
            disabled: LI.pending,
            onClick: () => {
              eI.act("loadoutUnequip", SI)
            },
            children: XI(`${UI}:loadoutUnequip`)
          })]
        })]
      })
    }

    function NL(II) {
      let {
        icon: LI,
        name: eI,
        status: AI,
        locked: XI,
        equipped: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)();
      return (0, mI.jsxs)(NI, {
        icon: (0, mI.jsx)(FI, {
          itemName: LI
        }),
        name: eI,
        children: [null !== AI && (0, mI.jsx)("span", {
          className: GI()("LoadoutStatusText", {
            Locked: XI
          }),
          children: AI
        }), aI && (0, mI.jsx)("span", {
          className: "BoardBadge",
          children: KI(`${UI}:loadoutEquippedBadge`)
        })]
      })
    }

    function ZL(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const AI = LI.loadout;
      if ("loadoutPerks" === LI.slot) {
        const II = AI.loadoutPerks.find((II => II.loadoutPerkId === LI.selectedId));
        return (0, mI.jsx)("section", {
          className: "BoardDetail",
          children: II && (0, mI.jsx)(ML, {
            view: LI,
            controller: eI,
            perk: II
          })
        })
      }
      const XI = XL(AI, LI.slot),
        aI = XI.loadoutSlotOptions.find((II => II.loadoutOptionId === LI.selectedId));
      return (0, mI.jsx)("section", {
        className: "BoardDetail",
        children: aI && (0, mI.jsx)(OL, {
          view: LI,
          controller: eI,
          slot: XI,
          option: aI
        })
      })
    }

    function jL(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), XI = LI.loadout, aI = CL();
      return (0, mI.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": AI(`${UI}:loadoutKit`),
        children: [XI.loadoutSlots.map((II => {
          const XI = II.loadoutSlotOptions.find((LI => LI.loadoutOptionId === II.loadoutSlotEquippedId));
          return (0, mI.jsxs)("button", {
            ref: aI("section", II.loadoutSlotKind),
            type: "button",
            className: GI()("LoadoutKitSlot", {
              Selected: LI.slot === II.loadoutSlotKind
            }),
            onClick: () => {
              eI.selectSlot(II.loadoutSlotKind)
            },
            children: [(0, mI.jsx)("span", {
              className: "LoadoutKitIcon",
              children: XI && (0, mI.jsx)(FI, {
                itemName: XI.loadoutOptionIcon
              })
            }), (0, mI.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, mI.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, mI.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: AI(pL[II.loadoutSlotKind])
                }), XI && (0, mI.jsx)(IL.b, {
                  owned: XI.loadoutOptionOwnedTier,
                  total: XI.loadoutOptionTiers.length
                })]
              }), (0, mI.jsx)("span", {
                className: "LoadoutKitName",
                children: null === XI || void 0 === XI ? void 0 : XI.loadoutOptionName
              })]
            })]
          }, II.loadoutSlotKind)
        })), (0, mI.jsx)(QL, {
          view: LI,
          controller: eI
        })]
      })
    }

    function QL(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, yI.C)(), XI = LI.loadout, aI = XI.loadoutPerks.filter((II => II.loadoutPerkEquipped)), KI = CL();
      return (0, mI.jsxs)("button", {
        ref: KI("section", "loadoutPerks"),
        type: "button",
        className: GI()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === LI.slot
        }),
        onClick: () => {
          eI.selectSlot("loadoutPerks")
        },
        children: [(0, mI.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, mI.jsx)("span", {
            className: "LoadoutKitLabel",
            children: AI(pL.loadoutPerks)
          }), (0, mI.jsx)("span", {
            className: "LoadoutPerkCount",
            children: AI(`${UI}:loadoutPerkCount`, {
              equipped: String(aI.length),
              max: String(XI.loadoutMaxPerks)
            })
          })]
        }), (0, mI.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: XI.loadoutMaxPerks
          }, ((II, LI) => {
            const eI = aI[LI];
            return (0, mI.jsxs)("span", {
              className: GI()("LoadoutSocket", {
                Filled: eI,
                Empty: !eI
              }),
              children: [(0, mI.jsx)("span", {
                className: "LoadoutSocketWell",
                children: eI && (0, mI.jsx)(FI, {
                  itemName: eI.loadoutPerkIcon
                })
              }), (0, mI.jsx)("span", {
                className: "LoadoutSocketName",
                children: eI ? eI.loadoutPerkName : AI(`${UI}:loadoutPerkSocketEmpty`)
              })]
            }, LI)
          }))
        })]
      })
    }

    function iL(II) {
      let {
        icon: LI,
        name: eI,
        selected: AI,
        equipped: XI,
        locked: aI,
        ownedTier: KI,
        tiers: SI,
        buttonRef: fI,
        onSelect: GI
      } = II;
      const {
        t: uI
      } = (0, yI.C)();
      return (0, mI.jsxs)(MI, {
        icon: (0, mI.jsx)(FI, {
          itemName: LI
        }),
        name: eI,
        selected: AI,
        locked: aI,
        buttonRef: fI,
        onSelect: GI,
        children: [XI && (0, mI.jsx)("span", {
          className: "BoardBadge",
          children: uI(`${UI}:loadoutEquippedBadge`)
        }), aI && (0, mI.jsx)("span", {
          className: "BoardBadge Muted",
          children: uI(`${UI}:loadoutLocked`)
        }), !aI && (0, mI.jsx)(IL.b, {
          owned: KI,
          total: SI
        })]
      })
    }

    function VL(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const AI = LI.loadout,
        XI = CL();
      if ("loadoutPerks" === LI.slot) return (0, mI.jsx)("div", {
        className: "BoardTiles",
        children: AI.loadoutPerks.map((II => (0, mI.jsx)(iL, {
          icon: II.loadoutPerkIcon,
          name: II.loadoutPerkName,
          selected: LI.selectedId === II.loadoutPerkId,
          equipped: II.loadoutPerkEquipped,
          locked: !II.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: XI("Xv", II.loadoutPerkId),
          onSelect: () => {
            eI.select(II.loadoutPerkId)
          }
        }, II.loadoutPerkId)))
      });
      const aI = XL(AI, LI.slot);
      return (0, mI.jsx)("div", {
        className: "BoardTiles",
        children: aI.loadoutSlotOptions.map((II => (0, mI.jsx)(iL, {
          icon: II.loadoutOptionIcon,
          name: II.loadoutOptionName,
          selected: LI.selectedId === II.loadoutOptionId,
          equipped: aI.loadoutSlotEquippedId === II.loadoutOptionId,
          locked: 0 === II.loadoutOptionOwnedTier,
          ownedTier: II.loadoutOptionOwnedTier,
          tiers: II.loadoutOptionTiers.length,
          buttonRef: XI("Xv", II.loadoutOptionId),
          onSelect: () => {
            eI.select(II.loadoutOptionId)
          }
        }, II.loadoutOptionId)))
      })
    }

    function EL(II) {
      let {
        loadout: LI
      } = II;
      return (0, mI.jsx)(ZI, {
        coins: LI.loadoutCoins,
        children: LI.loadoutHeldParts.filter((II => II.loadoutHeldPartAmount > 0)).map((II => (0, mI.jsx)(nI, {
          itemName: II.loadoutHeldPartItem,
          amount: II.loadoutHeldPartAmount
        }, II.loadoutHeldPartCurrency)))
      })
    }

    function xL(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, uI.m)(HL, LI.getSnapshot()),
        {
          t: AI
        } = (0, yI.C)();
      if (null === eI.loadout) return null;
      const XI = eI.notice;
      return (0, mI.jsx)(UL, {
        view: eI,
        onDismiss: LI.dismiss,
        children: (0, mI.jsxs)(WI, {
          open: eI.open,
          onDismiss: LI.dismiss,
          title: AI(`${UI}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, mI.jsx)(EL, {
            loadout: eI.loadout
          }),
          statusRefused: null === XI || void 0 === XI ? void 0 : XI.loadoutNoticeRefused,
          status: (0, mI.jsxs)(mI.Fragment, {
            children: [(0, mI.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: AI(`${UI}:loadoutRadioBadge`)
            }), null !== XI && AI(`${UI}:${XI.loadoutNoticeKey}`, {
              name: XI.loadoutNoticeName,
              tier: (0, oI.G)(XI.loadoutNoticeTier),
              max: String(eI.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, mI.jsx)(jL, {
            view: eI,
            controller: LI
          }), (0, mI.jsx)(VL, {
            view: eI,
            controller: LI
          }), (0, mI.jsx)(ZL, {
            view: eI,
            controller: LI
          })]
        })
      })
    }

    function YL(II, LI, eI) {
      const AI = II.locatorEntries.find((II => II.locatorEntryId === eI));
      if (!AI) return null;
      const XI = AI.locatorEntryName;
      if ("locatorDisarm" === LI) return AI.locatorEntryArmed ? {
        board: rL(II, null),
        notice: RL("locatorNoticeDisarmed", XI)
      } : null;
      if ("locatorArm" === LI) return AI.locatorEntryOwned && !AI.locatorEntryArmed ? {
        board: rL(II, eI),
        notice: RL("locatorNoticeArmed", XI)
      } : null;
      if (AI.locatorEntryOwned || II.locatorCoins < AI.locatorEntryPrice) return null;
      const aI = rL({
        ...II,
        locatorCoins: II.locatorCoins - AI.locatorEntryPrice
      }, eI);
      return {
        board: {
          ...aI,
          locatorEntries: aI.locatorEntries.map((II => II.locatorEntryId === eI ? {
            ...II,
            locatorEntryOwned: !0
          } : II))
        },
        notice: RL("locatorNoticeBought", XI)
      }
    }

    function rL(II, LI) {
      return {
        ...II,
        locatorEntries: II.locatorEntries.map((II => {
          const eI = II.locatorEntryId === LI;
          return II.locatorEntryArmed === eI ? II : {
            ...II,
            locatorEntryArmed: eI
          }
        }))
      }
    }

    function RL(II, LI) {
      return {
        locatorNoticeKey: II,
        locatorNoticeRefused: !1,
        locatorNoticeName: LI
      }
    }
    const qL = "containmentLocatorView";
    class tL extends LL {
      constructor(II, LI, eI, AI) {
        super(II, LI, eI, AI, ((II, LI) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: II,
            locatorAnomalyId: LI
          }
        })), YL), this.snapshot = this.buildSnapshot()
      }
      messageOpens(II) {
        return II.locatorMessageOpens
      }
      messageNotice(II) {
        return II.locatorNotice
      }
      openingSelection(II) {
        var LI;
        const eI = II.locatorEntries;
        return (null !== (LI = eI.find((II => II.locatorEntryArmed))) && void 0 !== LI ? LI : eI[0]).locatorEntryId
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
    const gL = {
        locatorContained: `${UI}:locatorFlavourContained`,
        locatorEncountered: `${UI}:locatorFlavourEncountered`,
        locatorUnseen: `${UI}:locatorFlavourUnseen`
      },
      PL = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${UI}:locatorAttunedNormal`,
        codexHardOnly: `${UI}:locatorAttunedHard`
      };

    function bL() {
      return (0, mI.jsx)(mI.Fragment, {
        children: Array.from({
          length: 5
        }, ((II, LI) => (0, mI.jsx)("span", {
          className: "LocatorFly",
          children: (0, mI.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, LI)))
      })
    }

    function kL(II) {
      let {
        entry: LI
      } = II;
      const {
        t: eI
      } = (0, yI.C)();
      return LI.locatorEntryArmed ? (0, mI.jsx)("span", {
        className: "BoardBadge Armed",
        children: eI(`${UI}:locatorArmedBadge`)
      }) : LI.locatorEntryOwned ? (0, mI.jsx)("span", {
        className: "BoardBadge",
        children: eI(`${UI}:locatorOwnedBadge`)
      }) : null
    }

    function oL(II) {
      let {
        entry: LI,
        coins: eI,
        inTile: AI = !1
      } = II;
      return (0, mI.jsx)(nI, {
        itemName: sI,
        amount: LI.locatorEntryPrice,
        held: eI,
        inTile: AI
      })
    }

    function Ie(II) {
      let {
        view: LI,
        controller: eI,
        entry: AI
      } = II;
      const {
        t: XI
      } = (0, yI.C)(), aI = AI.locatorEntryId, KI = LI.locators.locatorEntries.find((II => II.locatorEntryArmed && II !== AI));
      return (0, mI.jsxs)("div", {
        className: "BoardActions",
        children: [AI.locatorEntryArmed && (0, mI.jsx)(vI.W, {
          disabled: LI.pending,
          onClick: () => {
            eI.act("locatorDisarm", aI)
          },
          children: XI(`${UI}:locatorDisarm`)
        }), AI.locatorEntryOwned && !AI.locatorEntryArmed && (0, mI.jsx)(vI.f, {
          disabled: LI.pending,
          onClick: () => {
            eI.act("locatorArm", aI)
          },
          children: XI(`${UI}:locatorArm`)
        }), !AI.locatorEntryOwned && (0, mI.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, mI.jsx)(oL, {
            entry: AI,
            coins: LI.locators.locatorCoins
          }), (0, mI.jsx)(vI.k, {
            disabled: LI.locators.locatorCoins < AI.locatorEntryPrice || LI.pending,
            onClick: () => {
              eI.act("locatorBuy", aI)
            },
            children: XI(`${UI}:locatorBuy`)
          })]
        }), KI && !AI.locatorEntryArmed && (0, mI.jsx)("span", {
          className: "BoardHint",
          children: XI(`${UI}:locatorReplacesHint`, {
            name: KI.locatorEntryName
          })
        })]
      })
    }

    function Le(II) {
      let {
        entry: LI
      } = II;
      return "locatorUnseen" === LI.locatorEntryStanding ? (0, mI.jsx)(FI, {
        itemName: "Compass"
      }) : (0, mI.jsx)(lI, {
        anomalyId: LI.locatorEntryId,
        caught: "locatorContained" === LI.locatorEntryStanding
      })
    }

    function ee(II) {
      let {
        view: LI,
        controller: eI,
        entry: AI
      } = II;
      const {
        t: XI
      } = (0, yI.C)(), aI = PL[AI.locatorEntryDifficulty];
      return (0, mI.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, mI.jsxs)("div", {
          className: GI()("LocatorLabel", {
            Armed: AI.locatorEntryArmed
          }),
          children: [(0, mI.jsx)(NI, {
            icon: (0, mI.jsx)(Le, {
              entry: AI
            }),
            name: XI(`${UI}:locatorName`, {
              name: AI.locatorEntryName
            }),
            children: (0, mI.jsx)(kL, {
              entry: AI
            })
          }), (0, mI.jsx)("p", {
            className: "BoardDescription",
            children: XI(AI.locatorEntryArmed ? `${UI}:locatorFlavourArmed` : gL[AI.locatorEntryStanding])
          }), null !== aI && (0, mI.jsx)("p", {
            className: "LocatorAttuned",
            children: XI(aI)
          }), (0, mI.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: XI(`${UI}:locatorUsage`)
          })]
        }), (0, mI.jsx)(Ie, {
          view: LI,
          controller: eI,
          entry: AI
        })]
      })
    }

    function Ae(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, uI.m)(qL, LI.getSnapshot()),
        {
          t: AI
        } = (0, yI.C)(),
        XI = eI.locators;
      if (null === XI) return null;
      const aI = XI.locatorEntries.find((II => II.locatorEntryId === eI.selectedId)),
        KI = eI.notice;
      return (0, mI.jsxs)(WI, {
        open: eI.open,
        onDismiss: LI.dismiss,
        title: AI(`${UI}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, mI.jsx)(bL, {}),
        headerExtra: (0, mI.jsx)(ZI, {
          coins: XI.locatorCoins
        }),
        statusRefused: null === KI || void 0 === KI ? void 0 : KI.locatorNoticeRefused,
        status: (0, mI.jsxs)(mI.Fragment, {
          children: [(0, mI.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: AI(`${UI}:locatorKeeperName`)
          }), null !== KI && AI(`${UI}:${KI.locatorNoticeKey}`, {
            name: KI.locatorNoticeName
          })]
        }),
        children: [(0, mI.jsx)("div", {
          className: "BoardTiles",
          children: XI.locatorEntries.map((II => (0, mI.jsxs)(MI, {
            icon: (0, mI.jsx)(Le, {
              entry: II
            }),
            name: II.locatorEntryName,
            selected: II === aI,
            locked: !1,
            className: GI()("LocatorTag", {
              Armed: II.locatorEntryArmed
            }),
            onSelect: () => {
              LI.select(II.locatorEntryId)
            },
            children: [(0, mI.jsx)(kL, {
              entry: II
            }), !II.locatorEntryOwned && (0, mI.jsx)(oL, {
              entry: II,
              coins: XI.locatorCoins,
              inTile: !0
            })]
          }, II.locatorEntryId)))
        }), (0, mI.jsx)(ee, {
          view: eI,
          controller: LI,
          entry: aI
        })]
      })
    }

    function Xe(II) {
      let {
        loadout: LI,
        codex: eI,
        locator: AI
      } = II;
      return (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsx)(xL, {
          controller: LI
        }), (0, mI.jsx)(kI, {
          controller: eI
        }), (0, mI.jsx)(Ae, {
          controller: AI
        })]
      })
    }
    var ae = eI(45216);
    class Ke {
      constructor(II) {
        this.sendMessageToServer = II, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(II, LI) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, LI(), this.notify()
        }), ae.b), this.sendMessageToServer(II), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    var Se = eI(65801);
    const fe = new Map([
      ["npc_general", JL],
      ["npc_tentacle_guy", Se]
    ]);

    function Ge(II) {
      const LI = fe.get(II);
      if (void 0 === LI) return null;
      const eI = document.createElement("img");
      return eI.src = LI, eI.alt = "", eI.draggable = !1, eI.style.imageRendering = "pixelated", eI
    }
    const ue = function() {
      let II, LI = !1,
        eI = null,
        fI = null;
      const GI = [],
        uI = II => {
          for (const LI of GI) LI !== II && LI.close();
          (0, SI.x)()
        },
        yI = II => {
          II && (0, SI.o)()
        },
        TI = new Ke((LI => {
          II.sendMessageToServer(LI.messageType, LI.data)
        })),
        HI = new vL((II => {
          KI.i.zy(HL, II, !0)
        }), uI, yI, TI),
        vI = new iI((II => {
          KI.i.zy(QI, II, !0)
        }), uI, yI),
        cI = new tL((II => {
          KI.i.zy(qL, II, !0)
        }), uI, yI, TI);
      GI.push(HI, vI, cI);
      return {
        onCreate: LI => {
          II = LI, eI = (0, SI.I)(null, {
            content: (0, AI.createElement)(Xe, {
              loadout: HI,
              codex: vI,
              locator: cI
            }),
            onClose: () => {
              for (const II of GI) II.close()
            }
          }), fI = (0, aI.f)(Ge)
        },
        onReceivedMessageFromServer: (II, LI) => {
          "containmentLoadout" === II ? HI.Ry(LI) : "containmentLoadoutClose" === II ? HI.isOpen() && (HI.close(), (0, SI.m)()) : "containmentCodex" === II ? vI.Ry(LI) : "containmentLocator" === II && cI.Ry(LI)
        },
        gy: () => {
          LI || XI.e.get("loadingOverlayVisible") || (LI = !0, II.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var II, LI;
          null === (II = eI) || void 0 === II || II(), eI = null, null === (LI = fI) || void 0 === LI || LI(), fI = null;
          for (const eI of GI) eI.dispose();
          TI.dispose()
        }
      }
    }
  },
  38961: (II, LI, eI) => {
    eI.d(LI, {
      A: () => ZI,
      B: () => jI,
      E: () => MI,
      F: () => QI,
      b: () => fI,
      f: () => FI,
      h: () => SI,
      l: () => OI,
      m: () => sI,
      o: () => CI,
      p: () => DI,
      r: () => nI,
      t: () => UI,
      w: () => NI
    });
    var AI = eI(42);
    const XI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      aI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      KI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SI = aI.filter((II => "docsButton" !== II)),
      fI = KI.filter((II => "aiHelperButton" !== II)),
      GI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      yI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let TI = null,
      HI = null;
    const vI = new Set,
      cI = new Set;
    let JI = null;
    const BI = new Set,
      hI = new Set;

    function pI() {
      hI.forEach((II => {
        II()
      }))
    }

    function zI() {
      if (!TI) {
        const II = AI.g.getItem(GI);
        TI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return TI
    }

    function dI(II) {
      const LI = zI();
      LI[II] || (TI = {
        ...LI,
        [II]: !0
      }, AI.g.setItem(GI, TI))
    }

    function CI(II) {
      return "docsOverview" === II ? aI : "aiHelperOverview" === II ? KI : HI ? XI[HI] : []
    }

    function wI(II) {
      return ("worldCodeButton" !== II || !zI().worldCodeIntroShown) && !BI.has(II)
    }

    function mI(II) {
      var LI;
      return (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II ? JI.stepsDone : vI
    }

    function UI(II, LI) {
      if (! function(II) {
          return JI ? JI.name === II : "welcome" === II
        }(II) || !wI(LI) || mI(II).has(LI)) return !1;
      if (JI) return !0;
      const eI = uI[LI];
      return eI ? !zI()[eI] || cI.has(LI) : !zI()[yI[II]]
    }

    function sI(II) {
      var LI;
      return null !== (LI = CI(II).find((LI => UI(II, LI)))) && void 0 !== LI ? LI : null
    }

    function WI(II) {
      var LI;
      dI(yI[II]), (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II && (JI = null)
    }

    function FI(II) {
      const LI = (JI ? [JI.name] : ["welcome", "docsOverview"]).find((LI => sI(LI) === II));
      if (!LI) return;
      mI(LI).add(II);
      const eI = uI[II];
      eI && (dI(eI), JI || cI.add(II)), null === sI(LI) && WI(LI), pI()
    }

    function lI(II, LI) {
      const eI = CI(II),
        AI = mI(II);
      for (let XI = eI.indexOf(LI) - 1; XI >= 0; XI--)
        if (AI.has(eI[XI]) && wI(eI[XI])) return eI[XI];
      return null
    }

    function nI(II, LI) {
      return null !== lI(II, LI)
    }

    function DI(II, LI) {
      const eI = lI(II, LI);
      eI && (mI(II).delete(eI), pI())
    }

    function OI(II) {
      WI(II), "welcome" === II && CI("welcome").forEach((II => {
        const LI = uI[II];
        LI && dI(LI)
      })), pI()
    }

    function MI(II) {
      JI = {
        name: II,
        stepsDone: new Set
      }, pI()
    }

    function NI() {
      (JI || 0 !== vI.size || 0 !== cI.size) && (JI = null, vI.clear(), cI.clear(), pI())
    }

    function ZI(II, LI) {
      const eI = LI ? II : HI === II ? null : HI;
      eI !== HI && (HI = eI, pI())
    }

    function jI(II, LI) {
      BI.has(II) === LI && (LI ? BI.delete(II) : BI.add(II), pI())
    }

    function QI(II) {
      return hI.add(II), () => {
        hI.delete(II)
      }
    }
  },
  65654: (II, LI, eI) => {
    var AI = {
      "./breach-zero-uncaught.webp": 65660,
      "./breach-zero.webp": 65666,
      "./brood-father-uncaught.webp": 65672,
      "./brood-father.webp": 65681,
      "./carousel-uncaught.webp": 65689,
      "./carousel.webp": 65697,
      "./deadlock-uncaught.webp": 65702,
      "./deadlock.webp": 65708,
      "./doom-warlord-uncaught.webp": 65713,
      "./doom-warlord.webp": 65722,
      "./frost-revenant-uncaught.webp": 65725,
      "./frost-revenant.webp": 65730,
      "./hollow-choir-uncaught.webp": 65736,
      "./hollow-choir.webp": 65739,
      "./magma-warden-uncaught.webp": 65748,
      "./magma-warden.webp": 65750,
      "./patient-zero-uncaught.webp": 65754,
      "./patient-zero.webp": 65762,
      "./siege-engine-uncaught.webp": 65765,
      "./siege-engine.webp": 65774,
      "./warp-stalker-uncaught.webp": 65780,
      "./warp-stalker.webp": 65785
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 65654
  },
  65660: (II, LI, eI) => {
    II.exports = eI.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65666: (II, LI, eI) => {
    II.exports = eI.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65672: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65681: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65689: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65702: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65708: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65713: (II, LI, eI) => {
    II.exports = eI.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65722: (II, LI, eI) => {
    II.exports = eI.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65725: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65730: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65736: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65739: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65748: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65750: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65754: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65762: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65765: (II, LI, eI) => {
    II.exports = eI.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65780: (II, LI, eI) => {
    II.exports = eI.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65785: (II, LI, eI) => {
    II.exports = eI.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65801: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);