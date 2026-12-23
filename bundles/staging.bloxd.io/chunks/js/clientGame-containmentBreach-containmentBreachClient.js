export const id = 17;
export const ids = [17];
export const modules = {
  65449: (VV, GV, FV) => {
    var kV = {
      "./breach-zero-uncaught.webp": 65452,
      "./breach-zero.webp": 65461,
      "./brood-father-uncaught.webp": 65467,
      "./brood-father.webp": 65472,
      "./carousel-uncaught.webp": 65476,
      "./carousel.webp": 65478,
      "./deadlock-uncaught.webp": 65484,
      "./deadlock.webp": 65489,
      "./doom-warlord-uncaught.webp": 65497,
      "./doom-warlord.webp": 65505,
      "./frost-revenant-uncaught.webp": 65512,
      "./frost-revenant.webp": 65517,
      "./hollow-choir-uncaught.webp": 65522,
      "./hollow-choir.webp": 65524,
      "./magma-warden-uncaught.webp": 65531,
      "./magma-warden.webp": 65538,
      "./patient-zero-uncaught.webp": 65544,
      "./patient-zero.webp": 65550,
      "./siege-engine-uncaught.webp": 65556,
      "./siege-engine.webp": 65565,
      "./warp-stalker-uncaught.webp": 65573,
      "./warp-stalker.webp": 65577
    };

    function iV(VV) {
      var GV = lV(VV);
      return FV(GV)
    }

    function lV(VV) {
      if (!FV.o(kV, VV)) {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }
      return kV[VV]
    }
    iV.keys = function() {
      return Object.keys(kV)
    }, iV.resolve = lV, VV.exports = iV, iV.id = 65449
  },
  39297: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1444);

    function fV(VV) {
      let {
        owned: GV,
        total: FV
      } = VV;
      return FV <= 1 ? null : (0, lV.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FV
        }, ((VV, FV) => (0, lV.jsx)("span", {
          className: iV()("TierPip", {
            Filled: FV < GV
          })
        }, FV)))
      })
    }
  },
  39026: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => AV,
      h: () => tV,
      i: () => qV,
      k: () => jV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(1880),
      yV = FV(1979),
      IV = FV(1878),
      dV = FV(1664),
      XV = FV(1565),
      MV = FV(39031),
      LV = FV(1444);

    function jV(VV) {
      const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
      return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
        FV((0, MV.r)(VV))
      })))), [VV]), GV
    }

    function RV(VV, GV) {
      "function" === typeof VV ? VV(GV) : VV && (VV.current = GV)
    }

    function eV(VV) {
      let {
        tutorial: GV,
        step: FV,
        enabled: kV = !0
      } = VV;
      const iV = jV(GV);
      return kV && iV === FV
    }

    function gV(VV, GV) {
      const FV = (0, MV.u)(VV),
        kV = FV.indexOf(GV);
      return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
    }

    function YV(VV, GV, FV, kV) {
      let {
        tutorial: iV,
        step: lV,
        waitForClick: fV = !1,
        onPrevious: KV
      } = VV;
      const yV = GV && (0, MV.z)(iV, lV),
        IV = GV && !gV(iV, lV),
        XV = fV ? kV : FV;
      let LV = null;
      yV ? LV = () => {
        null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
      } : IV && (LV = () => {
        (0, MV.n)(iV)
      }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
    }

    function wV(VV) {
      let {
        tutorial: GV,
        step: FV,
        text: kV,
        waitForClick: iV = !1,
        onPrevious: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), KV = gV(GV, FV);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialStepText",
          children: kV
        }), (0, LV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
            },
            children: fV("tutorial:back")
          }), !iV && (0, LV.jsx)(yV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.i)(FV)
            },
            padDefaultFocus: !0,
            children: fV(KV ? "tutorial:done" : "tutorial:next")
          }), !KV && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.n)(GV)
            },
            children: fV("tutorial:skip")
          })]
        })]
      })
    }
    const oV = 6;

    function OV(VV) {
      let {
        rect: GV,
        margin: FV
      } = VV;
      const kV = Math.max(0, GV.top - FV),
        iV = GV.bottom + FV,
        lV = Math.max(0, GV.left - FV),
        fV = GV.right + FV;
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: iV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: 0,
            width: lV,
            height: iV - kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: fV,
            right: 0,
            height: iV - kV
          }
        })]
      })
    }

    function tV(VV) {
      let {
        target: GV,
        placement: FV,
        boxRef: kV,
        className: yV,
        spotlight: dV = !0,
        spotlightMargin: XV = oV,
        children: MV
      } = VV;
      const {
        getArrowProps: jV,
        getTooltipProps: RV,
        setTooltipRef: eV,
        setTriggerRef: gV,
        update: YV
      } = (0, KV.c)({
        placement: FV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, XV]
      });
      (0, lV.useLayoutEffect)((() => {
        gV(GV)
      }), [GV, gV]);
      const wV = function(VV, GV) {
        const [FV, kV] = (0, lV.useState)(null);
        return (0, lV.useEffect)((() => {
          if (!GV || !VV) return void kV(null);
          let FV = 0,
            iV = null;
          const lV = () => {
            const GV = VV.getBoundingClientRect();
            iV && GV.left === iV.left && GV.top === iV.top && GV.width === iV.width && GV.height === iV.height || (iV = GV, kV(GV)), FV = requestAnimationFrame(lV)
          };
          return lV(), () => {
            cancelAnimationFrame(FV)
          }
        }), [VV, GV]), FV
      }(GV, dV);
      (0, lV.useEffect)((() => {
        null === YV || void 0 === YV || YV()
      }), [wV, YV]), (0, lV.useEffect)((() => {
        if (dV || !GV || !YV) return;
        const VV = new ResizeObserver((() => {
          YV()
        }));
        return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
          VV.disconnect()
        }
      }), [GV, dV, YV]), (0, lV.useEffect)((() => {
        dV && (null === GV || void 0 === GV || GV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [GV, dV]);
      const tV = (0, lV.useCallback)((VV => {
        eV(VV), kV && (kV.current = VV)
      }), [eV, kV]);
      return (0, fV.createPortal)((0, LV.jsxs)(LV.Fragment, {
        children: [wV && (0, LV.jsx)(OV, {
          rect: wV,
          margin: XV
        }), (0, LV.jsxs)("div", {
          ref: tV,
          ...RV({
            className: iV()("tooltip-container SmallTextLight TutorialStep", yV)
          }),
          children: [MV, (0, LV.jsx)("div", {
            ...jV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, IV.n)())
    }
    const qV = (0, lV.forwardRef)((function(VV, GV) {
      let {
        placement: FV = "right",
        children: kV,
        ...iV
      } = VV;
      const fV = eV(iV),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null);
      YV(iV, fV, KV, yV);
      const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
        yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
      }), [GV, XV]);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, lV.cloneElement)(kV, {
          ref: MV
        }), fV && (0, LV.jsx)(tV, {
          target: IV,
          placement: FV,
          boxRef: KV,
          children: (0, LV.jsx)(wV, {
            ...iV
          })
        })]
      })
    }));

    function AV(VV) {
      const GV = eV(VV),
        FV = (0, lV.useRef)(null);
      return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LV.jsx)("div", {
          ref: FV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LV.jsx)(wV, {
            ...VV
          })
        })
      }), (0, IV.n)()) : null
    }
  },
  65581: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    class kV {
      constructor(VV, GV, FV) {
        this.wX = VV, this.beforeOpen = GV, this.afterClose = FV, this.open = !1, this.jj = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.jj && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(VV) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(VV)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.jj = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.jj || (this.snapshot = this.buildSnapshot(), this.wX(this.snapshot))
      }
    }
  },
  65442: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => dF
    });
    var kV = FV(76);
    var iV = FV(21),
      lV = FV(2803),
      fV = FV(27),
      KV = FV(4327),
      yV = FV(1414),
      IV = FV.n(yV),
      dV = FV(1966),
      XV = FV(1565),
      MV = FV(7017),
      LV = FV(1990),
      jV = FV(1979),
      RV = FV(2812),
      eV = FV(1878),
      gV = FV(2605),
      YV = FV(2696),
      wV = FV(162);
    const oV = FV(65449),
      OV = Object.fromEntries(oV.keys().map((VV => [VV.replace(/^\.\/(.*)\.webp$/, "$1"), oV(VV)]))),
      tV = new Set;

    function qV(VV, GV) {
      const FV = GV ? VV : `${VV}-uncaught`,
        kV = (0, wV.d)(OV, FV);
      return void 0 !== kV || tV.has(FV) || (tV.add(FV), console.warn(`Containment Breach has no mugshot ${FV}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), kV
    }
    var AV = FV(1444);
    const TV = "containmentBreach",
      cV = "Gold Coin";

    function pV(VV) {
      let {
        open: GV,
        onDismiss: FV,
        title: kV,
        className: iV,
        decor: lV,
        headerExtra: fV,
        status: KV,
        statusRefused: yV = !1,
        children: dV
      } = VV;
      const XV = `${iV}Title`;
      return (0, AV.jsx)(MV.d, {
        show: GV,
        close: FV,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, AV.jsxs)("section", {
          className: IV()("ContainmentBoardPanel", iV),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": XV,
          children: [lV && (0, AV.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: lV
          }), (0, AV.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, AV.jsx)("h2", {
              id: XV,
              className: "VisuallyHidden",
              children: kV
            }), fV, (0, AV.jsx)(jV.g, {
              onClick: FV
            })]
          }), (0, AV.jsx)("div", {
            className: "BoardBody",
            children: dV
          }), void 0 !== KV && (0, AV.jsx)("footer", {
            className: IV()("BoardStatus", {
              Refused: yV
            }),
            children: KV
          })]
        })
      })
    }

    function aV(VV) {
      let {
        itemName: GV
      } = VV;
      return (0, AV.jsx)(RV.e, {
        itemName: GV,
        amount: 0
      })
    }

    function BV(VV) {
      let {
        anomalyId: GV,
        caught: FV
      } = VV;
      const iV = (0, kV.useRef)(null);
      return (0, LV.d)(iV, !FV), (0, AV.jsx)("span", {
        ref: iV,
        className: IV()("BoardMugshot", {
          Uncaught: !FV
        }),
        children: (0, AV.jsx)("img", {
          src: qV(GV, FV),
          alt: "",
          draggable: !1
        })
      })
    }

    function mV(VV) {
      let {
        itemName: GV,
        amount: FV,
        held: kV,
        inTile: iV = !1
      } = VV;
      return (0, AV.jsx)(eV.i, {
        delayShow: 200,
        hoverOnly: iV,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, AV.jsx)(CV, {
          itemName: GV,
          amount: FV,
          held: kV
        }),
        children: (0, AV.jsxs)("span", {
          className: IV()("BoardChip", {
            Short: void 0 !== kV && kV < FV
          }),
          children: [(0, AV.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, AV.jsx)(aV, {
              itemName: GV
            })
          }), FV.toLocaleString()]
        })
      })
    }
    const DV = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function CV(VV) {
      var GV;
      let {
        itemName: FV,
        amount: kV,
        held: iV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = (0, YV.g)("itemInfo", (VV => VV[FV])), {
        lore: KV,
        droppedBy: yV
      } = function(VV) {
        if ("string" !== typeof VV) return {
          lore: VV,
          droppedBy: null
        };
        const GV = DV.exec(VV);
        return null === GV ? {
          lore: VV,
          droppedBy: null
        } : {
          lore: "" === GV[1] ? void 0 : GV[1],
          droppedBy: GV[2]
        }
      }(null === fV || void 0 === fV ? void 0 : fV.description);
      return (0, AV.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, AV.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, AV.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, AV.jsx)(aV, {
              itemName: FV
            })
          }), (0, AV.jsx)(gV.c, {
            text: null !== (GV = null === fV || void 0 === fV ? void 0 : fV.displayName) && void 0 !== GV ? GV : FV,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== KV || null !== yV) && (0, AV.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== KV && (0, AV.jsx)(gV.c, {
            text: KV,
            className: "BoardChipTooltipDescription"
          }), null !== yV && (0, AV.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, AV.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: lV(`${TV}:chipDroppedBy`)
            }), yV]
          })]
        }), void 0 !== iV && (0, AV.jsxs)("div", {
          className: IV()("BoardChipTooltipHeld", {
            Short: iV < kV
          }),
          children: [(0, AV.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: lV(`${TV}:chipYouHave`)
          }), (0, AV.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, AV.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: iV.toLocaleString()
            }), ` / ${kV.toLocaleString()}`]
          }), (0, AV.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, AV.jsx)("span", {
              style: {
                width: (kV > 0 ? 100 * Math.min(1, iV / kV) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function UV(VV) {
      let {
        icon: GV,
        name: FV,
        selected: kV,
        locked: iV,
        className: lV,
        buttonRef: fV,
        onSelect: KV,
        children: yV
      } = VV;
      return (0, AV.jsxs)("button", {
        ref: fV,
        type: "button",
        className: IV()("BoardTile", lV, {
          Selected: kV,
          Locked: iV
        }),
        onClick: KV,
        children: [(0, AV.jsx)("span", {
          className: "BoardTileIcon",
          children: GV
        }), (0, AV.jsx)("span", {
          className: "BoardTileName",
          children: FV
        }), yV]
      })
    }

    function JV(VV) {
      let {
        icon: GV,
        name: FV,
        children: kV
      } = VV;
      return (0, AV.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, AV.jsx)("span", {
          className: "BoardDetailIcon",
          children: GV
        }), (0, AV.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, AV.jsx)("h3", {
            children: FV
          }), (0, AV.jsx)("span", {
            className: "BoardDetailStatus",
            children: kV
          })]
        })]
      })
    }

    function EV(VV) {
      let {
        coins: GV,
        children: FV
      } = VV;
      return (0, AV.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, AV.jsx)(mV, {
          itemName: cV,
          amount: GV
        }), FV]
      })
    }
    var uV = FV(65581);
    const rV = "containmentCodexView";
    class ZV extends uV.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = VV => {
          this.selectedId = VV, this.emit()
        }
      }
      WX(VV) {
        this.entries = VV.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const WV = {
        codexAnyDifficulty: `${TV}:codexNeedsAny`,
        codexNormalOnly: `${TV}:codexNeedsNormal`,
        codexHardOnly: `${TV}:codexNeedsHard`
      },
      vV = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      SV = {
        codexContained: `${TV}:codexContainedBadge`,
        codexEncountered: `${TV}:codexEncounteredBadge`,
        codexUnidentified: `${TV}:codexUnidentifiedBadge`
      },
      PV = ["94%", "81%", "88%", "46%", "72%"];

    function HV(VV) {
      let {
        entry: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)();
      return (0, AV.jsx)("span", {
        className: IV()("BoardBadge", vV[GV.codexEntryState]),
        children: FV(SV[GV.codexEntryState])
      })
    }

    function nV(VV) {
      const {
        t: GV
      } = (0, XV.D)();
      return "codexUnidentified" === VV.codexEntryState ? GV(`${TV}:codexUnidentifiedName`) : VV.codexEntryName
    }

    function xV(VV) {
      let {
        entry: GV
      } = VV;
      return "codexUnidentified" === GV.codexEntryState ? (0, AV.jsx)(aV, {
        itemName: "Book"
      }) : (0, AV.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, AV.jsx)(BV, {
          anomalyId: GV.codexEntryId,
          caught: "codexContained" === GV.codexEntryState
        }), (0, AV.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function sV(VV) {
      let {
        entry: GV,
        selected: FV,
        onSelect: kV
      } = VV;
      const iV = "codexUnidentified" === GV.codexEntryState;
      return (0, AV.jsxs)(UV, {
        icon: (0, AV.jsx)(xV, {
          entry: GV
        }),
        name: nV(GV),
        selected: FV,
        locked: iV,
        className: IV()("CodexFolder", vV[GV.codexEntryState]),
        onSelect: () => {
          kV(GV.codexEntryId)
        },
        children: [!iV && (0, AV.jsx)(HV, {
          entry: GV
        }), iV && (0, AV.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function NV(VV) {
      let {
        count: GV
      } = VV;
      const FV = [];
      for (let kV = Math.min(GV, 25); kV > 0; kV -= 5) FV.push(Math.min(kV, 5));
      return (0, AV.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: FV.map(((VV, GV) => (0, AV.jsx)("span", {
          className: IV()("CodexTallyGroup", {
            Gate: 5 === VV
          }),
          children: Array.from({
            length: Math.min(VV, 4)
          }, ((VV, GV) => (0, AV.jsx)("span", {
            className: "CodexTallyMark"
          }, GV)))
        }, GV)))
      })
    }

    function zV(VV) {
      let {
        contained: GV,
        total: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return (0, AV.jsxs)("div", {
        className: "CodexProgress",
        children: [kV(`${TV}:codexProgress`, {
          contained: String(GV),
          total: String(FV)
        }), (0, AV.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, AV.jsx)("span", {
            style: {
              width: GV / FV * 100 + "%"
            }
          })
        })]
      })
    }

    function bV(VV) {
      let {
        entry: GV,
        fileNumber: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), iV = "codexContained" === GV.codexEntryState;
      return (0, AV.jsx)("section", {
        className: "BoardDetail",
        children: (0, AV.jsxs)("article", {
          className: IV()("CodexDossier", vV[GV.codexEntryState]),
          children: [(0, AV.jsx)("span", {
            className: "CodexFileNumber",
            children: kV(`${TV}:codexFileNumber`, {
              number: String(FV).padStart(3, "0")
            })
          }), (0, AV.jsx)(JV, {
            icon: (0, AV.jsx)(xV, {
              entry: GV
            }),
            name: nV(GV),
            children: (0, AV.jsx)(HV, {
              entry: GV
            })
          }), iV && (0, AV.jsxs)(AV.Fragment, {
            children: [(0, AV.jsx)("p", {
              className: "BoardDescription",
              children: GV.codexEntryLore
            }), (0, AV.jsxs)("p", {
              className: "CodexTally",
              children: [kV(`${TV}:codexContainments`, {
                count: String(GV.codexEntryContainedCount)
              }), (0, AV.jsx)(NV, {
                count: GV.codexEntryContainedCount
              })]
            }), (0, AV.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: kV(`${TV}:codexContainedBadge`)
            })]
          }), !iV && (0, AV.jsxs)(AV.Fragment, {
            children: [(0, AV.jsxs)("div", {
              className: "CodexRedaction",
              children: [PV.map((VV => (0, AV.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: VV
                }
              }, VV))), (0, AV.jsx)("p", {
                className: "CodexRedacted",
                children: kV(`${TV}:codexRedacted`)
              })]
            }), "" !== GV.codexEntryHint && (0, AV.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, AV.jsx)("h4", {
                children: kV(`${TV}:codexHintLabel`)
              }), (0, AV.jsx)("p", {
                children: GV.codexEntryHint
              })]
            }), (0, AV.jsx)("p", {
              className: "CodexClearance",
              children: kV(WV[GV.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function hV(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, dV.f)(rV, GV.getSnapshot()),
        {
          t: kV
        } = (0, XV.D)();
      if (0 === FV.entries.length) return null;
      const iV = FV.entries.find((VV => VV.codexEntryId === FV.selectedId)),
        lV = FV.entries.filter((VV => "codexContained" === VV.codexEntryState)).length,
        fV = FV.entries.map((VV => VV.codexEntryId)).sort().indexOf(iV.codexEntryId) + 1;
      return (0, AV.jsxs)(pV, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV(`${TV}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, AV.jsx)(zV, {
          contained: lV,
          total: FV.entries.length
        }),
        children: [(0, AV.jsx)("div", {
          className: "BoardTiles",
          children: FV.entries.map((VV => (0, AV.jsx)(sV, {
            entry: VV,
            selected: VV === iV,
            onSelect: GV.select
          }, VV.codexEntryId)))
        }), (0, AV.jsx)(bV, {
          entry: iV,
          fileNumber: fV
        })]
      })
    }
    var QV = FV(169),
      VG = FV(39297);
    class GG extends uV.c {
      constructor(VV, GV, FV, kV, iV, lV) {
        super(VV, GV, FV), this.requests = kV, this.toRequest = iV, this.predict = lV, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = VV => {
          this.selectedId = VV, this.emit()
        }, this.act = (VV, GV) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(VV, GV), this.rollBack)) return;
          const FV = this.predict(this.board, VV, GV);
          null !== FV && (this.board = FV.board, this.notice = FV.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = kV.subscribe((() => {
          this.emit()
        }))
      }
      WX(VV) {
        const GV = this.messageOpens(VV);
        if (GV && this.open) return this.board === this.confirmed && (this.board = VV), this.confirmed = VV, void this.emit();
        this.board = VV, this.confirmed = VV;
        const FV = this.requests.settle();
        if (GV) return this.notice = null, this.selectedId = this.openingSelection(VV), void this.show();
        const kV = this.messageNotice(VV);
        (null !== kV || FV) && (this.notice = kV), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function FG(VV, GV) {
      return VV.loadoutCoins >= GV.loadoutCostCoins && GV.loadoutCostParts.every((GV => function(VV, GV) {
        return kG(VV, GV).loadoutHeldPartAmount
      }(VV, GV.loadoutPartCurrency) >= GV.loadoutPartAmount))
    }

    function kG(VV, GV) {
      return VV.loadoutHeldParts.find((VV => VV.loadoutHeldPartCurrency === GV))
    }

    function iG(VV, GV) {
      return VV.loadoutSlots.find((VV => VV.loadoutSlotKind === GV))
    }

    function lG(VV) {
      return VV.loadoutPerks.filter((VV => VV.loadoutPerkEquipped)).length >= VV.loadoutMaxPerks
    }

    function fG(VV, GV, FV) {
      for (const iV of VV.loadoutSlots) {
        const kV = iV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === FV));
        if (kV) return "loadoutArmour" === iV.loadoutSlotKind ? yG(VV, iV, kV, GV) : KG(VV, iV, kV, GV)
      }
      const kV = VV.loadoutPerks.find((VV => VV.loadoutPerkId === FV));
      return kV ? function(VV, GV, FV) {
        const kV = GV.loadoutPerkOwned,
          iV = GV.loadoutPerkEquipped,
          lV = GV.loadoutPerkName,
          fV = lG(VV);
        if ("loadoutUnlock" === FV) {
          if (kV || !FG(VV, GV.loadoutPerkCost)) return null;
          const FV = {
            ...GV,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !fV
          };
          return {
            board: dG(XG(VV, GV.loadoutPerkCost), FV),
            notice: MG(fV ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", lV)
          }
        }
        if ("loadoutUpgrade" === FV || !kV || "loadoutEquip" === FV === iV || !iV && fV) return null;
        return {
          board: dG(VV, {
            ...GV,
            loadoutPerkEquipped: !iV
          }),
          notice: MG(iV ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", lV)
        }
      }(VV, kV, GV) : null
    }

    function KG(VV, GV, FV, kV) {
      const iV = FV.loadoutOptionOwnedTier,
        lV = FV.loadoutOptionName;
      if ("loadoutEquip" === kV) return 0 === iV ? null : {
        board: IG(VV, GV, FV.loadoutOptionId, null),
        notice: MG("loadoutNoticeEquipped", lV)
      };
      const fV = "loadoutUnlock" === kV;
      if (fV && 0 !== iV || "loadoutUpgrade" === kV && (0 === iV || iV >= FV.loadoutOptionTiers.length) || "loadoutUnequip" === kV) return null;
      const KV = FV.loadoutOptionTiers[iV].loadoutTierCost;
      if (!FG(VV, KV)) return null;
      const yV = {
          ...FV,
          loadoutOptionOwnedTier: iV + 1
        },
        IV = fV ? FV.loadoutOptionId : GV.loadoutSlotEquippedId;
      return {
        board: IG(XG(VV, KV), GV, IV, yV),
        notice: fV ? MG("loadoutNoticeUnlocked", lV) : MG("loadoutNoticeUpgraded", lV, iV + 1)
      }
    }

    function yG(VV, GV, FV, kV) {
      const iV = FV.loadoutOptionOwnedTier > 0,
        lV = FV.loadoutOptionName;
      if ("loadoutEquip" === kV && iV) return {
        board: IG(VV, GV, FV.loadoutOptionId, null),
        notice: MG("loadoutNoticeEquipped", lV)
      };
      const fV = FV.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== kV || iV || !FG(VV, fV) ? null : {
        board: IG(XG(VV, fV), GV, FV.loadoutOptionId, {
          ...FV,
          loadoutOptionOwnedTier: 1
        }),
        notice: MG("loadoutNoticeUnlocked", lV)
      }
    }

    function IG(VV, GV, FV, kV) {
      const iV = {
        ...GV,
        loadoutSlotEquippedId: FV,
        loadoutSlotOptions: GV.loadoutSlotOptions.map((VV => null !== kV && VV.loadoutOptionId === kV.loadoutOptionId ? kV : VV))
      };
      return {
        ...VV,
        loadoutSlots: VV.loadoutSlots.map((VV => VV === GV ? iV : VV))
      }
    }

    function dG(VV, GV) {
      return {
        ...VV,
        loadoutPerks: VV.loadoutPerks.map((VV => VV.loadoutPerkId === GV.loadoutPerkId ? GV : VV))
      }
    }

    function XG(VV, GV) {
      return {
        ...VV,
        loadoutCoins: VV.loadoutCoins - GV.loadoutCostCoins,
        loadoutHeldParts: VV.loadoutHeldParts.map((VV => {
          const FV = GV.loadoutCostParts.find((GV => GV.loadoutPartCurrency === VV.loadoutHeldPartCurrency));
          return FV ? {
            ...VV,
            loadoutHeldPartAmount: VV.loadoutHeldPartAmount - FV.loadoutPartAmount
          } : VV
        }))
      }
    }

    function MG(VV, GV) {
      return {
        loadoutNoticeKey: VV,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: GV,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const LG = "containmentLoadoutView";
    class jG extends GG {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, FV, kV, ((VV, GV) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: VV,
            loadoutOptionId: GV
          }
        })), fG), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = VV => {
          this.slot = VV, this.selectedId = RG(this.board, VV), this.emit()
        }
      }
      messageOpens(VV) {
        return VV.loadoutMessageOpens
      }
      messageNotice(VV) {
        return VV.loadoutNotice
      }
      openingSelection(VV) {
        return RG(VV, this.slot)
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

    function RG(VV, GV) {
      if ("loadoutPerks" === GV) {
        var FV;
        const GV = VV.loadoutPerks;
        return (null !== (FV = GV.find((VV => VV.loadoutPerkEquipped))) && void 0 !== FV ? FV : GV[0]).loadoutPerkId
      }
      return iG(VV, GV).loadoutSlotEquippedId
    }
    const eG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var gG = FV(39026),
      YG = FV(1664);
    const wG = {
        loadoutPrimary: `${TV}:loadoutSlotPrimary`,
        loadoutSecondary: `${TV}:loadoutSlotSecondary`,
        loadoutOffensive: `${TV}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${TV}:loadoutSlotSelfHelp`,
        loadoutArmour: `${TV}:loadoutSlotArmour`,
        loadoutPerks: `${TV}:loadoutSlotPerks`
      },
      oG = {
        section: "right",
        Rj: "bottom",
        act: "top"
      },
      OG = (0, kV.createContext)({
        step: null,
        targetRef: () => {}
      });

    function tG() {
      const {
        step: VV,
        targetRef: GV
      } = (0, kV.useContext)(OG);
      return (FV, kV) => (null === VV || void 0 === VV ? void 0 : VV.kind) === FV && VV.id === kV ? GV : void 0
    }

    function qG(VV, GV) {
      const FV = GV.loadoutTargetId;
      if ("loadoutPerks" === GV.loadoutTargetSection) {
        const GV = VV.loadoutPerks.find((VV => VV.loadoutPerkId === FV));
        return {
          name: GV.loadoutPerkName,
          owned: GV.loadoutPerkOwned,
          equipped: GV.loadoutPerkEquipped
        }
      }
      const kV = iG(VV, GV.loadoutTargetSection),
        iV = kV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === FV));
      return {
        name: iV.loadoutOptionName,
        owned: iV.loadoutOptionOwnedTier > 0,
        equipped: kV.loadoutSlotEquippedId === FV
      }
    }

    function AG(VV, GV, FV, kV) {
      const [iV, lV] = VV(`${TV}:${GV}`, {
        [FV]: "\x01"
      }).split("\x01");
      return (0, AV.jsxs)(AV.Fragment, {
        children: [iV, (0, AV.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: kV
        }), lV]
      })
    }

    function TG(VV) {
      let {
        view: GV,
        onDismiss: FV,
        children: iV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = GV.loadout, KV = GV.open ? fV.loadoutWalkthrough.map((VV => ({
        target: VV,
        info: qG(fV, VV)
      }))).find((VV => {
        let {
          info: GV
        } = VV;
        return !GV.equipped
      })) : void 0;
      let yV = null,
        IV = null;
      if (void 0 !== KV) {
        const {
          target: VV,
          info: FV
        } = KV;
        GV.slot !== VV.loadoutTargetSection ? (yV = {
          kind: "section",
          id: VV.loadoutTargetSection
        }, IV = AG(lV, "loadoutWalkthroughSection", "section", lV(wG[VV.loadoutTargetSection]))) : GV.selectedId !== VV.loadoutTargetId ? (yV = {
          kind: "Rj",
          id: VV.loadoutTargetId
        }, IV = AG(lV, "loadoutWalkthroughPick", "name", FV.name)) : (yV = {
          kind: "act",
          id: VV.loadoutTargetId
        }, IV = AG(lV, FV.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", FV.name))
      }
      const dV = null === yV ? null : function(VV) {
          return `${VV.kind}:${VV.id}`
        }(yV),
        [MV, LV] = (0, kV.useState)(null),
        jV = (0, kV.useCallback)((VV => {
          LV((GV => null !== VV ? {
            key: dV,
            node: VV
          } : (null === GV || void 0 === GV ? void 0 : GV.key) === dV ? null : GV))
        }), [dV]),
        RV = null !== dV && (null === MV || void 0 === MV ? void 0 : MV.key) === dV ? MV.node : null;
      return (0, AV.jsxs)(OG.Provider, {
        value: {
          step: yV,
          targetRef: jV
        },
        children: [iV, null !== yV && null !== RV && (0, AV.jsx)(cG, {
          target: RV,
          placement: oG[yV.kind],
          onDismiss: FV,
          children: IV
        }, dV)]
      })
    }

    function cG(VV) {
      let {
        target: GV,
        placement: FV,
        onDismiss: iV,
        children: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), KV = (0, kV.useRef)(GV);
      return KV.current = GV, (0, YG.v)("popup", KV, iV), (0, AV.jsxs)(gG.h, {
        target: GV,
        placement: FV,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, AV.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, AV.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: eG,
            alt: "",
            draggable: !1
          }), (0, AV.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: fV(`${TV}:operatorName`)
          }), (0, AV.jsx)(jV.g, {
            onClick: iV,
            ariaLabel: fV(`${TV}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, AV.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: lV
        })]
      })
    }
    const pG = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function aG(VV) {
      let {
        cost: GV,
        loadout: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)();
      return GV.loadoutCostCoins <= 0 && 0 === GV.loadoutCostParts.length ? (0, AV.jsx)("span", {
        className: "LoadoutCost",
        children: kV(`${TV}:loadoutFree`)
      }) : (0, AV.jsxs)("span", {
        className: "LoadoutCost",
        children: [GV.loadoutCostCoins > 0 && (0, AV.jsx)(mV, {
          itemName: cV,
          amount: GV.loadoutCostCoins,
          held: FV.loadoutCoins
        }), GV.loadoutCostParts.map((VV => {
          const GV = kG(FV, VV.loadoutPartCurrency);
          return (0, AV.jsx)(mV, {
            itemName: GV.loadoutHeldPartItem,
            amount: VV.loadoutPartAmount,
            held: GV.loadoutHeldPartAmount
          }, VV.loadoutPartCurrency)
        }))]
      })
    }
    const BG = {
      loadoutStatFireRate: `${TV}:loadoutUnitPerMinute`,
      loadoutStatReload: `${TV}:loadoutUnitSeconds`,
      loadoutStatResupply: `${TV}:loadoutUnitSeconds`
    };

    function mG(VV) {
      return "loadoutStatPotency" === VV.loadoutStatKind ? (0, QV.A)(VV.loadoutStatValue) : String(VV.loadoutStatValue)
    }

    function DG(VV) {
      var GV;
      let {
        option: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), iV = FV.loadoutOptionTiers, lV = null === (GV = iV[0]) || void 0 === GV ? void 0 : GV.loadoutTierStats.map((VV => VV.loadoutStatKind));
      if (!lV || 0 === lV.length) return null;
      const fV = FV.loadoutOptionOwnedTier,
        KV = (VV, GV) => {
          var FV;
          return null === (FV = iV[VV]) || void 0 === FV ? void 0 : FV.loadoutTierStats.find((VV => VV.loadoutStatKind === GV))
        };
      return (0, AV.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, AV.jsx)("thead", {
          children: (0, AV.jsxs)("tr", {
            children: [(0, AV.jsx)("th", {}), iV.map(((VV, GV) => (0, AV.jsx)("th", {
              className: IV()({
                Current: GV + 1 === fV,
                Next: GV === fV
              }),
              children: kV(`${TV}:loadoutTier`, {
                tier: (0, QV.A)(GV + 1)
              })
            }, GV)))]
          })
        }), (0, AV.jsx)("tbody", {
          children: lV.map((VV => {
            const GV = BG[VV];
            return (0, AV.jsxs)("tr", {
              children: [(0, AV.jsxs)("th", {
                scope: "row",
                children: [kV(`${TV}:${VV}`), GV && (0, AV.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: kV(GV)
                })]
              }), iV.map(((GV, FV) => {
                const kV = KV(FV, VV),
                  iV = FV > 0 ? KV(FV - 1, VV) : void 0,
                  lV = kV && iV ? kV.loadoutStatValue - iV.loadoutStatValue : 0,
                  yV = pG.has(VV) ? lV < 0 : lV > 0,
                  dV = FV === fV;
                return (0, AV.jsxs)("td", {
                  className: IV()({
                    Current: FV + 1 === fV,
                    Next: dV,
                    Gain: yV,
                    Owned: FV < fV
                  }),
                  children: [dV && yV && (0, AV.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: lV < 0 ? "\u25bc" : "\u25b2"
                  }), kV ? mG(kV) : "-"]
                }, FV)
              }))]
            }, VV)
          }))
        })]
      })
    }

    function CG(VV) {
      let {
        view: GV,
        controller: FV,
        slot: kV,
        option: iV
      } = VV;
      const {
        t: lV
      } = (0, XV.D)(), fV = GV.loadout, KV = iV.loadoutOptionOwnedTier, yV = iV.loadoutOptionTiers.length, IV = kV.loadoutSlotEquippedId === iV.loadoutOptionId, dV = KV < yV ? iV.loadoutOptionTiers[KV].loadoutTierCost : null, MV = null !== dV && FG(fV, dV), LV = iV.loadoutOptionId, RV = tG();
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)(JG, {
          icon: iV.loadoutOptionIcon,
          name: iV.loadoutOptionName,
          status: 0 === KV ? lV(`${TV}:loadoutLocked`) : yV > 1 ? lV(`${TV}:loadoutTier`, {
            tier: (0, QV.A)(KV)
          }) : null,
          locked: 0 === KV,
          equipped: IV
        }), (0, AV.jsx)("p", {
          className: "BoardDescription",
          children: iV.loadoutOptionDescription
        }), (0, AV.jsx)(DG, {
          option: iV
        }), (0, AV.jsxs)("div", {
          ref: RV("act", LV),
          className: "BoardActions",
          children: [null !== dV && (0, AV.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, AV.jsx)(aG, {
              cost: dV,
              loadout: fV
            }), (0, AV.jsx)(jV.h, {
              disabled: !MV || GV.pending,
              onClick: () => {
                FV.act(0 === KV ? "loadoutUnlock" : "loadoutUpgrade", LV)
              },
              children: 0 === KV ? lV(`${TV}:loadoutUnlock`) : lV(`${TV}:loadoutUpgrade`, {
                tier: (0, QV.A)(KV + 1)
              })
            })]
          }), null === dV && yV > 1 && (0, AV.jsx)("span", {
            className: "BoardHint",
            children: lV(`${TV}:loadoutMaxed`)
          }), KV > 0 && !IV && (0, AV.jsx)(jV.d, {
            disabled: GV.pending,
            onClick: () => {
              FV.act("loadoutEquip", LV)
            },
            children: lV(`${TV}:loadoutEquip`)
          })]
        })]
      })
    }

    function UG(VV) {
      let {
        view: GV,
        controller: FV,
        perk: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)(), lV = GV.loadout, fV = lG(lV), KV = kV.loadoutPerkId, yV = tG();
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)(JG, {
          icon: kV.loadoutPerkIcon,
          name: kV.loadoutPerkName,
          status: kV.loadoutPerkOwned ? null : iV(`${TV}:loadoutLocked`),
          locked: !kV.loadoutPerkOwned,
          equipped: kV.loadoutPerkEquipped
        }), (0, AV.jsx)("p", {
          className: "BoardDescription",
          children: kV.loadoutPerkDescription
        }), (0, AV.jsxs)("div", {
          ref: yV("act", KV),
          className: "BoardActions",
          children: [!kV.loadoutPerkOwned && (0, AV.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, AV.jsx)(aG, {
              cost: kV.loadoutPerkCost,
              loadout: lV
            }), (0, AV.jsx)(jV.h, {
              disabled: !FG(lV, kV.loadoutPerkCost) || GV.pending,
              onClick: () => {
                FV.act("loadoutUnlock", KV)
              },
              children: iV(`${TV}:loadoutUnlock`)
            })]
          }), kV.loadoutPerkOwned && !kV.loadoutPerkEquipped && (0, AV.jsx)(jV.d, {
            disabled: fV || GV.pending,
            onClick: () => {
              FV.act("loadoutEquip", KV)
            },
            children: iV(`${TV}:loadoutEquip`)
          }), kV.loadoutPerkOwned && !kV.loadoutPerkEquipped && fV && (0, AV.jsx)("span", {
            className: "BoardHint",
            children: iV(`${TV}:loadoutSocketsFullHint`)
          }), kV.loadoutPerkEquipped && (0, AV.jsx)(jV.W, {
            disabled: GV.pending,
            onClick: () => {
              FV.act("loadoutUnequip", KV)
            },
            children: iV(`${TV}:loadoutUnequip`)
          })]
        })]
      })
    }

    function JG(VV) {
      let {
        icon: GV,
        name: FV,
        status: kV,
        locked: iV,
        equipped: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)();
      return (0, AV.jsxs)(JV, {
        icon: (0, AV.jsx)(aV, {
          itemName: GV
        }),
        name: FV,
        children: [null !== kV && (0, AV.jsx)("span", {
          className: IV()("LoadoutStatusText", {
            Locked: iV
          }),
          children: kV
        }), lV && (0, AV.jsx)("span", {
          className: "BoardBadge",
          children: fV(`${TV}:loadoutEquippedBadge`)
        })]
      })
    }

    function EG(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const kV = GV.loadout;
      if ("loadoutPerks" === GV.slot) {
        const VV = kV.loadoutPerks.find((VV => VV.loadoutPerkId === GV.selectedId));
        return (0, AV.jsx)("section", {
          className: "BoardDetail",
          children: VV && (0, AV.jsx)(UG, {
            view: GV,
            controller: FV,
            perk: VV
          })
        })
      }
      const iV = iG(kV, GV.slot),
        lV = iV.loadoutSlotOptions.find((VV => VV.loadoutOptionId === GV.selectedId));
      return (0, AV.jsx)("section", {
        className: "BoardDetail",
        children: lV && (0, AV.jsx)(CG, {
          view: GV,
          controller: FV,
          slot: iV,
          option: lV
        })
      })
    }

    function uG(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), iV = GV.loadout, lV = tG();
      return (0, AV.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": kV(`${TV}:loadoutKit`),
        children: [iV.loadoutSlots.map((VV => {
          const iV = VV.loadoutSlotOptions.find((GV => GV.loadoutOptionId === VV.loadoutSlotEquippedId));
          return (0, AV.jsxs)("button", {
            ref: lV("section", VV.loadoutSlotKind),
            type: "button",
            className: IV()("LoadoutKitSlot", {
              Selected: GV.slot === VV.loadoutSlotKind
            }),
            onClick: () => {
              FV.selectSlot(VV.loadoutSlotKind)
            },
            children: [(0, AV.jsx)("span", {
              className: "LoadoutKitIcon",
              children: iV && (0, AV.jsx)(aV, {
                itemName: iV.loadoutOptionIcon
              })
            }), (0, AV.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, AV.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, AV.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: kV(wG[VV.loadoutSlotKind])
                }), iV && (0, AV.jsx)(VG.d, {
                  owned: iV.loadoutOptionOwnedTier,
                  total: iV.loadoutOptionTiers.length
                })]
              }), (0, AV.jsx)("span", {
                className: "LoadoutKitName",
                children: null === iV || void 0 === iV ? void 0 : iV.loadoutOptionName
              })]
            })]
          }, VV.loadoutSlotKind)
        })), (0, AV.jsx)(rG, {
          view: GV,
          controller: FV
        })]
      })
    }

    function rG(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, XV.D)(), iV = GV.loadout, lV = iV.loadoutPerks.filter((VV => VV.loadoutPerkEquipped)), fV = tG();
      return (0, AV.jsxs)("button", {
        ref: fV("section", "loadoutPerks"),
        type: "button",
        className: IV()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === GV.slot
        }),
        onClick: () => {
          FV.selectSlot("loadoutPerks")
        },
        children: [(0, AV.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, AV.jsx)("span", {
            className: "LoadoutKitLabel",
            children: kV(wG.loadoutPerks)
          }), (0, AV.jsx)("span", {
            className: "LoadoutPerkCount",
            children: kV(`${TV}:loadoutPerkCount`, {
              equipped: String(lV.length),
              max: String(iV.loadoutMaxPerks)
            })
          })]
        }), (0, AV.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: iV.loadoutMaxPerks
          }, ((VV, GV) => {
            const FV = lV[GV];
            return (0, AV.jsxs)("span", {
              className: IV()("LoadoutSocket", {
                Filled: FV,
                Empty: !FV
              }),
              children: [(0, AV.jsx)("span", {
                className: "LoadoutSocketWell",
                children: FV && (0, AV.jsx)(aV, {
                  itemName: FV.loadoutPerkIcon
                })
              }), (0, AV.jsx)("span", {
                className: "LoadoutSocketName",
                children: FV ? FV.loadoutPerkName : kV(`${TV}:loadoutPerkSocketEmpty`)
              })]
            }, GV)
          }))
        })]
      })
    }

    function ZG(VV) {
      let {
        icon: GV,
        name: FV,
        selected: kV,
        equipped: iV,
        locked: lV,
        ownedTier: fV,
        tiers: KV,
        buttonRef: yV,
        onSelect: IV
      } = VV;
      const {
        t: dV
      } = (0, XV.D)();
      return (0, AV.jsxs)(UV, {
        icon: (0, AV.jsx)(aV, {
          itemName: GV
        }),
        name: FV,
        selected: kV,
        locked: lV,
        buttonRef: yV,
        onSelect: IV,
        children: [iV && (0, AV.jsx)("span", {
          className: "BoardBadge",
          children: dV(`${TV}:loadoutEquippedBadge`)
        }), lV && (0, AV.jsx)("span", {
          className: "BoardBadge Muted",
          children: dV(`${TV}:loadoutLocked`)
        }), !lV && (0, AV.jsx)(VG.d, {
          owned: fV,
          total: KV
        })]
      })
    }

    function WG(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const kV = GV.loadout,
        iV = tG();
      if ("loadoutPerks" === GV.slot) return (0, AV.jsx)("div", {
        className: "BoardTiles",
        children: kV.loadoutPerks.map((VV => (0, AV.jsx)(ZG, {
          icon: VV.loadoutPerkIcon,
          name: VV.loadoutPerkName,
          selected: GV.selectedId === VV.loadoutPerkId,
          equipped: VV.loadoutPerkEquipped,
          locked: !VV.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: iV("Rj", VV.loadoutPerkId),
          onSelect: () => {
            FV.select(VV.loadoutPerkId)
          }
        }, VV.loadoutPerkId)))
      });
      const lV = iG(kV, GV.slot);
      return (0, AV.jsx)("div", {
        className: "BoardTiles",
        children: lV.loadoutSlotOptions.map((VV => (0, AV.jsx)(ZG, {
          icon: VV.loadoutOptionIcon,
          name: VV.loadoutOptionName,
          selected: GV.selectedId === VV.loadoutOptionId,
          equipped: lV.loadoutSlotEquippedId === VV.loadoutOptionId,
          locked: 0 === VV.loadoutOptionOwnedTier,
          ownedTier: VV.loadoutOptionOwnedTier,
          tiers: VV.loadoutOptionTiers.length,
          buttonRef: iV("Rj", VV.loadoutOptionId),
          onSelect: () => {
            FV.select(VV.loadoutOptionId)
          }
        }, VV.loadoutOptionId)))
      })
    }

    function vG(VV) {
      let {
        loadout: GV
      } = VV;
      return (0, AV.jsx)(EV, {
        coins: GV.loadoutCoins,
        children: GV.loadoutHeldParts.filter((VV => VV.loadoutHeldPartAmount > 0)).map((VV => (0, AV.jsx)(mV, {
          itemName: VV.loadoutHeldPartItem,
          amount: VV.loadoutHeldPartAmount
        }, VV.loadoutHeldPartCurrency)))
      })
    }

    function SG(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, dV.f)(LG, GV.getSnapshot()),
        {
          t: kV
        } = (0, XV.D)();
      if (null === FV.loadout) return null;
      const iV = FV.notice;
      return (0, AV.jsx)(TG, {
        view: FV,
        onDismiss: GV.dismiss,
        children: (0, AV.jsxs)(pV, {
          open: FV.open,
          onDismiss: GV.dismiss,
          title: kV(`${TV}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, AV.jsx)(vG, {
            loadout: FV.loadout
          }),
          statusRefused: null === iV || void 0 === iV ? void 0 : iV.loadoutNoticeRefused,
          status: (0, AV.jsxs)(AV.Fragment, {
            children: [(0, AV.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: kV(`${TV}:loadoutRadioBadge`)
            }), null !== iV && kV(`${TV}:${iV.loadoutNoticeKey}`, {
              name: iV.loadoutNoticeName,
              tier: (0, QV.A)(iV.loadoutNoticeTier),
              max: String(FV.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, AV.jsx)(uG, {
            view: FV,
            controller: GV
          }), (0, AV.jsx)(WG, {
            view: FV,
            controller: GV
          }), (0, AV.jsx)(EG, {
            view: FV,
            controller: GV
          })]
        })
      })
    }

    function PG(VV, GV, FV) {
      const kV = VV.locatorEntries.find((VV => VV.locatorEntryId === FV));
      if (!kV) return null;
      const iV = kV.locatorEntryName;
      if ("locatorDisarm" === GV) return kV.locatorEntryArmed ? {
        board: HG(VV, null),
        notice: nG("locatorNoticeDisarmed", iV)
      } : null;
      if ("locatorArm" === GV) return kV.locatorEntryOwned && !kV.locatorEntryArmed ? {
        board: HG(VV, FV),
        notice: nG("locatorNoticeArmed", iV)
      } : null;
      if (kV.locatorEntryOwned || VV.locatorCoins < kV.locatorEntryPrice) return null;
      const lV = HG({
        ...VV,
        locatorCoins: VV.locatorCoins - kV.locatorEntryPrice
      }, FV);
      return {
        board: {
          ...lV,
          locatorEntries: lV.locatorEntries.map((VV => VV.locatorEntryId === FV ? {
            ...VV,
            locatorEntryOwned: !0
          } : VV))
        },
        notice: nG("locatorNoticeBought", iV)
      }
    }

    function HG(VV, GV) {
      return {
        ...VV,
        locatorEntries: VV.locatorEntries.map((VV => {
          const FV = VV.locatorEntryId === GV;
          return VV.locatorEntryArmed === FV ? VV : {
            ...VV,
            locatorEntryArmed: FV
          }
        }))
      }
    }

    function nG(VV, GV) {
      return {
        locatorNoticeKey: VV,
        locatorNoticeRefused: !1,
        locatorNoticeName: GV
      }
    }
    const xG = "containmentLocatorView";
    class sG extends GG {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, FV, kV, ((VV, GV) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: VV,
            locatorAnomalyId: GV
          }
        })), PG), this.snapshot = this.buildSnapshot()
      }
      messageOpens(VV) {
        return VV.locatorMessageOpens
      }
      messageNotice(VV) {
        return VV.locatorNotice
      }
      openingSelection(VV) {
        var GV;
        const FV = VV.locatorEntries;
        return (null !== (GV = FV.find((VV => VV.locatorEntryArmed))) && void 0 !== GV ? GV : FV[0]).locatorEntryId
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
    const NG = {
        locatorContained: `${TV}:locatorFlavourContained`,
        locatorEncountered: `${TV}:locatorFlavourEncountered`,
        locatorUnseen: `${TV}:locatorFlavourUnseen`
      },
      zG = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${TV}:locatorAttunedNormal`,
        codexHardOnly: `${TV}:locatorAttunedHard`
      };

    function bG() {
      return (0, AV.jsx)(AV.Fragment, {
        children: Array.from({
          length: 5
        }, ((VV, GV) => (0, AV.jsx)("span", {
          className: "LocatorFly",
          children: (0, AV.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, GV)))
      })
    }

    function hG(VV) {
      let {
        entry: GV
      } = VV;
      const {
        t: FV
      } = (0, XV.D)();
      return GV.locatorEntryArmed ? (0, AV.jsx)("span", {
        className: "BoardBadge Armed",
        children: FV(`${TV}:locatorArmedBadge`)
      }) : GV.locatorEntryOwned ? (0, AV.jsx)("span", {
        className: "BoardBadge",
        children: FV(`${TV}:locatorOwnedBadge`)
      }) : null
    }

    function QG(VV) {
      let {
        entry: GV,
        coins: FV,
        inTile: kV = !1
      } = VV;
      return (0, AV.jsx)(mV, {
        itemName: cV,
        amount: GV.locatorEntryPrice,
        held: FV,
        inTile: kV
      })
    }

    function VF(VV) {
      let {
        view: GV,
        controller: FV,
        entry: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)(), lV = kV.locatorEntryId, fV = GV.locators.locatorEntries.find((VV => VV.locatorEntryArmed && VV !== kV));
      return (0, AV.jsxs)("div", {
        className: "BoardActions",
        children: [kV.locatorEntryArmed && (0, AV.jsx)(jV.W, {
          disabled: GV.pending,
          onClick: () => {
            FV.act("locatorDisarm", lV)
          },
          children: iV(`${TV}:locatorDisarm`)
        }), kV.locatorEntryOwned && !kV.locatorEntryArmed && (0, AV.jsx)(jV.d, {
          disabled: GV.pending,
          onClick: () => {
            FV.act("locatorArm", lV)
          },
          children: iV(`${TV}:locatorArm`)
        }), !kV.locatorEntryOwned && (0, AV.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, AV.jsx)(QG, {
            entry: kV,
            coins: GV.locators.locatorCoins
          }), (0, AV.jsx)(jV.h, {
            disabled: GV.locators.locatorCoins < kV.locatorEntryPrice || GV.pending,
            onClick: () => {
              FV.act("locatorBuy", lV)
            },
            children: iV(`${TV}:locatorBuy`)
          })]
        }), fV && !kV.locatorEntryArmed && (0, AV.jsx)("span", {
          className: "BoardHint",
          children: iV(`${TV}:locatorReplacesHint`, {
            name: fV.locatorEntryName
          })
        })]
      })
    }

    function GF(VV) {
      let {
        entry: GV
      } = VV;
      return "locatorUnseen" === GV.locatorEntryStanding ? (0, AV.jsx)(aV, {
        itemName: "Compass"
      }) : (0, AV.jsx)(BV, {
        anomalyId: GV.locatorEntryId,
        caught: "locatorContained" === GV.locatorEntryStanding
      })
    }

    function FF(VV) {
      let {
        view: GV,
        controller: FV,
        entry: kV
      } = VV;
      const {
        t: iV
      } = (0, XV.D)(), lV = zG[kV.locatorEntryDifficulty];
      return (0, AV.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, AV.jsxs)("div", {
          className: IV()("LocatorLabel", {
            Armed: kV.locatorEntryArmed
          }),
          children: [(0, AV.jsx)(JV, {
            icon: (0, AV.jsx)(GF, {
              entry: kV
            }),
            name: iV(`${TV}:locatorName`, {
              name: kV.locatorEntryName
            }),
            children: (0, AV.jsx)(hG, {
              entry: kV
            })
          }), (0, AV.jsx)("p", {
            className: "BoardDescription",
            children: iV(kV.locatorEntryArmed ? `${TV}:locatorFlavourArmed` : NG[kV.locatorEntryStanding])
          }), null !== lV && (0, AV.jsx)("p", {
            className: "LocatorAttuned",
            children: iV(lV)
          }), (0, AV.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: iV(`${TV}:locatorUsage`)
          })]
        }), (0, AV.jsx)(VF, {
          view: GV,
          controller: FV,
          entry: kV
        })]
      })
    }

    function kF(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, dV.f)(xG, GV.getSnapshot()),
        {
          t: kV
        } = (0, XV.D)(),
        iV = FV.locators;
      if (null === iV) return null;
      const lV = iV.locatorEntries.find((VV => VV.locatorEntryId === FV.selectedId)),
        fV = FV.notice;
      return (0, AV.jsxs)(pV, {
        open: FV.open,
        onDismiss: GV.dismiss,
        title: kV(`${TV}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, AV.jsx)(bG, {}),
        headerExtra: (0, AV.jsx)(EV, {
          coins: iV.locatorCoins
        }),
        statusRefused: null === fV || void 0 === fV ? void 0 : fV.locatorNoticeRefused,
        status: (0, AV.jsxs)(AV.Fragment, {
          children: [(0, AV.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: kV(`${TV}:locatorKeeperName`)
          }), null !== fV && kV(`${TV}:${fV.locatorNoticeKey}`, {
            name: fV.locatorNoticeName
          })]
        }),
        children: [(0, AV.jsx)("div", {
          className: "BoardTiles",
          children: iV.locatorEntries.map((VV => (0, AV.jsxs)(UV, {
            icon: (0, AV.jsx)(GF, {
              entry: VV
            }),
            name: VV.locatorEntryName,
            selected: VV === lV,
            locked: !1,
            className: IV()("LocatorTag", {
              Armed: VV.locatorEntryArmed
            }),
            onSelect: () => {
              GV.select(VV.locatorEntryId)
            },
            children: [(0, AV.jsx)(hG, {
              entry: VV
            }), !VV.locatorEntryOwned && (0, AV.jsx)(QG, {
              entry: VV,
              coins: iV.locatorCoins,
              inTile: !0
            })]
          }, VV.locatorEntryId)))
        }), (0, AV.jsx)(FF, {
          view: FV,
          controller: GV,
          entry: lV
        })]
      })
    }

    function iF(VV) {
      let {
        loadout: GV,
        codex: FV,
        locator: kV
      } = VV;
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)(SG, {
          controller: GV
        }), (0, AV.jsx)(hV, {
          controller: FV
        }), (0, AV.jsx)(kF, {
          controller: kV
        })]
      })
    }
    var lF = FV(45286);
    class fF {
      constructor(VV) {
        this.sendMessageToServer = VV, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(VV, GV) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, GV(), this.notify()
        }), lF.b), this.sendMessageToServer(VV), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }
    var KF = FV(65585);
    const yF = new Map([
      ["npc_general", eG],
      ["npc_tentacle_guy", KF]
    ]);

    function IF(VV) {
      const GV = yF.get(VV);
      if (void 0 === GV) return null;
      const FV = document.createElement("img");
      return FV.src = GV, FV.alt = "", FV.draggable = !1, FV.style.imageRendering = "pixelated", FV
    }
    const dF = function() {
      let VV, GV = !1,
        FV = null,
        yV = null;
      const IV = [],
        dV = VV => {
          for (const GV of IV) GV !== VV && GV.close();
          (0, KV.C)()
        },
        XV = VV => {
          VV && (0, KV.o)()
        },
        MV = new fF((GV => {
          VV.sendMessageToServer(GV.messageType, GV.data)
        })),
        LV = new jG((VV => {
          fV.i.wX(LG, VV, !0)
        }), dV, XV, MV),
        jV = new ZV((VV => {
          fV.i.wX(rV, VV, !0)
        }), dV, XV),
        RV = new sG((VV => {
          fV.i.wX(xG, VV, !0)
        }), dV, XV, MV);
      IV.push(LV, jV, RV);
      return {
        onCreate: GV => {
          VV = GV, FV = (0, KV.Q)(null, {
            content: (0, kV.createElement)(iF, {
              loadout: LV,
              codex: jV,
              locator: RV
            }),
            onClose: () => {
              for (const VV of IV) VV.close()
            }
          }), yV = (0, lV.d)(IF)
        },
        onReceivedMessageFromServer: (VV, GV) => {
          "containmentLoadout" === VV ? LV.WX(GV) : "containmentLoadoutClose" === VV ? LV.isOpen() && (LV.close(), (0, KV.m)()) : "containmentCodex" === VV ? jV.WX(GV) : "containmentLocator" === VV && RV.WX(GV)
        },
        PX: () => {
          GV || iV.e.get("loadingOverlayVisible") || (GV = !0, VV.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var VV, GV;
          null === (VV = FV) || void 0 === VV || VV(), FV = null, null === (GV = yV) || void 0 === GV || GV(), yV = null;
          for (const FV of IV) FV.dispose();
          MV.dispose()
        }
      }
    }
  },
  39031: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => TV,
      F: () => JV,
      I: () => EV,
      L: () => uV,
      O: () => UV,
      Q: () => rV,
      e: () => yV,
      i: () => aV,
      m: () => KV,
      n: () => CV,
      r: () => cV,
      u: () => tV,
      w: () => DV,
      z: () => mV
    });
    var kV = FV(36);
    const iV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      lV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      fV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KV = lV.filter((VV => "docsButton" !== VV)),
      yV = fV.filter((VV => "aiHelperButton" !== VV)),
      IV = "codeEditorTutorials",
      dV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      XV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let MV = null,
      LV = null;
    const jV = new Set,
      RV = new Set;
    let eV = null;
    const gV = new Set,
      YV = new Set;

    function wV() {
      YV.forEach((VV => {
        VV()
      }))
    }

    function oV() {
      if (!MV) {
        const VV = kV.j.getItem(IV);
        MV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return MV
    }

    function OV(VV) {
      const GV = oV();
      GV[VV] || (MV = {
        ...GV,
        [VV]: !0
      }, kV.j.setItem(IV, MV))
    }

    function tV(VV) {
      return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
    }

    function qV(VV) {
      return ("worldCodeButton" !== VV || !oV().worldCodeIntroShown) && !gV.has(VV)
    }

    function AV(VV) {
      var GV;
      return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
    }

    function TV(VV, GV) {
      if (! function(VV) {
          return eV ? eV.name === VV : "welcome" === VV
        }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
      if (eV) return !0;
      const FV = dV[GV];
      return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
    }

    function cV(VV) {
      var GV;
      return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
    }

    function pV(VV) {
      var GV;
      OV(XV[VV]), (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV && (eV = null)
    }

    function aV(VV) {
      const GV = (eV ? [eV.name] : ["welcome", "docsOverview"]).find((GV => cV(GV) === VV));
      if (!GV) return;
      AV(GV).add(VV);
      const FV = dV[VV];
      FV && (OV(FV), eV || RV.add(VV)), null === cV(GV) && pV(GV), wV()
    }

    function BV(VV, GV) {
      const FV = tV(VV),
        kV = AV(VV);
      for (let iV = FV.indexOf(GV) - 1; iV >= 0; iV--)
        if (kV.has(FV[iV]) && qV(FV[iV])) return FV[iV];
      return null
    }

    function mV(VV, GV) {
      return null !== BV(VV, GV)
    }

    function DV(VV, GV) {
      const FV = BV(VV, GV);
      FV && (AV(VV).delete(FV), wV())
    }

    function CV(VV) {
      pV(VV), "welcome" === VV && tV("welcome").forEach((VV => {
        const GV = dV[VV];
        GV && OV(GV)
      })), wV()
    }

    function UV(VV) {
      eV = {
        name: VV,
        stepsDone: new Set
      }, wV()
    }

    function JV() {
      (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
    }

    function EV(VV, GV) {
      const FV = GV ? VV : LV === VV ? null : LV;
      FV !== LV && (LV = FV, wV())
    }

    function uV(VV, GV) {
      gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
    }

    function rV(VV) {
      return YV.add(VV), () => {
        YV.delete(VV)
      }
    }
  },
  65452: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65461: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65467: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65472: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65476: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65478: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65484: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65489: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65497: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65505: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65512: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65517: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65522: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65524: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65531: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65538: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65544: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65550: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65556: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65565: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65573: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65577: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65585: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);