export const id = 17;
export const ids = [17];
export const modules = {
  64679: (EE, mE, XE) => {
    var uE = {
      "./breach-zero-uncaught.webp": 64686,
      "./breach-zero.webp": 64690,
      "./brood-father-uncaught.webp": 64692,
      "./brood-father.webp": 64698,
      "./carousel-uncaught.webp": 64705,
      "./carousel.webp": 64713,
      "./deadlock-uncaught.webp": 64720,
      "./deadlock.webp": 64727,
      "./doom-warlord-uncaught.webp": 64735,
      "./doom-warlord.webp": 64742,
      "./frost-revenant-uncaught.webp": 64750,
      "./frost-revenant.webp": 64758,
      "./hollow-choir-uncaught.webp": 64765,
      "./hollow-choir.webp": 64770,
      "./magma-warden-uncaught.webp": 64775,
      "./magma-warden.webp": 64778,
      "./patient-zero-uncaught.webp": 64786,
      "./patient-zero.webp": 64794,
      "./siege-engine-uncaught.webp": 64803,
      "./siege-engine.webp": 64807,
      "./warp-stalker-uncaught.webp": 64809,
      "./warp-stalker.webp": 64818
    };

    function OE(EE) {
      var mE = pE(EE);
      return XE(mE)
    }

    function pE(EE) {
      if (!XE.o(uE, EE)) {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }
      return uE[EE]
    }
    OE.keys = function() {
      return Object.keys(uE)
    }, OE.resolve = pE, EE.exports = OE, OE.id = 64679
  },
  38865: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1412);

    function lE(EE) {
      let {
        owned: mE,
        total: XE
      } = EE;
      return XE <= 1 ? null : (0, pE.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: XE
        }, ((EE, XE) => (0, pE.jsx)("span", {
          className: OE()("TierPip", {
            Filled: XE < mE
          })
        }, XE)))
      })
    }
  },
  38560: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => hE,
      d: () => bE,
      f: () => HE,
      j: () => ME
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(1870),
      DE = XE(1991),
      qE = XE(1865),
      CE = XE(1623),
      IE = XE(1530),
      cE = XE(38564),
      LE = XE(1412);

    function ME(EE) {
      const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
      return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
        XE((0, cE.p)(EE))
      })))), [EE]), mE
    }

    function eE(EE, mE) {
      "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
    }

    function AE(EE) {
      let {
        tutorial: mE,
        step: XE,
        enabled: uE = !0
      } = EE;
      const OE = ME(mE);
      return uE && OE === XE
    }

    function PE(EE, mE) {
      const XE = (0, cE.s)(EE),
        uE = XE.indexOf(mE);
      return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
    }

    function oE(EE, mE, XE, uE) {
      let {
        tutorial: OE,
        step: pE,
        waitForClick: lE = !1,
        onPrevious: UE
      } = EE;
      const DE = mE && (0, cE.v)(OE, pE),
        qE = mE && !PE(OE, pE),
        IE = lE ? uE : XE;
      let LE = null;
      DE ? LE = () => {
        null === UE || void 0 === UE || UE(), (0, cE.t)(OE, pE)
      } : qE && (LE = () => {
        (0, cE.l)(OE)
      }), (0, CE.q)("popup", null !== IE && void 0 !== IE ? IE : XE, LE, mE && null !== IE, null, DE ? void 0 : "controller:menusSkipTutorial")
    }

    function JE(EE) {
      let {
        tutorial: mE,
        step: XE,
        text: uE,
        waitForClick: OE = !1,
        onPrevious: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), UE = PE(mE, XE);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialStepText",
          children: uE
        }), (0, LE.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, cE.v)(mE, XE) && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === pE || void 0 === pE || pE(), (0, cE.t)(mE, XE)
            },
            children: lE("tutorial:back")
          }), !OE && (0, LE.jsx)(DE.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.f)(XE)
            },
            padDefaultFocus: !0,
            children: lE(UE ? "tutorial:done" : "tutorial:next")
          }), !UE && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.l)(mE)
            },
            children: lE("tutorial:skip")
          })]
        })]
      })
    }
    const TE = 6;

    function yE(EE) {
      let {
        rect: mE,
        margin: XE
      } = EE;
      const uE = Math.max(0, mE.top - XE),
        OE = mE.bottom + XE,
        pE = Math.max(0, mE.left - XE),
        lE = mE.right + XE;
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: OE,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: 0,
            width: pE,
            height: OE - uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: lE,
            right: 0,
            height: OE - uE
          }
        })]
      })
    }

    function bE(EE) {
      let {
        target: mE,
        placement: XE,
        boxRef: uE,
        className: DE,
        spotlight: CE = !0,
        spotlightMargin: IE = TE,
        children: cE
      } = EE;
      const {
        getArrowProps: ME,
        getTooltipProps: eE,
        setTooltipRef: AE,
        setTriggerRef: PE,
        update: oE
      } = (0, UE.c)({
        placement: XE,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IE]
      });
      (0, pE.useLayoutEffect)((() => {
        PE(mE)
      }), [mE, PE]);
      const JE = function(EE, mE) {
        const [XE, uE] = (0, pE.useState)(null);
        return (0, pE.useEffect)((() => {
          if (!mE || !EE) return void uE(null);
          let XE = 0,
            OE = null;
          const pE = () => {
            const mE = EE.getBoundingClientRect();
            OE && mE.left === OE.left && mE.top === OE.top && mE.width === OE.width && mE.height === OE.height || (OE = mE, uE(mE)), XE = requestAnimationFrame(pE)
          };
          return pE(), () => {
            cancelAnimationFrame(XE)
          }
        }), [EE, mE]), XE
      }(mE, CE);
      (0, pE.useEffect)((() => {
        null === oE || void 0 === oE || oE()
      }), [JE, oE]), (0, pE.useEffect)((() => {
        if (CE || !mE || !oE) return;
        const EE = new ResizeObserver((() => {
          oE()
        }));
        return EE.observe(mE), mE.parentElement && EE.observe(mE.parentElement), () => {
          EE.disconnect()
        }
      }), [mE, CE, oE]), (0, pE.useEffect)((() => {
        CE && (null === mE || void 0 === mE || mE.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mE, CE]);
      const bE = (0, pE.useCallback)((EE => {
        AE(EE), uE && (uE.current = EE)
      }), [AE, uE]);
      return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
        children: [JE && (0, LE.jsx)(yE, {
          rect: JE,
          margin: IE
        }), (0, LE.jsxs)("div", {
          ref: bE,
          ...eE({
            className: OE()("tooltip-container SmallTextLight TutorialStep", DE)
          }),
          children: [cE, (0, LE.jsx)("div", {
            ...ME({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, qE.k)())
    }
    const HE = (0, pE.forwardRef)((function(EE, mE) {
      let {
        placement: XE = "right",
        children: uE,
        ...OE
      } = EE;
      const lE = AE(OE),
        UE = (0, pE.useRef)(null),
        DE = (0, pE.useRef)(null);
      oE(OE, lE, UE, DE);
      const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
        DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
      }), [mE, IE]);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, pE.cloneElement)(uE, {
          ref: cE
        }), lE && (0, LE.jsx)(bE, {
          target: qE,
          placement: XE,
          boxRef: UE,
          children: (0, LE.jsx)(JE, {
            ...OE
          })
        })]
      })
    }));

    function hE(EE) {
      const mE = AE(EE),
        XE = (0, pE.useRef)(null);
      return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LE.jsx)("div", {
          ref: XE,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LE.jsx)(JE, {
            ...EE
          })
        })
      }), (0, qE.k)()) : null
    }
  },
  64821: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    class uE {
      constructor(EE, mE, XE) {
        this.DI = EE, this.beforeOpen = mE, this.afterClose = XE, this.open = !1, this.KL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(EE) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(EE)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.DI(this.snapshot))
      }
    }
  },
  64672: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => IX
    });
    var uE = XE(86);
    var OE = XE(25),
      pE = XE(2770),
      lE = XE(33),
      UE = XE(4274),
      DE = XE(1392),
      qE = XE.n(DE),
      CE = XE(1979),
      IE = XE(1530),
      cE = XE(7006),
      LE = XE(2007),
      ME = XE(1991),
      eE = XE(2778),
      AE = XE(1865),
      PE = XE(2599),
      oE = XE(2682),
      JE = XE(170);
    const TE = XE(64679),
      yE = Object.fromEntries(TE.keys().map((EE => [EE.replace(/^\.\/(.*)\.webp$/, "$1"), TE(EE)]))),
      bE = new Set;

    function HE(EE, mE) {
      const XE = mE ? EE : `${EE}-uncaught`,
        uE = (0, JE.e)(yE, XE);
      return void 0 !== uE || bE.has(XE) || (bE.add(XE), console.warn(`Containment Breach has no mugshot ${XE}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), uE
    }
    var hE = XE(1412);
    const jE = "containmentBreach",
      zE = "Gold Coin";

    function QE(EE) {
      let {
        open: mE,
        onDismiss: XE,
        title: uE,
        className: OE,
        decor: pE,
        headerExtra: lE,
        status: UE,
        statusRefused: DE = !1,
        children: CE
      } = EE;
      const IE = `${OE}Title`;
      return (0, hE.jsx)(cE.b, {
        show: mE,
        close: XE,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, hE.jsxs)("section", {
          className: qE()("ContainmentBoardPanel", OE),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": IE,
          children: [pE && (0, hE.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: pE
          }), (0, hE.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, hE.jsx)("h2", {
              id: IE,
              className: "VisuallyHidden",
              children: uE
            }), lE, (0, hE.jsx)(ME.l, {
              onClick: XE
            })]
          }), (0, hE.jsx)("div", {
            className: "BoardBody",
            children: CE
          }), void 0 !== UE && (0, hE.jsx)("footer", {
            className: qE()("BoardStatus", {
              Refused: DE
            }),
            children: UE
          })]
        })
      })
    }

    function SE(EE) {
      let {
        itemName: mE
      } = EE;
      return (0, hE.jsx)(eE.e, {
        itemName: mE,
        amount: 0
      })
    }

    function iE(EE) {
      let {
        anomalyId: mE,
        caught: XE
      } = EE;
      const OE = (0, uE.useRef)(null);
      return (0, LE.d)(OE, !XE), (0, hE.jsx)("span", {
        ref: OE,
        className: qE()("BoardMugshot", {
          Uncaught: !XE
        }),
        children: (0, hE.jsx)("img", {
          src: HE(mE, XE),
          alt: "",
          draggable: !1
        })
      })
    }

    function sE(EE) {
      let {
        itemName: mE,
        amount: XE,
        held: uE,
        inTile: OE = !1
      } = EE;
      return (0, hE.jsx)(AE.g, {
        delayShow: 200,
        hoverOnly: OE,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, hE.jsx)(BE, {
          itemName: mE,
          amount: XE,
          held: uE
        }),
        children: (0, hE.jsxs)("span", {
          className: qE()("BoardChip", {
            Short: void 0 !== uE && uE < XE
          }),
          children: [(0, hE.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, hE.jsx)(SE, {
              itemName: mE
            })
          }), XE.toLocaleString()]
        })
      })
    }
    const RE = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function BE(EE) {
      var mE;
      let {
        itemName: XE,
        amount: uE,
        held: OE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = (0, oE.j)("itemInfo", (EE => EE[XE])), {
        lore: UE,
        droppedBy: DE
      } = function(EE) {
        if ("string" !== typeof EE) return {
          lore: EE,
          droppedBy: null
        };
        const mE = RE.exec(EE);
        return null === mE ? {
          lore: EE,
          droppedBy: null
        } : {
          lore: "" === mE[1] ? void 0 : mE[1],
          droppedBy: mE[2]
        }
      }(null === lE || void 0 === lE ? void 0 : lE.description);
      return (0, hE.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, hE.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, hE.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, hE.jsx)(SE, {
              itemName: XE
            })
          }), (0, hE.jsx)(PE.c, {
            text: null !== (mE = null === lE || void 0 === lE ? void 0 : lE.displayName) && void 0 !== mE ? mE : XE,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== UE || null !== DE) && (0, hE.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== UE && (0, hE.jsx)(PE.c, {
            text: UE,
            className: "BoardChipTooltipDescription"
          }), null !== DE && (0, hE.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, hE.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: pE(`${jE}:chipDroppedBy`)
            }), DE]
          })]
        }), void 0 !== OE && (0, hE.jsxs)("div", {
          className: qE()("BoardChipTooltipHeld", {
            Short: OE < uE
          }),
          children: [(0, hE.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: pE(`${jE}:chipYouHave`)
          }), (0, hE.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, hE.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: OE.toLocaleString()
            }), ` / ${uE.toLocaleString()}`]
          }), (0, hE.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, hE.jsx)("span", {
              style: {
                width: (uE > 0 ? 100 * Math.min(1, OE / uE) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function fE(EE) {
      let {
        icon: mE,
        name: XE,
        selected: uE,
        locked: OE,
        className: pE,
        buttonRef: lE,
        onSelect: UE,
        children: DE
      } = EE;
      return (0, hE.jsxs)("button", {
        ref: lE,
        type: "button",
        className: qE()("BoardTile", pE, {
          Selected: uE,
          Locked: OE
        }),
        onClick: UE,
        children: [(0, hE.jsx)("span", {
          className: "BoardTileIcon",
          children: mE
        }), (0, hE.jsx)("span", {
          className: "BoardTileName",
          children: XE
        }), DE]
      })
    }

    function KE(EE) {
      let {
        icon: mE,
        name: XE,
        children: uE
      } = EE;
      return (0, hE.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, hE.jsx)("span", {
          className: "BoardDetailIcon",
          children: mE
        }), (0, hE.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, hE.jsx)("h3", {
            children: XE
          }), (0, hE.jsx)("span", {
            className: "BoardDetailStatus",
            children: uE
          })]
        })]
      })
    }

    function gE(EE) {
      let {
        coins: mE,
        children: XE
      } = EE;
      return (0, hE.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, hE.jsx)(sE, {
          itemName: zE,
          amount: mE
        }), XE]
      })
    }
    var WE = XE(64821);
    const xE = "containmentCodexView";
    class NE extends WE.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = EE => {
          this.selectedId = EE, this.emit()
        }
      }
      RI(EE) {
        this.entries = EE.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const FE = {
        codexAnyDifficulty: `${jE}:codexNeedsAny`,
        codexNormalOnly: `${jE}:codexNeedsNormal`,
        codexHardOnly: `${jE}:codexNeedsHard`
      },
      wE = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      GE = {
        codexContained: `${jE}:codexContainedBadge`,
        codexEncountered: `${jE}:codexEncounteredBadge`,
        codexUnidentified: `${jE}:codexUnidentifiedBadge`
      },
      vE = ["94%", "81%", "88%", "46%", "72%"];

    function nE(EE) {
      let {
        entry: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)();
      return (0, hE.jsx)("span", {
        className: qE()("BoardBadge", wE[mE.codexEntryState]),
        children: XE(GE[mE.codexEntryState])
      })
    }

    function VE(EE) {
      const {
        t: mE
      } = (0, IE.F)();
      return "codexUnidentified" === EE.codexEntryState ? mE(`${jE}:codexUnidentifiedName`) : EE.codexEntryName
    }

    function YE(EE) {
      let {
        entry: mE
      } = EE;
      return "codexUnidentified" === mE.codexEntryState ? (0, hE.jsx)(SE, {
        itemName: "Book"
      }) : (0, hE.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, hE.jsx)(iE, {
          anomalyId: mE.codexEntryId,
          caught: "codexContained" === mE.codexEntryState
        }), (0, hE.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function kE(EE) {
      let {
        entry: mE,
        selected: XE,
        onSelect: uE
      } = EE;
      const OE = "codexUnidentified" === mE.codexEntryState;
      return (0, hE.jsxs)(fE, {
        icon: (0, hE.jsx)(YE, {
          entry: mE
        }),
        name: VE(mE),
        selected: XE,
        locked: OE,
        className: qE()("CodexFolder", wE[mE.codexEntryState]),
        onSelect: () => {
          uE(mE.codexEntryId)
        },
        children: [!OE && (0, hE.jsx)(nE, {
          entry: mE
        }), OE && (0, hE.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function rE(EE) {
      let {
        count: mE
      } = EE;
      const XE = [];
      for (let uE = Math.min(mE, 25); uE > 0; uE -= 5) XE.push(Math.min(uE, 5));
      return (0, hE.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: XE.map(((EE, mE) => (0, hE.jsx)("span", {
          className: qE()("CodexTallyGroup", {
            Gate: 5 === EE
          }),
          children: Array.from({
            length: Math.min(EE, 4)
          }, ((EE, mE) => (0, hE.jsx)("span", {
            className: "CodexTallyMark"
          }, mE)))
        }, mE)))
      })
    }

    function ZE(EE) {
      let {
        contained: mE,
        total: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, hE.jsxs)("div", {
        className: "CodexProgress",
        children: [uE(`${jE}:codexProgress`, {
          contained: String(mE),
          total: String(XE)
        }), (0, hE.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, hE.jsx)("span", {
            style: {
              width: mE / XE * 100 + "%"
            }
          })
        })]
      })
    }

    function dE(EE) {
      let {
        entry: mE,
        fileNumber: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), OE = "codexContained" === mE.codexEntryState;
      return (0, hE.jsx)("section", {
        className: "BoardDetail",
        children: (0, hE.jsxs)("article", {
          className: qE()("CodexDossier", wE[mE.codexEntryState]),
          children: [(0, hE.jsx)("span", {
            className: "CodexFileNumber",
            children: uE(`${jE}:codexFileNumber`, {
              number: String(XE).padStart(3, "0")
            })
          }), (0, hE.jsx)(KE, {
            icon: (0, hE.jsx)(YE, {
              entry: mE
            }),
            name: VE(mE),
            children: (0, hE.jsx)(nE, {
              entry: mE
            })
          }), OE && (0, hE.jsxs)(hE.Fragment, {
            children: [(0, hE.jsx)("p", {
              className: "BoardDescription",
              children: mE.codexEntryLore
            }), (0, hE.jsxs)("p", {
              className: "CodexTally",
              children: [uE(`${jE}:codexContainments`, {
                count: String(mE.codexEntryContainedCount)
              }), (0, hE.jsx)(rE, {
                count: mE.codexEntryContainedCount
              })]
            }), (0, hE.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: uE(`${jE}:codexContainedBadge`)
            })]
          }), !OE && (0, hE.jsxs)(hE.Fragment, {
            children: [(0, hE.jsxs)("div", {
              className: "CodexRedaction",
              children: [vE.map((EE => (0, hE.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: EE
                }
              }, EE))), (0, hE.jsx)("p", {
                className: "CodexRedacted",
                children: uE(`${jE}:codexRedacted`)
              })]
            }), "" !== mE.codexEntryHint && (0, hE.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, hE.jsx)("h4", {
                children: uE(`${jE}:codexHintLabel`)
              }), (0, hE.jsx)("p", {
                children: mE.codexEntryHint
              })]
            }), (0, hE.jsx)("p", {
              className: "CodexClearance",
              children: uE(FE[mE.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function aE(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, CE.f)(xE, mE.getSnapshot()),
        {
          t: uE
        } = (0, IE.F)();
      if (0 === XE.entries.length) return null;
      const OE = XE.entries.find((EE => EE.codexEntryId === XE.selectedId)),
        pE = XE.entries.filter((EE => "codexContained" === EE.codexEntryState)).length,
        lE = XE.entries.map((EE => EE.codexEntryId)).sort().indexOf(OE.codexEntryId) + 1;
      return (0, hE.jsxs)(QE, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE(`${jE}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, hE.jsx)(ZE, {
          contained: pE,
          total: XE.entries.length
        }),
        children: [(0, hE.jsx)("div", {
          className: "BoardTiles",
          children: XE.entries.map((EE => (0, hE.jsx)(kE, {
            entry: EE,
            selected: EE === OE,
            onSelect: mE.select
          }, EE.codexEntryId)))
        }), (0, hE.jsx)(dE, {
          entry: OE,
          fileNumber: lE
        })]
      })
    }
    var tE = XE(460),
      Em = XE(38865);
    class mm extends WE.c {
      constructor(EE, mE, XE, uE, OE, pE) {
        super(EE, mE, XE), this.requests = uE, this.toRequest = OE, this.predict = pE, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = EE => {
          this.selectedId = EE, this.emit()
        }, this.act = (EE, mE) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(EE, mE), this.rollBack)) return;
          const XE = this.predict(this.board, EE, mE);
          null !== XE && (this.board = XE.board, this.notice = XE.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = uE.subscribe((() => {
          this.emit()
        }))
      }
      RI(EE) {
        const mE = this.messageOpens(EE);
        if (mE && this.open) return this.board === this.confirmed && (this.board = EE), this.confirmed = EE, void this.emit();
        this.board = EE, this.confirmed = EE;
        const XE = this.requests.settle();
        if (mE) return this.notice = null, this.selectedId = this.openingSelection(EE), void this.show();
        const uE = this.messageNotice(EE);
        (null !== uE || XE) && (this.notice = uE), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Xm(EE, mE) {
      return EE.loadoutCoins >= mE.loadoutCostCoins && mE.loadoutCostParts.every((mE => function(EE, mE) {
        return um(EE, mE).loadoutHeldPartAmount
      }(EE, mE.loadoutPartCurrency) >= mE.loadoutPartAmount))
    }

    function um(EE, mE) {
      return EE.loadoutHeldParts.find((EE => EE.loadoutHeldPartCurrency === mE))
    }

    function Om(EE, mE) {
      return EE.loadoutSlots.find((EE => EE.loadoutSlotKind === mE))
    }

    function pm(EE) {
      return EE.loadoutPerks.filter((EE => EE.loadoutPerkEquipped)).length >= EE.loadoutMaxPerks
    }

    function lm(EE, mE, XE) {
      for (const OE of EE.loadoutSlots) {
        const uE = OE.loadoutSlotOptions.find((EE => EE.loadoutOptionId === XE));
        if (uE) return "loadoutArmour" === OE.loadoutSlotKind ? Dm(EE, OE, uE, mE) : Um(EE, OE, uE, mE)
      }
      const uE = EE.loadoutPerks.find((EE => EE.loadoutPerkId === XE));
      return uE ? function(EE, mE, XE) {
        const uE = mE.loadoutPerkOwned,
          OE = mE.loadoutPerkEquipped,
          pE = mE.loadoutPerkName,
          lE = pm(EE);
        if ("loadoutUnlock" === XE) {
          if (uE || !Xm(EE, mE.loadoutPerkCost)) return null;
          const XE = {
            ...mE,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !lE
          };
          return {
            board: Cm(Im(EE, mE.loadoutPerkCost), XE),
            notice: cm(lE ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", pE)
          }
        }
        if ("loadoutUpgrade" === XE || !uE || "loadoutEquip" === XE === OE || !OE && lE) return null;
        return {
          board: Cm(EE, {
            ...mE,
            loadoutPerkEquipped: !OE
          }),
          notice: cm(OE ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", pE)
        }
      }(EE, uE, mE) : null
    }

    function Um(EE, mE, XE, uE) {
      const OE = XE.loadoutOptionOwnedTier,
        pE = XE.loadoutOptionName;
      if ("loadoutEquip" === uE) return 0 === OE ? null : {
        board: qm(EE, mE, XE.loadoutOptionId, null),
        notice: cm("loadoutNoticeEquipped", pE)
      };
      const lE = "loadoutUnlock" === uE;
      if (lE && 0 !== OE || "loadoutUpgrade" === uE && (0 === OE || OE >= XE.loadoutOptionTiers.length) || "loadoutUnequip" === uE) return null;
      const UE = XE.loadoutOptionTiers[OE].loadoutTierCost;
      if (!Xm(EE, UE)) return null;
      const DE = {
          ...XE,
          loadoutOptionOwnedTier: OE + 1
        },
        qE = lE ? XE.loadoutOptionId : mE.loadoutSlotEquippedId;
      return {
        board: qm(Im(EE, UE), mE, qE, DE),
        notice: lE ? cm("loadoutNoticeUnlocked", pE) : cm("loadoutNoticeUpgraded", pE, OE + 1)
      }
    }

    function Dm(EE, mE, XE, uE) {
      const OE = XE.loadoutOptionOwnedTier > 0,
        pE = XE.loadoutOptionName;
      if ("loadoutEquip" === uE && OE) return {
        board: qm(EE, mE, XE.loadoutOptionId, null),
        notice: cm("loadoutNoticeEquipped", pE)
      };
      const lE = XE.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== uE || OE || !Xm(EE, lE) ? null : {
        board: qm(Im(EE, lE), mE, XE.loadoutOptionId, {
          ...XE,
          loadoutOptionOwnedTier: 1
        }),
        notice: cm("loadoutNoticeUnlocked", pE)
      }
    }

    function qm(EE, mE, XE, uE) {
      const OE = {
        ...mE,
        loadoutSlotEquippedId: XE,
        loadoutSlotOptions: mE.loadoutSlotOptions.map((EE => null !== uE && EE.loadoutOptionId === uE.loadoutOptionId ? uE : EE))
      };
      return {
        ...EE,
        loadoutSlots: EE.loadoutSlots.map((EE => EE === mE ? OE : EE))
      }
    }

    function Cm(EE, mE) {
      return {
        ...EE,
        loadoutPerks: EE.loadoutPerks.map((EE => EE.loadoutPerkId === mE.loadoutPerkId ? mE : EE))
      }
    }

    function Im(EE, mE) {
      return {
        ...EE,
        loadoutCoins: EE.loadoutCoins - mE.loadoutCostCoins,
        loadoutHeldParts: EE.loadoutHeldParts.map((EE => {
          const XE = mE.loadoutCostParts.find((mE => mE.loadoutPartCurrency === EE.loadoutHeldPartCurrency));
          return XE ? {
            ...EE,
            loadoutHeldPartAmount: EE.loadoutHeldPartAmount - XE.loadoutPartAmount
          } : EE
        }))
      }
    }

    function cm(EE, mE) {
      return {
        loadoutNoticeKey: EE,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: mE,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Lm = "containmentLoadoutView";
    class Mm extends mm {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, XE, uE, ((EE, mE) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: EE,
            loadoutOptionId: mE
          }
        })), lm), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = EE => {
          this.slot = EE, this.selectedId = em(this.board, EE), this.emit()
        }
      }
      messageOpens(EE) {
        return EE.loadoutMessageOpens
      }
      messageNotice(EE) {
        return EE.loadoutNotice
      }
      openingSelection(EE) {
        return em(EE, this.slot)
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

    function em(EE, mE) {
      if ("loadoutPerks" === mE) {
        var XE;
        const mE = EE.loadoutPerks;
        return (null !== (XE = mE.find((EE => EE.loadoutPerkEquipped))) && void 0 !== XE ? XE : mE[0]).loadoutPerkId
      }
      return Om(EE, mE).loadoutSlotEquippedId
    }
    const Am = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Pm = XE(38560),
      om = XE(1623);
    const Jm = {
        loadoutPrimary: `${jE}:loadoutSlotPrimary`,
        loadoutSecondary: `${jE}:loadoutSlotSecondary`,
        loadoutOffensive: `${jE}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${jE}:loadoutSlotSelfHelp`,
        loadoutArmour: `${jE}:loadoutSlotArmour`,
        loadoutPerks: `${jE}:loadoutSlotPerks`
      },
      Tm = {
        section: "right",
        gL: "bottom",
        act: "top"
      },
      ym = (0, uE.createContext)({
        step: null,
        targetRef: () => {}
      });

    function bm() {
      const {
        step: EE,
        targetRef: mE
      } = (0, uE.useContext)(ym);
      return (XE, uE) => (null === EE || void 0 === EE ? void 0 : EE.kind) === XE && EE.id === uE ? mE : void 0
    }

    function Hm(EE, mE) {
      const XE = mE.loadoutTargetId;
      if ("loadoutPerks" === mE.loadoutTargetSection) {
        const mE = EE.loadoutPerks.find((EE => EE.loadoutPerkId === XE));
        return {
          name: mE.loadoutPerkName,
          owned: mE.loadoutPerkOwned,
          equipped: mE.loadoutPerkEquipped
        }
      }
      const uE = Om(EE, mE.loadoutTargetSection),
        OE = uE.loadoutSlotOptions.find((EE => EE.loadoutOptionId === XE));
      return {
        name: OE.loadoutOptionName,
        owned: OE.loadoutOptionOwnedTier > 0,
        equipped: uE.loadoutSlotEquippedId === XE
      }
    }

    function hm(EE, mE, XE, uE) {
      const [OE, pE] = EE(`${jE}:${mE}`, {
        [XE]: "\x01"
      }).split("\x01");
      return (0, hE.jsxs)(hE.Fragment, {
        children: [OE, (0, hE.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: uE
        }), pE]
      })
    }

    function jm(EE) {
      let {
        view: mE,
        onDismiss: XE,
        children: OE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = mE.loadout, UE = mE.open ? lE.loadoutWalkthrough.map((EE => ({
        target: EE,
        info: Hm(lE, EE)
      }))).find((EE => {
        let {
          info: mE
        } = EE;
        return !mE.equipped
      })) : void 0;
      let DE = null,
        qE = null;
      if (void 0 !== UE) {
        const {
          target: EE,
          info: XE
        } = UE;
        mE.slot !== EE.loadoutTargetSection ? (DE = {
          kind: "section",
          id: EE.loadoutTargetSection
        }, qE = hm(pE, "loadoutWalkthroughSection", "section", pE(Jm[EE.loadoutTargetSection]))) : mE.selectedId !== EE.loadoutTargetId ? (DE = {
          kind: "gL",
          id: EE.loadoutTargetId
        }, qE = hm(pE, "loadoutWalkthroughPick", "name", XE.name)) : (DE = {
          kind: "act",
          id: EE.loadoutTargetId
        }, qE = hm(pE, XE.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", XE.name))
      }
      const CE = null === DE ? null : function(EE) {
          return `${EE.kind}:${EE.id}`
        }(DE),
        [cE, LE] = (0, uE.useState)(null),
        ME = (0, uE.useCallback)((EE => {
          LE((mE => null !== EE ? {
            key: CE,
            node: EE
          } : (null === mE || void 0 === mE ? void 0 : mE.key) === CE ? null : mE))
        }), [CE]),
        eE = null !== CE && (null === cE || void 0 === cE ? void 0 : cE.key) === CE ? cE.node : null;
      return (0, hE.jsxs)(ym.Provider, {
        value: {
          step: DE,
          targetRef: ME
        },
        children: [OE, null !== DE && null !== eE && (0, hE.jsx)(zm, {
          target: eE,
          placement: Tm[DE.kind],
          onDismiss: XE,
          children: qE
        }, CE)]
      })
    }

    function zm(EE) {
      let {
        target: mE,
        placement: XE,
        onDismiss: OE,
        children: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), UE = (0, uE.useRef)(mE);
      return UE.current = mE, (0, om.q)("popup", UE, OE), (0, hE.jsxs)(Pm.d, {
        target: mE,
        placement: XE,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, hE.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, hE.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Am,
            alt: "",
            draggable: !1
          }), (0, hE.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: lE(`${jE}:operatorName`)
          }), (0, hE.jsx)(ME.l, {
            onClick: OE,
            ariaLabel: lE(`${jE}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, hE.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: pE
        })]
      })
    }
    const Qm = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Sm(EE) {
      let {
        cost: mE,
        loadout: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return mE.loadoutCostCoins <= 0 && 0 === mE.loadoutCostParts.length ? (0, hE.jsx)("span", {
        className: "LoadoutCost",
        children: uE(`${jE}:loadoutFree`)
      }) : (0, hE.jsxs)("span", {
        className: "LoadoutCost",
        children: [mE.loadoutCostCoins > 0 && (0, hE.jsx)(sE, {
          itemName: zE,
          amount: mE.loadoutCostCoins,
          held: XE.loadoutCoins
        }), mE.loadoutCostParts.map((EE => {
          const mE = um(XE, EE.loadoutPartCurrency);
          return (0, hE.jsx)(sE, {
            itemName: mE.loadoutHeldPartItem,
            amount: EE.loadoutPartAmount,
            held: mE.loadoutHeldPartAmount
          }, EE.loadoutPartCurrency)
        }))]
      })
    }
    const im = {
      loadoutStatFireRate: `${jE}:loadoutUnitPerMinute`,
      loadoutStatReload: `${jE}:loadoutUnitSeconds`,
      loadoutStatResupply: `${jE}:loadoutUnitSeconds`
    };

    function sm(EE) {
      return "loadoutStatPotency" === EE.loadoutStatKind ? (0, tE.v)(EE.loadoutStatValue) : String(EE.loadoutStatValue)
    }

    function Rm(EE) {
      var mE;
      let {
        option: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), OE = XE.loadoutOptionTiers, pE = null === (mE = OE[0]) || void 0 === mE ? void 0 : mE.loadoutTierStats.map((EE => EE.loadoutStatKind));
      if (!pE || 0 === pE.length) return null;
      const lE = XE.loadoutOptionOwnedTier,
        UE = (EE, mE) => {
          var XE;
          return null === (XE = OE[EE]) || void 0 === XE ? void 0 : XE.loadoutTierStats.find((EE => EE.loadoutStatKind === mE))
        };
      return (0, hE.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, hE.jsx)("thead", {
          children: (0, hE.jsxs)("tr", {
            children: [(0, hE.jsx)("th", {}), OE.map(((EE, mE) => (0, hE.jsx)("th", {
              className: qE()({
                Current: mE + 1 === lE,
                Next: mE === lE
              }),
              children: uE(`${jE}:loadoutTier`, {
                tier: (0, tE.v)(mE + 1)
              })
            }, mE)))]
          })
        }), (0, hE.jsx)("tbody", {
          children: pE.map((EE => {
            const mE = im[EE];
            return (0, hE.jsxs)("tr", {
              children: [(0, hE.jsxs)("th", {
                scope: "row",
                children: [uE(`${jE}:${EE}`), mE && (0, hE.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: uE(mE)
                })]
              }), OE.map(((mE, XE) => {
                const uE = UE(XE, EE),
                  OE = XE > 0 ? UE(XE - 1, EE) : void 0,
                  pE = uE && OE ? uE.loadoutStatValue - OE.loadoutStatValue : 0,
                  DE = Qm.has(EE) ? pE < 0 : pE > 0,
                  CE = XE === lE;
                return (0, hE.jsxs)("td", {
                  className: qE()({
                    Current: XE + 1 === lE,
                    Next: CE,
                    Gain: DE,
                    Owned: XE < lE
                  }),
                  children: [CE && DE && (0, hE.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: pE < 0 ? "\u25bc" : "\u25b2"
                  }), uE ? sm(uE) : "-"]
                }, XE)
              }))]
            }, EE)
          }))
        })]
      })
    }

    function Bm(EE) {
      let {
        view: mE,
        controller: XE,
        slot: uE,
        option: OE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = mE.loadout, UE = OE.loadoutOptionOwnedTier, DE = OE.loadoutOptionTiers.length, qE = uE.loadoutSlotEquippedId === OE.loadoutOptionId, CE = UE < DE ? OE.loadoutOptionTiers[UE].loadoutTierCost : null, cE = null !== CE && Xm(lE, CE), LE = OE.loadoutOptionId, eE = bm();
      return (0, hE.jsxs)(hE.Fragment, {
        children: [(0, hE.jsx)(Km, {
          icon: OE.loadoutOptionIcon,
          name: OE.loadoutOptionName,
          status: 0 === UE ? pE(`${jE}:loadoutLocked`) : DE > 1 ? pE(`${jE}:loadoutTier`, {
            tier: (0, tE.v)(UE)
          }) : null,
          locked: 0 === UE,
          equipped: qE
        }), (0, hE.jsx)("p", {
          className: "BoardDescription",
          children: OE.loadoutOptionDescription
        }), (0, hE.jsx)(Rm, {
          option: OE
        }), (0, hE.jsxs)("div", {
          ref: eE("act", LE),
          className: "BoardActions",
          children: [null !== CE && (0, hE.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, hE.jsx)(Sm, {
              cost: CE,
              loadout: lE
            }), (0, hE.jsx)(ME.o, {
              disabled: !cE || mE.pending,
              onClick: () => {
                XE.act(0 === UE ? "loadoutUnlock" : "loadoutUpgrade", LE)
              },
              children: 0 === UE ? pE(`${jE}:loadoutUnlock`) : pE(`${jE}:loadoutUpgrade`, {
                tier: (0, tE.v)(UE + 1)
              })
            })]
          }), null === CE && DE > 1 && (0, hE.jsx)("span", {
            className: "BoardHint",
            children: pE(`${jE}:loadoutMaxed`)
          }), UE > 0 && !qE && (0, hE.jsx)(ME.f, {
            disabled: mE.pending,
            onClick: () => {
              XE.act("loadoutEquip", LE)
            },
            children: pE(`${jE}:loadoutEquip`)
          })]
        })]
      })
    }

    function fm(EE) {
      let {
        view: mE,
        controller: XE,
        perk: uE
      } = EE;
      const {
        t: OE
      } = (0, IE.F)(), pE = mE.loadout, lE = pm(pE), UE = uE.loadoutPerkId, DE = bm();
      return (0, hE.jsxs)(hE.Fragment, {
        children: [(0, hE.jsx)(Km, {
          icon: uE.loadoutPerkIcon,
          name: uE.loadoutPerkName,
          status: uE.loadoutPerkOwned ? null : OE(`${jE}:loadoutLocked`),
          locked: !uE.loadoutPerkOwned,
          equipped: uE.loadoutPerkEquipped
        }), (0, hE.jsx)("p", {
          className: "BoardDescription",
          children: uE.loadoutPerkDescription
        }), (0, hE.jsxs)("div", {
          ref: DE("act", UE),
          className: "BoardActions",
          children: [!uE.loadoutPerkOwned && (0, hE.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, hE.jsx)(Sm, {
              cost: uE.loadoutPerkCost,
              loadout: pE
            }), (0, hE.jsx)(ME.o, {
              disabled: !Xm(pE, uE.loadoutPerkCost) || mE.pending,
              onClick: () => {
                XE.act("loadoutUnlock", UE)
              },
              children: OE(`${jE}:loadoutUnlock`)
            })]
          }), uE.loadoutPerkOwned && !uE.loadoutPerkEquipped && (0, hE.jsx)(ME.f, {
            disabled: lE || mE.pending,
            onClick: () => {
              XE.act("loadoutEquip", UE)
            },
            children: OE(`${jE}:loadoutEquip`)
          }), uE.loadoutPerkOwned && !uE.loadoutPerkEquipped && lE && (0, hE.jsx)("span", {
            className: "BoardHint",
            children: OE(`${jE}:loadoutSocketsFullHint`)
          }), uE.loadoutPerkEquipped && (0, hE.jsx)(ME.V, {
            disabled: mE.pending,
            onClick: () => {
              XE.act("loadoutUnequip", UE)
            },
            children: OE(`${jE}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Km(EE) {
      let {
        icon: mE,
        name: XE,
        status: uE,
        locked: OE,
        equipped: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)();
      return (0, hE.jsxs)(KE, {
        icon: (0, hE.jsx)(SE, {
          itemName: mE
        }),
        name: XE,
        children: [null !== uE && (0, hE.jsx)("span", {
          className: qE()("LoadoutStatusText", {
            Locked: OE
          }),
          children: uE
        }), pE && (0, hE.jsx)("span", {
          className: "BoardBadge",
          children: lE(`${jE}:loadoutEquippedBadge`)
        })]
      })
    }

    function gm(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const uE = mE.loadout;
      if ("loadoutPerks" === mE.slot) {
        const EE = uE.loadoutPerks.find((EE => EE.loadoutPerkId === mE.selectedId));
        return (0, hE.jsx)("section", {
          className: "BoardDetail",
          children: EE && (0, hE.jsx)(fm, {
            view: mE,
            controller: XE,
            perk: EE
          })
        })
      }
      const OE = Om(uE, mE.slot),
        pE = OE.loadoutSlotOptions.find((EE => EE.loadoutOptionId === mE.selectedId));
      return (0, hE.jsx)("section", {
        className: "BoardDetail",
        children: pE && (0, hE.jsx)(Bm, {
          view: mE,
          controller: XE,
          slot: OE,
          option: pE
        })
      })
    }

    function Wm(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), OE = mE.loadout, pE = bm();
      return (0, hE.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": uE(`${jE}:loadoutKit`),
        children: [OE.loadoutSlots.map((EE => {
          const OE = EE.loadoutSlotOptions.find((mE => mE.loadoutOptionId === EE.loadoutSlotEquippedId));
          return (0, hE.jsxs)("button", {
            ref: pE("section", EE.loadoutSlotKind),
            type: "button",
            className: qE()("LoadoutKitSlot", {
              Selected: mE.slot === EE.loadoutSlotKind
            }),
            onClick: () => {
              XE.selectSlot(EE.loadoutSlotKind)
            },
            children: [(0, hE.jsx)("span", {
              className: "LoadoutKitIcon",
              children: OE && (0, hE.jsx)(SE, {
                itemName: OE.loadoutOptionIcon
              })
            }), (0, hE.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, hE.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, hE.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: uE(Jm[EE.loadoutSlotKind])
                }), OE && (0, hE.jsx)(Em.c, {
                  owned: OE.loadoutOptionOwnedTier,
                  total: OE.loadoutOptionTiers.length
                })]
              }), (0, hE.jsx)("span", {
                className: "LoadoutKitName",
                children: null === OE || void 0 === OE ? void 0 : OE.loadoutOptionName
              })]
            })]
          }, EE.loadoutSlotKind)
        })), (0, hE.jsx)(xm, {
          view: mE,
          controller: XE
        })]
      })
    }

    function xm(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), OE = mE.loadout, pE = OE.loadoutPerks.filter((EE => EE.loadoutPerkEquipped)), lE = bm();
      return (0, hE.jsxs)("button", {
        ref: lE("section", "loadoutPerks"),
        type: "button",
        className: qE()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === mE.slot
        }),
        onClick: () => {
          XE.selectSlot("loadoutPerks")
        },
        children: [(0, hE.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, hE.jsx)("span", {
            className: "LoadoutKitLabel",
            children: uE(Jm.loadoutPerks)
          }), (0, hE.jsx)("span", {
            className: "LoadoutPerkCount",
            children: uE(`${jE}:loadoutPerkCount`, {
              equipped: String(pE.length),
              max: String(OE.loadoutMaxPerks)
            })
          })]
        }), (0, hE.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: OE.loadoutMaxPerks
          }, ((EE, mE) => {
            const XE = pE[mE];
            return (0, hE.jsxs)("span", {
              className: qE()("LoadoutSocket", {
                Filled: XE,
                Empty: !XE
              }),
              children: [(0, hE.jsx)("span", {
                className: "LoadoutSocketWell",
                children: XE && (0, hE.jsx)(SE, {
                  itemName: XE.loadoutPerkIcon
                })
              }), (0, hE.jsx)("span", {
                className: "LoadoutSocketName",
                children: XE ? XE.loadoutPerkName : uE(`${jE}:loadoutPerkSocketEmpty`)
              })]
            }, mE)
          }))
        })]
      })
    }

    function Nm(EE) {
      let {
        icon: mE,
        name: XE,
        selected: uE,
        equipped: OE,
        locked: pE,
        ownedTier: lE,
        tiers: UE,
        buttonRef: DE,
        onSelect: qE
      } = EE;
      const {
        t: CE
      } = (0, IE.F)();
      return (0, hE.jsxs)(fE, {
        icon: (0, hE.jsx)(SE, {
          itemName: mE
        }),
        name: XE,
        selected: uE,
        locked: pE,
        buttonRef: DE,
        onSelect: qE,
        children: [OE && (0, hE.jsx)("span", {
          className: "BoardBadge",
          children: CE(`${jE}:loadoutEquippedBadge`)
        }), pE && (0, hE.jsx)("span", {
          className: "BoardBadge Muted",
          children: CE(`${jE}:loadoutLocked`)
        }), !pE && (0, hE.jsx)(Em.c, {
          owned: lE,
          total: UE
        })]
      })
    }

    function Fm(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const uE = mE.loadout,
        OE = bm();
      if ("loadoutPerks" === mE.slot) return (0, hE.jsx)("div", {
        className: "BoardTiles",
        children: uE.loadoutPerks.map((EE => (0, hE.jsx)(Nm, {
          icon: EE.loadoutPerkIcon,
          name: EE.loadoutPerkName,
          selected: mE.selectedId === EE.loadoutPerkId,
          equipped: EE.loadoutPerkEquipped,
          locked: !EE.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: OE("gL", EE.loadoutPerkId),
          onSelect: () => {
            XE.select(EE.loadoutPerkId)
          }
        }, EE.loadoutPerkId)))
      });
      const pE = Om(uE, mE.slot);
      return (0, hE.jsx)("div", {
        className: "BoardTiles",
        children: pE.loadoutSlotOptions.map((EE => (0, hE.jsx)(Nm, {
          icon: EE.loadoutOptionIcon,
          name: EE.loadoutOptionName,
          selected: mE.selectedId === EE.loadoutOptionId,
          equipped: pE.loadoutSlotEquippedId === EE.loadoutOptionId,
          locked: 0 === EE.loadoutOptionOwnedTier,
          ownedTier: EE.loadoutOptionOwnedTier,
          tiers: EE.loadoutOptionTiers.length,
          buttonRef: OE("gL", EE.loadoutOptionId),
          onSelect: () => {
            XE.select(EE.loadoutOptionId)
          }
        }, EE.loadoutOptionId)))
      })
    }

    function wm(EE) {
      let {
        loadout: mE
      } = EE;
      return (0, hE.jsx)(gE, {
        coins: mE.loadoutCoins,
        children: mE.loadoutHeldParts.filter((EE => EE.loadoutHeldPartAmount > 0)).map((EE => (0, hE.jsx)(sE, {
          itemName: EE.loadoutHeldPartItem,
          amount: EE.loadoutHeldPartAmount
        }, EE.loadoutHeldPartCurrency)))
      })
    }

    function Gm(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, CE.f)(Lm, mE.getSnapshot()),
        {
          t: uE
        } = (0, IE.F)();
      if (null === XE.loadout) return null;
      const OE = XE.notice;
      return (0, hE.jsx)(jm, {
        view: XE,
        onDismiss: mE.dismiss,
        children: (0, hE.jsxs)(QE, {
          open: XE.open,
          onDismiss: mE.dismiss,
          title: uE(`${jE}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, hE.jsx)(wm, {
            loadout: XE.loadout
          }),
          statusRefused: null === OE || void 0 === OE ? void 0 : OE.loadoutNoticeRefused,
          status: (0, hE.jsxs)(hE.Fragment, {
            children: [(0, hE.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: uE(`${jE}:loadoutRadioBadge`)
            }), null !== OE && uE(`${jE}:${OE.loadoutNoticeKey}`, {
              name: OE.loadoutNoticeName,
              tier: (0, tE.v)(OE.loadoutNoticeTier),
              max: String(XE.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, hE.jsx)(Wm, {
            view: XE,
            controller: mE
          }), (0, hE.jsx)(Fm, {
            view: XE,
            controller: mE
          }), (0, hE.jsx)(gm, {
            view: XE,
            controller: mE
          })]
        })
      })
    }

    function nm(EE, mE, XE) {
      const uE = EE.locatorEntries.find((EE => EE.locatorEntryId === XE));
      if (!uE) return null;
      const OE = uE.locatorEntryName;
      if ("locatorDisarm" === mE) return uE.locatorEntryArmed ? {
        board: Vm(EE, null),
        notice: Ym("locatorNoticeDisarmed", OE)
      } : null;
      if ("locatorArm" === mE) return uE.locatorEntryOwned && !uE.locatorEntryArmed ? {
        board: Vm(EE, XE),
        notice: Ym("locatorNoticeArmed", OE)
      } : null;
      if (uE.locatorEntryOwned || EE.locatorCoins < uE.locatorEntryPrice) return null;
      const pE = Vm({
        ...EE,
        locatorCoins: EE.locatorCoins - uE.locatorEntryPrice
      }, XE);
      return {
        board: {
          ...pE,
          locatorEntries: pE.locatorEntries.map((EE => EE.locatorEntryId === XE ? {
            ...EE,
            locatorEntryOwned: !0
          } : EE))
        },
        notice: Ym("locatorNoticeBought", OE)
      }
    }

    function Vm(EE, mE) {
      return {
        ...EE,
        locatorEntries: EE.locatorEntries.map((EE => {
          const XE = EE.locatorEntryId === mE;
          return EE.locatorEntryArmed === XE ? EE : {
            ...EE,
            locatorEntryArmed: XE
          }
        }))
      }
    }

    function Ym(EE, mE) {
      return {
        locatorNoticeKey: EE,
        locatorNoticeRefused: !1,
        locatorNoticeName: mE
      }
    }
    const km = "containmentLocatorView";
    class rm extends mm {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, XE, uE, ((EE, mE) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: EE,
            locatorAnomalyId: mE
          }
        })), nm), this.snapshot = this.buildSnapshot()
      }
      messageOpens(EE) {
        return EE.locatorMessageOpens
      }
      messageNotice(EE) {
        return EE.locatorNotice
      }
      openingSelection(EE) {
        var mE;
        const XE = EE.locatorEntries;
        return (null !== (mE = XE.find((EE => EE.locatorEntryArmed))) && void 0 !== mE ? mE : XE[0]).locatorEntryId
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
    const Zm = {
        locatorContained: `${jE}:locatorFlavourContained`,
        locatorEncountered: `${jE}:locatorFlavourEncountered`,
        locatorUnseen: `${jE}:locatorFlavourUnseen`
      },
      dm = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${jE}:locatorAttunedNormal`,
        codexHardOnly: `${jE}:locatorAttunedHard`
      };

    function am() {
      return (0, hE.jsx)(hE.Fragment, {
        children: Array.from({
          length: 5
        }, ((EE, mE) => (0, hE.jsx)("span", {
          className: "LocatorFly",
          children: (0, hE.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, mE)))
      })
    }

    function tm(EE) {
      let {
        entry: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)();
      return mE.locatorEntryArmed ? (0, hE.jsx)("span", {
        className: "BoardBadge Armed",
        children: XE(`${jE}:locatorArmedBadge`)
      }) : mE.locatorEntryOwned ? (0, hE.jsx)("span", {
        className: "BoardBadge",
        children: XE(`${jE}:locatorOwnedBadge`)
      }) : null
    }

    function EX(EE) {
      let {
        entry: mE,
        coins: XE,
        inTile: uE = !1
      } = EE;
      return (0, hE.jsx)(sE, {
        itemName: zE,
        amount: mE.locatorEntryPrice,
        held: XE,
        inTile: uE
      })
    }

    function mX(EE) {
      let {
        view: mE,
        controller: XE,
        entry: uE
      } = EE;
      const {
        t: OE
      } = (0, IE.F)(), pE = uE.locatorEntryId, lE = mE.locators.locatorEntries.find((EE => EE.locatorEntryArmed && EE !== uE));
      return (0, hE.jsxs)("div", {
        className: "BoardActions",
        children: [uE.locatorEntryArmed && (0, hE.jsx)(ME.V, {
          disabled: mE.pending,
          onClick: () => {
            XE.act("locatorDisarm", pE)
          },
          children: OE(`${jE}:locatorDisarm`)
        }), uE.locatorEntryOwned && !uE.locatorEntryArmed && (0, hE.jsx)(ME.f, {
          disabled: mE.pending,
          onClick: () => {
            XE.act("locatorArm", pE)
          },
          children: OE(`${jE}:locatorArm`)
        }), !uE.locatorEntryOwned && (0, hE.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, hE.jsx)(EX, {
            entry: uE,
            coins: mE.locators.locatorCoins
          }), (0, hE.jsx)(ME.o, {
            disabled: mE.locators.locatorCoins < uE.locatorEntryPrice || mE.pending,
            onClick: () => {
              XE.act("locatorBuy", pE)
            },
            children: OE(`${jE}:locatorBuy`)
          })]
        }), lE && !uE.locatorEntryArmed && (0, hE.jsx)("span", {
          className: "BoardHint",
          children: OE(`${jE}:locatorReplacesHint`, {
            name: lE.locatorEntryName
          })
        })]
      })
    }

    function XX(EE) {
      let {
        entry: mE
      } = EE;
      return "locatorUnseen" === mE.locatorEntryStanding ? (0, hE.jsx)(SE, {
        itemName: "Compass"
      }) : (0, hE.jsx)(iE, {
        anomalyId: mE.locatorEntryId,
        caught: "locatorContained" === mE.locatorEntryStanding
      })
    }

    function uX(EE) {
      let {
        view: mE,
        controller: XE,
        entry: uE
      } = EE;
      const {
        t: OE
      } = (0, IE.F)(), pE = dm[uE.locatorEntryDifficulty];
      return (0, hE.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, hE.jsxs)("div", {
          className: qE()("LocatorLabel", {
            Armed: uE.locatorEntryArmed
          }),
          children: [(0, hE.jsx)(KE, {
            icon: (0, hE.jsx)(XX, {
              entry: uE
            }),
            name: OE(`${jE}:locatorName`, {
              name: uE.locatorEntryName
            }),
            children: (0, hE.jsx)(tm, {
              entry: uE
            })
          }), (0, hE.jsx)("p", {
            className: "BoardDescription",
            children: OE(uE.locatorEntryArmed ? `${jE}:locatorFlavourArmed` : Zm[uE.locatorEntryStanding])
          }), null !== pE && (0, hE.jsx)("p", {
            className: "LocatorAttuned",
            children: OE(pE)
          }), (0, hE.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: OE(`${jE}:locatorUsage`)
          })]
        }), (0, hE.jsx)(mX, {
          view: mE,
          controller: XE,
          entry: uE
        })]
      })
    }

    function OX(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, CE.f)(km, mE.getSnapshot()),
        {
          t: uE
        } = (0, IE.F)(),
        OE = XE.locators;
      if (null === OE) return null;
      const pE = OE.locatorEntries.find((EE => EE.locatorEntryId === XE.selectedId)),
        lE = XE.notice;
      return (0, hE.jsxs)(QE, {
        open: XE.open,
        onDismiss: mE.dismiss,
        title: uE(`${jE}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, hE.jsx)(am, {}),
        headerExtra: (0, hE.jsx)(gE, {
          coins: OE.locatorCoins
        }),
        statusRefused: null === lE || void 0 === lE ? void 0 : lE.locatorNoticeRefused,
        status: (0, hE.jsxs)(hE.Fragment, {
          children: [(0, hE.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: uE(`${jE}:locatorKeeperName`)
          }), null !== lE && uE(`${jE}:${lE.locatorNoticeKey}`, {
            name: lE.locatorNoticeName
          })]
        }),
        children: [(0, hE.jsx)("div", {
          className: "BoardTiles",
          children: OE.locatorEntries.map((EE => (0, hE.jsxs)(fE, {
            icon: (0, hE.jsx)(XX, {
              entry: EE
            }),
            name: EE.locatorEntryName,
            selected: EE === pE,
            locked: !1,
            className: qE()("LocatorTag", {
              Armed: EE.locatorEntryArmed
            }),
            onSelect: () => {
              mE.select(EE.locatorEntryId)
            },
            children: [(0, hE.jsx)(tm, {
              entry: EE
            }), !EE.locatorEntryOwned && (0, hE.jsx)(EX, {
              entry: EE,
              coins: OE.locatorCoins,
              inTile: !0
            })]
          }, EE.locatorEntryId)))
        }), (0, hE.jsx)(uX, {
          view: XE,
          controller: mE,
          entry: pE
        })]
      })
    }

    function pX(EE) {
      let {
        loadout: mE,
        codex: XE,
        locator: uE
      } = EE;
      return (0, hE.jsxs)(hE.Fragment, {
        children: [(0, hE.jsx)(Gm, {
          controller: mE
        }), (0, hE.jsx)(aE, {
          controller: XE
        }), (0, hE.jsx)(OX, {
          controller: uE
        })]
      })
    }
    var lX = XE(44831);
    class UX {
      constructor(EE) {
        this.sendMessageToServer = EE, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(EE, mE) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, mE(), this.notify()
        }), lX.d), this.sendMessageToServer(EE), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
    }
    var DX = XE(64825);
    const qX = new Map([
      ["npc_general", Am],
      ["npc_tentacle_guy", DX]
    ]);

    function CX(EE) {
      const mE = qX.get(EE);
      if (void 0 === mE) return null;
      const XE = document.createElement("img");
      return XE.src = mE, XE.alt = "", XE.draggable = !1, XE.style.imageRendering = "pixelated", XE
    }
    const IX = function() {
      let EE, mE = !1,
        XE = null,
        DE = null;
      const qE = [],
        CE = EE => {
          for (const mE of qE) mE !== EE && mE.close();
          (0, UE.E)()
        },
        IE = EE => {
          EE && (0, UE.r)()
        },
        cE = new UX((mE => {
          EE.sendMessageToServer(mE.messageType, mE.data)
        })),
        LE = new Mm((EE => {
          lE.n.DI(Lm, EE, !0)
        }), CE, IE, cE),
        ME = new NE((EE => {
          lE.n.DI(xE, EE, !0)
        }), CE, IE),
        eE = new rm((EE => {
          lE.n.DI(km, EE, !0)
        }), CE, IE, cE);
      qE.push(LE, ME, eE);
      return {
        onCreate: mE => {
          EE = mE, XE = (0, UE.P)(null, {
            content: (0, uE.createElement)(pX, {
              loadout: LE,
              codex: ME,
              locator: eE
            }),
            onClose: () => {
              for (const EE of qE) EE.close()
            }
          }), DE = (0, pE.e)(CX)
        },
        onReceivedMessageFromServer: (EE, mE) => {
          "containmentLoadout" === EE ? LE.RI(mE) : "containmentLoadoutClose" === EE ? LE.isOpen() && (LE.close(), (0, UE.q)()) : "containmentCodex" === EE ? ME.RI(mE) : "containmentLocator" === EE && eE.RI(mE)
        },
        KI: () => {
          mE || OE.e.get("loadingOverlayVisible") || (mE = !0, EE.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var EE, mE;
          null === (EE = XE) || void 0 === EE || EE(), XE = null, null === (mE = DE) || void 0 === mE || mE(), DE = null;
          for (const XE of qE) XE.dispose();
          cE.dispose()
        }
      }
    }
  },
  38564: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => KE,
      D: () => gE,
      F: () => WE,
      G: () => fE,
      H: () => xE,
      b: () => DE,
      f: () => SE,
      i: () => UE,
      l: () => BE,
      p: () => zE,
      s: () => bE,
      t: () => RE,
      v: () => sE,
      y: () => jE
    });
    var uE = XE(51);
    const OE = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      pE = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      lE = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      UE = pE.filter((EE => "docsButton" !== EE)),
      DE = lE.filter((EE => "aiHelperButton" !== EE)),
      qE = "codeEditorTutorials",
      CE = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IE = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let cE = null,
      LE = null;
    const ME = new Set,
      eE = new Set;
    let AE = null;
    const PE = new Set,
      oE = new Set;

    function JE() {
      oE.forEach((EE => {
        EE()
      }))
    }

    function TE() {
      if (!cE) {
        const EE = uE.f.getItem(qE);
        cE = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof EE && null !== EE ? EE : {}
        }
      }
      return cE
    }

    function yE(EE) {
      const mE = TE();
      mE[EE] || (cE = {
        ...mE,
        [EE]: !0
      }, uE.f.setItem(qE, cE))
    }

    function bE(EE) {
      return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
    }

    function HE(EE) {
      return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
    }

    function hE(EE) {
      var mE;
      return (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE ? AE.stepsDone : ME
    }

    function jE(EE, mE) {
      if (! function(EE) {
          return AE ? AE.name === EE : "welcome" === EE
        }(EE) || !HE(mE) || hE(EE).has(mE)) return !1;
      if (AE) return !0;
      const XE = CE[mE];
      return XE ? !TE()[XE] || eE.has(mE) : !TE()[IE[EE]]
    }

    function zE(EE) {
      var mE;
      return null !== (mE = bE(EE).find((mE => jE(EE, mE)))) && void 0 !== mE ? mE : null
    }

    function QE(EE) {
      var mE;
      yE(IE[EE]), (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE && (AE = null)
    }

    function SE(EE) {
      const mE = (AE ? [AE.name] : ["welcome", "docsOverview"]).find((mE => zE(mE) === EE));
      if (!mE) return;
      hE(mE).add(EE);
      const XE = CE[EE];
      XE && (yE(XE), AE || eE.add(EE)), null === zE(mE) && QE(mE), JE()
    }

    function iE(EE, mE) {
      const XE = bE(EE),
        uE = hE(EE);
      for (let OE = XE.indexOf(mE) - 1; OE >= 0; OE--)
        if (uE.has(XE[OE]) && HE(XE[OE])) return XE[OE];
      return null
    }

    function sE(EE, mE) {
      return null !== iE(EE, mE)
    }

    function RE(EE, mE) {
      const XE = iE(EE, mE);
      XE && (hE(EE).delete(XE), JE())
    }

    function BE(EE) {
      QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
        const mE = CE[EE];
        mE && yE(mE)
      })), JE()
    }

    function fE(EE) {
      AE = {
        name: EE,
        stepsDone: new Set
      }, JE()
    }

    function KE() {
      (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
    }

    function gE(EE, mE) {
      const XE = mE ? EE : LE === EE ? null : LE;
      XE !== LE && (LE = XE, JE())
    }

    function WE(EE, mE) {
      PE.has(EE) === mE && (mE ? PE.delete(EE) : PE.add(EE), JE())
    }

    function xE(EE) {
      return oE.add(EE), () => {
        oE.delete(EE)
      }
    }
  },
  64686: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  64690: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  64692: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  64698: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  64705: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  64713: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  64720: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  64727: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  64735: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  64742: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  64750: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  64758: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  64765: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  64770: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  64775: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  64778: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  64786: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  64794: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  64803: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  64807: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  64809: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  64818: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  64825: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);