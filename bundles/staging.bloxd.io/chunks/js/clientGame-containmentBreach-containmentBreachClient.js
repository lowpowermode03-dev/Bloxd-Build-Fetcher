export const id = 17;
export const ids = [17];
export const modules = {
  66887: (UU, pU, aU) => {
    var EU = {
      "./breach-zero-uncaught.webp": 66895,
      "./breach-zero.webp": 66900,
      "./brood-father-uncaught.webp": 66902,
      "./brood-father.webp": 66909,
      "./carousel-uncaught.webp": 66915,
      "./carousel.webp": 66919,
      "./deadlock-uncaught.webp": 66922,
      "./deadlock.webp": 66929,
      "./doom-warlord-uncaught.webp": 66937,
      "./doom-warlord.webp": 66945,
      "./frost-revenant-uncaught.webp": 66948,
      "./frost-revenant.webp": 66954,
      "./hollow-choir-uncaught.webp": 66957,
      "./hollow-choir.webp": 66963,
      "./magma-warden-uncaught.webp": 66967,
      "./magma-warden.webp": 66974,
      "./patient-zero-uncaught.webp": 66977,
      "./patient-zero.webp": 66984,
      "./siege-engine-uncaught.webp": 66988,
      "./siege-engine.webp": 66995,
      "./warp-stalker-uncaught.webp": 67004,
      "./warp-stalker.webp": 67013
    };

    function cU(UU) {
      var pU = XU(UU);
      return aU(pU)
    }

    function XU(UU) {
      if (!aU.o(EU, UU)) {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }
      return EU[UU]
    }
    cU.keys = function() {
      return Object.keys(EU)
    }, cU.resolve = XU, UU.exports = cU, cU.id = 66887
  },
  40394: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1455);

    function dU(UU) {
      let {
        owned: pU,
        total: aU
      } = UU;
      return aU <= 1 ? null : (0, XU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: aU
        }, ((UU, aU) => (0, XU.jsx)("span", {
          className: cU()("TierPip", {
            Filled: aU < pU
          })
        }, aU)))
      })
    }
  },
  40092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => RU,
      f: () => qU,
      g: () => lU,
      j: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(1910),
      sU = aU(2018),
      hU = aU(1906),
      DU = aU(1673),
      vU = aU(1609),
      AU = aU(40095),
      nU = aU(1455);

    function MU(UU) {
      const [pU, aU] = (0, XU.useState)((() => (0, AU.m)(UU)));
      return (0, XU.useEffect)((() => (aU((0, AU.m)(UU)), (0, AU.O)((() => {
        aU((0, AU.m)(UU))
      })))), [UU]), pU
    }

    function KU(UU, pU) {
      "function" === typeof UU ? UU(pU) : UU && (UU.current = pU)
    }

    function VU(UU) {
      let {
        tutorial: pU,
        step: aU,
        enabled: EU = !0
      } = UU;
      const cU = MU(pU);
      return EU && cU === aU
    }

    function bU(UU, pU) {
      const aU = (0, AU.o)(UU),
        EU = aU.indexOf(pU);
      return !aU.slice(EU + 1).some((pU => (0, AU.y)(UU, pU)))
    }

    function CU(UU, pU, aU, EU) {
      let {
        tutorial: cU,
        step: XU,
        waitForClick: dU = !1,
        onPrevious: HU
      } = UU;
      const sU = pU && (0, AU.u)(cU, XU),
        hU = pU && !bU(cU, XU),
        vU = dU ? EU : aU;
      let nU = null;
      sU ? nU = () => {
        null === HU || void 0 === HU || HU(), (0, AU.s)(cU, XU)
      } : hU && (nU = () => {
        (0, AU.l)(cU)
      }), (0, DU.x)("popup", null !== vU && void 0 !== vU ? vU : aU, nU, pU && null !== vU, null, sU ? void 0 : "controller:menusSkipTutorial")
    }

    function rU(UU) {
      let {
        tutorial: pU,
        step: aU,
        text: EU,
        waitForClick: cU = !1,
        onPrevious: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), HU = bU(pU, aU);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialStepText",
          children: EU
        }), (0, nU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.u)(pU, aU) && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === XU || void 0 === XU || XU(), (0, AU.s)(pU, aU)
            },
            children: dU("tutorial:back")
          }), !cU && (0, nU.jsx)(sU.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.i)(aU)
            },
            padDefaultFocus: !0,
            children: dU(HU ? "tutorial:done" : "tutorial:next")
          }), !HU && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.l)(pU)
            },
            children: dU("tutorial:skip")
          })]
        })]
      })
    }
    const TU = 6;

    function fU(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        if (!pU || !UU) return void EU(null);
        let aU = 0,
          cU = null;
        const XU = () => {
          const pU = UU.getBoundingClientRect();
          cU && pU.left === cU.left && pU.top === cU.top && pU.width === cU.width && pU.height === cU.height || (cU = pU, EU(pU)), aU = requestAnimationFrame(XU)
        };
        return XU(), () => {
          cancelAnimationFrame(aU)
        }
      }), [UU, pU]), aU
    }

    function WU(UU) {
      let {
        rect: pU,
        margin: aU
      } = UU;
      const EU = Math.max(0, pU.top - aU),
        cU = pU.bottom + aU,
        XU = Math.max(0, pU.left - aU),
        dU = pU.right + aU;
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: 0,
            width: XU,
            height: cU - EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: dU,
            right: 0,
            height: cU - EU
          }
        })]
      })
    }

    function qU(UU) {
      let {
        target: pU,
        placement: aU,
        boxRef: EU,
        className: sU,
        spotlight: DU = !0,
        spotlightMargin: vU = TU,
        children: AU
      } = UU;
      const {
        getArrowProps: MU,
        getTooltipProps: KU,
        setTooltipRef: VU,
        setTriggerRef: bU,
        update: CU
      } = (0, HU.b)({
        placement: aU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, vU]
      });
      (0, XU.useLayoutEffect)((() => {
        bU(pU)
      }), [pU, bU]);
      const rU = fU(pU, DU);
      (0, XU.useEffect)((() => {
        null === CU || void 0 === CU || CU()
      }), [rU, CU]), (0, XU.useEffect)((() => {
        if (DU || !pU || !CU) return;
        const UU = new ResizeObserver((() => {
          CU()
        }));
        return UU.observe(pU), pU.parentElement && UU.observe(pU.parentElement), () => {
          UU.disconnect()
        }
      }), [pU, DU, CU]), (0, XU.useEffect)((() => {
        DU && (null === pU || void 0 === pU || pU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pU, DU]);
      const qU = (0, XU.useCallback)((UU => {
        VU(UU), EU && (EU.current = UU)
      }), [VU, EU]);
      return (0, dU.createPortal)((0, nU.jsxs)(nU.Fragment, {
        children: [rU && (0, nU.jsx)(WU, {
          rect: rU,
          margin: vU
        }), (0, nU.jsxs)("div", {
          ref: qU,
          ...KU({
            className: cU()("tooltip-container SmallTextLight TutorialStep", sU)
          }),
          children: [AU, (0, nU.jsx)("div", {
            ...MU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, hU.j)())
    }
    const lU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        placement: aU = "right",
        children: EU,
        ...cU
      } = UU;
      const dU = VU(cU),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null);
      CU(cU, dU, HU, sU);
      const [hU, DU] = (0, XU.useState)(null), vU = EU.ref, AU = (0, XU.useCallback)((UU => {
        sU.current = UU, DU(UU), KU(pU, UU), KU(vU, UU)
      }), [pU, vU]);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, XU.cloneElement)(EU, {
          ref: AU
        }), dU && (0, nU.jsx)(qU, {
          target: hU,
          placement: aU,
          boxRef: HU,
          children: (0, nU.jsx)(rU, {
            ...cU
          })
        })]
      })
    }));

    function RU(UU) {
      const pU = VU(UU),
        aU = (0, XU.useRef)(null);
      return CU(UU, pU, aU, null), pU ? (0, dU.createPortal)((0, nU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nU.jsx)("div", {
          ref: aU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nU.jsx)(rU, {
            ...UU
          })
        })
      }), (0, hU.j)()) : null
    }
  },
  67016: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU
    });
    class EU {
      constructor(UU, pU, aU) {
        this.Ov = UU, this.beforeOpen = pU, this.afterClose = aU, this.open = !1, this.gM = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.gM && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.gM = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.gM || (this.snapshot = this.buildSnapshot(), this.Ov(this.snapshot))
      }
    }
  },
  66879: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Va
    });
    var EU = aU(76);
    var cU = aU(28),
      XU = aU(2922),
      dU = aU(31),
      HU = aU(5128),
      sU = aU(1423),
      hU = aU.n(sU),
      DU = aU(2010),
      vU = aU(1609),
      AU = aU(7812),
      nU = aU(2032),
      MU = aU(2018),
      KU = aU(2926),
      VU = aU(1906),
      bU = aU(2716),
      CU = aU(2820),
      rU = aU(139);
    const TU = aU(66887),
      fU = Object.fromEntries(TU.keys().map((UU => [UU.replace(/^\.\/(.*)\.webp$/, "$1"), TU(UU)]))),
      WU = new Set;

    function qU(UU, pU) {
      const aU = pU ? UU : `${UU}-uncaught`,
        EU = (0, rU.c)(fU, aU);
      return void 0 !== EU || WU.has(aU) || (WU.add(aU), console.warn(`Containment Breach has no mugshot ${aU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), EU
    }
    var lU = aU(1455);
    const RU = "containmentBreach",
      FU = "Gold Coin";

    function PU(UU) {
      let {
        open: pU,
        onDismiss: aU,
        title: EU,
        className: cU,
        decor: XU,
        headerExtra: dU,
        status: HU,
        statusRefused: sU = !1,
        children: DU
      } = UU;
      const vU = `${cU}Title`;
      return (0, lU.jsx)(AU.e, {
        show: pU,
        close: aU,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, lU.jsxs)("section", {
          className: hU()("ContainmentBoardPanel", cU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": vU,
          children: [XU && (0, lU.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: XU
          }), (0, lU.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, lU.jsx)("h2", {
              id: vU,
              className: "VisuallyHidden",
              children: EU
            }), dU, (0, lU.jsx)(MU.f, {
              onClick: aU
            })]
          }), (0, lU.jsx)("div", {
            className: "BoardBody",
            children: DU
          }), void 0 !== HU && (0, lU.jsx)("footer", {
            className: hU()("BoardStatus", {
              Refused: sU
            }),
            children: HU
          })]
        })
      })
    }

    function IU(UU) {
      let {
        itemName: pU
      } = UU;
      return (0, lU.jsx)(KU.d, {
        itemName: pU,
        amount: 0
      })
    }

    function ZU(UU) {
      let {
        anomalyId: pU,
        caught: aU
      } = UU;
      const cU = (0, EU.useRef)(null);
      return (0, nU.c)(cU, !aU), (0, lU.jsx)("span", {
        ref: cU,
        className: hU()("BoardMugshot", {
          Uncaught: !aU
        }),
        children: (0, lU.jsx)("img", {
          src: qU(pU, aU),
          alt: "",
          draggable: !1
        })
      })
    }

    function xU(UU) {
      let {
        itemName: pU,
        amount: aU,
        held: EU,
        inTile: cU = !1
      } = UU;
      return (0, lU.jsx)(VU.g, {
        delayShow: 200,
        hoverOnly: cU,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, lU.jsx)(uU, {
          itemName: pU,
          amount: aU,
          held: EU
        }),
        children: (0, lU.jsxs)("span", {
          className: hU()("BoardChip", {
            Short: void 0 !== EU && EU < aU
          }),
          children: [(0, lU.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, lU.jsx)(IU, {
              itemName: pU
            })
          }), aU.toLocaleString()]
        })
      })
    }
    const zU = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function BU(UU) {
      if ("string" !== typeof UU) return {
        lore: UU,
        droppedBy: null
      };
      const pU = zU.exec(UU);
      return null === pU ? {
        lore: UU,
        droppedBy: null
      } : {
        lore: "" === pU[1] ? void 0 : pU[1],
        droppedBy: pU[2]
      }
    }

    function uU(UU) {
      var pU;
      let {
        itemName: aU,
        amount: EU,
        held: cU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = (0, CU.j)("itemInfo", (UU => UU[aU])), {
        lore: HU,
        droppedBy: sU
      } = BU(null === dU || void 0 === dU ? void 0 : dU.description);
      return (0, lU.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, lU.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, lU.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, lU.jsx)(IU, {
              itemName: aU
            })
          }), (0, lU.jsx)(bU.c, {
            text: null !== (pU = null === dU || void 0 === dU ? void 0 : dU.displayName) && void 0 !== pU ? pU : aU,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== HU || null !== sU) && (0, lU.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== HU && (0, lU.jsx)(bU.c, {
            text: HU,
            className: "BoardChipTooltipDescription"
          }), null !== sU && (0, lU.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, lU.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: XU(`${RU}:chipDroppedBy`)
            }), sU]
          })]
        }), void 0 !== cU && (0, lU.jsxs)("div", {
          className: hU()("BoardChipTooltipHeld", {
            Short: cU < EU
          }),
          children: [(0, lU.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: XU(`${RU}:chipYouHave`)
          }), (0, lU.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, lU.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: cU.toLocaleString()
            }), ` / ${EU.toLocaleString()}`]
          }), (0, lU.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, lU.jsx)("span", {
              style: {
                width: (EU > 0 ? 100 * Math.min(1, cU / EU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function YU(UU) {
      let {
        icon: pU,
        name: aU,
        selected: EU,
        locked: cU,
        className: XU,
        buttonRef: dU,
        onSelect: HU,
        children: sU
      } = UU;
      return (0, lU.jsxs)("button", {
        ref: dU,
        type: "button",
        className: hU()("BoardTile", XU, {
          Selected: EU,
          Locked: cU
        }),
        onClick: HU,
        children: [(0, lU.jsx)("span", {
          className: "BoardTileIcon",
          children: pU
        }), (0, lU.jsx)("span", {
          className: "BoardTileName",
          children: aU
        }), sU]
      })
    }

    function NU(UU) {
      let {
        icon: pU,
        name: aU,
        children: EU
      } = UU;
      return (0, lU.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, lU.jsx)("span", {
          className: "BoardDetailIcon",
          children: pU
        }), (0, lU.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, lU.jsx)("h3", {
            children: aU
          }), (0, lU.jsx)("span", {
            className: "BoardDetailStatus",
            children: EU
          })]
        })]
      })
    }

    function LU(UU) {
      let {
        coins: pU,
        children: aU
      } = UU;
      return (0, lU.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, lU.jsx)(xU, {
          itemName: FU,
          amount: pU
        }), aU]
      })
    }
    var GU = aU(67016);
    const SU = "containmentCodexView";
    class iU extends GU.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
          this.selectedId = UU, this.emit()
        }
      }
      bA(UU) {
        this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const jU = {
        codexAnyDifficulty: `${RU}:codexNeedsAny`,
        codexNormalOnly: `${RU}:codexNeedsNormal`,
        codexHardOnly: `${RU}:codexNeedsHard`
      },
      eU = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      QU = {
        codexContained: `${RU}:codexContainedBadge`,
        codexEncountered: `${RU}:codexEncounteredBadge`,
        codexUnidentified: `${RU}:codexUnidentifiedBadge`
      },
      tU = ["94%", "81%", "88%", "46%", "72%"];

    function JU(UU) {
      let {
        entry: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)();
      return (0, lU.jsx)("span", {
        className: hU()("BoardBadge", eU[pU.codexEntryState]),
        children: aU(QU[pU.codexEntryState])
      })
    }

    function yU(UU) {
      const {
        t: pU
      } = (0, vU.J)();
      return "codexUnidentified" === UU.codexEntryState ? pU(`${RU}:codexUnidentifiedName`) : UU.codexEntryName
    }

    function kU(UU) {
      let {
        entry: pU
      } = UU;
      return "codexUnidentified" === pU.codexEntryState ? (0, lU.jsx)(IU, {
        itemName: "Book"
      }) : (0, lU.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, lU.jsx)(ZU, {
          anomalyId: pU.codexEntryId,
          caught: "codexContained" === pU.codexEntryState
        }), (0, lU.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function oU(UU) {
      let {
        entry: pU,
        selected: aU,
        onSelect: EU
      } = UU;
      const cU = "codexUnidentified" === pU.codexEntryState;
      return (0, lU.jsxs)(YU, {
        icon: (0, lU.jsx)(kU, {
          entry: pU
        }),
        name: yU(pU),
        selected: aU,
        locked: cU,
        className: hU()("CodexFolder", eU[pU.codexEntryState]),
        onSelect: () => {
          EU(pU.codexEntryId)
        },
        children: [!cU && (0, lU.jsx)(JU, {
          entry: pU
        }), cU && (0, lU.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gU(UU) {
      let {
        count: pU
      } = UU;
      const aU = [];
      for (let EU = Math.min(pU, 25); EU > 0; EU -= 5) aU.push(Math.min(EU, 5));
      return (0, lU.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: aU.map(((UU, pU) => (0, lU.jsx)("span", {
          className: hU()("CodexTallyGroup", {
            Gate: 5 === UU
          }),
          children: Array.from({
            length: Math.min(UU, 4)
          }, ((UU, pU) => (0, lU.jsx)("span", {
            className: "CodexTallyMark"
          }, pU)))
        }, pU)))
      })
    }

    function mU(UU) {
      let {
        contained: pU,
        total: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return (0, lU.jsxs)("div", {
        className: "CodexProgress",
        children: [EU(`${RU}:codexProgress`, {
          contained: String(pU),
          total: String(aU)
        }), (0, lU.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, lU.jsx)("span", {
            style: {
              width: pU / aU * 100 + "%"
            }
          })
        })]
      })
    }

    function wU(UU) {
      let {
        entry: pU,
        fileNumber: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = "codexContained" === pU.codexEntryState;
      return (0, lU.jsx)("section", {
        className: "BoardDetail",
        children: (0, lU.jsxs)("article", {
          className: hU()("CodexDossier", eU[pU.codexEntryState]),
          children: [(0, lU.jsx)("span", {
            className: "CodexFileNumber",
            children: EU(`${RU}:codexFileNumber`, {
              number: String(aU).padStart(3, "0")
            })
          }), (0, lU.jsx)(NU, {
            icon: (0, lU.jsx)(kU, {
              entry: pU
            }),
            name: yU(pU),
            children: (0, lU.jsx)(JU, {
              entry: pU
            })
          }), cU && (0, lU.jsxs)(lU.Fragment, {
            children: [(0, lU.jsx)("p", {
              className: "BoardDescription",
              children: pU.codexEntryLore
            }), (0, lU.jsxs)("p", {
              className: "CodexTally",
              children: [EU(`${RU}:codexContainments`, {
                count: String(pU.codexEntryContainedCount)
              }), (0, lU.jsx)(gU, {
                count: pU.codexEntryContainedCount
              })]
            }), (0, lU.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: EU(`${RU}:codexContainedBadge`)
            })]
          }), !cU && (0, lU.jsxs)(lU.Fragment, {
            children: [(0, lU.jsxs)("div", {
              className: "CodexRedaction",
              children: [tU.map((UU => (0, lU.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: UU
                }
              }, UU))), (0, lU.jsx)("p", {
                className: "CodexRedacted",
                children: EU(`${RU}:codexRedacted`)
              })]
            }), "" !== pU.codexEntryHint && (0, lU.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, lU.jsx)("h4", {
                children: EU(`${RU}:codexHintLabel`)
              }), (0, lU.jsx)("p", {
                children: pU.codexEntryHint
              })]
            }), (0, lU.jsx)("p", {
              className: "CodexClearance",
              children: EU(jU[pU.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function OU(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, DU.e)(SU, pU.getSnapshot()),
        {
          t: EU
        } = (0, vU.J)();
      if (0 === aU.entries.length) return null;
      const cU = aU.entries.find((UU => UU.codexEntryId === aU.selectedId)),
        XU = aU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
        dU = aU.entries.map((UU => UU.codexEntryId)).sort().indexOf(cU.codexEntryId) + 1;
      return (0, lU.jsxs)(PU, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU(`${RU}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, lU.jsx)(mU, {
          contained: XU,
          total: aU.entries.length
        }),
        children: [(0, lU.jsx)("div", {
          className: "BoardTiles",
          children: aU.entries.map((UU => (0, lU.jsx)(oU, {
            entry: UU,
            selected: UU === cU,
            onSelect: pU.select
          }, UU.codexEntryId)))
        }), (0, lU.jsx)(wU, {
          entry: cU,
          fileNumber: dU
        })]
      })
    }
    var Up = aU(153),
      pp = aU(40394);
    class ap extends GU.e {
      constructor(UU, pU, aU, EU, cU, XU) {
        super(UU, pU, aU), this.requests = EU, this.toRequest = cU, this.predict = XU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
          this.selectedId = UU, this.emit()
        }, this.act = (UU, pU) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, pU), this.rollBack)) return;
          const aU = this.predict(this.board, UU, pU);
          null !== aU && (this.board = aU.board, this.notice = aU.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = EU.subscribe((() => {
          this.emit()
        }))
      }
      bA(UU) {
        const pU = this.messageOpens(UU);
        if (pU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
        this.board = UU, this.confirmed = UU;
        const aU = this.requests.settle();
        if (pU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
        const EU = this.messageNotice(UU);
        (null !== EU || aU) && (this.notice = EU), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Ep(UU, pU) {
      return UU.loadoutCoins >= pU.loadoutCostCoins && pU.loadoutCostParts.every((pU => Xp(UU, pU.loadoutPartCurrency) >= pU.loadoutPartAmount))
    }

    function cp(UU, pU) {
      return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === pU))
    }

    function Xp(UU, pU) {
      return cp(UU, pU).loadoutHeldPartAmount
    }

    function dp(UU, pU) {
      return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === pU))
    }

    function Hp(UU) {
      return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
    }

    function sp(UU, pU, aU) {
      for (const cU of UU.loadoutSlots) {
        const EU = cU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === aU));
        if (EU) return "loadoutArmour" === cU.loadoutSlotKind ? Dp(UU, cU, EU, pU) : hp(UU, cU, EU, pU)
      }
      const EU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === aU));
      return EU ? vp(UU, EU, pU) : null
    }

    function hp(UU, pU, aU, EU) {
      const cU = aU.loadoutOptionOwnedTier,
        XU = aU.loadoutOptionName;
      if ("loadoutEquip" === EU) return 0 === cU ? null : {
        board: Ap(UU, pU, aU.loadoutOptionId, null),
        notice: Kp("loadoutNoticeEquipped", XU)
      };
      const dU = "loadoutUnlock" === EU;
      if (dU && 0 !== cU || "loadoutUpgrade" === EU && (0 === cU || cU >= aU.loadoutOptionTiers.length) || "loadoutUnequip" === EU) return null;
      const HU = aU.loadoutOptionTiers[cU].loadoutTierCost;
      if (!Ep(UU, HU)) return null;
      const sU = {
          ...aU,
          loadoutOptionOwnedTier: cU + 1
        },
        hU = dU ? aU.loadoutOptionId : pU.loadoutSlotEquippedId;
      return {
        board: Ap(Mp(UU, HU), pU, hU, sU),
        notice: dU ? Kp("loadoutNoticeUnlocked", XU) : Kp("loadoutNoticeUpgraded", XU, cU + 1)
      }
    }

    function Dp(UU, pU, aU, EU) {
      const cU = aU.loadoutOptionOwnedTier > 0,
        XU = aU.loadoutOptionName;
      if ("loadoutEquip" === EU && cU) return {
        board: Ap(UU, pU, aU.loadoutOptionId, null),
        notice: Kp("loadoutNoticeEquipped", XU)
      };
      const dU = aU.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== EU || cU || !Ep(UU, dU) ? null : {
        board: Ap(Mp(UU, dU), pU, aU.loadoutOptionId, {
          ...aU,
          loadoutOptionOwnedTier: 1
        }),
        notice: Kp("loadoutNoticeUnlocked", XU)
      }
    }

    function vp(UU, pU, aU) {
      const EU = pU.loadoutPerkOwned,
        cU = pU.loadoutPerkEquipped,
        XU = pU.loadoutPerkName,
        dU = Hp(UU);
      if ("loadoutUnlock" === aU) {
        if (EU || !Ep(UU, pU.loadoutPerkCost)) return null;
        const aU = {
          ...pU,
          loadoutPerkOwned: !0,
          loadoutPerkEquipped: !dU
        };
        return {
          board: np(Mp(UU, pU.loadoutPerkCost), aU),
          notice: Kp(dU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", XU)
        }
      }
      return "loadoutUpgrade" === aU || !EU || "loadoutEquip" === aU === cU || !cU && dU ? null : {
        board: np(UU, {
          ...pU,
          loadoutPerkEquipped: !cU
        }),
        notice: Kp(cU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", XU)
      }
    }

    function Ap(UU, pU, aU, EU) {
      const cU = {
        ...pU,
        loadoutSlotEquippedId: aU,
        loadoutSlotOptions: pU.loadoutSlotOptions.map((UU => null !== EU && UU.loadoutOptionId === EU.loadoutOptionId ? EU : UU))
      };
      return {
        ...UU,
        loadoutSlots: UU.loadoutSlots.map((UU => UU === pU ? cU : UU))
      }
    }

    function np(UU, pU) {
      return {
        ...UU,
        loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === pU.loadoutPerkId ? pU : UU))
      }
    }

    function Mp(UU, pU) {
      return {
        ...UU,
        loadoutCoins: UU.loadoutCoins - pU.loadoutCostCoins,
        loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
          const aU = pU.loadoutCostParts.find((pU => pU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
          return aU ? {
            ...UU,
            loadoutHeldPartAmount: UU.loadoutHeldPartAmount - aU.loadoutPartAmount
          } : UU
        }))
      }
    }

    function Kp(UU, pU) {
      return {
        loadoutNoticeKey: UU,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: pU,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Vp = "containmentLoadoutView";
    class bp extends ap {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, aU, EU, ((UU, pU) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: UU,
            loadoutOptionId: pU
          }
        })), sp), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
          this.slot = UU, this.selectedId = Cp(this.board, UU), this.emit()
        }
      }
      messageOpens(UU) {
        return UU.loadoutMessageOpens
      }
      messageNotice(UU) {
        return UU.loadoutNotice
      }
      openingSelection(UU) {
        return Cp(UU, this.slot)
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

    function Cp(UU, pU) {
      if ("loadoutPerks" === pU) {
        var aU;
        const pU = UU.loadoutPerks;
        return (null !== (aU = pU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== aU ? aU : pU[0]).loadoutPerkId
      }
      return dp(UU, pU).loadoutSlotEquippedId
    }
    const rp = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Tp = aU(40092),
      fp = aU(1673);
    const Wp = {
        loadoutPrimary: `${RU}:loadoutSlotPrimary`,
        loadoutSecondary: `${RU}:loadoutSlotSecondary`,
        loadoutOffensive: `${RU}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${RU}:loadoutSlotSelfHelp`,
        loadoutArmour: `${RU}:loadoutSlotArmour`,
        loadoutPerks: `${RU}:loadoutSlotPerks`
      },
      qp = {
        section: "right",
        mM: "bottom",
        act: "top"
      },
      lp = (0, EU.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Rp() {
      const {
        step: UU,
        targetRef: pU
      } = (0, EU.useContext)(lp);
      return (aU, EU) => (null === UU || void 0 === UU ? void 0 : UU.kind) === aU && UU.id === EU ? pU : void 0
    }

    function Fp(UU, pU) {
      const aU = pU.loadoutTargetId;
      if ("loadoutPerks" === pU.loadoutTargetSection) {
        const pU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === aU));
        return {
          name: pU.loadoutPerkName,
          owned: pU.loadoutPerkOwned,
          equipped: pU.loadoutPerkEquipped
        }
      }
      const EU = dp(UU, pU.loadoutTargetSection),
        cU = EU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === aU));
      return {
        name: cU.loadoutOptionName,
        owned: cU.loadoutOptionOwnedTier > 0,
        equipped: EU.loadoutSlotEquippedId === aU
      }
    }

    function Pp(UU, pU, aU, EU) {
      const [cU, XU] = UU(`${RU}:${pU}`, {
        [aU]: "\x01"
      }).split("\x01");
      return (0, lU.jsxs)(lU.Fragment, {
        children: [cU, (0, lU.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: EU
        }), XU]
      })
    }

    function Ip(UU) {
      return `${UU.kind}:${UU.id}`
    }

    function Zp(UU) {
      let {
        view: pU,
        onDismiss: aU,
        children: cU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = pU.loadout, HU = pU.open ? dU.loadoutWalkthrough.map((UU => ({
        target: UU,
        info: Fp(dU, UU)
      }))).find((UU => {
        let {
          info: pU
        } = UU;
        return !pU.equipped
      })) : void 0;
      let sU = null,
        hU = null;
      if (void 0 !== HU) {
        const {
          target: UU,
          info: aU
        } = HU;
        pU.slot !== UU.loadoutTargetSection ? (sU = {
          kind: "section",
          id: UU.loadoutTargetSection
        }, hU = Pp(XU, "loadoutWalkthroughSection", "section", XU(Wp[UU.loadoutTargetSection]))) : pU.selectedId !== UU.loadoutTargetId ? (sU = {
          kind: "mM",
          id: UU.loadoutTargetId
        }, hU = Pp(XU, "loadoutWalkthroughPick", "name", aU.name)) : (sU = {
          kind: "act",
          id: UU.loadoutTargetId
        }, hU = Pp(XU, aU.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", aU.name))
      }
      const DU = null === sU ? null : Ip(sU),
        [AU, nU] = (0, EU.useState)(null),
        MU = (0, EU.useCallback)((UU => {
          nU((pU => null !== UU ? {
            key: DU,
            node: UU
          } : (null === pU || void 0 === pU ? void 0 : pU.key) === DU ? null : pU))
        }), [DU]),
        KU = null !== DU && (null === AU || void 0 === AU ? void 0 : AU.key) === DU ? AU.node : null;
      return (0, lU.jsxs)(lp.Provider, {
        value: {
          step: sU,
          targetRef: MU
        },
        children: [cU, null !== sU && null !== KU && (0, lU.jsx)(xp, {
          target: KU,
          placement: qp[sU.kind],
          onDismiss: aU,
          children: hU
        }, DU)]
      })
    }

    function xp(UU) {
      let {
        target: pU,
        placement: aU,
        onDismiss: cU,
        children: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), HU = (0, EU.useRef)(pU);
      return HU.current = pU, (0, fp.x)("popup", HU, cU), (0, lU.jsxs)(Tp.f, {
        target: pU,
        placement: aU,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, lU.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, lU.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: rp,
            alt: "",
            draggable: !1
          }), (0, lU.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: dU(`${RU}:operatorName`)
          }), (0, lU.jsx)(MU.f, {
            onClick: cU,
            ariaLabel: dU(`${RU}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, lU.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: XU
        })]
      })
    }
    const zp = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Bp(UU) {
      let {
        cost: pU,
        loadout: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)();
      return pU.loadoutCostCoins <= 0 && 0 === pU.loadoutCostParts.length ? (0, lU.jsx)("span", {
        className: "LoadoutCost",
        children: EU(`${RU}:loadoutFree`)
      }) : (0, lU.jsxs)("span", {
        className: "LoadoutCost",
        children: [pU.loadoutCostCoins > 0 && (0, lU.jsx)(xU, {
          itemName: FU,
          amount: pU.loadoutCostCoins,
          held: aU.loadoutCoins
        }), pU.loadoutCostParts.map((UU => {
          const pU = cp(aU, UU.loadoutPartCurrency);
          return (0, lU.jsx)(xU, {
            itemName: pU.loadoutHeldPartItem,
            amount: UU.loadoutPartAmount,
            held: pU.loadoutHeldPartAmount
          }, UU.loadoutPartCurrency)
        }))]
      })
    }
    const Yp = {
      loadoutStatFireRate: `${RU}:loadoutUnitPerMinute`,
      loadoutStatReload: `${RU}:loadoutUnitSeconds`,
      loadoutStatResupply: `${RU}:loadoutUnitSeconds`
    };

    function Np(UU) {
      return "loadoutStatPotency" === UU.loadoutStatKind ? (0, Up.B)(UU.loadoutStatValue) : String(UU.loadoutStatValue)
    }

    function Lp(UU) {
      var pU;
      let {
        option: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = aU.loadoutOptionTiers, XU = null === (pU = cU[0]) || void 0 === pU ? void 0 : pU.loadoutTierStats.map((UU => UU.loadoutStatKind));
      if (!XU || 0 === XU.length) return null;
      const dU = aU.loadoutOptionOwnedTier,
        HU = (UU, pU) => {
          var aU;
          return null === (aU = cU[UU]) || void 0 === aU ? void 0 : aU.loadoutTierStats.find((UU => UU.loadoutStatKind === pU))
        };
      return (0, lU.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, lU.jsx)("thead", {
          children: (0, lU.jsxs)("tr", {
            children: [(0, lU.jsx)("th", {}), cU.map(((UU, pU) => (0, lU.jsx)("th", {
              className: hU()({
                Current: pU + 1 === dU,
                Next: pU === dU
              }),
              children: EU(`${RU}:loadoutTier`, {
                tier: (0, Up.B)(pU + 1)
              })
            }, pU)))]
          })
        }), (0, lU.jsx)("tbody", {
          children: XU.map((UU => {
            const pU = Yp[UU];
            return (0, lU.jsxs)("tr", {
              children: [(0, lU.jsxs)("th", {
                scope: "row",
                children: [EU(`${RU}:${UU}`), pU && (0, lU.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: EU(pU)
                })]
              }), cU.map(((pU, aU) => {
                const EU = HU(aU, UU),
                  cU = aU > 0 ? HU(aU - 1, UU) : void 0,
                  XU = EU && cU ? EU.loadoutStatValue - cU.loadoutStatValue : 0,
                  sU = zp.has(UU) ? XU < 0 : XU > 0,
                  DU = aU === dU;
                return (0, lU.jsxs)("td", {
                  className: hU()({
                    Current: aU + 1 === dU,
                    Next: DU,
                    Gain: sU,
                    Owned: aU < dU
                  }),
                  children: [DU && sU && (0, lU.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: XU < 0 ? "\u25bc" : "\u25b2"
                  }), EU ? Np(EU) : "-"]
                }, aU)
              }))]
            }, UU)
          }))
        })]
      })
    }

    function Gp(UU) {
      let {
        view: pU,
        controller: aU,
        slot: EU,
        option: cU
      } = UU;
      const {
        t: XU
      } = (0, vU.J)(), dU = pU.loadout, HU = cU.loadoutOptionOwnedTier, sU = cU.loadoutOptionTiers.length, hU = EU.loadoutSlotEquippedId === cU.loadoutOptionId, DU = HU < sU ? cU.loadoutOptionTiers[HU].loadoutTierCost : null, AU = null !== DU && Ep(dU, DU), nU = cU.loadoutOptionId, KU = Rp();
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)(ip, {
          icon: cU.loadoutOptionIcon,
          name: cU.loadoutOptionName,
          status: 0 === HU ? XU(`${RU}:loadoutLocked`) : sU > 1 ? XU(`${RU}:loadoutTier`, {
            tier: (0, Up.B)(HU)
          }) : null,
          locked: 0 === HU,
          equipped: hU
        }), (0, lU.jsx)("p", {
          className: "BoardDescription",
          children: cU.loadoutOptionDescription
        }), (0, lU.jsx)(Lp, {
          option: cU
        }), (0, lU.jsxs)("div", {
          ref: KU("act", nU),
          className: "BoardActions",
          children: [null !== DU && (0, lU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, lU.jsx)(Bp, {
              cost: DU,
              loadout: dU
            }), (0, lU.jsx)(MU.j, {
              disabled: !AU || pU.pending,
              onClick: () => {
                aU.act(0 === HU ? "loadoutUnlock" : "loadoutUpgrade", nU)
              },
              children: 0 === HU ? XU(`${RU}:loadoutUnlock`) : XU(`${RU}:loadoutUpgrade`, {
                tier: (0, Up.B)(HU + 1)
              })
            })]
          }), null === DU && sU > 1 && (0, lU.jsx)("span", {
            className: "BoardHint",
            children: XU(`${RU}:loadoutMaxed`)
          }), HU > 0 && !hU && (0, lU.jsx)(MU.c, {
            disabled: pU.pending,
            onClick: () => {
              aU.act("loadoutEquip", nU)
            },
            children: XU(`${RU}:loadoutEquip`)
          })]
        })]
      })
    }

    function Sp(UU) {
      let {
        view: pU,
        controller: aU,
        perk: EU
      } = UU;
      const {
        t: cU
      } = (0, vU.J)(), XU = pU.loadout, dU = Hp(XU), HU = EU.loadoutPerkId, sU = Rp();
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)(ip, {
          icon: EU.loadoutPerkIcon,
          name: EU.loadoutPerkName,
          status: EU.loadoutPerkOwned ? null : cU(`${RU}:loadoutLocked`),
          locked: !EU.loadoutPerkOwned,
          equipped: EU.loadoutPerkEquipped
        }), (0, lU.jsx)("p", {
          className: "BoardDescription",
          children: EU.loadoutPerkDescription
        }), (0, lU.jsxs)("div", {
          ref: sU("act", HU),
          className: "BoardActions",
          children: [!EU.loadoutPerkOwned && (0, lU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, lU.jsx)(Bp, {
              cost: EU.loadoutPerkCost,
              loadout: XU
            }), (0, lU.jsx)(MU.j, {
              disabled: !Ep(XU, EU.loadoutPerkCost) || pU.pending,
              onClick: () => {
                aU.act("loadoutUnlock", HU)
              },
              children: cU(`${RU}:loadoutUnlock`)
            })]
          }), EU.loadoutPerkOwned && !EU.loadoutPerkEquipped && (0, lU.jsx)(MU.c, {
            disabled: dU || pU.pending,
            onClick: () => {
              aU.act("loadoutEquip", HU)
            },
            children: cU(`${RU}:loadoutEquip`)
          }), EU.loadoutPerkOwned && !EU.loadoutPerkEquipped && dU && (0, lU.jsx)("span", {
            className: "BoardHint",
            children: cU(`${RU}:loadoutSocketsFullHint`)
          }), EU.loadoutPerkEquipped && (0, lU.jsx)(MU.V, {
            disabled: pU.pending,
            onClick: () => {
              aU.act("loadoutUnequip", HU)
            },
            children: cU(`${RU}:loadoutUnequip`)
          })]
        })]
      })
    }

    function ip(UU) {
      let {
        icon: pU,
        name: aU,
        status: EU,
        locked: cU,
        equipped: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)();
      return (0, lU.jsxs)(NU, {
        icon: (0, lU.jsx)(IU, {
          itemName: pU
        }),
        name: aU,
        children: [null !== EU && (0, lU.jsx)("span", {
          className: hU()("LoadoutStatusText", {
            Locked: cU
          }),
          children: EU
        }), XU && (0, lU.jsx)("span", {
          className: "BoardBadge",
          children: dU(`${RU}:loadoutEquippedBadge`)
        })]
      })
    }

    function jp(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const EU = pU.loadout;
      if ("loadoutPerks" === pU.slot) {
        const UU = EU.loadoutPerks.find((UU => UU.loadoutPerkId === pU.selectedId));
        return (0, lU.jsx)("section", {
          className: "BoardDetail",
          children: UU && (0, lU.jsx)(Sp, {
            view: pU,
            controller: aU,
            perk: UU
          })
        })
      }
      const cU = dp(EU, pU.slot),
        XU = cU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === pU.selectedId));
      return (0, lU.jsx)("section", {
        className: "BoardDetail",
        children: XU && (0, lU.jsx)(Gp, {
          view: pU,
          controller: aU,
          slot: cU,
          option: XU
        })
      })
    }

    function ep(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = pU.loadout, XU = Rp();
      return (0, lU.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": EU(`${RU}:loadoutKit`),
        children: [cU.loadoutSlots.map((UU => {
          const cU = UU.loadoutSlotOptions.find((pU => pU.loadoutOptionId === UU.loadoutSlotEquippedId));
          return (0, lU.jsxs)("button", {
            ref: XU("section", UU.loadoutSlotKind),
            type: "button",
            className: hU()("LoadoutKitSlot", {
              Selected: pU.slot === UU.loadoutSlotKind
            }),
            onClick: () => {
              aU.selectSlot(UU.loadoutSlotKind)
            },
            children: [(0, lU.jsx)("span", {
              className: "LoadoutKitIcon",
              children: cU && (0, lU.jsx)(IU, {
                itemName: cU.loadoutOptionIcon
              })
            }), (0, lU.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, lU.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, lU.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: EU(Wp[UU.loadoutSlotKind])
                }), cU && (0, lU.jsx)(pp.e, {
                  owned: cU.loadoutOptionOwnedTier,
                  total: cU.loadoutOptionTiers.length
                })]
              }), (0, lU.jsx)("span", {
                className: "LoadoutKitName",
                children: null === cU || void 0 === cU ? void 0 : cU.loadoutOptionName
              })]
            })]
          }, UU.loadoutSlotKind)
        })), (0, lU.jsx)(Qp, {
          view: pU,
          controller: aU
        })]
      })
    }

    function Qp(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, vU.J)(), cU = pU.loadout, XU = cU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)), dU = Rp();
      return (0, lU.jsxs)("button", {
        ref: dU("section", "loadoutPerks"),
        type: "button",
        className: hU()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === pU.slot
        }),
        onClick: () => {
          aU.selectSlot("loadoutPerks")
        },
        children: [(0, lU.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, lU.jsx)("span", {
            className: "LoadoutKitLabel",
            children: EU(Wp.loadoutPerks)
          }), (0, lU.jsx)("span", {
            className: "LoadoutPerkCount",
            children: EU(`${RU}:loadoutPerkCount`, {
              equipped: String(XU.length),
              max: String(cU.loadoutMaxPerks)
            })
          })]
        }), (0, lU.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: cU.loadoutMaxPerks
          }, ((UU, pU) => {
            const aU = XU[pU];
            return (0, lU.jsxs)("span", {
              className: hU()("LoadoutSocket", {
                Filled: aU,
                Empty: !aU
              }),
              children: [(0, lU.jsx)("span", {
                className: "LoadoutSocketWell",
                children: aU && (0, lU.jsx)(IU, {
                  itemName: aU.loadoutPerkIcon
                })
              }), (0, lU.jsx)("span", {
                className: "LoadoutSocketName",
                children: aU ? aU.loadoutPerkName : EU(`${RU}:loadoutPerkSocketEmpty`)
              })]
            }, pU)
          }))
        })]
      })
    }

    function tp(UU) {
      let {
        icon: pU,
        name: aU,
        selected: EU,
        equipped: cU,
        locked: XU,
        ownedTier: dU,
        tiers: HU,
        buttonRef: sU,
        onSelect: hU
      } = UU;
      const {
        t: DU
      } = (0, vU.J)();
      return (0, lU.jsxs)(YU, {
        icon: (0, lU.jsx)(IU, {
          itemName: pU
        }),
        name: aU,
        selected: EU,
        locked: XU,
        buttonRef: sU,
        onSelect: hU,
        children: [cU && (0, lU.jsx)("span", {
          className: "BoardBadge",
          children: DU(`${RU}:loadoutEquippedBadge`)
        }), XU && (0, lU.jsx)("span", {
          className: "BoardBadge Muted",
          children: DU(`${RU}:loadoutLocked`)
        }), !XU && (0, lU.jsx)(pp.e, {
          owned: dU,
          total: HU
        })]
      })
    }

    function Jp(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const EU = pU.loadout,
        cU = Rp();
      if ("loadoutPerks" === pU.slot) return (0, lU.jsx)("div", {
        className: "BoardTiles",
        children: EU.loadoutPerks.map((UU => (0, lU.jsx)(tp, {
          icon: UU.loadoutPerkIcon,
          name: UU.loadoutPerkName,
          selected: pU.selectedId === UU.loadoutPerkId,
          equipped: UU.loadoutPerkEquipped,
          locked: !UU.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: cU("mM", UU.loadoutPerkId),
          onSelect: () => {
            aU.select(UU.loadoutPerkId)
          }
        }, UU.loadoutPerkId)))
      });
      const XU = dp(EU, pU.slot);
      return (0, lU.jsx)("div", {
        className: "BoardTiles",
        children: XU.loadoutSlotOptions.map((UU => (0, lU.jsx)(tp, {
          icon: UU.loadoutOptionIcon,
          name: UU.loadoutOptionName,
          selected: pU.selectedId === UU.loadoutOptionId,
          equipped: XU.loadoutSlotEquippedId === UU.loadoutOptionId,
          locked: 0 === UU.loadoutOptionOwnedTier,
          ownedTier: UU.loadoutOptionOwnedTier,
          tiers: UU.loadoutOptionTiers.length,
          buttonRef: cU("mM", UU.loadoutOptionId),
          onSelect: () => {
            aU.select(UU.loadoutOptionId)
          }
        }, UU.loadoutOptionId)))
      })
    }

    function yp(UU) {
      let {
        loadout: pU
      } = UU;
      return (0, lU.jsx)(LU, {
        coins: pU.loadoutCoins,
        children: pU.loadoutHeldParts.filter((UU => UU.loadoutHeldPartAmount > 0)).map((UU => (0, lU.jsx)(xU, {
          itemName: UU.loadoutHeldPartItem,
          amount: UU.loadoutHeldPartAmount
        }, UU.loadoutHeldPartCurrency)))
      })
    }

    function kp(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, DU.e)(Vp, pU.getSnapshot()),
        {
          t: EU
        } = (0, vU.J)();
      if (null === aU.loadout) return null;
      const cU = aU.notice;
      return (0, lU.jsx)(Zp, {
        view: aU,
        onDismiss: pU.dismiss,
        children: (0, lU.jsxs)(PU, {
          open: aU.open,
          onDismiss: pU.dismiss,
          title: EU(`${RU}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, lU.jsx)(yp, {
            loadout: aU.loadout
          }),
          statusRefused: null === cU || void 0 === cU ? void 0 : cU.loadoutNoticeRefused,
          status: (0, lU.jsxs)(lU.Fragment, {
            children: [(0, lU.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: EU(`${RU}:loadoutRadioBadge`)
            }), null !== cU && EU(`${RU}:${cU.loadoutNoticeKey}`, {
              name: cU.loadoutNoticeName,
              tier: (0, Up.B)(cU.loadoutNoticeTier),
              max: String(aU.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, lU.jsx)(ep, {
            view: aU,
            controller: pU
          }), (0, lU.jsx)(Jp, {
            view: aU,
            controller: pU
          }), (0, lU.jsx)(jp, {
            view: aU,
            controller: pU
          })]
        })
      })
    }

    function op(UU, pU, aU) {
      const EU = UU.locatorEntries.find((UU => UU.locatorEntryId === aU));
      if (!EU) return null;
      const cU = EU.locatorEntryName;
      if ("locatorDisarm" === pU) return EU.locatorEntryArmed ? {
        board: gp(UU, null),
        notice: mp("locatorNoticeDisarmed", cU)
      } : null;
      if ("locatorArm" === pU) return EU.locatorEntryOwned && !EU.locatorEntryArmed ? {
        board: gp(UU, aU),
        notice: mp("locatorNoticeArmed", cU)
      } : null;
      if (EU.locatorEntryOwned || UU.locatorCoins < EU.locatorEntryPrice) return null;
      const XU = gp({
        ...UU,
        locatorCoins: UU.locatorCoins - EU.locatorEntryPrice
      }, aU);
      return {
        board: {
          ...XU,
          locatorEntries: XU.locatorEntries.map((UU => UU.locatorEntryId === aU ? {
            ...UU,
            locatorEntryOwned: !0
          } : UU))
        },
        notice: mp("locatorNoticeBought", cU)
      }
    }

    function gp(UU, pU) {
      return {
        ...UU,
        locatorEntries: UU.locatorEntries.map((UU => {
          const aU = UU.locatorEntryId === pU;
          return UU.locatorEntryArmed === aU ? UU : {
            ...UU,
            locatorEntryArmed: aU
          }
        }))
      }
    }

    function mp(UU, pU) {
      return {
        locatorNoticeKey: UU,
        locatorNoticeRefused: !1,
        locatorNoticeName: pU
      }
    }
    const wp = "containmentLocatorView";
    class Op extends ap {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, aU, EU, ((UU, pU) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: UU,
            locatorAnomalyId: pU
          }
        })), op), this.snapshot = this.buildSnapshot()
      }
      messageOpens(UU) {
        return UU.locatorMessageOpens
      }
      messageNotice(UU) {
        return UU.locatorNotice
      }
      openingSelection(UU) {
        var pU;
        const aU = UU.locatorEntries;
        return (null !== (pU = aU.find((UU => UU.locatorEntryArmed))) && void 0 !== pU ? pU : aU[0]).locatorEntryId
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
    const Ua = {
        locatorContained: `${RU}:locatorFlavourContained`,
        locatorEncountered: `${RU}:locatorFlavourEncountered`,
        locatorUnseen: `${RU}:locatorFlavourUnseen`
      },
      pa = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${RU}:locatorAttunedNormal`,
        codexHardOnly: `${RU}:locatorAttunedHard`
      };

    function aa() {
      return (0, lU.jsx)(lU.Fragment, {
        children: Array.from({
          length: 5
        }, ((UU, pU) => (0, lU.jsx)("span", {
          className: "LocatorFly",
          children: (0, lU.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, pU)))
      })
    }

    function Ea(UU) {
      let {
        entry: pU
      } = UU;
      const {
        t: aU
      } = (0, vU.J)();
      return pU.locatorEntryArmed ? (0, lU.jsx)("span", {
        className: "BoardBadge Armed",
        children: aU(`${RU}:locatorArmedBadge`)
      }) : pU.locatorEntryOwned ? (0, lU.jsx)("span", {
        className: "BoardBadge",
        children: aU(`${RU}:locatorOwnedBadge`)
      }) : null
    }

    function ca(UU) {
      let {
        entry: pU,
        coins: aU,
        inTile: EU = !1
      } = UU;
      return (0, lU.jsx)(xU, {
        itemName: FU,
        amount: pU.locatorEntryPrice,
        held: aU,
        inTile: EU
      })
    }

    function Xa(UU) {
      let {
        view: pU,
        controller: aU,
        entry: EU
      } = UU;
      const {
        t: cU
      } = (0, vU.J)(), XU = EU.locatorEntryId, dU = pU.locators.locatorEntries.find((UU => UU.locatorEntryArmed && UU !== EU));
      return (0, lU.jsxs)("div", {
        className: "BoardActions",
        children: [EU.locatorEntryArmed && (0, lU.jsx)(MU.V, {
          disabled: pU.pending,
          onClick: () => {
            aU.act("locatorDisarm", XU)
          },
          children: cU(`${RU}:locatorDisarm`)
        }), EU.locatorEntryOwned && !EU.locatorEntryArmed && (0, lU.jsx)(MU.c, {
          disabled: pU.pending,
          onClick: () => {
            aU.act("locatorArm", XU)
          },
          children: cU(`${RU}:locatorArm`)
        }), !EU.locatorEntryOwned && (0, lU.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, lU.jsx)(ca, {
            entry: EU,
            coins: pU.locators.locatorCoins
          }), (0, lU.jsx)(MU.j, {
            disabled: pU.locators.locatorCoins < EU.locatorEntryPrice || pU.pending,
            onClick: () => {
              aU.act("locatorBuy", XU)
            },
            children: cU(`${RU}:locatorBuy`)
          })]
        }), dU && !EU.locatorEntryArmed && (0, lU.jsx)("span", {
          className: "BoardHint",
          children: cU(`${RU}:locatorReplacesHint`, {
            name: dU.locatorEntryName
          })
        })]
      })
    }

    function da(UU) {
      let {
        entry: pU
      } = UU;
      return "locatorUnseen" === pU.locatorEntryStanding ? (0, lU.jsx)(IU, {
        itemName: "Compass"
      }) : (0, lU.jsx)(ZU, {
        anomalyId: pU.locatorEntryId,
        caught: "locatorContained" === pU.locatorEntryStanding
      })
    }

    function Ha(UU) {
      let {
        view: pU,
        controller: aU,
        entry: EU
      } = UU;
      const {
        t: cU
      } = (0, vU.J)(), XU = pa[EU.locatorEntryDifficulty];
      return (0, lU.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, lU.jsxs)("div", {
          className: hU()("LocatorLabel", {
            Armed: EU.locatorEntryArmed
          }),
          children: [(0, lU.jsx)(NU, {
            icon: (0, lU.jsx)(da, {
              entry: EU
            }),
            name: cU(`${RU}:locatorName`, {
              name: EU.locatorEntryName
            }),
            children: (0, lU.jsx)(Ea, {
              entry: EU
            })
          }), (0, lU.jsx)("p", {
            className: "BoardDescription",
            children: cU(EU.locatorEntryArmed ? `${RU}:locatorFlavourArmed` : Ua[EU.locatorEntryStanding])
          }), null !== XU && (0, lU.jsx)("p", {
            className: "LocatorAttuned",
            children: cU(XU)
          }), (0, lU.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: cU(`${RU}:locatorUsage`)
          })]
        }), (0, lU.jsx)(Xa, {
          view: pU,
          controller: aU,
          entry: EU
        })]
      })
    }

    function sa(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, DU.e)(wp, pU.getSnapshot()),
        {
          t: EU
        } = (0, vU.J)(),
        cU = aU.locators;
      if (null === cU) return null;
      const XU = cU.locatorEntries.find((UU => UU.locatorEntryId === aU.selectedId)),
        dU = aU.notice;
      return (0, lU.jsxs)(PU, {
        open: aU.open,
        onDismiss: pU.dismiss,
        title: EU(`${RU}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, lU.jsx)(aa, {}),
        headerExtra: (0, lU.jsx)(LU, {
          coins: cU.locatorCoins
        }),
        statusRefused: null === dU || void 0 === dU ? void 0 : dU.locatorNoticeRefused,
        status: (0, lU.jsxs)(lU.Fragment, {
          children: [(0, lU.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: EU(`${RU}:locatorKeeperName`)
          }), null !== dU && EU(`${RU}:${dU.locatorNoticeKey}`, {
            name: dU.locatorNoticeName
          })]
        }),
        children: [(0, lU.jsx)("div", {
          className: "BoardTiles",
          children: cU.locatorEntries.map((UU => (0, lU.jsxs)(YU, {
            icon: (0, lU.jsx)(da, {
              entry: UU
            }),
            name: UU.locatorEntryName,
            selected: UU === XU,
            locked: !1,
            className: hU()("LocatorTag", {
              Armed: UU.locatorEntryArmed
            }),
            onSelect: () => {
              pU.select(UU.locatorEntryId)
            },
            children: [(0, lU.jsx)(Ea, {
              entry: UU
            }), !UU.locatorEntryOwned && (0, lU.jsx)(ca, {
              entry: UU,
              coins: cU.locatorCoins,
              inTile: !0
            })]
          }, UU.locatorEntryId)))
        }), (0, lU.jsx)(Ha, {
          view: aU,
          controller: pU,
          entry: XU
        })]
      })
    }

    function ha(UU) {
      let {
        loadout: pU,
        codex: aU,
        locator: EU
      } = UU;
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)(kp, {
          controller: pU
        }), (0, lU.jsx)(OU, {
          controller: aU
        }), (0, lU.jsx)(sa, {
          controller: EU
        })]
      })
    }
    var Da = aU(46357);
    class va {
      constructor(UU) {
        this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(UU, pU) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, pU(), this.notify()
        }), Da.c), this.sendMessageToServer(UU), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    var Aa = aU(67022);
    const na = new Map([
      ["npc_general", rp],
      ["npc_tentacle_guy", Aa]
    ]);

    function Ma(UU) {
      const pU = na.get(UU);
      if (void 0 === pU) return null;
      const aU = document.createElement("img");
      return aU.src = pU, aU.alt = "", aU.draggable = !1, aU.style.imageRendering = "pixelated", aU
    }
    const Ka = "ContainmentRunOver",
      Va = function() {
        let UU, pU = !1,
          aU = null,
          sU = null;
        const hU = [],
          DU = UU => {
            for (const pU of hU) pU !== UU && pU.close();
            (0, HU.D)()
          },
          vU = UU => {
            UU && (0, HU.p)()
          },
          AU = new va((pU => {
            UU.sendMessageToServer(pU.messageType, pU.data)
          })),
          nU = new bp((UU => {
            dU.n.Ov(Vp, UU, !0)
          }), DU, vU, AU),
          MU = new iU((UU => {
            dU.n.Ov(SU, UU, !0)
          }), DU, vU),
          KU = new Op((UU => {
            dU.n.Ov(wp, UU, !0)
          }), DU, vU, AU);
        hU.push(nU, MU, KU);
        return {
          onCreate: pU => {
            UU = pU, aU = (0, HU.R)(null, {
              content: (0, EU.createElement)(ha, {
                loadout: nU,
                codex: MU,
                locator: KU
              }),
              onClose: () => {
                for (const UU of hU) UU.close()
              }
            }), sU = (0, XU.f)(Ma)
          },
          onReceivedMessageFromServer: (UU, pU) => {
            "containmentLoadout" === UU ? nU.bA(pU) : "containmentLoadoutClose" === UU ? nU.isOpen() && (nU.close(), (0, HU.n)()) : "containmentCodex" === UU ? MU.bA(pU) : "containmentLocator" === UU ? KU.bA(pU) : "containmentRunOver" === UU && document.body.classList.toggle(Ka, pU)
          },
          rA: () => {
            pU || cU.e.get("loadingOverlayVisible") || (pU = !0, UU.sendMessageToServer("containmentEntered", null))
          },
          onClose: () => {
            var UU, pU;
            document.body.classList.remove(Ka), null === (UU = aU) || void 0 === UU || UU(), aU = null, null === (pU = sU) || void 0 === pU || pU(), sU = null;
            for (const aU of hU) aU.dispose();
            AU.dispose()
          }
        }
      }
  },
  40095: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => NU,
      D: () => LU,
      G: () => GU,
      K: () => YU,
      O: () => SU,
      e: () => sU,
      i: () => ZU,
      j: () => HU,
      l: () => uU,
      m: () => PU,
      o: () => WU,
      s: () => BU,
      u: () => zU,
      y: () => FU
    });
    var EU = aU(43);
    const cU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      XU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      dU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      HU = XU.filter((UU => "docsButton" !== UU)),
      sU = dU.filter((UU => "aiHelperButton" !== UU)),
      hU = "codeEditorTutorials",
      DU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      vU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      nU = null;
    const MU = new Set,
      KU = new Set;
    let VU = null;
    const bU = new Set,
      CU = new Set;

    function rU() {
      CU.forEach((UU => {
        UU()
      }))
    }

    function TU() {
      if (!AU) {
        const UU = EU.g.getItem(hU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function fU(UU) {
      const pU = TU();
      pU[UU] || (AU = {
        ...pU,
        [UU]: !0
      }, EU.g.setItem(hU, AU))
    }

    function WU(UU) {
      return "docsOverview" === UU ? XU : "aiHelperOverview" === UU ? dU : nU ? cU[nU] : []
    }

    function qU(UU) {
      return ("worldCodeButton" !== UU || !TU().worldCodeIntroShown) && !bU.has(UU)
    }

    function lU(UU) {
      return VU ? VU.name === UU : "welcome" === UU
    }

    function RU(UU) {
      var pU;
      return (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU ? VU.stepsDone : MU
    }

    function FU(UU, pU) {
      if (!lU(UU) || !qU(pU) || RU(UU).has(pU)) return !1;
      if (VU) return !0;
      const aU = DU[pU];
      return aU ? !TU()[aU] || KU.has(pU) : !TU()[vU[UU]]
    }

    function PU(UU) {
      var pU;
      return null !== (pU = WU(UU).find((pU => FU(UU, pU)))) && void 0 !== pU ? pU : null
    }

    function IU(UU) {
      var pU;
      fU(vU[UU]), (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU && (VU = null)
    }

    function ZU(UU) {
      const pU = (VU ? [VU.name] : ["welcome", "docsOverview"]).find((pU => PU(pU) === UU));
      if (!pU) return;
      RU(pU).add(UU);
      const aU = DU[UU];
      aU && (fU(aU), VU || KU.add(UU)), null === PU(pU) && IU(pU), rU()
    }

    function xU(UU, pU) {
      const aU = WU(UU),
        EU = RU(UU);
      for (let cU = aU.indexOf(pU) - 1; cU >= 0; cU--)
        if (EU.has(aU[cU]) && qU(aU[cU])) return aU[cU];
      return null
    }

    function zU(UU, pU) {
      return null !== xU(UU, pU)
    }

    function BU(UU, pU) {
      const aU = xU(UU, pU);
      aU && (RU(UU).delete(aU), rU())
    }

    function uU(UU) {
      IU(UU), "welcome" === UU && WU("welcome").forEach((UU => {
        const pU = DU[UU];
        pU && fU(pU)
      })), rU()
    }

    function YU(UU) {
      VU = {
        name: UU,
        stepsDone: new Set
      }, rU()
    }

    function NU() {
      (VU || 0 !== MU.size || 0 !== KU.size) && (VU = null, MU.clear(), KU.clear(), rU())
    }

    function LU(UU, pU) {
      const aU = pU ? UU : nU === UU ? null : nU;
      aU !== nU && (nU = aU, rU())
    }

    function GU(UU, pU) {
      bU.has(UU) === pU && (pU ? bU.delete(UU) : bU.add(UU), rU())
    }

    function SU(UU) {
      return CU.add(UU), () => {
        CU.delete(UU)
      }
    }
  },
  66895: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66900: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66902: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66909: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66915: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66919: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66922: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66929: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66937: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66945: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66948: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66954: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66957: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66963: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66967: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66974: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66977: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66984: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66988: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66995: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  67004: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  67013: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  67022: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);